import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, Logger } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:3000', 'https://yourdomain.com'],
    credentials: true,
  },
  namespace: '/analytics',
})
@Injectable()
export class AnalyticsGateway {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(AnalyticsGateway.name);

  constructor(private readonly analyticsService: AnalyticsService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribe_analytics')
  async handleSubscribeAnalytics(
    @MessageBody() data: any,
    @ConnectedSocket() client: Socket
  ) {
    this.logger.log(`Client ${client.id} subscribed to analytics`);

    // Send initial analytics data
    try {
      const analyticsData = await this.analyticsService.getAnalyticsSummary();
      client.emit('analytics_update', {
        type: 'analytics_update',
        data: analyticsData,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      this.logger.error('Failed to send initial analytics data', error);
    }
  }

  @SubscribeMessage('unsubscribe_analytics')
  handleUnsubscribeAnalytics(@ConnectedSocket() client: Socket) {
    this.logger.log(`Client ${client.id} unsubscribed from analytics`);
  }

  // Method to broadcast analytics updates to all connected clients
  async broadcastAnalyticsUpdate() {
    try {
      const analyticsData = await this.analyticsService.getAnalyticsSummary();
      this.server.emit('analytics_update', {
        type: 'analytics_update',
        data: analyticsData,
        timestamp: new Date().toISOString(),
      });
      this.logger.log('Broadcasted analytics update to all clients');
    } catch (error) {
      this.logger.error('Failed to broadcast analytics update', error);
    }
  }

  // Method to send targeted updates (e.g., for specific events)
  async broadcastEvent(eventType: string, eventData: any) {
    this.server.emit('analytics_event', {
      type: eventType,
      data: eventData,
      timestamp: new Date().toISOString(),
    });
    this.logger.log(`Broadcasted ${eventType} event to all clients`);
  }
}
