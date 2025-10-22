import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';

/**
 * Decorator to transform response data.
 * Useful for converting database entities to API response DTOs.
 *
 * @example
 * ```typescript
 * class UserResponseDto {
 *   @TransformResponse()
 *   id: string;
 *
 *   @TransformResponse()
 *   email: string;
 *
 *   @TransformResponse(({ obj }) => obj.firstName + ' ' + obj.lastName)
 *   fullName: string;
 * }
 * ```
 */
export function TransformResponse<T = unknown>(
  transformFn?: (params: {
    value: T;
    obj: Record<string, unknown>;
    key: string;
  }) => unknown
) {
  return applyDecorators(
    Transform(transformFn || (({ value }) => value), { toPlainOnly: true })
  );
}

/**
 * Decorator to exclude properties from response serialization.
 *
 * @example
 * ```typescript
 * class UserResponseDto {
 *   id: string;
 *   email: string;
 *
 *   @ExcludeResponse()
 *   password: string;
 * }
 * ```
 */
export function ExcludeResponse() {
  return TransformResponse(() => undefined);
}
