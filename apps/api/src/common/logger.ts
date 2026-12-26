import { randomUUID } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import type { Params } from 'nestjs-pino';
import type { Env } from '../config/env.js';

/**
 * Campos que nunca aparecem no log. Some a lista quando o projeto tiver campos novos
 * de dado pessoal ou segredo.
 */
export const REDACT_PATHS = [
  'req.headers.authorization',
  'req.headers.cookie',
  'res.headers["set-cookie"]',
  '*.password',
  '*.newPassword',
  '*.currentPassword',
  '*.token',
  '*.accessToken',
  '*.refreshToken',
  '*.secret',
  '*.cpf',
  '*.cnpj',
  '*.email',
  '*.phone',
  '*.birthDate',
];

const UUID = /^[0-9a-f-]{36}$/i;

export function loggerParams(env: Env): Params {
  return {
    pinoHttp: {
      level: env.LOG_LEVEL,
      redact: { paths: REDACT_PATHS, censor: '[oculto]' },
      // Um request-id por requisição; aceitamos o do proxy só se for um UUID.
      genReqId: (req: IncomingMessage) => {
        const incoming = req.headers['x-request-id'];
        return typeof incoming === 'string' && UUID.test(incoming) ? incoming : randomUUID();
      },
      customProps: () => ({ env: env.APP_ENV }),
      // Corpo da requisição nunca vai para o log; só método, rota e status.
      serializers: {
        req: (req: { id: string; method: string; url: string }) => ({
          id: req.id,
          method: req.method,
          url: req.url?.split('?')[0],
        }),
      },
      autoLogging: { ignore: (req) => req.url === '/health' },
      transport:
        env.APP_ENV === 'local' && env.NODE_ENV !== 'test'
          ? { target: 'pino-pretty', options: { singleLine: true } }
          : undefined,
    },
  };
}
