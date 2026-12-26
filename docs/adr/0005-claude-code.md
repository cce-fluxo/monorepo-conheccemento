# 0005. Claude Code como ferramenta de IA do time

- **Status:** Aceita
- **Data:** 2026-12-04

## Contexto

Os times usam IA sem regra comum. A primeira versão do modelo mantinha a configuração neutra:
regras em `AGENTS.md`, uma pasta `ai/` e um script que gerava os arquivos de Claude Code, Codex,
Cursor, Copilot e Gemini. Na prática, isso espalhou pelo repositório arquivos de várias ferramentas
que ninguém usa e um script a mais para manter.

## Decisão

O CCE usa o **Claude Code**. A configuração dele entra no git, no formato nativo:

- **Regras:** `CLAUDE.md` na raiz e em cada app (`apps/*/CLAUDE.md`).
- **Skills:** `.claude/skills/<nome>/SKILL.md`, inclusive as do Spec Kit (`speckit-*`).
- **Bloqueios:** `.claude/settings.json` (`permissions.deny`) impede a leitura de `.env`, chaves,
  certificados e dumps.
- **Servidores MCP:** `.mcp.json` (documentação de bibliotecas e Playwright, nada de produção).
- **Configuração pessoal** (`.claude/settings.local.json`, `CLAUDE.local.md`) fica fora do git.

Como cada peça funciona: [`docs/claude-code.md`](../claude-code.md).

## Alternativas consideradas

- **Configuração neutra com geração automática para cada ferramenta:** usada na primeira versão e
  removida por duplicar arquivos sem necessidade.
- **Deixar cada dev configurar a própria ferramenta:** volta ao cenário da auditoria, sem regra comum.

## Consequências

- Um formato só para manter, testado com a ferramenta que o time usa.
- Trocar de ferramenta no futuro exige converter `CLAUDE.md`, skills e `.mcp.json`; é um trabalho
  pequeno, e esta ADR deve ser substituída por uma nova.
- Mudanças em `.claude/`, `.mcp.json` e `CLAUDE.md` exigem revisão do líder técnico (CODEOWNERS).
