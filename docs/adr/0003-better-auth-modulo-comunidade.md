# 0003. Better Auth no NestJS pelo módulo da comunidade

- **Status:** Aceita
- **Data:** 2026-12-01

## Contexto

Os três projetos escreveram a autenticação à mão com `passport-jwt`, e os três erraram nos mesmos
pontos: recuperação de senha fraca, sessões que não podem ser revogadas, sem limite de
tentativas, token em `localStorage`.

## Decisão

Usar o **Better Auth**, que guarda usuários e sessões no próprio Postgres do projeto (sem serviço
externo, sem custo por usuário e sem transferência de dados para fora). Na API, ele entra pelo
módulo da comunidade **`@thallesp/nestjs-better-auth`**, indicado na documentação do Better Auth,
que monta as rotas em `/api/auth`. Web e mobile usam o cliente de `packages/auth`.

Vem configurado: login por e-mail e senha (CPF pelo plugin `username`, quando o projeto exigir),
recuperação por link de uso único com validade de 15 minutos, sessão em cookie httpOnly no web e
SecureStore no mobile (`@better-auth/expo`), sessões no banco e revogáveis, rate limiting, papéis
(plugin `admin`) e 2FA obrigatório para administradores.

## Alternativas consideradas

- **Manter `passport-jwt` feito à mão:** é a origem dos problemas da auditoria.
- **Serviço externo de identidade:** custo por usuário e dados pessoais fora do banco do projeto.
- **Integrar o Better Auth ao NestJS à mão:** mais código para manter; o módulo da comunidade já
  resolve guard, decorators e rotas.

## Consequências

- O código de autenticação sai das mãos do time.
- Dependemos de um módulo mantido pela comunidade: ele precisa ser acompanhado nas atualizações
  (Renovate) e tem requisito de versão de Node.
- Mudanças em `apps/api/src/auth/` exigem revisão do líder técnico (CODEOWNERS).
