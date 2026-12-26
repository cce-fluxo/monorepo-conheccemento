/** Mensagens em português para os erros do Better Auth. Nunca revele se o e-mail existe. */
const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: 'E-mail ou senha incorretos.',
  EMAIL_NOT_VERIFIED:
    'Confirme seu e-mail antes de entrar. Enviamos um link para a sua caixa de entrada.',
  USER_ALREADY_EXISTS: 'Não foi possível criar a conta com este e-mail.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Não foi possível criar a conta com este e-mail.',
  PASSWORD_TOO_SHORT: 'A senha é curta demais.',
  PASSWORD_TOO_LONG: 'A senha é longa demais.',
  INVALID_TOKEN: 'O link expirou ou já foi usado. Peça um novo.',
  BANNED_USER: 'Esta conta está bloqueada.',
  INVALID_CODE: 'Código inválido.',
  INVALID_TWO_FACTOR_CODE: 'Código inválido.',
};

export function authErrorMessage(
  error: { code?: string; status?: number; message?: string } | null | undefined,
): string {
  if (!error) return 'Algo deu errado. Tente de novo.';
  if (error.status === 429) return 'Muitas tentativas. Aguarde um pouco e tente de novo.';
  // 5xx: API fora do ar (o proxy do Next responde 500) ou erro interno. Nunca mostra o detalhe.
  if (error.status !== undefined && error.status >= 500) {
    return 'Não foi possível falar com o servidor. Tente de novo em instantes.';
  }
  return (error.code && MESSAGES[error.code]) || 'Algo deu errado. Tente de novo.';
}
