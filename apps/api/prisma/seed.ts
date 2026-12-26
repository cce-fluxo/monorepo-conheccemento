// Dados falsos para desenvolvimento. Nunca roda em produção.
import { fakerPT_BR as faker } from '@faker-js/faker';
import { PrismaPg } from '@prisma/adapter-pg';
import { createAuth } from '../src/auth/auth.factory.js';
import { loadEnv } from '../src/config/load-env.js';
import { PrismaClient } from '../src/generated/prisma/client.js';

const DEV_PASSWORD = 'senha-de-teste-123';

async function main() {
  const env = loadEnv();
  if (env.NODE_ENV === 'production' || env.APP_ENV !== 'local') {
    throw new Error('Seed bloqueado: só roda com APP_ENV=local.');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
  });
  const auth = createAuth({
    prisma,
    env,
    mail: { sendVerifyEmail: () => Promise.resolve(), sendPasswordReset: () => Promise.resolve() },
  });

  async function ensureUser(email: string, name: string, role: 'admin' | 'user') {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return existing;
    await auth.api.signUpEmail({ body: { email, name, password: DEV_PASSWORD } });
    return prisma.user.update({ where: { email }, data: { emailVerified: true, role } });
  }

  const admin = await ensureUser('admin@example.com', 'Admin de Teste', 'admin');
  const ana = await ensureUser('ana@example.com', faker.person.fullName(), 'user');

  if ((await prisma.note.count({ where: { ownerId: ana.id } })) === 0) {
    await prisma.note.createMany({
      data: Array.from({ length: 5 }, () => ({
        ownerId: ana.id,
        title: faker.lorem.sentence({ min: 2, max: 5 }),
        content: faker.lorem.paragraph(),
      })),
    });
  }

  process.stdout.write(
    `Seed pronto. Logins (senha "${DEV_PASSWORD}"): ${admin.email} (admin), ${ana.email}\n`,
  );
  await prisma.$disconnect();
}

main().catch((error: unknown) => {
  process.stderr.write(`${String(error)}\n`);
  process.exit(1);
});
