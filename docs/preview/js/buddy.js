// Buddy: acompanhamento individual do trainee (PRD, BUD-01 a BUD-08).
// O buddy é um Membro de fora da leva e tem uma só função nela (LEV-08). No sistema continua sendo só Membro.
// Depende de onboarding.js (CAMP, lvLog, avisa e os helpers de tela); carrega depois dele.

const BUD_ASSUNTOS = [
  'Conversa de acompanhamento',
  'Entrega',
  'Presença',
  'Adaptação à equipe',
  'Desenvolvimento e aprendizado',
  'Outro',
];

// Dois Membros que acompanham trainees: o "Ver como" mostra a Bruna; o Davi só recebe avisos
P.bruna = {
  n: 'Bruna Tavares',
  c: 'ACE',
  cg: 'Consultora',
  r: 'Membro',
  ac: 'há 1 h',
  st: 'Ativo',
  pts: 120,
  t: ['Atendimento'],
};
P.davi = {
  n: 'Davi Moura',
  c: 'PRO',
  cg: 'Consultor',
  r: 'Membro',
  ac: 'ontem',
  st: 'Ativo',
  pts: 95,
  t: ['Processos'],
};

// Cada trainee tem 1 buddy, e um buddy acompanha vários. As anotações são só do buddy que escreveu.
CAMP.bud = {
  julia: 'bruna',
  'Caio Mendes': 'bruna',
  larissa: 'davi',
  'Nina Paes': 'davi',
  'Otávio Reis': 'davi',
};
CAMP.notas = {
  bruna: {
    julia: [
      {
        id: 'n1',
        d: '2026-12-17',
        a: 'Conversa de acompanhamento',
        t: 'Primeira conversa. Está se adaptando bem ao ritmo dos encontros e pediu mais exemplos de projetos reais.',
      },
    ],
  },
  davi: {
    'Otávio Reis': [
      {
        id: 'n2',
        d: '2026-12-19',
        a: 'Presença',
        t: 'Combinamos de rever o horário dos encontros, que coincide com outra atividade dele.',
      },
    ],
  },
};

const ehBuddy = (k) => Object.values(CAMP.bud).includes(k),
  seusTrainees = (b) =>
    CAMP.ps.filter((k) => CAMP.bud[k] === b).sort((x, y) => per(x).n.localeCompare(per(y).n)),
  // Situação da entrega para um trainee: entregue, atrasada, pendente ou em breve
  budSt = (k, t) => {
    if (CAMP.ent[k]?.[t.id]) return 'en';
    const e = by(CAMP.ev, t.ev);
    return t.pz < HOJE ? 'at' : e && e.d > HOJE ? 'fu' : 'pe';
  },
  // Avisos do buddy: cada buddy recebe um só, mesmo que dois trainees dele estejam no mesmo grupo
  avisaEnvio = (ks, titulo) => {
    const porBuddy = {};
    ks.forEach((k) => {
      const b = CAMP.bud[k];
      if (b) (porBuddy[b] ||= []).push(k);
    });
    Object.entries(porBuddy).forEach(([b, L]) =>
      avisa(b, `${nomes(L)} ${L.length > 1 ? 'enviaram' : 'enviou'} a entrega “${titulo}”`),
    );
  },
  avisaBuddy = (k, txt) => avisa(CAMP.bud[k] || CAMP.resp, txt),
  // Entregas atrasadas dos trainees de um buddy, para os avisos de exemplo
  budAtrasos = (b) =>
    seusTrainees(b).flatMap((k) =>
      CAMP.fix
        .filter((t) => budSt(k, t) === 'at')
        .map((t) => `${per(k).n} está com a entrega “${t.t}” atrasada`),
    );

// Quem pode ser buddy: Membro ativo de qualquer Coordenação, de fora da leva e que não cuida dela (LEV-08)
const budCand = () =>
  Object.entries(P).filter(([k, p]) => p.st === 'Ativo' && !CAMP.ps.includes(k) && k !== CAMP.resp);

