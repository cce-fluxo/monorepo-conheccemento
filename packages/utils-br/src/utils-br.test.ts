import { describe, expect, it } from 'vitest';
import {
  formatBRL,
  formatCep,
  formatCnpj,
  formatCpf,
  formatDate,
  formatPhone,
  isValidCep,
  isValidCnpj,
  isValidCpf,
  isValidPhone,
  maskCpf,
} from './index.js';

describe('CPF', () => {
  it('aceita CPF válido com e sem máscara', () => {
    expect(isValidCpf('529.982.247-25')).toBe(true);
    expect(isValidCpf('52998224725')).toBe(true);
  });
  it('recusa dígito errado, tamanho errado e sequência repetida', () => {
    expect(isValidCpf('529.982.247-26')).toBe(false);
    expect(isValidCpf('1234567890')).toBe(false);
    expect(isValidCpf('111.111.111-11')).toBe(false);
  });
  it('formata e mascara', () => {
    expect(formatCpf('52998224725')).toBe('529.982.247-25');
    expect(maskCpf('52998224725')).toBe('***.982.247-**');
  });
});

describe('CNPJ', () => {
  it('aceita CNPJ numérico', () => {
    expect(isValidCnpj('11.222.333/0001-81')).toBe(true);
    expect(isValidCnpj('11222333000182')).toBe(false);
  });
  it('aceita CNPJ alfanumérico (regra de 2026)', () => {
    // Exemplo publicado pela Receita Federal.
    expect(isValidCnpj('12.ABC.345/01DE-35')).toBe(true);
    expect(isValidCnpj('12ABC34501DE36')).toBe(false);
  });
  it('recusa sequência repetida', () => {
    expect(isValidCnpj('00000000000000')).toBe(false);
  });
  it('formata', () => {
    expect(formatCnpj('11222333000181')).toBe('11.222.333/0001-81');
    expect(formatCnpj('12abc34501de35')).toBe('12.ABC.345/01DE-35');
  });
});

describe('CEP e telefone', () => {
  it('valida e formata CEP', () => {
    expect(isValidCep('01310-100')).toBe(true);
    expect(isValidCep('0131010')).toBe(false);
    expect(formatCep('01310100')).toBe('01310-100');
  });
  it('valida e formata telefone', () => {
    expect(isValidPhone('(11) 98765-4321')).toBe(true);
    expect(isValidPhone('1133334444')).toBe(true);
    expect(isValidPhone('11887654321')).toBe(false);
    expect(formatPhone('11987654321')).toBe('(11) 98765-4321');
    expect(formatPhone('1133334444')).toBe('(11) 3333-4444');
  });
});

describe('formatação', () => {
  it('formata centavos em reais', () => {
    expect(formatBRL(123456).replace(/\s/g, ' ')).toBe('R$ 1.234,56');
  });
  it('usa o fuso de São Paulo', () => {
    expect(formatDate('2026-12-01T02:00:00Z')).toBe('30/11/2026');
  });
});
