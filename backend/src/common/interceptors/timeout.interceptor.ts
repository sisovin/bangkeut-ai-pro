import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  RequestTimeoutException,
} from '@nestjs/common';
import { Observable, throwError, TimeoutError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

/**
 * Interceptor that adds timeout to requests.
 * Throws RequestTimeoutException if request takes longer than specified time.
 *
 * @example
 * ```typescript
 * @UseInterceptors(new TimeoutInterceptor(5000)) // 5 second timeout
 * @Get('slow-operation')
 * getSlowOperation() {
 *   return this.service.slowOperation();
 * }
 * ```
 */
@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  constructor(private readonly timeoutMs: number = 30000) {} // Default 30 seconds

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;

    return next.handle().pipe(
      timeout(this.timeoutMs),
      catchError((error) => {
        if (error instanceof TimeoutError) {
          this.logger.warn(
            `Request timeout: ${method} ${url} - Timeout: ${this.timeoutMs}ms`
          );
          return throwError(
            () =>
              new RequestTimeoutException(
                `Request timeout after ${this.timeoutMs}ms`
              )
          );
        }
        return throwError(() => error);
      })
    );
  }

  private readonly logger = {
    warn: (message: string) => console.warn(`[TimeoutInterceptor] ${message}`),
  };
}
