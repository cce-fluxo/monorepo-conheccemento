---
name: revisar-seguranca
description: Revisa a segurança de um diff, branch ou PR do cce-base com o roteiro roteiro.md desta skill (autenticação, posse de recurso/IDOR, dados pessoais e OWASP API Security Top 10). Use quando pedirem revisão de segurança, "revisa esse PR", "isso está seguro?" ou antes de abrir um PR que mexe na API. Não use para revisar só estilo.
---

# Revisar segurança

O roteiro completo está em [roteiro.md](roteiro.md), nesta pasta. Esta skill diz como aplicá-lo.

## Quem roda

Delegue a revisão ao agente `revisor-seguranca` (`.claude/agents/revisor-seguranca.md`). Ele roda
em contexto separado, sem Edit nem Write, e não vê a conversa que produziu o código. Assim a
revisão não sai ancorada no que acabou de ser escrito, e a leitura dos arquivos não ocupa o
contexto principal.

- Passe só o alvo (branch, número do PR ou "mudanças locais") e o caminho da spec, se houver.
  Não passe a sua avaliação nem a lista do que você acha que está certo.
- Repasse a resposta dele à pessoa como veio. Se discordar de um achado, diga por quê, com
  evidência, sem apagá-lo.
- Onde não há subagente (outro executor ou o CI), siga os passos abaixo na própria conversa.

## Passos

1. Descubra o que revisar:
   - PR ou branch: `git fetch origin main` e `git diff origin/main...HEAD`.
   - Mudanças locais ainda não commitadas: `git diff` e `git diff --staged`.
2. Leia a descrição do PR e a spec citada (`specs/<número>-<feature>/spec.md`), se houver.
3. Leia [roteiro.md](roteiro.md) e passe por cada seção que se aplica ao diff. Dê atenção especial a:
   - rotas novas ou alteradas em `apps/api` (guard, `@Public()`, `@RequirePermission()`,
     `@AdminOnly()`);
   - services que buscam por id (regra de posse);
   - schemas de saída em `packages/contracts`;
   - qualquer coisa em `auth`, `privacy`, `prisma/` e `.github/`.
4. Para cada suspeita, abra o arquivo inteiro e confirme antes de apontar. Sem evidência, não
   aponte.
5. Se puder rodar comandos, rode os testes da API (`pnpm --filter api test` e, com o banco local
   ligado, `pnpm --filter api test:e2e`) e diga se o teste de autorização cobre a rota nova.
6. Responda no formato da seção "Saída" de [roteiro.md](roteiro.md).

## Regras

- Não leia `.env` nem arquivos bloqueados em `.claude/settings.json`. Se precisar saber uma variável, leia o
  `.env.example` ou o schema Zod de env.
- Não altere código nesta skill. Só aponte. Se pedirem correção, faça depois, em outro passo.
- Cite a categoria OWASP (API1 a API10) quando ela se aplicar.
