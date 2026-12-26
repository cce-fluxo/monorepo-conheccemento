import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { HealthCheck, HealthCheckService, HealthIndicatorService } from '@nestjs/terminus';
import { SkipThrottle } from '@nestjs/throttler';
import { Public } from '../auth/decorators.js';
import { MailService } from '../mail/mail.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { StorageService } from '../storage/storage.service.js';

@ApiTags('health')
@Controller({ path: 'health', version: VERSION_NEUTRAL })
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly indicator: HealthIndicatorService,
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
    private readonly mail: MailService,
  ) {}

  private async check(key: string, probe: () => Promise<unknown>) {
    const status = this.indicator.check(key);
    try {
      await probe();
      return status.up();
    } catch {
      // Sem detalhes do erro na resposta pública.
      return status.down();
    }
  }

  @Get()
  @Public()
  @SkipThrottle()
  @HealthCheck()
  run() {
    return this.health.check([
      () => this.check('database', () => this.prisma.$queryRaw`SELECT 1`),
      () => this.check('storage', () => this.storage.ping()),
      () => this.check('mail', () => this.mail.verify()),
    ]);
  }
}
