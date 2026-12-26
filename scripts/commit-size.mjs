#!/usr/bin/env node
// Regra do projeto: no máximo 2 arquivos por commit (CLAUDE.md, ADR 0008).
// Arquivos gerados por comando não contam. Exceção só com motivo, numa linha da mensagem:
// "Commit-Grande: <motivo>".
//
//   node scripts/commit-size.mjs --staged <arquivo-da-mensagem>   hook commit-msg (lefthook)
//   node scripts/commit-size.mjs --range <base> <topo>             CI: cada commit do PR
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const MAX_FILES = 2;

/** Gerados por comando: vão no commit de quem rodou o comando, sem contar no limite. */
const GENERATED = [
  /^pnpm-lock\.yaml$/, // pnpm install
  /^packages\/api-client\/src\/generated\//, // pnpm gen:client
  /^apps\/api\/openapi\.json$/, // pnpm gen:client
  /^apps\/api\/prisma\/migrations\//, // prisma migrate dev
  /^packages\/config\/tailwind\/theme\.css$/, // pnpm --filter @repo/config gen:theme
];

const EXCEPTION = /^Commit-Grande:\s*\S/m;

function git(...args) {
  // quotePath=false: caminho com acento sai legível, sem aspas nem escapes.
  return execFileSync('git', ['-c', 'core.quotePath=false', ...args], { encoding: 'utf8' });
}

function lines(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function counted(files) {
  return files.filter((file) => !GENERATED.some((pattern) => pattern.test(file)));
}

function hasException(message) {
  const text = lines(message)
    .filter((line) => !line.startsWith('#'))
    .join('\n');
  return EXCEPTION.test(text);
}

const HELP = [
  `A regra do projeto é no máximo ${MAX_FILES} arquivos por commit (CLAUDE.md).`,
  'Divida em commits menores: `git restore --staged <arquivo>` tira um arquivo deste commit.',
  'Arquivos gerados (cliente da API, openapi.json, pnpm-lock.yaml, migrações, theme.css) não contam.',
  'Caso raro e justificado: acrescente na mensagem a linha "Commit-Grande: <motivo>".',
].join('\n');

function checkStaged(messageFile) {
  // Commit de merge junta o trabalho de outra branch: o CI confere os commits de origem.
  try {
    git('rev-parse', '-q', '--verify', 'MERGE_HEAD');
    return 0;
  } catch {
    // não é merge
  }
  const files = counted(lines(git('diff', '--cached', '--name-only', '-M')));
  if (files.length <= MAX_FILES) return 0;
  if (messageFile && hasException(readFileSync(messageFile, 'utf8'))) return 0;
  process.stderr.write(
    `Este commit tem ${files.length} arquivos que contam:\n` +
      files.map((file) => `  - ${file}`).join('\n') +
      `\n\n${HELP}\n`,
  );
  return 1;
}

function checkRange(base, head) {
  const failures = [];
  for (const sha of lines(git('rev-list', '--no-merges', `${base}..${head}`))) {
    const [author, subject] = lines(git('log', '-1', '--format=%an%n%s', sha));
    // Bots (Renovate) atualizam dependências em vários package.json de uma vez.
    if (author?.endsWith('[bot]')) continue;
    const files = counted(
      lines(git('diff-tree', '--no-commit-id', '--name-only', '-r', '-M', '--root', sha)),
    );
    if (files.length <= MAX_FILES) continue;
    if (hasException(git('log', '-1', '--format=%B', sha))) continue;
    failures.push(`${sha.slice(0, 7)} ${subject} (${files.length} arquivos)`);
  }
  if (failures.length === 0) return 0;
  process.stderr.write(
    `Commits com mais de ${MAX_FILES} arquivos:\n` +
      failures.map((failure) => `  - ${failure}`).join('\n') +
      `\n\n${HELP}\nPara dividir um commit que já existe: git rebase -i na sua branch.\n`,
  );
  return 1;
}

const [mode, ...args] = process.argv.slice(2);
if (mode === '--staged') {
  process.exit(checkStaged(args[0]));
} else if (mode === '--range' && args.length === 2) {
  process.exit(checkRange(args[0], args[1]));
} else {
  process.stderr.write(
    'Uso: node scripts/commit-size.mjs --staged <arquivo-da-mensagem> | --range <base> <topo>\n',
  );
  process.exit(2);
}
