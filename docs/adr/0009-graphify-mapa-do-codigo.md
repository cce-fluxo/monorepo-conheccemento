# 0009. graphify como mapa do código para o Claude Code

- **Status:** Proposta
- **Data:** 2026-12-16
- **Quem decidiu:** líderes técnicos (CODEOWNERS), na aprovação do PR

## Contexto

Para responder "quem chama X", "onde a posse é conferida" ou "o que quebra se eu mudar Y", o
Claude Code roda grep e lê arquivo por arquivo. Num monorepo com quatro apps e oito pacotes, isso
gasta contexto e tempo, e o resultado depende de acertar o termo da busca.

O [graphify](https://github.com/Graphify-Labs/graphify) (Graphify Labs, licença Apache-2.0,
pacote PyPI `graphifyy`) lê o código com tree-sitter, sem LLM e sem rede, e grava um grafo
(`graphify-out/graph.json`) com arquivos, símbolos, imports e chamadas. O grafo é consultado pela
linha de comando: `graphify query`, `def`, `callers`, `importers`. No cce-base (330 arquivos de
código), o grafo tem cerca de 2.100 nós e 4.000 arestas, sai em 4 segundos e se atualiza em menos
de 1 segundo depois de uma mudança.

Restrições:

- **Política de IA** ([`politica-ia.md`](../politica-ia.md)): código, dado pessoal e segredo não vão
  para ferramenta de IA não aprovada. O graphify manda conteúdo para fora em três casos: o Graphify
  Cloud e o MCP hospedado (`api.graphify.com`); o `graphify extract` sem `--code-only`, que escolhe
  o provedor de LLM pela chave de API que achar no ambiente (Gemini, Kimi, com servidores na China,
  Claude, OpenAI e outros); e a skill `/graphify`, que usa o Gemini na passada sobre as docs se
  `GEMINI_API_KEY` ou `GOOGLE_API_KEY` estiver definida.
- **Scripts do repositório em Node**, iguais em macOS, Linux e Windows. O graphify é Python,
  instalado com o uv, que também roda nos três sistemas.
- **Nem todo dev vai instalar.** A configuração compartilhada não pode quebrar o Claude Code nem o
  git de quem não instalou.

## Decisão

O graphify entra **como ferramenta opcional de cada dev, só em modo local.**

- **Versão fixada**, instalada com `uv tool install "graphifyy==<versão>"`. A versão em uso fica
  em [`docs/claude-code.md`](../claude-code.md); trocar de versão é um PR que muda aquele arquivo
  e a skill.
- **Só o código entra no grafo**: `graphify extract . --code-only`, com `GRAPHIFY_BACKEND=none`.
  A passada semântica sobre as docs só pela skill `/graphify`, quando a pessoa pedir, com o modelo
  da própria sessão do Claude Code e nunca com chave do Gemini: o `env` do `.claude/settings.json`
  zera `GEMINI_API_KEY` e `GOOGLE_API_KEY` nos comandos do Claude, e o graphify trata chave vazia
  como ausente.
- **Proibido**: Graphify Cloud, o MCP hospedado e os backends de LLM do `graphify extract`
  (`--backend`).
- **No git**: a skill em `.claude/skills/graphify/`, copiada sem alteração; o `.graphifyignore`;
  uma seção no `CLAUDE.md`, que só vale quando o grafo existe; e os hooks do lefthook com o
  `scripts/graphify-update.mjs`.
- **Fora do git**: o `graphify-out/` e os hooks do Claude Code que lembram o agente de consultar o
  grafo (`.claude/settings.local.json`). Esses hooks chamam o comando `graphify` e, no
  `.claude/settings.json` do projeto, dariam erro a cada leitura de arquivo de quem não instalou.
- **Atualização do grafo**: depois de commit, troca de branch, merge (`git pull`) e rebase, o
  lefthook roda `node scripts/graphify-update.mjs`, que chama `graphify update .` só se o graphify
  estiver instalado e o grafo existir. Para mudança ainda sem commit, o Claude roda
  `graphify update .` depois de alterar código (regra do `CLAUDE.md`), e o hook pessoal avisa
  quando o arquivo mudou depois do último build.
- **Não usamos** `graphify hook install`, que escreve um merge driver no `.gitattributes`, nem
  `graphify claude install`, que põe hooks no `.claude/settings.json` do projeto e uma seção em
  inglês no `CLAUDE.md`.

## Alternativas consideradas

- **Continuar só com grep e leitura de arquivos:** funciona, mas gasta contexto em toda sessão e
  não mostra ligações entre pacotes que a busca por texto não acha.
- **Graphify Cloud:** grafo sempre atualizado e entre repositórios, mas manda o código para um
  fornecedor sem contrato nem avaliação de LGPD.
- **Commitar o `graphify-out/`:** o time teria o mesmo grafo sem gerar nada, mas cada build
  reescreve o `graph.json` inteiro (1,6 MB), o que gera conflito em todo PR e esconde a mudança
  real na revisão.
- **Hooks do Claude Code no `.claude/settings.json` do projeto:** quem não instalou veria erro de
  comando a cada Read, Grep, Bash e Glob.
- **`graphify hook install` em vez do lefthook:** cada dev precisaria lembrar de rodar, os hooks
  ficariam fora do lefthook e o comando altera o `.gitattributes`.

## Consequências

- Quem instala: o Claude acha símbolos, chamadas e imports com uma consulta, já com arquivo e
  linha, e lê só o trecho que importa.
- Quem não instala: nada muda. A seção do `CLAUDE.md` só vale com o grafo, e o script do lefthook
  sai sem fazer nada.
- Mais uma ferramenta para manter: Python pelo uv, versão fixada e skill atualizada do mesmo jeito
  que as `speckit-*` (copiada sem alteração, fora do Prettier).
- Quando não acha o graphify, a skill tenta instalá-lo sozinha com
  `uv tool install --upgrade graphifyy`. A regra do `CLAUDE.md` proíbe isso, para manter a versão
  fixada.
- Limitações da versão 0.9.130: o `schema.prisma` não entra no grafo, então o modelo de dados
  fica de fora; os `.sql` precisam do extra `[sql]`; e o `graphify callers` só confere o
  resultado com o ripgrep se ele estiver instalado.
- A política de IA não muda: o modo local não usa LLM, e a passada semântica, quando usada, roda
  no próprio Claude Code.
- `GEMINI_API_KEY` e `GOOGLE_API_KEY` ficam reservadas: nos comandos do Claude elas chegam vazias,
  e o `.env` não sobrescreve variável que já existe. App que precisar de chave do Google usa outro
  nome, como `GOOGLE_MAPS_API_KEY`.
