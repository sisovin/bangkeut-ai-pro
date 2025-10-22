// src/main.ts
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import helmet from 'helmet';
import * as compression from 'compression';
import { Request, Response, NextFunction } from 'express';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ValidationPipeWithErrors } from './common/filters/validation-pipe';
import { RateLimitService } from './common/rate-limit.service';
import { AnalyticsInterceptor } from './common/interceptors/analytics.interceptor';
import { AnalyticsService } from './modules/analytics/analytics.service';
import { SecurityMiddleware } from './common/middleware/security.middleware';
import { PrismaService } from './common/prisma.service';
import { RedisService } from './common/redis.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global filters
  app.useGlobalFilters(new GlobalExceptionFilter(), new HttpExceptionFilter());

  // Security
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", 'data:', 'https:'],
        },
      },
    })
  );

  // Compression
  app.use(
    compression({
      level: 6, // Balanced compression level
      threshold: 1024, // Only compress responses larger than 1KB
    })
  );

  app.use(cookieParser());

  // Security middleware
  app.use(new SecurityMiddleware().use.bind(new SecurityMiddleware()));

  // Performance and security limits
  app.use((req: Request, res: Response, next: NextFunction) => {
    // Set request timeout (30 seconds)
    req.setTimeout(30000);

    // Set response timeout (30 seconds)
    res.setTimeout(30000);

    // Limit request body size to 10MB
    if (
      req.headers['content-length'] &&
      parseInt(req.headers['content-length']) > 10 * 1024 * 1024
    ) {
      res.status(413).json({ error: 'Request entity too large' });
      return;
    }

    next();
  });
  const rateLimitService = app.get(RateLimitService);
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    try {
      const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
      let limiterType: 'general' | 'auth' | 'strict' = 'general';

      // Determine limiter type based on route
      if (req.path.startsWith('/api/v1/auth')) {
        limiterType = 'auth';
      } else if (req.path.includes('/users') || req.path.includes('/admin')) {
        limiterType = 'strict';
      }

      await rateLimitService.consume(clientIp, limiterType);

      // Add rate limit headers
      const remaining = await rateLimitService.getRemainingPoints(
        clientIp,
        limiterType
      );
      const resetTime = await rateLimitService.getResetTime(
        clientIp,
        limiterType
      );

      res.set({
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': new Date(Date.now() + resetTime).toISOString(),
      });

      next();
    } catch (rejRes) {
      const resetTime = await rateLimitService.getResetTime(
        req.ip || req.connection.remoteAddress || 'unknown'
      );

      res.set({
        'X-RateLimit-Reset': new Date(Date.now() + resetTime).toISOString(),
        'Retry-After': Math.ceil(resetTime / 1000).toString(),
      });

      res.status(429).json({
        statusCode: 429,
        message: 'Too many requests',
        error: 'Rate limit exceeded',
      });
    }
  });

  // CORS
  app.enableCors({
    origin: [
      'http://localhost:3000', // Next.js frontend
      'https://yourdomain.com', // Production frontend
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-API-Key'],
  });

  // Global pipes
  app.useGlobalPipes(new ValidationPipeWithErrors());

  // Global interceptors
  const analyticsService = app.get(AnalyticsService);
  app.useGlobalInterceptors(new AnalyticsInterceptor(analyticsService));

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Health check routes (accessible in browser)
  const prismaService = app.get(PrismaService);
  const redisService = app.get(RedisService);

  app.getHttpAdapter().get('/api/v1/health', async (req, res) => {
    const checks = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: 'unknown',
        redis: 'unknown',
      },
      uptime: process.uptime(),
      memory: process.memoryUsage(),
    };

    try {
      // Check database connection
      await prismaService.$queryRaw`SELECT 1`;
      checks.services.database = 'ok';
    } catch (error) {
      checks.services.database = 'error';
      checks.status = 'error';
    }

    try {
      // Check Redis connection
      await redisService.get('health-check');
      checks.services.redis = 'ok';
    } catch (error) {
      checks.services.redis = 'error';
      checks.status = 'error';
    }

    const statusCode = checks.status === 'ok' ? 200 : 503;
    res.status(statusCode).json(checks);
  });

  app.getHttpAdapter().get('/api/v1/health/metrics', (req, res) => {
    res.json({
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch,
      cpuUsage: process.cpuUsage(),
      memoryUsage: process.memoryUsage(),
      uptime: process.uptime(),
    });
  });

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('BangkeutAIPro API')
    .setDescription('The BangkeutAIPro API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3333;
  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`);
}
bootstrap();
