// Os perfis de packages/contracts precisam valer igual no guard da API e no Better Auth.
import { hasPermission, roles, statement } from '@repo/contracts';
import { adminAc, defaultStatements } from 'better-auth/plugins/admin/access';
import { describe, expect, it } from 'vitest';
import { betterAuthAccessControl } from '../src/auth/auth.factory.js';

describe('perfis e permissões', () => {
  it('as ações de usuário e sessão são as do plugin admin do Better Auth', () => {
    expect(statement.user).toEqual(defaultStatements.user);
    expect(statement.session).toEqual(defaultStatements.session);
  });

  it('o admin tem pelo menos o que o admin padrão do Better Auth tem', () => {
    expect(roles.admin.user).toEqual(adminAc.statements.user);
    expect(roles.admin.session).toEqual(adminAc.statements.session);
  });

  it('o Better Auth recebe os mesmos perfis e decide igual ao guard', () => {
    const { roles: authRoles } = betterAuthAccessControl();
    expect(Object.keys(authRoles)).toEqual(Object.keys(roles));

    const pedidos = [
      { note: ['read'] },
      { note: ['create', 'delete'] },
      { user: ['list'] },
      { user: ['impersonate-admins'] },
      { session: ['revoke'] },
      { note: ['read'], user: ['ban'] },
    ] as const;
    for (const [name, role] of Object.entries(authRoles)) {
      for (const pedido of pedidos) {
        const copia = JSON.parse(JSON.stringify(pedido)) as Parameters<typeof hasPermission>[1];
        expect(role?.authorize(copia).success, `${name} ${JSON.stringify(pedido)}`).toBe(
          hasPermission(name, copia),
        );
      }
    }
  });
});
