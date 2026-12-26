import { Controller, Get, Query, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { ZodResponse } from 'nestjs-zod';
import { AuditService } from '../audit/audit.service.js';
import type { AuthUser } from '../auth/auth.factory.js';
import { AdminOnly, CurrentUser } from '../auth/decorators.js';
import { paginate } from '../common/pagination.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdminPageQuery, AdminUserListDto, AuditLogListDto } from './admin.dto.js';

/**
 * Consultas do painel de admin. Ações sobre usuários (bloquear, mudar papel, encerrar
 * sessões) usam as rotas do plugin admin do Better Auth em /api/auth/admin/*.
 */
@ApiTags('admin')
@AdminOnly()
@Controller('admin')
export class AdminController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  @Get('users')
  @ZodResponse({ type: AdminUserListDto, status: 200 })
  async users(
    @CurrentUser() admin: AuthUser,
    @Query() query: AdminPageQuery,
    @Req() req: Request & { id?: string },
  ) {
    await this.audit.record({ actorId: admin.id, action: 'admin.users.list', requestId: req.id });
    const result = await paginate(
      query,
      () => this.prisma.user.count(),
      ({ skip, take }) =>
        this.prisma.user.findMany({
          orderBy: { createdAt: 'desc' },
          skip,
          take,
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            banned: true,
            emailVerified: true,
            twoFactorEnabled: true,
            createdAt: true,
          },
        }),
    );
    return {
      ...result,
      data: result.data.map((user) => ({
        ...user,
        role: user.role === 'admin' ? ('admin' as const) : ('user' as const),
        banned: user.banned ?? false,
        twoFactorEnabled: user.twoFactorEnabled ?? false,
      })),
    };
  }

  @Get('audit-logs')
  @ZodResponse({ type: AuditLogListDto, status: 200 })
  auditLogs(@Query() query: AdminPageQuery) {
    return paginate(
      query,
      () => this.prisma.auditLog.count(),
      ({ skip, take }) =>
        this.prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, skip, take }),
    );
  }
}