// Entregas dos trainees do buddy, só leitura (BUD-03)
const lvFixBud = () => {
  const M = seusTrainees(ME),
    T = [...CAMP.fix].sort((a, b) => a.pz.localeCompare(b.pz));
  if (!M.length) return '<p class="t2">Nenhum trainee foi atribuído a você ainda.</p>';
  return `<div class="st16"><p class="sm t2">Só leitura. Aqui estão as entregas dos trainees que você acompanha.</p>${T.map(
    (t) => {
      const e = by(CAMP.ev, t.ev);
      return `<section class="card"><header><h2>${esc(t.t)}</h2>${t.g ? bg('Em grupo', 'in') : ''}<span class="end sm t2">${esc(e.t)}, prazo ${dm(t.pz).slice(0, 5)}</span></header>${M.map(
        (k) => {
          const a = CAMP.ent[k]?.[t.id];
          return `<div class="li">${av(k, 'u u-' + per(k).c)}<span class="gr"><b>${esc(per(k).n)}</b>${
            a
              ? `<span class="sm t2" style="display:block">${ic('link', 's')} ${lvLink(a.url, 'Abrir entrega')}, ${a.q}${a.gr ? `, em grupo com ${esc(nomes(a.gr.filter((x) => x !== k)))}` : ''}</span>${a.com ? `<span style="display:block">${esc(a.com)}</span>` : ''}`
              : ''
          }</span>${fixBg(budSt(k, t), 0)}</div>`;
        },
      ).join('')}</section>`;
    },
  ).join('')}</div>`;
};

// Situação de cada encontro que já teve chamada (BUD-04): só faltas e presença, sem pontos nem desconto
const budPres = (k) =>
  feitos()
    .filter((e) => CAMP.pres[e.id])
    .map((e) => {
      const s = CAMP.pres[e.id][k];
      return `<span class="row" style="gap:6px">${dm(e.d).slice(0, 5)} ${s === 'F' ? bg('Falta', 'lar') : s === 'J' ? bg('Justificada') : bg('Presente', 'ok')}</span>`;
    })
    .join('');

const budCard = (k) => {
  const L = CAMP.fix.filter((t) => budSt(k, t) !== 'fu'),
    n = (s) => L.filter((t) => budSt(k, t) === s).length,
    px = evs().find((e) => e.d >= HOJE),
    notas = [...(CAMP.notas[ME]?.[k] || [])].sort((a, b) => b.d.localeCompare(a.d));
  return `<section class="card"><header>${av(k, 'u u-' + per(k).c)}<h2>${esc(per(k).n)}</h2><span class="end">${bt('Novo check-in', `bd-ci:${esc(k)}:novo`, 'o p', 'plus')}</span></header>
  <div class="row wr" style="gap:24px"><div><p class="sm t2">Entregas</p><p class="b">${pl(n('en'), 'entregue', 'entregues')}, ${pl(n('pe'), 'pendente', 'pendentes')}, ${pl(n('at'), 'atrasada', 'atrasadas')}</p></div><div><p class="sm t2">Faltas não justificadas</p><p class="b">${lvFaltas(k)}${lvJust(k) ? ` (mais ${pl(lvJust(k), 'justificada', 'justificadas')})` : ''}</p></div><div><p class="sm t2">Próximo encontro</p><p class="b">${px ? `${esc(px.t)}, ${dm(px.d).slice(0, 5)}` : 'Nenhum marcado'}</p></div></div>
  <h3 style="font-size:16px;margin:16px 0 8px">Presença nos encontros</h3><div class="row wr" style="gap:16px">${budPres(k) || '<span class="t2">Nenhuma chamada feita ainda.</span>'}</div>
  <h3 style="font-size:16px;margin:16px 0 8px">Check-ins</h3>${
    notas
      .map(
        (x) =>
          `<div class="li"><span class="gr"><span class="sm t2">${dm(x.d)}</span> ${bg(esc(x.a), 'in')}<span style="display:block;margin-top:4px">${esc(x.t)}</span></span>${ib('pencil', 'Editar o check-in', `bd-ci:${esc(k)}:${x.id}`)}${ib('trash-2', 'Apagar o check-in', `bd-ci-rm:${esc(k)}:${x.id}`)}</div>`,
      )
      .join('') || '<p class="t2">Nenhum check-in ainda.</p>'
  }</section>`;
};

