# CLAUDE.md — apps/web

Vale junto com o `CLAUDE.md` da raiz. Next.js 16 (App Router), Tailwind 4, shadcn/ui
(`packages/ui`), TanStack Query e React Hook Form.

## Regras do web

- **Sessão:** login pelo cliente de `packages/auth`. A sessão fica em cookie httpOnly e Secure.
  Nunca guarde token em `localStorage`, `sessionStorage` ou estado global.
- **Proteção de rota no servidor:** middleware e checagem de sessão na página (Server Component
  ou route handler). Esconder botão no navegador não é proteção.
- **Dados da API:** só pelos hooks gerados em `packages/api-client`. Não escreva `fetch` ou axios
  na mão para a API, e nunca importe de `apps/api` nem do Prisma.
- **Formulários:** React Hook Form + `zodResolver` com os schemas de `packages/contracts`.
- **Componentes:** use `packages/ui` antes de criar um novo. Componente útil para o admin também
  vai para `packages/ui`.
- **Variáveis de ambiente:** validadas na subida (`@t3-oss/env-nextjs`) e listadas no
  `.env.example` do app. `NEXT_PUBLIC_*` vai para o navegador: nunca coloque segredo nelas.
  A URL da API vem do `.env`, nunca do código.
- **Cookie entre domínios:** API e site no mesmo domínio (ex.: `app.projeto.com.br` e
  `api.projeto.com.br`) ou proxy de `/api` no Next.
- **Segurança:** cabeçalhos (CSP básica, HSTS) no `next.config`. `ignoreBuildErrors` é proibido.
- **Sentry:** `sendDefaultPii: false` e Session Replay com máscara total. Não envie dado pessoal
  em `setUser`, tags ou breadcrumbs.
- **Testes de tela:** Playwright. O servidor MCP do Playwright (em `.mcp.json`) é só para o app
  rodando em localhost.
