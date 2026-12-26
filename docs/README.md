# Documentação do cce-base

| Documento                                                  | Para quê                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------- |
| [`runbooks/ambiente-local.md`](runbooks/ambiente-local.md) | Primeira vez rodando o projeto e problemas comuns              |
| [`politica-ia.md`](politica-ia.md)                         | O que pode e o que não pode com IA                             |
| [`claude-code.md`](claude-code.md)                         | Configuração do Claude Code: regras, skills, bloqueios e MCP   |
| [`lgpd/README.md`](lgpd/README.md)                         | O que o modelo entrega de LGPD e como tratar dado pessoal novo |
| [`lgpd/ropa.md`](lgpd/ropa.md)                             | Inventário de dados pessoais e operadores (RoPA)               |
| [`adr/`](adr/)                                             | Decisões de arquitetura (ADRs)                                 |

## Decisões de arquitetura (ADRs)

| Nº                                                 | Decisão                                                     | Status   |
| -------------------------------------------------- | ----------------------------------------------------------- | -------- |
| [0001](adr/0001-monorepo-pnpm-turborepo.md)        | Monorepo com pnpm workspaces e Turborepo                    | Aceita   |
| [0002](adr/0002-um-repositorio-por-projeto.md)     | Um repositório por projeto, criado a partir do cce-base     | Aceita   |
| [0003](adr/0003-better-auth-modulo-comunidade.md)  | Better Auth no NestJS pelo módulo da comunidade             | Aceita   |
| [0004](adr/0004-contratos-zod-nestjs-zod-orval.md) | Contratos em Zod, nestjs-zod e cliente gerado pelo Orval    | Aceita   |
| [0005](adr/0005-claude-code.md)                    | Claude Code como ferramenta de IA do time                   | Aceita   |
| [0006](adr/0006-spec-kit.md)                       | GitHub Spec Kit para especificação                          | Aceita   |
| [0007](adr/0007-perfis-e-permissoes.md)            | Perfis e permissões com o controle de acesso do Better Auth | Aceita   |
| [0008](adr/0008-commits-de-ate-dois-arquivos.md)   | Commits de até dois arquivos                                | Aceita   |
| [0009](adr/0009-graphify-mapa-do-codigo.md)        | graphify como mapa do código para o Claude Code             | Proposta |

Nova decisão: copie [`adr/0000-template.md`](adr/0000-template.md) com o próximo número.

## Outros pontos de partida

- [`CLAUDE.md`](../CLAUDE.md): regras do repositório para o time e para o Claude Code.
- [`specs/README.md`](../specs/README.md): quando e como escrever uma spec.
- [`.specify/memory/constitution.md`](../.specify/memory/constitution.md): a constituição do CCE.

## Pendências (segunda fase ou a definir)

- Plano do Claude Code, dono do modelo e Encarregado (DPO): a definir.
- Hospedagem de cada projeto e levar melhorias do modelo a projetos já criados: segunda fase.
