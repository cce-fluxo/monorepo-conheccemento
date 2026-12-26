#!/usr/bin/env node
// Atualiza o mapa do código (graphify, ADR 0009) quando o git muda o código: commit, troca de
// branch, merge (git pull) e rebase. Roda pelos hooks post-* do lefthook.
// Só age para quem instalou o graphify e já gerou o grafo; para os outros, sai sem fazer nada.
// Nunca falha o comando do git: se a atualização der erro, só avisa.
//
//   node scripts/graphify-update.mjs post-commit
//   node scripts/graphify-update.mjs post-checkout <ref-anterior> <ref-novo> <1 se trocou de branch>
//   node scripts/graphify-update.mjs post-merge
//   node scripts/graphify-update.mjs post-rewrite <amend|rebase>
//
// Para pular uma vez: GRAPHIFY_SKIP_HOOK=1 git ...
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const GRAPH = join('graphify-out', 'graph.json');
const TIMEOUT_MS = 120_000;
const EVENTS = ['post-commit', 'post-checkout', 'post-merge', 'post-rewrite'];

function rebasing() {
  try {
    return ['rebase-merge', 'rebase-apply'].some((name) => {
      const path = execFileSync('git', ['rev-parse', '--git-path', name], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      return existsSync(path.trim());
    });
  } catch {
    // Sem como saber se há rebase: não atualiza agora, o próximo evento atualiza.
    return true;
  }
}

function shouldUpdate(event, args) {
  if (process.env.GRAPHIFY_SKIP_HOOK === '1' || !existsSync(GRAPH)) return false;
  switch (event) {
    case 'post-commit':
      // No rebase, cada commit reaplicado dispara o post-commit; o post-rewrite atualiza no fim.
      return !rebasing();
    case 'post-checkout':
      // O terceiro argumento é 1 na troca de branch e 0 no checkout de arquivo.
      return args[2] === '1';
    case 'post-rewrite':
      // O amend já passou pelo post-commit.
      return args[0] === 'rebase';
    default:
      return true;
  }
}

const [event, ...args] = process.argv.slice(2);

if (!EVENTS.includes(event)) {
  process.stderr.write(
    `Uso: node scripts/graphify-update.mjs <${EVENTS.join('|')}> [args do git]\n`,
  );
  process.exit(2);
}

if (!shouldUpdate(event, args)) process.exit(0);

const result = spawnSync('graphify', ['update', '.'], {
  stdio: 'ignore',
  timeout: TIMEOUT_MS,
  // Só AST: nenhum backend de LLM, nem para dar nome aos grupos do grafo (ADR 0009).
  env: { ...process.env, GRAPHIFY_BACKEND: 'none' },
});

// graphify não instalado: nada a fazer.
if (result.error?.code === 'ENOENT') process.exit(0);

if (result.error || result.status !== 0) {
  process.stderr.write(
    'graphify: não consegui atualizar o mapa do código. Rode `graphify update .` para ver o erro.\n',
  );
}
process.exit(0);
