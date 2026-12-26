import { Injectable } from '@nestjs/common';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface AuditEntry {
  actorId: string | null;
  action: string;
  targetType?: string;
  targetId?: string;
  requestId?: string;
  /** Contexto da ação. Nunca coloque aqui o dado pessoal em si. */
  metadata?: Prisma.InputJsonValue;
}

/** Trilha de auditoria: acesso a dado pessoal, exportações e ações de admin. */
@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async record(entry: AuditEntry): Promise<void> {
    await this.prisma.auditLog.create({ data: entry });
  }
}
