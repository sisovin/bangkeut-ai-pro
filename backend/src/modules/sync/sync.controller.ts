import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SyncService, SyncData, SyncResult } from './sync.service';

@ApiTags('sync')
@Controller('sync')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Get()
  @ApiOperation({ summary: 'Get data changes since last sync' })
  @ApiResponse({ status: 200, description: 'Sync data retrieved successfully' })
  async getSyncData(
    @Request() req: any,
    @Query('lastSyncTimestamp') lastSyncTimestamp?: string
  ): Promise<SyncData> {
    return this.syncService.getSyncData(req.user.id, lastSyncTimestamp);
  }

  @Post()
  @ApiOperation({ summary: 'Sync data from client to server' })
  @ApiResponse({ status: 200, description: 'Data synced successfully' })
  @ApiResponse({ status: 400, description: 'Sync failed' })
  async syncFromClient(
    @Request() req: any,
    @Body() clientData: SyncData
  ): Promise<SyncResult> {
    return this.syncService.syncFromClient(req.user.id, clientData);
  }

  @Post('bidirectional')
  @ApiOperation({ summary: 'Perform bidirectional sync' })
  @ApiResponse({ status: 200, description: 'Bidirectional sync completed' })
  @ApiResponse({ status: 400, description: 'Sync failed' })
  async bidirectionalSync(
    @Request() req: any,
    @Body() clientData: SyncData
  ): Promise<SyncResult & { serverData: SyncData }> {
    return this.syncService.bidirectionalSync(req.user.id, clientData);
  }
}
