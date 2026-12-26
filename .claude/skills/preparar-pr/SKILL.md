---
name: preparar-pr
description: Prepara um pull request do cce-base e o abre como rascunho — roda pnpm check, confere commits no padrão Conventional Commits, gera o cliente da API, preenche o template de PR com spec, checklist de segurança e LGPD e declaração de uso de IA. Use quando pedirem "abrir PR", "preparar o PR", "posso mandar para revisão?" ou ao terminar uma tarefa.
---

# Preparar PR

## Passos

1. Branch: confirme que não está na `main`. Nome sugerido: `<número-da-spec>-<feature>` ou
   `fix/<assunto-curto>`.
2. Tamanho: o PR entrega uma tarefa do `tasks.md` (ou um grupo pequeno de tarefas ligadas). Se o
   diff mistura assuntos, sugira dividir.
3. Contrato e cliente: se mudou rota, schema ou `packages/contracts`, rode `pnpm gen:client` e
   inclua o resultado.
4. Banco: se mudou o schema do Prisma, confira se a migração nova está no diff.
5. Verificação completa, com o banco local ligado (`pnpm db:up`): `pnpm check` e
   `pnpm --filter api test:e2e` (o CI roda os dois). Corrija até passar. Não
   desligue regra de lint, não use `any` e não pule teste para passar.
6. Commits no padrão Conventional Commits, em português:
   `feat(api): cria módulo de pedidos`, `fix(web): corrige redirecionamento do login`.
   Tipos (os mesmos do `commitlint.config.mjs`): `feat`, `fix`, `refactor`, `perf`, `test`,
   `docs`, `style`, `build`, `ci`, `chore`, `revert`. O CI recusa o PR com commit fora do padrão.
   Cada commit tem **no máximo 2 arquivos**, fora os gerados (ADR 0008): agrupe por assunto, um
   commit por passo. Mais que isso só com a linha `Commit-Grande: <motivo>` e um motivo real.
   Commit feito com ajuda do Claude leva o trailer de coautoria
   (`Co-Authored-By: Claude <noreply@anthropic.com>`).
7. Segredos: confira o diff (`git diff origin/main...HEAD`). Nada de `.env`, chave, token ou dado
   real de pessoa.
8. Revisão prévia: rode a skill `revisar-seguranca`; se a mudança toca dado pessoal, rode também
   `revisar-lgpd`. Corrija os bloqueantes.
9. Descrição: preencha `.github/pull_request_template.md`:
   - link da spec (`specs/<número>-<feature>/`) ou da issue;
   - o que mudou e como testar;
   - checklists de segurança e de LGPD, marcando só o que foi conferido;
   - seção de uso de IA (o que o Claude fez).
10. Mostre à pessoa a descrição pronta e a lista de commits, e peça o ok antes de enviar.
11. Abra o PR **sempre como rascunho**:
    - `git push -u origin <branch>` (nunca a `main`);
    - `gh pr create --draft --base main --title "<título no padrão dos commits>" --body-file <arquivo com a descrição>`.

    Sem o `gh` instalado ou logado (`gh auth status`), não tente outro caminho: entregue o título
    e a descrição prontos e diga para a pessoa abrir o PR pelo GitHub, também como rascunho.

12. Termine dizendo o link do PR e o próximo passo da pessoa: ler o diff inteiro e, quando
    entender e concordar com cada linha, marcar como pronto para revisão (`gh pr ready` ou o
    botão "Ready for review" no GitHub). Quem marca é a pessoa, nunca o Claude. Não faça merge:
    o PR precisa de CI verde e 1 aprovação humana.

## Nunca

- Fazer push direto na `main` ou usar `--force` em branch compartilhada.
- Abrir o PR fora do rascunho ou rodar `gh pr ready`: tirar do rascunho é decisão da pessoa.
- Commitar `.claude/settings.local.json` ou `CLAUDE.local.md` (configuração pessoal).
- Marcar item do checklist que não foi conferido.
