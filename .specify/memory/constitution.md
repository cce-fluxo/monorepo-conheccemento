# Constituição dos projetos CCE

Esta constituição vale para todo projeto criado a partir do `cce-base`. O passo de plano do Spec Kit
(`speckit-plan`) confere cada feature contra ela antes de qualquer código. Cada princípio diz o que
é obrigatório e como verificar. Uma regra que não dá para verificar não entra aqui.

## Princípios

### I. Toda rota é protegida por padrão

- O guard global exige sessão em toda rota da API.
- Rota pública só com `@Public()` explícito e com o motivo escrito na spec ou no PR.
- Papel e permissão são decididos no servidor, pela sessão. Nunca pelo que o cliente envia.

**Como verificar:** o teste de inventário de rotas passa (toda rota tem guard ou `@Public()`). Todo
`@Public()` novo aparece no diff do PR com justificativa.

### II. A posse do recurso é checada no servidor

- Todo acesso por id filtra pelo usuário logado (`where: { id, ownerId: user.id }`) ou usa
  `assertOwner`. O id da URL nunca basta sozinho.
- Recurso de outro usuário responde como inexistente (404), sem revelar que existe.
- IDs expostos pela API são UUID v7, nunca sequenciais.

**Como verificar:** o teste de autorização do módulo (princípio III) cobre o acesso a recurso de
outro usuário.

### III. Todo módulo tem teste de autorização

Cada módulo da API tem testes que provam, para cada rota:

- sem sessão → 401;
- papel errado → 403;
- recurso de outro usuário → 404.

**Como verificar:** os testes existem no módulo e passam no CI. O `pnpm gen:module` já cria o
esqueleto desses testes.

### IV. Nenhum dado pessoal em log, em erro ou fora do contrato

- Log só pelo logger (pino) com `redact`. `console.*` é erro de lint.
- Erros saem em `application/problem+json`, em português e sem detalhe interno do banco.
- A resposta da API é filtrada pelo schema de saída em `packages/contracts`: campo fora do schema
  não sai. Hash de senha e tokens ficam no `omit` global do Prisma.
- Sentry sem dados pessoais (`sendDefaultPii: false`, sem IP, replay com máscara total).

**Como verificar:** lint verde; toda rota nova tem schema de saída; nenhum campo novo com dado
pessoal é logado (revisão do PR e roteiro da skill `revisar-seguranca`).

### V. Banco só muda por migração versionada

- Toda mudança de schema passa por `prisma migrate dev` e a migração vai no mesmo PR.
- SQL manual só dentro de uma migração criada com `--create-only`.
- Proibido: `prisma db push`, editar ou apagar migração já aplicada, alterar o banco à mão.
- Deploy roda `prisma migrate deploy`.

**Como verificar:** `pnpm db:check` passa no CI (schema e migrações não divergem).

### VI. Dado sensível é criptografado

- Dados de saúde e dados bancários são marcados no schema e gravados com a criptografia de campo
  (AES-256-GCM) da extensão do Prisma.
- Arquivos ficam em bucket privado e só saem por URL assinada e temporária.

**Como verificar:** a spec lista os dados sensíveis (princípio VII) e o `data-model.md` mostra cada
um marcado para criptografia.

### VII. Todo dado pessoal novo tem finalidade e base legal

- A spec registra, para cada dado pessoal novo: titular, finalidade, base legal da LGPD, se é
  sensível e o prazo de retenção.
- O inventário em `docs/lgpd/ropa.md` é atualizado no mesmo PR.
- Dado que não tem finalidade clara não é coletado.

**Como verificar:** a seção "Dados pessoais (LGPD)" da spec está preenchida e o diff do PR inclui
`docs/lgpd/ropa.md`.

### VIII. Contrato primeiro

- Entrada e saída de toda rota nascem como schema Zod em `packages/contracts`.
- A API usa esses schemas (nestjs-zod); web e mobile usam o cliente gerado em
  `packages/api-client` e os mesmos schemas nos formulários.
- Depois de mudar a API, rode `pnpm gen:client` e commite o resultado.

**Como verificar:** `pnpm gen:client:check` passa no CI. Web e mobile não importam nada de
`apps/api` nem do Prisma (lint de fronteiras).

### IX. PRs pequenos, com revisão humana

- Nada entra na `main` sem PR, CI verde e 1 aprovação. Sem push direto e sem `--force`.
- Cada PR cita a spec (quando houver) e entrega uma tarefa do `tasks.md` ou um grupo pequeno de
  tarefas ligadas.
- Mudanças em autenticação, privacidade, `prisma/`, `.github/`, `.claude/` e nesta constituição exigem
  revisão do líder técnico (CODEOWNERS).
- Código escrito com IA passa pela mesma revisão (`docs/politica-ia.md`).

**Como verificar:** proteção da `main` ativa no GitHub; template de PR preenchido.

## Restrições técnicas

- TypeScript strict em tudo. `any` é erro de lint.
- Variáveis de ambiente validadas com Zod na subida. Cada app tem `.env.example`. Segredo nunca
  entra no código nem no git.
- Swagger só fora de produção. CORS por lista explícita.
- Um único cliente Prisma (`PrismaModule` global).
- Rotas versionadas (`/v1`), paginação `?page&pageSize` → `{ data, meta }`.

## Governança

- Esta constituição está acima de outras práticas do repositório. Em conflito, ela vence.
- O "Constitution Check" do `plan.md` passa princípio por princípio. Uma violação só segue com
  justificativa na tabela "Complexity Tracking" e aprovação do líder técnico no PR.
- Mudança nesta constituição é feita por PR próprio, com aprovação do líder técnico. A versão segue
  SemVer: MAJOR remove ou redefine um princípio; MINOR adiciona princípio ou seção; PATCH corrige
  texto.
- Dono do modelo e Encarregado (DPO): a definir.
- Guia do dia a dia: `CLAUDE.md`.

**Version**: 1.0.0 | **Ratified**: 2026-12-01 | **Last Amended**: 2026-12-01
