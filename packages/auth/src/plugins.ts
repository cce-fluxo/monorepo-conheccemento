import { roles as rolePermissions, statement } from '@repo/contracts';
import { adminClient, twoFactorClient } from 'better-auth/client/plugins';
import { createAccessControl } from 'better-auth/plugins/access';

/** Mesmos perfis da API (packages/contracts/src/permissions.ts), no formato do Better Auth. */
function accessControl() {
  const ac = createAccessControl(statement);
  const roles = Object.fromEntries(
    Object.entries(rolePermissions).map(([name, permissions]) => [name, ac.newRole(permissions)]),
  );
  return { ac, roles };
}

/** Plugins do cliente; precisam bater com os plugins do servidor (apps/api/src/auth). */
export function clientPlugins(options: { onTwoFactorRedirect?: () => void } = {}) {
  return [
    adminClient(accessControl()),
    twoFactorClient({ onTwoFactorRedirect: options.onTwoFactorRedirect }),
  ] as const;
}

export const AUTH_BASE_PATH = '/api/auth';
