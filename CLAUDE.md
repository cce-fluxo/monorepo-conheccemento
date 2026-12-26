# CLAUDE.md — regras do cce-base

Regras do projeto para o time e para o Claude Code, a ferramenta de IA do CCE. Cada app tem um
`CLAUDE.md` com regras próprias, que o Claude Code carrega ao trabalhar naquela pasta: **antes de
mexer em `apps/<app>/`, leia `apps/<app>/CLAUDE.md`.**

## O que é

Monorepo-modelo dos projetos CCE: API (NestJS), web e admin (Next.js) e mobile (Expo), com login
seguro, banco, contratos compartilhados, CI e Spec Kit prontos. O caminho fácil é o seguro.
Regras verificáveis: `.specify/memory/constitution.md`.

## Mapa do repositório

| Caminho                    | O que tem                                                                       |
| -------------------------- | ------------------------------------------------------------------------------- |
| `apps/api`                 | NestJS 11, Prisma 7, Postgres, Better Auth. REST em `/v1`, login em `/api/auth` |
| `apps/web`, `apps/admin`   | Next.js 16 (App Router), Tailwind 4, shadcn/ui                                  |
| `apps/mobile`              | Expo, expo-router, NativeWind                                                   |
| `packages/contracts`       | Schemas Zod de entrada e saída e os perfis: a fonte dos tipos da API            |
| `packages/api-client`      | Hooks TanStack Query gerados pelo Orval (não edite à mão)                       |
| `packages/auth`            | Clientes do Better Auth para web e mobile                                       |
| `packages/ui`, `ui-native` | Componentes compartilhados (web e mobile)                                       |
| `packages/emails`          | Templates React Email                                                           |
| `packages/utils-br`        | Utilitários para dados brasileiros (CPF, CEP e afins)                           |
| `packages/config`          | tsconfig, ESLint, Prettier e tokens do Tailwind                                 |
| `.claude/`, `.mcp.json`    | Skills, permissões e servidores MCP do Claude Code (`docs/claude-code.md`)      |
| `.specify/`, `specs/`      | Spec Kit: constituição, templates e specs das features                          |
| `docs/`                    | ADRs, política de IA, LGPD e runbooks                                           |

## Comandos

Node 24 LTS e pnpm 10 (`corepack enable`). Rode tudo na raiz. Os comandos são os mesmos no
macOS, no Linux e no Windows (PowerShell): scripts do repositório são em Node, nunca em bash.

