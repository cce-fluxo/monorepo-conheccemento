# PRD: Plataforma de Gestão do Conhecimento e Capacitação

22 de dez. de 2026 · ImpulCCE

## Resumo

A plataforma reúne em um só lugar os cursos e as documentações internas da Fluxo, organizados pelas cinco Coordenações: PRO, MNP, ACE, CCE e QAB. Ela também abre cursos gratuitos escolhidos para o público externo, sempre com login e sem acesso ao conteúdo interno.

O MVP (Fase 1) entrega o onboarding da leva, acesso e permissões, documentações, cursos, busca e campanhas externas. A trilha de cursos de onboarding, o engajamento e a curadoria vêm na Fase 2, e os recursos avançados de IA na Fase 3.

Três decisões precisam sair antes do desenvolvimento. São elas: como conectar o login do outro sistema, onde os vídeos ficam hospedados e quem vai desenvolver. Todas estão em **Decisões em aberto**, no fim do documento, com uma recomendação para cada uma.

## Problema e objetivos

As cinco Coordenações trabalham em áreas muito diferentes, e o conhecimento de cada uma precisa ser encontrado, mantido e ensinado sem depender de perguntar à pessoa certa. Esta é a hipótese do projeto. Vale confirmá-la em conversas curtas com membros e líderes de cada Coordenação antes de fechar o MVP.

As metas abaixo são propostas, porque ainda não há medição de partida. Elas devem ser revistas após o primeiro mês de uso.

| Objetivo                                         | Como medir                                      | Meta proposta                 |
| ------------------------------------------------ | ----------------------------------------------- | ----------------------------- |
| Encontrar respostas sem depender de outra pessoa | Buscas que terminam com um conteúdo aberto      | 70% das buscas em 3 meses     |
| Registrar o conhecimento das cinco áreas         | Documentações publicadas por Coordenação        | 15 por Coordenação em 3 meses |
| Criar hábito de uso                              | Membros ativos por mês sobre o total de membros | 60% em 3 meses                |
| Capacitar os membros                             | Matrículas em cursos que chegam à conclusão     | 50% das matrículas            |
| Fortalecer a marca com cursos abertos            | Externos que concluem o curso da campanha       | 25% dos que iniciam           |
| Manter o conteúdo confiável                      | Documentações dentro do prazo de validade       | 85% da base (Fase 2)          |

## Usuários, papéis e permissões

São sete papéis, e todos exigem login.

| Papel                       | O que precisa fazer na plataforma                                                                     |
| --------------------------- | ----------------------------------------------------------------------------------------------------- |
| Externo                     | Fazer o curso liberado pela campanha e emitir o certificado                                           |
| Membro                      | Encontrar respostas, estudar e registrar o que aprendeu                                               |
| Instrutor                   | Montar cursos e enviá-los para aprovação                                                              |
| Líder ou Curador            | Aprovar, organizar e manter o conteúdo da sua Coordenação, e abrir campanhas com os cursos dela       |
| Admin                       | Cuidar de usuários, papéis, campanhas, integrações e levas; é o perfil de desenvolvedor da plataforma |
| Admin de onboarding geral   | Cuidar do onboarding de uma leva: cronograma, tarefas, pontos e pódio                                 |
| Admin de onboarding técnico | Cuidar do onboarding técnico da sua Coordenação em uma leva; estrutura e permissões a definir (D18)   |

### Matriz de permissões

| Ação                                                 | Externo              | Membro            | Instrutor         | Líder ou Curador | Admin |
| ---------------------------------------------------- | -------------------- | ----------------- | ----------------- | ---------------- | ----- |
| Acessar o curso liberado por campanha                | Sim                  | Sim               | Sim               | Sim              | Sim   |
| Acessar formações, cursos e documentações internas   | Não                  | Sim               | Sim               | Sim              | Sim   |
| Criar documentações e editar as próprias             | Não                  | Sim               | Sim               | Sim              | Sim   |
| Sugerir edição na documentação de outra pessoa       | Não                  | Sim               | Sim               | Sim              | Sim   |
| Aprovar documentações novas                          | Não                  | Não               | Não               | Na sua área      | Sim   |
| Aprovar sugestões de edição                          | Não                  | Nas próprias docs | Nas próprias docs | Na sua área      | Sim   |
| Criar cursos, aulas e quizzes                        | Não                  | Não               | Como rascunho     | Na sua área      | Sim   |
| Publicar cursos e formações                          | Não                  | Não               | Não               | Na sua área      | Sim   |
| Enviar desafios práticos                             | Nos cursos liberados | Sim               | Sim               | Sim              | Sim   |
| Avaliar desafios práticos                            | Não                  | Não               | Nos seus cursos   | Na sua área      | Sim   |
| Gerenciar Coordenações e papéis                      | Não                  | Não               | Não               | Não              | Sim   |
| Liberar cursos, criar e gerenciar campanhas externas | Não                  | Não               | Não               | Na sua área      | Sim   |

### Permissões do onboarding da leva

O Trainee é o Membro vinculado a uma leva. Para o Trainee e para o Admin de onboarding geral, as permissões abaixo valem só dentro da leva da pessoa. O Admin tem escopo global, em todas as levas. Quem não está na tabela, ou não pertence à leva, não tem acesso: o padrão é negar.

