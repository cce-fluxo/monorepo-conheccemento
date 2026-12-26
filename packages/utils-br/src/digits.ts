/** Remove tudo que não é dígito. */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/** Remove tudo que não é letra ou dígito e passa para maiúsculas (CNPJ alfanumérico). */
export function onlyAlphanumeric(value: string): string {
  return value.replace(/[^0-9a-z]/gi, '').toUpperCase();
}
