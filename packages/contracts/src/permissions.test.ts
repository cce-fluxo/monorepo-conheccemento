import { describe, expect, it } from 'vitest';
import { hasPermission, ROLE_NAMES, roles } from './permissions.js';
import { Role } from './users.js';

describe('perfis e permissões', () => {
  it('o enum Role segue a lista de perfis', () => {
    expect(ROLE_NAMES).toEqual(Object.keys(roles));
    expect(Role.options).toEqual(ROLE_NAMES);
    expect(Role.safeParse('perfil-que-nao-existe').success).toBe(false);
  });

  it('user usa as próprias anotações, mas não gere usuários', () => {
    expect(hasPermission('user', { note: ['create', 'read', 'update', 'delete'] })).toBe(true);
    expect(hasPermission('user', { user: ['list'] })).toBe(false);
    expect(hasPermission('user', { session: ['revoke'] })).toBe(false);
  });

  it('admin gere usuários e sessões', () => {
    expect(hasPermission('admin', { user: ['list', 'ban', 'set-role'] })).toBe(true);
    expect(hasPermission('admin', { session: ['revoke'] })).toBe(true);
  });

  it('pede todas as ações: basta faltar uma para negar', () => {
    expect(hasPermission('user', { note: ['read'], user: ['list'] })).toBe(false);
  });

  it('sem perfil, perfil desconhecido ou nome de propriedade do Object: nega', () => {
    expect(hasPermission(null, { note: ['read'] })).toBe(false);
    expect(hasPermission('', { note: ['read'] })).toBe(false);
    expect(hasPermission('visitante', { note: ['read'] })).toBe(false);
    expect(hasPermission('constructor', { note: ['read'] })).toBe(false);
    expect(hasPermission('__proto__', { note: ['read'] })).toBe(false);
  });

  it('aceita mais de um perfil separado por vírgula, como o Better Auth grava', () => {
    expect(hasPermission('user, admin', { user: ['list'] })).toBe(true);
  });
});
