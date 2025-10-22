import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Interceptor that logs HTTP requests and responses.
 * Provides detailed logging for debugging and monitoring.
 *
 * @example
 * ```typescript
 * @UseInterceptors(LoggingInterceptor)
 * @Get('users')
 * getUsers() {
 *   return this.userService.findAll();
 * }
 * ```
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const { method, url, ip, user } = request;
    const userAgent = request.get('User-Agent') || '';
    const startTime = Date.now();

    // Log incoming request
    this.logger.log(
      `Incoming Request: ${method} ${url} - IP: ${ip} - User: ${user?.email || 'Anonymous'} - UserAgent: ${userAgent}`
    );

    return next.handle().pipe(
      tap((data) => {
        const { statusCode } = response;
        const duration = Date.now() - startTime;

        // Log successful response
        this.logger.log(
          `Response: ${method} ${url} - Status: ${statusCode} - Duration: ${duration}ms`
        );

        // Log response data size for large responses
        if (data) {
          const dataSize = JSON.stringify(data).length;
          if (dataSize > 10000) {
            this.logger.warn(
              `Large response detected: ${method} ${url} - Size: ${dataSize} bytes`
            );
          }
        }
      })
    );
  }
}
