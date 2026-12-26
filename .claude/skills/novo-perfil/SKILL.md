---
name: novo-perfil
description: Cria um perfil de acesso novo no cce-base (ex.: gerente, atendente, professor) a partir do nome e das regras em linguagem natural, conversando com quem desenvolve para tirar dúvidas, e adapta permissões, rotas da API, telas, seed e testes. Use quando pedirem "criar perfil", "novo papel", "adicionar o perfil gerente", "quem pode fazer o quê" ou mudar as permissões de um perfil. Não use para multitenant (perfil por empresa ou grupo) nem para criar recurso novo na API (use novo-modulo).
---

# Novo perfil de acesso

Objetivo: transformar regras como "o gerente vê todos os pedidos e cancela, mas não apaga" num
perfil com permissões explícitas, rotas protegidas, telas coerentes e testes que provam cada
regra. Leia antes o `CLAUDE.md` da raiz, o `apps/api/CLAUDE.md` e
`docs/adr/0007-perfis-e-permissoes.md`.

## Como o modelo funciona

- **Fonte única:** `packages/contracts/src/permissions.ts`. O `statement` lista recursos e ações;
  `roles` diz o que cada perfil pode. O enum `Role` do contrato, o guard da API, o plugin admin
  do Better Auth e as telas leem daqui.
- **API:** `@RequirePermission({ recurso: ['acao'] })` em cada rota. Sem a permissão → 403. O
  teste de inventário falha se surgir rota sem permissão fora de `SELF_SERVICE_ROUTES`.
- **Permissão não é posse.** A permissão diz qual ação o perfil faz; a posse, no service, diz em
  quais registros. Agir sobre registro de outra pessoa é uma ação própria (`read-any`,
  `update-any`), conferida no service com `hasPermission`.
- **Um perfil por pessoa** (`user.role`). Quem muda é um admin, pelo plugin admin do Better
  Auth (`setRole`). Nunca o próprio usuário, nunca o cadastro.
- **Painel admin:** só o perfil `admin`, com 2FA.

## Entrada

- Nome do perfil: minúsculo, sem acento, com hífen (`gerente`, `atendente-loja`).
- As regras, em linguagem natural. Se vierem vagas, tudo bem: o passo 1 serve para isso.

## 1. Entender: converse, não suponha

1. Leia `permissions.ts` e liste recursos e ações que existem. Leia os controllers e services dos
   recursos que as regras citam.
2. Monte a **matriz** e mostre à pessoa antes de qualquer mudança:

   | Recurso | Ação | Pode? | Em quais registros | Origem da regra |
   | ------- | ---- | ----- | ------------------ | --------------- |

3. Pergunte o que faltar, **uma pergunta por vez**, de preferência com opções. As que quase
   sempre aparecem:
   - O perfil também faz tudo o que o `user` faz (usa o app como cliente)?
   - Vê ou altera registros de outras pessoas, ou só os próprios? De todas, ou só de um grupo
     (loja, turma, equipe)? **"Só de um grupo" é multitenant**, que o modelo ainda não tem:
     pare, explique e não invente coluna de grupo sem spec e ADR.
   - Usa o painel admin? Hoje só `admin` entra. Abrir o painel para outro perfil é mudança de
     segurança: precisa de spec e de 2FA para o perfil.
   - Em quais apps: web, admin, mobile?
   - Quem atribui o perfil, e como (admin pelo painel, seed, script)?
   - Exige 2FA? Recomende sim se o perfil vê dado pessoal de outras pessoas.
   - Regra genérica ("gerencia pedidos") vira ações explícitas: confirme cada uma.
