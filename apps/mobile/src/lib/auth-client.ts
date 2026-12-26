import { createMobileAuthClient } from '@repo/auth/mobile';
import * as SecureStore from 'expo-secure-store';
import { env } from './env';

/** Sessão no SecureStore (Keychain no iOS, Keystore no Android). */
export const authClient = createMobileAuthClient({
  baseURL: env.apiUrl,
  scheme: env.scheme,
  storage: SecureStore,
});
