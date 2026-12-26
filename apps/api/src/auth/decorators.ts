import {
  applyDecorators,
  type CanActivate,
  createParamDecorator,
  type ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { hasPermission, type Permissions } from '@repo/contracts';
import { AllowAnonymous, OptionalAuth, Roles } from '@thallesp/nestjs-better-auth';
import type { Request } from 'express';
import { ENV } from '../config/config.module.js';
import type { Env } from '../config/env.js';
import type { AuthUser } from './auth.factory.js';

/**
 * Toda rota exige sessão (guard global do Better Auth). Use @Public() só quando a rota
 * precisa mesmo ser aberta, e registre-a em public-routes.ts: o teste de inventário confere.
 */
export const Public = AllowAnonymous;

export { OptionalAuth, Roles };

/** Usuário da sessão atual. Use o id dele para filtrar tudo o que pertence ao usuário. */
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest<Request & { user?: AuthUser }>();
  return request.user;
});

@Injectable()
export class AdminTwoFactorGuard implements CanActivate {
  constructor(@Inject(ENV) private readonly env: Env) {}

  canActivate(context: ExecutionContext): boolean {
    if (!this.env.ADMIN_2FA_REQUIRED) return true;
    const request = context.switchToHttp().getRequest<Request & { user?: AuthUser }>();
    if (request.user?.twoFactorEnabled) return true;
    throw new ForbiddenException(
      'Ative a verificação em duas etapas para acessar a área de admin.',
    );
  }
}

export const PERMISSIONS_KEY = 'PERMISSIONS';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<Permissions | undefined>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required) return true;
    const request = context.switchToHttp().getRequest<Request & { user?: AuthUser }>();
    if (hasPermission(request.user?.role, required)) return true;
    throw new ForbiddenException('Seu perfil não tem permissão para esta ação.');
  }
}

/**
 * Ação que o perfil precisa ter, ex.: `@RequirePermission({ note: ['read'] })`. Os perfis ficam
 * em packages/contracts/src/permissions.ts. A posse (de quem é o registro) continua no service.
 */
export function RequirePermission(permissions: Permissions) {
  return applyDecorators(SetMetadata(PERMISSIONS_KEY, permissions), UseGuards(PermissionGuard));
}

/** Rota só para administradores, com 2FA ativo. */
export function AdminOnly() {
  return applyDecorators(Roles(['admin']), UseGuards(AdminTwoFactorGuard));
}
