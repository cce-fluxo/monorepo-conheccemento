#!/usr/bin/env node
// Gera um módulo novo na API a partir do módulo de exemplo `notes`:
// contrato em packages/contracts, controller com permissão por perfil, service com regra de
// posse, teste de autorização (e2e), model no Prisma, permissões e registro no AppModule.
//
// Uso: pnpm gen:module <nome-no-singular> [plural]
//   pnpm gen:module pedido
//   pnpm gen:module item-pedido itens-pedido
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [singularArg, pluralArg] = process.argv.slice(2);

function fail(message) {
  process.stderr.write(`gen:module: ${message}\n`);
  process.exit(1);
}

if (!singularArg || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(singularArg)) {
  fail('informe o nome no singular, em minúsculas com hífen: pnpm gen:module pedido');
}
const pluralKebab = pluralArg ?? `${singularArg}s`;
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(pluralKebab)) fail('plural inválido');

const camel = (kebab) => kebab.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const pascal = (kebab) => camel(kebab).replace(/^./, (c) => c.toUpperCase());
const snake = (kebab) => kebab.replace(/-/g, '_');

const names = {
  Singular: pascal(singularArg),
  singular: camel(singularArg),
  Plural: pascal(pluralKebab),
  plural: camel(pluralKebab),
  route: pluralKebab,
  table: snake(pluralKebab),
};

if (names.singular === 'note') fail('"note" é o nome do módulo de exemplo');

/** Troca os nomes do exemplo pelos do módulo novo (plural antes do singular). */
function rename(source) {
  return source
    .replace(
      /^\/\/ (Recurso de exemplo|É também o modelo|Teste de autorização do módulo|Todo módulo novo).*\n/gm,
      '',
    )
    .replace(/^\/\/ Exemplo:.*\n/gm, '')
    .replaceAll('Anotação não encontrada.', 'Registro não encontrado.')
    .replaceAll("@Controller('notes')", `@Controller('${names.route}')`)
    .replaceAll("@ApiTags('notes')", `@ApiTags('${names.route}')`)
    .replaceAll('/v1/notes', `/v1/${names.route}`)
    .replaceAll('@@map("notes")', `@@map("${names.table}")`)
    .replaceAll("name: 'notes'", `name: '${names.plural}'`)
    .replaceAll('sections.notes', `sections.${names.plural}`)
    .replaceAll('Notes', names.Plural)
    .replaceAll('notes', names.plural)
    .replaceAll('Note', names.Singular)
    .replaceAll('note', names.singular);
}

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

function write(path, content) {
  const target = join(root, path);
  if (existsSync(target)) fail(`${path} já existe`);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
  process.stdout.write(`  criado     ${path}\n`);
}

function patch(path, transform) {
  const before = read(path);
  const after = transform(before);
  if (after === before) fail(`não consegui alterar ${path}; ajuste à mão`);
  writeFileSync(join(root, path), after);
  process.stdout.write(`  alterado   ${path}\n`);
}

process.stdout.write(`Gerando o módulo ${names.Plural} (/v1/${names.route})\n`);

// 1. Contrato
write(`packages/contracts/src/${names.route}.ts`, rename(read('packages/contracts/src/notes.ts')));
patch('packages/contracts/src/index.ts', (s) => `${s}export * from './${names.route}.js';\n`);

// 2. Módulo da API
const apiDir = `apps/api/src/${names.route}`;
for (const file of ['dto', 'service', 'controller', 'module']) {
  write(
    `${apiDir}/${names.route}.${file}.ts`,
    rename(read(`apps/api/src/notes/notes.${file}.ts`)).replaceAll(
      `./${names.plural}.`,
      `./${names.route}.`,
    ),
  );
}

// 3. Teste de autorização
write(`apps/api/test/${names.route}.e2e-spec.ts`, rename(read('apps/api/test/notes.e2e-spec.ts')));

// 4. Model no Prisma (com a relação no User)
patch('apps/api/prisma/schema.prisma', (schema) => {
  const block = schema.match(/model Note \{[\s\S]*?\n\}\n/)?.[0];
  if (!block) fail('model Note não encontrado no schema.prisma');
  const withRelation = schema.replace(
    /(  notes      Note\[\]\n)/,
    `$1  ${names.plural.padEnd(10)} ${names.Singular}[]\n`,
  );
  return `${withRelation}\n${rename(block)}`;
});

// 5. Permissões: o recurso novo entra no catálogo, e os perfis user e admin recebem o CRUD
// (igual ao exemplo). Outros perfis do projeto ficam sem acesso até alguém decidir.
patch('packages/contracts/src/permissions.ts', (s) =>
  s.replace(
    /^( *)\/\/ gen:module: recursos novos entram acima desta linha$/gm,
    (marker, indent) => `${indent}${names.singular}: crud,\n${marker}`,
  ),
);

// 6. Registro no AppModule
patch('apps/api/src/app.module.ts', (s) =>
  s
    .replace(
      "import { NotesModule } from './notes/notes.module.js';",
      `import { NotesModule } from './notes/notes.module.js';\nimport { ${names.Plural}Module } from './${names.route}/${names.route}.module.js';`,
    )
    .replace('    NotesModule,\n', `    NotesModule,\n    ${names.Plural}Module,\n`),
);

process.stdout.write(`
Próximos passos:
  1. Ajuste os campos em packages/contracts/src/${names.route}.ts e no model ${names.Singular}
     (o modelo copia title e content do exemplo). Dado pessoal novo? Registre finalidade e
     base legal na spec e em docs/lgpd/ropa.md.
  2. Permissões: os perfis user e admin ganharam o CRUD de "${names.singular}" em
     packages/contracts/src/permissions.ts. Revise: tire o que não devem ter e decida os
     outros perfis do projeto (a skill novo-perfil ajuda).
  3. pnpm --filter @repo/contracts build
  4. pnpm --filter api exec prisma migrate dev --name cria-${names.route}
     pnpm --filter api db:generate   (no Prisma 7 o migrate não regenera o cliente)
  5. pnpm gen:client
  6. pnpm --filter api test:e2e   (o teste de autorização já está em apps/api/test/${names.route}.e2e-spec.ts)
`);
