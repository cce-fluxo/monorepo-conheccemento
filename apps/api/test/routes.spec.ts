// Inventário de rotas: falha se surgir rota aberta fora de PUBLIC_ROUTES, rota de admin sem
// papel admin, rota sem permissão de perfil fora de SELF_SERVICE_ROUTES, ou se o guard global sumir.
import { RequestMethod, VERSION_NEUTRAL } from '@nestjs/common';
import { METHOD_METADATA, PATH_METADATA, VERSION_METADATA } from '@nestjs/common/constants';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DiscoveryService, MetadataScanner, Reflector } from '@nestjs/core';
import { AuthGuard } from '@thallesp/nestjs-better-auth';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PERMISSIONS_KEY } from '../src/auth/decorators.js';
import { PUBLIC_ROUTES } from '../src/auth/public-routes.js';
import { SELF_SERVICE_ROUTES } from '../src/auth/self-service-routes.js';
import { createStubbedApp } from '../src/testing/stub-app.js';

interface RouteInfo {
  route: string;
  isPublic: boolean;
  roles: string[] | undefined;
  permissions: Record<string, string[]> | undefined;
}

function join(...parts: (string | undefined)[]) {
  return `/${parts
    .filter((part): part is string => Boolean(part))
    .map((part) => part.replace(/^\/|\/$/g, ''))
    .filter(Boolean)
    .join('/')}`;
}

let app: NestExpressApplication;
let routes: RouteInfo[];
let discovery: DiscoveryService;

beforeAll(async () => {
  app = await createStubbedApp();
  discovery = app.get(DiscoveryService, { strict: false });
  const scanner = app.get(MetadataScanner, { strict: false });
  const reflector = app.get(Reflector, { strict: false });

  routes = [];
  for (const wrapper of discovery.getControllers()) {
    const { instance, metatype } = wrapper;
    if (!instance || !metatype) continue;
    const prototype = Object.getPrototypeOf(instance) as Record<string, unknown>;
    const base = Reflect.getMetadata(PATH_METADATA, metatype) as string | undefined;
    for (const name of scanner.getAllMethodNames(prototype)) {
      const handler = prototype[name] as object;
      const path = Reflect.getMetadata(PATH_METADATA, handler) as string | undefined;
      const method = Reflect.getMetadata(METHOD_METADATA, handler) as RequestMethod | undefined;
      if (path === undefined || method === undefined) continue;
      const version = (Reflect.getMetadata(VERSION_METADATA, handler) ??
        Reflect.getMetadata(VERSION_METADATA, metatype) ??
        '1') as string | symbol;
      const prefix = version === VERSION_NEUTRAL ? undefined : `v${String(version)}`;
      const targets = [handler as () => void, metatype];
      routes.push({
        route: `${RequestMethod[method]} ${join(prefix, base, path)}`,
        isPublic: Boolean(
          reflector.getAllAndOverride<boolean>('PUBLIC', targets) ||
          reflector.getAllAndOverride<boolean>('OPTIONAL', targets),
        ),
        roles: reflector.getAllAndOverride<string[]>('ROLES', targets),
        permissions: reflector.getAllAndOverride<Record<string, string[]>>(
          PERMISSIONS_KEY,
          targets,
        ),
      });
    }
  }
});

afterAll(async () => {
  await app.close();
});

describe('inventário de rotas', () => {
  it('encontra as rotas da aplicação', () => {
    expect(routes.length).toBeGreaterThan(5);
  });

  it('só as rotas listadas em PUBLIC_ROUTES são abertas', () => {
    const open = routes
      .filter((r) => r.isPublic && !r.route.includes(' /api/auth'))
      .map((r) => r.route)
      .sort();
    expect(open).toEqual([...PUBLIC_ROUTES].sort());
  });

  it('toda rota de admin exige o papel admin', () => {
    const admin = routes.filter((r) => r.route.includes('/admin'));
    expect(admin.length).toBeGreaterThan(0);
    for (const route of admin) expect(route.roles, route.route).toContain('admin');
  });

  it('fora de "minha conta", toda rota logada exige permissão de perfil', () => {
    const semPermissao = routes
      .filter((r) => !r.isPublic && !r.route.includes(' /api/auth'))
      .filter((r) => !r.roles?.length && !r.permissions)
      .map((r) => r.route)
      .sort();
    expect(semPermissao).toEqual([...SELF_SERVICE_ROUTES].sort());
  });

  it('o guard global do Better Auth está registrado', () => {
    const guards = discovery.getProviders().filter((wrapper) => wrapper.metatype === AuthGuard);
    expect(guards.length).toBeGreaterThan(0);
  });
});
