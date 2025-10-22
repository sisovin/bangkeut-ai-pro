import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ExceptionResponse {
  message?: string;
  error?: string;
  errors?: unknown[];
  [key: string]: unknown;
}

interface ErrorResponseBody {
  statusCode: number;
  message: string | unknown[];
  error: string;
  timestamp: string;
  path: string;
  errors?: unknown[];
}

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    const exceptionResponse = exception.getResponse();
    let message: string | string[] = 'An error occurred';
    let error = 'Http Exception';
    let errors: string[] | undefined;

    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    } else if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null
    ) {
      const responseObj = exceptionResponse as ExceptionResponse;
      message = responseObj.message || message;
      error = responseObj.error || error;
      // Check for validation errors
      if (responseObj.errors && Array.isArray(responseObj.errors)) {
        errors = responseObj.errors as string[];
        message = responseObj.errors as string[];
      }
    }

    // Log HTTP exceptions with appropriate level
    if (status >= 500) {
      this.logger.error(
        `HTTP ${status} Error: ${Array.isArray(message) ? message.join(', ') : message}`,
        {
          url: request.url,
          method: request.method,
          status,
        }
      );
    } else if (status >= 400) {
      this.logger.warn(
        `HTTP ${status} Error: ${Array.isArray(message) ? message.join(', ') : message}`,
        {
          url: request.url,
          method: request.method,
          status,
        }
      );
    }

    const responseBody: ErrorResponseBody = {
      statusCode: status,
      message,
      error,
      timestamp: new Date().toISOString(),
      path: request.url,
    };

    if (errors) {
      responseBody.errors = errors;
    }

    response.status(status).json(responseBody);
  }
}
