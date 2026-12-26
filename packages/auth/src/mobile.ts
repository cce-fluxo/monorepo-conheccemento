import { expoClient } from '@better-auth/expo/client';
import { createAuthClient } from 'better-auth/react';
import { AUTH_BASE_PATH, clientPlugins } from './plugins.js';

/** O app passa o módulo expo-secure-store; nada de sessão no AsyncStorage. */
export type SecureStorage = NonNullable<Parameters<typeof expoClient>[0]>['storage'];

/**
 * Cliente do app mobile. A sessão é guardada no SecureStore (Keychain/Keystore)
 * e enviada como cookie pelo próprio cliente. A URL da API vem do perfil do EAS.
 */
export function createMobileAuthClient(options: {
  baseURL: string;
  scheme: string;
  storage: SecureStorage;
  onTwoFactorRedirect?: () => void;
}) {
  return createAuthClient({
    baseURL: options.baseURL,
    basePath: AUTH_BASE_PATH,
    plugins: [
      expoClient({
        scheme: options.scheme,
        storagePrefix: options.scheme,
        storage: options.storage,
      }),
      ...clientPlugins(options),
    ],
  });
}

export type MobileAuthClient = ReturnType<typeof createMobileAuthClient>;
export { authErrorMessage } from './errors.js';
