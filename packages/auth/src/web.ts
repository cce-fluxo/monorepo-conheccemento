import { createAuthClient } from 'better-auth/react';
import { AUTH_BASE_PATH, clientPlugins } from './plugins.js';

/**
 * Cliente do web e do admin. A sessão fica em cookie httpOnly: o JavaScript da página
 * nunca vê o token. O Next faz proxy de /api/auth para a API, então a URL é a do próprio site.
 */
export function createWebAuthClient(
  options: { baseURL?: string; onTwoFactorRedirect?: () => void } = {},
) {
  return createAuthClient({
    baseURL: options.baseURL,
    basePath: AUTH_BASE_PATH,
    plugins: [...clientPlugins(options)],
  });
}

export type WebAuthClient = ReturnType<typeof createWebAuthClient>;
export { authErrorMessage } from './errors.js';
