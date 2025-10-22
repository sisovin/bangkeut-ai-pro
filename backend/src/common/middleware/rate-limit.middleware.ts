import {
  Injectable,
  NestMiddleware,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { RateLimitService } from '../rate-limit.service';

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  constructor(private readonly rateLimitService: RateLimitService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
      let limiterType: 'general' | 'auth' | 'strict' = 'general';

      // Determine limiter type based on route
      if (req.path.startsWith('/api/v1/auth')) {
        limiterType = 'auth';
      } else if (req.path.includes('/users') || req.path.includes('/admin')) {
        limiterType = 'strict';
      }

      await this.rateLimitService.consume(clientIp, limiterType);

      // Add rate limit headers
      const remaining = await this.rateLimitService.getRemainingPoints(
        clientIp,
        limiterType
      );
      const resetTime = await this.rateLimitService.getResetTime(
        clientIp,
        limiterType
      );

      res.set({
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': new Date(Date.now() + resetTime).toISOString(),
      });

      next();
    } catch (rejRes) {
      const resetTime = await this.rateLimitService.getResetTime(
        req.ip || req.connection.remoteAddress || 'unknown'
      );

      res.set({
        'X-RateLimit-Reset': new Date(Date.now() + resetTime).toISOString(),
        'Retry-After': Math.ceil(resetTime / 1000).toString(),
      });

      throw new HttpException(
        {
          statusCode: HttpStatus.TOO_MANY_REQUESTS,
          message: 'Too many requests',
          error: 'Rate limit exceeded',
        },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
  }
}