| Ação                                                                                      | Externo | Membro, Instrutor e Líder ou Curador fora da leva | Trainee          | Admin de onboarding geral | Admin de onboarding técnico | Admin |
| ----------------------------------------------------------------------------------------- | ------- | ------------------------------------------------- | ---------------- | ------------------------- | --------------------------- | ----- |
| Ver o cronograma da leva                                                                  | Não     | Não                                               | Sim, da sua leva | Sim, da sua leva          | A definir (D18)             | Sim   |
| Ver o ranking da leva                                                                     | Não     | Não                                               | Sim, da sua leva | Sim, da sua leva          | Não                         | Sim   |
| Marcar e desmarcar tarefas de gamificação                                                 | Não     | Não                                               | Sim, as próprias | Não                       | Não                         | Não   |
| Criar e editar cronograma, entregas, tarefas de gamificação, pontos e desconto por faltas | Não     | Não                                               | Não              | Sim, da sua leva          | A definir (D18)             | Sim   |
| Enviar as próprias entregas                                                               | Não     | Não                                               | Sim, as próprias | Não                       | Não                         | Não   |
| Ver os envios das entregas                                                                | Não     | Não                                               | Sim, os próprios | Sim, da sua leva          | Não                         | Sim   |
| Fazer a chamada e justificar faltas                                                       | Não     | Não                                               | Não              | Sim, da sua leva          | Não                         | Sim   |
| Ver a presença e as faltas                                                                | Não     | Não                                               | Não              | Sim, da sua leva          | Não                         | Sim   |
| Fechar o pódio                                                                            | Não     | Não                                               | Não              | Sim, da sua leva          | Não                         | Sim   |
| Criar levas e atribuir responsáveis                                                       | Não     | Não                                               | Não              | Não                       | Não                         | Sim   |

"A definir (D18)" quer dizer que o perfil existe, mas o que ele vê e edita depende da estrutura do onboarding técnico. A gamificação é só do onboarding geral. Até a D18 ser decidida, o Admin de onboarding técnico não tem nenhuma permissão.

### Visibilidade do conteúdo

- **Interno geral:** todos os membros com login.
- **Restrito à Coordenação:** só quem tem vínculo com aquela Coordenação.
- **Externo:** só o curso da campanha e os materiais marcados como públicos. A Coordenação do membro interno vem do outro sistema da empresa, junto com o login, e é ela que abre o conteúdo restrito. O membro não escolhe nem altera esse **vínculo** na plataforma; ele só escolhe quais outras Coordenações quer **acompanhar** na Home. Quem chega sem Coordenação informada vê apenas o conteúdo Interno geral.

O externo escolhe no cadastro a Coordenação do seu interesse. Essa escolha é só informativa e não abre nada além dos cursos liberados para ele.

## Escopo

O MVP segue a Fase 1 do mapeamento e inclui, em versão simples, itens que estavam sem fase mas dos quais ela depende (D6).

| Área               | Entra no MVP                                                                                                           | Fica para depois                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Acesso             | Login interno e externo, papéis, vínculo com a Coordenação                                                             |                                                                                           |
| Onboarding da leva | Leva, cronograma, entregas de capacitação, presença, gamificação (tarefas, ranking e pódio), todos do onboarding geral | Onboarding técnico por Coordenação (D18)                                                  |
| Documentações      | Editor, leitor, templates, histórico de versões, aprovação de toda doc nova                                            | Sugestão de edição, validade, mural de pedidos (Fase 2); PDF e modo apresentação (Fase 3) |
| Cursos             | Formações, cursos, player, quiz e certificado simples                                                                  | Desafios, trilha de cursos de onboarding e pílulas (Fase 2)                               |
| Descoberta         | Home, hub da Coordenação, busca em formações, cursos, aulas e docs                                                     | Glossário, especialistas, gamificação de contribuição (Fase 2); grafo e digest (Fase 3)   |
| Campanhas          | Link ou código, vagas, validade, portal externo                                                                        |                                                                                           |
| Administração      | Fila de aprovação, gestão de conteúdo e usuários, indicadores básicos                                                  | Fila de curadoria (Fase 2)                                                                |
| IA                 |                                                                                                                        | Túnel para a IA interna (Fase 2); chat, MCP e geração de conteúdo (Fase 3)                |

**Fora de escopo:** bots para Slack, Discord e Microsoft Teams.

No MVP, a Home não mostra o chat de IA nem o progresso da trilha de cursos de onboarding (Fase 2), e a busca não oferece filtros de pílulas ou glossário. Esses elementos aparecem junto com as funcionalidades.

## Requisitos do MVP

Cada requisito só está pronto quando o critério de aceitação passa em teste.

### Acesso

| ID    | Requisito                                                                                         | Critério de aceitação                                                                                              |
| ----- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| AC-01 | Login interno com a mesma conta que os membros já usam em outro sistema da empresa (método em D2) | O membro entra sem criar outra senha, e quem não tem conta ativa no sistema de origem não entra no portal interno  |
| AC-02 | Cadastro externo por link ou código de campanha, com escolha da Coordenação de interesse          | Sem código válido, o cadastro não é concluído; a Coordenação escolhida não libera nenhum conteúdo                  |
| AC-03 | Papéis na plataforma e vínculo com a Coordenação recebido do outro sistema                        | O vínculo é atualizado a cada login e o membro não consegue alterá-lo; a mudança de papel vale já na ação seguinte |
| AC-04 | Conteúdo restrito protegido em todos os pontos de acesso                                          | Sem vínculo, a doc restrita não aparece na busca, em listas ou em links relacionados, e a URL direta é negada      |
| AC-05 | Saída de membros                                                                                  | Quem é desativado no outro sistema perde o acesso aqui, e suas docs continuam publicadas com um novo responsável   |

**Como funciona o login interno (proposta, a validar com quem mantém o outro sistema):**

1. O membro clica em “Entrar com a conta Fluxo”.
2. O outro sistema confere o login. A senha fica só nele.
3. Ele devolve nome, e-mail, Coordenação e cargo.
4. A plataforma cria ou atualiza a conta. Os papéis de Instrutor e Admin são definidos na própria plataforma.

O método de conexão depende de como o outro sistema funciona hoje:

