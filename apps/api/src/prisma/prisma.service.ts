import { PrismaPg } from '@prisma/adapter-pg';
import type { Pool } from 'pg';
import { PrismaClient, type Prisma } from '../generated/prisma/client.js';
import { fieldEncryption } from './encrypted-fields.js';

/**
 * Campos que nunca saem do banco por engano. Para ler um deles, peça explicitamente:
 * `omit: { password: false }`. O Better Auth usa um cliente próprio, sem este filtro.
 */
export const SECRET_FIELDS = {
  account: { password: true, accessToken: true, refreshToken: true, idToken: true },
  session: { token: true },
  verification: { value: true },
  twoFactor: { secret: true, backupCodes: true },
} satisfies Prisma.GlobalOmitConfig;

export function createPrismaClient(pool: Pool, encryptionKey: string) {
  const client = new PrismaClient({
    adapter: new PrismaPg(pool, { disposeExternalPool: false }),
    omit: SECRET_FIELDS,
  });
  return client.$extends(fieldEncryption(encryptionKey));
}

export type ExtendedPrismaClient = ReturnType<typeof createPrismaClient>;

/**
 * Cliente do banco da aplicação. Injete com `constructor(private readonly prisma: PrismaService)`.
 * A instância vem do PrismaModule (fábrica); nunca crie outro PrismaClient.
 */
export abstract class PrismaService extends (Object as unknown as new () => ExtendedPrismaClient) {}
