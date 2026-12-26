import { onlyAlphanumeric } from './digits.js';

const WEIGHTS_1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const WEIGHTS_2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

// Desde julho de 2026 a Receita emite CNPJ alfanumérico: as 12 primeiras posições
// aceitam letras, e cada caractere vale (código ASCII - 48). Os dígitos verificadores
// continuam numéricos. A regra vale também para os CNPJs só com números.
function charValue(char: string): number {
  return char.charCodeAt(0) - 48;
}

function checkDigit(base: string, weights: number[]): number {
  let sum = 0;
  for (let i = 0; i < base.length; i += 1) {
    sum += charValue(base[i] ?? '0') * (weights[i] ?? 0);
  }
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

/** Valida CNPJ numérico ou alfanumérico, com ou sem máscara. */
export function isValidCnpj(value: string): boolean {
  const cnpj = onlyAlphanumeric(value);
  if (!/^[0-9A-Z]{12}\d{2}$/.test(cnpj)) return false;
  if (/^(\d)\1{13}$/.test(cnpj)) return false;
  const first = checkDigit(cnpj.slice(0, 12), WEIGHTS_1);
  const second = checkDigit(cnpj.slice(0, 13), WEIGHTS_2);
  return first === Number(cnpj[12]) && second === Number(cnpj[13]);
}

/** 11222333000181 → 11.222.333/0001-81 */
export function formatCnpj(value: string): string {
  const cnpj = onlyAlphanumeric(value).slice(0, 14);
  return cnpj
    .replace(/^(\w{2})(\w)/, '$1.$2')
    .replace(/^(\w{2})\.(\w{3})(\w)/, '$1.$2.$3')
    .replace(/^(\w{2})\.(\w{3})\.(\w{3})(\w)/, '$1.$2.$3/$4')
    .replace(/(\w{4})(\w{1,2})$/, '$1-$2');
}
