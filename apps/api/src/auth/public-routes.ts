/**
 * Rotas abertas (sem login), além das do próprio Better Auth em /api/auth.
 * O teste de inventário falha se surgir rota pública fora desta lista.
 * Mudar esta lista exige revisão do líder técnico (CODEOWNERS).
 */
export const PUBLIC_ROUTES = ['GET /health'] as const;