const lvBudAcomp = () => {
  const M = seusTrainees(ME);
  return `<div class="st16">${alertBox('<b>Acompanhamento confidencial.</b> Só você vê o que escreve aqui. O trainee sabe que você o acompanha, mas não vê os check-ins. O Admin de onboarding também não.', 'in', 'shield-check')}${M.map(budCard).join('') || '<p class="t2">Nenhum trainee foi atribuído a você ainda.</p>'}</div>`;
};

// Cartão da Home do buddy
const budHome = () =>
  `<section class="card"><header><h2>Acompanhamento</h2><a class="lk end" href="#campanha-onboarding">Abrir o onboarding</a></header><p>Você acompanha <b>${pl(seusTrainees(ME).length, 'trainee', 'trainees')}</b> em ${esc(CAMP.n)}: cronograma, entregas e faltas deles, e os seus check-ins.</p></section>`;

// Painel do Admin de onboarding: quem acompanha quem (BUD-02). O Admin não vê os check-ins.
const lvBudTab = () => {
  const T = [...CAMP.ps].sort((a, b) => per(a).n.localeCompare(per(b).n)),
    B = [...new Set(Object.values(CAMP.bud))].sort((a, b) => per(a).n.localeCompare(per(b).n)),
    sem = T.filter((k) => !CAMP.bud[k]).length;
  return `<div class="st16"><section class="card flush"><header><h2>Trainees e buddies</h2>${sem ? bg(`${pl(sem, 'trainee sem buddy', 'trainees sem buddy')}`, 'lar', 'clock') : bg('Todos com buddy', 'ok', 'check')}</header>${table(
    'Trainees e buddies',
    [['Trainee'], ['Buddy'], ['']],
    T.map((k) => [
      `<div class="row">${av(k, 'x')}${esc(per(k).n)}</div>`,
      CAMP.bud[k]
        ? `<div class="row">${av(CAMP.bud[k], 'x')}${esc(per(CAMP.bud[k]).n)}<span class="sm t2">, ${per(CAMP.bud[k]).c}</span></div>`
        : bg('Sem buddy', 'lar'),
      bt(CAMP.bud[k] ? 'Trocar' : 'Designar', `bd-set:${esc(k)}`, 'o p', 'user-check'),
    ]),
  )}</section><section class="card flush"><header><h2>Buddies</h2></header>${table(
    'Buddies',
    [['Buddy'], ['Coordenação'], ['Trainees'], ['Quantidade', 'num']],
    B.map((b) => [
      `<div class="row">${av(b, 'x')}${esc(per(b).n)}</div>`,
      per(b).c,
      esc(nomes(seusTrainees(b))),
      seusTrainees(b).length,
    ]),
  )}</section><p class="sm t2">O buddy não é requisito para criar nem iniciar a leva: designe depois. Cada pessoa tem uma só função na leva, e o buddy é sempre alguém de fora dela. Enquanto um trainee não tem buddy, os avisos de atraso e de 3ª falta dele vêm para você. Os check-ins são só do buddy: você não os vê, e quem assume um trainee não vê os do buddy anterior.</p></div>`;
};

const budSet = (k, re) => {
  if (!campEdita()) return toast('Só quem cuida do onboarding designa o buddy.', null, 1);
  const atual = CAMP.bud[k],
    L = budCand().map(([b, p]) => [
      b,
      `${p.n}, ${p.cg} da ${p.c} (${pl(seusTrainees(b).length, 'trainee', 'trainees')})`,
    ]);
  modal(
    `${atual ? 'Trocar' : 'Designar'} o buddy de ${esc(per(k).n)}`,
    `<div class="st12">${field('bd-b', 'Buddy', sel('bd-b', 'Buddy', [['', 'Escolha o buddy'], ...L], atual || ''), 'Alguém de fora da leva, de qualquer Coordenação.')}${atual ? '<p class="sm t2">Os check-ins do buddy anterior ficam só com ele: o novo buddy não os vê.</p>' : ''}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">${atual ? 'Trocar o buddy' : 'Designar o buddy'}</button>`,
    {
      ok: () => {
        if (
          !need([
            [
              'bd-b',
              'Escolha o buddy.',
              (v) => !!v && budCand().some(([b]) => b === v) && v !== atual,
            ],
          ])
        )
          return false;
        const b = $('#bd-b').value;
        CAMP.bud[k] = b;
        lvLog(atual ? 'Trocou o buddy' : 'Designou o buddy', `${per(k).n}: ${per(b).n}`);
        re();
        toast(atual ? 'Buddy trocado' : 'Buddy designado');
        return true;
      },
    },
  );
};

