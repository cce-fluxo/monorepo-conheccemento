# cce-base

Monorepo-modelo dos projetos CCE: API (NestJS), web e admin (Next.js) e mobile (Expo) que já
nascem com login seguro, banco configurado, contratos compartilhados, CI, regras para IA e Spec
Kit. Todo projeto novo é criado a partir deste template, num repositório próprio.

## Começo rápido

Precisa de Node 24 LTS, Docker e Git. Funciona no macOS, no Linux e no Windows (PowerShell); a
instalação de cada sistema está em [`docs/runbooks/ambiente-local.md`](docs/runbooks/ambiente-local.md).

```bash
corepack enable
pnpm install
pnpm env:init
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Web em http://localhost:3000, admin em http://localhost:3001, API em http://localhost:3333
(documentação em `/docs`), e-mails no Mailpit em http://localhost:8025. Passo a passo e problemas
comuns: [`docs/runbooks/ambiente-local.md`](docs/runbooks/ambiente-local.md).

Antes de abrir PR: `pnpm check` e `pnpm --filter api test:e2e` (as verificações do CI; precisam
do `pnpm db:up`).

## Mapa

```text
apps/
  api/        NestJS 11 + Prisma 7 + Better Auth (REST /v1, login /api/auth)
  web/        Next.js 16 (site do cliente)
  admin/      Next.js 16 (painel administrativo)
  mobile/     Expo
packages/
  contracts/  schemas Zod (fonte dos tipos da API)
  api-client/ hooks TanStack Query gerados (pnpm gen:client)
  auth/       clientes do Better Auth
  ui/         componentes web (shadcn/ui)
  ui-native/  componentes mobile (NativeWind)
  emails/     templates React Email
  utils-br/   utilitários para dados brasileiros
  config/     tsconfig, ESLint, Prettier, tokens do Tailwind
.claude/      skills e permissões do Claude Code (MCP em .mcp.json)
.specify/     Spec Kit: constituição, templates e scripts
specs/        specs das features
docs/         ADRs, política de IA, LGPD e runbooks
```

## Leia também

- [`CLAUDE.md`](CLAUDE.md): regras do repositório, para o time e para o Claude Code.
- [`docs/`](docs/README.md): decisões (ADRs), política de IA, LGPD e runbooks.
- [`specs/`](specs/README.md): quando e como escrever uma spec com o Spec Kit.

## Ao criar um projeto a partir deste template

1. Troque `@cce-fluxo/lideres-tecnicos` em `.github/CODEOWNERS` pelo time real.
2. Proteja a `main` no GitHub: só por PR, 1 aprovação, revisão de Code Owners, CI verde
   (jobs do workflow `CI`), sem push direto e sem `--force`; apague a branch depois do merge.
3. Ative o Renovate no repositório (a config está em `.github/renovate.json`).
4. Preencha `docs/lgpd/ropa.md` com os dados e operadores do projeto.
