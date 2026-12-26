import { describe, expect, it } from 'vitest';
import { renderResetPassword, renderVerifyEmail } from './index.js';

describe('templates de e-mail', () => {
  it('renderiza a recuperação de senha com o link', async () => {
    const email = await renderResetPassword({
      appName: 'CCE Base',
      name: 'Ana',
      url: 'https://app.example.com/redefinir-senha?token=abc',
    });
    expect(email.subject).toBe('Redefina sua senha no CCE Base');
    expect(email.html).toContain('https://app.example.com/redefinir-senha?token=abc');
    expect(email.text).toContain('15 minutos');
  });

  it('escapa o nome do usuário', async () => {
    const email = await renderVerifyEmail({
      appName: 'CCE Base',
      name: '<script>alert(1)</script>',
      url: 'https://app.example.com/verificar-email?token=abc',
    });
    expect(email.html).not.toContain('<script>alert(1)</script>');
  });
});
