import { BadRequestException, Inject, Injectable, Logger } from '@nestjs/common';
import type { AcceptConsentInput, LegalDocument } from '@repo/contracts';
import { AuditService } from '../audit/audit.service.js';
import { ENV } from '../config/config.module.js';
import type { Env } from '../config/env.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PrivacyRegistry } from './privacy.registry.js';

const DAY = 24 * 60 * 60 * 1000;

@Injectable()
export class PrivacyService {
  private readonly logger = new Logger(PrivacyService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly registry: PrivacyRegistry,
    private readonly audit: AuditService,
    @Inject(ENV) private readonly env: Env,
  ) {}

  private currentVersions(): Record<LegalDocument, string> {
    return { terms: this.env.LEGAL_TERMS_VERSION, privacy: this.env.LEGAL_PRIVACY_VERSION };
  }

  async consentStatus(userId: string) {
    const versions = this.currentVersions();
    const consents = await this.prisma.consent.findMany({
      where: { userId },
      orderBy: { acceptedAt: 'desc' },
    });
    return {
      documents: (Object.keys(versions) as LegalDocument[]).map((document) => {
        const accepted = consents.find((c) => c.document === document)?.version ?? null;
        return {
          document,
          currentVersion: versions[document],
          acceptedVersion: accepted,
          pending: accepted !== versions[document],
        };
      }),
    };
  }

  /** Só aceita a versão vigente: o cliente não escolhe a versão que o titular aceitou. */
  async acceptConsent(userId: string, input: AcceptConsentInput) {
    if (input.version !== this.currentVersions()[input.document]) {
      throw new BadRequestException('Versão do documento desatualizada. Recarregue a página.');
    }
    const consent = await this.prisma.consent.create({ data: { userId, ...input } });
    return {
      ...consent,
      document: input.document,
      channel: input.channel,
    };
  }

  /** Exportação pelo titular: a conta e o que cada módulo registrou. */
  async exportData(userId: string, requestId?: string) {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { id: true, name: true, email: true, image: true, createdAt: true, updatedAt: true },
    });
    const consents = await this.prisma.consent.findMany({ where: { userId } });
    const sections: Record<string, unknown> = { account: user, consents };
    for (const section of this.registry.all()) {
      sections[section.name] = await section.export(userId);
    }
    await this.audit.record({
      actorId: userId,
      action: 'privacy.export',
      targetType: 'user',
      targetId: userId,
      requestId,
    });
    return { exportedAt: new Date(), sections };
  }

  /**
   * Pedido de exclusão: bloqueia a conta e encerra as sessões agora; a anonimização
   * roda depois da carência (ACCOUNT_DELETION_GRACE_DAYS), no job de retenção.
   */
  async requestDeletion(userId: string, requestId?: string) {
    const now = new Date();
    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: {
          deletionRequestedAt: now,
          banned: true,
          banReason: 'Exclusão solicitada pelo titular',
        },
      }),
      this.prisma.session.deleteMany({ where: { userId } }),
    ]);
    await this.audit.record({
      actorId: userId,
      action: 'privacy.deletion_requested',
      targetType: 'user',
      targetId: userId,
      requestId,
    });
    return { scheduledFor: new Date(now.getTime() + this.env.ACCOUNT_DELETION_GRACE_DAYS * DAY) };
  }

  /** Anonimiza contas cuja carência venceu. Chamado pelo job diário. */
  async anonymizeDueAccounts(now = new Date()): Promise<number> {
    const limit = new Date(now.getTime() - this.env.ACCOUNT_DELETION_GRACE_DAYS * DAY);
    const users = await this.prisma.user.findMany({
      where: { deletionRequestedAt: { lte: limit }, anonymizedAt: null },
      select: { id: true },
      take: 100,
    });
    for (const { id } of users) {
      for (const section of this.registry.all()) await section.erase(id);
      await this.prisma.$transaction([
        this.prisma.consent.deleteMany({ where: { userId: id } }),
        this.prisma.session.deleteMany({ where: { userId: id } }),
        this.prisma.account.deleteMany({ where: { userId: id } }),
        this.prisma.twoFactor.deleteMany({ where: { userId: id } }),
        this.prisma.user.update({
          where: { id },
          data: {
            name: 'Usuário removido',
            email: `removido+${id}@example.invalid`,
            image: null,
            anonymizedAt: now,
          },
        }),
      ]);
      await this.audit.record({
        actorId: null,
        action: 'privacy.anonymized',
        targetType: 'user',
        targetId: id,
      });
    }
    if (users.length) this.logger.log({ count: users.length }, 'Contas anonimizadas');
    return users.length;
  }
}
