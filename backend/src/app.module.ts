import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { UsersModule } from './modules/users/users.module';
import { ServicesModule } from './modules/services/services.module';
import { PackagesModule } from './modules/packages/packages.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { UserServicesModule } from './modules/user-services/user-services.module';
import { ApiKeysModule } from './modules/api-keys/api-keys.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { SyncModule } from './modules/sync/sync.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    CommonModule,
    UsersModule,
    ServicesModule,
    PackagesModule,
    OrdersModule,
    PaymentsModule,
    UserServicesModule,
    ApiKeysModule,
    AnalyticsModule,
    SyncModule,
    HealthModule,
  ],
})
export class AppModule {}
