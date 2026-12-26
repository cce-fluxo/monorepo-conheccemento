import type { NestExpressApplication } from '@nestjs/platform-express';
import type { RoleName } from '@repo/contracts';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/bootstrap.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

export const ORIGIN = 'http://localhost:3000';
export const PASSWORD = 'senha-forte-de-teste-123';

export async function createTestApp() {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  const app = moduleRef.createNestApplication<NestExpressApplication>({
    bodyParser: false,
    logger: false,
  });
  configureApp(app);
  await app.init();
  return { app, prisma: app.get(PrismaService) };
}

export async function resetData(prisma: PrismaService) {
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE notes, consents, audit_logs, sessions, accounts, verifications, two_factors, rate_limits, users CASCADE',
  );
}

/** Cadastra, confirma o e-mail direto no banco e faz login. Devolve um agente com o cookie. */
export async function signUpAndLogin(
  app: NestExpressApplication,
  prisma: PrismaService,
  email: string,
  // Aceita perfil que não existe, para testar o 403 de quem não tem permissão.
  options: { role?: RoleName | (string & {}) } = {},
) {
  // O cadastro tem limite de 3 por minuto; nos testes zeramos o contador antes.
  await prisma.rateLimit.deleteMany();
  const agent = request.agent(app.getHttpServer());
  const signUp = await agent
    .post('/api/auth/sign-up/email')
    .set('Origin', ORIGIN)
    .send({ email, password: PASSWORD, name: 'Pessoa de Teste' });
  if (signUp.status !== 200) throw new Error(`cadastro falhou: ${signUp.status} ${signUp.text}`);

  const user = await prisma.user.update({
    where: { email },
    data: { emailVerified: true, role: options.role ?? 'user' },
  });

  const signIn = await agent
    .post('/api/auth/sign-in/email')
    .set('Origin', ORIGIN)
    .send({ email, password: PASSWORD });
  if (signIn.status !== 200) throw new Error(`login falhou: ${signIn.status} ${signIn.text}`);
  return { agent, user };
}
