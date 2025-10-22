import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsGateway } from './analytics.gateway';
import { ReportingService } from './reporting.service';
import { CommonModule } from '../../common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [AnalyticsController],
  providers: [AnalyticsService, AnalyticsGateway, ReportingService],
  exports: [AnalyticsService, AnalyticsGateway, ReportingService],
})
export class AnalyticsModule {}
