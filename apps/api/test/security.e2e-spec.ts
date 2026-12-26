import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { PrismaService } from '../src/prisma/prisma.service.js';
import { createTestApp, ORIGIN, PASSWORD, resetData, signUpAndLogin } from './helpers.js';

let app: NestExpressApplication;
let prisma: PrismaService;

beforeAll(async () => {
  ({ app, prisma } = await createTestApp());
  await resetData(prisma);
});

afterAll(async () => {
  await app.close();
});

describe('autenticação', () => {
  it('rota sem sessão responde 401 em problem+json', async () => {
    const res = await request(app.getHttpServer()).get('/v1/me');
    expect(res.status).toBe(401);
    expect(res.headers['content-type']).toContain('application/problem+json');
    expect(res.body).toMatchObject({ status: 401, title: 'Não autenticado' });
  });

  it('/health é público', async () => {
    const res = await request(app.getHttpServer()).get('/health');
    expect([200, 503]).toContain(res.status);
  });

  it('não deixa logar antes de confirmar o e-mail', async () => {
    const server = app.getHttpServer();
    await request(server)
      .post('/api/auth/sign-up/email')
      .set('Origin', ORIGIN)
      .send({ email: 'sem-confirmar@example.com', password: PASSWORD, name: 'Sem Confirmar' });
    const res = await request(server)
      .post('/api/auth/sign-in/email')
      .set('Origin', ORIGIN)
      .send({ email: 'sem-confirmar@example.com', password: PASSWORD });
    expect(res.status).toBe(403);
  });

  it('o perfil não expõe hash, tokens nem campos fora do contrato', async () => {
    const { agent } = await signUpAndLogin(app, prisma, 'perfil@example.com');
    const res = await agent.get('/v1/me');
    expect(res.status).toBe(200);
    expect(Object.keys(res.body).sort()).toEqual(
      ['createdAt', 'email', 'emailVerified', 'id', 'image', 'name', 'role'].sort(),
    );
  });

  it('usuário comum não acessa rotas de admin', async () => {
    const { agent } = await signUpAndLogin(app, prisma, 'comum@example.com');
    expect((await agent.get('/v1/admin/users')).status).toBe(403);
  });

  it('admin sem 2FA é barrado nas rotas de admin', async () => {
    const { agent } = await signUpAndLogin(app, prisma, 'admin@example.com', { role: 'admin' });
    const res = await agent.get('/v1/admin/users');
    expect(res.status).toBe(403);
    expect(res.body.detail).toContain('duas etapas');
  });

  it('as rotas do plugin admin do Better Auth seguem os perfis de packages/contracts', async () => {
    const comum = (await signUpAndLogin(app, prisma, 'comum2@example.com')).agent;
    const admin = await signUpAndLogin(app, prisma, 'admin2@example.com', { role: 'admin' });
    // 2FA ligado depois do login: a sessão continua valendo e o usuário é lido do banco.
    await prisma.user.update({ where: { id: admin.user.id }, data: { twoFactorEnabled: true } });
    expect((await comum.get('/api/auth/admin/list-users')).status).toBe(403);
    expect((await admin.agent.get('/api/auth/admin/list-users')).status).toBe(200);
  });

  it('admin sem 2FA é barrado também nas rotas do plugin admin do Better Auth', async () => {
    const { agent } = await signUpAndLogin(app, prisma, 'admin3@example.com', { role: 'admin' });
    const alvo = (await signUpAndLogin(app, prisma, 'alvo@example.com')).user;

    const list = await agent.get('/api/auth/admin/list-users');
    expect(list.status).toBe(403);
    expect(list.body.message).toContain('duas etapas');

    const setRole = await agent
      .post('/api/auth/admin/set-role')
      .set('Origin', ORIGIN)
      .send({ userId: alvo.id, role: 'admin' });
    expect(setRole.status).toBe(403);
    const depois = await prisma.user.findUniqueOrThrow({ where: { id: alvo.id } });
    expect(depois.role).toBe('user');
  });

  it('valida a entrada e responde os erros por campo', async () => {
    const { agent } = await signUpAndLogin(app, prisma, 'validacao@example.com');
    const res = await agent.post('/v1/notes').set('Origin', ORIGIN).send({ title: '' });
    expect(res.status).toBe(400);
    expect(res.body.errors[0]).toMatchObject({ path: 'title' });
  });
});

describe('rate limit do login', () => {
  it('bloqueia depois de 5 tentativas por minuto', async () => {
    await prisma.rateLimit.deleteMany();
    const server = app.getHttpServer();
    const statuses: number[] = [];
    for (let i = 0; i < 7; i += 1) {
      const res = await request(server)
        .post('/api/auth/sign-in/email')
        .set('Origin', ORIGIN)
        .set('X-Forwarded-For', `10.0.0.${i}`) // forjar o IP não ajuda: o header é ignorado
        .send({ email: 'ninguem@example.com', password: 'senha-errada-123' });
      statuses.push(res.status);
    }
    expect(statuses.slice(0, 5).every((s) => s === 401)).toBe(true);
    expect(statuses.at(-1)).toBe(429);
  });
});
