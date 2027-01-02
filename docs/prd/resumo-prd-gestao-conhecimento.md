# Resumo do PRD: Plataforma de Gestão do Conhecimento e Capacitação

Resumo de uma página do [PRD completo](prd-gestao-conhecimento.md)
(22 de dez. de 2026, ImpulCCE). Em caso de divergência, vale o PRD.

## O que é

Plataforma única com os cursos e as documentações internas da Fluxo, organizados pelas cinco
Coordenações (PRO, MNP, ACE, CCE e QAB). Também abre cursos gratuitos escolhidos para o público
externo, sempre com login e sem acesso ao conteúdo interno.

## Problema e metas

Cada Coordenação precisa encontrar, manter e ensinar o seu conhecimento sem depender de perguntar à
pessoa certa (hipótese a confirmar com membros e líderes). As metas são propostas, sem medição de
partida, e devem ser revistas após o primeiro mês.

| Objetivo                             | Meta proposta                                        |
| ------------------------------------ | ---------------------------------------------------- |
| Encontrar respostas sozinho          | 70% das buscas terminam em conteúdo aberto (3 meses) |
| Registrar o conhecimento             | 15 docs publicadas por Coordenação (3 meses)         |
| Criar hábito de uso                  | 60% dos membros ativos por mês (3 meses)             |
| Capacitar os membros                 | 50% das matrículas concluídas                        |
| Fortalecer a marca                   | 25% dos externos concluem o curso                    |
| Manter o conteúdo confiável (Fase 2) | 85% das docs dentro da validade                      |

## Papéis

Cinco papéis no sistema, todos com login: **Externo**, **Membro**, **Instrutor** (cria cursos como
rascunho), **Líder ou Curador** (aprova e mantém o conteúdo da sua Coordenação, abre campanhas) e
**Admin** (perfil de desenvolvedor). Dentro de uma leva, um Membro também pode ter uma só função:
**Trainee**, **Buddy** (de fora da leva, acompanha alguns trainees; o Admin também pode ser), **Admin de onboarding geral**
(cuida de uma leva: cronograma, tarefas, pontos e pódio) ou **Admin de onboarding técnico**
(estrutura e permissões a definir). O Admin pode ser Buddy ou Admin de onboarding geral, nunca Trainee. A função vale só dentro da leva, e no sistema a pessoa continua
sendo Membro.

Visibilidade do conteúdo: _Interno geral_ (qualquer membro), _Restrito à Coordenação_ (só quem tem
vínculo) e _Externo_ (só o curso da campanha e materiais públicos). O vínculo com a Coordenação vem
do outro sistema da empresa, junto com o login; o membro não o altera.

## Escopo por fase

| Fase                     | Entrega                                                                                                                                                                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1 (MVP)**              | Onboarding da leva (cronograma, entregas de capacitação, presença, gamificação com ranking e pódio), login interno e externo, papéis, documentações (editor, versões, aprovação de toda doc nova), cursos (player, quiz, certificado simples), Home e busca, campanhas externas, fila de aprovação e indicadores básicos |
| **2: conhecimento vivo** | Sugestão de edição, validade e curadoria, mural de pedidos, desafios práticos, trilha de cursos de onboarding, pílulas, glossário, especialistas e gamificação de contribuição, túnel para a IA interna (busca vetorial + palavra-chave)                                                                                 |
| **3: IA e avançados**    | Chat com a base, servidor MCP, vídeo/áudio para doc, duplicidade/resumo/quiz, grafo, digest, PDF e apresentação                                                                                                                                                                                                          |

Fora de escopo: bots para Slack, Discord e Microsoft Teams.

Ordem dentro do MVP: (1) acesso e onboarding da leva, com piloto na próxima leva; (2) docs, com
piloto em uma Coordenação; (3) cursos, abertos às cinco Coordenações; (4) campanhas externas, depois
dos testes de isolamento. Se o prazo apertar, saem
favoritos, comentários, restauração de versões e verificação pública do certificado.

## Regras que moldam o produto

