import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AnalyticsService } from '../../modules/analytics/analytics.service';

/**
 * Interceptor that automatically tracks API usage analytics.
 * Can be applied globally or to specific routes/controllers.
 *
 * @example
 * ```typescript
 * // Global usage
 * @UseInterceptors(AnalyticsInterceptor)
 * @Get('users')
 * getUsers() {
 *   return this.userService.findAll();
 * }
 * ```
 */
@Injectable()
export class AnalyticsInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AnalyticsInterceptor.name);

  constructor(private readonly analyticsService: AnalyticsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const { method, url, user, ip } = request;
    const userAgent = request.get('User-Agent') || '';
    const startTime = Date.now();

    // Extract user ID if available
    const userId = user?.id;

    return next.handle().pipe(
      tap(async (data) => {
        const duration = Date.now() - startTime;
        const statusCode = response.statusCode;

        // Track successful API call
        try {
          await this.analyticsService.trackApiUsage(
            userId,
            `${method} ${url}`,
            duration,
            statusCode,
            ip,
            userAgent,
            {
              responseSize: this.calculateResponseSize(data),
              queryParams: request.query,
              bodyKeys: request.body ? Object.keys(request.body) : [],
            }
          );
        } catch (error) {
          this.logger.error(
            `Failed to track analytics for ${method} ${url}:`,
            error
          );
        }
      }),
      catchError(async (error) => {
        const duration = Date.now() - startTime;
        const statusCode = error.status || 500;

        // Track error
        try {
          await this.analyticsService.trackApiUsage(
            userId,
            `${method} ${url}`,
            duration,
            statusCode,
            ip,
            userAgent,
            {
              error: error.message,
              queryParams: request.query,
              bodyKeys: request.body ? Object.keys(request.body) : [],
            }
          );

          // Also track as error event
          await this.analyticsService.trackError(
            error,
            userId,
            `${method} ${url}`
          );
        } catch (analyticsError) {
          this.logger.error(
            `Failed to track error analytics for ${method} ${url}:`,
            analyticsError
          );
        }

        throw error;
      })
    );
  }

  private calculateResponseSize(data: unknown): number {
    try {
      return JSON.stringify(data).length;
    } catch {
      return 0;
    }
  }
}