| Situação do outro sistema     | Como conectar                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| Entra com Google ou Microsoft | Os dois sistemas aceitam a mesma conta, e a Coordenação vem de uma consulta entre eles |
| Tem login e senha próprios    | Ele passa a autenticar a plataforma por OpenID Connect                                 |
| Não pode ser alterado         | Lista de membros sincronizada e código por e-mail, como solução provisória             |

### Onboarding da leva

Uma **leva** é a turma de novos membros (trainees) que entra junta na Fluxo. O onboarding da leva é a primeira entrega do MVP e é todo isolado por leva: cada trainee vê só o cronograma, o ranking e as tarefas da própria leva. O trainee é um Membro vinculado a uma leva, e não um papel novo. O Externo não acessa nada desta seção. Quem edita o conteúdo é o Admin de onboarding geral da leva.

O onboarding técnico, específico de cada Coordenação, tem perfil próprio (Admin de onboarding técnico), mas a sua estrutura e as suas permissões ainda serão definidas (D18). A gamificação existe só no onboarding geral.

**Leva**

| ID     | Requisito                    | Critério de aceitação                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------ | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LEV-01 | Criar e gerenciar levas      | Nome e período são obrigatórios, e o fim vem depois do início; o Admin (desenvolvedor) cria a leva como planejada, vincula os trainees, atribui o responsável e a inicia quando chega a hora; a busca ajuda a achar as pessoas na hora de vincular                                                                                                                                                                                                                   |
| LEV-02 | Isolamento por leva          | O trainee só vê cronograma, ranking e tarefas da própria leva; recurso de outra leva responde 404; os testes automáticos cobrem Externo, Membro fora da leva, Trainee de outra leva e Admin de onboarding geral de outra leva                                                                                                                                                                                                                                        |
| LEV-03 | Responsáveis pela leva       | Cada leva tem Admin de onboarding geral com escopo nela; a mudança de responsável vale já na ação seguinte                                                                                                                                                                                                                                                                                                                                                           |
| LEV-04 | Ciclo de vida da leva        | A leva vai do início do onboarding até a chegada da próxima; só há uma leva ativa por vez; quando a próxima é iniciada, a anterior é encerrada, guarda o número de pessoas e o pódio no histórico, e os seus trainees perdem o acesso a ela; a nova leva herda as tarefas de gamificação e os valores de pontos, e começa com cronograma, entregas, marcações e presença vazios; cada trainee pertence a uma leva só, e quem já está em outra não pode ser vinculado |
| LEV-05 | Direitos do titular          | O trainee exporta e corrige os próprios dados da leva, inclusive os envios das entregas e a presença (a chamada só é corrigida pelo Admin de onboarding geral, PRE-01); a exclusão preserva o que a empresa precisa guardar, como o registro do pódio e a auditoria                                                                                                                                                                                                  |
| LEV-06 | Retenção ao encerrar a leva  | Pontos, posição, presença, faltas e envios das entregas ficam só para os admins, e o nome é anonimizado 1 ano depois do encerramento da leva (prazo proposto, a confirmar com o Encarregado); o registro do pódio e a auditoria seguem pelo prazo definido pelo jurídico (D20)                                                                                                                                                                                       |
| LEV-07 | Resumo do onboarding na Home | Quem participa da leva vê na Home um cartão com as tarefas concluídas, os pontos e o próximo encontro, e a posição só depois de aceitar o aviso de privacidade do ranking (GAM-05); o Admin de onboarding geral vê o resumo da turma; quem não participa da leva não vê o cartão                                                                                                                                                                                     |

**Cronograma**

| ID     | Requisito                             | Critério de aceitação                                                                                                                                                                                                                                    |
| ------ | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CRO-01 | Calendário das capacitações           | Cada evento tem título, data e hora e um indicador de presencial ou remota; o calendário é mensal e mostra se o evento já aconteceu, é hoje ou ainda vai acontecer, com a lista dos próximos e dos que já passaram                                       |
| CRO-02 | Detalhes ao clicar no evento          | Abre uma janela com as informações gerais; se é remota, mostra o link do Google Meet e, quando houver, o da gravação; se é presencial, mostra o local                                                                                                    |
| CRO-03 | Gravação por link                     | A plataforma guarda só o link da gravação, sem hospedar o vídeo, e o link só aparece para a leva                                                                                                                                                         |
| CRO-04 | Edição pelo Admin de onboarding geral | Criar, editar e remover eventos, links e informações; o evento presencial exige o local, o remoto exige o link do Google Meet (só https) e o link da gravação é opcional (só https); remover pede confirmação; toda alteração registra quem fez e quando |
| CRO-05 | Encontro de hoje                      | No dia do encontro, o cronograma destaca o encontro numa seção "Hoje", e ao abrir o onboarding a janela dele abre sozinha, uma vez por acesso, com o aviso de que o encontro é hoje                                                                      |

**Gamificação (ranking)**

