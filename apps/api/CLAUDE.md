# CLAUDE.md — apps/api

Vale junto com o `CLAUDE.md` da raiz. NestJS 11, Prisma 7, Postgres, Better Auth
(`@thallesp/nestjs-better-auth`), nestjs-zod e pino. REST em `/v1`; rotas do Better Auth em
`/api/auth`.

## Comandos

- Testes unitários (sem banco): `pnpm --filter api test`
- Testes e2e com banco (autorização, posse): `pnpm db:up` e `pnpm --filter api test:e2e`. Eles
  usam o banco `app_test`, recriado a cada rodada; nunca aponte para outro banco.
- Migração nova: `pnpm --filter api exec prisma migrate dev --name <descricao-curta>`
- Conferir schema × migrações: `pnpm db:check`
- Módulo novo: `pnpm gen:module <nome>` (skill `novo-modulo`)

## Regras da API

- **Acesso:** o guard global exige sessão. `@Public()` só com motivo no PR. Toda rota de módulo
  declara a ação com `@RequirePermission({ recurso: ['acao'] })`; rota de "minha conta" sem
  permissão entra em `SELF_SERVICE_ROUTES`. Painel admin com `@AdminOnly()`; as rotas
  `/api/auth/admin/*` exigem 2FA pelo `adminTwoFactorHook`. `@CurrentUser()`
  para o usuário. O perfil vem da sessão, nunca do cliente (ADR 0007).
- **Posse:** services filtram por dono (`where: { id, ownerId: user.id }`) ou chamam
  `assertOwner`. Recurso de outro usuário → 404.
- **Testes:** o teste de inventário de rotas precisa continuar verde. Todo módulo tem teste de
  autorização (401, 403, 404).
- **Contratos:** DTOs vêm dos schemas de `packages/contracts` via nestjs-zod. Toda rota tem schema
  de saída; nunca devolva a entidade do Prisma. Depois de mudar rota, `pnpm gen:client`.
- **Prisma:** um cliente só (`PrismaModule` global); não crie outro `PrismaService`. Ids UUID v7,
  `createdAt` e `updatedAt` em toda tabela, `deletedAt` onde houver exclusão lógica. Hash e token
  no `omit` global. Saúde e dados bancários marcados para criptografia de campo.
- **Migrações:** só `prisma migrate dev`; SQL manual só em migração `--create-only`. Nunca
  `db push`, nunca editar migração aplicada.
- **Seeds:** só dado falso (Faker pt-BR, `@example.com`, CPF de teste). O seed não roda em
  produção.
- **Logs e erros:** logger pino com `redact`; nunca logue corpo de requisição, senha, CPF ou token.
  Erros em `application/problem+json`, em português, sem detalhe do banco.
- **Entrada:** limite de corpo e de upload; tipo de arquivo checado pelo conteúdo. Listas com
  `?page&pageSize` (com máximo) → `{ data, meta }`. Rotas sensíveis com rate limit mais restrito.
- **Arquivos:** bucket privado, URL assinada de 5 minutos, pasta decidida pelo servidor.
- **E-mail:** templates de `packages/emails`, enviados pelo módulo `mail`.
- **Webhooks:** só pelo helper que valida assinatura.
- **Configuração:** variável nova no schema Zod de env e no `apps/api/.env.example`. CORS por
  lista. Swagger só fora de produção.
- **Dados pessoais:** modelo novo com dado pessoal entra no `GET /me/export`, no `DELETE /me` e
  na regra de retenção do módulo `privacy`. Ações de admin e acesso a dado pessoal vão para o
  módulo `audit`.
- **IA no produto:** só pelo módulo `ai`, que remove dados pessoais e registra o uso
  (`docs/politica-ia.md`).

Mudanças em `src/auth/`, `src/privacy/` e `prisma/` exigem revisão do líder técnico (CODEOWNERS).
