// src/common/guards/refresh-token.guard.ts
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class RefreshTokenGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const token = request.cookies?.refresh_token;

    if (!token) {
      throw new UnauthorizedException('Refresh token not found');
    }

    request.user = { refreshToken: token };
    return true;
  }
}
