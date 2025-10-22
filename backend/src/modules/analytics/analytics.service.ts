import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { AnalyticsEventType, AnalyticsCategory, User } from '@prisma/client';

export interface AnalyticsResponse {
  totalUsers: number;
  activeUsers: number;
  totalOrders: number;
  totalRevenue: number;
  totalPayments: number;
  successfulPayments: number;
  totalApiKeys: number;
  activeApiKeys: number;
  recentActivity: {
    orders: number;
    payments: number;
    apiKeyUsages: number;
  };
}

export interface UserAnalyticsResponse {
  userId: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  activeServices: number;
  apiKeysCount: number;
  lastActivity: Date | null;
}

export interface ServiceAnalyticsResponse {
  serviceId: string;
  name: string;
  category: string;
  totalOrders: number;
  totalRevenue: number;
  activeUsers: number;
  averageRating?: number;
}

export interface AnalyticsEventDto {
  eventType: AnalyticsEventType;
  category: AnalyticsCategory;
  userId?: string;
  sessionId?: string;
  resourceId?: string;
  action: string;
  metadata?: any;
  value?: number;
  duration?: number;
  ipAddress?: string;
  userAgent?: string;
  statusCode?: number;
  errorMessage?: string;
}

export interface AnalyticsSummaryResponse {
  totalEvents: number;
  eventsByType: Record<string, number>;
  eventsByCategory: Record<string, number>;
  topActions: { action: string; count: number }[];
  recentEvents: AnalyticsEventResponse[];
  performanceMetrics: {
    averageResponseTime: number;
    errorRate: number;
    totalErrors: number;
  };
}

