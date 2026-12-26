# 0008. Commits de até dois arquivos

- **Status:** Aceita
- **Data:** 2026-12-04

## Contexto

A auditoria de 17/11/2026 achou commits enormes direto na `main` (um deles com 12.648 linhas,
"fix: limpeza para deploy pro cliente"). Commit grande esconde mudança na revisão, é difícil de
reverter e não conta a história do código. Com o Claude Code, ficou fácil gerar muitos arquivos de
uma vez e commitar tudo junto.

## Decisão

- **No máximo 2 arquivos por commit.** Cada commit faz uma coisa pequena, que dá para revisar e
  reverter sozinha.
- **Gerados não contam:** `pnpm-lock.yaml`, `packages/api-client/src/generated/`,
  `apps/api/openapi.json`, `apps/api/prisma/migrations/` e `packages/config/tailwind/theme.css`.
  Eles vão no commit de quem rodou o comando que os gera.
- **Exceção só com motivo escrito:** a linha `Commit-Grande: <motivo>` na mensagem (renomeação em
  massa, formatação geral, importação inicial). Quem revisa o PR avalia o motivo.
- **Conferência automática** por `scripts/commit-size.mjs`: no hook `commit-msg` do Lefthook e no
  CI, em cada commit do PR. Commits de bots (Renovate) ficam de fora.
- O primeiro commit do repositório (importação do modelo) é a exceção registrada.

## Alternativas consideradas

- **Só recomendar commits pequenos:** sem conferência, a regra se perde no primeiro prazo apertado.
- **Limite por linhas alteradas:** mede melhor o tamanho, mas pune arquivo de teste longo e é
  difícil de explicar. Contar arquivos é simples de seguir.
- **Squash no merge:** deixa a `main` limpa, mas o PR continua sem história para revisar.

## Consequências

- Um módulo novo (`pnpm gen:module`) vira vários commits: contrato, controller e service, testes.
  Commits intermediários podem não compilar sozinhos; o CI confere o topo do PR.
- `git commit --amend` só é conferido no CI, que olha o commit inteiro.
- Com o hook instalado (`pnpm install`), o erro aparece na hora do commit, com o que fazer.
