import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AnalyticsService, AnalyticsResponse } from './analytics.service';

export interface AlertRule {
  id: string;
  name: string;
  description: string;
  metric: string;
  operator: 'gt' | 'lt' | 'eq' | 'gte' | 'lte';
  threshold: number;
  enabled: boolean;
  cooldownMinutes: number; // Prevent spam alerts
  lastTriggered?: Date;
}

export interface Alert {
  id: string;
  ruleId: string;
  ruleName: string;
  metric: string;
  value: number;
  threshold: number;
  operator: string;
  message: string;
  triggeredAt: Date;
  resolved: boolean;
  resolvedAt?: Date;
}

@Injectable()
export class AlertingService {
  private readonly logger = new Logger(AlertingService.name);

  // Default alert rules - in production, these would be configurable
  private alertRules: AlertRule[] = [
    {
      id: 'high-error-rate',
      name: 'High Error Rate',
      description: 'API error rate exceeds 5%',
      metric: 'errorRate',
      operator: 'gt',
      threshold: 5,
      enabled: true,
      cooldownMinutes: 30,
    },
    {
      id: 'low-active-users',
      name: 'Low Active Users',
      description: 'Active users dropped below 10',
      metric: 'activeUsers',
      operator: 'lt',
      threshold: 10,
      enabled: true,
      cooldownMinutes: 60,
    },
    {
      id: 'high-api-usage',
      name: 'High API Usage',
      description: 'API requests exceed 1000 per minute',
      metric: 'apiRequestsPerMinute',
      operator: 'gt',
      threshold: 1000,
      enabled: true,
      cooldownMinutes: 15,
    },
    {
      id: 'payment-failure-rate',
      name: 'High Payment Failure Rate',
      description: 'Payment failure rate exceeds 10%',
      metric: 'paymentFailureRate',
      operator: 'gt',
      threshold: 10,
      enabled: true,
      cooldownMinutes: 30,
    },
  ];

  private activeAlerts: Alert[] = [];

  constructor(private readonly analyticsService: AnalyticsService) {}

  // Check alerts every 5 minutes
  @Cron('0 */5 * * * *')
  async checkAlerts() {
    try {
      this.logger.log('Checking analytics alerts');

      const summary: AnalyticsResponse =
        await this.analyticsService.getOverview();

      // Calculate derived metrics
      const metrics = {
        totalUsers: summary.totalUsers,
        activeUsers: summary.activeUsers,
        totalOrders: summary.totalOrders,
        totalRevenue: summary.totalRevenue,
        totalPayments: summary.totalPayments,
        successfulPayments: summary.successfulPayments,
        totalApiKeys: summary.totalApiKeys,
        activeApiKeys: summary.activeApiKeys,
        errorRate: this.calculateErrorRate(summary),
        paymentFailureRate: this.calculatePaymentFailureRate(summary),
        apiRequestsPerMinute: await this.calculateApiRequestsPerMinute(),
      };

      for (const rule of this.alertRules) {
        if (!rule.enabled) continue;

        // Check cooldown
        if (rule.lastTriggered) {
          const cooldownEnd = new Date(
            rule.lastTriggered.getTime() + rule.cooldownMinutes * 60 * 1000
          );
          if (new Date() < cooldownEnd) {
            continue; // Still in cooldown
          }
        }

        const currentValue = metrics[rule.metric as keyof typeof metrics];
        if (typeof currentValue !== 'number') continue;

        const isTriggered = this.evaluateCondition(
          currentValue,
          rule.operator,
          rule.threshold
        );

        if (isTriggered) {
          await this.triggerAlert(rule, currentValue);
        } else {
          // Check if we need to resolve existing alerts
          const existingAlert = this.activeAlerts.find(
            (alert) => alert.ruleId === rule.id && !alert.resolved
          );
          if (existingAlert) {
            this.resolveAlert(existingAlert.id);
          }
        }
      }
    } catch (error) {
      this.logger.error('Failed to check alerts', error);
    }
  }

  private evaluateCondition(
    value: number,
    operator: string,
    threshold: number
  ): boolean {
    switch (operator) {
      case 'gt':
        return value > threshold;
      case 'lt':
        return value < threshold;
      case 'eq':
        return value === threshold;
      case 'gte':
        return value >= threshold;
      case 'lte':
        return value <= threshold;
      default:
        return false;
    }
  }

  private async triggerAlert(rule: AlertRule, currentValue: number) {
    const alert: Alert = {
      id: `alert-${Date.now()}-${rule.id}`,
      ruleId: rule.id,
      ruleName: rule.name,
      metric: rule.metric,
      value: currentValue,
      threshold: rule.threshold,
      operator: rule.operator,
      message: `${rule.name}: ${rule.metric} is ${currentValue} (${rule.operator} ${rule.threshold})`,
      triggeredAt: new Date(),
      resolved: false,
    };

    this.activeAlerts.push(alert);
    rule.lastTriggered = new Date();

    this.logger.warn(`Alert triggered: ${alert.message}`);

    // TODO: Send notifications (email, Slack, etc.)
    await this.sendAlertNotification(alert);
  }

  private resolveAlert(alertId: string) {
    const alert = this.activeAlerts.find((a) => a.id === alertId);
    if (alert) {
      alert.resolved = true;
      alert.resolvedAt = new Date();
      this.logger.log(`Alert resolved: ${alert.message}`);
    }
  }

  private calculateErrorRate(summary: any): number {
    // Placeholder calculation - in real implementation, track actual errors
    // For now, assume 1% error rate
    return 1.0;
  }

  private calculatePaymentFailureRate(summary: any): number {
    if (summary.totalPayments === 0) return 0;
    return (
      ((summary.totalPayments - summary.successfulPayments) /
        summary.totalPayments) *
      100
    );
  }

  private async calculateApiRequestsPerMinute(): Promise<number> {
    // Placeholder - in real implementation, track actual API requests
    // For now, return a mock value
    return Math.floor(Math.random() * 500) + 200;
  }

  private async sendAlertNotification(alert: Alert) {
    // TODO: Implement actual notification sending
    // This could send emails, Slack messages, SMS, etc.
    this.logger.log(`Sending alert notification: ${alert.message}`);

    // Placeholder implementation
    // await this.emailService.sendAlert(alert);
    // await this.slackService.sendAlert(alert);
  }

  // Public API methods
  getAlertRules(): AlertRule[] {
    return [...this.alertRules];
  }

  getActiveAlerts(): Alert[] {
    return this.activeAlerts.filter((alert) => !alert.resolved);
  }

  getAllAlerts(): Alert[] {
    return [...this.activeAlerts];
  }

  updateAlertRule(ruleId: string, updates: Partial<AlertRule>) {
    const rule = this.alertRules.find((r) => r.id === ruleId);
    if (rule) {
      Object.assign(rule, updates);
      this.logger.log(`Updated alert rule: ${ruleId}`);
    }
  }

  createAlertRule(rule: Omit<AlertRule, 'id'>) {
    const newRule: AlertRule = {
      ...rule,
      id: `rule-${Date.now()}`,
    };
    this.alertRules.push(newRule);
    this.logger.log(`Created alert rule: ${newRule.id}`);
    return newRule;
  }

  deleteAlertRule(ruleId: string) {
    const index = this.alertRules.findIndex((r) => r.id === ruleId);
    if (index !== -1) {
      this.alertRules.splice(index, 1);
      this.logger.log(`Deleted alert rule: ${ruleId}`);
    }
  }
}
