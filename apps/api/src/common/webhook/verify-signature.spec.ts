import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { isValidWebhookSignature } from './verify-signature.js';

const secret = 'segredo-de-teste';
const body = '{"evento":"pagamento.aprovado"}';
const signature = createHmac('sha256', secret).update(body).digest('hex');

describe('assinatura de webhook', () => {
  it('aceita assinatura válida, com ou sem prefixo', () => {
    expect(isValidWebhookSignature(body, signature, secret)).toBe(true);
    expect(isValidWebhookSignature(body, `sha256=${signature}`, secret)).toBe(true);
  });
  it('recusa assinatura ausente, errada ou corpo alterado', () => {
    expect(isValidWebhookSignature(body, undefined, secret)).toBe(false);
    expect(isValidWebhookSignature(body, 'abc', secret)).toBe(false);
    expect(isValidWebhookSignature(body + ' ', signature, secret)).toBe(false);
  });
});
