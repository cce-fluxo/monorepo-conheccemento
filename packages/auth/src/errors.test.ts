import { describe, expect, it } from 'vitest';
import { authErrorMessage } from './errors.js';

const SERVIDOR_FORA = 'Não foi possível falar com o servidor. Tente de novo em instantes.';

describe('authErrorMessage', () => {
  it('traduz o código do Better Auth', () => {
    expect(authErrorMessage({ code: 'INVALID_EMAIL_OR_PASSWORD', status: 401 })).toBe(
      'E-mail ou senha incorretos.',
    );
  });

  it('avisa quando há tentativas demais', () => {
    expect(authErrorMessage({ status: 429 })).toBe(
      'Muitas tentativas. Aguarde um pouco e tente de novo.',
    );
  });

  it.each([500, 502, 503, 504])('avisa que o servidor está fora do ar (status %i)', (status) => {
    // Formato que o better-fetch devolve quando a resposta não é JSON (ex.: proxy sem a API).
    const respostaDoProxy = { status, statusText: 'Internal Server Error' };
    expect(authErrorMessage(respostaDoProxy)).toBe(SERVIDOR_FORA);
  });
  it('cai na mensagem genérica quando não reconhece o erro', () => {
    expect(authErrorMessage({ code: 'ALGO_NOVO', status: 400 })).toBe(
      'Algo deu errado. Tente de novo.',
    );
    expect(authErrorMessage(null)).toBe('Algo deu errado. Tente de novo.');
  });
});
