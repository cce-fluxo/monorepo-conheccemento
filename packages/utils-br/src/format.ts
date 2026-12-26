const TIME_ZONE = 'America/Sao_Paulo';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Valor em centavos → "R$ 1.234,56". Guarde dinheiro sempre em centavos (inteiro). */
export function formatBRL(cents: number): string {
  return brl.format(cents / 100);
}

/** Data no fuso de São Paulo: "01/12/2026". */
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: TIME_ZONE }).format(new Date(date));
}

/** Data e hora no fuso de São Paulo: "01/12/2026, 14:30". */
export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: TIME_ZONE,
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date));
}
