// Teste de autorização do módulo de exemplo: perfil sem permissão recebe 403 e um usuário
// nunca vê nem altera dado de outro (404).
// Todo módulo novo com dono deve ter um teste igual (o gen:module já cria).
import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import type TestAgent from 'supertest/lib/agent.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { PrismaService } from '../src/prisma/prisma.service.js';
import { createTestApp, ORIGIN, resetData, signUpAndLogin } from './helpers.js';

let app: NestExpressApplication;
let prisma: PrismaService;
let ana: TestAgent;
let bruno: TestAgent;
let semPerfil: TestAgent;
let noteId: string;

beforeAll(async () => {
  ({ app, prisma } = await createTestApp());
  await resetData(prisma);
  ana = (await signUpAndLogin(app, prisma, 'ana@example.com')).agent;
  bruno = (await signUpAndLogin(app, prisma, 'bruno@example.com')).agent;
  semPerfil = (await signUpAndLogin(app, prisma, 'carla@example.com', { role: 'sem-permissao' }))
    .agent;
  const res = await ana
    .post('/v1/notes')
    .set('Origin', ORIGIN)
    .send({ title: 'Da Ana', content: 'segredo' });
  expect(res.status).toBe(201);
  noteId = res.body.id as string;
});

afterAll(async () => {
  await app.close();
});

describe('permissão do perfil nas anotações', () => {
  it('sem sessão responde 401', async () => {
    const res = await request(app.getHttpServer()).get('/v1/notes');
    expect(res.status).toBe(401);
  });

  it('perfil sem a permissão recebe 403 em todas as rotas', async () => {
    expect((await semPerfil.get('/v1/notes')).status).toBe(403);
    expect((await semPerfil.get(`/v1/notes/${noteId}`)).status).toBe(403);
    expect(
      (await semPerfil.post('/v1/notes').set('Origin', ORIGIN).send({ title: 'x' })).status,
    ).toBe(403);
    expect(
      (await semPerfil.patch(`/v1/notes/${noteId}`).set('Origin', ORIGIN).send({ title: 'x' }))
        .status,
    ).toBe(403);
    expect((await semPerfil.delete(`/v1/notes/${noteId}`).set('Origin', ORIGIN)).status).toBe(403);
  });
});

describe('posse das anotações', () => {
  it('o dono lê, e a resposta segue o contrato', async () => {
    const res = await ana.get(`/v1/notes/${noteId}`);
    expect(res.status).toBe(200);
    expect(res.body).not.toHaveProperty('ownerId');
    expect(res.body.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('outro usuário recebe 404 ao ler, alterar ou apagar', async () => {
    expect((await bruno.get(`/v1/notes/${noteId}`)).status).toBe(404);
    expect(
      (await bruno.patch(`/v1/notes/${noteId}`).set('Origin', ORIGIN).send({ title: 'x' })).status,
    ).toBe(404);
    expect((await bruno.delete(`/v1/notes/${noteId}`).set('Origin', ORIGIN)).status).toBe(404);
    const note = await prisma.note.findUnique({ where: { id: noteId } });
    expect(note?.title).toBe('Da Ana');
  });

  it('a lista traz só o que é do usuário, paginada', async () => {
    const res = await bruno.get('/v1/notes');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      data: [],
      meta: { page: 1, pageSize: 20, total: 0, totalPages: 1 },
    });
  });

  it('id inválido responde 400, não 500', async () => {
    expect((await ana.get('/v1/notes/123')).status).toBe(400);
  });

  it('exportação de dados inclui as anotações do titular e registra auditoria', async () => {
    const res = await ana.get('/v1/me/export');
    expect(res.status).toBe(200);
    expect(res.body.sections.notes).toHaveLength(1);
    expect(await prisma.auditLog.count({ where: { action: 'privacy.export' } })).toBe(1);
  });

  it('pedido de exclusão bloqueia a conta e encerra a sessão', async () => {
    const res = await bruno.delete('/v1/me').set('Origin', ORIGIN);
    expect(res.status).toBe(202);
    expect((await bruno.get('/v1/me')).status).toBe(401);
  });
});
