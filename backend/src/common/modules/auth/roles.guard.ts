import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';

export interface RequestWithUser extends Request {
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      'roles',
      [context.getHandler(), context.getClass()]
    );

    if (!requiredRoles) {
      return true; // No roles required, allow access
    }

    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    // Check if user has required role
    const hasRequiredRole = requiredRoles.some((role) => {
      switch (role) {
        case UserRole.SUPER_ADMIN:
          return user.role === UserRole.SUPER_ADMIN;
        case UserRole.ADMIN:
          return (
            user.role === UserRole.ADMIN || user.role === UserRole.SUPER_ADMIN
          );
        case UserRole.MODERATOR:
          return (
            user.role === UserRole.MODERATOR ||
            user.role === UserRole.ADMIN ||
            user.role === UserRole.SUPER_ADMIN
          );
        case UserRole.USER:
          return true; // All authenticated users can access USER level
        default:
          return false;
      }
    });

    if (!hasRequiredRole) {
      throw new ForbiddenException(
        `Insufficient permissions. Required roles: ${requiredRoles.join(', ')}`
      );
    }

    return true;
  }
}

// Decorator to set required roles on routes
export const Roles = (...roles: UserRole[]) => {
  return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    Reflect.defineMetadata('roles', roles, descriptor.value);
  };
};
