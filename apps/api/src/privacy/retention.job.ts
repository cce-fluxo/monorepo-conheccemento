import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PrivacyService } from './privacy.service.js';

/**
 * Retenção: todo dia às 3h (horário de Brasília) anonimiza as contas com exclusão vencida.
 * Some aqui as regras de retenção por tabela que a gerência definir.
 * Com mais de uma instância da API, mova para uma fila (BullMQ) ou use um lock.
 */
@Injectable()
export class RetentionJob {
  constructor(private readonly privacy: PrivacyService) {}

  @Cron('0 3 * * *', { name: 'privacy-retention', timeZone: 'America/Sao_Paulo' })
  async run() {
    await this.privacy.anonymizeDueAccounts();
  }
}
