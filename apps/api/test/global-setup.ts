import { execSync } from 'node:child_process';
import { Client } from 'pg';
import { applyTestEnv } from '../src/testing/test-env.js';

/** Prepara o banco de teste (app_test): cria se faltar e aplica as migrações do zero. */
export default async function setup() {
  applyTestEnv();
  const url = new URL(process.env.DATABASE_URL ?? '');
  const database = url.pathname.slice(1);
  if (!database.endsWith('_test')) {
    throw new Error(`Testes e2e só rodam em banco terminado em _test (recebido: ${database}).`);
  }

  const adminUrl = new URL(url);
  adminUrl.pathname = '/postgres';
  const admin = new Client({ connectionString: adminUrl.toString() });
  await admin.connect();
  const exists = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [database]);
  if (exists.rowCount === 0) await admin.query(`CREATE DATABASE "${database}"`);
  await admin.end();

  const db = new Client({ connectionString: url.toString() });
  await db.connect();
  await db.query('DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public;');
  await db.end();

  execSync('pnpm exec prisma migrate deploy', { stdio: 'inherit', env: process.env });
}