| ID     | Requisito                         | Critério de aceitação                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------ | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GAM-01 | Tarefas de recepção e alinhamento | Cada tarefa tem título, dificuldade (fácil, médio ou difícil), detalhes e link opcional (https ou uma página da plataforma); o Admin de onboarding geral cria, edita e remove; remover pede confirmação e tira os pontos da tarefa do ranking                                                                                                                                                                                                                                                               |
| GAM-02 | Pontos por dificuldade            | O Admin de onboarding geral define quanto vale cada nível, com número inteiro de 1 a 100 (ex.: fácil 10, médio 20, difícil 30); se o valor mudar, os pontos já ganhos são recalculados e a mudança fica registrada (D16)                                                                                                                                                                                                                                                                                    |
| GAM-03 | Marcar e desmarcar tarefas        | O trainee marca ou desmarca as próprias tarefas, sem validação prévia, e a pontuação e o ranking atualizam na hora; o servidor define de quem é a tarefa pela sessão, nunca pelo pedido; cada marcação e desmarcação registra data e hora no log de auditoria                                                                                                                                                                                                                                               |
| GAM-04 | Progresso do trainee              | Mostra as tarefas concluídas sobre o total, em percentual, e os pontos; o Admin de onboarding geral vê a média da turma; a conta é a mesma em todas as telas e já considera o desconto por faltas (PRE-03)                                                                                                                                                                                                                                                                                                  |
| GAM-05 | Ranking da leva                   | Mostra só a própria leva, para os trainees e para o Admin de onboarding geral; o empate fica empatado, com a mesma posição; mostra nome e pontuação, sem e-mail, e a pontuação já vem com o desconto por faltas, sem mostrar as faltas; explica como cada nível pontua; antes de entrar no ranking, o trainee vê um aviso de privacidade que explica a finalidade, e aceita uma vez (o Admin de onboarding geral não precisa aceitar)                                                                       |
| GAM-06 | Conferência final e pódio         | Ao final, o Admin de onboarding geral confere as marcações de cada trainee, uma por uma, e só fecha o pódio depois de conferir todos; só os 3 primeiros recebem prêmio; antes do fechamento, o pódio aparece como destaque provisório; em caso de empate no pódio, a conferência decide quem fica com cada vaga (D17); depois de fechado, o pódio não muda; registra quem fechou e quando; o log de auditoria mostra ao conferente quem editou os pontos e quem fechou o pódio, e não há segundo conferente |

**Entregas de capacitação**

Cada encontro do cronograma pode ter entregas para fixar o conteúdo. A entrega não vale pontos e não entra no ranking; quem vai bem nas entregas não ganha posição por isso. As tarefas de recepção e alinhamento, com pontos, são as da gamificação (GAM-01).

| ID     | Requisito                          | Critério de aceitação                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ENT-01 | Entrega ligada a um encontro       | Cada entrega tem título, descrição, encontro, prazo e link opcional do enunciado ou do case (só https); o prazo não pode ser anterior ao dia do encontro; o Admin de onboarding geral cria, edita e remove; um encontro com entregas ligadas não pode ser removido até as entregas mudarem de encontro; a entrega é individual ou em grupo, e o Admin de onboarding geral escolhe o tipo ao criar; o tipo só muda enquanto não há envios                                                                                                                     |
| ENT-02 | Envio pelo trainee                 | O trainee envia o link do arquivo (Drive, Notion ou similar, só https) e um comentário opcional; a plataforma guarda só o link, não o arquivo; um novo envio substitui o anterior; o servidor define quem enviou pela sessão, nunca pelo pedido; o envio só abre depois do encontro; só quem participa da leva envia                                                                                                                                                                                                                                         |
| ENT-03 | Situação da entrega                | O trainee vê cada entrega como "em breve" (o encontro ainda não aconteceu), "pendente", "atrasada" (o prazo passou sem envio) ou "entregue"; a tela separa o que pede ação, com as atrasadas e as pendentes primeiro, do que só se acompanha                                                                                                                                                                                                                                                                                                                 |
| ENT-04 | Acompanhamento pelo Admin          | Para cada encontro, o Admin de onboarding geral vê quantos enviaram, abre o envio de cada pessoa (link, data, hora e comentário) e vê quem falta; a entrega só aparece como "entregue" para ele quando a leva inteira enviou                                                                                                                                                                                                                                                                                                                                 |
| ENT-05 | Aviso das entregas que vencem hoje | Ao abrir a aba Entregas, o trainee que tem entrega vencendo hoje e ainda sem envio vê uma janela com a entrega, o prazo e o atalho para enviar; a janela abre uma vez por acesso                                                                                                                                                                                                                                                                                                                                                                             |
| ENT-06 | Remoção e auditoria                | Remover uma entrega pede confirmação e apaga os envios dela; criar, editar e remover entregas e cada envio registram quem fez e quando no log de auditoria                                                                                                                                                                                                                                                                                                                                                                                                   |
| ENT-07 | Entrega em grupo                   | Na entrega em grupo, um trainee envia pelo grupo e escolhe as pessoas da mesma leva que fizeram com ele, no mínimo mais uma e sem máximo; o envio conta como entregue para todas elas; quem já está em outro grupo da mesma entrega não pode ser escolhido; qualquer pessoa do grupo vê e pode substituir o envio e trocar os membros; o Admin de onboarding geral vê o grupo junto do envio, e a contagem de quem enviou é de pessoas, não de envios; o log registra quem enviou e quem estava no grupo; o servidor só aceita pessoas da leva de quem envia |

**Presença e faltas**

Cada encontro do cronograma tem uma lista de presença feita pelo Admin de onboarding geral. Só a falta não justificada conta para a punição. A regra é simples: ao chegar à 3ª falta não justificada, o trainee perde pontos uma única vez e é avisado (D21).

