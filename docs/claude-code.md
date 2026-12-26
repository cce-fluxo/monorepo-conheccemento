# Claude Code no cce-base

O Claude Code é a ferramenta de IA do CCE ([ADR 0005](adr/0005-claude-code.md)). A configuração
do projeto está no git; a de cada pessoa, não. Regras de uso: [`politica-ia.md`](politica-ia.md).

## Onde fica cada coisa

| Arquivo                          | Para quê                                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                      | Regras do repositório, carregadas em toda sessão                                                          |
| `apps/*/CLAUDE.md`               | Regras de cada app, carregadas quando o Claude trabalha naquela pasta                                     |
| `.claude/skills/<nome>/SKILL.md` | Tarefas repetíveis (`/novo-modulo`, `/nova-tela`, `/revisar-seguranca`, `/speckit-*`)                     |
| `.claude/agents/<nome>.md`       | Subagentes com ferramentas limitadas (`revisor-seguranca`: revisa o diff, sem Edit nem Write)             |
| `.claude/settings.json`          | Arquivos que o Claude não pode ler (`permissions.deny`) e variáveis de ambiente dos comandos dele (`env`) |
| `.mcp.json`                      | Servidores MCP do projeto                                                                                 |
| `.claude/settings.local.json`    | Sua configuração pessoal (fora do git)                                                                    |
| `CLAUDE.local.md`                | Suas anotações pessoais para o Claude (fora do git)                                                       |
| `.graphifyignore`                | O que fica fora do mapa do código (graphify)                                                              |

## Como adicionar uma skill

1. Crie `.claude/skills/<nome>/SKILL.md` (minúsculas, números e hífen no nome).
2. Comece com o frontmatter:

   ```markdown
   ---
   name: <nome igual ao da pasta>
   description: O que a skill faz e quando usar (e quando não usar), em uma ou duas frases.
   ---
   ```

3. Escreva os passos em português, curtos, com comandos concretos. Arquivos de apoio ficam na
   mesma pasta (veja `revisar-seguranca/roteiro.md`).
4. Teste no Claude Code com `/<nome>` e abra PR.

## Como adicionar um servidor MCP

Inclua o servidor em `.mcp.json`. Regras: **nenhum servidor aponta para produção ou homologação**
(banco, bucket, painel, API); **nada de segredo** no arquivo; fixe a versão do pacote (ex.:
`@playwright/mcp@0.0.86`), e o Renovate atualiza. Chave pessoal (por exemplo, do Context7) vai na
sua configuração de usuário, nunca no repositório. Na primeira vez, o Claude Code pede para você
aprovar os servidores do projeto.

## Como bloquear um arquivo

Inclua uma regra `Read(<padrão>)` em `permissions.deny` do `.claude/settings.json`. O bloqueio
vale para as ferramentas de arquivo e para comandos como `cat`, mas não para um script que abre o
arquivo por conta própria. A proteção que não depende da ferramenta: o `.env` local só tem valores
de desenvolvimento, e segredos de produção ficam só no cofre da hospedagem.

## Spec Kit

As skills `speckit-*` vêm do GitHub Spec Kit 1.4.5, geradas com a integração `claude`. Os scripts
e templates ficam em `.specify/`. Para atualizar (no Windows, rode estes comandos no Git Bash):

```bash
specify self upgrade
cd "$(mktemp -d)" && specify init tmp --integration claude --script sh --ignore-agent-tools
# copie para o repositório:
#   tmp/.claude/skills/speckit-*        -> .claude/skills/
#   tmp/.specify/scripts/ e templates/  -> .specify/ (não apague templates/overrides/)
#   tmp/.specify/*.json, integrations/, workflows/ -> .specify/
```

Não sobrescreva `.specify/memory/constitution.md` nem `.specify/templates/overrides/`: são do CCE.

## Mapa do código (graphify, opcional)

O graphify lê o código com tree-sitter, sem LLM e sem rede, e grava um grafo que o Claude consulta
em vez de sair abrindo arquivos ([ADR 0009](adr/0009-graphify-mapa-do-codigo.md)). Instalar é
opcional: quem não instala não percebe nenhuma diferença.

**Versão em uso: `graphifyy==0.9.130`.**

### Instalar

