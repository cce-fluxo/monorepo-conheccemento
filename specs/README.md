# specs/

Especificações das features, no formato do [GitHub Spec Kit](https://github.com/github/spec-kit).
Cada feature tem uma pasta numerada, criada pela skill `speckit-specify`:

```text
specs/
└── 001-cadastro-de-pedidos/
    ├── spec.md          # o quê e por quê: histórias, critérios de aceite, segurança e LGPD
    ├── plan.md          # como: stack, estrutura e Constitution Check
    ├── research.md      # decisões técnicas e alternativas
    ├── data-model.md    # entidades, campos, dados pessoais e sensíveis
    ├── contracts/       # rotas e schemas (viram código em packages/contracts)
    ├── quickstart.md    # como testar a feature de ponta a ponta
    ├── tasks.md         # tarefas pequenas, uma por PR (ou grupo pequeno)
    └── checklists/      # checklists de qualidade da spec
```

O número é sequencial (`001`, `002`...). O nome é curto, em português, com hífen. Crie a branch
com o mesmo nome da pasta (`git switch -c 001-cadastro-de-pedidos`); o Spec Kit deste repositório
não cria branch nem faz commit sozinho.

## Quando é obrigatório escrever spec

| Situação                                                                | O que precisa |
| ----------------------------------------------------------------------- | ------------- |
| Feature nova                                                            | Spec completa |
| Qualquer mudança em autenticação, sessão, papéis ou permissões          | Spec completa |
| Qualquer mudança que cria, lê, altera, exporta ou apaga dado pessoal    | Spec completa |
| Qualquer mudança em pagamentos                                          | Spec completa |
| Correção pequena, ajuste de texto ou estilo, atualização de dependência | Issue + PR    |

Na dúvida, pergunte ao líder técnico antes de começar.

## Fluxo

1. Abra a issue com o pedido do cliente.
2. `speckit-specify <descrição>`: escreve o `spec.md` (o quê e por quê, sem tecnologia). Preencha
   as seções "Segurança e acesso" e "Dados pessoais (LGPD)".
3. `speckit-clarify`: levanta as dúvidas; as respostas ficam registradas na spec.
4. **PR só com a spec**, revisado pelo líder técnico (e pelo cliente, quando couber).
5. `speckit-plan`: gera `plan.md`, `data-model.md` e `contracts/`, e confere a constituição
   (`.specify/memory/constitution.md`). Violação só segue com justificativa e aprovação.
6. `speckit-tasks`: quebra o plano em tarefas pequenas. Opcional: `speckit-analyze` confere se
   spec, plano e tarefas batem.
7. Implementação em PRs pequenos, cada um citando a spec e as tarefas que entrega.

Como chamar as skills no Claude Code: `/speckit-specify`, `/speckit-plan` e assim por diante.

## Regras

- Escreva em português. Não remova seções obrigatórias do template.
- Dado pessoal novo só entra com finalidade e base legal na tabela "Dados pessoais (LGPD)" e com
  `docs/lgpd/ropa.md` atualizado no mesmo PR.
- A spec não fala de tecnologia; isso fica no `plan.md`.
- Spec aprovada que muda depois: atualize o `spec.md` no PR que muda o comportamento.
- Se o CCE adotar o ProductFactory, ele orquestra as mesmas etapas sem mudar esta estrutura.