| ID     | Requisito                    | Critério de aceitação                                                                                                                                                                                                                                                                                                                                      |
| ------ | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PRE-01 | Chamada por encontro         | A partir do dia do encontro, o Admin de onboarding geral marca cada trainee da leva como presente, falta ou falta justificada, e pode corrigir depois; cada marcação e correção registra quem fez e quando no log de auditoria; o servidor só aceita a chamada de quem cuida da leva                                                                       |
| PRE-02 | Contador de faltas           | Cada trainee tem um contador das faltas não justificadas da leva; a falta justificada aparece na lista, mas não entra no contador; só o Admin de onboarding geral vê o contador e a situação de cada encontro, na seção Presença; o trainee não vê o contador nem a sua situação nos encontros, e só fica sabendo do desconto pelo aviso (PRE-05 e AVI-04) |
| PRE-03 | Desconto na 3ª falta         | Ao chegar à 3ª falta não justificada, a pontuação perde o valor do desconto, uma única vez; as faltas seguintes não descontam de novo; a pontuação trava em zero e não fica negativa; o Admin de onboarding geral edita o valor do desconto, e a mudança recalcula os pontos e fica registrada, como na D16                                                |
| PRE-04 | Desconto derivado das faltas | O desconto sempre vem da conta das faltas, nunca de um valor gravado: corrigir uma falta para presente ou justificada desfaz o desconto se o total cair abaixo de 3; ranking, progresso, pódio e conferência usam a mesma conta                                                                                                                            |
| PRE-05 | Aviso ao trainee             | Ao abrir a plataforma depois do desconto, em qualquer tela, o trainee vê uma janela de alerta, em vermelho, que diz quantos pontos foram descontados e lembra que presença é obrigação e que novas faltas podem levar a medidas mais sérias; a janela aparece até o trainee tocar em "Ciente", como o aviso do ranking (GAM-05), e não volta depois disso  |
| PRE-06 | Quem vê as faltas            | O trainee não vê as faltas, só o aviso do desconto; o ranking continua mostrando só nome e pontuação, sem faltas e sem o desconto; o isolamento por leva vale para a presença (LEV-02)                                                                                                                                                                     |

**Avisos do onboarding**

A plataforma avisa quem participa do onboarding pelo sino, sem e-mail nesta versão (D22). Os avisos valem só para quem participa da leva ou cuida dela (LEV-02).

| ID     | Requisito                           | Critério de aceitação                                                                                                                                                                                                                   |
| ------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AVI-01 | Sino de avisos                      | O sino mostra os avisos da pessoa e o número de não lidos; cada aviso leva à tela do assunto; ao abrir a lista, os avisos passam a lidos; o servidor define de quem são os avisos pela sessão, nunca pelo pedido                        |
| AVI-02 | Avisos do trainee                   | O trainee é avisado do próximo encontro (título, data e hora) e das entregas pendentes; não há aviso de gamificação (tarefas, pontos ou ranking)                                                                                        |
| AVI-03 | Avisos do Admin de onboarding geral | O Admin de onboarding geral é avisado quando trainees da sua leva enviam entregas, com o nome de quem enviou e a entrega                                                                                                                |
| AVI-04 | Aviso da 3ª falta e do desconto     | O trainee é avisado no sino só na 3ª falta não justificada, com a falta e o desconto de pontos na mesma mensagem; as faltas anteriores não geram aviso; o aviso complementa a janela do PRE-05 e não mostra os pontos de outras pessoas |

**Dados pessoais da leva (LGPD).** O onboarding da leva guarda nome, e-mail, leva, tarefas concluídas, envios das entregas (link e comentário), presença e faltas, pontos e posição no ranking. A finalidade é acompanhar a integração dos novos membros, controlar a frequência nos encontros e fazer a gamificação. A base legal proposta é a execução de contrato para o cronograma, as tarefas, as entregas e a presença, e o legítimo interesse para o ranking, os pontos (com o desconto por faltas) e o pódio, com aviso ao trainee; o consentimento não é usado como base. A justificativa da falta guarda só o estado "justificada", sem motivo nem anexo, para não registrar dado de saúde (proposta). O Encarregado valida as bases e os prazos de retenção (D20) antes do lançamento, e a spec traz a tabela "Dados pessoais (LGPD)" e o RoPA atualizado. Premissa: nenhum membro é menor de idade.

### Documentações

| ID     | Requisito                                          | Critério de aceitação                                                                                                                                               |
| ------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DOC-01 | Criar docs a partir de templates por Coordenação   | Título, Coordenação responsável, categoria e visibilidade são obrigatórios para publicar                                                                            |
| DOC-02 | Rascunho e publicação                              | O rascunho só é visível para o autor; toda doc nova só é publicada após aprovação do líder da Coordenação responsável ou do Admin, e a rejeição exige um comentário |
| DOC-03 | Embeds e blocos de código                          | Figma, Miro, Loom, PDF e planilhas abrem na página; se o embed falhar, aparece o link                                                                               |
| DOC-04 | Histórico de versões                               | O autor ou líder consegue ver e restaurar uma versão anterior                                                                                                       |
| DOC-05 | Leitor com sumário, autor, data e tempo de leitura | O sumário leva à seção certa no computador e no celular                                                                                                             |
| DOC-06 | Comentários, favoritos e “Isso foi útil?”          | Cada pessoa vota uma vez por doc e pode mudar o voto                                                                                                                |
| DOC-07 | Ligação entre docs e cursos                        | O vínculo criado em um lado aparece no outro, respeitando a visibilidade                                                                                            |
| DOC-08 | Conteúdo ligado a mais de uma Coordenação          | Docs e cursos têm uma Coordenação responsável, que aprova, e podem ter outras relacionadas, em cujos hubs também aparecem                                           |

### Cursos

| ID     | Requisito                             | Critério de aceitação                                                                                                                              |
| ------ | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| CUR-01 | Montar formação, curso, módulo e aula | O líder muda a ordem dos itens sem apagar o progresso de quem já começou                                                                           |
| CUR-02 | Fluxo de aprovação de cursos          | O curso do instrutor só é publicado após aprovação; a rejeição exige um comentário                                                                 |
| CUR-03 | Player com vídeo, texto e embeds      | A pessoa volta à aula em que parou, em qualquer dispositivo                                                                                        |
| CUR-04 | Progresso por curso e formação        | O percentual corresponde às aulas concluídas                                                                                                       |
| CUR-05 | Quiz simples                          | Múltipla escolha, com nota mínima e número de tentativas definidos pelo instrutor                                                                  |
| CUR-06 | Certificado                           | É emitido ao concluir todas as aulas e atingir a nota mínima, com código de verificação; se o curso tem desafio, só depois da aprovação da entrega |

