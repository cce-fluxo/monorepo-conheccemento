# 0007. Perfis e permissões com o controle de acesso do Better Auth

- **Status:** Aceita
- **Data:** 2026-12-04

## Contexto

Os projetos CCE precisam de perfis além de usuário e admin (gerente, atendente, professor). Sem
um padrão, cada projeto checa o papel pelo nome em lugares soltos (`if (role === 'gerente')`), e
a auditoria mostrou que é aí que surgem rota aberta e acesso a dado de outra pessoa.

## Decisão

- **Fonte única** em `packages/contracts/src/permissions.ts`: recursos e ações (`statement`) e o
  que cada perfil pode (`roles`). Só dados, sem dependência do Better Auth, para web, admin,
  mobile e API lerem a mesma coisa. O enum `Role` do contrato sai daqui.
- **Na API**, `@RequirePermission({ recurso: ['acao'] })` em cada rota, conferido por um guard.
  O plugin admin do Better Auth recebe os mesmos perfis (`betterAuthAccessControl()`) e os usa
  nas rotas `/api/auth/admin/*`, que também exigem 2FA de quem chama (`adminTwoFactorHook`),
  como o painel e `/v1/admin`.
- **Negar por padrão:** o teste de inventário falha se surgir rota logada sem permissão fora da
  lista de "minha conta" (`SELF_SERVICE_ROUTES`).
- **Permissão não é posse.** A permissão diz qual ação; a posse, no service, diz em quais
  registros. Agir sobre registro de outra pessoa é ação própria (`read-any`), conferida no
  service com `hasPermission`.
- **Um perfil por pessoa.** Perfil que também faz o que o `user` faz inclui as permissões dele.
- **Perfil novo** pela skill `novo-perfil`, que monta a matriz com quem desenvolve antes de
  mexer no código. **Recurso novo** pelo `pnpm gen:module`, que dá o CRUD a `user` e `admin`.

## Alternativas consideradas

- **Só `@Roles()` com nome de perfil:** simples, mas cada perfil novo exige mexer em todas as
  rotas, e as telas repetem a lógica.
- **CASL ou biblioteca própria de permissões:** mais expressiva (condições por campo), mas
  duplica o que o Better Auth já faz e cria um segundo lugar para manter.
- **Vários perfis por pessoa:** o Better Auth aceita, mas complica telas, contrato e testes sem
  ganho para o porte dos projetos.

## Consequências

- Criar perfil vira editar um arquivo de dados, mais rotas, telas e testes guiados pela skill.
- Toda rota de módulo declara a permissão; esquecer quebra o teste de inventário.
- Escopo por grupo (loja, turma, empresa) não está coberto: é multitenant, decisão futura.
- O teste `apps/api/test/permissions.spec.ts` confere que as ações de usuário e sessão continuam
  iguais às do Better Auth a cada atualização dele.
