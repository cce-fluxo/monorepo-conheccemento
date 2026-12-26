/**
 * Mensagens de commit no padrão Conventional Commits, conferidas no hook commit-msg (lefthook)
 * e no CI (job "commits", em todos os commits do PR).
 *
 *   <tipo>(<escopo opcional>): <descrição em minúsculas, no imperativo ou presente>
 *   feat(api): cria módulo de pedidos
 *   fix(web): corrige redirecionamento depois do login
 *
 * Tipos: feat, fix, refactor, perf, test, docs, style, build, ci, chore, revert.
 * Commit feito com IA leva o trailer da ferramenta no fim: "Co-Authored-By: <ferramenta> <e-mail>".
 *
 * @type {import('@commitlint/types').UserConfig}
 */
export default {
  extends: ['@commitlint/config-conventional'],
};
