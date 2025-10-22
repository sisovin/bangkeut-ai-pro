import { Injectable, Logger } from '@nestjs/common';
import * as winston from 'winston';
import * as path from 'path';

@Injectable()
export class LoggingService {
  private readonly logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
      ),
      defaultMeta: { service: 'bangkeut-ai-pro-backend' },
      transports: [
        // Write all logs with importance level of `error` or less to `error.log`
        new winston.transports.File({
          filename: path.join(process.cwd(), 'logs', 'error.log'),
          level: 'error',
        }),
        // Write all logs with importance level of `info` or less to `combined.log`
        new winston.transports.File({
          filename: path.join(process.cwd(), 'logs', 'combined.log'),
        }),
      ],
    });

    // If we're not in production then log to the `console` with the format:
    // `${info.level}: ${info.message} JSON.stringify({ ...rest }) `
    if (process.env.NODE_ENV !== 'production') {
      this.logger.add(
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          ),
        })
      );
    }
  }

  error(message: string, meta?: any): void {
    this.logger.error(message, meta);
  }

  warn(message: string, meta?: any): void {
    this.logger.warn(message, meta);
  }

  info(message: string, meta?: any): void {
    this.logger.info(message, meta);
  }

  debug(message: string, meta?: any): void {
    this.logger.debug(message, meta);
  }

  // HTTP request logging
  logRequest(
    method: string,
    url: string,
    statusCode: number,
    responseTime: number,
    userId?: string
  ): void {
    this.logger.info('HTTP Request', {
      method,
      url,
      statusCode,
      responseTime: `${responseTime}ms`,
      userId,
    });
  }

  // Database operation logging
  logDatabase(
    operation: string,
    table: string,
    duration: number,
    success: boolean,
    error?: string
  ): void {
    this.logger.info('Database Operation', {
      operation,
      table,
      duration: `${duration}ms`,
      success,
      error,
    });
  }

  // Authentication logging
  logAuth(
    action: string,
    userId?: string,
    ipAddress?: string,
    userAgent?: string,
    success: boolean = true
  ): void {
    this.logger.info('Authentication Event', {
      action,
      userId,
      ipAddress,
      userAgent,
      success,
    });
  }

  // Business logic logging
  logBusiness(
    action: string,
    userId?: string,
    resourceId?: string,
    details?: any
  ): void {
    this.logger.info('Business Event', {
      action,
      userId,
      resourceId,
      details,
    });
  }

  // Performance monitoring
  logPerformance(operation: string, duration: number, metadata?: any): void {
    this.logger.info('Performance Metric', {
      operation,
      duration: `${duration}ms`,
      ...metadata,
    });
  }
}
