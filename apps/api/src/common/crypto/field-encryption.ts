import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

const PREFIX = 'enc:v1:';
const ALGORITHM = 'aes-256-gcm';

function keyFrom(hex: string): Buffer {
  const key = Buffer.from(hex, 'hex');
  if (key.length !== 32) throw new Error('FIELD_ENCRYPTION_KEY precisa ter 32 bytes');
  return key;
}

export function isEncrypted(value: string): boolean {
  return value.startsWith(PREFIX);
}

/** Criptografa com AES-256-GCM. Formato: enc:v1:<iv>:<tag>:<conteúdo>, em base64url. */
export function encryptValue(plain: string, keyHex: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, keyFrom(keyHex), iv);
  const content = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return PREFIX + [iv, tag, content].map((part) => part.toString('base64url')).join(':');
}

export function decryptValue(stored: string, keyHex: string): string {
  if (!isEncrypted(stored)) return stored;
  const [iv, tag, content] = stored.slice(PREFIX.length).split(':');
  if (!iv || !tag || content === undefined) throw new Error('Valor criptografado malformado');
  const decipher = createDecipheriv(ALGORITHM, keyFrom(keyHex), Buffer.from(iv, 'base64url'));
  decipher.setAuthTag(Buffer.from(tag, 'base64url'));
  return Buffer.concat([
    decipher.update(Buffer.from(content, 'base64url')),
    decipher.final(),
  ]).toString('utf8');
}
