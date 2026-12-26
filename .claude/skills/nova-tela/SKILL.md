---
name: nova-tela
description: Cria uma tela nova no web, no admin ou no mobile do jeito seguro do cce-base — dados pelos hooks gerados do api-client, formulário com o schema do contrato, rota protegida no servidor e permissão decidida pela API. Use sempre que pedirem página, tela, formulário, listagem, tabela, detalhe ou item de menu novo no front (ex.: "criar a tela de pedidos no web", "listar convites no admin", "tela de perfil no app"), mesmo que a pessoa não diga "tela". Não use para criar rota ou recurso na API (skill novo-modulo) nem para mudar só estilo.
---

# Nova tela (web, admin ou mobile)

Objetivo: entregar uma tela que só fala com a API pelo cliente gerado, valida o formulário com o
mesmo schema da API e não depende do navegador para proteger nada. Leia antes o `CLAUDE.md` do
app: `apps/web/CLAUDE.md`, `apps/admin/CLAUDE.md` (que vale junto com o do web) ou
`apps/mobile/CLAUDE.md`.

## Antes de começar

1. **Qual app.** Web é do usuário final; admin é só para admin com 2FA; mobile é o app Expo.
2. **A API já tem a rota?** Os hooks ficam em `packages/api-client/src/generated/endpoints/<tag>/`
   e o nome vem do controller e do método da API: `useNotesList`, `useNotesCreate`,
   `useNotesRemove`, `getNotesListQueryKey`. Se a rota não existe, crie-a antes (skill
   `novo-modulo`) e rode `pnpm gen:client`. A tela nunca contorna a falta de rota com `fetch` na
   mão: o cliente gerado é o que garante o contrato entre os dois lados.
3. **Quem vê e quem age.** Anote as permissões da tela no formato de
   `packages/contracts/src/permissions.ts` (ex.: `{ pedido: ['delete'] }`) e confirme que a rota
   da API exige a mesma coisa com `@RequirePermission()`. A tela só esconde; quem barra é a API.
4. **Dado pessoal.** Mostre só o que a tarefa precisa. Dado pessoal novo exige spec com finalidade
   e base legal (constituição, princípio VII): sem isso, pare e avise.

## Web e admin (Next.js, App Router)

1. **Rota dentro do grupo protegido:** `apps/web/src/app/(app)/<rota>/page.tsx` ou
   `apps/admin/src/app/(admin)/<rota>/page.tsx`, com o caminho em português, como os que existem
   (`/painel`, `/perfil`, `/usuarios`, `/auditoria`). O layout do grupo monta o menu e manda para
   o login quem chega sem sessão, mas não é barreira: no Next.js 16 ele não roda de novo a cada
   navegação e não impede a página de rodar. A checagem que vale é a da página (passo 3) e a da
   API.
2. **Proxy:** inclua a rota no `matcher` de `apps/<app>/src/proxy.ts` (ex.: `'/pedidos/:path*'`).
   É a checagem rápida do cookie; a de verdade fica na página e na API.
3. **Página:** Server Component com `export const metadata = { title: '...' }` que começa com
   `const session = await requireSession('/<rota>')` (de `@/lib/session`) e renderiza um
   componente cliente da mesma pasta. No admin, a página confere também o papel e o 2FA, como o
   layout: se `apps/admin/src/lib/session.ts` ainda não tiver um `requireAdmin()` com essas
   checagens, crie-o e use-o no layout e na página. As páginas que já existem só contam com o
   layout; não as copie nesse ponto. Arquivos de componente em inglês (`orders-table.tsx`), rotas
   em português.
4. **Dados:** no componente cliente (`'use client'`), use os hooks de `@repo/api-client`.
   - Lista: `useXList({ page, pageSize })` devolve `{ data, meta }`; pagine com `meta.page` e
     `meta.totalPages` e trate os estados de carregando e de lista vazia.
   - Mudança: `useXCreate({ mutation: { onSuccess } })` e, no sucesso, invalide a lista com
     `queryClient.invalidateQueries({ queryKey: getXListQueryKey() })`.
   - Erro: `error instanceof ApiError ? error.message : 'Não foi possível salvar.'` no
     `toast.error`. A mensagem da API já vem em português e sem detalhe interno.
   - Server Component que precisa de dado usa `serverApi<T>('/v1/...')` de `@/lib/session`, que
     repassa o cookie do usuário.
   - Modelo completo: `apps/web/src/app/(app)/painel/notes.tsx`.
