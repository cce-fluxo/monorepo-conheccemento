// Campanha de onboarding: cronograma, entregas, gamificação (ranking, progresso e tarefas com pontos), conferência final e pódio.
// Os pontos daqui são só do onboarding e não se misturam com os de contribuição (P[x].pts).
const HOJE = '2026-12-22',
  NIV = { F: 'Fácil', M: 'Médio', D: 'Difícil' };
const CAMP = {
  id: 'l2',
  n: 'Onboarding 2026.2',
  ini: '30/11/2026',
  fim: '29/01/2027',
  resp: 'camila',
  ps: ['julia', 'larissa', 'Caio Mendes', 'Nina Paes', 'Otávio Reis'],
  val: { F: 10, M: 20, D: 30 },
  tar: [
    [
      't1',
      'Preencher o seu perfil na plataforma',
      'F',
      'Foto, área de interesse e temas que você domina.',
      '#perfil',
    ],
    [
      't2',
      'Entrar no grupo de mensagens do onboarding',
      'F',
      'O convite foi enviado ao seu e-mail da Fluxo.',
      '',
    ],
    [
      't3',
      'Ler o manual de boas-vindas',
      'F',
      'Dura uns 15 minutos. Anote as dúvidas para o próximo encontro.',
      '#doc-padrao-git',
    ],
    [
      't4',
      'Assistir à gravação de Cultura e valores',
      'F',
      'Para quem não pôde participar ao vivo.',
      '',
    ],
    [
      't5',
      'Configurar o e-mail e a agenda da Fluxo',
      'F',
      'Aceite os convites dos encontros do onboarding.',
      '',
    ],
    [
      't6',
      'Se apresentar para a sua coordenação',
      'M',
      'Mande uma mensagem curta com quem você é e o que quer aprender.',
      '',
    ],
    [
      't7',
      'Conversar com três pessoas de outras coordenações',
      'M',
      'Um café de 20 minutos vale. Conte o que descobriu no grupo do onboarding.',
      '',
    ],
    [
      't8',
      'Escrever o rascunho da sua primeira documentação',
      'M',
      'Pode ser um passo a passo de algo que você já sabe fazer.',
      '#editor',
    ],
    [
      't9',
      'Concluir um curso da trilha da sua coordenação',
      'D',
      'Escolha o curso na trilha e termine as aulas e o quiz.',
      '#onboarding',
    ],
    [
      't10',
      'Propor uma melhoria para um processo da Fluxo',
      'D',
      'Descreva o problema, a proposta e quem ganha com ela.',
      '',
    ],
  ].map(([id, t, n, d, h]) => ({ id, t, n, d, h })),
  ev: [
    [
      'e1',
      '2026-12-02',
      '14:00',
      'Boas-vindas e história da Fluxo',
      'P',
      'Sala 3, sede da Fluxo',
      '',
      '',
      'Conheça a história da Fluxo, o time que cuida do onboarding e como vão ser as próximas semanas.',
    ],
    [
      'e2',
      '2026-12-04',
      '19:00',
      'Cultura e valores',
      'R',
      '',
      'https://meet.google.com/aaa-bbbb-ccc',
      'https://gravacoes.example.com/cultura-e-valores',
      'Como a Fluxo trabalha, o que valoriza e o que espera de quem chega.',
    ],
    [
      'e3',
      '2026-12-09',
      '14:00',
      'As cinco coordenações',
      'P',
      'Auditório, sede da Fluxo',
      '',
      '',
      'Cada coordenação se apresenta em 10 minutos, com um projeto de exemplo.',
    ],
    [
      'e4',
      '2026-12-11',
      '19:00',
      'Ferramentas do dia a dia',
      'R',
      '',
      'https://meet.google.com/ddd-eeee-fff',
      'https://gravacoes.example.com/ferramentas-do-dia-a-dia',
      'E-mail, agenda, armazenamento de arquivos e a plataforma de conhecimento.',
    ],
    [
      'e5',
      '2026-12-16',
      '19:00',
      'Como a Fluxo conduz um projeto',
      'R',
      '',
      'https://meet.google.com/ggg-hhhh-iii',
      'https://gravacoes.example.com/como-conduzimos-um-projeto',
      'Do diagnóstico à entrega, com os papéis de cada pessoa.',
    ],
    [
      'e6',
      '2026-12-18',
      '14:00',
      'Dinâmica de integração da turma',
      'P',
      'Sala 3, sede da Fluxo',
      '',
      '',
      'Atividade em grupo para a turma se conhecer. Venha de roupa confortável.',
    ],
    [
      'e11',
      '2026-12-22',
      '19:00',
      'Tira-dúvidas das entregas',
      'R',
      '',
      'https://meet.google.com/ppp-qqqq-rrr',
      '',
      'Traga as suas dúvidas sobre as entregas do onboarding.',
    ],
    [
      'e7',
      '2027-01-06',
      '19:00',
      'Comunicação e gestão do tempo',
      'R',
      '',
      'https://meet.google.com/jjj-kkkk-lll',
      '',
      'Como escrever bem para o cliente e organizar a semana.',
    ],
    [
      'e8',
      '2027-01-13',
      '14:00',
      'Atendimento ao cliente',
      'P',
      'Sala 3, sede da Fluxo',
      '',
      '',
      'Simulação de reunião com cliente, com feedback ao final.',
    ],
    [
      'e9',
      '2027-01-20',
      '19:00',
      'Escolha da coordenação',
      'R',
      '',
      'https://meet.google.com/mmm-nnnn-ooo',
      '',
      'Como funciona a escolha e o que cada coordenação espera de quem entra.',
    ],
    [
      'e10',
      '2027-01-27',
      '14:00',
      'Encerramento',
      'P',
      'Auditório, sede da Fluxo',
      '',
      '',
      'Fechamento do onboarding e despedida da turma.',
    ],
  ].map(([id, d, h, t, m, loc, meet, rec, i]) => ({ id, d, h, t, m, loc, meet, rec, i })),
  marc: {
    julia: {
      t1: '03/12 10:12',
      t2: '03/12 10:20',
      t3: '07/12 09:40',
      t6: '10/12 15:03',
      t7: '14/12 18:30',
      t8: '19/12 11:05',
    },
    larissa: {
      t1: '02/12 16:00',
      t2: '02/12 16:05',
      t3: '03/12 09:00',
      t4: '08/12 20:10',
      t5: '08/12 20:15',
      t6: '12/12 10:30',
      t7: '17/12 14:45',
    },
    'Caio Mendes': {
      t1: '02/12 17:20',
      t2: '02/12 17:21',
      t3: '04/12 08:15',
      t4: '07/12 21:00',
      t5: '07/12 21:05',
      t6: '11/12 09:50',
      t7: '15/12 13:10',
      t8: '20/12 16:40',
    },
    'Nina Paes': {
      t1: '02/12 15:00',
      t2: '02/12 15:02',
      t3: '03/12 08:30',
      t4: '05/12 12:00',
      t5: '05/12 12:10',
      t6: '09/12 17:00',
      t7: '13/12 11:20',
      t9: '21/12 19:45',
    },
    'Otávio Reis': { t1: '10/12 22:00', t2: '10/12 22:03', t3: '15/12 08:10' },
  },
  // Entregas (fixação de conteúdo): cada uma vem de um encontro e não vale pontos.
  // As tarefas de onboarding e alinhamento, com pontos, são as de CAMP.tar.
  fix: [
    [
      'f1',
      'e2',
      '2026-12-11',
      'Dois valores da Fluxo no seu dia a dia',
      'Escolha dois valores e conte, com um exemplo seu, como eles aparecem no trabalho.',
      'https://drive.example.com/enunciados/roteiro-cultura-e-valores',
    ],
    [
      'f2',
      'e3',
      '2026-12-16',
      'Mapa das cinco coordenações',
      'Resuma em uma página o que cada coordenação faz e qual projeto de exemplo chamou a sua atenção.',
      '',
    ],
    [
      'f3',
      'e4',
      '2026-12-18',
      'Organize a sua pasta de arquivos da Fluxo',
      'Siga o passo a passo, monte a estrutura de pastas e envie uma captura de tela.',
      'https://drive.example.com/enunciados/passo-a-passo-ferramentas',
    ],
    [
      'f4',
      'e5',
      '2026-12-22',
      'Case: diagnóstico de um projeto',
      'Leia o case e liste as perguntas que você faria ao cliente na reunião de diagnóstico.',
      'https://drive.example.com/enunciados/case-projeto-padaria',
    ],
    [
      'f5',
      'e7',
      '2027-01-08',
      'Reescreva um e-mail para o cliente',
      'O enunciado traz um e-mail confuso. Reescreva em até 10 linhas, claro e cordial.',
      'https://drive.example.com/enunciados/email-para-reescrever',
    ],
  ].map(([id, ev, pz, t, d, enun]) => ({ id, ev, pz, t, d, enun, g: 0 })),
  // Envios: pessoa, entrega, link e comentário (a plataforma guarda só o link, não o arquivo)
  ent: {
    julia: {
      f1: {
        url: 'https://drive.example.com/entregas/valores-julia',
        com: 'Escolhi respeito e transparência.',
        q: '10/12 09:20',
      },
    },
    larissa: {
      f2: {
        url: 'https://drive.example.com/entregas/mapa-coordenacoes',
        com: '',
        q: '15/12 21:40',
      },
    },
    'Caio Mendes': {
      f1: {
        url: 'https://drive.example.com/entregas/dois-valores',
        com: 'Usei um exemplo do meu estágio.',
        q: '09/12 18:05',
      },
      f3: { url: 'https://drive.example.com/entregas/captura-pastas', com: '', q: '17/12 08:50' },
    },
  },
  ciente: new Set(),
  // Presença: desconto na 3ª falta não justificada, chamada por encontro e quem já deu ciente do aviso
  desc: 20,
  pres: {},
  cientD: new Set(),
  // Quem já recebeu o aviso da 3ª falta: o aviso sai uma vez, mesmo que a chamada seja corrigida e a 3ª falta volte
  av3: new Set(),
  conf: new Set(),
  podio: null,
  log: [
    ['21/12 18:02', 'camila', 'Criou a tarefa', 'Propor uma melhoria para um processo da Fluxo'],
    [
      '16/12 10:15',
      'camila',
      'Alterou o encontro',
      'Como a Fluxo conduz um projeto: incluiu o link da gravação',
    ],
    ['02/12 09:00', 'camila', 'Definiu os pontos por nível', 'Fácil 10, médio 20, difícil 30'],
  ],
};
// Chamada de exemplo dos encontros que já aconteceram: P presente, F falta, J falta justificada
CAMP.pres = Object.fromEntries(
  CAMP.ev
    .filter((e) => e.d < HOJE)
    .map((e) => {
      const x = {
        e1: { 'Otávio Reis': 'F' },
        e2: { julia: 'J' },
        e3: { julia: 'F', 'Otávio Reis': 'F' },
        e5: { 'Otávio Reis': 'F' },
        e6: { julia: 'F' },
      }[e.id];
      return [e.id, Object.fromEntries(CAMP.ps.map((k) => [k, x?.[k] || 'P']))];
    }),
);
CAMP.av3 = new Set(
  CAMP.ps.filter((k) => Object.values(CAMP.pres).filter((p) => p[k] === 'F').length >= 3),
);
// Exemplo de entrega em grupo: o mapa das coordenações foi feito pela Larissa e pela Nina (g: 1 é em grupo)
CAMP.fix.find((t) => t.id === 'f2').g = 1;
Object.assign(CAMP.ent.larissa.f2, { por: 'larissa', gr: ['larissa', 'Nina Paes'] });
(CAMP.ent['Nina Paes'] ||= {}).f2 = { ...CAMP.ent.larissa.f2 };
const CAMPS = [
  {
    id: 'l2',
    n: 'Onboarding 2026.2',
    ini: '30/11/2026',
    fim: '29/01/2027',
    st: 'Ativa',
    resp: 'camila',
  },
  {
    id: 'l1',
    n: 'Onboarding 2026.1',
    ini: '01/06/2026',
    fim: '31/07/2026',
    st: 'Encerrada',
    resp: 'camila',
    ps: 6,
    podio: ['Heitor Lima', 'Sofia Duarte', 'Pedro Raposo'],
  },
];

