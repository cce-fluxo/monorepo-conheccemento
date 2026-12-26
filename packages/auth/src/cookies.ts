import { getSessionCookie } from 'better-auth/cookies';

/** Igual a advanced.cookiePrefix na API. */
export const COOKIE_PREFIX = 'app';

/** Só confere se o cookie existe (checagem rápida no proxy do Next); não valida a sessão. */
export function hasSessionCookie(request: Request | Headers): boolean {
  return Boolean(getSessionCookie(request, { cookiePrefix: COOKIE_PREFIX }));
}
