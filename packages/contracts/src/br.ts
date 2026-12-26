import {
  isValidCep,
  isValidCnpj,
  isValidCpf,
  isValidPhone,
  onlyAlphanumeric,
  onlyDigits,
} from '@repo/utils-br';
import { z } from 'zod';

/** Aceita com ou sem máscara e guarda só os dígitos. */
export const Cpf = z.string().transform(onlyDigits).refine(isValidCpf, 'CPF inválido');

/** Aceita CNPJ numérico ou alfanumérico (regra de 2026) e guarda sem máscara. */
export const Cnpj = z.string().transform(onlyAlphanumeric).refine(isValidCnpj, 'CNPJ inválido');

export const Cep = z.string().transform(onlyDigits).refine(isValidCep, 'CEP inválido');

export const Phone = z.string().transform(onlyDigits).refine(isValidPhone, 'Telefone inválido');

/** Dinheiro sempre em centavos, inteiro. */
export const Cents = z.number().int().min(0);