### Home e busca

| ID     | Requisito                                         | Critério de aceitação                                                       |
| ------ | ------------------------------------------------- | --------------------------------------------------------------------------- |
| BUS-01 | Home pelas Coordenações vinculadas e acompanhadas | Mostra “Continuar assistindo”, docs recentes e o atalho “Nova documentação” |
| BUS-02 | Hub de cada Coordenação                           | Reúne líderes, formações, cursos avulsos e docs, com filtro de nível        |
| BUS-03 | Busca única por título, conteúdo e tags           | Os filtros de tipo, Coordenação e data podem ser combinados                 |
| BUS-04 | Registro de buscas sem resultado                  | O termo aparece no painel de administração com o número de ocorrências      |

### Campanhas externas

| ID     | Requisito                    | Critério de aceitação                                                                                                                                                               |
| ------ | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CAM-01 | Criar campanha para um curso | O líder, com cursos da sua Coordenação, ou o Admin, com qualquer curso, define link ou código, vagas, período e validade, sem outra aprovação                                       |
| CAM-02 | Portal externo isolado       | O externo só recebe dados dos cursos liberados, inclusive nas respostas da API                                                                                                      |
| CAM-03 | Versão externa do curso      | Não mostra docs internas, comentários de membros nem a página do glossário (D7); curso com desafio só entra em campanha a partir da Fase 2, quando o externo também envia a entrega |
| CAM-04 | Fim ou revogação do acesso   | O curso deixa de abrir, e os certificados já emitidos continuam disponíveis                                                                                                         |
| CAM-05 | Indicadores da campanha      | Mostra cadastros, inícios, conclusões e certificados por campanha; o líder vê as da sua Coordenação, e o Admin vê todas                                                             |

### Administração

| ID     | Requisito                                 | Critério de aceitação                                           |
| ------ | ----------------------------------------- | --------------------------------------------------------------- |
| ADM-01 | Fila única de aprovações                  | O líder vê só a sua Coordenação, e o Admin vê todas             |
| ADM-02 | Gestão de usuários, papéis e Coordenações | Toda alteração registra quem fez, o que mudou e quando          |
| ADM-03 | Indicadores básicos                       | Mostra membros ativos, docs publicadas e progresso por formação |

## Requisitos das Fases 2 e 3

Estes requisitos estão em nível de resultado. Os critérios detalhados devem ser escritos no início de cada fase, com o que o uso do MVP mostrar.

### Fase 2: conhecimento vivo

| Funcionalidade                              | Resultado esperado                                                                                                                                           |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sugestão de edição                          | Qualquer membro propõe mudanças com comparação lado a lado, e o autor ou o líder aprova ou rejeita; basta um dos dois                                        |
| Validade e curadoria                        | A doc entra em revisão ao vencer (ex.: 6 meses) ou ao ser marcada como desatualizada                                                                         |
| Mural de pedidos                            | Membros pedem e votam em docs; a doc entregue fica ligada ao pedido                                                                                          |
| Desafios práticos                           | O instrutor ou líder aprova a entrega antes do certificado, para membros e externos; cursos sem desafio seguem sem essa etapa                                |
| Trilha de cursos de onboarding              | Seleção específica de cursos que acompanha o novo membro por um período longo (detalhes abaixo)                                                              |
| Pílulas                                     | Conteúdos de até 2 minutos de leitura ou 90 segundos de vídeo                                                                                                |
| Glossário                                   | A explicação aparece toda vez que o termo é citado em docs e cursos, inclusive para o externo nos cursos liberados; a página do glossário é só para internos |
| Especialistas e gamificação de contribuição | Reconhecem principalmente quem escreve, revisa e mantém conteúdo                                                                                             |
| Túnel para a IA interna                     | Busca vetorial combinada com palavra-chave; cada resultado cita o documento onde está a resposta, com o trecho, a data de revisão e o link                   |

### Trilha de cursos de onboarding

A trilha de onboarding é o caminho principal de formação de quem entra na Fluxo. Ela é uma seleção específica de cursos, montada para o novo membro, e acompanha a pessoa muito além das primeiras semanas. A duração ainda será definida (D12).

| ID     | Requisito                             | Critério de aceitação                                                                |
| ------ | ------------------------------------- | ------------------------------------------------------------------------------------ |
| ONB-01 | Montar a trilha com cursos escolhidos | O líder ou Admin seleciona e ordena cursos já publicados, por cargo e Coordenação    |
| ONB-02 | Duração configurável                  | O prazo é definido em cada trilha, sem valor fixo no sistema                         |
| ONB-03 | Atribuição ao novo membro             | A trilha certa aparece na Home no primeiro acesso, de acordo com o cargo e o vínculo |
| ONB-04 | Destaque na Home                      | O novo membro vê o próximo curso, o progresso e o prazo até concluir a trilha        |
| ONB-05 | Acompanhamento pelo líder             | O líder vê o progresso de cada novo membro da sua Coordenação e quem está atrasado   |
| ONB-06 | Mudança na trilha em andamento        | Incluir ou retirar um curso não apaga o que a pessoa já concluiu                     |

### Fase 3: IA e recursos avançados

| Funcionalidade                    | Resultado esperado                                                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chat com a base                   | Responde com links para as fontes e avisa quando não encontra resposta                                                                                                                      |
| Servidor MCP                      | Assistentes e IDEs consultam a base com a conta e as permissões do membro                                                                                                                   |
| Vídeo ou áudio para doc           | O arquivo é transcrito e, a partir da transcrição, a IA escreve o documento final completo, no template escolhido; quem enviou o arquivo confere e manda para aprovação, como toda doc nova |
| Duplicidade, resumo e quiz        | Sugere docs parecidas e gera textos editáveis pelo autor                                                                                                                                    |
| Grafo, digest, PDF e apresentação | Ajudam a descobrir e compartilhar o conteúdo                                                                                                                                                |

