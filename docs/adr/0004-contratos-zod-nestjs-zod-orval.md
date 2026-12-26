# 0004. Contratos em Zod, nestjs-zod na API e cliente gerado pelo Orval

- **Status:** Aceita
- **Data:** 2026-12-01

## Contexto

Hoje a API valida com class-validator, o front valida com Yup, e os tipos são copiados à mão
para chamadas axios. Campos mudam de um lado e quebram o outro em produção. A API também devolve
campos que não deveria (hash de senha, token de recuperação).

## Decisão

- Cada recurso tem um schema **Zod** de entrada e um de saída em `packages/contracts`.
- A API usa esses schemas com **nestjs-zod**: valida a entrada, filtra a saída (campo fora do
  schema não sai) e gera o OpenAPI/Swagger.
- `pnpm gen:client` exporta o OpenAPI e o **Orval** gera em `packages/api-client` as funções e os
  hooks TanStack Query.
- Web e mobile usam os hooks gerados e os mesmos schemas nos formulários (React Hook Form +
  `zodResolver`).
- O CI regenera o cliente e falha se houver diferença não commitada (`pnpm gen:client:check`).

## Alternativas consideradas

- **class-validator no back e Yup no front:** duas fontes de verdade, que divergem.
- **axios com tipos escritos à mão:** é o problema atual.

## Consequências

- Mudou um campo? O TypeScript aponta o erro na API, no web e no mobile no mesmo PR.
- A saída da API fica restrita ao que o contrato lista.
- Todo PR que muda a API precisa rodar `pnpm gen:client` e commitar o resultado.
