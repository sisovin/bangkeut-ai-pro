import { SetMetadata } from '@nestjs/common';

/**
 * Decorator to mark routes as public (no authentication required).
 * Routes marked with @Public will be excluded from authentication guards.
 *
 * @example
 * ```typescript
 * @Public()
 * @Get('health')
 * getHealth() {
 *   return { status: 'ok' };
 * }
 * ```
 */
export const Public = () => SetMetadata('isPublic', true);
