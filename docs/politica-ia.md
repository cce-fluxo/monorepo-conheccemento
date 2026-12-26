# Política de uso de IA

Vale para todo projeto criado a partir do `cce-base` e para qualquer pessoa que trabalhe no
código (time, terceiros e estagiários).

## 1. Ferramentas aprovadas

| Ferramenta  | Plano     | Quem tem licença |
| ----------- | --------- | ---------------- |
| Claude Code | A definir | A definir        |

Outra ferramenta de IA no código de um projeto só com aprovação do líder técnico.

A configuração do Claude Code está no repositório: regras no `CLAUDE.md`, skills e bloqueios em
`.claude/`, servidores MCP no `.mcp.json` (veja [`claude-code.md`](claude-code.md)).

## 2. O que é proibido enviar a qualquer IA

- Dados pessoais de produção ou de homologação com dados reais (nome, e-mail, CPF, telefone,
  endereço, saúde, dados bancários, prints de tela com esses dados).
- Segredos: senhas, tokens, chaves de API, certificados, strings de conexão.
- Arquivos `.env` (exceto `.env.example`) e qualquer arquivo bloqueado em `.claude/settings.json`.
- Dumps ou exportações de banco.

Precisa de exemplo para a IA? Use dado falso (`@example.com`, CPF de teste gerado).

Nenhuma ferramenta de IA é conectada a banco, bucket, painel ou API de produção ou homologação.
Os servidores MCP do projeto (`.mcp.json`) só acessam documentação pública e o ambiente local.

## 3. Código gerado por IA

- Passa por PR e revisão humana, como qualquer outro código. A IA não faz merge.
- Quem abre o PR é responsável pelo código, inclusive o que a IA escreveu: precisa entender e
  saber explicar cada linha.
- O Claude abre PR só como rascunho. Tirar do rascunho ("pronto para revisão") é decisão da
  pessoa, depois de ler o diff.
- O PR declara o uso de IA na seção própria do template.
- Commits feitos com o Claude levam o trailer de coautoria, para medir adoção e efeito.
  Exemplo:

  ```text
  feat(api): cria módulo de pedidos

  Co-Authored-By: Claude <noreply@anthropic.com>
  ```

- Revisão pelo Claude (skill `revisar-seguranca`) ajuda, mas não substitui a aprovação de uma pessoa.

## 4. IA dentro do produto

Recurso de IA para o usuário final do sistema só entra com:

1. **plano pago** do fornecedor;
2. **contrato** assinado com o fornecedor;
3. **avaliação de LGPD** aprovada pelo Encarregado (a definir), com o fornecedor registrado como
   operador em `docs/lgpd/ropa.md`;
4. spec da feature (Spec Kit), como toda mudança que toca dado pessoal.

Na API, toda chamada a modelo de IA passa por um módulo `ai`, que:

- remove dados pessoais do conteúdo antes de enviar;
- registra o uso (quem, quando e para quê), sem gravar dado pessoal;
- é o único lugar do código que guarda a chave do fornecedor.

Web e mobile nunca chamam o fornecedor de IA direto.

## 5. Incidentes

Enviou dado pessoal ou segredo para uma IA por engano? Avise o líder técnico no mesmo dia. Segredo
exposto é trocado na hora. O tratamento de dado pessoal exposto segue com o Encarregado (a
definir).

## Pendências

- Plano do Claude Code e quem recebe licença: a definir.
- Dono do modelo e Encarregado (DPO): a definir.
- Revisão de PR pelo Claude no CI: a decidir ([`claude-code.md`](claude-code.md)).
