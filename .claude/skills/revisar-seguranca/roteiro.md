# Roteiro de revisão de PR

Roteiro único para revisar PRs no cce-base e repositórios que utilizaram este como base, por pessoa ou pelo Claude. Todos usam este
mesmo texto. O foco é o que a auditoria de 17/11/2026 encontrou: rota aberta, acesso a dado de
outro usuário (IDOR), dado pessoal vazando e configuração insegura. Estilo e formatação não entram
aqui: o lint e o Prettier já cuidam disso.

## Entrada

- O diff do PR contra a `main` (`git diff origin/main...HEAD`).
- A descrição do PR e a spec citada (`specs/<número>-<feature>/`), se houver.
- A constituição: `.specify/memory/constitution.md`.

## Como revisar

1. Leia a spec e a descrição. Entenda quem pode fazer o quê.
2. Para cada arquivo do diff, passe pelas seções abaixo que se aplicam.
3. Só aponte problema com evidência: arquivo, linha e o trecho. Sem evidência, não aponte.
4. Não repita o que o CI já barra (lint, tipos, testes que falham).
5. Escreva em português, curto e direto.

## 1. Autenticação e acesso por função (OWASP API2, API5)

- Rota nova sem `@Public()` está protegida pelo guard global. Todo `@Public()` novo tem motivo
  claro? Rota pública que lê ou altera dado é bloqueante.
- Rota de módulo declara a ação com `@RequirePermission()`. Rota logada sem permissão só se
  for de "minha conta" e estiver em `SELF_SERVICE_ROUTES`.
- Perfil novo ou alterado em `packages/contracts/src/permissions.ts` ganha só o que a spec
  pede. Checagem pelo nome do perfil (`role === 'x'`) em vez de `hasPermission` é bloqueante.
- Rota de admin usa `@AdminOnly()`. O perfil vem da sessão, nunca do corpo, da query ou de header.
- As rotas `/api/auth/admin/*` exigem 2FA pelo `adminTwoFactorHook` (`auth.factory.ts`). Tirar
  o hook ou pôr rota que mexe em outra conta na lista de exceções é bloqueante.
- Fluxos de senha, e-mail, sessão e 2FA usam o Better Auth. Código de autenticação feito à mão
  é bloqueante.
- Nada de token de sessão em `localStorage`, `AsyncStorage` ou URL.

## 2. Posse do recurso (OWASP API1 — IDOR)

- Toda busca, alteração e exclusão por id filtra pelo dono (`where: { id, ownerId: user.id }`)
  ou chama `assertOwner`. Id vindo da URL ou do corpo sem esse filtro é bloqueante.
- Recurso de outro usuário responde 404.
- O módulo tem teste de autorização para a rota nova (401, 403 e 404).

## 3. Propriedades do objeto (OWASP API3)

- A resposta passa pelo schema de saída de `packages/contracts`. Entidade do Prisma devolvida
  direto é bloqueante.
- A entrada é validada pelo schema Zod. O cliente não consegue mandar `role`, `ownerId`,
  `status` ou outro campo que só o servidor decide (mass assignment).
- Campos novos com hash, token ou segredo estão no `omit` global do Prisma.

## 4. Consumo de recursos (OWASP API4)

- Listas são paginadas e o `pageSize` tem limite máximo.
- Upload tem limite de tamanho e o tipo é checado pelo conteúdo.
- Rotas sensíveis (login, cadastro, recuperação, envio de e-mail ou SMS) têm rate limit mais
  restrito.
- Nenhuma consulta sem limite dentro de laço (N+1) em rota pública ou de lista.

## 5. Fluxos de negócio sensíveis (OWASP API6)

- Ações que geram custo ou abuso (cupom, convite, envio em massa, pagamento) têm limite e
  checagem no servidor, não só no front.

## 6. SSRF (OWASP API7)

- A API não busca URL que veio do usuário. Se precisar, há lista de domínios permitidos.
- Webhook recebido só é aceito com assinatura válida (helper de webhook).

## 7. Configuração (OWASP API8)

- CORS continua por lista do `.env`. Swagger continua fora de produção.
- Erro sai em `application/problem+json`, em português, sem stack, SQL ou detalhe do Prisma.
- Variável nova está no schema Zod de env e no `.env.example`, com valor de desenvolvimento.
- Next.js: nenhum segredo em variável `NEXT_PUBLIC_*`; proteção de rota no servidor;
  `ignoreBuildErrors` não aparece.
- Expo: nada sensível no `AsyncStorage`; URL da API vem do perfil do EAS.

## 8. Inventário de rotas (OWASP API9)

- Rota nova está sob `/v1`. Rota removida ou trocada está no PR e na spec.
- O cliente gerado (`packages/api-client`) foi atualizado com `pnpm gen:client`.

## 9. APIs de terceiros (OWASP API10)

- Resposta de API externa é validada com Zod antes de usar.
- Timeout e tratamento de erro em toda chamada externa.

## 10. Dados pessoais (LGPD)

- Dado pessoal novo tem finalidade e base legal na spec, e `docs/lgpd/ropa.md` foi atualizado.
- Nenhum dado pessoal em log, mensagem de erro, evento do Sentry ou URL.
- Dado de saúde ou bancário usa a criptografia de campo.
- Modelo novo com dado pessoal entra na exportação (`GET /me/export`) e na exclusão
  (`DELETE /me`), e tem regra de retenção.
- Seed e testes usam dado falso (`@example.com`, CPF de teste).

## 11. Banco e migrações

- Mudança no schema do Prisma vem com migração nova no mesmo PR.
- Nenhuma migração antiga foi editada ou apagada. Nenhum `db push`.
- Migração destrutiva (drop de coluna ou tabela) está explicada no PR.

## 12. Segredos e IA

- Nenhum segredo, chave ou `.env` real no diff.
- Nada em `.mcp.json` ou `.claude/` aponta para produção ou guarda segredo.
- Chamada de IA dentro do produto passa pelo módulo `ai` da API (`docs/politica-ia.md`).

## Saída

Responda neste formato:

```markdown
## Revisão

**Veredito:** aprovar | aprovar com ressalvas | pedir mudanças

### Bloqueantes

- `caminho/arquivo.ts:42` — [OWASP API1] O service busca o pedido só pelo id. Correção:
  filtrar por `ownerId: user.id`.

### Importantes

- ...

### Sugestões

- ...
```

Regras do veredito: qualquer bloqueante → "pedir mudanças". Seção vazia → escreva "Nenhum".
