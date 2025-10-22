import { Module } from '@nestjs/common';
import { SyncController } from './sync.controller';
import { SyncService } from './sync.service';
import { PrismaService } from '../../common/prisma.service';
import { RedisService } from '../../common/redis.service';

@Module({
  controllers: [SyncController],
  providers: [SyncService, PrismaService, RedisService],
  exports: [SyncService],
})
export class SyncModule {}
