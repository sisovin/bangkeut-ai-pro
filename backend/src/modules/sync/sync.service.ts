import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';
import { RedisService } from '../../common/redis.service';

export interface SyncData {
  packages?: any[];
  orders?: any[];
  payments?: any[];
  userServices?: any[];
  apiKeys?: any[];
  lastSyncTimestamp?: string;
}

export interface SyncResult {
  success: boolean;
  syncedRecords: number;
  conflicts: any[];
  errors: string[];
  lastSyncTimestamp: string;
}

@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService
  ) {}

  /**
   * Get data changes since last sync timestamp
   */
  async getSyncData(
    userId: string,
    lastSyncTimestamp?: string
  ): Promise<SyncData> {
    const since = lastSyncTimestamp ? new Date(lastSyncTimestamp) : new Date(0);

    const [packages, orders, payments, userServices, apiKeys] =
      await Promise.all([
        this.prisma.package.findMany({
          where: { updatedAt: { gt: since } },
        }),
        this.prisma.order.findMany({
          where: {
            userId,
            updatedAt: { gt: since },
          },
          include: { package: true },
        }),
        this.prisma.payment.findMany({
          where: {
            userId,
            updatedAt: { gt: since },
          },
          include: { order: true },
        }),
        this.prisma.userService.findMany({
          where: {
            userId,
            updatedAt: { gt: since },
          },
          include: { service: true, package: true },
        }),
        this.prisma.apiKey.findMany({
          where: {
            userId,
            updatedAt: { gt: since },
          },
        }),
      ]);

    return {
      packages,
      orders,
      payments,
      userServices,
      apiKeys,
      lastSyncTimestamp: new Date().toISOString(),
    };
  }

  /**
   * Sync data from client to server
   */
  async syncFromClient(
    userId: string,
    clientData: SyncData
  ): Promise<SyncResult> {
    const result: SyncResult = {
      success: true,
      syncedRecords: 0,
      conflicts: [],
      errors: [],
      lastSyncTimestamp: new Date().toISOString(),
    };

    try {
      // Sync orders
      if (clientData.orders) {
        for (const order of clientData.orders) {
          try {
            await this.syncOrder(userId, order);
            result.syncedRecords++;
          } catch (error) {
            this.logger.error(`Failed to sync order ${order.id}:`, error);
            const errorMessage =
              error instanceof Error ? error.message : 'Unknown error';
            result.errors.push(`Order ${order.id}: ${errorMessage}`);
          }
        }
      }

      // Sync payments
      if (clientData.payments) {
        for (const payment of clientData.payments) {
          try {
            await this.syncPayment(userId, payment);
            result.syncedRecords++;
          } catch (error) {
            this.logger.error(`Failed to sync payment ${payment.id}:`, error);
            const errorMessage =
              error instanceof Error ? error.message : 'Unknown error';
            result.errors.push(`Payment ${payment.id}: ${errorMessage}`);
          }
        }
      }

      // Sync user services
      if (clientData.userServices) {
        for (const userService of clientData.userServices) {
          try {
            await this.syncUserService(userId, userService);
            result.syncedRecords++;
          } catch (error) {
            this.logger.error(
              `Failed to sync user service ${userService.id}:`,
              error
            );
            const errorMessage =
              error instanceof Error ? error.message : 'Unknown error';
            result.errors.push(
              `UserService ${userService.id}: ${errorMessage}`
            );
          }
        }
      }

      // Sync API keys
      if (clientData.apiKeys) {
        for (const apiKey of clientData.apiKeys) {
          try {
            await this.syncApiKey(userId, apiKey);
            result.syncedRecords++;
          } catch (error) {
            this.logger.error(`Failed to sync API key ${apiKey.id}:`, error);
            const errorMessage =
              error instanceof Error ? error.message : 'Unknown error';
            result.errors.push(`ApiKey ${apiKey.id}: ${errorMessage}`);
          }
        }
      }
    } catch (error) {
      this.logger.error('Sync failed:', error);
      result.success = false;
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      result.errors.push(errorMessage);
    }

    return result;
  }

  /**
   * Perform bidirectional sync
   */
  async bidirectionalSync(
    userId: string,
    clientData: SyncData
  ): Promise<SyncResult & { serverData: SyncData }> {
    // First sync client data to server
    const syncResult = await this.syncFromClient(userId, clientData);

    // Then get server data for client
    const serverData = await this.getSyncData(
      userId,
      clientData.lastSyncTimestamp
    );

    return {
      ...syncResult,
      serverData,
    };
  }

  private async syncOrder(userId: string, orderData: any) {
    const existing = await this.prisma.order.findUnique({
      where: { id: orderData.id },
    });

    if (existing) {
      // Update if client data is newer
      if (new Date(orderData.updatedAt) > new Date(existing.updatedAt)) {
        await this.prisma.order.update({
          where: { id: orderData.id },
          data: {
            status: orderData.status,
            amount: orderData.amount,
            metadata: orderData.metadata,
            updatedAt: new Date(),
          },
        });
      }
    } else {
      // Create new order
      await this.prisma.order.create({
        data: {
          id: orderData.id,
          userId,
          packageId: orderData.packageId,
          status: orderData.status,
          amount: orderData.amount,
          currency: orderData.currency,
          metadata: orderData.metadata,
        },
      });
    }
  }

  private async syncPayment(userId: string, paymentData: any) {
    const existing = await this.prisma.payment.findUnique({
      where: { id: paymentData.id },
    });

    if (existing) {
      // Update if client data is newer
      if (new Date(paymentData.updatedAt) > new Date(existing.updatedAt)) {
        await this.prisma.payment.update({
          where: { id: paymentData.id },
          data: {
            status: paymentData.status,
            method: paymentData.method,
            stripePaymentIntentId: paymentData.stripePaymentIntentId,
            metadata: paymentData.metadata,
            updatedAt: new Date(),
          },
        });
      }
    } else {
      // Create new payment
      await this.prisma.payment.create({
        data: {
          id: paymentData.id,
          orderId: paymentData.orderId,
          userId,
          amount: paymentData.amount,
          currency: paymentData.currency,
          status: paymentData.status,
          method: paymentData.method,
          stripePaymentIntentId: paymentData.stripePaymentIntentId,
          metadata: paymentData.metadata,
        },
      });
    }
  }

  private async syncUserService(userId: string, userServiceData: any) {
    const existing = await this.prisma.userService.findUnique({
      where: { id: userServiceData.id },
    });

    if (existing) {
      // Update if client data is newer
      if (new Date(userServiceData.updatedAt) > new Date(existing.updatedAt)) {
        await this.prisma.userService.update({
          where: { id: userServiceData.id },
          data: {
            expiresAt: new Date(userServiceData.expiresAt),
            credits: userServiceData.credits,
            isActive: userServiceData.isActive,
            updatedAt: new Date(),
          },
        });
      }
    } else {
      // Create new user service
      await this.prisma.userService.create({
        data: {
          id: userServiceData.id,
          userId,
          serviceId: userServiceData.serviceId,
          packageId: userServiceData.packageId,
          expiresAt: new Date(userServiceData.expiresAt),
          credits: userServiceData.credits,
          isActive: userServiceData.isActive,
        },
      });
    }
  }

  private async syncApiKey(userId: string, apiKeyData: any) {
    const existing = await this.prisma.apiKey.findUnique({
      where: { id: apiKeyData.id },
    });

    if (existing) {
      // Update if client data is newer
      if (new Date(apiKeyData.updatedAt) > new Date(existing.updatedAt)) {
        await this.prisma.apiKey.update({
          where: { id: apiKeyData.id },
          data: {
            name: apiKeyData.name,
            lastUsed: apiKeyData.lastUsed
              ? new Date(apiKeyData.lastUsed)
              : null,
            isActive: apiKeyData.isActive,
            updatedAt: new Date(),
          },
        });
      }
    } else {
      // Create new API key
      await this.prisma.apiKey.create({
        data: {
          id: apiKeyData.id,
          userId,
          name: apiKeyData.name,
          key: apiKeyData.key,
          prefix: apiKeyData.prefix,
          lastUsed: apiKeyData.lastUsed ? new Date(apiKeyData.lastUsed) : null,
          isActive: apiKeyData.isActive,
        },
      });
    }
  }
}
