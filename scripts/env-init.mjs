#!/usr/bin/env node
// Cria o .env de cada app a partir do .env.example, sem sobrescrever o que já existe.
// Gera os segredos locais (BETTER_AUTH_SECRET, FIELD_ENCRYPTION_KEY) na hora, para ninguém
// precisar de openssl. Funciona igual no Windows, no macOS e no Linux: pnpm env:init
import { randomBytes } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Variáveis cujo valor de exemplo é trocado por um valor aleatório, só na criação. */
const GENERATED = {
  BETTER_AUTH_SECRET: () => randomBytes(32).toString('base64url'),
  FIELD_ENCRYPTION_KEY: () => randomBytes(32).toString('hex'),
};

function fillSecrets(content) {
  return content.replace(/^([A-Z0-9_]+)=.*$/gm, (line, key) =>
    key in GENERATED ? `${key}=${GENERATED[key]()}` : line,
  );
}

const appsDir = join(root, 'apps');
let created = 0;
for (const app of readdirSync(appsDir)) {
  const example = join(appsDir, app, '.env.example');
  const target = join(appsDir, app, '.env');
  if (!existsSync(example)) continue;
  const name = relative(root, target);
  if (existsSync(target)) {
    process.stdout.write(`  mantido  ${name} (já existe)\n`);
    continue;
  }
  writeFileSync(target, fillSecrets(readFileSync(example, 'utf8')));
  process.stdout.write(`  criado   ${name}\n`);
  created += 1;
}
process.stdout.write(
  created
    ? `Pronto: ${created} arquivo(s) .env criado(s).\n`
    : 'Nada a fazer: os .env já existem.\n',
);
