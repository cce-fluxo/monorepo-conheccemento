# CLAUDE.md — apps/admin

Vale junto com o `CLAUDE.md` da raiz e com as regras de `apps/web/CLAUDE.md` (mesma stack:
Next.js 16, Tailwind 4, `packages/ui`). Aqui ficam só as diferenças.

## Regras do admin

- **Quem entra:** só usuários com papel de admin, e 2FA (TOTP) é obrigatório. A checagem de papel
  acontece no servidor (middleware e página) e, de novo, na API com `@AdminOnly()`. O admin
  nunca é a única barreira.
- **A API decide:** toda ação passa pela API. Nada de lógica de permissão só no front.
- **Auditoria:** ações de admin (bloquear usuário, trocar papel, exportar, ver dado pessoal) são
  registradas pelo módulo `audit` da API. Ao criar tela nova de admin, confira se a rota da API
  registra a ação.
- **Dados pessoais na tela:** mostre só o necessário para a tarefa. Planilhas e PDFs saem do
  módulo `exports` da API, nunca montados no navegador.
- **Contas criadas pelo admin:** recebem convite por e-mail. Nunca defina senha inicial (e nunca
  use o CPF como senha).
- **Componentes:** os mesmos de `packages/ui` usados no web. Componente novo e reaproveitável vai
  para `packages/ui`.
