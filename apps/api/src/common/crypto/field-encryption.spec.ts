import { randomBytes } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { decryptValue, encryptValue, isEncrypted } from './field-encryption.js';

const key = randomBytes(32).toString('hex');

describe('criptografia de campo', () => {
  it('cifra e decifra', () => {
    const stored = encryptValue('alergia a dipirona', key);
    expect(isEncrypted(stored)).toBe(true);
    expect(stored).not.toContain('dipirona');
    expect(decryptValue(stored, key)).toBe('alergia a dipirona');
  });

  it('gera valores diferentes para o mesmo texto', () => {
    expect(encryptValue('x', key)).not.toBe(encryptValue('x', key));
  });

  it('recusa conteúdo adulterado ou chave errada', () => {
    const stored = encryptValue('segredo', key);
    const tampered = stored.slice(0, -2) + (stored.endsWith('A') ? 'BB' : 'AA');
    expect(() => decryptValue(tampered, key)).toThrow();
    expect(() => decryptValue(stored, randomBytes(32).toString('hex'))).toThrow();
  });
});
