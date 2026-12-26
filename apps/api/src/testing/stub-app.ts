import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { AppModule } from '../app.module.js';
import { AUTH_PRISMA, PG_POOL } from '../prisma/prisma.module.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { applyTestEnv } from './test-env.js';

/**
 * Sobe o AppModule sem banco: Prisma e pool viram dublês. Serve para inspecionar
 * rotas (teste de inventário) e gerar o OpenAPI. Não atende requisições reais.
 */
export async function createStubbedApp(): Promise<NestExpressApplication> {
  applyTestEnv();
  const prismaStub = {
    $queryRaw: () => Promise.resolve([{ '?column?': 1 }]),
    $disconnect: () => Promise.resolve(),
  };
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(PG_POOL)
    .useValue({ end: () => Promise.resolve() })
    .overrideProvider(PrismaService)
    .useValue(prismaStub)
    .overrideProvider(AUTH_PRISMA)
    .useValue({})
    .compile();
  return moduleRef.createNestApplication<NestExpressApplication>({
    bodyParser: false,
    logger: false,
  });
}
