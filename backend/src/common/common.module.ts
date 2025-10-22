import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaService } from './prisma.service';
import { RedisService } from './redis.service';
import { RateLimitService } from './rate-limit.service';

/**
 * Common module that provides shared services, decorators, and interceptors
 * across the application.
 */
@Module({
  imports: [AuthModule],
  providers: [PrismaService, RedisService, RateLimitService],
  exports: [AuthModule, PrismaService, RedisService, RateLimitService],
})
export class CommonModule {}
