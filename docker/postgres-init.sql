-- Roda só na primeira vez que o volume do Postgres é criado.
-- app_shadow: usado pelo Prisma para comparar schema e migrações (pnpm db:check).
-- app_test: banco dos testes e2e da API.
CREATE DATABASE app_shadow;
CREATE DATABASE app_test;
