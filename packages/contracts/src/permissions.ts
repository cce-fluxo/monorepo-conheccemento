/**
 * Perfis e permissões: quem pode fazer o quê. Fonte única para a API (`@RequirePermission()` e
 * o plugin admin do Better Auth) e para as telas (esconder o que o perfil não pode usar).
 *
 * - Permissão diz QUAL ação o perfil pode fazer. Posse diz EM QUAIS registros: `note: ['read']`
 *   deixa ler as próprias anotações. Ler as de outras pessoas pede uma ação própria
 *   (ex.: `read-any`), conferida no service. Veja `docs/adr/0007-perfis-e-permissoes.md`.
 * - Cada pessoa tem um perfil só. Perfil que também faz o que o `user` faz inclui as
 *   permissões dele (`...user`).
 * - Perfil novo: skill `novo-perfil`. Recurso novo: o `pnpm gen:module` acrescenta sozinho.
 *
 * Só dados, sem depender do Better Auth: a API e o pacote auth montam o controle de acesso
 * do Better Auth a partir daqui.
 */
const crud = ['create', 'read', 'update', 'delete'] as const;

export const statement = {
  // `user` e `session`: ações do plugin admin do Better Auth (gerir usuários e sessões).
  // Iguais às do Better Auth; o teste apps/api/test/permissions.spec.ts confere.
  user: [
    'create',
    'list',
    'set-role',
    'ban',
    'impersonate',
    'impersonate-admins',
    'delete',
    'set-password',
    'set-email',
    'set-phone',
    'get',
    'update',
  ],
  session: ['list', 'revoke', 'delete'],
  note: crud,
  // gen:module: recursos novos entram acima desta linha
} as const;

type Statement = typeof statement;

/** Ações de um perfil, por recurso. */
export type RolePermissions = { readonly [R in keyof Statement]?: readonly Statement[R][number][] };

/** Quem se cadastra pelo web ou pelo mobile. Usa só os próprios dados. */
const user = {
  note: crud,
  // gen:module: recursos novos entram acima desta linha
} as const satisfies RolePermissions;

/** Equipe interna, no painel admin (exige 2FA). Gere usuários e sessões. */
const admin = {
  user: [
    'create',
    'list',
    'set-role',
    'ban',
    'impersonate',
    'delete',
    'set-password',
    'set-email',
    'set-phone',
    'get',
    'update',
  ],
  session: ['list', 'revoke', 'delete'],
  note: crud,
  // gen:module: recursos novos entram acima desta linha
} as const satisfies RolePermissions;

export const roles = { user, admin } as const satisfies Record<string, RolePermissions>;

export type RoleName = keyof typeof roles;
export const ROLE_NAMES = Object.keys(roles) as [RoleName, ...RoleName[]];

/** Ações pedidas por recurso, ex.: `{ note: ['read'] }`. */
export type Permissions = { [R in keyof Statement]?: Statement[R][number][] };

/**
 * O perfil pode fazer todas as ações pedidas? Use na API (o guard já usa) e nas telas, só
 * para esconder o que não serve: quem decide é sempre a API. Mesma regra do Better Auth:
 * falta de um recurso ou de uma ação nega tudo.
 */
export function hasPermission(role: string | null | undefined, permissions: Permissions): boolean {
  if (!role) return false;
  const requested = Object.entries(permissions) as [keyof Statement, readonly string[]][];
  if (requested.length === 0) return false;
  return role.split(',').some((name) => {
    const key = name.trim();
    if (!Object.hasOwn(roles, key)) return false;
    const granted: RolePermissions = roles[key as RoleName];
    return requested.every(([resource, actions]) => {
      const allowed: readonly string[] | undefined = granted[resource];
      return Boolean(allowed) && actions.length > 0 && actions.every((a) => allowed?.includes(a));
    });
  });
}