// Quem pode o quê
const campEdita = () => S.role === 'admin' || (S.role === 'onb' && ME === CAMP.resp),
  noCamp = (k) => CAMP.ps.includes(k),
  // O buddy (de fora da leva) também entra, só para ler e acompanhar os seus trainees
  podeCamp = () => campEdita() || noCamp(ME) || ehBuddy(ME);
// Quem está em cada campanha: cada pessoa fica em uma só
const campPs = (c) => (c.id === CAMP.id ? CAMP.ps : c.eq || []),
  campDe = (k) => CAMPS.find((c) => c.st !== 'Encerrada' && campPs(c).includes(k));
// Pontos e posição: a conta é uma só e vale em todas as telas
const tarFeitas = (k) => CAMP.tar.filter((t) => CAMP.marc[k]?.[t.id]),
  lvGanhos = (k) => tarFeitas(k).reduce((a, t) => a + CAMP.val[t.n], 0),
  // Só a falta não justificada conta; na 3ª o desconto vale uma vez e a pontuação trava em zero.
  // O desconto sai sempre da conta das faltas, nunca de um valor gravado: corrigir a chamada o desfaz.
  lvFaltas = (k) => evs().filter((e) => CAMP.pres[e.id]?.[k] === 'F').length,
  lvJust = (k) => evs().filter((e) => CAMP.pres[e.id]?.[k] === 'J').length,
  lvDesc = (k) => (lvFaltas(k) >= 3 ? CAMP.desc : 0),
  lvPts = (k) => Math.max(0, lvGanhos(k) - lvDesc(k)),
  lvPerdeu = (k) => lvGanhos(k) - lvPts(k),
  lvPct = (k) => Math.round((tarFeitas(k).length / CAMP.tar.length) * 100),
  lvRank = () => {
    const L = CAMP.ps
      .map((k) => [k, lvPts(k)])
      .sort((a, b) => b[1] - a[1] || per(a[0]).n.localeCompare(per(b[0]).n));
    return L.map(([k, p]) => ({ k, p, pos: 1 + L.filter((x) => x[1] > p).length }));
  };
// Empate que atravessa o terceiro lugar: a conferência decide quem fica com o prêmio (D17)
const lvEmpate = () => {
  const R = lvRank(),
    b = R[2]?.pos,
    g = R.filter((r) => r.pos === b),
    fora = R.filter((r) => r.pos < b);
  return g.length > 3 - fora.length ? { g, vagas: 3 - fora.length, fora } : null;
};
// Pódio fechado trava marcações, chamada, valores e desconto; o Admin pode reabrir (D25)
const travado = () => {
    if (!CAMP.podio) return false;
    toast(
      'O pódio está fechado. O Admin de onboarding pode reabri-lo na aba Conferência.',
      null,
      1,
    );
    return true;
  },
  // Mudar os pontos de alguém tira a conferência dela (ou de todos, se o valor vale para todos)
  lvMudou = (k) => (k ? CAMP.conf.delete(k) : CAMP.conf.clear());
const hora = () => `22/12 ${new Date().toTimeString().slice(0, 5)}`,
  lvLog = (a, d) => {
    CAMP.log.unshift([hora(), ME, a, d]);
    S.log.unshift([hora(), ME, a, d, 'Onboarding']);
  },
  dm = (iso) => iso.split('-').reverse().join('/'),
  dsem = (iso) =>
    ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][
      new Date(iso + 'T12:00:00').getDay()
    ],
  MES = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
  ],
  evsTodos = () => [...CAMP.ev].sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h)),
  // Encontro cancelado fica no cronograma, mas sem chamada, sem falta e fora do próximo encontro (D27)
  evs = () => evsTodos().filter((e) => !e.x),
  modBg = (e) => (e.m === 'R' ? bg('Remota', 'in', 'video') : bg('Presencial', '', 'building-2')),
  pos = (n) => n + 'º';

// Cronograma: grade do mês e lista de encontros
// Onde o encontro está no tempo: pas (já aconteceu), hoje ou fut (ainda vai acontecer)
const tempo = (e) => (e.d < HOJE ? 'pas' : e.d === HOJE ? 'hoje' : 'fut');
const grade = (ym) => {
  const [y, m] = ym.split('-').map(Number),
    ini = new Date(y, m - 1, 1 - new Date(y, m - 1, 1).getDay()),
    sem = Math.ceil((new Date(y, m, 0).getDate() + new Date(y, m - 1, 1).getDay()) / 7),
    f2 = (n) => String(n).padStart(2, '0');
  const dia = (dt) => {
    const iso = `${dt.getFullYear()}-${f2(dt.getMonth() + 1)}-${f2(dt.getDate())}`,
      fora = dt.getMonth() !== m - 1;
    return `<td class="${[iso === HOJE ? 'hj' : '', fora ? 'fo' : ''].join(' ')}" ${iso === HOJE ? 'aria-current="date"' : ''}><div class="lvc"><span class="d">${dt.getDate() === 1 ? `1 de ${MES[dt.getMonth()].slice(0, 3)}.` : dt.getDate()}</span><div class="lvs" data-n="${evsTodos().filter((e) => e.d === iso).length}">${evsTodos()
      .filter((e) => e.d === iso)
      .map(
        (e) =>
          `<button type="button" class="lve ${tempo(e)}${e.x ? ' x' : ''}" data-a="lv-ev:${e.id}" title="${esc(e.t)}" aria-label="${esc(`${e.t}${e.x ? ' (cancelado)' : ''}, ${e.h}, ${e.m === 'R' ? 'remota' : 'presencial'}, ${{ pas: 'já aconteceu', hoje: 'hoje', fut: 'ainda vai acontecer' }[tempo(e)]}`)}">${ic(e.m === 'R' ? 'video' : 'building-2', 's')}<span>${esc(e.t)}</span></button>`,
      )
      .join('')}</div></div></td>`;
  };
  return `<div class="lvh"><h2>${MES[m - 1]} de ${y}</h2><span class="end row">${ib('chevron-left', 'Mês anterior', 'lv-mes:-1')}<button type="button" class="bt g p" data-a="lv-mes:0">Hoje</button>${ib('chevron-right', 'Próximo mês', 'lv-mes:1')}</span></div><div class="tw"><table class="lvg"><caption class="vh">Encontros de ${MES[m - 1]} de ${y}</caption><thead><tr>${['dom.', 'seg.', 'ter.', 'qua.', 'qui.', 'sex.', 'sáb.'].map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${Array.from(
    { length: sem },
    (_, r) =>
      `<tr>${Array.from({ length: 7 }, (_, c) => dia(new Date(ini.getFullYear(), ini.getMonth(), ini.getDate() + r * 7 + c))).join('')}</tr>`,
  ).join('')}</tbody></table></div>`;
};
const evRow = (e) =>
  `<div class="li"><span class="lvdt ${tempo(e)}"><b>${e.d.slice(8)}</b><small>${MES[+e.d.slice(5, 7) - 1].slice(0, 3)}</small></span><span class="gr"><button type="button" class="lvb tt${e.x ? ' x' : ''}" data-a="lv-ev:${e.id}">${esc(e.t)}</button><span class="sm t2" style="display:block">${dsem(e.d)}, ${e.h}</span></span>${e.x ? bg('Cancelado', 'wa', 'x') : ''}${e.d < HOJE && e.rec && !e.x ? bg('Gravação', 'ok gv', 'video') : ''}${modBg(e)}</div>`;
const lvCron = () => {
  const mes = st('lm', '2026-12'),
    L = evsTodos(),
    ed = campEdita();
  const hoje = L.filter((e) => e.d === HOJE && !e.x);
  return `${ed ? `<div class="flt"><span class="end">${bt('Novo encontro', 'lv-ev-ed:novo', '', 'plus')}</span></div>` : ''}
  ${hoje.length ? `<section class="card lvhj" aria-label="Encontro de hoje"><header><h2>Hoje</h2>${bg(pl(hoje.length, 'encontro', 'encontros'), 'wa', 'calendar')}</header>${hoje.map((e) => `<div class="lvhj-e">${ic('calendar')}<div class="gr"><p class="lvhj-k">${dsem(e.d).toUpperCase()} ÀS ${e.h}</p><h3>${esc(e.t)}</h3><p>${e.m === 'R' ? 'Remoto, pelo Google Meet' : esc(e.loc)}</p></div>${e.d === HOJE && e.rec ? bg('Gravação', 'ok gv', 'video') : ''}${bt('Ver detalhes', 'lv-ev:' + e.id, 'p', 'arrow-right')}</div>`).join('')}</section>` : ''}
  <section class="card flush lvcal">${grade(mes)}<p class="lvlg"><span><i class="pas"></i>Já aconteceu</span><span><i class="hoje"></i>Hoje</span><span><i class="fut"></i>Ainda vai acontecer</span></p></section>
  <div class="g2"><section class="card"><header><h2>Ainda vão acontecer</h2></header>${
    L.filter((e) => e.d > HOJE)
      .map(evRow)
      .join('') || '<p class="t2">Nenhum encontro marcado.</p>'
  }</section>
  <section class="card"><header><h2>Já aconteceram</h2></header>${L.filter((e) => e.d < HOJE)
    .reverse()
    .map(evRow)
    .join('')}</section></div>`;
};
const lvLinha = (i, t, v, copia) =>
  `<div class="lvl">${ic(i)}<span class="gr"><span class="sm t2">${t}</span><span class="b lvu">${esc(v)}</span></span>${copia ? `<button type="button" class="bt o p" data-a="copy" data-c="${esc(v)}">${ic('copy', 's')} Copiar</button>` : ''}</div>`;