### Regras para todas as integrações de IA

- A permissão é aplicada na busca, antes de o texto chegar ao modelo.
- O túnel sem usuário identificado consulta apenas conteúdo Interno geral.
- Contas externas não acessam o MCP nem o chat.
- Tokens têm validade, podem ser revogados e têm limite de uso.
- Cada consulta registra usuário, cliente, ferramenta, volume e horário. O Admin pode desligar tudo de uma vez.

## Requisitos não funcionais

Os números abaixo são propostas iniciais, a validar com quem for desenvolver.

| Tema                  | Requisito                                                                                                                                                                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Segurança             | As permissões são verificadas no servidor em toda requisição, e há testes automáticos de isolamento entre externo, membro e Coordenação                                                                                                                                               |
| Dados pessoais (LGPD) | O externo vê a finalidade do cadastro, aceita comunicações em separado e pode pedir a exclusão dos dados; o prazo de guarda é definido antes da primeira campanha; o membro interno também exporta e corrige os próprios dados, e a exclusão preserva o que a empresa precisa guardar |
| Desempenho            | A busca responde em até 2 segundos e as páginas principais abrem em até 3 segundos no 4G                                                                                                                                                                                              |
| Dispositivos          | Leitura, aulas e busca funcionam no celular; o editor pode ser otimizado só para computador                                                                                                                                                                                           |
| Acessibilidade        | WCAG 2.2 nível AA, com legendas nos vídeos                                                                                                                                                                                                                                            |
| Continuidade          | Cópia de segurança diária, com restauração testada antes do lançamento                                                                                                                                                                                                                |
| Auditoria             | Mudanças de permissão, publicação, exclusão e campanhas ficam registradas                                                                                                                                                                                                             |
| Portabilidade         | As docs podem ser exportadas em Markdown, para a empresa não depender da ferramenta                                                                                                                                                                                                   |

## Roadmap

O roadmap ainda não tem datas, porque elas dependem da equipe e da tecnologia (D11).

![Roadmap em três fases: MVP, conhecimento vivo e IA avançada. Para abrir a Fase 2: cinco Coordenações publicando e 60% dos membros ativos no mês. Para abrir a Fase 3: 85% das docs dentro da validade e o túnel respeitando as permissões.](roadmap.jpg)

Roadmap · 3 fases e 2 critérios de passagem

Cada fase só começa quando a anterior prova uso. Os critérios para passar de uma fase à outra são:

| Para abrir | Critérios                                                                             |
| ---------- | ------------------------------------------------------------------------------------- |
| Fase 2     | Cinco Coordenações publicando e 60% dos membros ativos no mês                         |
| Fase 3     | 85% das docs dentro da validade e o túnel para a IA interna respeitando as permissões |

### Ordem de entrega dentro do MVP

A Fase 1 é grande. Entregar em etapas permite colocar a plataforma em uso antes de tudo ficar pronto:

1. **Acesso e onboarding da leva:** login, papéis, vínculo e o onboarding da leva (cronograma, entregas de capacitação, presença e gamificação). Piloto com a próxima leva.
2. **Documentações:** editor, leitor e busca. Piloto com uma Coordenação.
3. **Cursos:** formações, player, quiz, aprovação e certificado. Abertura para as cinco Coordenações.
4. **Campanhas externas:** portal externo e primeira campanha, depois dos testes de isolamento.

O onboarding da leva depende do login (D2). Enquanto ele não sai, a saída provisória descrita em Acesso (lista de membros sincronizada e código por e-mail) pode atender a primeira leva.

Se o prazo apertar, podem sair do MVP sem quebrar o restante: favoritos, comentários, restauração de versões e verificação pública do certificado.

## Riscos e dependências

O maior risco é lançar a plataforma vazia: sem conteúdo útil no primeiro dia, as pessoas não voltam.

| Risco ou dependência                                                 | Como reduzir                                                                                                                         |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Plataforma vazia no lançamento                                       | Migrar poucas docs muito usadas de cada Coordenação antes do piloto (D5)                                                             |
| Vazamento de conteúdo interno para externos                          | Separar o portal externo no servidor e testar o isolamento antes de cada campanha                                                    |
| Fase 1 grande demais para a equipe                                   | Entregar nas três etapas do roadmap e usar a lista de cortes                                                                         |
| Líderes viram gargalo de aprovação                                   | Permitir mais de um curador por Coordenação e mostrar na fila há quanto tempo cada item espera                                       |
| Conteúdo sem dono quando membros saem                                | Transferir a responsabilidade no desligamento (AC-05)                                                                                |
| Vídeos acessíveis fora da plataforma                                 | Escolher hospedagem que restrinja quem abre o vídeo (D10)                                                                            |
| IA responde com conteúdo vencido ou restrito                         | Filtrar por permissão na busca e mostrar a data de revisão da fonte                                                                  |
| Login e Coordenação dos membros dependem de outro sistema da empresa | Confirmar como ele autentica e se envia a Coordenação correta e atualizada, e testar a integração antes de desenvolver o acesso (D2) |

## Decisões em aberto

A PRD foi escrita supondo as recomendações abaixo, que ainda precisam de validação, exceto as marcadas como decididas. D1 a D9 têm a mesma numeração do PDF do mapeamento; D10 a D20 foram acrescentadas aqui.

