import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import {
  AnalyticsService,
  AnalyticsResponse,
  UserAnalyticsResponse,
  ServiceAnalyticsResponse,
  AnalyticsSummaryResponse,
  AnalyticsEventResponse,
} from './analytics.service';
import { JwtAuthGuard } from '../../common/modules/auth/jwt-auth.guard';
import { RolesGuard, Roles } from '../../common/modules/auth/roles.guard';
import {
  IsOptional,
  IsNumber,
  Min,
  IsString,
  IsEnum,
  IsDateString,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import {
  UserRole,
  AnalyticsEventType,
  AnalyticsCategory,
} from '@prisma/client';

class GetUserAnalyticsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 50;
}

class GetRevenueAnalyticsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  days?: number = 30;
}

class GetAnalyticsSummaryQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  days?: number = 30;

  @IsOptional()
  @IsString()
  userId?: string;
}

class GetEventsByDateRangeQueryDto {
  @IsDateString()
  startDate!: string;

  @IsDateString()
  endDate!: string;

  @IsOptional()
  @IsEnum(AnalyticsEventType)
  eventType?: AnalyticsEventType;

  @IsOptional()
  @IsEnum(AnalyticsCategory)
  category?: AnalyticsCategory;

  @IsOptional()
  @IsString()
  userId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 100;
}

class GetUserAnalyticsEventsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  days?: number = 30;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 100;
}

@Controller('analytics')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getOverview(): Promise<AnalyticsResponse> {
    return this.analyticsService.getOverview();
  }

  @Get('users')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getUserAnalytics(
    @Query() query: GetUserAnalyticsQueryDto
  ): Promise<UserAnalyticsResponse[]> {
    return this.analyticsService.getUserAnalytics(query.limit);
  }

  @Get('services')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getServiceAnalytics(): Promise<ServiceAnalyticsResponse[]> {
    return this.analyticsService.getServiceAnalytics();
  }

  @Get('revenue')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getRevenueAnalytics(
    @Query() query: GetRevenueAnalyticsQueryDto
  ): Promise<{
    daily: { date: string; revenue: number; orders: number }[];
    total: number;
  }> {
    return this.analyticsService.getRevenueAnalytics(query.days);
  }

  @Get('summary')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getAnalyticsSummary(
    @Query() query: GetAnalyticsSummaryQueryDto
  ): Promise<AnalyticsSummaryResponse> {
    return this.analyticsService.getAnalyticsSummary(query.days, query.userId);
  }

  @Get('events')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getEventsByDateRange(
    @Query() query: GetEventsByDateRangeQueryDto
  ): Promise<AnalyticsEventResponse[]> {
    return this.analyticsService.getEventsByDateRange(
      new Date(query.startDate),
      new Date(query.endDate),
      query.eventType,
      query.category,
      query.userId,
      query.limit
    );
  }

  @Get('user-events')
  @Roles(UserRole.ADMIN, UserRole.MODERATOR, UserRole.SUPER_ADMIN)
  async getUserAnalyticsEvents(
    @Query('userId') userId: string,
    @Query() query: GetUserAnalyticsEventsQueryDto
  ): Promise<AnalyticsEventResponse[]> {
    return this.analyticsService.getUserAnalyticsEvents(
      userId,
      query.days,
      query.limit
    );
  }
}
