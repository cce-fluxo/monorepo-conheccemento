import {
  Global,
  Inject,
  Injectable,
  Logger,
  Module,
  type OnApplicationShutdown,
  type OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { ENV } from '../config/config.module.js';
import type { Env } from '../config/env.js';
import { PrismaClient } from '../generated/prisma/client.js';
import { createPrismaClient, PrismaService } from './prisma.service.js';

/** Um único pool de conexões para a API inteira. */
export const PG_POOL = Symbol('PG_POOL');
/** Cliente sem filtros, exclusivo do Better Auth (precisa ler hash e tokens). */
export const AUTH_PRISMA = Symbol('AUTH_PRISMA');

@Injectable()
class PrismaLifecycle implements OnModuleInit, OnApplicationShutdown {
  private readonly logger = new Logger('Prisma');

  constructor(
    @Inject(PG_POOL) private readonly pool: Pool,
    private readonly prisma: PrismaService,
  ) {}

  /** Falha cedo: a API não sobe sem banco. */
  async onModuleInit() {
    await this.prisma.$queryRaw`SELECT 1`;
    this.logger.log('Banco conectado');
  }

  async onApplicationShutdown() {
    await this.prisma.$disconnect();
    await this.pool.end();
  }
}

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ENV],
      useFactory: (env: Env) =>
        new Pool({ connectionString: env.DATABASE_URL, max: env.DATABASE_POOL_MAX }),
    },
    {
      provide: PrismaService,
      inject: [PG_POOL, ENV],
      useFactory: (pool: Pool, env: Env) => createPrismaClient(pool, env.FIELD_ENCRYPTION_KEY),
    },
    {
      provide: AUTH_PRISMA,
      inject: [PG_POOL],
      useFactory: (pool: Pool) =>
        new PrismaClient({ adapter: new PrismaPg(pool, { disposeExternalPool: false }) }),
    },
    PrismaLifecycle,
  ],
  exports: [PrismaService, PG_POOL, AUTH_PRISMA],
})
export class PrismaModule {}