- Onboarding da leva: tudo é isolado por leva, que vai do início do onboarding até a chegada da
  próxima (então o trainee perde o acesso). O ranking mostra nome e pontuação da própria leva, com
  aviso de privacidade. O trainee marca as tarefas sem validação prévia, e só no fim o Admin de
  onboarding geral confere e fecha o pódio (3 primeiros), com log de auditoria. A gamificação existe
  só no onboarding geral. Cada encontro pode ter entregas, individuais ou em grupo (o trainee envia um link, sem pontos) e uma
  lista de presença: na 3ª falta não justificada o trainee perde pontos uma vez, com aviso, e a
  pontuação nunca fica abaixo de zero. O sino (sem e-mail) avisa o trainee do encontro, das entregas
  pendentes e, só na 3ª falta, do desconto, o Admin de onboarding geral dos envios, e o buddy dos envios, das entregas atrasadas e da 3ª falta dos seus trainees (sem pontos); trainees e buddies também são avisados de encontro cancelado, reativado ou remarcado; não há aviso de gamificação. Cada pessoa tem uma só função na leva (Admin de onboarding geral, trainee ou buddy). Cada trainee tem 1 buddy, designado pelo Admin de onboarding geral depois de criar a leva (não é requisito para ela), que só lê o cronograma, as entregas e as faltas dos seus trainees (sem gamificação) e escreve anotações confidenciais numa seção de acompanhamento: nem o trainee nem o admin as veem, o trainee pede o acesso ao Encarregado com justificativa, e elas ficam 1 mês depois da leva.
- Toda doc nova só é publicada após aprovação do líder da Coordenação responsável ou do Admin.
- Conteúdo tem uma Coordenação responsável e pode ter outras relacionadas.
- Conteúdo restrito não aparece na busca, em listas nem por URL direta sem vínculo.
- O portal externo é isolado no servidor; a API só devolve dados dos cursos liberados.
- Curso com desafio só entra em campanha a partir da Fase 2.
- IA: a permissão é aplicada na busca, antes de o texto chegar ao modelo; externos não acessam MCP
  nem chat; tokens expiram e podem ser revogados; toda consulta é registrada; o Admin desliga tudo.

## Requisitos não funcionais (propostos)

Permissões verificadas no servidor em toda requisição, com testes de isolamento. LGPD: finalidade
visível, consentimento separado para comunicações, exclusão sob pedido. Busca em até 2 s e páginas em
até 3 s no 4G. Leitura, aulas e busca no celular. WCAG 2.2 AA, com legendas. Backup diário com
restauração testada. Auditoria de permissões, publicação, exclusão e campanhas. Docs exportáveis em
Markdown.

## Riscos principais

- **Plataforma vazia no lançamento:** migrar poucas docs muito usadas de cada Coordenação antes do piloto.
- **Vazamento para externos:** portal separado e teste de isolamento antes de cada campanha.
- **Fase 1 grande demais:** entregar em três etapas e usar a lista de cortes.
- **Líderes como gargalo:** mais de um curador por Coordenação e fila com tempo de espera.
- **Conteúdo sem dono:** transferir a responsabilidade no desligamento (AC-05).
- **Dependência do outro sistema de login** e **vídeos acessíveis fora da plataforma.**

## Decisões em aberto

Bloqueiam o desenvolvimento da Fase 1:

- **D2:** qual é o outro sistema e como ele autentica (Google/Microsoft, OpenID Connect ou lista sincronizada).
- **D10:** hospedagem de vídeo que restrinja quem abre (link "não listado" não serve).
- **D11:** quem desenvolve, com qual tecnologia e prazo (comparar construir do zero com adaptar ferramenta pronta).

Pendentes: **D15** (prazo da primeira entrega, com o responsável), **D20** (base legal e prazos de
retenção do onboarding, inclusive presença, faltas e o acompanhamento do buddy, com o Encarregado).

Pendentes para depois: **D5** (o que migra do acervo antes do piloto), **D12** (duração e conteúdo
da trilha de cursos de onboarding), **D13** (conferência do doc gerado por IA, recomendação: segue a
regra de aprovação) e **D18** (estrutura e permissões do onboarding técnico). D1, D3, D4, D6, D7, D8,
D9, D14, D16, D17, D19, D21, D22, D23, D24 e D25 já estão decididas no PRD.