// Entregas ligadas a um encontro, com atalho para a aba Entregas
const lvEvFix = (id) => {
  const L = CAMP.fix.filter((t) => t.ev === id);
  if (!L.length) return '';
  return `<section aria-label="Entregas deste encontro"><h3 style="font-size:16px;margin-bottom:8px">${pl(L.length, 'entrega', 'entregas')}</h3>${L.map((t) => `<div class="li"><span class="gr">${esc(t.t)}</span><span class="sm t2 nw">Prazo ${dm(t.pz).slice(0, 5)}</span></div>`).join('')}<div style="margin-top:12px">${bt('Ver na aba Entregas', 'lv-ver-ent:' + id, 'o', 'list-checks')}</div></section>`;
};
const lvEvento = (id) => {
  const e = by(CAMP.ev, id);
  if (!e) return;
  const ed = campEdita();
  modal(
    esc(e.t),
    `<div class="st12">${e.x ? alertBox('<b>Este encontro foi cancelado.</b> Não tem chamada e não conta falta.', 'wa', 'triangle-alert') : ''}${e.d === HOJE && !e.x ? alertBox(`<b>Este encontro é hoje, às ${e.h}.</b>`, 'hoje', 'calendar') : ''}<p class="row">${ic('calendar')}<b>${dsem(e.d)}, ${dm(e.d)}, às ${e.h}</b>${modBg(e)}</p>${e.i ? `<p>${esc(e.i)}</p>` : ''}${e.m === 'P' ? lvLinha('building-2', 'Local', e.loc) : lvLinha('video', 'Link do Google Meet', e.meet, 1)}${e.rec ? lvLinha('video', 'Gravação (só o link, o vídeo fica fora da plataforma)', e.rec, 1) : e.d < HOJE && e.m === 'R' ? '<p class="sm t2">A gravação deste encontro ainda não foi publicada.</p>' : ''}<p class="sm t2">${ic('lock', 's')} Os links aparecem só para quem participa do onboarding.</p>${lvEvFix(e.id)}</div>`,
    `${ed ? `${e.d <= HOJE && !e.x ? bt('Chamada', 'lv-ch:' + id, 'o', 'user-check') : ''}${e.x ? bt('Reativar o encontro', 'lv-ev-rx:' + id, 'o', 'rotate-ccw') : bt('Cancelar o encontro', 'lv-ev-x:' + id, 'o d', 'x')}${bt('Remover', 'lv-ev-rm:' + id, 'o d', 'trash-2')}${bt('Editar', 'lv-ev-ed:' + id, 'o', 'pencil')}` : ''}${bt('Fechar', 'close')}`,
    { foc: 'footer .bt:last-child' },
  );
};
const lvEvForm = (id, re) => {
  const e = by(CAMP.ev, id) || { m: 'R', d: '', h: '', t: '', loc: '', meet: '', rec: '', i: '' },
    https = (v) => /^https:\/\/\S+$/.test(v.trim());
  modal(
    id === 'novo' ? 'Novo encontro' : 'Editar encontro',
    `<div class="st12">${field('ev-t', 'Título', `<input id="ev-t" type="text" value="${esc(e.t)}">`)}<div class="g2">${field('ev-d', 'Data', `<input id="ev-d" type="date" value="${e.d}">`)}${field('ev-h', 'Hora', `<input id="ev-h" type="time" value="${e.h}">`)}</div>${field(
      'ev-m',
      'Modalidade',
      sel(
        'ev-m',
        'Modalidade',
        [
          ['R', 'Remota'],
          ['P', 'Presencial'],
        ],
        e.m,
      ),
    )}${field('ev-l', 'Local (presencial)', `<input id="ev-l" type="text" value="${esc(e.loc)}">`)}${field('ev-g', 'Link do Google Meet (remota)', `<input id="ev-g" type="text" value="${esc(e.meet)}" placeholder="https://meet.google.com/...">`)}${field('ev-r', 'Link da gravação (opcional)', `<input id="ev-r" type="text" value="${esc(e.rec)}" placeholder="https://...">`, 'A plataforma guarda só o link, não o vídeo.')}${field('ev-i', 'Informações gerais', `<textarea id="ev-i">${esc(e.i)}</textarea>`)}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Salvar encontro</button>`,
    {
      ok: () => {
        const m = $('#ev-m').value;
        if (
          !need([
            ['ev-t', 'Digite o título.'],
            ['ev-d', 'Escolha a data.'],
            ['ev-h', 'Escolha a hora.'],
            ['ev-l', 'Digite o local do encontro.', (v) => m === 'R' || v.trim()],
            ['ev-g', 'Cole o link do Meet, começando com https://.', (v) => m === 'P' || https(v)],
            [
              'ev-r',
              'O link da gravação precisa começar com https://.',
              (v) => !v.trim() || https(v),
            ],
          ])
        )
          return false;
        const n = {
          id: e.id || 'e' + Date.now(),
          t: $('#ev-t').value.trim(),
          d: $('#ev-d').value,
          h: $('#ev-h').value,
          m,
          loc: m === 'P' ? $('#ev-l').value.trim() : '',
          meet: m === 'R' ? $('#ev-g').value.trim() : '',
          rec: $('#ev-r').value.trim(),
          i: $('#ev-i').value.trim(),
        };
        const remarca = !!e.id && (e.d !== n.d || e.h !== n.h);
        if (remarca && CAMP.pres[e.id] && n.d > HOJE) {
          toast(
            'Este encontro já tem chamada. Cancele-o e crie o novo encontro na data nova.',
            null,
            1,
          );
          return false;
        }
        e.id ? Object.assign(e, n) : CAMP.ev.push(n);
        lvLog(
          remarca ? 'Remarcou o encontro' : e.id ? 'Alterou o encontro' : 'Criou o encontro',
          n.t,
        );
        if (remarca && !n.x)
          lvAvisaTodos(`O encontro “${n.t}” foi remarcado para ${dm(n.d).slice(0, 5)}, às ${n.h}`);
        S.page.lm = n.d.slice(0, 7);
        re();
        toast('Encontro salvo');
        return true;
      },
    },
  );
};

// Tarefas de recepção e alinhamento
const NRK = { F: 1, M: 2, D: 3 },
  nivBg = (n) =>
    `<span class="lvn" aria-label="${NIV[n]}"><span class="dots" aria-hidden="true">${[1, 2, 3].map((i) => `<i ${i <= NRK[n] ? 'class="on"' : ''}></i>`).join('')}</span>${NIV[n].toUpperCase()}</span>`;
