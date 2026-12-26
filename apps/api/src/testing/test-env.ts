/**
 * Valores seguros para testes e para gerar o OpenAPI sem .env.
 * Só preenche o que não estiver definido; nunca use em produção.
 */
export const TEST_ENV: Record<string, string> = {
  NODE_ENV: 'test',
  APP_ENV: 'local',
  LOG_LEVEL: 'warn',
  API_URL: 'http://localhost:3333',
  WEB_URL: 'http://localhost:3000',
  ADMIN_URL: 'http://localhost:3001',
  CORS_ORIGINS: 'http://localhost:3000,http://localhost:3001',
  DATABASE_URL: 'postgresql://app:app@localhost:5432/app_test',
  BETTER_AUTH_SECRET: 'teste-teste-teste-teste-teste-teste-teste',
  FIELD_ENCRYPTION_KEY: '0'.repeat(64),
  SMTP_URL: 'log',
  S3_ENDPOINT: 'http://localhost:9000',
  S3_BUCKET: 'app-private',
  S3_ACCESS_KEY_ID: 'rustfs-dev',
  S3_SECRET_ACCESS_KEY: 'rustfs-dev-secret',
  S3_FORCE_PATH_STYLE: 'true',
  ADMIN_2FA_REQUIRED: 'true',
  REQUIRE_EMAIL_VERIFICATION: 'true',
};

export function applyTestEnv(overrides: Record<string, string> = {}): void {
  for (const [key, value] of Object.entries({ ...TEST_ENV, ...overrides })) {
    process.env[key] ??= value;
  }
}
