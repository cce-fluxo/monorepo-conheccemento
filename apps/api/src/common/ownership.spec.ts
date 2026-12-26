import { NotFoundException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { assertOwner } from './ownership.js';

describe('assertOwner', () => {
  it('aceita o dono', () => {
    expect(() => assertOwner({ ownerId: 'a' }, 'a')).not.toThrow();
  });
  it('responde 404 para outro usuário ou recurso inexistente', () => {
    expect(() => assertOwner({ ownerId: 'a' }, 'b')).toThrow(NotFoundException);
    expect(() => assertOwner(null, 'a')).toThrow(NotFoundException);
  });
});