const lvTarefa = (t, ed) => {
  const feito = CAMP.marc[ME]?.[t.id],
    n = CAMP.ps.filter((k) => CAMP.marc[k]?.[t.id]).length,
    link = t.h
      ? `<a class="lk" href="${esc(t.h)}" ${t.h[0] === '#' ? '' : 'target="_blank" rel="noopener"'}>Abrir</a>`
      : '';
  return `<div class="li lvt ${!ed && feito ? 'ok' : ''}">${ed ? `<span class="lvq">${ic('list-checks')}</span>` : `<button type="button" class="lvx" role="checkbox" aria-checked="${!!feito}" aria-label="${esc(t.t)}" data-a="lv-tick:${t.id}">${ic('check')}</button>`}<span class="gr"><span class="tt">${esc(t.t)}</span><span class="sm t2" style="display:block">${esc(t.d)}${link ? ' ' + link : ''}${!ed && feito ? ` Marcada em ${feito}.` : ''}</span></span><span class="sm nw t2">${ed ? `${n} de ${CAMP.ps.length} concluíram` : ''}</span>${nivBg(t.n)}<b class="num nw">+${CAMP.val[t.n]}</b>${ed ? `${ib('pencil', 'Editar a tarefa', 'lv-t-ed:' + t.id)}${ib('trash-2', 'Remover a tarefa', 'lv-t-rm:' + t.id)}` : ''}</div>`;
};
const lvTar = () => {
  const ed = campEdita(),
    o = st('lo', 'dif'),
    feita = (t) => !!CAMP.marc[ME]?.[t.id],
    pend = CAMP.tar.filter((t) => !feita(t)).length,
    // Pendentes e concluídas na mesma lista, com as pendentes primeiro
    L = [...CAMP.tar]
      .sort((a, b) => (o === 'dif' ? NRK[b.n] - NRK[a.n] : o === 'fac' ? NRK[a.n] - NRK[b.n] : 0))
      .sort((a, b) => (ed ? 0 : feita(a) - feita(b)));
  const ordem = `<span class="end row" style="gap:12px"><span class="sm t2">Ordenar por dificuldade</span>${sel(
    'lv-o',
    'Ordenar por dificuldade',
    [
      ['dif', 'Difícil → Fácil'],
      ['fac', 'Fácil → Difícil'],
      ['ord', 'Ordem da lista'],
    ],
    o,
    'data-s="lo"',
  )}</span>`;
  const topo = ed
    ? `<div class="flt"><span class="end">${bt('Nova tarefa', 'lv-t-ed:nova', '', 'plus')}</span></div><section class="card"><header><h2>Pontos por nível</h2></header><div class="lvv">${['F', 'M', 'D'].map((n) => field('lv-v' + n, NIV[n], `<input id="lv-v${n}" type="number" min="1" max="100" value="${CAMP.val[n]}">`)).join('')}${bt('Salvar valores', 'lv-val', '')}</div><p class="sm t2" style="margin-top:12px">Se o valor mudar, os pontos já ganhos são recalculados e a mudança fica registrada.</p></section>`
    : '';
  const filtro = `<div class="flt">${ordem}</div>`;
  return `<div id="lv-tar" tabindex="-1" class="st16">${topo}${filtro}<section class="card"><header><h2>${ed ? 'Tarefas' : 'Suas tarefas'}</h2>${ed ? '' : `<span class="end sm t2">${CAMP.tar.length - pend} de ${CAMP.tar.length} concluídas</span>`}</header>${L.map((t) => lvTarefa(t, ed)).join('') || '<p class="t2">Nada por aqui ainda.</p>'}</section></div>`;
};
const lvTarForm = (id, re) => {
  const t = by(CAMP.tar, id) || { t: '', n: 'F', d: '', h: '' };
  modal(
    id === 'nova' ? 'Nova tarefa' : 'Editar tarefa',
    `<div class="st12">${field('tf-t', 'Título', `<input id="tf-t" type="text" value="${esc(t.t)}">`)}${field(
      'tf-n',
      'Dificuldade',
      sel(
        'tf-n',
        'Dificuldade',
        ['F', 'M', 'D'].map((n) => [n, `${NIV[n]}, ${CAMP.val[n]} pontos`]),
        t.n,
      ),
    )}${field('tf-d', 'Detalhes', `<textarea id="tf-d">${esc(t.d)}</textarea>`)}${field('tf-h', 'Link (opcional)', `<input id="tf-h" type="text" value="${esc(t.h)}" placeholder="https://...">`)}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Salvar tarefa</button>`,
    {
      ok: () => {
        if (
          !need([
            ['tf-t', 'Digite o título.'],
            ['tf-d', 'Escreva os detalhes da tarefa.'],
            [
              'tf-h',
              'O link precisa começar com https://.',
              (v) => !v.trim() || /^(https:\/\/|#)\S+$/.test(v.trim()),
            ],
          ])
        )
          return false;
        const n = {
          t: $('#tf-t').value.trim(),
          n: $('#tf-n').value,
          d: $('#tf-d').value.trim(),
          h: $('#tf-h').value.trim(),
        };
        if (t.id && n.n !== t.n) lvMudou();
        t.id ? Object.assign(t, n) : CAMP.tar.push({ id: 't' + Date.now(), ...n });
        lvLog(t.id ? 'Alterou a tarefa' : 'Criou a tarefa', n.t);
        re();
        toast('Tarefa salva');
        return true;
      },
    },
  );
};

// Nomes de uma lista de pessoas, para o texto
const nomes = (L) => L.map((k) => per(k).n).join(', ');
// Link para fora da plataforma (a plataforma guarda só o link, não o arquivo)
const lvLink = (u, txt) =>
    `<a class="lk" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${txt}</a>`,
  httpsOk = (v) => /^https:\/\/\S+$/.test(v.trim());
// Entregas (fixação de conteúdo): ligadas aos encontros, com prazo, enunciado e envio
// Situação da entrega: at (atrasada), pe (pendente), en (entregue) ou fu (em breve, o encontro ainda não aconteceu).
// Para o admin, "entregue" é quando a turma toda entregou; no resto, vale o tempo.
const lvFixSt = (t, ed) => {
  const e = by(CAMP.ev, t.ev),
    n = CAMP.ps.filter((k) => CAMP.ent[k]?.[t.id]).length;
  if (ed ? CAMP.ps.length && n === CAMP.ps.length : CAMP.ent[ME]?.[t.id]) return 'en';
  return t.pz < HOJE ? 'at' : e && e.d > HOJE ? 'fu' : 'pe';
};
const fixBg = (k, ed) =>
    ({
      at: bg('Atrasada', 'er', 'clock'),
      pe: bg('Pendente', 'wa', 'clock'),
      fu: bg('Em breve', '', 'calendar'),
      en: bg(ed ? 'Todos entregaram' : 'Entregue', 'ok', 'check'),
    })[k],
  // Prazo em texto: "venceu há 6 dias", "vence hoje", "vence em 2 dias"
  fixRel = (pz) => {
    const d = Math.round((new Date(pz) - new Date(HOJE)) / 864e5);
    return d < 0
      ? `venceu há ${pl(-d, 'dia', 'dias')}`
      : d === 0
        ? 'vence hoje'
        : `vence em ${pl(d, 'dia', 'dias')}`;
  };
const lvFixItem = (t, ed) => {
  const e = by(CAMP.ev, t.ev),
    a = CAMP.ent[ME]?.[t.id],
    nEnt = CAMP.ps.filter((k) => CAMP.ent[k]?.[t.id]).length,
    sit = lvFixSt(t, ed),
    rel = !ed && (sit === 'at' || sit === 'pe') ? `, ${fixRel(t.pz)}` : '';
  return `<div class="li lvt lvf ${sit}"><span class="lvq">${ic('file-text')}</span><span class="gr"><span class="tt">${esc(t.t)}</span><span class="sm t2" style="display:block">${esc(t.d)}</span><span class="lvm"><span>${ic('calendar', 's')} <button type="button" class="lvb" data-a="lv-ev:${e.id}">${esc(e.t)}</button></span><span>${ic('clock', 's')} Prazo ${dm(t.pz).slice(0, 5)}${rel}</span>${t.enun ? `<span>${ic('link', 's')} ${lvLink(t.enun, 'Enunciado ou case')}</span>` : ''}${t.g ? bg('Em grupo', 'in') : ''}${fixBg(sit, ed)}</span></span>${ed ? `<span class="sm nw t2">${nEnt} de ${CAMP.ps.length} enviaram</span>${bt('Envios', 'lv-ents:' + t.id, 'o p', 'inbox')}${ib('pencil', 'Editar a entrega', 'lv-f-ed:' + t.id)}${ib('trash-2', 'Remover a entrega', 'lv-f-rm:' + t.id)}` : noCamp(ME) ? bt(a ? 'Ver envio' : 'Enviar', 'lv-ent:' + t.id, 'o p', 'upload') : ''}</div>`;
};
// Pop-up das entregas de hoje: avisa que vencem hoje e leva ao envio
const lvFixInfo = (ids) => {
  const L = ids.map((id) => by(CAMP.fix, id)).filter(Boolean),
    ed = campEdita();
  if (!L.length) return;
  modal(
    L.length === 1 ? esc(L[0].t) : `${L.length} entregas vencem hoje`,
    `<div class="st12">${L.some((t) => t.pz === HOJE) ? alertBox(`<b>${L.length === 1 ? 'Esta entrega vence hoje.' : 'Estas entregas vencem hoje.'}</b>`, 'hoje', 'clock') : ''}${L.map((t) => `<div class="st8">${L.length > 1 ? `<p class="b">${esc(t.t)}</p>` : ''}<p>${esc(t.d)}</p><p class="sm t2">${ic('calendar', 's')} ${esc(by(CAMP.ev, t.ev).t)}, prazo ${dm(t.pz).slice(0, 5)}${t.enun ? ` · ${lvLink(t.enun, 'Enunciado ou case')}` : ''}</p>${ed ? '' : `<div>${bt(CAMP.ent[ME]?.[t.id] ? 'Ver envio' : 'Enviar', 'lv-ent:' + t.id, 'p', 'upload')}</div>`}</div>`).join('')}</div>`,
    bt('Fechar', 'close', 'o'),
    { foc: 'footer .bt' },
  );
};
// Linha compacta, para o que não pede ação agora (em breve e entregues)
const lvFixMini = (t) => {
  const e = by(CAMP.ev, t.ev),
    a = CAMP.ent[ME]?.[t.id],
    sit = lvFixSt(t, 0);
  return `<div class="li lvt lvf mini ${sit}"><span class="lvq">${ic(sit === 'en' ? 'check' : 'calendar')}</span><span class="gr"><span class="tt">${esc(t.t)}</span><span class="sm t2" style="display:block">${esc(e.t)}, ${sit === 'en' ? `enviada em ${a.q}${a.gr ? `, em grupo com ${nomes(a.gr.filter((x) => x !== ME))}` : ''}` : `abre depois do encontro, em ${dm(e.d).slice(0, 5)}`}</span></span>${sit === 'en' ? bt('Ver envio', 'lv-ent:' + t.id, 'o p', 'upload') : fixBg(sit)}</div>`;
};
const lvFixGrupo = (k, titulo, L, fn) =>
  L.length
    ? `<h3 class="lvgh"><i class="${k}"></i>${titulo} (${L.length})</h3>${L.map(fn).join('')}`
    : '';
const lvFix = () => {
  const ed = campEdita(),
    ce = by(CAMP.ev, st('lc', '')),
    T = CAMP.fix.filter((t) => !ce || t.ev === ce.id).sort((a, b) => a.pz.localeCompare(b.pz)),
    leg = `<p class="lvlg"><span><i class="at"></i>Atrasada</span><span><i class="pe"></i>Pendente</span><span><i class="en"></i>Entregue</span><span><i class="fu"></i>Em breve (o encontro ainda não aconteceu)</span></p>`,
    topo = `${ed ? `<div class="flt"><span class="end">${bt('Nova entrega', 'lv-f-ed:nova', '', 'plus')}</span></div>` : ''}${ce ? `<div class="al in">${ic('calendar')}<div class="gr">Mostrando só as entregas de <b>${esc(ce.t)}</b>.</div>${bt('Ver todas', 'lv-lc:', 'o p')}</div>` : ''}`;
  if (ed) {
    // Admin: um bloco por encontro, com o andamento da turma
    const B = evsTodos()
      .map((e) => [e, T.filter((t) => t.ev === e.id)])
      .filter(([, L]) => L.length);
    return `<div id="lv-entregas" tabindex="-1" class="st16">${topo}${
      B.map(([e, L]) => {
        const tot = L.length * CAMP.ps.length,
          fei = L.reduce((a, t) => a + CAMP.ps.filter((k) => CAMP.ent[k]?.[t.id]).length, 0),
          pc = tot ? Math.round((fei / tot) * 100) : 0;
        return `<section class="card flush lvfx"><header><h2>${esc(e.t)}</h2><span class="sm t2">${dsem(e.d)}, ${dm(e.d).slice(0, 5)}</span><span class="end sm t2">${fei} de ${tot} envios</span></header><div class="lvfp">${bar(pc, 'Envios da turma em ' + e.t)}</div>${L.map((t) => lvFixItem(t, 1)).join('')}</section>`;
      }).join('') || '<p class="t2">Nada por aqui ainda.</p>'
    }${leg}</div>`;
  }
  // Trainee: primeiro o que precisa de ação, depois o que só se acompanha
  const G = (k) => T.filter((t) => lvFixSt(t, 0) === k),
    at = G('at'),
    pe = G('pe'),
    fu = G('fu'),
    en = G('en'),
    prox = [...at, ...pe].sort((a, b) => a.pz.localeCompare(b.pz))[0],
    resumo =
      at.length + pe.length
        ? `<section class="card lvsum ac"><p class="b">${[at.length ? pl(at.length, 'atrasada', 'atrasadas') : '', pe.length ? pl(pe.length, 'pendente', 'pendentes') : ''].filter(Boolean).join(', ')}.</p><p class="sm">${at.length ? `Mais antiga: ${esc(at[0].t)}, ${fixRel(at[0].pz)}.` : `Próximo prazo: ${esc(prox.t)}, ${dm(prox.pz).slice(0, 5)} (${fixRel(prox.pz)}).`}</p></section>`
        : `<section class="card lvsum en"><p class="b">Tudo em dia.</p><p class="sm">Nenhuma entrega atrasada ou pendente.</p></section>`;
  return `<div id="lv-entregas" tabindex="-1" class="st16">${topo}${resumo}${
    at.length + pe.length
      ? `<section class="card flush lvfx"><header><h2>O que fazer</h2></header>${lvFixGrupo('at', 'Atrasadas', at, (t) => lvFixItem(t, 0))}${lvFixGrupo('pe', 'Pendentes', pe, (t) => lvFixItem(t, 0))}</section>`
      : ''
  }${
    fu.length + en.length
      ? `<section class="card flush lvfx"><header><h2>O que acompanhar</h2><span class="end sm t2">${en.length} de ${T.length} entregues</span></header>${lvFixGrupo('fu', 'Em breve', fu, lvFixMini)}${lvFixGrupo('en', 'Entregues', en, lvFixMini)}</section>`
      : ''
  }</div>`;
};
const lvFixForm = (id, re) => {
  const t = by(CAMP.fix, id) || { t: '', d: '', ev: '', pz: '', enun: '', g: 0 },
    E = evsTodos().filter((e) => !e.x || e.id === t.ev),
    // O tipo só muda enquanto ninguém enviou, senão os envios ficam sem sentido
    temEnvio = !!t.id && CAMP.ps.some((k) => CAMP.ent[k]?.[t.id]);
  if (!E.length)
    return toast('Crie um encontro no cronograma antes: toda entrega vem de um encontro.', null, 1);
  modal(
    id === 'nova' ? 'Nova entrega' : 'Editar entrega',
    `<div class="st12">${field('ff-t', 'Título', `<input id="ff-t" type="text" value="${esc(t.t)}">`)}${field(
      'ff-e',
      'Encontro',
      sel(
        'ff-e',
        'Encontro',
        [['', 'Escolha o encontro'], ...E.map((e) => [e.id, `${dm(e.d).slice(0, 5)}, ${e.t}`])],
        t.ev,
      ),
      'A entrega aparece no pop-up deste encontro.',
    )}${field('ff-z', 'Prazo', `<input id="ff-z" type="date" value="${t.pz}">`)}${field('ff-d', 'Descrição', `<textarea id="ff-d">${esc(t.d)}</textarea>`)}${field(
      'ff-a',
      'Link do enunciado ou do case (opcional)',
      `<input id="ff-a" type="text" value="${esc(t.enun)}" placeholder="https://...">`,
      'Cole o link do enunciado ou do case (Drive, Notion, etc.). A plataforma guarda só o link, não o arquivo.',
    )}${field(
      'ff-g',
      'Tipo da entrega',
      sel(
        'ff-g',
        'Tipo da entrega',
        [
          ['0', 'Individual'],
          ['1', 'Em grupo'],
        ],
        String(t.g || 0),
        temEnvio ? 'disabled' : '',
      ),
      temEnvio
        ? 'Já há envios, então o tipo não muda mais.'
        : 'Em grupo: quem envia escolhe os colegas que fizeram junto.',
    )}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Salvar entrega</button>`,
    {
      ok: () => {
        const ev = (v) => by(CAMP.ev, v);
        if (
          !need([
            ['ff-t', 'Digite o título.'],
            ['ff-e', 'Escolha o encontro da entrega.', (v) => !!ev(v)],
            [
              'ff-z',
              'Escolha o prazo, no dia do encontro ou depois.',
              (v) => !!v && (!ev($('#ff-e').value) || v >= ev($('#ff-e').value).d),
            ],
            ['ff-d', 'Escreva a descrição da entrega.'],
            ['ff-a', 'O link precisa começar com https://.', (v) => !v.trim() || httpsOk(v)],
          ])
        )
          return false;
        const n = {
          t: $('#ff-t').value.trim(),
          ev: $('#ff-e').value,
          pz: $('#ff-z').value,
          d: $('#ff-d').value.trim(),
          enun: $('#ff-a').value.trim(),
          g: +$('#ff-g').value,
        };
        t.id ? Object.assign(t, n) : CAMP.fix.push({ id: 'f' + Date.now(), ...n });
        lvLog(t.id ? 'Alterou a entrega' : 'Criou a entrega', n.t);
        re();
        toast('Entrega salva');
        return true;
      },
    },
  );
};
// Envio: a pessoa cola o link da entrega e escreve um comentário; o admin vê todos.
// Na entrega em grupo, quem envia escolhe os colegas, e o envio vale para todos eles.
const lvEntForm = (id, re) => {
  const t = by(CAMP.fix, id),
    a = CAMP.ent[ME]?.[id],
    atual = a?.gr || [],
    // Quem já está em outro grupo da mesma entrega não pode ser escolhido
    ocupado = (k) => !!CAMP.ent[k]?.[id] && !atual.includes(k),
    cand = CAMP.ps.filter((k) => k !== ME).sort((x, y) => per(x).n.localeCompare(per(y).n));
  modal(
    `Envio: ${esc(t.t)}`,
    `<div class="st12">${t.enun ? `<p class="row">${ic('link')}<span>${lvLink(t.enun, 'Enunciado ou case')}</span></p>` : ''}${a ? `<p class="sm t2">Envio atual: ${lvLink(a.url, 'abrir link')}, enviado em ${a.q}${a.gr ? `, em grupo com ${esc(nomes(a.gr.filter((x) => x !== ME)))}` : ''}. Enviar de novo substitui.</p>` : ''}${t.g ? `<div class="fd"><label id="en-m-l">Quem fez com você</label><div class="lvpl" id="en-m" role="group" aria-labelledby="en-m-l" tabindex="-1">${cand.map((k) => `<label class="ck"><input type="checkbox" name="en-g" value="${esc(k)}" ${atual.includes(k) ? 'checked' : ''} ${ocupado(k) ? 'disabled' : ''}><span>${esc(per(k).n)} <span class="sm t2">${per(k).c}${ocupado(k) ? ', já está em outro grupo' : ''}</span></span></label>`).join('')}</div><span class="sm t2">Você já entra no grupo. Escolha pelo menos mais uma pessoa.</span><span class="msg" id="en-m-m" hidden></span></div>` : ''}${field('en-a', 'Link da entrega', `<input id="en-a" type="text" value="${esc(a?.url || '')}" placeholder="https://...">`, 'Cole o link do arquivo (Drive, Notion, etc.). Confira se qualquer pessoa com o link consegue abrir.')}${field('en-c', 'Comentário (opcional)', `<textarea id="en-c">${esc(a?.com || '')}</textarea>`)}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Enviar</button>`,
    {
      ok: () => {
        if (!need([['en-a', 'Cole o link da entrega, começando com https://.', httpsOk]]))
          return false;
        // A pessoa vem sempre da sessão (ME), nunca do pedido; o grupo só aceita gente da mesma campanha
        const gr = t.g
          ? [ME, ...$$('input[name=en-g]:checked').map((x) => x.value)].filter(
              (k) => CAMP.ps.includes(k) && (k === ME || !ocupado(k)),
            )
          : [];
        if (t.g && gr.length < 2) {
          bad('en-m', 'Escolha pelo menos uma pessoa do grupo.');
          $('#en-m').focus();
          return false;
        }
        const reg = { url: $('#en-a').value.trim(), com: $('#en-c').value.trim(), q: hora() };
        if (t.g) Object.assign(reg, { por: ME, gr });
        // Quem saiu do grupo perde o envio; quem está nele ganha o mesmo envio
        atual.filter((k) => !gr.includes(k)).forEach((k) => delete CAMP.ent[k]?.[id]);
        (t.g ? gr : [ME]).forEach((k) => ((CAMP.ent[k] ||= {})[id] = { ...reg }));
        lvLog('Enviou a entrega', t.g ? `${t.t} (grupo: ${nomes(gr)})` : t.t);
        avisa(
          CAMP.resp,
          t.g
            ? `${nomes(gr)} enviaram a entrega “${t.t}”`
            : `${per(ME).n} enviou a entrega “${t.t}”`,
        );
        avisaEnvio(t.g ? gr : [ME], t.t);
        re();
        toast('Envio feito');
        return true;
      },
    },
  );
};
const lvEntsAdmin = (id) => {
  const t = by(CAMP.fix, id),
    P0 = CAMP.ps.filter((k) => CAMP.ent[k]?.[id]),
    vistos = new Set(),
    // Em grupo, o envio aparece uma vez só, com o grupo junto
    L = P0.filter((k) => {
      const g = CAMP.ent[k][id].gr;
      if (!g) return true;
      const c = [...g].sort().join('|');
      return vistos.has(c) ? false : (vistos.add(c), true);
    });
  modal(
    `Envios: ${esc(t.t)}`,
    `<p class="t2" style="margin-bottom:12px">${P0.length} de ${CAMP.ps.length} enviaram.</p>${
      L.map((k) => {
        const a = CAMP.ent[k][id];
        return `<div class="li">${av(a.gr ? a.por : k, 'u u-' + per(a.gr ? a.por : k).c)}<span class="gr"><b>${esc(a.gr ? nomes(a.gr) : per(k).n)}</b>${a.gr ? ` ${bg('Em grupo', 'in')}` : ''}<span class="sm t2" style="display:block">${ic('link', 's')} ${lvLink(a.url, 'Abrir entrega')}, ${a.q}${a.gr ? `, enviado por ${esc(per(a.por).n)}` : ''}</span>${a.com ? `<span style="display:block">${esc(a.com)}</span>` : ''}</span></div>`;
      }).join('') || '<p class="t2">Ninguém enviou ainda.</p>'
    }<p class="sm t2" style="margin-top:12px">Faltam: ${
      CAMP.ps
        .filter((k) => !CAMP.ent[k]?.[id])
        .map((k) => esc(per(k).n))
        .join(', ') || 'ninguém'
    }.</p>`,
    bt('Fechar', 'close'),
  );
};

// Presença: o Admin de onboarding geral faz a chamada de cada encontro, a partir do dia dele.
// P presente, F falta, J falta justificada; só a F conta para o desconto de pontos.
const feitos = () => evs().filter((e) => e.d <= HOJE),
  idCh = (k) => 'ch-' + k.replace(/\W/g, '_');
const lvPresLinha = (e, dir) =>
  `<div class="li"><span class="lvdt"><b>${e.d.slice(8)}</b><small>${MES[+e.d.slice(5, 7) - 1].slice(0, 3)}</small></span><span class="gr"><button type="button" class="lvb tt" data-a="lv-ev:${e.id}">${esc(e.t)}</button><span class="sm t2" style="display:block">${dsem(e.d)}, ${e.h}</span></span>${dir}</div>`;
const lvPres = () => {
  const L = feitos().reverse();
  const P0 = [...CAMP.ps].sort((a, b) => per(a).n.localeCompare(per(b).n));
  return `<div class="st16"><section class="card"><header><h2>Desconto por falta</h2></header><div class="lvv">${field('lv-dv', 'Pontos descontados na 3ª falta não justificada', `<input id="lv-dv" type="number" min="0" max="100" value="${CAMP.desc}">`)}${bt('Salvar valor', 'lv-desc', '')}</div><p class="sm t2" style="margin-top:12px">O desconto vale uma vez, na 3ª falta não justificada, e a pontuação nunca fica abaixo de zero. Se o valor mudar, os pontos são recalculados e a mudança fica registrada.</p></section><section class="card"><header><h2>Encontros</h2></header>${L.map((e) => lvPresLinha(e, `${CAMP.pres[e.id] ? bg(`${pl(CAMP.ps.filter((k) => CAMP.pres[e.id][k] === 'F').length, 'falta', 'faltas')}`, 'in') : bg('Chamada pendente', 'lar', 'clock')}${bt(CAMP.pres[e.id] ? 'Corrigir a chamada' : 'Fazer a chamada', 'lv-ch:' + e.id, 'o p', 'user-check')}`)).join('') || '<p class="t2">Nenhum encontro aconteceu ainda.</p>'}</section><section class="card flush"><header><h2>Faltas</h2></header>${table(
    'Faltas da turma',
    [['Pessoa'], ['Faltas', 'num'], ['Justificadas', 'num'], ['Desconto']],
    P0.map((k) => [
      `<div class="row">${av(k, 'x')}${esc(per(k).n)}</div>`,
      lvFaltas(k),
      lvJust(k),
      lvDesc(k)
        ? bg(
            `Aplicado, ${lvPerdeu(k)} ${lvPerdeu(k) === 1 ? 'ponto' : 'pontos'}`,
            'lar',
            'circle-alert',
          )
        : '—',
    ]),
  )}</section></div>`;
};
const lvChamada = (id, re) => {
  const e = by(CAMP.ev, id),
    ja = CAMP.pres[id] || {},
    P0 = [...CAMP.ps].sort((a, b) => per(a).n.localeCompare(per(b).n));
  if (!P0.length) return toast('Vincule as pessoas ao onboarding antes da chamada.', null, 1);
  modal(
    `Chamada: ${esc(e.t)}`,
    `<div class="st12 lvch"><p class="t2">${dsem(e.d)}, ${dm(e.d)}, às ${e.h}. Só a falta não justificada conta para o desconto de pontos.</p>${P0.map(
      (k) =>
        `<div class="li">${av(k, 'u u-' + per(k).c)}<span class="gr"><b>${esc(per(k).n)}</b><span class="sm t2" style="display:block">${pl(lvFaltas(k), 'falta', 'faltas')} até agora</span></span>${sel(
          idCh(k),
          'Presença de ' + per(k).n,
          [
            ['P', 'Presente'],
            ['F', 'Falta'],
            ['J', 'Falta justificada'],
          ],
          ja[k] || 'P',
        )}</div>`,
    ).join('')}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Salvar a chamada</button>`,
    {
      ok: () => {
        const antes = Object.fromEntries(P0.map((k) => [k, lvFaltas(k)])),
          n = Object.fromEntries(P0.map((k) => [k, $('#' + idCh(k)).value])),
          refez = !!CAMP.pres[id],
          ant = { ...CAMP.pres[id] };
        CAMP.pres[id] = n;
        P0.filter((k) => (ant[k] || 'P') !== n[k]).forEach((k) => lvMudou(k));
        const nF = P0.filter((k) => n[k] === 'F').length,
          nJ = P0.filter((k) => n[k] === 'J').length;
        lvLog(
          refez ? 'Corrigiu a chamada' : 'Fez a chamada',
          `${e.t}: ${pl(nF, 'falta', 'faltas')}, ${pl(nJ, 'justificada', 'justificadas')}`,
        );
        P0.forEach((k) => {
          if (antes[k] < 3 && lvFaltas(k) >= 3 && !CAMP.av3.has(k)) {
            CAMP.av3.add(k);
            // O buddy fica sabendo da falta, sem os pontos
            avisaBuddy(k, `${per(k).n} chegou à 3ª falta não justificada`);
            avisa(
              k,
              `3ª falta não justificada: ${lvPerdeu(k) ? `sua pontuação foi descontada em ${pl(lvPerdeu(k), 'ponto', 'pontos')}` : 'o desconto por faltas foi aplicado'}`,
            );
          }
        });
        re();
        toast('Chamada salva');
        return true;
      },
    },
  );
};
// Aviso no sino da pessoa (a sessão de quem está logado ou a da pessoa, guardada no "Ver como")
const avisa = (k, txt) => {
  const a = k === ME ? S.noti : Object.values(SES).find((s) => s.me === k)?.noti;
  a?.unshift(['Onboarding', txt, 'campanha-onboarding', 1]);
};
// Aviso a quem participa do onboarding e aos buddies deles (encontro cancelado ou remarcado)
const lvAvisaTodos = (txt) =>
  [...new Set([...CAMP.ps, ...CAMP.ps.map((k) => CAMP.bud?.[k]).filter(Boolean)])].forEach((k) =>
    avisa(k, txt),
  );

// Ranking: só quem participa, só nome e pontos; o empate fica empatado
const lvAviso = () =>
  `<section class="card lvav">${ic('shield-check')}<div class="st12"><h2>Antes de ver o ranking</h2><p>O ranking mostra o seu <b>nome e a sua pontuação</b> para quem participa do seu onboarding e para quem cuida dele. O e-mail não aparece.</p><ul><li><b>Para quê:</b> acompanhar a integração da turma e a gamificação.</li></ul><div>${bt('Entendi, ver o ranking', 'lv-ciente', '', 'eye')}</div></div></section>`;
const lvPodio = (ord, f) =>
  `<section class="card"><header><h2>${f ? 'Pódio' : 'Destaques'}</h2>${f ? bg('Fechado', 'ok', 'lock') : ''}<span class="end sm t2">${f ? `Fechado por ${per(f.por).n} em ${f.quando}` : 'Posição de agora, ainda sem conferência'}</span></header><div class="stp">${[1, 0, 2].map((i) => (!ord[i] ? '<div></div>' : `<div>${av(ord[i], 'u u-' + per(ord[i]).c)}<p class="b" style="margin-top:6px">${per(ord[i]).n}</p><p class="sm t2">${lvPts(ord[i])} pontos</p><div style="height:${[190, 130, 96][i]}px;background:${['#fc4e03', '#fcb07b', 'var(--subtle)'][i]};color:${i === 2 ? 'var(--ink)' : '#101820'}">${i + 1}º</div></div>`)).join('')}</div></section>`;
const lvRankBloco = () => {
  if (!campEdita() && !CAMP.ciente.has(ME))
    return `<div id="lv-rank" tabindex="-1">${lvAviso()}</div>`;
  const R = lvRank();
  if (!R.length)
    return `<div id="lv-rank" tabindex="-1" class="card">${empty('Ninguém neste onboarding ainda', 'O Admin vincula as pessoas na aba Campanhas.')}</div>`;
  const mx = Math.max(1, R[0].p),
    ord = CAMP.podio ? CAMP.podio.ord : R.slice(0, 3).map((r) => r.k);
  return `<div id="lv-rank" tabindex="-1" class="st16"><div class="g2">${lvPodio(ord, CAMP.podio)}<section class="card"><header><h2>Como pontuar</h2></header>${[
    'F',
    'M',
    'D',
  ]
    .map(
      (n) =>
        `<div class="li">${ic({ F: 'check', M: 'star', D: 'flame' }[n])}<span class="gr">${NIV[n]}<span class="sm t2" style="display:block">${pl(CAMP.tar.filter((t) => t.n === n).length, 'tarefa', 'tarefas')}</span></span><b class="num">${CAMP.val[n]} pontos</b></div>`,
    )
    .join(
      '',
    )}</section></div><section class="card"><header><h2>Ranking completo</h2><span class="end sm t2">${CAMP.n}. Só nome e pontos.</span></header><ol class="st8">${R.map((r) => `<li class="rk u-${per(r.k).c}" style="--brand-soft:var(--cs)"><i style="width:${(r.p / mx) * 100}%"></i><b style="width:32px">${pos(r.pos)}</b>${av(r.k, 'x u')}<span class="${r.k === ME ? 'b' : ''}">${per(r.k).n}${r.k === ME ? ' (você)' : ''}</span>${R.filter((x) => x.pos === r.pos).length > 1 ? bg('Empate', 'in') : ''}<span class="end num">${r.p} pontos</span></li>`).join('')}</ol></section></div>`;
};
// Progresso no topo da gamificação, com atalhos para o ranking e as tarefas
const lvProg = () => {
  const ed = campEdita(),
    pc = ed
      ? Math.round(CAMP.ps.reduce((a, k) => a + lvPct(k), 0) / (CAMP.ps.length || 1))
      : lvPct(ME);
  return `<section class="card lvp"><div class="lvp-t"><div><p class="lvp-k">${ed ? 'PROGRESSO DA TURMA' : 'SEU PROGRESSO'}</p><p class="b" style="font-size:18px">${ed ? `${pc}% das tarefas em média` : `${tarFeitas(ME).length} de ${CAMP.tar.length} tarefas · ${pc}%`}</p></div>${ed ? '' : `<p class="lvp-n" aria-label="${lvPts(ME)} pontos">${lvPts(ME)} <small>pts</small></p>`}</div>${bar(pc, ed ? 'Progresso médio da turma' : 'Seu progresso no onboarding')}<div class="acts" style="margin-top:16px">${bt('Ver ranking', 'lv-ir:rank', 'o', 'trophy')}${bt('Ver tarefas', 'lv-ir:tar', 'o', 'list-checks')}</div></section>`;
};
const lvGam = () => `<div class="st16">${lvProg()}${lvRankBloco()}${lvTar()}</div>`;

// Conferência final e pódio (Admin de onboarding geral e Admin)
const lvConfTab = () => {
  const R = lvRank(),
    emp = lvEmpate(),
    tudo = CAMP.ps.every((k) => CAMP.conf.has(k)),
    P0 = CAMP.podio;
  return `${P0 ? lvPodio(P0.ord, P0) : ''}<section class="card"><header><h2>Conferência das marcações</h2>${P0 ? '' : bg(`${CAMP.conf.size} de ${CAMP.ps.length} conferidas`, tudo ? 'ok' : 'lar')}</header>${table(
    'Conferência por pessoa',
    [
      ['Pessoa'],
      ['Tarefas', 'num'],
      ['Faltas', 'num'],
      ['Pontos', 'num'],
      ['Posição'],
      ['Situação'],
      [''],
    ],
    R.map((r) => [
      `<div class="row">${av(r.k, 'x')}${per(r.k).n}</div>`,
      `${tarFeitas(r.k).length} de ${CAMP.tar.length}`,
      lvFaltas(r.k),
      r.p,
      pos(r.pos),
      CAMP.conf.has(r.k) ? bg('Conferida', 'ok', 'check') : bg('A conferir', 'lar', 'clock'),
      P0 ? '' : bt('Conferir', 'lv-conf:' + esc(r.k), 'o p'),
    ]),
  )}</section>
  ${
    !P0 && emp
      ? `<section class="card"><header><h2>Empate no pódio</h2></header>${alertBox(`${emp.g.map((r) => per(r.k).n).join(' e ')} empataram em ${pos(emp.g[0].pos)} lugar, e só ${pl(emp.vagas, 'vaga resta', 'vagas restam')} no pódio. A conferência decide.`, 'lar', 'info')}<div class="lvv">${Array.from(
          { length: emp.vagas },
          (_, i) =>
            field(
              'lv-d' + i,
              `Quem fica com o ${pos(emp.fora.length + 1 + i)} lugar`,
              sel(
                'lv-d' + i,
                'Quem fica neste lugar',
                emp.g.map((r) => [r.k, per(r.k).n]),
                emp.g[i].k,
              ),
            ),
        ).join('')}</div></section>`
      : ''
  }
  ${P0 ? `<div class="acts">${bt('Reabrir o pódio', 'lv-reabrir', 'o', 'rotate-ccw')}<span class="sm t2">Com o pódio fechado, as marcações, a chamada, os valores e o desconto ficam travados.</span></div>` : `<div class="acts">${bt('Fechar o pódio', 'lv-fechar', '', 'trophy')}${tudo ? '' : '<span class="sm t2">Confira as marcações de todas as pessoas antes.</span>'}</div>`}
  <section class="card"><header><h2>Registro do onboarding</h2><span class="end sm t2">Quem editou e quando. Não pode ser alterado.</span></header><div class="lvlog">${CAMP.log
    .slice(0, 30)
    .map(
      (l) =>
        `<div class="li"><span class="num nw sm">${l[0]}</span><span class="gr"><b>${esc(l[2])}</b> <span class="t2">${esc(l[3])}</span></span><span class="sm nw">${esc(per(l[1]).n)}</span></div>`,
    )
    .join('')}</div></section>`;
};

// Campanhas de onboarding (só o Admin cria; a de exemplo pode ser editada)
const lvCampTab = () =>
  `<div class="flt"><span class="end">${bt('Nova campanha de onboarding', 'lv-camp:novo', '', 'plus')}</span></div><section class="card flush">${table(
    'Campanhas de onboarding',
    [['Campanha'], ['Período'], ['Responsável'], ['Pessoas', 'num'], ['Situação'], ['']],
    CAMPS.map((l) => [
      `<b>${esc(l.n)}</b>${l.podio?.length ? `<span class="sm t2" style="display:block">Pódio registrado: ${l.podio.join(', ')}</span>` : ''}`,
      `${l.ini} a ${l.fim}`,
      per(l.resp).n,
      l.st === 'Encerrada' ? l.ps : campPs(l).length,
      bg(
        l.st,
        l.st === 'Ativa' ? 'ok' : '',
        l.st === 'Ativa' ? 'circle-dot' : l.st === 'Encerrada' ? 'lock' : 'clock',
      ),
      `<span class="row" style="gap:8px">${l.st === 'Encerrada' ? '' : bt('Editar', 'lv-camp:' + l.id, 'o p', 'pencil')}${l.st === 'Planejada' ? bt('Iniciar', 'lv-iniciar:' + l.id, 'p', 'play') : ''}</span>`,
    ]),
  )}</section><p class="sm t2">Só há uma campanha ativa por vez. Quando a próxima começa, a anterior é encerrada e as pessoas dela perdem o acesso.</p>`;

V['campanha-onboarding'] = () => {
  const ed = campEdita(),
    bd = !ed && !noCamp(ME) && ehBuddy(ME),
    tab = st('lv', 'cron'),
    abas = bd
      ? [
          ['cron', 'Cronograma'],
          ['fix', 'Entregas'],
          ['acomp', 'Acompanhamento'],
        ]
      : [
          ['cron', 'Cronograma'],
          ['fix', 'Entregas'],
          ...(ed ? [['pres', 'Presença']] : []),
          ['gam', 'Gamificação'],
          ...(ed
            ? [
                ['conf', 'Conferência'],
                ['bud', 'Buddies'],
              ]
            : []),
          // O Admin também pode ser buddy: aí ganha o Acompanhamento dos trainees dele
          ...(ed && ehBuddy(ME) ? [['acomp', 'Acompanhamento']] : []),
          ...(S.role === 'admin' ? [['camp', 'Campanhas']] : []),
        ],
    t = abas.some((a) => a[0] === tab) ? tab : 'cron';
  return (
    band(
      CAMP.n,
      ed
        ? `Cronograma, entregas, presença, gamificação e pódio. Responsável: ${per(CAMP.resp).n}.`
        : bd
          ? `Você acompanha ${pl(seusTrainees(ME).length, 'trainee', 'trainees')}: o cronograma, as entregas e as faltas deles, e os seus check-ins.`
          : `Seu onboarding: os encontros da turma, as entregas de cada encontro, o ranking e as tarefas de recepção. ${CAMP.bud[ME] ? `Seu buddy: ${per(CAMP.bud[ME]).n}.` : 'Você ainda não tem um buddy.'}`,
      { ics: ['flag', 'calendar', 'trophy'], seed: 91 },
    ) +
    tabs('lv', abas, t) +
    `<div class="wrap">${{ cron: lvCron, fix: bd ? lvFixBud : lvFix, acomp: lvBudAcomp, pres: lvPres, gam: lvGam, conf: lvConfTab, bud: lvBudTab, camp: lvCampTab }[t]()}</div>`
  );
};

// Cartão da Home: resumo do onboarding para quem participa dele ou cuida dele
const campCard = () => {
  if (!podeCamp()) return '';
  if (!campEdita() && !noCamp(ME)) return budHome();
  const ed = campEdita(),
    px = evs().find((e) => e.d >= HOJE),
    R = lvRank().find((r) => r.k === ME);
  return `<section class="card"><header><h2>${ed ? CAMP.n : 'Seu onboarding'}</h2><a class="lk end" href="#campanha-onboarding">Abrir o onboarding</a></header><div class="row wr" style="gap:24px"><div class="gr">${ed ? `<p class="b">${pl(CAMP.ps.length, 'pessoa', 'pessoas')} no onboarding, ${Math.round(CAMP.ps.reduce((a, k) => a + lvPct(k), 0) / (CAMP.ps.length || 1))}% das tarefas em média.</p>` : `<p class="b">${tarFeitas(ME).length} de ${CAMP.tar.length} tarefas, ${lvPts(ME)} pontos${R && CAMP.ciente.has(ME) ? `, ${pos(R.pos)} lugar` : ''}.</p>${bar(lvPct(ME), 'Progresso no onboarding')}`}</div>${px ? `<p class="sm t2">${px.d === HOJE ? 'Encontro de hoje' : 'Próximo encontro'}: <button type="button" class="lvb" data-a="lv-ev:${px.id}">${esc(px.t)}</button>, ${px.d === HOJE ? 'hoje' : `${dsem(px.d)} ${dm(px.d).slice(0, 5)}`} às ${px.h}</p>` : ''}</div></section>`;
};

// Aviso do desconto por faltas: aparece até o trainee tocar em "Ciente", ao abrir a plataforma, em qualquer tela
const lvAvisoDesc = () => {
  if (!noCamp(ME) || campEdita() || !lvDesc(ME) || CAMP.cientD.has(ME)) return false;
  // Adiado um instante: se havia outra janela aberta, o evento de fechamento dela não pode apagar o "Ciente"
  setTimeout(() =>
    modal(
      'Sua pontuação foi descontada',
      `<div class="st12">${alertBox(`<b>${lvPerdeu(ME) ? `Você perdeu ${pl(lvPerdeu(ME), 'ponto', 'pontos')} por faltas nos encontros.` : 'O desconto por faltas foi aplicado, mas você ainda não tinha pontos para perder.'}</b>`, 'pun', 'circle-alert')}<p>Você chegou à 3ª falta não justificada. Presença nos encontros é uma obrigação, e novas faltas podem levar a medidas mais sérias.</p></div>`,
      '<button class="bt" value="ok">Ciente</button>',
      {
        ok: () => {
          CAMP.cientD.add(ME);
          return true;
        },
      },
    ),
  );
  return true;
};
// Ao chegar no onboarding (aba Cronograma) num dia de encontro, abre o pop-up dele, uma vez por pessoa
const vistoHoje = new Set();
const campAterrissa = (rota) => {
  if (!podeCamp()) return;
  // O aviso de punição vem antes de qualquer outro, mas só ao abrir a tela, não ao trocar de aba
  if (rota && lvAvisoDesc()) return;
  const aba = st('lv', 'cron');
  if (aba === 'cron') {
    const e = evs().find((x) => x.d === HOJE),
      k = `${ME}:${e?.id}`;
    if (!e || vistoHoje.has(k)) return;
    vistoHoje.add(k);
    lvEvento(e.id);
  } else if (aba === 'fix' && !campEdita() && noCamp(ME)) {
    // Entregas que vencem hoje e ainda não foram enviadas
    const L = CAMP.fix.filter((t) => t.pz === HOJE && !CAMP.ent[ME]?.[t.id]),
      k = `fix:${ME}:${L.map((t) => t.id).join(',')}`;
    if (!L.length || vistoHoje.has(k)) return;
    vistoHoje.add(k);
    lvFixInfo(L.map((t) => t.id));
  }
};

// Ações. O app.js entrega re (redesenhar) e go (navegar).
const campAcoes = (re) => ({
  'lv-ev': ([id]) => lvEvento(id),
  'lv-ev-ed': ([id]) => lvEvForm(id, re),
  'lv-ev-rm': ([id]) => {
    const e = by(CAMP.ev, id),
      nt = CAMP.fix.filter((t) => t.ev === id).length;
    if (nt)
      return toast(
        `${pl(nt, 'entrega está ligada', 'entregas estão ligadas')} a este encontro. Mude o encontro delas antes de remover.`,
        null,
        1,
      );
    const tinha = !!CAMP.pres[id];
    if (tinha && CAMP.podio) return travado();
    ask(
      'Remover o encontro?',
      `“${esc(e.t)}” sai do cronograma de todas as pessoas do onboarding.${tinha ? ' A chamada dele será apagada, e as faltas e o desconto de pontos podem mudar.' : ''} Fica registrado quem removeu.`,
      'Remover',
      () => {
        CAMP.ev = CAMP.ev.filter((x) => x !== e);
        delete CAMP.pres[id];
        if (tinha) lvMudou();
        lvLog('Removeu o encontro', e.t);
        re();
        toast('Encontro removido');
      },
    );
  },
  'lv-ev-x': ([id]) => {
    const e = by(CAMP.ev, id),
      tinha = !!CAMP.pres[id];
    if (!e || e.x) return;
    if (tinha && CAMP.podio) return travado();
    ask(
      'Cancelar o encontro?',
      `“${esc(e.t)}” continua no cronograma, riscado e sem chamada, e não conta falta.${tinha ? ' A chamada dele será apagada, e as faltas e o desconto de pontos podem mudar.' : ''} As pessoas do onboarding e os buddies são avisados. Fica registrado quem cancelou.`,
      'Cancelar o encontro',
      () => {
        e.x = true;
        delete CAMP.pres[id];
        if (tinha) lvMudou();
        lvLog('Cancelou o encontro', e.t);
        lvAvisaTodos(`O encontro “${e.t}” de ${dm(e.d).slice(0, 5)} foi cancelado`);
        re();
        toast('Encontro cancelado');
      },
    );
  },
  'lv-ev-rx': ([id]) => {
    const e = by(CAMP.ev, id);
    if (!e || !e.x) return;
    ask(
      'Reativar o encontro?',
      `“${esc(e.t)}” volta ao cronograma, sem a chamada que havia antes. As pessoas do onboarding e os buddies são avisados. Fica registrado quem reativou.`,
      'Reativar o encontro',
      () => {
        e.x = false;
        lvLog('Reativou o encontro', e.t);
        lvAvisaTodos(`O encontro “${e.t}” foi reativado para ${dm(e.d).slice(0, 5)}, às ${e.h}`);
        re();
        toast('Encontro reativado');
      },
      0,
    );
  },
  'lv-tick': ([id]) => {
    // A pessoa vem sempre da sessão (ME), nunca do pedido
    if (campEdita() || !noCamp(ME))
      return toast('Só quem participa do onboarding marca as próprias tarefas.', null, 1);
    if (travado()) return;
    const t = by(CAMP.tar, id),
      m = (CAMP.marc[ME] ||= {});
    m[id] ? delete m[id] : (m[id] = hora());
    lvMudou(ME);
    lvLog(m[id] ? 'Marcou a tarefa' : 'Desmarcou a tarefa', t.t);
    re();
  },
  'lv-t-ed': ([id]) => lvTarForm(id, re),
  'lv-f-ed': ([id]) => lvFixForm(id, re),
  'lv-f-rm': ([id]) => {
    const t = by(CAMP.fix, id);
    ask(
      'Remover a entrega?',
      `“${esc(t.t)}” e os envios dela saem da plataforma.`,
      'Remover',
      () => {
        CAMP.fix = CAMP.fix.filter((x) => x !== t);
        lvLog('Removeu a entrega', t.t);
        re();
        toast('Entrega removida');
      },
    );
  },
  'lv-ent': ([id]) => {
    if (campEdita() || !noCamp(ME))
      return toast('Só quem participa do onboarding envia as próprias entregas.', null, 1);
    if (lvFixSt(by(CAMP.fix, id), 0) === 'fu')
      return toast('O envio abre depois do encontro.', null, 1);
    lvEntForm(id, re);
  },
  'lv-ents': ([id]) => (campEdita() ? lvEntsAdmin(id) : null),
  'lv-ch': ([id]) => {
    if (!campEdita()) return toast('Só quem cuida do onboarding faz a chamada.', null, 1);
    if (by(CAMP.ev, id).x) return toast('Este encontro foi cancelado e não tem chamada.', null, 1);
    if (by(CAMP.ev, id).d > HOJE) return toast('A chamada abre no dia do encontro.', null, 1);
    if (travado()) return;
    lvChamada(id, re);
  },
  'lv-desc': () => {
    if (travado()) return;
    if (
      !need([
        [
          'lv-dv',
          'Digite um valor de 0 a 100.',
          (x) => x !== '' && Number.isInteger(+x) && +x >= 0 && +x <= 100,
        ],
      ])
    )
      return;
    const v = +$('#lv-dv').value;
    if (v === CAMP.desc) return toast('O valor já é esse.');
    CAMP.desc = v;
    lvMudou();
    lvLog(
      'Mudou o desconto por faltas',
      `${pl(v, 'ponto', 'pontos')} na 3ª falta não justificada; pontos recalculados`,
    );
    re();
    toast('Valor salvo e pontos recalculados');
  },
  'lv-lc': ([id]) => {
    S.page.lc = id;
    re();
  },
  // Do pop-up do encontro para a seção de entregas, já filtrada pelo encontro
  'lv-ver-ent': ([id]) => {
    closeDlg();
    Object.assign(S.page, { lv: 'fix', lc: id, lf: 'Pendentes' });
    re();
    $('#lv-entregas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('#lv-entregas')?.focus({ preventScroll: true });
  },
  'lv-t-rm': ([id]) => {
    const t = by(CAMP.tar, id);
    ask(
      'Remover a tarefa?',
      `“${esc(t.t)}” sai da lista e os pontos dela saem do ranking.`,
      'Remover',
      () => {
        CAMP.tar = CAMP.tar.filter((x) => x !== t);
        lvMudou();
        lvLog('Removeu a tarefa', t.t);
        re();
        toast('Tarefa removida');
      },
    );
  },
  'lv-val': () => {
    if (travado()) return;
    const v = Object.fromEntries(['F', 'M', 'D'].map((n) => [n, +$('#lv-v' + n).value]));
    if (
      !need(
        ['F', 'M', 'D'].map((n) => [
          'lv-v' + n,
          'Digite um valor de 1 a 100.',
          (x) => Number.isInteger(+x) && +x >= 1 && +x <= 100,
        ]),
      )
    )
      return;
    if (['F', 'M', 'D'].every((n) => v[n] === CAMP.val[n]))
      return toast('Os valores já são esses.');
    CAMP.val = v;
    lvMudou();
    lvLog(
      'Mudou os pontos por nível',
      `Fácil ${v.F}, médio ${v.M}, difícil ${v.D}; pontos recalculados`,
    );
    re();
    toast('Valores salvos e pontos recalculados');
  },
  'lv-ciente': () => {
    CAMP.ciente.add(ME);
    re();
    $('#lv-rank')?.focus({ preventScroll: true });
  },
  'lv-conf': ([k]) =>
    modal(
      `Conferir ${esc(per(k).n)}`,
      `<p class="t2" style="margin-bottom:12px">${tarFeitas(k).length} de ${CAMP.tar.length} tarefas marcadas, ${lvPts(k)} pontos${lvPerdeu(k) ? ` (${lvGanhos(k)} das tarefas, menos ${lvPerdeu(k)} pelas ${lvFaltas(k)} faltas)` : ''}.</p>${
        tarFeitas(k)
          .map(
            (t) =>
              `<div class="li">${ic('check')}<span class="gr">${esc(t.t)}</span><span class="sm t2 nw">${CAMP.marc[k][t.id]}</span><b class="num nw">+${CAMP.val[t.n]}</b></div>`,
          )
          .join('') || '<p class="t2">Nenhuma tarefa marcada.</p>'
      }`,
      `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Confirmar a conferência</button>`,
      {
        ok: () => {
          CAMP.conf.add(k);
          lvLog('Conferiu as marcações', per(k).n);
          re();
          toast('Conferência registrada');
          return true;
        },
      },
    ),
  'lv-fechar': () => {
    const emp = lvEmpate();
    if (!CAMP.ps.length) return toast('Vincule as pessoas antes de fechar o pódio.', null, 1);
    if (!CAMP.ps.every((k) => CAMP.conf.has(k)))
      return toast('Confira as marcações de todas as pessoas antes de fechar.', null, 1);
    let ord = lvRank()
      .slice(0, 3)
      .map((r) => r.k);
    if (emp) {
      const esc1 = Array.from({ length: emp.vagas }, (_, i) => $('#lv-d' + i).value);
      if (new Set(esc1).size < esc1.length)
        return toast('Escolha pessoas diferentes para cada lugar.', null, 1);
      ord = [...emp.fora.map((r) => r.k), ...esc1];
    }
    ask(
      'Fechar o pódio?',
      `${ord.map((k, i) => `${pos(i + 1)} ${esc(per(k).n)}`).join(', ')}. Depois de fechado, o pódio não muda, e as marcações, a chamada, os valores e o desconto ficam travados até o Admin de onboarding reabrir. Fica registrado quem fechou e quando.`,
      'Fechar o pódio',
      () => {
        CAMP.podio = { por: ME, quando: hora(), ord };
        lvLog('Fechou o pódio', ord.map((k) => per(k).n).join(', '));
        re();
        toast('Pódio fechado');
      },
      0,
    );
  },
  'lv-reabrir': () => {
    if (!campEdita()) return toast('Só quem cuida do onboarding reabre o pódio.', null, 1);
    ask(
      'Reabrir o pódio?',
      'O pódio deixa de valer, e as marcações, a chamada, os valores e o desconto voltam a poder mudar. Quem tiver os pontos alterados perde a conferência. Fica registrado quem reabriu.',
      'Reabrir o pódio',
      () => {
        lvLog('Reabriu o pódio', CAMP.podio.ord.map((k) => per(k).n).join(', '));
        CAMP.podio = null;
        re();
        toast('Pódio reaberto');
      },
      0,
    );
  },
  'lv-mes': ([d]) => {
    const [y, m] = st('lm', '2026-12').split('-').map(Number),
      n = d === '0' ? new Date(2026, 11, 1) : new Date(y, m - 1 + +d, 1);
    S.page.lm = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}`;
    re();
  },
  'lv-ir': ([k]) => {
    const e = $('#lv-' + k);
    e?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    e?.focus({ preventScroll: true });
  },
  'lv-camp': ([id]) => {
    const l = by(CAMPS, id),
      iso = (d) => d.split('/').reverse().join('-');
    // A campanha de exemplo (Onboarding 2026.2) serve de modelo para a nova
    const m = l || by(CAMPS, CAMP.id),
      eq = l ? campPs(l) : [],
      ativos = Object.entries(P).filter(([, p]) => p.st === 'Ativo'),
      cand = [...new Set([...ativos.map(([k]) => k), ...CAMP.ps])].sort((a, b) =>
        per(a).n.localeCompare(per(b).n),
      ),
      lista = cand
        .map((k) => {
          const o = campDe(k),
            fora = o && o !== l;
          // Uma só função por pessoa na leva (LEV-08): quem já é buddy dela não aparece como trainee
          const eBud = l?.id === CAMP.id && ehBuddy(k),
            eAdm = per(k).r === 'Admin';
          return `<label class="ck"><input type="checkbox" name="nl-p" value="${esc(k)}" data-fx="${fora || eBud || eAdm ? 1 : 0}" ${eq.includes(k) ? 'checked' : ''} ${fora || eBud || eAdm ? 'disabled' : ''}><span>${esc(per(k).n)} <span class="sm t2">${per(k).c}${fora ? `, já está em ${esc(o.n)}` : eBud ? ', já é buddy desta campanha' : eAdm ? ', o Admin não pode ser trainee' : ''}</span></span></label>`;
        })
        .join(''),
      resps = ativos
        .filter(([k]) => !(l?.id === CAMP.id && ehBuddy(k)))
        .map(([k, p]) => [k, `${p.n}, ${p.cg} da ${p.c}`]);
    modal(
      l ? 'Editar campanha de onboarding' : 'Nova campanha de onboarding',
      `<div class="st12">${field('nl-n', 'Nome', `<input id="nl-n" type="text" value="${esc(m.n)}">`)}<div class="g2">${field('nl-i', 'Início', `<input id="nl-i" type="date" value="${iso(m.ini)}">`)}${field('nl-f', 'Fim', `<input id="nl-f" type="date" value="${iso(m.fim)}">`)}</div>${field('nl-r', 'Admin de onboarding geral (responsável)', sel('nl-r', 'Responsável', resps, l ? l.resp : CAMP.resp), 'Quem for escolhido ganha o acesso de edição desta campanha na hora.')}<div class="fd"><label for="nl-q">Trainees</label><input id="nl-q" type="search" placeholder="Buscar pessoa"><div class="lvpl" role="group" aria-label="Trainees">${lista}</div><span class="sm t2">Cada pessoa fica em uma campanha só e tem uma só função nela: quem é o responsável ou o buddy não é trainee.</span></div></div>`,
      `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">${l ? 'Salvar campanha' : 'Criar campanha'}</button>`,
      {
        ok: () => {
          if (
            !need([
              ['nl-n', 'Digite o nome da campanha.'],
              ['nl-i', 'Escolha o início.'],
              ['nl-f', 'O fim precisa ser depois do início.', (v) => v && v > $('#nl-i').value],
            ])
          )
            return false;
          const n = {
              n: $('#nl-n').value.trim(),
              ini: dm($('#nl-i').value),
              fim: dm($('#nl-f').value),
            },
            resp = $('#nl-r').value,
            ps = $$('input[name=nl-p]:checked').map((x) => x.value),
            antes = l ? [...campPs(l)] : [],
            respAntes = l?.resp,
            nomes = (L) => L.map((k) => per(k).n).join(', ');
          if (ps.some((k) => per(k).r === 'Admin')) {
            toast('O Admin não pode ser trainee.');
            return false;
          }
          if (ps.includes(resp)) {
            bad('nl-r', 'O responsável não pode ser trainee da mesma campanha.');
            return false;
          }
          if (l) {
            Object.assign(l, n, { resp });
            if (l.id === CAMP.id) Object.assign(CAMP, n, { resp, ps });
            else l.eq = ps;
          } else CAMPS.unshift({ id: 'c' + Date.now(), st: 'Planejada', eq: ps, resp, ...n });
          lvLog(l ? 'Editou a campanha' : 'Criou a campanha de onboarding', n.n);
          if (!l || resp !== respAntes)
            lvLog('Atribuiu o responsável', `${per(resp).n}, em ${n.n}`);
          const mais = ps.filter((k) => !antes.includes(k)),
            menos = antes.filter((k) => !ps.includes(k));
          if (mais.length) lvLog('Vinculou ao onboarding', `${nomes(mais)}, em ${n.n}`);
          if (menos.length) lvLog('Removeu do onboarding', `${nomes(menos)}, de ${n.n}`);
          // Quem sai de uma campanha ativa perde o buddy e a conferência; os dados dele ficam guardados (LEV-06)
          if (l?.id === CAMP.id)
            menos.forEach((k) => {
              delete CAMP.bud[k];
              CAMP.conf.delete(k);
            });
          SES.onb.me = CAMP.resp;
          re();
          toast(l ? 'Campanha salva' : 'Campanha criada. A atual só encerra quando esta começar.');
          return true;
        },
      },
    );
    // O responsável escolhido não pode ser trainee: a caixa dele fica desligada
    const sinc = () =>
      $$('input[name=nl-p]').forEach((x) => {
        if (x.value === $('#nl-r').value) x.checked = false;
        x.disabled = x.dataset.fx === '1' || x.value === $('#nl-r').value;
      });
    $('#nl-r').addEventListener('change', sinc);
    sinc();
    $('#nl-q').addEventListener('input', (e) => {
      const q = norm(e.target.value);
      $$('.lvpl .ck').forEach((x) => (x.hidden = !norm(x.textContent).includes(q)));
    });
  },
  'lv-iniciar': ([id]) => {
    const c = by(CAMPS, id),
      at = by(CAMPS, CAMP.id);
    ask(
      `Iniciar ${esc(c.n)}?`,
      `${esc(at.n)} será encerrada: as ${pl(CAMP.ps.length, 'pessoa', 'pessoas')} dela perdem o acesso. ${esc(c.n)} começa com ${pl(campPs(c).length, 'pessoa', 'pessoas')}, as mesmas tarefas de onboarding e pontos, e o cronograma vazio. As entregas começam do zero, porque dependem dos encontros novos.`,
      'Iniciar campanha',
      () => {
        Object.assign(at, {
          st: 'Encerrada',
          ps: CAMP.ps.length,
          podio: CAMP.podio ? CAMP.podio.ord.map((k) => per(k).n) : [],
        });
        Object.assign(CAMP, {
          id: c.id,
          n: c.n,
          ini: c.ini,
          fim: c.fim,
          resp: c.resp,
          ps: [...(c.eq || [])],
          val: { ...CAMP.val },
          tar: CAMP.tar.map((t) => ({ ...t })),
          ev: [],
          fix: [],
          ent: {},
          marc: {},
          ciente: new Set(),
          desc: CAMP.desc,
          pres: {},
          cientD: new Set(),
          av3: new Set(),
          bud: {},
          notas: {},
          conf: new Set(),
          podio: null,
          log: [],
        });
        c.st = 'Ativa';
        S.page.lm = '2026-12';
        SES.onb.me = CAMP.resp;
        lvLog('Iniciou a campanha', `${c.n}; ${at.n} foi encerrada`);
        re();
        toast(`${c.n} iniciada. ${at.n} foi encerrada.`);
      },
      0,
    );
  },
});

// Perfis novos do "Ver como": quem participa do onboarding e quem cuida dele
P.camila = {
  n: 'Camila Prado',
  c: 'CCE',
  cg: 'Coordenadora de pessoas',
  r: 'Membro',
  ac: 'há 20 min',
  st: 'Ativo',
  pts: 180,
  t: ['Onboarding'],
};
SES.trainee = novaSessao('julia', {
  done: cheio({ git: 3 }),
  follow: new Set(['ACE']),
  noti: [
    [
      'Onboarding',
      'Próximo encontro: Comunicação e gestão do tempo, 06/01 às 19h',
      'campanha-onboarding',
      1,
    ],
    [
      'Onboarding',
      'Você tem 3 entregas para fazer, e “Case: diagnóstico de um projeto” vence hoje',
      'campanha-onboarding',
      1,
    ],
  ],
});
// Membro que não está no onboarding: serve para conferir que a área é exclusiva de quem participa
SES.fora = novaSessao('igor', { follow: new Set(['QAB']) });
SES.onb = novaSessao('camila', {
  noti: [
    [
      'Onboarding',
      'Caio Mendes enviou a entrega “Organize a sua pasta de arquivos da Fluxo”',
      'campanha-onboarding',
      1,
    ],
  ],
});
