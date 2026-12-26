---
name: novo-modulo
description: Cria um módulo novo na API (recurso REST) do jeito seguro do cce-base, do contrato Zod ao teste de autorização e ao cliente gerado. Use quando pedirem um recurso, entidade, CRUD ou rota nova na API (ex.: "criar módulo de pedidos"). Não use para mudar só a tela do web ou do mobile.
---

# Novo módulo da API

Objetivo: entregar um recurso novo com guard, regra de posse, contrato e teste de autorização,
sem métodos vazios. Leia antes o `CLAUDE.md` da raiz e o `apps/api/CLAUDE.md`.

## Antes de começar

1. Confirme que existe spec em `specs/<número>-<feature>/` se o módulo guarda dado pessoal, mexe
   em autenticação ou em pagamento. Sem spec nesses casos, pare e avise.
2. Liste os campos. Para cada dado pessoal novo, confira se a spec traz finalidade e base legal.
   Se não trouxer, pare e peça (constituição, princípio VII).
3. Defina o dono do recurso (normalmente `ownerId` = usuário logado) e quais papéis acessam.

## Passo a passo

1. Gere o esqueleto: `pnpm gen:module <nome>` (nome no singular, minúsculo, ex.: `pedido`).
   Ele cria controller com guard, service com regra de posse, schemas em `packages/contracts`,
   teste de autorização e hooks no `api-client`. Leia a lista de arquivos que ele imprime.
2. Contrato primeiro: complete em `packages/contracts` os schemas de entrada e de saída
   (ex.: `CreatePedidoInput`, `PedidoOutput`). A saída lista só o que pode sair. Nunca inclua
   hash, token, senha ou campo interno.
3. Banco: edite o schema em `apps/api/prisma/`. Toda tabela exposta usa id UUID v7 e tem
   `createdAt` e `updatedAt`. Marque dado de saúde ou bancário para criptografia. Depois crie a
   migração: `pnpm --filter api exec prisma migrate dev --name <descricao-curta>`.
   Nunca use `prisma db push`.
4. Service: toda leitura, alteração e exclusão por id filtra pelo dono
   (`where: { id, ownerId: user.id }`) ou chama `assertOwner`. Recurso de outro usuário → 404.
5. Controller: sem `@Public()`, salvo pedido explícito com motivo. Cada rota tem
   `@RequirePermission({ <recurso>: ['<acao>'] })` (o gerador já põe o CRUD). O gerador também
   deu o CRUD aos perfis `user` e `admin` em `packages/contracts/src/permissions.ts`: confira
   com a pessoa quais perfis acessam o recurso e ajuste (skill `novo-perfil` para outros
   perfis). Use `@CurrentUser()` para pegar o usuário. Listas usam `?page&pageSize` e
   devolvem `{ data, meta }`.
6. Testes: complete o teste de autorização (sem sessão → 401, perfil sem permissão → 403, recurso de
   outro usuário → 404) e os casos felizes. Rode `pnpm --filter api test` e, com o banco local
   ligado (`pnpm db:up`), `pnpm --filter api test:e2e`.
7. Cliente: `pnpm gen:client`. Commite o que mudar em `packages/api-client`.
8. LGPD: se o módulo guarda dado pessoal, inclua o modelo na exportação (`GET /me/export`) e na
   exclusão (`DELETE /me`) do módulo `privacy`, e atualize `docs/lgpd/ropa.md`.
9. Confira tudo: `pnpm check`.
10. Commits de até 2 arquivos, fora os gerados (ADR 0008). Uma ordem que funciona: schema do
    contrato e `permissions.ts`; `schema.prisma` (a migração vai junto); dto e service;
    controller e module; `app.module.ts` e o teste e2e; `index.ts` dos contratos (o cliente
    gerado e o `openapi.json` vão junto).

## Nunca

- Deixar método que devolve texto fixo ("This action...") ou `TODO` sem tarefa.
- Usar `any`, `console.*` ou logar o corpo da requisição.
- Devolver a entidade do Prisma direto, sem passar pelo schema de saída.
- Criar outro `PrismaService` ou outro cliente do Prisma.