| #   | Decisão                                                                                                      | Recomendação                                                                                                                                                                                                                                                                                                            | Necessária para  |
| --- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| D1  | Quem vincula a pessoa à Coordenação?                                                                         | Decidido: para internos, a informação vem do outro sistema com o login; o externo escolhe a própria, só como interesse                                                                                                                                                                                                  | Fase 1           |
| D2  | Como reaproveitar o login do outro sistema da empresa?                                                       | Usar o fluxo proposto na seção Acesso. Falta saber qual é o sistema e como ele autentica, para escolher o método de conexão                                                                                                                                                                                             | Fase 1           |
| D3  | Doc nova publica direto ou passa por aprovação?                                                              | Decidido: toda doc nova passa por aprovação                                                                                                                                                                                                                                                                             | Fase 1           |
| D4  | Um conteúdo pode ser de mais de uma Coordenação?                                                             | Decidido: sim, com uma responsável e outras como relacionadas                                                                                                                                                                                                                                                           | Fase 1           |
| D5  | O que entra do acervo atual?                                                                                 | Decidido para o desenvolvimento: usar conteúdo fictício (mockups). Falta definir o que migra antes do piloto; sugestão: poucas docs muito usadas de cada Coordenação                                                                                                                                                    | Piloto da Fase 1 |
| D6  | Quiz, certificado e painel entram na Fase 1?                                                                 | Decidido: sim, em versão simples, porque campanhas e aprovações dependem deles                                                                                                                                                                                                                                          | Fase 1           |
| D7  | O que muda no curso para o externo?                                                                          | Decidido: ele não vê comentários internos. A partir da Fase 2, o desafio e a explicação dos termos dentro do curso valem também para ele                                                                                                                                                                                | Fase 1           |
| D8  | O autor aprova sugestões na própria doc?                                                                     | Decidido: o autor e o líder podem aprovar ou rejeitar, e basta um dos dois                                                                                                                                                                                                                                              | Fase 2           |
| D9  | O túnel já nasce com busca vetorial?                                                                         | Decidido: sim, junto com palavra-chave e citando o documento da resposta. O chat da Fase 3 reaproveita essa base                                                                                                                                                                                                        | Fase 2           |
| D10 | Onde os vídeos ficam hospedados?                                                                             | Serviço que permita limitar o acesso; link “não listado” pode ser repassado a qualquer pessoa                                                                                                                                                                                                                           | Fase 1           |
| D11 | Quem desenvolve, com qual tecnologia e prazo?                                                                | Comparar construir do zero com adaptar uma ferramenta pronta antes de estimar                                                                                                                                                                                                                                           | Fase 1           |
| D12 | Quanto dura a trilha de onboarding, e ela inclui leituras de docs além dos cursos?                           | Prazo definido por trilha; cursos obrigatórios e docs como apoio opcional                                                                                                                                                                                                                                               | Fase 2           |
| D13 | O documento que a IA escreve a partir da transcrição precisa de conferência antes de publicar?               | Segue a regra de D3: quem enviou o arquivo confere e manda para aprovação                                                                                                                                                                                                                                               | Fase 3           |
| D14 | As campanhas da Fase 1 podem usar cursos com desafio, que só chega na Fase 2?                                | Decidido: não. Curso com desafio só entra em campanha a partir da Fase 2                                                                                                                                                                                                                                                | Fase 1           |
| D15 | Qual o prazo da primeira entrega, o onboarding da leva?                                                      | Em aberto: a definir pelo responsável                                                                                                                                                                                                                                                                                   | Fase 1           |
| D16 | Se o Admin de onboarding geral mudar o valor de um nível de dificuldade, os pontos já ganhos mudam?          | Decidido: sim, são recalculados, e a mudança fica registrada                                                                                                                                                                                                                                                            | Fase 1           |
| D17 | Como fica o empate entre os 3 primeiros do pódio?                                                            | Decidido: o empate fica no ranking, e a conferência final decide quem recebe o prêmio                                                                                                                                                                                                                                   | Fase 1           |
| D18 | Como estruturar o onboarding técnico por Coordenação, e quais permissões tem o Admin de onboarding técnico?  | Em aberto: definir com calma antes da Fase 2. O perfil existe e não tem gamificação                                                                                                                                                                                                                                     | Fase 2           |
| D19 | Como será a central de entregas de capacitação (estrutura e forma de receber a entrega)?                     | Decidido no protótipo: cada entrega vem de um encontro, tem prazo e enunciado por link, e o trainee envia um link com comentário (ENT-01 a ENT-06); falta confirmar com o responsável                                                                                                                                   | Fase 1           |
| D20 | Quais são a base legal e os prazos de retenção dos dados do onboarding da leva, incluindo presença e faltas? | Em aberto: o Encarregado e o jurídico definem; proposta: legítimo interesse para o ranking, com aviso; ao encerrar a leva, pontos e posição só para os admins e nome anonimizado 1 ano depois do encerramento; pódio e auditoria pelo prazo do jurídico                                                                 | Fase 1           |
| D21 | Como funcionam a falta e o desconto de pontos?                                                               | Decidido: só a falta não justificada conta; o desconto vale uma vez, na 3ª falta, com valor que o Admin de onboarding geral edita; a pontuação trava em zero; o desconto é derivado, então corrigir a chamada o desfaz; o trainee vê um aviso uma vez, com "Ciente"; a base legal e a retenção da presença seguem a D20 | Fase 1           |
| D22 | Quais eventos geram aviso no onboarding, e há aviso por e-mail?                                              | Decidido: só o sino, sem e-mail; os avisos são só de capacitação e de entrega, não de gamificação; o trainee é avisado do encontro, das entregas pendentes e, só na 3ª falta, do desconto de pontos, e o Admin de onboarding geral, dos envios de entregas (AVI-02 a AVI-04)                                            | Fase 1           |
| D23 | Como funcionam as entregas em grupo?                                                                         | Decidido: o Admin marca a entrega como individual ou em grupo, e o trainee escolhe os membros ao enviar (ENT-07). Proposta, a confirmar com o responsável: mínimo de 2 pessoas, sem máximo, e qualquer membro pode substituir o envio                                                                                   | Fase 1           |
