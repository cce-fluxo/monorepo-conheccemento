# LGPD no cce-base

O modelo não substitui o programa de LGPD do CCE, mas entrega pronta a parte que é código.
Encarregado (DPO): **a definir**.

## O que já vem pronto e quem completa

| Item                          | O que vem pronto                                                                                            | Quem completa                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Aviso de privacidade e termos | Página modelo no web e no mobile; aceite gravado com versão, data e canal; novo aceite quando a versão muda | Jurídico ou Encarregado revisa o texto                          |
| Exportação pelo titular       | `GET /me/export` devolve os dados do usuário em JSON                                                        | Time do projeto inclui os modelos novos                         |
| Exclusão pelo titular         | `DELETE /me` com carência, anonimização por modelo e remoção dos arquivos                                   | Time define o que fica por obrigação legal (ex.: notas fiscais) |
| Retenção                      | Job agendado que apaga ou anonimiza dados vencidos, com regra por tabela                                    | Gerência define os prazos                                       |
| Dados sensíveis               | Criptografia de campo (saúde, dados bancários) e arquivos sempre privados                                   | Time marca os campos                                            |
| Logs e monitoramento          | Máscara de campos no pino e no Sentry; Sentry sem IP e replay sem texto                                     | —                                                               |
| Trilha de auditoria           | Registro de acesso a dados pessoais, exportações e ações de admin                                           | —                                                               |
| Inventário de dados (RoPA)    | Modelo em [`ropa.md`](ropa.md)                                                                              | Time preenche; Encarregado valida                               |
| Menores de idade              | Fluxo de consentimento do responsável, ativável por projeto                                                 | Time ativa quando houver menores                                |

## Regra de ouro

**Dado pessoal novo só entra com finalidade e base legal registradas na spec** (constituição,
princípio VII). No mesmo PR:

1. a tabela "Dados pessoais (LGPD)" da spec está preenchida;
2. [`ropa.md`](ropa.md) ganhou a linha do dado;
3. o modelo entra na exportação, na exclusão e na regra de retenção;
4. dado sensível ou bancário está marcado para criptografia.

A skill `revisar-lgpd` confere esses pontos.

## Consulta rápida

- **Dado pessoal:** informação ligada a pessoa identificada ou identificável (nome, e-mail, CPF,
  telefone, endereço, foto, IP, localização).
- **Dado sensível** (art. 5º, II): origem racial ou étnica, religião, opinião política, filiação
  a sindicato ou organização, saúde, vida sexual, dado genético ou biométrico.
- **Bases legais para dado comum** (art. 7º): consentimento (I), obrigação legal ou regulatória
  (II), execução de contrato a pedido do titular (V), exercício regular de direitos (VI), proteção
  da vida (VII), tutela da saúde (VIII), legítimo interesse (IX), proteção do crédito (X), entre
  outras.
- **Dado sensível** só com as bases do art. 11 (ex.: consentimento específico e destacado,
  obrigação legal, prevenção à fraude).
- **Crianças e adolescentes** (art. 14): dado de criança exige consentimento específico de um dos
  pais ou responsável.
- **Direitos do titular** (art. 18): acesso, correção, portabilidade, eliminação, informação
  sobre compartilhamento, entre outros. Exportação e exclusão atendem parte deles.
- **Registro das operações** (art. 37): controlador e operador mantêm o registro; é o RoPA.

Na dúvida sobre base legal, registre a dúvida na spec com `[NEEDS CLARIFICATION]` e peça
validação do Encarregado.

## Operadores

Operador é quem trata dados em nome do projeto: hospedagem, banco gerenciado, e-mail, Sentry,
fornecedor de IA. Todo operador entra na tabela de operadores do [`ropa.md`](ropa.md). Fornecedor
de IA dentro do produto segue também `docs/politica-ia.md`.
