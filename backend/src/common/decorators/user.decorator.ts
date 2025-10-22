import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '@prisma/client';

/**
 * Parameter decorator that extracts the current user from the request.
 * Must be used with JwtAuthGuard or similar authentication guard.
 *
 * @example
 * ```typescript
 * @Get('profile')
 * getProfile(@User() user: User) {
 *   return user;
 * }
 *
 * @Get('profile/id')
 * getProfile(@User('id') userId: string) {
 *   return { userId };
 * }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: keyof User, ctx: ExecutionContext): User | User[keyof User] => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as User;

    if (!user) {
      throw new Error(
        'User not found in request. Make sure to use an authentication guard.'
      );
    }

    return data ? user[data] : user;
  }
);
