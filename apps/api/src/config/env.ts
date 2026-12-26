import { z } from 'zod';

const list = z
  .string()
  .default('')
  .transform((value) =>
    value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  );

/**
 * Todas as variáveis de ambiente da API. A API não sobe se faltar alguma
 * ou se o valor for inválido. Documente cada variável nova no .env.example.
 */
export const EnvSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    /** Ambiente de implantação: muda regras de segurança, não só o build. */
    APP_ENV: z.enum(['local', 'homologacao', 'producao']).default('local'),
    APP_NAME: z.string().min(1).default('CCE Base'),
    PORT: z.coerce.number().int().default(3333),
    LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
    /** Quantos proxies confiáveis há na frente da API (0 = acesso direto). Define o IP real. */
    TRUST_PROXY: z.coerce.number().int().min(0).max(5).default(0),

    /** URL pública da API (usada pelo Better Auth). */
    API_URL: z.url(),
    /** URLs dos fronts: links de e-mail apontam para cá. */
    WEB_URL: z.url(),
    ADMIN_URL: z.url().optional(),
    /** Lista explícita de origens aceitas no CORS, separadas por vírgula. */
    CORS_ORIGINS: list,
    /** Esquema de deep link do app mobile (app.json → expo.scheme). */
    MOBILE_SCHEME: z.string().min(1).default('cce-base'),

    DATABASE_URL: z.string().startsWith('postgres'),
    DATABASE_POOL_MAX: z.coerce.number().int().min(1).max(100).default(10),

    /** Segredo do Better Auth: gere com `openssl rand -base64 32`. */
    BETTER_AUTH_SECRET: z.string().min(32),
    /** Exige 2FA para rotas de admin. Desligue só em desenvolvimento local. */
    ADMIN_2FA_REQUIRED: z.stringbool().default(true),
    REQUIRE_EMAIL_VERIFICATION: z.stringbool().default(true),

    /** Chave da criptografia de campos: 32 bytes em hex (`openssl rand -hex 32`). */
    FIELD_ENCRYPTION_KEY: z.string().regex(/^[0-9a-fA-F]{64}$/, 'use 64 caracteres hexadecimais'),

    /** smtp://usuario:senha@host:porta, ou "log" para não enviar (testes). */
    SMTP_URL: z.string().min(1).default('smtp://localhost:1025'),
    MAIL_FROM: z.string().min(1).default('CCE Base <nao-responda@example.com>'),

    S3_ENDPOINT: z.url().optional(),
    S3_REGION: z.string().default('us-east-1'),
    S3_BUCKET: z.string().min(1),
    S3_ACCESS_KEY_ID: z.string().min(1),
    S3_SECRET_ACCESS_KEY: z.string().min(1),
    S3_FORCE_PATH_STYLE: z.stringbool().default(false),

    /** Dias entre o pedido de exclusão e a anonimização da conta. */
    ACCOUNT_DELETION_GRACE_DAYS: z.coerce.number().int().min(0).default(7),
    /** Versões vigentes dos documentos. Mudou o texto, mude a versão: o app pede novo aceite. */
    LEGAL_TERMS_VERSION: z.string().default('2026-12-01'),
    LEGAL_PRIVACY_VERSION: z.string().default('2026-12-01'),
  })
  .superRefine((env, ctx) => {
    if (env.APP_ENV === 'local') return;
    const urls = [env.API_URL, env.WEB_URL, env.ADMIN_URL, ...env.CORS_ORIGINS].filter(Boolean);
    for (const url of urls) {
      if (!url?.startsWith('https://')) {
        ctx.addIssue({ code: 'custom', message: `fora do ambiente local use https: ${url}` });
      }
    }
    if (!env.ADMIN_2FA_REQUIRED) {
      ctx.addIssue({
        code: 'custom',
        path: ['ADMIN_2FA_REQUIRED'],
        message: 'obrigatório fora do local',
      });
    }
    if (!env.REQUIRE_EMAIL_VERIFICATION) {
      ctx.addIssue({
        code: 'custom',
        path: ['REQUIRE_EMAIL_VERIFICATION'],
        message: 'obrigatório fora do local',
      });
    }
  });

export type Env = z.infer<typeof EnvSchema>;

/** Valida as variáveis e para a aplicação com uma lista clara do que está errado. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = EnvSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Variáveis de ambiente inválidas:\n${problems}`);
  }
  return result.data;
}
