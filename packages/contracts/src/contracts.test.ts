import { describe, expect, it } from 'vitest';
import { Cnpj, Cpf, CreateNoteInput, IsoDateTime, PaginationQuery, UserProfile } from './index.js';

describe('contracts', () => {
  it('normaliza CPF e CNPJ', () => {
    expect(Cpf.parse('529.982.247-25')).toBe('52998224725');
    expect(Cnpj.parse('12.abc.345/01de-35')).toBe('12ABC34501DE35');
    expect(Cpf.safeParse('111.111.111-11').success).toBe(false);
  });

  it('aplica padrões da paginação', () => {
    expect(PaginationQuery.parse({})).toEqual({ page: 1, pageSize: 20 });
    expect(PaginationQuery.parse({ page: '2', pageSize: '10' })).toEqual({ page: 2, pageSize: 10 });
    expect(PaginationQuery.safeParse({ pageSize: 500 }).success).toBe(false);
  });

  it('converte datas nos dois sentidos', () => {
    const date = new Date('2026-12-01T12:00:00.000Z');
    expect(IsoDateTime.encode(date)).toBe('2026-12-01T12:00:00.000Z');
    expect(IsoDateTime.decode('2026-12-01T12:00:00.000Z')).toEqual(date);
  });

  it('não deixa sair campo fora do contrato', () => {
    const encoded = UserProfile.encode({
      id: 'u1',
      name: 'Ana',
      email: 'ana@example.com',
      emailVerified: true,
      image: null,
      role: 'user',
      createdAt: new Date('2026-12-01T12:00:00.000Z'),
      // @ts-expect-error campo que não está no contrato
      password: 'hash',
    });
    expect(encoded).not.toHaveProperty('password');
  });

  it('valida entrada com mensagem em português', () => {
    const result = CreateNoteInput.safeParse({ title: '' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toMatch(/[Pp]equeno|caractere/);
  });
});