| Comando                                      | Para quê                                                |
| -------------------------------------------- | ------------------------------------------------------- |
| `pnpm dev`                                   | Sobe todos os apps                                      |
| `pnpm env:init`                              | Cria o `.env` de cada app a partir do `.env.example`    |
| `pnpm db:up` / `pnpm db:down`                | Liga/desliga Postgres, Mailpit e RustFS/S3 (Docker)     |
| `pnpm db:migrate`                            | Aplica as migrações no banco local                      |
| `pnpm db:seed`                               | Popula o banco local com dados falsos                   |
| `pnpm gen:module <nome>`                     | Cria módulo novo na API (guard, posse, contrato, teste) |
| `pnpm gen:client`                            | Regenera o cliente da API a partir do OpenAPI           |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` | Lint, tipos e testes                                    |
| `pnpm --filter api test:e2e`                 | Testes da API com banco (precisa do `pnpm db:up`)       |
| `pnpm db:check`                              | Confere se schema e migrações batem                     |
| `pnpm format`                                | Formata com Prettier                                    |
| `pnpm check`                                 | Verificações do CI (precisa do `pnpm db:up`)            |

Num app só: `pnpm --filter <app> <script>` (ex.: `pnpm --filter api test`).
Migração nova: `pnpm --filter api exec prisma migrate dev --name <descricao-curta>` e depois
`pnpm --filter api db:generate` (no Prisma 7 o `migrate dev` não regenera o cliente).

## Regras obrigatórias

1. **Toda rota exige login.** O guard global protege tudo. Rota pública só com `@Public()` e
   motivo escrito no PR. Toda rota de módulo declara a ação com `@RequirePermission()`; os
   perfis ficam em `packages/contracts/src/permissions.ts` (skill `novo-perfil`). Usuário logado
   com `@CurrentUser()`. Nunca cheque perfil pelo nome (`role === 'x'`): use `hasPermission`.
2. **Posse no servidor.** Busca, alteração e exclusão por id filtram pelo dono
   (`where: { id, ownerId: user.id }`) ou usam `assertOwner`. Recurso de outro usuário → 404.
3. **Teste de autorização em todo módulo:** sem sessão 401, perfil sem permissão 403, dono
   errado 404.
4. **Contrato primeiro.** Entrada e saída nascem em `packages/contracts`. Mudou a API? Rode
   `pnpm gen:client` e commite. Web e mobile nunca importam de `apps/api` nem do Prisma.
5. **Só sai o que está no schema de saída.** Nunca devolva entidade do Prisma direto. Hash e
   token ficam no `omit` global.
6. **Banco só por migração** (`prisma migrate dev`). Proibido `prisma db push`, editar migração
   aplicada ou mexer no banco à mão.
7. **Sem `console.*` e sem `any`.** Use o logger (pino). Ambos são erro de lint.
8. **Nenhum dado pessoal em log**, erro, Sentry ou URL.
9. **Dado pessoal novo só com finalidade e base legal na spec**, e `docs/lgpd/ropa.md`
   atualizado. Saúde e dados bancários usam criptografia de campo.
10. **Variáveis de ambiente** validadas com Zod e listadas no `.env.example` do app, só com
    valores de desenvolvimento. Segredo nunca vai para o código nem para o git.
11. **Erros** em `application/problem+json` (RFC 9457), em português, sem detalhe interno.
12. **Arquivo grande:** acima de 400 linhas gera aviso, acima de 600 é erro. Divida.

## Fluxo de trabalho

- **Spec completa** (Spec Kit) para feature nova e para qualquer mudança em autenticação, dados
  pessoais ou pagamentos. Correção pequena: só issue e PR. Detalhes em `specs/README.md`.
- Skills do Spec Kit: `/speckit-specify` → `/speckit-clarify` → PR só com a spec →
  `/speckit-plan` → `/speckit-tasks` → implementação em PRs pequenos.
- Escreva specs, PRs e commits em português. Commits em Conventional Commits
  (`feat(api): cria módulo de pedidos`).
- **No máximo 2 arquivos por commit.** Gerados não contam (`pnpm-lock.yaml`, cliente da API,
  `openapi.json`, migrações, `theme.css`). Exceção só com a linha `Commit-Grande: <motivo>` na
  mensagem. O hook `commit-msg` e o CI conferem (ADR 0008).

## Antes de abrir o PR

1. `pnpm check` e `pnpm --filter api test:e2e` passam (com `pnpm db:up`).
2. Mudou contrato ou rota? `pnpm gen:client` commitado. Mudou schema? Migração no diff.
3. Rode as skills `revisar-seguranca` (e `revisar-lgpd` se tocar dado pessoal).
4. Preencha o template de PR, com o link da spec e o uso de IA. A skill `preparar-pr` guia tudo.
5. O Claude abre o PR sempre como rascunho. Leia o diff inteiro e só então marque como pronto
   para revisão (`gh pr ready`): quem abre o PR responde pelo código.

## O que o Claude nunca faz

- Ler `.env*` (exceto `.env.example`), chaves, certificados, dumps ou qualquer arquivo bloqueado
  em `.claude/settings.json`. Para saber uma variável, leia o `.env.example` ou o schema Zod de env.
- Acessar banco, bucket, painel ou API de produção ou homologação. Só o ambiente local.
- Colar ou enviar dado pessoal real, segredo ou token em prompt, código, teste, seed ou log.
- Commitar segredo, `.env`, `.claude/settings.local.json` ou `CLAUDE.local.md`.
- Rodar `prisma db push`, `prisma migrate reset` fora do banco local, `git push --force` ou
  push direto na `main`, ou `git commit --no-verify`.
- Desligar regra de lint, usar `// @ts-ignore`, `eslint-disable` ou pular teste para o CI passar.
- Editar arquivos gerados: `packages/api-client/src/generated` (use `pnpm gen:client`).
- Fazer merge. Todo PR precisa de revisão humana (`docs/politica-ia.md`).

## Mapa do código (graphify, opcional)

Quem instalou o graphify ([ADR 0009](docs/adr/0009-graphify-mapa-do-codigo.md)) tem o grafo do
código em `graphify-out/graph.json`. Se ele existir:

- Consulte o grafo antes de grep ou de abrir arquivos para entender o código: `graphify def`,
  `callers`, `callees`, `importers` e `outline` para buscas exatas, com arquivo e linha, e
  `graphify query "<pergunta>"` para perguntas amplas. Abra só as linhas que o grafo apontar.
- Depois de mudar código, rode `graphify update .` (local, sem LLM, menos de 1 segundo).
- Para gerar ou refazer o grafo, use `graphify extract . --code-only`. A passada sobre as docs
  (`/graphify .`) só quando a pessoa pedir, com o modelo da sessão. O `.claude/settings.json` zera
  `GEMINI_API_KEY` e `GOOGLE_API_KEY` nos seus comandos; se mesmo assim uma delas tiver valor,
  pare e avise. Nunca use `--backend`, o Graphify Cloud ou o MCP hospedado: código e docs não saem
  da máquina.
- Não instale nem atualize o graphify por conta própria, nem pela skill: a versão fixada está em
  `docs/claude-code.md`.

## Skills do projeto (`.claude/skills/`)

| Skill               | Quando usar                                                 |
| ------------------- | ----------------------------------------------------------- |
| `graphify`          | Gerar ou consultar o mapa do código (opcional, ADR 0009)    |
| `novo-modulo`       | Criar recurso novo na API                                   |
| `nova-tela`         | Criar tela nova no web, no admin ou no mobile               |
| `novo-perfil`       | Criar ou mudar perfil de acesso (gerente, atendente, ...)   |
| `revisar-seguranca` | Revisar diff ou PR (auth, posse, OWASP API Top 10)          |
| `revisar-lgpd`      | Mudança que toca dado pessoal                               |
| `preparar-pr`       | Terminar a tarefa e abrir o PR como rascunho                |
| `speckit-*`         | Fluxo de spec (specify, clarify, plan, tasks, analyze, ...) |

A `revisar-seguranca` delega a revisão ao agente `revisor-seguranca` (`.claude/agents/`), que roda
em contexto separado, sem Edit nem Write. Passe a ele o alvo e a spec, nunca a sua avaliação do
código.
