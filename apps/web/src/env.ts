import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

/** Variáveis validadas na subida e no build. Variável nova: declare aqui e no .env.example. */
export const env = createEnv({
  server: {
    API_URL: z.url(),
  },
  client: {
    NEXT_PUBLIC_APP_NAME: z.string().min(1).default('CCE Base'),
  },
  runtimeEnv: {
    API_URL: process.env.API_URL,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  },
  emptyStringAsUndefined: true,
});
