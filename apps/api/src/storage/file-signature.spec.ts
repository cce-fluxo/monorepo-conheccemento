import { describe, expect, it } from 'vitest';
import { matchesSignature } from './file-signature.js';

const bytes = (...values: number[]) => Uint8Array.from(values);
const text = (value: string) => Uint8Array.from(Buffer.from(value));

describe('assinatura de arquivo', () => {
  it('reconhece JPEG, PNG, WebP e PDF', () => {
    expect(matchesSignature('image/jpeg', bytes(0xff, 0xd8, 0xff, 0xe0))).toBe(true);
    expect(
      matchesSignature('image/png', bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)),
    ).toBe(true);
    expect(matchesSignature('image/webp', text('RIFF\u0000\u0000\u0000\u0000WEBPVP8 '))).toBe(true);
    expect(matchesSignature('application/pdf', text('%PDF-1.7'))).toBe(true);
  });
  it('recusa conteúdo que não bate com o tipo declarado', () => {
    expect(matchesSignature('image/png', text('<html>'))).toBe(false);
    expect(matchesSignature('application/pdf', bytes(0xff, 0xd8, 0xff))).toBe(false);
    expect(matchesSignature('text/html', text('<html>'))).toBe(false);
  });
});
