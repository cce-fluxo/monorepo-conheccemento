// Gera apps/api/openapi.json sem banco nem rede: usado por `pnpm gen:client`.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { configureApp, createOpenApiDocument } from '../bootstrap.js';
import { createStubbedApp } from '../testing/stub-app.js';

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, sortKeys(v)]),
    );
  }
  return value;
}

async function main() {
  const app = await createStubbedApp();
  const env = configureApp(app);
  const document = createOpenApiDocument(app, env);
  const target = resolve(__dirname, '../../openapi.json');
  writeFileSync(target, `${JSON.stringify(sortKeys(document), null, 2)}\n`);
  await app.close();
  process.stdout.write(`OpenAPI gerado em ${target}\n`);
}

void main();