export interface AnalyticsEventResponse {
  id: string;
  eventType: AnalyticsEventType;
  category: AnalyticsCategory;
  userId: string | null;
  sessionId: string | null;
  resourceId: string | null;
  action: string;
  metadata: any;
  value: number | null;
  duration: number | null;
  ipAddress: string | null;
  userAgent: string | null;
  statusCode: number | null;
  errorMessage: string | null;
  createdAt: Date;
  user?: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
  };
}

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getOverview(): Promise<AnalyticsResponse> {
    const [
      totalUsers,
      activeUsers,
      totalOrders,
      totalRevenueResult,
      totalPayments,
      successfulPayments,
      totalApiKeys,
      activeApiKeys,
      recentOrders,
      recentPayments,
      recentApiKeyUsages,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.user.count({ where: { isActive: true } }),
      this.prisma.order.count(),
      this.prisma.payment.aggregate({
        _sum: { amount: true },
        where: { status: 'SUCCEEDED' },
      }),
      this.prisma.payment.count(),
      this.prisma.payment.count({ where: { status: 'SUCCEEDED' } }),
      this.prisma.apiKey.count(),
      this.prisma.apiKey.count({ where: { isActive: true } }),
      this.prisma.order.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
          },
        },
      }),
      this.prisma.payment.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
          },
        },
      }),
      this.prisma.apiKey.count({
        where: {
          lastUsed: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
          },
        },
      }),
    ]);

    return {
      totalUsers,
      activeUsers,
      totalOrders,
      totalRevenue: Number(totalRevenueResult._sum.amount || 0),
      totalPayments,
      successfulPayments,
      totalApiKeys,
      activeApiKeys,
      recentActivity: {
        orders: recentOrders,
        payments: recentPayments,
        apiKeyUsages: recentApiKeyUsages,
      },
    };
  }

  async getUserAnalytics(limit: number = 50): Promise<UserAnalyticsResponse[]> {
    const users = await this.prisma.user.findMany({
      take: limit,
      select: {
        id: true,
        email: true,
        lastLogin: true,
        _count: {
          select: {
            orders: true,
            apiKeys: true,
            userServices: {
              where: { isActive: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Get spending data for each user
    const userIds = users.map((user) => user.id);
    const spendingData = await this.prisma.payment.groupBy({
      by: ['userId'],
      _sum: { amount: true },
      where: {
        userId: { in: userIds },
        status: 'SUCCEEDED',
      },
    });

    const spendingMap = new Map(
      spendingData.map((item) => [item.userId, Number(item._sum.amount || 0)])
    );

    return users.map((user) => ({
      userId: user.id,
      email: user.email,
      totalOrders: user._count.orders,
      totalSpent: spendingMap.get(user.id) || 0,
      activeServices: user._count.userServices,
      apiKeysCount: user._count.apiKeys,
      lastActivity: user.lastLogin,
    }));
  }

  async getServiceAnalytics(): Promise<ServiceAnalyticsResponse[]> {
    const services = await this.prisma.service.findMany({
      select: {
        id: true,
        name: true,
        category: true,
        _count: {
          select: {
            packages: true,
          },
        },
      },
    });

    // Get order and revenue data for each service
    const serviceIds = services.map((service) => service.id);

    const [orderData, revenueData, activeUsersData] = await Promise.all([
      this.prisma.order.groupBy({
        by: ['packageId'],
        _count: true,
        where: {
          package: {
            serviceId: { in: serviceIds },
          },
        },
      }),
      this.prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: 'SUCCEEDED',
          order: {
            package: {
              serviceId: { in: serviceIds },
            },
          },
        },
      }),
      this.prisma.userService.groupBy({
        by: ['serviceId'],
        _count: true,
        where: {
          serviceId: { in: serviceIds },
          isActive: true,
        },
      }),
    ]);

    // Aggregate orders by service
    const orderMap = new Map<string, number>();
    for (const order of orderData) {
      if (order.packageId) {
        const packageData = await this.prisma.package.findUnique({
          where: { id: order.packageId },
          select: { serviceId: true },
        });
        if (packageData?.serviceId) {
          const current = orderMap.get(packageData.serviceId) || 0;
          orderMap.set(packageData.serviceId, current + order._count);
        }
      }
    }

    const revenueMap = new Map<string, number>();
    // For revenue, we need to calculate per service
    for (const serviceId of serviceIds) {
      const serviceRevenue = await this.prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: 'SUCCEEDED',
          order: {
            package: {
              serviceId: serviceId,
            },
          },
        },
      });
      revenueMap.set(serviceId, Number(serviceRevenue._sum.amount || 0));
    }

    const activeUsersMap = new Map(
      activeUsersData.map((item) => [item.serviceId, item._count])
    );

    return services.map((service) => ({
      serviceId: service.id,
      name: service.name,
      category: service.category,
      totalOrders: orderMap.get(service.id) || 0,
      totalRevenue: revenueMap.get(service.id) || 0,
      activeUsers: activeUsersMap.get(service.id) || 0,
    }));
  }

  async getRevenueAnalytics(days: number = 30): Promise<{
    daily: { date: string; revenue: number; orders: number }[];
    total: number;
  }> {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const revenueData = await this.prisma.$queryRaw<
      { date: string; revenue: number; orders: number }[]
    >`
      SELECT
        DATE(p."createdAt") as date,
        COALESCE(SUM(p.amount), 0)::float as revenue,
        COUNT(DISTINCT o.id) as orders
      FROM payments p
      JOIN orders o ON p."orderId" = o.id
      WHERE p.status = 'SUCCEEDED'
        AND p."createdAt" >= ${startDate}
      GROUP BY DATE(p."createdAt")
      ORDER BY date DESC
    `;

    const total = revenueData.reduce((sum, day) => sum + day.revenue, 0);

    return {
      daily: revenueData,
      total,
    };
  }

  /**
   * Track an analytics event
   */
  async trackEvent(eventDto: AnalyticsEventDto): Promise<void> {
    try {
      await this.prisma.analytics.create({
        data: {
          eventType: eventDto.eventType,
          category: eventDto.category,
          userId: eventDto.userId,
          sessionId: eventDto.sessionId,
          resourceId: eventDto.resourceId,
          action: eventDto.action,
          metadata: eventDto.metadata,
          value: eventDto.value,
          duration: eventDto.duration,
          ipAddress: eventDto.ipAddress,
          userAgent: eventDto.userAgent,
          statusCode: eventDto.statusCode,
          errorMessage: eventDto.errorMessage,
        },
      });
    } catch (error) {
      // Log error but don't throw - analytics shouldn't break the main flow
      console.error('Failed to track analytics event:', error);
    }
  }

  /**
   * Track API usage
   */
  async trackApiUsage(
    userId: string | undefined,
    action: string,
    duration: number,
    statusCode: number,
    ipAddress?: string,
    userAgent?: string,
    metadata?: any
  ): Promise<void> {
    await this.trackEvent({
      eventType: AnalyticsEventType.API_CALL,
      category: AnalyticsCategory.API_USAGE,
      userId,
      action,
      duration,
      statusCode,
      ipAddress,
      userAgent,
      metadata,
      errorMessage: statusCode >= 400 ? `HTTP ${statusCode}` : undefined,
    });
  }

  /**
   * Track user activity
   */
  async trackUserActivity(
    userId: string,
    action: string,
    metadata?: any,
    sessionId?: string
  ): Promise<void> {
    await this.trackEvent({
      eventType: this.getEventTypeFromAction(action),
      category: AnalyticsCategory.USER_ACTIVITY,
      userId,
      sessionId,
      action,
      metadata,
    });
  }

  /**
   * Track business events
   */
  async trackBusinessEvent(
    action: string,
    value?: number,
    userId?: string,
    resourceId?: string,
    metadata?: any
  ): Promise<void> {
    await this.trackEvent({
      eventType: this.getEventTypeFromAction(action),
      category: AnalyticsCategory.BUSINESS,
      userId,
      resourceId,
      action,
      value,
      metadata,
    });
  }

  /**
   * Track errors
   */
  async trackError(
    error: Error,
    userId?: string,
    action?: string,
    metadata?: any
  ): Promise<void> {
    await this.trackEvent({
      eventType: AnalyticsEventType.ERROR_OCCURRED,
      category: AnalyticsCategory.ERRORS,
      userId,
      action: action || 'unknown_error',
      errorMessage: error.message,
      metadata: {
        ...metadata,
        stack: error.stack,
        name: error.name,
      },
    });
  }

  /**
   * Get analytics summary
   */
  async getAnalyticsSummary(
    days: number = 30,
    userId?: string
  ): Promise<AnalyticsSummaryResponse> {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const whereClause = {
      createdAt: { gte: startDate },
      ...(userId && { userId }),
    };

    const [
      totalEvents,
      eventsByType,
      eventsByCategory,
      topActions,
      recentEvents,
      performanceMetrics,
    ] = await Promise.all([
      this.prisma.analytics.count({ where: whereClause }),

      this.prisma.analytics.groupBy({
        by: ['eventType'],
        _count: true,
        where: whereClause,
      }),

      this.prisma.analytics.groupBy({
        by: ['category'],
        _count: true,
        where: whereClause,
      }),

      this.prisma.analytics.groupBy({
        by: ['action'],
        _count: true,
        where: whereClause,
        orderBy: { _count: { action: 'desc' } },
        take: 10,
      }),

      this.prisma.analytics.findMany({
        where: whereClause,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 50,
      }),

      this.getPerformanceMetrics(whereClause),
    ]);

    return {
      totalEvents,
      eventsByType: eventsByType.reduce(
        (acc, item) => {
          acc[item.eventType] = item._count;
          return acc;
        },
        {} as Record<string, number>
      ),
      eventsByCategory: eventsByCategory.reduce(
        (acc, item) => {
          acc[item.category] = item._count;
          return acc;
        },
        {} as Record<string, number>
      ),
      topActions: topActions.map((item) => ({
        action: item.action,
        count: item._count,
      })),
      recentEvents: recentEvents.map((event) => ({
        ...event,
        value: event.value ? Number(event.value) : null,
      })) as AnalyticsEventResponse[],
      performanceMetrics,
    };
  }

  /**
   * Get events by date range
   */
  async getEventsByDateRange(
    startDate: Date,
    endDate: Date,
    eventType?: AnalyticsEventType,
    category?: AnalyticsCategory,
    userId?: string,
    limit: number = 100
  ): Promise<AnalyticsEventResponse[]> {
    return this.prisma.analytics
      .findMany({
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
          ...(eventType && { eventType }),
          ...(category && { category }),
          ...(userId && { userId }),
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
      })
      .then(
        (events) =>
          events.map((event) => ({
            ...event,
            value: event.value ? Number(event.value) : null,
          })) as AnalyticsEventResponse[]
      );
  }

  /**
   * Get user-specific analytics
   */
  async getUserAnalyticsEvents(
    userId: string,
    days: number = 30,
    limit: number = 100
  ): Promise<AnalyticsEventResponse[]> {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    return this.prisma.analytics
      .findMany({
        where: {
          userId,
          createdAt: { gte: startDate },
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: limit,
      })
      .then(
        (events) =>
          events.map((event) => ({
            ...event,
            value: event.value ? Number(event.value) : null,
          })) as AnalyticsEventResponse[]
      );
  }

  private getEventTypeFromAction(action: string): AnalyticsEventType {
    const actionMap: Record<string, AnalyticsEventType> = {
      login: AnalyticsEventType.USER_LOGIN,
      register: AnalyticsEventType.USER_REGISTER,
      'order.created': AnalyticsEventType.ORDER_CREATED,
      'payment.completed': AnalyticsEventType.PAYMENT_COMPLETED,
      'service.used': AnalyticsEventType.SERVICE_USED,
      'feature.used': AnalyticsEventType.FEATURE_USED,
    };

    return actionMap[action] || AnalyticsEventType.API_CALL;
  }

  private async getPerformanceMetrics(whereClause: any) {
    const [avgDuration, errorCount, totalCount] = await Promise.all([
      this.prisma.analytics.aggregate({
        _avg: { duration: true },
        where: {
          ...whereClause,
          duration: { not: null },
          eventType: AnalyticsEventType.API_CALL,
        },
      }),
      this.prisma.analytics.count({
        where: {
          ...whereClause,
          category: AnalyticsCategory.ERRORS,
        },
      }),
      this.prisma.analytics.count({
        where: whereClause,
      }),
    ]);

    return {
      averageResponseTime: avgDuration._avg.duration || 0,
      errorRate: totalCount > 0 ? (errorCount / totalCount) * 100 : 0,
      totalErrors: errorCount,
    };
  }
}
