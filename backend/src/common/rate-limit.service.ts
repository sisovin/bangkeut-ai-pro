import { Injectable } from '@nestjs/common';
import { RateLimiterMemory } from 'rate-limiter-flexible';

@Injectable()
export class RateLimitService {
  private rateLimiters: Map<string, RateLimiterMemory> = new Map();

  constructor() {
    // General API rate limiter - 100 requests per 15 minutes per IP
    this.rateLimiters.set(
      'general',
      new RateLimiterMemory({
        keyPrefix: 'general',
        points: 100,
        duration: 15 * 60, // 15 minutes
      })
    );

    // Auth endpoints rate limiter - 5 requests per hour per IP
    this.rateLimiters.set(
      'auth',
      new RateLimiterMemory({
        keyPrefix: 'auth',
        points: 5,
        duration: 60 * 60, // 1 hour
      })
    );

    // Strict rate limiter for sensitive operations - 10 requests per hour per IP
    this.rateLimiters.set(
      'strict',
      new RateLimiterMemory({
        keyPrefix: 'strict',
        points: 10,
        duration: 60 * 60, // 1 hour
      })
    );
  }

  getLimiter(
    type: 'general' | 'auth' | 'strict' = 'general'
  ): RateLimiterMemory {
    return this.rateLimiters.get(type)!;
  }

  async consume(
    key: string,
    type: 'general' | 'auth' | 'strict' = 'general'
  ): Promise<void> {
    const limiter = this.getLimiter(type);
    await limiter.consume(key);
  }

  async getRemainingPoints(
    key: string,
    type: 'general' | 'auth' | 'strict' = 'general'
  ): Promise<number> {
    const limiter = this.getLimiter(type);
    const res = await limiter.get(key);
    return res ? res.remainingPoints : limiter.points;
  }

  async getResetTime(
    key: string,
    type: 'general' | 'auth' | 'strict' = 'general'
  ): Promise<number> {
    const limiter = this.getLimiter(type);
    const res = await limiter.get(key);
    return res ? res.msBeforeNext : 0;
  }
}