// Check-in: data, assunto da lista e nota curta. O registro do log não leva o conteúdo (BUD-06)
const budCheckin = (k, id, re) => {
  if (CAMP.bud[k] !== ME)
    return toast('Esta pessoa não está entre as que você acompanha.', null, 1);
  const L = ((CAMP.notas[ME] ||= {})[k] ||= []),
    n = L.find((x) => x.id === id) || { d: HOJE, a: BUD_ASSUNTOS[0], t: '' };
  modal(
    `${id === 'novo' ? 'Novo check-in' : 'Editar check-in'}: ${esc(per(k).n)}`,
    `<div class="st12">${alertBox('<b>Só você vê esta anotação.</b> Não escreva dado de saúde, família, religião, orientação sexual ou outro dado sensível.', 'in', 'shield-check')}${field('ck-d', 'Data', `<input id="ck-d" type="date" value="${n.d}" max="${HOJE}">`)}${field('ck-a', 'Assunto', sel('ck-a', 'Assunto', BUD_ASSUNTOS, n.a))}${field('ck-t', 'Nota', `<textarea id="ck-t" maxlength="1000">${esc(n.t)}</textarea>`, 'Até 1.000 caracteres.')}</div>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt" value="ok">Salvar o check-in</button>`,
    {
      ok: () => {
        if (
          !need([
            ['ck-d', 'Escolha a data, até hoje.', (v) => !!v && v <= HOJE],
            [
              'ck-t',
              'Escreva a nota, com até 1.000 caracteres.',
              (v) => !!v.trim() && v.length <= 1000,
            ],
          ])
        )
          return false;
        const x = { d: $('#ck-d').value, a: $('#ck-a').value, t: $('#ck-t').value.trim() },
          novo = id === 'novo';
        novo
          ? L.push({ id: 'n' + Date.now(), ...x })
          : Object.assign(
              L.find((y) => y.id === id),
              x,
            );
        lvLog(
          novo ? 'Registrou um check-in' : 'Corrigiu um check-in',
          `Acompanhamento de ${per(k).n}`,
        );
        re();
        toast('Check-in salvo');
        return true;
      },
    },
  );
};

const budAcoes = (re) => ({
  'bd-set': ([k]) => budSet(k, re),
  'bd-ci': ([k, id]) => budCheckin(k, id, re),
  'bd-ci-rm': ([k, id]) => {
    if (CAMP.bud[k] !== ME)
      return toast('Esta pessoa não está entre as que você acompanha.', null, 1);
    ask(
      'Apagar o check-in?',
      'O check-in sai do seu acompanhamento. Isso não tem volta.',
      'Apagar',
      () => {
        const L = CAMP.notas[ME]?.[k] || [];
        CAMP.notas[ME][k] = L.filter((x) => x.id !== id);
        lvLog('Apagou um check-in', `Acompanhamento de ${per(k).n}`);
        re();
        toast('Check-in apagado');
      },
    );
  },
});

// "Ver como" Buddy (a Bruna) e a sessão do Davi, que só recebe avisos
SES.buddy = novaSessao('bruna', {
  follow: new Set(['ACE']),
  noti: budAtrasos('bruna')
    .slice(0, 2)
    .map((t) => ['Onboarding', t, 'campanha-onboarding', 1]),
});
SES.buddy2 = novaSessao('davi', {
  noti: budAtrasos('davi')
    .slice(0, 2)
    .map((t) => ['Onboarding', t, 'campanha-onboarding', 1]),
});
