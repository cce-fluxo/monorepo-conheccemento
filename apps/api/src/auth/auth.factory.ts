import { expo } from '@better-auth/expo';
import { Logger } from '@nestjs/common';
import { roles as rolePermissions, statement } from '@repo/contracts';
import type { IncomingMessage } from 'node:http';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { APIError, createAuthMiddleware, getSessionFromCtx } from 'better-auth/api';
import { admin, twoFactor } from 'better-auth/plugins';
import { createAccessControl } from 'better-auth/plugins/access';
import type { Env } from '../config/env.js';
import type { PrismaClient } from '../generated/prisma/client.js';

/** O que o Better Auth precisa para mandar e-mails (implementado pelo MailService). */
export interface AuthMailer {
  sendVerifyEmail(to: string, name: string, url: string): Promise<void>;
  sendPasswordReset(to: string, name: string, url: string): Promise<void>;
}

const logger = new Logger('BetterAuth');

export const CLIENT_IP_HEADER = 'x-app-client-ip';

/** Middleware que roda antes do Better Auth: grava o IP real para o rate limit. */
export function clientIpMiddleware(
  req: IncomingMessage & { ip?: string },
  _res: unknown,
  next: () => void,
) {
  req.headers[CLIENT_IP_HEADER] = req.ip ?? req.socket.remoteAddress ?? 'desconhecido';
  next();
}

/**
 * Perfis e permissões de packages/contracts/src/permissions.ts no formato do plugin admin do
 * Better Auth, que os usa nas rotas /api/auth/admin/* (listar, bloquear, mudar perfil).
 */
export function betterAuthAccessControl() {
  const ac = createAccessControl(statement);
  const roles = Object.fromEntries(
    Object.entries(rolePermissions).map(([name, permissions]) => [name, ac.newRole(permissions)]),
  );
  return { ac, roles };
}

/** Rotas do plugin admin que não mexem em outras contas: seguem só as regras do plugin. */
const ADMIN_ROUTES_WITHOUT_2FA = new Set(['/admin/has-permission', '/admin/stop-impersonating']);

/**
 * As rotas /api/auth/admin/* (listar, bloquear, mudar perfil, personificar) exigem 2FA ativo,
 * como o painel e /v1/admin (AdminTwoFactorGuard). Sem sessão, quem decide é o plugin admin:
 * 401 para requisição HTTP, liberado para chamada do próprio servidor.
 */
export function adminTwoFactorHook(env: Pick<Env, 'ADMIN_2FA_REQUIRED'>) {
  return createAuthMiddleware(async (ctx) => {
    if (!env.ADMIN_2FA_REQUIRED) return;
    if (!ctx.path.startsWith('/admin/') || ADMIN_ROUTES_WITHOUT_2FA.has(ctx.path)) return;
    const session = await getSessionFromCtx<{ twoFactorEnabled?: boolean | null }>(ctx);
    if (session && !session.user.twoFactorEnabled) {
      throw new APIError('FORBIDDEN', {
        message: 'Ative a verificação em duas etapas para acessar a área de admin.',
      });
    }
  });
}

/**
 * Configuração do Better Auth. Rotas em /api/auth (cadastro, login, sessão, 2FA, admin).
 * Mudanças aqui afetam a segurança de todos os usuários: exigem revisão do líder técnico.
 */
export function createAuth({
  prisma,
  env,
  mail,
}: {
  prisma: PrismaClient;
  env: Env;
  mail: AuthMailer;
}) {
  const isLocal = env.APP_ENV === 'local';

  return betterAuth({
    appName: env.APP_NAME,
    baseURL: env.API_URL,
    basePath: '/api/auth',
    secret: env.BETTER_AUTH_SECRET,
    telemetry: { enabled: false },
    trustedOrigins: [
      env.WEB_URL,
      ...(env.ADMIN_URL ? [env.ADMIN_URL] : []),
      ...env.CORS_ORIGINS,
      `${env.MOBILE_SCHEME}://`,
      // Expo Go em desenvolvimento.
      ...(isLocal ? ['exp://'] : []),
    ],
    database: prismaAdapter(prisma, { provider: 'postgresql' }),
    advanced: {
      // IDs gerados pelo banco (UUID v7), como no resto do esquema.
      database: { generateId: false },
      useSecureCookies: !isLocal,
      cookiePrefix: 'app',
      // IP real do cliente, calculado pelo Express (trust proxy) e gravado em CLIENT_IP_HEADER
      // por clientIpMiddleware. O cliente não consegue forjar: o valor é sempre sobrescrito.
      ipAddress: { ipAddressHeaders: [CLIENT_IP_HEADER] },
    },
    logger: {
      log: (level, message) => {
        if (level === 'error') logger.error(message);
        else if (level === 'warn') logger.warn(message);
        else logger.debug(message);
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      // Sem cache em cookie: quem é bloqueado ou rebaixado perde o acesso na hora.
      cookieCache: { enabled: false },
    },
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 10,
      maxPasswordLength: 128,
      requireEmailVerification: env.REQUIRE_EMAIL_VERIFICATION,
      resetPasswordTokenExpiresIn: 60 * 15,
      revokeSessionsOnPasswordReset: true,
      // O link aponta para a página do web, que chama /api/auth/reset-password com o token.
      sendResetPassword: async ({ user, token }) => {
        const url = `${env.WEB_URL}/redefinir-senha?token=${encodeURIComponent(token)}`;
        await mail.sendPasswordReset(user.email, user.name, url);
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      expiresIn: 60 * 60,
      sendVerificationEmail: async ({ user, token }) => {
        const url = `${env.WEB_URL}/verificar-email?token=${encodeURIComponent(token)}`;
        await mail.sendVerifyEmail(user.email, user.name, url);
      },
    },
    rateLimit: {
      enabled: true,
      storage: 'database',
      window: 60,
      max: 100,
      customRules: {
        '/sign-in/email': { window: 60, max: 5 },
        '/sign-up/email': { window: 60, max: 3 },
        '/request-password-reset': { window: 60 * 15, max: 3 },
        '/reset-password': { window: 60 * 15, max: 5 },
        '/two-factor/verify-totp': { window: 60, max: 5 },
      },
    },
    hooks: { before: adminTwoFactorHook(env) },
    plugins: [
      // Perfis e permissões vêm de packages/contracts/src/permissions.ts (os mesmos do guard).
      admin({ ...betterAuthAccessControl(), defaultRole: 'user', adminRoles: ['admin'] }),
      twoFactor({ issuer: env.APP_NAME }),
      expo(),
    ],
  });
}

export type Auth = ReturnType<typeof createAuth>;
export type AuthSession = Auth['$Infer']['Session'];
export type AuthUser = AuthSession['user'];