5. **Formulário:** React Hook Form com o schema de `@repo/contracts`, o mesmo que a API valida:
   `useForm<z.input<typeof S>, unknown, z.output<typeof S>>({ resolver: zodResolver(S) })`. Use
   `FormField`, `Input` e `Textarea` de `@repo/ui`, `noValidate` no `<form>` e o botão desligado
   enquanto `isPending`.
6. **Tabela:** `DataTable` de `@repo/ui/data-table`, com `ColumnDef` tipado pelo modelo gerado
   (ex.: `AdminUserListDtoDataItem`). Datas com `formatDate`/`formatDateTime` de `@repo/utils-br`.
   Modelo: `apps/admin/src/app/(admin)/usuarios/users-table.tsx`.
7. **Botão ou link que depende de permissão:** calcule na página, com a `session` do passo 3, e
   passe como prop: `hasPermission(session.user.role, { pedido: ['delete'] })` de
   `@repo/contracts`. Nunca compare o nome do perfil (`role === 'gerente'`): perfis mudam, e a
   regra fica espalhada.
8. **Menu:** adicione o `Link` no `<nav>` do layout do grupo (`(app)/layout.tsx` ou
   `(admin)/layout.tsx`).
9. **Só no admin:** a rota da API precisa de `@AdminOnly()`, e ação sensível (bloquear, trocar
   papel, exportar, ver dado pessoal) precisa registrar auditoria no módulo `audit`. Confira no
   controller. Planilha e PDF saem da API, nunca montados no navegador. Hoje não há módulo de
   exportação: se a tela precisar de um, pare e combine a rota com a pessoa (skill
   `novo-modulo`).
10. **Componentes:** use `@repo/ui` (`button`, `card`, `dialog`, `alert`, `form-field`, `input`,
    `label`, `toaster`, `data-table`). Componente novo que sirva para web e admin vai para
    `packages/ui`.

## Mobile (Expo Router)

1. **Tela:** `apps/mobile/src/app/(app)/<rota>.tsx`, com `export default`. O `_layout.tsx` do
   grupo manda quem não tem sessão para `/entrar`; a API confere de novo.
2. **Dados:** os mesmos hooks de `@repo/api-client`, já configurados em `src/lib/api.ts` com o
   cookie do SecureStore. Lista com `FlatList`, `refreshing`/`onRefresh` e `ListEmptyComponent`.
   Modelo: `apps/mobile/src/app/(app)/notas.tsx`.
3. **Formulário:** React Hook Form + `zodResolver` com o schema do contrato e um `Controller` por
   campo, ligando `value`, `onChangeText`, `onBlur` e `error` no `Input` de `@repo/ui-native`.
   Modelo: `apps/mobile/src/app/(auth)/entrar.tsx`.
4. **Permissão para esconder botão:** `authClient.useSession()` e
   `hasPermission(session?.user.role, {...})`.
5. **Componentes:** `@repo/ui-native` (`Alert`, `Button`, `Card`, `Input`, `Text`, `Title`), com
   as classes dos tokens (`bg-background`, `text-muted-foreground`).

## Conferir

1. `pnpm --filter <app> lint` e `pnpm --filter <app> typecheck`.
2. Veja a tela funcionando. Web e admin: `pnpm db:up`, `pnpm db:seed` (imprime os logins de
   teste), `pnpm --filter api dev` e `pnpm --filter <app> dev`. Com o MCP do Playwright, só em
   `localhost`, confira três casos: logado com permissão (a tela funciona); sem sessão (vai para
   `/entrar`); e com um usuário sem a permissão (botão escondido e a API respondendo 403 se
   chamada direto). Mobile: `pnpm --filter mobile dev` e peça para a pessoa conferir no
   simulador.
3. Os apps de front ainda não têm testes automatizados. Não monte essa estrutura dentro da tarefa
   sem combinar com a pessoa.
4. Antes do PR: `pnpm check` (precisa do banco) e a skill `preparar-pr`.
5. Commits de até 2 arquivos (ADR 0008). Uma ordem que funciona: página e componente; `proxy.ts`
   e layout (menu).

## Nunca

- `fetch` ou axios na mão para a API, ou importar de `apps/api` ou do Prisma. Os tipos vêm de
  `@repo/api-client` e `@repo/contracts`.
- Tratar o botão escondido ou o layout como proteção: a proteção é a checagem na página e a API.
- Guardar token em `localStorage`, `sessionStorage`, `AsyncStorage` ou estado global, ou pôr
  segredo em `NEXT_PUBLIC_*` ou `EXPO_PUBLIC_*`.
- Pôr dado pessoal na URL (ex.: filtro `?cpf=`) ou no texto de erro.
- Editar `packages/api-client/src/generated` à mão: rode `pnpm gen:client`.
