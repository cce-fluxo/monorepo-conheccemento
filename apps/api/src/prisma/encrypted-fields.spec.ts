import { randomBytes } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { decryptResult, encryptArgs } from './encrypted-fields.js';

const key = randomBytes(32).toString('hex');

describe('extensão de criptografia', () => {
  it('cifra campos marcados no create e no update', () => {
    const args = { data: { healthNotes: 'asma', name: 'Ana' } };
    encryptArgs(args, ['healthNotes'], key);
    expect(args.data.healthNotes).toMatch(/^enc:v1:/);
    expect(args.data.name).toBe('Ana');

    const update = { data: { healthNotes: { set: 'rinite' } } };
    encryptArgs(update, ['healthNotes'], key);
    expect(update.data.healthNotes.set).toMatch(/^enc:v1:/);
  });

  it('decifra registros e listas', () => {
    const args = { data: [{ healthNotes: 'a' }, { healthNotes: 'b' }] };
    encryptArgs(args, ['healthNotes'], key);
    const result = decryptResult(args.data, ['healthNotes'], key);
    expect(result.map((r) => r.healthNotes)).toEqual(['a', 'b']);
    expect(decryptResult(null, ['healthNotes'], key)).toBeNull();
  });
});
