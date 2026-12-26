import { configureApiClient } from '@repo/api-client';
import { authClient } from './auth-client';
import { env } from './env';

// No mobile não há cookie do navegador: o cliente do Better Auth entrega o cookie guardado no SecureStore.
configureApiClient({
  baseUrl: env.apiUrl,
  credentials: 'omit',
  getHeaders: async () => {
    const cookie = await authClient.getCookie();
    const headers: Record<string, string> = {};
    if (cookie) headers.Cookie = cookie;
    return headers;
  },
});
