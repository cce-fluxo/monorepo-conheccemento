import { onlyDigits } from './digits.js';

/** Celular ou fixo com DDD, sem o +55. */
export function isValidPhone(value: string): boolean {
  const phone = onlyDigits(value);
  if (phone.length === 11) return /^[1-9]{2}9\d{8}$/.test(phone);
  if (phone.length === 10) return /^[1-9]{2}[2-5]\d{7}$/.test(phone);
  return false;
}

/** 11987654321 → (11) 98765-4321 */
export function formatPhone(value: string): string {
  const phone = onlyDigits(value).slice(0, 11);
  if (phone.length <= 10) {
    return phone.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d{1,4})$/, '$1-$2');
  }
  return phone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
}
