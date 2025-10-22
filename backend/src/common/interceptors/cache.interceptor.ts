import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Simple in-memory cache interceptor.
 * Caches responses based on request URL and method.
 * Note: This is a basic implementation. For production, consider Redis or similar.
 *
 * @example
 * ```typescript
 * @UseInterceptors(CacheInterceptor)
 * @Get('static-data')
 * getStaticData() {
 *   return this.service.getStaticData();
 * }
 * ```
 */
@Injectable()
export class CacheInterceptor implements NestInterceptor {
  private cache = new Map<string, { data: any; expiry: number }>();
  private readonly ttl: number = 300000; // 5 minutes default

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, query, params, body } = request;

    // Only cache GET requests
    if (method !== 'GET') {
      return next.handle();
    }

    // Create cache key from URL and query params
    const cacheKey = this.generateCacheKey(url, query, params);

    // Check if cached response exists and is not expired
    const cached = this.cache.get(cacheKey);
    if (cached && cached.expiry > Date.now()) {
      this.logger.log(`Cache hit: ${method} ${url}`);
      return of(cached.data);
    }

    // Remove expired cache entry
    if (cached) {
      this.cache.delete(cacheKey);
    }

    return next.handle().pipe(
      tap((data) => {
        // Cache the response
        this.cache.set(cacheKey, {
          data,
          expiry: Date.now() + this.ttl,
        });
        this.logger.log(`Cache set: ${method} ${url}`);
      })
    );
  }

  private generateCacheKey(url: string, query: any, params: any): string {
    const queryString = query ? JSON.stringify(query) : '';
    const paramsString = params ? JSON.stringify(params) : '';
    return `${url}?${queryString}&${paramsString}`;
  }

  /**
   * Clear all cached data
   */
  clearCache(): void {
    this.cache.clear();
    this.logger.log('Cache cleared');
  }

  /**
   * Clear specific cache entry
   */
  clearCacheKey(key: string): void {
    this.cache.delete(key);
    this.logger.log(`Cache key cleared: ${key}`);
  }

  private readonly logger = {
    log: (message: string) => console.log(`[CacheInterceptor] ${message}`),
  };
}
