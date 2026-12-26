import { Inject, Injectable, Logger } from '@nestjs/common';
import { renderResetPassword, renderVerifyEmail, type RenderedEmail } from '@repo/emails';
import { createTransport, type Transporter } from 'nodemailer';
import { ENV } from '../config/config.module.js';
import type { Env } from '../config/env.js';

const MAX_ATTEMPTS = 3;

/** Envio de e-mail com templates de @repo/emails e nova tentativa em caso de falha. */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter;

  constructor(@Inject(ENV) private readonly env: Env) {
    this.transporter =
      env.SMTP_URL === 'log'
        ? createTransport({ jsonTransport: true })
        : createTransport(env.SMTP_URL);
  }

  async sendVerifyEmail(to: string, name: string, url: string) {
    await this.send(to, await renderVerifyEmail({ appName: this.env.APP_NAME, name, url }));
  }

  async sendPasswordReset(to: string, name: string, url: string) {
    await this.send(to, await renderResetPassword({ appName: this.env.APP_NAME, name, url }));
  }

  /** Usado pelo /health. */
  async verify(): Promise<boolean> {
    if (this.env.SMTP_URL === 'log') return true;
    return this.transporter.verify();
  }

  private async send(to: string, email: RenderedEmail) {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
      try {
        await this.transporter.sendMail({ from: this.env.MAIL_FROM, to, ...email });
        return;
      } catch (error) {
        // Nunca registre o destinatário nem o conteúdo: são dados pessoais.
        this.logger.warn({ attempt, err: error }, 'Falha ao enviar e-mail');
        if (attempt === MAX_ATTEMPTS) throw error;
        await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
      }
    }
  }
}
