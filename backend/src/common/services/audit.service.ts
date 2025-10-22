import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

export interface AuditLogEntry {
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private prisma: PrismaService) {}

  async log(entry: AuditLogEntry): Promise<void> {
    try {
      // Log to database
      await this.prisma.auditLog.create({
        data: {
          userId: entry.userId,
          action: entry.action,
          resource: entry.resource,
          resourceId: entry.resourceId,
          details: entry.details ? JSON.stringify(entry.details) : null,
          ipAddress: entry.ipAddress,
          userAgent: entry.userAgent,
          timestamp: entry.timestamp,
        },
      });

      // Log to console for immediate visibility
      this.logger.log(
        `AUDIT: ${entry.action} on ${entry.resource} by user ${entry.userId || 'unknown'}`
      );
    } catch (error) {
      this.logger.error('Failed to log audit entry', error);
    }
  }

  async logAuthEvent(
    userId: string | undefined,
    action: 'login' | 'logout' | 'failed_login' | 'password_change',
    details: Record<string, any>,
    ipAddress?: string,
    userAgent?: string
  ): Promise<void> {
    await this.log({
      userId,
      action,
      resource: 'auth',
      details,
      ipAddress,
      userAgent,
      timestamp: new Date(),
    });
  }

  async logUserEvent(
    userId: string,
    action: 'create' | 'update' | 'delete' | 'role_change',
    targetUserId: string,
    details: Record<string, any>,
    ipAddress?: string,
    userAgent?: string
  ): Promise<void> {
    await this.log({
      userId,
      action,
      resource: 'user',
      resourceId: targetUserId,
      details,
      ipAddress,
      userAgent,
      timestamp: new Date(),
    });
  }

  async logApiEvent(
    userId: string | undefined,
    action: string,
    resource: string,
    resourceId?: string,
    details?: Record<string, any>,
    ipAddress?: string,
    userAgent?: string
  ): Promise<void> {
    await this.log({
      userId,
      action,
      resource,
      resourceId,
      details,
      ipAddress,
      userAgent,
      timestamp: new Date(),
    });
  }
}