1. Instale o [uv](https://docs.astral.sh/uv/), que baixa o Python sozinho:
   - macOS: `brew install uv`
   - Windows: `winget install astral-sh.uv`
   - Linux: `curl -LsSf https://astral.sh/uv/install.sh | sh`
2. Instale o graphify na versão fixada: `uv tool install "graphifyy==0.9.130"`.
3. Opcional: instale o ripgrep (`brew install ripgrep` ou `winget install BurntSushi.ripgrep.MSVC`),
   que o `graphify callers` usa para conferir o resultado.
4. Deixe `GRAPHIFY_BACKEND=none` no perfil do terminal (`~/.zshrc`, `~/.bashrc` ou, no
   PowerShell, `[Environment]::SetEnvironmentVariable("GRAPHIFY_BACKEND", "none", "User")`).
   Sem ela, o graphify escolhe um LLM pela chave de API que achar no ambiente (até um
   `AWS_REGION` ativa o Bedrock) e usa o `claude -p` para dar nome aos grupos do grafo. Nos
   comandos que o Claude roda, a variável já vem do `env` do `.claude/settings.json`; o perfil
   cobre os comandos que você digita no terminal. O mesmo `env` zera `GEMINI_API_KEY` e
   `GOOGLE_API_KEY` nos comandos do Claude, para a skill `/graphify` nunca mandar as docs para o
   Gemini, mesmo que você tenha uma dessas chaves no ambiente. Por isso, nenhum app do repositório
   deve usar esses nomes (use, por exemplo, `GOOGLE_MAPS_API_KEY`): o `.env` não sobrescreve
   variável que já existe, e nos comandos do Claude ela chegaria vazia.
5. Gere o grafo na raiz do repositório: `graphify extract . --code-only`. Ele fica em
   `graphify-out/`, fora do git.

### Como o grafo se mantém atualizado

- **Commit, troca de branch, `git pull` e rebase:** o lefthook roda
  `node scripts/graphify-update.mjs`, que chama `graphify update .`. Para pular uma vez:
  `GRAPHIFY_SKIP_HOOK=1 git ...`.
- **Mudança ainda sem commit:** o Claude roda `graphify update .` depois de alterar código
  (regra do `CLAUDE.md`). Você também pode rodar à mão.
- **Refatoração que apaga muito código:** o `update` se recusa a gravar um grafo menor. Rode
  `graphify update . --force`.

### Hooks do Claude Code (pessoais)

Os hooks lembram o Claude de consultar o grafo antes de ler ou buscar, e avisam quando o arquivo
mudou depois do último build. Eles chamam o comando `graphify`, então ficam no seu
`.claude/settings.local.json` (fora do git), nunca no `.claude/settings.json` do projeto:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|Grep",
        "hooks": [{ "type": "command", "command": "graphify hook-guard search", "timeout": 10 }]
      },
      {
        "matcher": "Read|Glob",
        "hooks": [{ "type": "command", "command": "graphify hook-guard read", "timeout": 10 }]
      }
    ],
    "SessionStart": [
      {
        "matcher": "compact",
        "hooks": [{ "type": "command", "command": "graphify hook-guard compact", "timeout": 10 }]
      }
    ]
  }
}
```

Se o arquivo já existir, junte o bloco `hooks` ao que estiver lá.

### O que não fazer

- Não use o Graphify Cloud, o MCP hospedado (`api.graphify.com`) nem `graphify extract` com
  `--backend` ou sem `--code-only`: mandam código e docs para fora.
- Não rode `graphify hook install` (altera o `.gitattributes`) nem `graphify claude install` (põe
  hooks no `.claude/settings.json` do projeto e muda o `CLAUDE.md`). O lefthook e os hooks pessoais
  acima já fazem esse papel.
- Não commite o `graphify-out/`.
- Não escreva dado pessoal nas perguntas: o graphify grava cada consulta em
  `~/.cache/graphify-queries.log`. Para desligar: `GRAPHIFY_QUERY_LOG_DISABLE=1`.

### Atualizar a versão

1. `uv tool install "graphifyy==<nova versão>"`.
2. Na raiz, rode `graphify install --project`. Mantenha só `.claude/skills/graphify/`: desfaça as
   mudanças no `CLAUDE.md` e no `.claude/settings.json` e apague `.claude/CLAUDE.md` e
   `.claude/settings.json.graphify-bak`.
3. Atualize a versão nesta página e abra PR.

Para remover: `uv tool uninstall graphifyy`, apague o `graphify-out/` e tire os hooks do seu
`.claude/settings.local.json`.

## Revisão de PR pelo Claude no CI (opcional, a decidir)

O repositório não traz esse workflow porque ele precisa de uma chave da API da Anthropic e tem
custo por PR. Se o CCE decidir usar, crie `.github/workflows/revisao-claude.yml` com:

- disparo em `pull_request` (nunca `pull_request_target`);
- `permissions:` mínimas: `contents: read` e `pull-requests: write`;
- a chave em `secrets`, sem nenhum outro segredo disponível para o job;
- o prompt "Revise o diff contra a main seguindo `.claude/skills/revisar-seguranca/roteiro.md`".

O resultado é um comentário consultivo: a aprovação continua sendo de uma pessoa.
