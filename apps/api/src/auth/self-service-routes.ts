/**
 * Rotas de "minha conta": qualquer pessoa logada usa, sempre sobre os próprios dados, sem
 * depender do perfil. Toda outra rota declara `@RequirePermission()` (ou `@AdminOnly()`); o
 * teste de inventário falha se surgir rota sem nenhum dos dois fora desta lista.
 * Rota nova aqui só com motivo no PR: na dúvida, use `@RequirePermission()`.
 */
export const SELF_SERVICE_ROUTES = [
  'GET /v1/me',
  'PATCH /v1/me',
  'DELETE /v1/me',
  'GET /v1/me/consents',
  'POST /v1/me/consents',
  'GET /v1/me/export',
  'POST /v1/uploads',
  'POST /v1/uploads/confirm',
] as const;
