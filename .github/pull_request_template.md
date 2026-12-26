## O que muda

<!-- Uma ou duas frases. O quê e por quê. -->

**Spec:** <!-- link para specs/<número>-<feature>/ ou "não se aplica (correção pequena)" -->
**Issue:** <!-- #número -->
**Tarefas do tasks.md:** <!-- ex.: T004, T005 -->

## Como testar

1. <!-- passos para quem revisa conferir na máquina -->

## Checklist de segurança (OWASP API Security Top 10 2023)

Marque só o que você conferiu. Se não se aplica, escreva "n/a" ao lado.

- [ ] **Acesso a objeto (API1):** toda busca, alteração e exclusão por id filtra pelo dono (`ownerId`) ou usa `assertOwner`. Recurso de outro usuário dá 404.
- [ ] **Autenticação (API2):** nenhuma rota nova sem login. Todo `@Public()` novo está listado abaixo com o motivo.
- [ ] **Campos (API3):** a resposta passa pelo schema de saída; o cliente não consegue mandar campo que só o servidor decide (`role`, `ownerId`, `status`).
- [ ] **Consumo (API4):** listas paginadas com limite; upload com limite de tamanho; rate limit nas rotas sensíveis.
- [ ] **Permissão por função (API5):** toda rota de módulo declara a ação com `@RequirePermission()` (perfis em `packages/contracts/src/permissions.ts`); rota do painel admin usa `@AdminOnly()`; o perfil vem da sessão, nunca do cliente.
- [ ] **Fluxos sensíveis (API6):** ações que podem ser abusadas (convite, cupom, envio em massa, pagamento) têm limite no servidor.
- [ ] **SSRF (API7):** a API não busca URL vinda do usuário; webhook só com assinatura válida.
- [ ] **Configuração (API8):** sem segredo no código; variável nova no `.env.example` e no schema de env; erros sem detalhe interno.
- [ ] **Inventário (API9):** rota nova em `/v1`; `pnpm gen:client` rodado e commitado.
- [ ] **APIs de terceiros (API10):** resposta de serviço externo validada com Zod, com timeout.
- [ ] Teste de autorização do módulo cobre as rotas novas (401, 403, 404).

Rotas públicas novas (`@Public()`) e motivo: <!-- "nenhuma" ou a lista -->

## Checklist de LGPD

- [ ] Não toca dado pessoal **ou** a spec tem a tabela "Dados pessoais (LGPD)" com finalidade e base legal.
- [ ] `docs/lgpd/ropa.md` atualizado (se há dado pessoal novo).
- [ ] Nenhum dado pessoal em log, erro, Sentry ou URL.
- [ ] Dado de saúde ou bancário com criptografia de campo.
- [ ] Modelo novo com dado pessoal incluído na exportação (`GET /me/export`), na exclusão (`DELETE /me`) e na retenção.
- [ ] Seeds e testes só com dado falso.

## Banco

- [ ] Não muda o schema **ou** a migração nova está neste PR (sem `db push`, sem editar migração antiga).
- [ ] Migração destrutiva (drop de coluna ou tabela)? Explique aqui: <!-- ou "não" -->

## Uso de IA

- [ ] Não usei IA neste PR.
- [ ] Usei o Claude Code. O que ele fez: <!-- ex.: gerou testes, sugeriu o service -->
  - [ ] Revisei e entendo todo o código gerado.
  - [ ] Os commits feitos com o Claude têm o trailer `Co-Authored-By: Claude`.
  - [ ] Não enviei dado pessoal real, segredo ou `.env` para o Claude.

## Antes de pedir revisão

- [ ] `pnpm check` e `pnpm --filter api test:e2e` passaram na minha máquina.
- [ ] PR pequeno, com um assunto só.
