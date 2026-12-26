# Registro das operações de tratamento (RoPA)

Inventário dos dados pessoais deste projeto (LGPD, art. 37). O time preenche; o Encarregado
(a definir) valida. Atualize no mesmo PR que cria ou muda um dado pessoal.

- **Projeto:** _nome do projeto_
- **Controlador:** _empresa cliente_
- **Encarregado (DPO):** a definir
- **Última revisão:** _AAAA-MM-DD_

## Dados tratados

Uma linha por dado ou grupo de dados com a mesma finalidade. As linhas de exemplo descrevem a
conta de usuário que o `cce-base` já traz; ajuste ao projeto e valide com o Encarregado.

| Dado                                   | Titular            | Finalidade                                              | Base legal                                            | Sensível? | Onde fica                         | Retenção                                                                    | Operadores                                      |
| -------------------------------------- | ------------------ | ------------------------------------------------------- | ----------------------------------------------------- | --------- | --------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------- |
| Conta: nome, e-mail, senha (só o hash) | Usuário cadastrado | Identificar o usuário e permitir o login                | Execução de contrato (art. 7º, V)                     | Não       | Postgres (tabelas do Better Auth) | Enquanto a conta existir; após `DELETE /me`, anonimizado depois da carência | Hospedagem da API e do banco (ex.: Vercel, AWS) |
| Sessões: IP e navegador (user agent)   | Usuário cadastrado | Segurança da conta e revogação de sessões               | Legítimo interesse (art. 7º, IX) — validar            | Não       | Postgres (sessões do Better Auth) | Até a sessão expirar ou ser revogada                                        | Hospedagem da API e do banco                    |
| Aceite de termos: versão, data e canal | Usuário cadastrado | Comprovar o aceite dos termos e do aviso de privacidade | Exercício regular de direitos (art. 7º, VI) — validar | Não       | Postgres (módulo `privacy`)       | A definir                                                                   | Hospedagem do banco                             |
| _dado_                                 | _titular_          | _finalidade_                                            | _base legal (artigo)_                                 | _sim/não_ | _tabela ou bucket_                | _prazo_                                                                     | _operadores_                                    |

## Operadores

| Operador             | O que faz                              | Dados que recebe                                                           | Região                  | Contrato / termos de tratamento |
| -------------------- | -------------------------------------- | -------------------------------------------------------------------------- | ----------------------- | ------------------------------- |
| Vercel (exemplo)     | Hospeda web e admin                    | IP e requisições dos visitantes                                            | _a confirmar_           | _link_                          |
| AWS (exemplo)        | Banco gerenciado (RDS) e arquivos (S3) | Todos os dados da base e arquivos enviados                                 | `sa-east-1` (São Paulo) | _link_                          |
| Sentry (exemplo)     | Monitoramento de erros                 | Erros sem dado pessoal (`sendDefaultPii: false`, sem IP, replay mascarado) | _a confirmar_           | _link_                          |
| _provedor de e-mail_ | Envio de e-mails transacionais         | Nome e e-mail do destinatário                                              | _a confirmar_           | _link_                          |

Hospedagem de cada projeto é decisão da segunda fase; troque os exemplos pelos operadores reais.

## Transferência internacional

Liste aqui operador que guarda ou processa dado fora do Brasil e o mecanismo usado (art. 33).
_Nenhuma registrada._
