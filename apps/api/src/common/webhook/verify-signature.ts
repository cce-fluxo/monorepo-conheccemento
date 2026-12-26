import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Confere a assinatura HMAC-SHA256 de um webhook (pagamento, NF-e etc.).
 * Use o corpo bruto (req.rawBody), nunca o JSON já convertido.
 * Webhook sem assinatura válida deve responder 401 e não fazer nada.
 */
export function isValidWebhookSignature(
  rawBody: Buffer | string,
  signature: string | undefined,
  secret: string,
): boolean {
  if (!signature) return false;
  const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
  const received = signature.replace(/^sha256=/, '');
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(received, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}
