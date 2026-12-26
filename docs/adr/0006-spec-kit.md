# 0006. GitHub Spec Kit para especificação de features

- **Status:** Aceita
- **Data:** 2026-12-01

## Contexto

Features chegam por conversa ou mensagem, sem registro do que foi pedido, de quem pode acessar o
quê ou de por que um dado pessoal é coletado. A auditoria mostrou que segurança e LGPD ficam para
depois quando não estão no pedido.

## Decisão

Adotar o **GitHub Spec Kit** (CLI `specify` 1.4.5). Ele funciona com o Claude Code, guarda
as specs no próprio repositório (`specs/<número>-<feature>/`) e tem uma **constituição**
(`.specify/memory/constitution.md`) que o plano de cada feature precisa respeitar.

- A constituição do CCE transforma o padrão mínimo em regra verificável (guard, posse, logs,
  migrações, teste de autorização, criptografia, base legal, contrato primeiro, PRs pequenos).
- O template de spec do CCE (`.specify/templates/overrides/spec-template.md`) acrescenta as
  seções "Segurança e acesso" e "Dados pessoais (LGPD)".
- As skills do Spec Kit ficam em `.claude/skills/speckit-*`, geradas pela integração `claude` do Spec Kit
  (ADR 0005).
- Spec completa para feature nova e para mudança em autenticação, dados pessoais ou pagamentos.
  Correção pequena: só issue e PR (`specs/README.md`).

## Alternativas consideradas

- **OpenSpec e outras opções mais leves:** não têm a constituição como portão do plano.
- **Sem spec, só issues:** é a situação atual.

## Consequências

- Toda feature relevante tem spec revisada antes do código, com acesso e dados pessoais
  registrados.
- Mais um passo antes de codar; para correções pequenas ele não é exigido.
- Se o CCE adotar o ProductFactory, ele orquestra as mesmas etapas sem mudar a estrutura de
  arquivos.