4. Separe o que **não é permissão**: limite de valor, horário, status do registro ("só cancela
   pedido pendente"). Isso é regra de negócio no service, com teste. Marque na matriz como
   "regra no service".
5. Recurso citado que não existe na API? Pare e sugira criar antes com a skill `novo-modulo`.

## 2. Conferir se pode seguir

- Perfil que acessa dado pessoal de outras pessoas, funções de admin ou pagamento precisa de
  spec (`specs/<número>-<feature>/`) com a matriz, a finalidade e a base legal (LGPD). Sem spec,
  pare e avise.
- Ação nova num recurso (`read-any`, `cancel`): confirme o nome com a pessoa. Use verbo em
  inglês e hífen, como as do Better Auth.
- Peça o ok da matriz final. Só então mude código.

## 3. Implementar

1. **`packages/contracts/src/permissions.ts`**
   - Ações novas no `statement` (ex.: `pedido: [...crud, 'read-any', 'cancel']`). Ação nova não
     dá acesso a ninguém até entrar num perfil.
   - O perfil, com um comentário de uma linha dizendo quem é, e a entrada em `roles`:

     ```ts
     /** Gerente da loja: acompanha todos os pedidos e cancela; não apaga. */
     const gerente = {
       ...user, // só se ele também faz o que o user faz
       pedido: ['read', 'read-any', 'cancel'],
     } as const satisfies RolePermissions;

     export const roles = { user, admin, gerente } as const satisfies Record<
       string,
       RolePermissions
     >;
     ```

   - Ações de `user` e `session` (gerir usuários e sessões) só com pedido explícito. Elas
     abrem as rotas `/api/auth/admin/*`, que exigem 2FA ativo de quem chama: avise a pessoa.
     `impersonate` e `impersonate-admins` nunca.
2. **Rotas:** toda rota do recurso tem `@RequirePermission()` com a ação certa. Ação nova
   (ex.: cancelar) ganha rota com a permissão nova.
3. **Escopo no service**, para ações `*-any`:

   ```ts
   const where = hasPermission(user.role, { pedido: ['read-any'] })
     ? { id }
     : { id, ownerId: user.id };
   ```

   Registro que o perfil não pode ver continua respondendo 404. Leitura de dado pessoal de outra
   pessoa vai para o módulo `audit` (`AuditService.record`).

4. **Regras de negócio** da matriz ficam no service, com erro em `application/problem+json`, em
   português, e teste.
5. **Telas** (web, admin, mobile): esconda o que o perfil não pode com `hasPermission` de
   `@repo/contracts` e `session.user.role`. Isso só esconde; quem decide é a API. Se não houver
   tela para mudar o perfil de alguém no admin, diga e ofereça criar.
6. **Seed** (`apps/api/prisma/seed.ts`): uma pessoa falsa com o perfil (`<perfil>@example.com`,
   mesma senha do seed).
7. `pnpm --filter @repo/contracts build` e `pnpm gen:client`.
8. **Testes:**
   - `packages/contracts/src/permissions.test.ts`: um caso por linha da matriz, inclusive os
     "não pode".
   - e2e em `apps/api/test/`: em cada rota afetada, o perfil novo recebe 2xx onde pode e 403
     onde não pode. Com `*-any`, ele vê o registro de outra pessoa e o `user` continua com 404.
     Use `signUpAndLogin(app, prisma, email, { role: '<perfil>' })`.
9. **Documentação:** a matriz final na spec. Se o perfil vê dado pessoal de outras pessoas,
   atualize `docs/lgpd/ropa.md` (quem acessa e por quê).
10. `pnpm check` e `pnpm --filter api test:e2e` passando.

## 4. Fechar

- Mostre a matriz final, os arquivos alterados, como testar (login com `<perfil>@example.com`)
  e o que ficou de fora.
- Rode a skill `revisar-seguranca` no diff, e `revisar-lgpd` se o perfil vê dado pessoal de
  outras pessoas.

## Mudar um perfil que já existe

Mesmo fluxo, começando pela matriz atual. Tirar permissão quebra telas e testes: liste o que muda
e peça o ok. Não mexa em `user` nem em `admin` sem pedido explícito.

## Nunca

- Dar permissão "por garantia" ou copiar o `admin` para andar mais rápido.
- Checar perfil pelo nome (`role === 'gerente'`) na API ou nas telas. Use `hasPermission`.
- Deixar alguém escolher o próprio perfil (cadastro, `PATCH /me`) ou aceitar perfil vindo do
  corpo, da query ou de header.
- Criar escopo por grupo ou empresa (`lojaId`, `turmaId`) por conta própria: é multitenant e
  precisa de spec e ADR.
- Abrir o painel admin para outro perfil sem 2FA.
- Tirar `@RequirePermission` ou pôr rota em `SELF_SERVICE_ROUTES` para um teste passar.
