import { applyDecorators, Type } from '@nestjs/common';
import { ApiResponse, ApiResponseOptions } from '@nestjs/swagger';

/**
 * Decorator for consistent API response documentation.
 * Combines success and error responses with proper typing.
 *
 * @example
 * ```typescript
 * @ApiResponseDecorator(UserResponseDto, 'User data retrieved successfully')
 * @Get('profile')
 * getProfile() {
 *   return this.userService.getProfile();
 * }
 * ```
 */
export function ApiResponseDecorator<T>(
  type?: Type<T>,
  description = 'Success',
  statusCode = 200,
  options: Partial<ApiResponseOptions> = {}
) {
  const decorators = [
    ApiResponse({
      status: statusCode,
      description,
      type,
      ...options,
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Invalid input data',
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Authentication required',
    }),
    ApiResponse({
      status: 403,
      description: 'Forbidden - Insufficient permissions',
    }),
    ApiResponse({
      status: 404,
      description: 'Not Found - Resource does not exist',
    }),
    ApiResponse({
      status: 500,
      description: 'Internal Server Error',
    }),
  ];

  return applyDecorators(...decorators);
}
