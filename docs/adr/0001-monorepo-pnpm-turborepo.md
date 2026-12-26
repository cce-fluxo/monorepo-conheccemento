# 0001. Monorepo com pnpm workspaces e Turborepo

- **Status:** Aceita
- **Data:** 2026-12-01

## Contexto

Samba, Makers e 220 Decibéis mantêm API, web e mobile em repositórios separados, com npm. Tipos
são copiados à mão entre back e front, componentes se repetem entre front e admin, e uma mudança
de API quebra os apps sem ninguém perceber até o deploy.

## Decisão

API, web, admin e mobile ficam num monorepo com **pnpm workspaces** e **Turborepo**. Código
compartilhado vai para pacotes `@repo/*` em `packages/`. `pnpm dev` sobe tudo e o cache do
Turborepo só reconstrói o que mudou. No CI, `turbo run ... --affected` roda só os pacotes
afetados pelo PR.

## Alternativas consideradas

- **Repositórios separados com npm:** é o modelo atual, que gerou os problemas acima.

## Consequências

- Um PR muda contrato, API e apps juntos, e o TypeScript aponta o que quebrou.
- pnpm + Turborepo é simples, tem cache e funciona com Expo.
- O time precisa aprender `pnpm --filter` e as tarefas do Turborepo.
