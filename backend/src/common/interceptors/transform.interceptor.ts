import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { classToPlain } from 'class-transformer';

/**
 * Interceptor that transforms response data using class-transformer.
 * Automatically converts class instances to plain objects and applies transformations.
 *
 * @example
 * ```typescript
 * @UseInterceptors(TransformInterceptor)
 * @Get('users')
 * getUsers() {
 *   return this.userService.findAll();
 * }
 * ```
 */
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // If data is an array, transform each item
        if (Array.isArray(data)) {
          return data.map((item) => this.transformData(item));
        }

        // Transform single object
        return this.transformData(data);
      })
    );
  }

  private transformData(data: any): any {
    // If data is a class instance, transform it to plain object
    if (data && typeof data === 'object' && data.constructor !== Object) {
      return classToPlain(data);
    }

    // Return as-is for primitive types and plain objects
    return data;
  }
}
