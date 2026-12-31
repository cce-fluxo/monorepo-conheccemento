// Telas de Gestão, só para quem administra
const G = (t, l, o = {}) => band(t, l, { g: 1, ...o });
const KI = {
  Curso: 'graduation-cap',
  'Doc nova': 'file-plus-2',
  Sugestão: 'git-pull-request',
  Desafio: 'target',
};
const wait = (d) => (d ? `há ${pl(d, 'dia', 'dias')}` : 'hoje');

V.painel = () => {
  const done = S.log.slice(0, 5),
    sem = [148, 163, 171, 190, 204, 188, 221, 96],
    mx = Math.max(...sem);
  return (
    G('Painel do Admin', 'O que precisa de você agora nas cinco coordenações.', {
      ics: ['gauge', 'circle-check-big', 'users', 'plug'],
      seed: 7,
    }) +
    `<div class="wrap">${S.kill ? alertBox('<b>Acesso de IA desligado.</b> O túnel e o servidor MCP não respondem consultas.', 'er', 'power', `<span class="end">${bt('Abrir integrações', '#integracoes', 'o p')}</span>`) : ''}
  <div class="g4 k2">${kpi('Esperando aprovação', pend(), `${S.appr.filter((a) => a.d >= 3).length} há 3 dias ou mais`, { c: 'hot', h: '#aprovacoes' })}${kpi('Docs dentro da validade', Math.round(((DOCS.length - vencidas().length) / DOCS.length) * 100) + '%', `${vencidas().length} para revisar, meta 85%`, { h: '#curadoria' })}${kpi('Pessoas ativas no mês', '31', 'de 48 pessoas, 65%', { h: '#analytics' })}${kpi(
    'Externos matriculados',
    S.camp.filter((c) => c.st === 'Ativa').reduce((a, c) => a + c.f[0], 0),
    `em ${pl(S.camp.filter((c) => c.st === 'Ativa').length, 'campanha ativa', 'campanhas ativas')}`,
    { c: 'pk', h: '#campanhas' },
  )}</div>
  <div class="side"><div class="stack"><section class="card"><header><h2>Há mais tempo na fila</h2><a class="lk end" href="#aprovacoes">Ver todas</a></header>${
    [...S.appr]
      .sort((a, b) => b.d - a.d)
      .slice(0, 4)
      .map(
        (a) =>
          `<a class="li" href="#aprovacoes" data-a="appr-go:${a.id}">${tile(a.c)}<span class="gr"><span class="tt">${esc(a.t)}</span><span class="sm t2" style="display:block">${a.k}, ${per(a.by).n}</span></span><span class="sm nw ${a.d >= 3 ? 'er b' : ''}">${wait(a.d)}</span></a>`,
      )
      .join('') || empty('Fila em dia', 'Nenhum conteúdo espera aprovação.')
  }</section>
  <section class="card"><header><h2>Conteúdos abertos por semana</h2></header>${cols(sem, ['3/11', '10/11', '17/11', '24/11', '1/12', '8/12', '15/12', '22/12'], mx, 1)}<p class="sm t2" style="margin-top:12px">A semana de 22/12 está em andamento.</p></section></div>
  <div class="stack"><section class="card"><header><h2>Conteúdos por coordenação</h2></header><div style="--lw:48px">${CK.map(
    (k) => [
      k,
      DOCS.filter((d) => d.c === k).length +
        COURSES.filter((d) => d.c === k).length +
        PILLS.filter((d) => d.c === k).length,
    ],
  )
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => hbar(k, n, 12, n, HUE[k], `${COORDS[k].n}: ${n} conteúdos`))
    .join(
      '',
    )}</div></section><section class="card"><header><h2>Últimas ações</h2><a class="lk end" href="#auditoria">Ver auditoria</a></header>${done.map((l) => `<div class="li"><span class="gr"><span class="tt">${esc(l[2])}</span><span class="sm t2" style="display:block">${esc(l[3])}</span><span class="sm t2">${per(l[1]).n}, ${l[0]}</span></span></div>`).join('')}</section></div></div></div>`
  );
};
const cols = (v, l, mx, last) =>
  `<div class="col">${v.map((n, i) => `<div data-tip="Semana de ${l[i]}: ${n}${last && i === v.length - 1 ? ' até hoje' : ''}" tabindex="0"><span>${n}</span><i class="${last && i === v.length - 1 ? 'pt' : ''}" style="height:${(n / mx) * 84}%"></i></div>`).join('')}</div><div class="colx">${l.map((x) => `<span>${x}</span>`).join('')}</div>`;

V.aprovacoes = () => {
  const k = st('ak', 'Tudo'),
    c = st('ac', 'Todas'),
    L = S.appr
      .filter((a) => (k === 'Tudo' || a.k === k) && (c === 'Todas' || a.c === c))
      .sort((a, b) => b.d - a.d),
    cur = by(L, S.page.aid) || L[0];
  const kinds = [
    ['Tudo', 'Tudo'],
    ['Doc nova', 'Docs novas'],
    ['Curso', 'Cursos'],
    ['Sugestão', 'Sugestões'],
    ['Desafio', 'Desafios'],
  ].map(([v, l]) => [
    v,
    `${l} <span class="num">${S.appr.filter((a) => v === 'Tudo' || a.k === v).length}</span>`,
  ]);
  return (
    G('Aprovações', 'Docs, cursos, sugestões de edição e desafios em uma só fila.', {
      ics: ['circle-check-big', 'file-check', 'git-pull-request', 'target'],
      seed: 17,
    }) +
    `<div class="wrap"><div class="flt">${chips('ak', kinds, k)}<span class="end">${sel('f-ac', 'Coordenação', [['Todas', 'Todas as coordenações'], ...CK], c, 'data-s="ac"')}</span></div>${!L.length ? `<section class="card">${S.appr.length ? empty('Nada com esses filtros', 'Há itens de outros tipos ou coordenações na fila.', bt('Limpar filtros', 'aclear', 'o')) : empty('Fila em dia', 'Quando alguém enviar um conteúdo, ele aparece aqui.')}</section>` : `<div style="display:grid;gap:24px;align-items:start" class="apg"><section class="card flush" aria-label="Fila">${L.map((a) => `<button type="button" class="les u-${a.c}" style="border-radius:0;padding:14px 16px;border-bottom:1px solid var(--line)" ${a === cur ? 'aria-current="true"' : ''} data-a="appr:${a.id}">${tile(a.c)}<span class="gr"><span class="b" style="display:block">${esc(a.t)}</span><span class="sm t2">${a.k}, ${per(a.by).n}, <span class="${a.d >= 3 ? 'er b' : ''}">${wait(a.d)}</span></span></span></button>`).join('')}</section>${apprDetail(cur)}</div>`}</div>`
  );
};
const apprDetail = (a) => {
  const c = a.ref && by(COURSES, a.ref);
  const body = {
    Curso: () =>
      `<div class="u-${a.c}" style="border-radius:12px;overflow:hidden;height:200px">${cArt(c).replace('class="a"', 'style="width:100%;height:100%"')}</div><p>${c.d}</p><h3 class="b">Módulos</h3><ol class="st8">${c.m.map((m, i) => `<li class="row"><span class="av x">${i + 1}</span>${m}<span class="end sm t2">3 aulas</span></li>`).join('')}</ol><a class="lk" href="#curso-${c.id}">Assistir como aluno</a>`,
    'Doc nova': () =>
      `<div class="read" style="max-height:440px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:20px" tabindex="0" aria-label="Conteúdo da documentação">${docBody(a.b).replace(/id="s\d+"/g, '')}</div>`,
    Sugestão: () =>
      `<div class="diff"><div><b class="sm">Como está</b><p><del>${esc(a.o)}</del></p></div><div><b class="sm">Como fica</b><p><ins>${esc(a.w)}</ins></p></div></div><p class="sm t2">Basta a aprovação de uma pessoa: quem escreveu a doc, a liderança da ${a.c} ou o Admin.</p>`,
    Desafio: () =>
      `<blockquote style="margin:0;padding:20px;border-radius:12px;background:var(--hover)">${esc(a.x)}</blockquote><div class="row">${ic('link')}<span class="b">Link da entrega</span><span class="t2">exemplo.com/entrega</span></div><p class="sm t2">A aprovação libera o certificado de ${c.t}.</p>`,
  }[a.k]();
  return `<section class="card st16" aria-label="Detalhe"><div class="row wr">${bg(a.k, '', KI[a.k])}${cc(a.c)}<span class="end sm t2">Enviado ${wait(a.d)}</span></div><h2 style="font:800 36px/1.05 var(--disp)">${esc(a.t)}</h2><div class="row">${av(a.by)}<div><b>${per(a.by).n}</b><p class="sm t2">${esc(a.n)}</p></div></div>${body}<div class="row wr" style="border-top:1px solid var(--line);padding-top:16px">${bt({ Curso: 'Aprovar e publicar', 'Doc nova': 'Aprovar e publicar', Sugestão: 'Aprovar sugestão', Desafio: 'Aprovar desafio' }[a.k], 'ap-ok:' + a.id, '', 'check')}${bt('Pedir ajustes', 'ap-no:' + a.id, 'o')}</div></section>`;
};

V.curadoria = () => {
  const L = vencidas(),
    own = DOCS.filter((d) => d.own);
  return (
    G('Saúde da base', 'Docs que passaram da validade, foram sinalizadas ou ficaram sem dono.', {
      ics: ['shield-check', 'file-clock', 'flag'],
      seed: 28,
    }) +
    `<div class="wrap"><div class="g3">${kpi('Dentro da validade', Math.round(((DOCS.length - L.length) / DOCS.length) * 100) + '%', 'Meta proposta: 85%', { c: 'hot' })}${kpi('Para revisar agora', L.length, 'Vencidas ou sinalizadas')}${kpi('Vencem em 60 dias', DOCS.filter((d) => d.st === 'Verificada' && d.val.slice(3) === '02/2027').length, 'Quem escreveu recebe um aviso')}</div><section class="card flush"><header style="padding:24px 24px 0;margin:0"><h2>Para revisar</h2></header>${
      L.length
        ? table(
            'Docs para revisar',
            [['Documentação'], ['Motivo'], ['Responsável'], ['Validade'], ['', 'r']],
            L.map((d) => [
              `<a class="tt" href="#doc-${d.id}">${d.t}</a><div style="margin-top:4px">${cc(d.c)}</div>`,
              d.st === 'Vencida'
                ? bg('Validade vencida', 'er', 'clock')
                : bg(`${pl(d.flag || 1, 'sinalização', 'sinalizações')}`, 'wa', 'flag'),
              per(d.by).n,
              `<span class="num">${d.val}</span>`,
              `<span class="row wr" style="gap:8px">${bt('Confirmar', 'renew:' + d.id, 'p')}${bt('Atualizar', '#editor-' + d.id, 'o p')}${more(
                'Mais ações para ' + d.t,
                [
                  ['Pedir revisão a quem escreveu', 'remind:' + d.id, 'mail'],
                  ['Arquivar doc', 'arch:' + d.id, 'archive', 1],
                ],
              )}</span>`,
            ]),
          )
        : empty('Nada para revisar', 'Todas as docs estão dentro da validade.')
    }</section>${own.length ? `<section class="card"><header><h2>Docs de quem saiu</h2></header><p class="t2" style="margin-bottom:12px">Continuam publicadas e precisam de uma nova pessoa responsável.</p>${own.map((d) => `<div class="li">${tile(d.c)}<span class="gr"><a class="tt" href="#doc-${d.id}">${d.t}</a><span class="sm t2" style="display:block">Escrita por ${per(d.by).n}, conta desativada. Provisoriamente com você.</span></span>${bt('Transferir', 'transf:' + d.id, 'o p')}</div>`).join('')}</section>` : ''}</div>`
  );
};

// Conteúdos (CMS)
V.conteudos = () => {
  const tb = st('cm', 'formacoes'),
    T = {
      coord: () =>
        `<div class="stack">${CK.map((k) => `<section class="card row wr u-${k}">${tile(k, 'style="width:56px;height:56px;border-radius:14px"')}<div class="gr" style="min-width:200px"><h3 style="font-size:20px">${k}, ${COORDS[k].n}</h3><p class="sm t2">Liderança: ${COORDS[k].lid.map((l) => per(l).n).join(', ')}</p></div><span class="sm">${FORMS.filter((f) => f.c === k).length} formação, ${COURSES.filter((f) => f.c === k).length} cursos, ${DOCS.filter((f) => f.c === k).length} docs</span>${bt('Mudar liderança', 'lead:' + k, 'o p')}</section>`).join('')}</div>`,
      formacoes: () =>
        `<p class="t2">Arraste ou use as setas para mudar a ordem. O progresso de quem já começou não se perde.</p><div class="g2">${FORMS.map(
          (f) =>
            `<section class="card u-${f.c}"><header>${tile(f.c)}<h2>${esc(f.t)}</h2><span class="end">${bt('Adicionar curso', 'f-add:' + f.id, 'o p', 'plus')}</span></header><ol class="st8" data-drop="${f.id}">${f.cs
              .map((id, i) => {
                const c = by(COURSES, id);
                return `<li class="drag" draggable="true" data-i="${i}" data-f="${f.id}"><span class="hd">${ic('grip-vertical')}</span>${cArt(c)}<span class="gr"><a class="b" href="#montar-${c.id}" style="text-underline-offset:3px;line-height:20px;display:block">${c.t}</a><span class="sm t2">${c.h} h</span></span>${i ? ib('chevron-up', 'Subir ' + c.t, `f-mv:${f.id}:${i}:-1`) : ''}${i < f.cs.length - 1 ? ib('chevron-down', 'Descer ' + c.t, `f-mv:${f.id}:${i}:1`) : ''}${ib('x', 'Tirar da formação', `f-rm:${f.id}:${i}`)}</li>`;
              })
              .join('')}</ol></section>`,
        ).join('')}</div>`,
      cursos: () => {
        const c = st('cmc', 'Todas');
        const L = COURSES.filter((x) => c === 'Todas' || x.c === c);
        return `${chips('cmc', [['Todas', 'Todas'], ...CK.map((x) => [x, x])], c)}<section class="card flush">${table(
          'Cursos',
          [
            ['Curso'],
            ['Situação'],
            ['Quem pode ver'],
            ['Matrículas', 'r'],
            ['Conclusão', 'r'],
            ['', 'r'],
          ],
          L.map((x) => [
            `<div class="row"><span style="width:80px;border-radius:8px;overflow:hidden;line-height:0;flex:none">${cArt(x)}</span><div><a class="tt" href="#montar-${x.id}">${x.t}</a><div class="sm t2">${x.c}, ${per(x.ins).n}</div></div></div>`,
            stBadge(x.st),
            visB(x.vis),
            `<span class="num">${x.mat}</span>`,
            `<span class="num">${x.mat ? Math.round((x.fim / x.mat) * 100) : 0}%</span>`,
            more('Ações para ' + x.t, [
              ['Editar curso', '#montar-' + x.id, 'pencil'],
              ['Ver como aluno', '#curso-' + x.id, 'eye'],
              ...(x.st === 'Publicado'
                ? [
                    ['Criar campanha', 'camp-new:' + x.id, 'megaphone'],
                    ['Voltar para rascunho', 'c-st:' + x.id, 'eye-off', 1],
                  ]
                : []),
            ]),
          ]),
        )}</section>`;
      },
      pilulas: () =>
        `<section class="card flush">${table(
          'Pílulas',
          [['Pílula'], ['Coordenação'], ['Formato'], ['Duração'], ['', 'r']],
          PILLS.map((p, i) => [
            `<button type="button" class="lk" style="font-size:15px;text-align:left" data-a="pill:${p.id}">${esc(p.t)}</button>`,
            cc(p.c),
            p.k,
            p.m,
            ib('trash-2', 'Excluir pílula', 'p-rm:' + p.id),
          ]),
        )}</section>`,
      templates: () =>
        `<div class="g3">${TEMPL.slice(1)
          .map(
            (t, i) =>
              `<section class="card st12 ${t.c ? 'u-' + t.c : ''}"><div class="row">${t.c ? tile(t.c) : `<span class="tile" style="--c:var(--inverse);--on:var(--on-inverse)">${ic(t.ic)}</span>`}<h3 style="font-size:18px">${t.t}</h3></div><ul class="sm t2 st8">${t.b
                .filter((b) => b[0] === 'h')
                .map((b) => `<li>${b[1]}</li>`)
                .join(
                  '',
                )}</ul><div class="row"><span class="sm">${t.c ? `Só ${t.c}` : 'Todas as coordenações'}</span><span class="end">${bt('Usar', 'tpl-go:' + (i + 1), 'o p')}</span></div></section>`,
          )
          .join('')}</div>`,
    }[tb];
  const nw = {
    coord: ['', ''],
    formacoes: ['Criar formação', 'new:formacao'],
    cursos: ['Criar curso', '#montar'],
    pilulas: ['Criar pílula', 'new:pilula'],
    templates: ['', ''],
  }[tb];
  return (
    G('Conteúdos', 'Organize coordenações, formações, cursos, pílulas e templates.', {
      ics: ['layers', 'graduation-cap', 'lightbulb', 'file-text'],
      seed: 39,
      acts: nw[0] ? bt(nw[0], nw[1], '', 'plus') : '',
    }) +
    tabs(
      'cm',
      [
        ['formacoes', 'Formações'],
        ['cursos', 'Cursos'],
        ['pilulas', 'Pílulas'],
        ['templates', 'Templates'],
        ['coord', 'Coordenações'],
      ],
      tb,
    ) +
    `<div class="wrap">${T()}</div>`
  );
};
V.montar = (id) => {
  const c = id && by(COURSES, id);
  if (id && !c) return V.nada();
  if (!S.mods || S.mods.id !== (id || 0))
    S.mods = {
      id: id || 0,
      t: c?.t || '',
      c: c?.c || '',
      lv: c?.lv || 'Iniciante',
      d: c?.d || '',
      des: !!c?.des,
      nota: 2,
      m: c
        ? c.m.map((m, i) => [
            m,
            lessons(c)
              .filter((l) => l[0] === i)
              .map((l) => [l[1], l[2], l[3]]),
          ])
        : [['Módulo 1', [['Primeira aula', 'Vídeo']]]],
    };
  const M = S.mods;
  return `<div class="wrap"><div class="row wr"><div class="gr">${crumb([['Conteúdos', '#conteudos'], ['Cursos', '#conteudos'], [c ? c.t : 'Novo curso']])}<h1 tabindex="-1" style="font:900 48px/1 var(--disp);text-transform:uppercase">${c ? 'Editar curso' : 'Novo curso'}</h1></div>${c ? bt('Ver como aluno', '#curso-' + c.id, 'g', 'eye') : ''}${bt('Salvar rascunho', 'm-save', 'o')}${bt(c?.st === 'Publicado' ? 'Publicar alterações' : 'Publicar curso', 'm-pub', '')}</div><div class="side"><div class="stack">${M.m.map(([m, ls], i) => `<section class="card st12"><div class="row"><span class="av">${i + 1}</span><label class="vh" for="mm${i}">Nome do módulo ${i + 1}</label><input id="mm${i}" type="text" value="${esc(m)}" data-m="${i}" style="font-weight:700;font-size:18px">${i ? ib('chevron-up', 'Subir módulo', 'm-up:' + i) : ''}${M.m.length > 1 ? ib('trash-2', 'Remover módulo', 'm-rm:' + i) : ''}</div>${ls.map(([t, k], j) => `<div class="row" style="padding-left:52px">${ic({ Vídeo: 'video', Texto: 'file-text' }[k])}<label class="vh" for="ml${i}-${j}">Nome da aula</label><input id="ml${i}-${j}" type="text" value="${esc(t)}" data-l="${i}:${j}"><span class="sm t2" style="width:48px">${k}</span>${ib('pencil', 'Detalhes da aula ' + (j + 1), `l-ed:${i}:${j}`)}${ib('x', 'Remover aula', `l-rm:${i}:${j}`)}</div>`).join('')}<div class="row wr" style="padding-left:52px">${bt('Aula em vídeo', `l-add:${i}:Vídeo`, 'o p', 'plus')}${bt('Aula em texto', `l-add:${i}:Texto`, 'o p', 'plus')}</div></section>`).join('')}<div>${bt('Adicionar módulo', 'm-add', 'o', 'plus')}</div><section class="card st16"><div class="row">${ic('circle-help')}<h2 style="font-size:20px">Conclusão do curso</h2></div>${field(
    'm-nota',
    'Acertos mínimos no quiz',
    sel(
      'm-nota',
      'Acertos mínimos',
      [
        ['1', '1 de 3'],
        ['2', '2 de 3'],
        ['3', '3 de 3'],
      ],
      String(M.nota),
      'data-mk="nota"',
    ),
  )}<button type="button" role="switch" aria-checked="${M.des}" class="row" data-a="m-des" style="background:none;border:0;padding:0;text-align:left"><span><b>Pedir desafio prático</b><span class="sm t2" style="display:block">O certificado só sai depois da avaliação.</span></span><span class="sw"></span></button></section></div><aside class="card st16">${M.c ? `<div style="border-radius:12px;overflow:hidden;line-height:0">${c ? cArt(c) : art(M.c, 90)}</div>` : ''}${field('m-t', 'Nome do curso', `<input id="m-t" type="text" value="${esc(M.t)}" data-mk="t" placeholder="Ex.: Introdução ao Python">`)}${field('m-c', 'Coordenação responsável', sel('m-c', 'Coordenação', [['', 'Escolha'], ...CK], M.c, `data-mk="c" ${c ? 'disabled' : ''}`))}${field('m-lv', 'Nível', sel('m-lv', 'Nível', ['Iniciante', 'Intermediário', 'Avançado'], M.lv, 'data-mk="lv"'))}${field('m-d', 'Descrição', `<textarea id="m-d" data-mk="d" placeholder="O que a pessoa vai conseguir fazer no fim">${esc(M.d)}</textarea>`)}</aside></div></div>`;
};

// Pessoas e papéis
const ROLES = ['Membro', 'Instrutor', 'Líder', 'Admin'];
const MTX = [
  ['Acessar o curso liberado por campanha', 1, 1, 1, 1, 1],
  ['Acessar formações, cursos e docs internos', 0, 1, 1, 1, 1],
  ['Criar docs e editar as próprias', 0, 1, 1, 1, 1],
  ['Sugerir edição em docs de outras pessoas', 0, 1, 1, 1, 1],
  ['Aprovar docs novas', 0, 0, 0, 'Na sua área', 1],
  ['Aprovar sugestões de edição', 0, 'Nas próprias docs', 'Nas próprias docs', 'Na sua área', 1],
  ['Criar cursos, aulas e quizzes', 0, 0, 'Como rascunho', 'Na sua área', 1],
  ['Publicar cursos e formações', 0, 0, 0, 'Na sua área', 1],
  ['Enviar desafios práticos', 'Nos cursos liberados', 1, 1, 1, 1],
  ['Avaliar desafios práticos', 0, 0, 'Nos seus cursos', 'Na sua área', 1],
  ['Gerenciar coordenações e papéis', 0, 0, 0, 0, 1],
  ['Criar e gerenciar campanhas externas', 0, 0, 0, 'Na sua área', 1],
];
V.pessoas = () => {
  const tb = st('pe', 'int'),
    c = st('pec', 'Todas'),
    r = st('per', 'Todos'),
    q = st('peq', '');
  const T = {
    int: () => {
      const L = Object.entries(P)
        .filter(
          ([, p]) =>
            (c === 'Todas' || p.c === c) &&
            (r === 'Todos' || p.r === r) &&
            (!q || norm(p.n).includes(norm(q))),
        )
        .sort((a, b) => a[1].n.localeCompare(b[1].n));
      return `${alertBox('Nome, coordenação e situação vêm do login da Fluxo. Aqui você define só o papel na plataforma.')}<div class="flt"><form class="sr" data-f="peq">${ic('search')}<label class="vh" for="peq">Buscar pessoa</label><input id="peq" type="search" value="${esc(q)}" placeholder="Buscar por nome" data-live="peq"></form>${chips('pec', [['Todas', 'Todas'], ...CK.map((x) => [x, x])], c)}${sel('f-per', 'Papel', [['Todos', 'Todos os papéis'], ...ROLES], r, 'data-s="per"')}</div><section class="card flush">${
        L.length
          ? table(
              'Pessoas internas',
              [['Pessoa'], ['Coordenação'], ['Papel'], ['Situação'], ['Último acesso'], ['', 'r']],
              L.map(([k, p]) => [
                `<div class="row">${av(k)}<div><b>${p.n}</b><div class="sm t2">${p.cg}</div></div></div>`,
                cc(p.c),
                bg(p.r, p.r === 'Admin' ? 'br' : ''),
                stBadge(p.st),
                p.ac,
                k === ME
                  ? '<span class="sm t2">Você</span>'
                  : more(
                      'Ações para ' + p.n,
                      p.st === 'Ativo'
                        ? [
                            ['Mudar papel', 'role:' + k, 'key'],
                            ['Ver o que publicou', 'q:' + p.t[0], 'file-text'],
                          ]
                        : [['Transferir docs', '#curadoria', 'file-text']],
                    ),
              ]),
            )
          : empty(
              'Ninguém com esses filtros',
              'Tente outro nome, papel ou coordenação.',
              bt('Limpar filtros', 'peclear', 'o'),
            )
      }</section>`;
    },
    ext: () =>
      `${alertBox('Externos veem só o curso da campanha. A coordenação abaixo é um interesse informado no cadastro e não abre nenhum conteúdo.')}<section class="card flush">${table(
        'Pessoas externas',
        [
          ['Pessoa'],
          ['Interesse'],
          ['Campanha'],
          ['Progresso'],
          ['Acesso até'],
          ['Situação'],
          ['', 'r'],
        ],
        S.ext.map((e, i) => [
          `<b>${e.n}</b>`,
          e.c,
          `<a href="#campanha-${e.k}">${by(S.camp, e.k).t}</a>`,
          `<span class="num">${e.p}%</span>`,
          e.ex,
          stBadge(e.st),
          more('Ações para ' + e.n, [
            e.st === 'Ativo'
              ? ['Revogar acesso', 'ext-rev:' + i, 'user-x', 1]
              : ['Devolver acesso', 'ext-back:' + i, 'user-check'],
            ['Excluir dados pessoais', 'ext-del:' + i, 'trash-2', 1],
          ]),
        ]),
      )}</section>`,
    mat: () =>
      `<section class="card flush">${`<div class="tw"><table class="mtx" style="min-width:860px"><caption class="vh">Permissões por papel</caption><thead><tr><th scope="col">Ação</th>${['Externo', 'Membro', 'Instrutor', 'Líder ou curador', 'Admin'].map((h) => `<th scope="col" class="cn">${h}</th>`).join('')}</tr></thead><tbody>${MTX.map(
        (m) =>
          `<tr><th scope="row" style="white-space:normal;font-size:15px;color:var(--ink)">${m[0]}</th>${m
            .slice(1)
            .map(
              (v) =>
                `<td class="cn">${v === 1 ? `<span style="color:var(--ok)">${ic('check')}</span><span class="vh">Sim</span>` : v === 0 ? '<span class="t2">Não</span>' : bg(v, 'wa')}</td>`,
            )
            .join('')}</tr>`,
      ).join('')}</tbody></table></div>`}</section>`,
  }[tb];
  return (
    G('Pessoas e papéis', '48 pessoas internas na Fluxo. O protótipo mostra uma amostra.', {
      ics: ['users', 'key', 'lock'],
      seed: 46,
    }) +
    tabs(
      'pe',
      [
        ['int', 'Internas'],
        ['ext', 'Externas'],
        ['mat', 'Papéis e permissões'],
      ],
      tb,
    ) +
    `<div class="wrap">${T()}</div>`
  );
};

// Campanhas
V.campanhas = () =>
  G('Campanhas externas', 'Abra um curso para fora da Fluxo com link, vagas e prazo.', {
    ics: ['megaphone', 'globe', 'ticket'],
    seed: 58,
    acts:
      bt('Criar campanha', 'camp-new', '', 'plus') +
      bt('Ver como visitante', '#ver-visitante', 'g', 'eye'),
  }) +
  `<div class="wrap"><div class="g3">${S.camp
    .map((c) => {
      const k = by(COURSES, c.cur);
      return `<a class="cv u-${k.c}" href="#campanha-${c.id}"><div class="im">${cArt(k)}<span class="tag">${stBadge(c.st)}</span></div><div class="bd"><h3>${esc(c.t)}</h3><p class="sm t2">${k.t}, ${k.c}</p><div class="st8" style="margin-top:8px;--pc:var(--c)"><div class="row sm"><b class="num">${c.f[0]} de ${c.vag} vagas</b><span class="end t2">até ${c.fim}</span></div>${bar(Math.round((c.f[0] / c.vag) * 100), 'Vagas ocupadas')}</div></div></a>`;
    })
    .join(
      '',
    )}</div><section class="card"><header><h2>Conclusão por campanha</h2><span class="end sm t2">Concluíram, entre quem começou, meta proposta 25%</span></header><div style="--lw:260px">${S.camp
    .filter((c) => c.f[1])
    .map((c) => {
      const v = Math.round((c.f[2] / c.f[1]) * 100);
      return hbar(
        esc(c.t),
        v,
        100,
        v + '%',
        'var(--brand)',
        `${c.f[2]} de ${c.f[1]} pessoas concluíram`,
      );
    })
    .join('')}</div></section></div>`;
V.campanha = (id) => {
  const c = by(S.camp, id);
  if (!c) return V.nada();
  const k = by(COURSES, c.cur),
    on = c.st === 'Ativa',
    ex = S.ext.map((e, i) => [e, i]).filter(([e]) => e.k === id),
    nm = ['Cadastros', 'Começaram', 'Concluíram', 'Certificados'];
  return (
    band(esc(c.t), `Curso ${k.t}`, {
      c: `u u-${k.c}`,
      crumb: [['Campanhas', '#campanhas'], [esc(c.t)]],
      acts: on
        ? `${bt('Copiar link', 'copy', 'w', 'link').replace('data-a', `data-c="fluxo.exemplo/c/${c.cod}" data-a`)}${bt('Encerrar campanha', 'camp-end:' + id, 'g')}`
        : '',
      art: `<div class="art">${cArt(k)}</div>`,
    }) +
    `<div class="wrap u-${k.c}"><div class="side"><div class="stack"><section class="card"><header><h2>Do cadastro ao certificado</h2></header><div style="--lw:120px">${c.f.map((v, i) => hbar(nm[i], v, Math.max(1, c.f[0]), v, 'var(--c)', i ? `${Math.round((v / Math.max(1, c.f[0])) * 100)}% dos cadastros` : 'Total de cadastros')).join('')}</div></section><section class="card flush"><header style="padding:24px 24px 0;margin:0"><h2>Pessoas inscritas</h2><span class="end sm t2">Amostra</span></header>${
      ex.length
        ? table(
            'Inscritos',
            [['Pessoa'], ['Progresso'], ['Acesso até'], ['Situação'], ['', 'r']],
            ex.map(([e, i]) => [
              `<b>${e.n}</b>`,
              e.p + '%',
              e.ex,
              stBadge(e.st),
              e.st === 'Ativo'
                ? bt('Revogar', 'ext-rev:' + i, 'o p')
                : bt('Devolver', 'ext-back:' + i, 'o p'),
            ]),
          )
        : empty(
            'Ninguém se inscreveu ainda',
            'Divulgue o link para receber os primeiros cadastros.',
          )
    }</section></div><div class="stack"><section class="card st12"><div class="row"><h2 class="b">Regras de acesso</h2><span class="end">${stBadge(c.st)}</span></div><dl class="st12">${[
      ['Código', `<b style="font:800 28px/1 var(--disp)">${esc(c.cod)}</b>`],
      ['Período', `${c.ini} a ${c.fim}`],
      ['Vagas', `${c.f[0]} de ${c.vag}`],
      ['Validade do acesso', c.val],
      ['Criada por', per(c.by).n],
    ]
      .map(([a, b]) => `<div><dt class="sm t2">${a}</dt><dd>${b}</dd></div>`)
      .join(
        '',
      )}</dl>${on ? bt('Aumentar vagas', 'camp-vag:' + id, 'o p') : ''}</section>${c.or.length ? `<section class="card"><h2 class="b" style="margin-bottom:12px">De onde vieram</h2><div style="--lw:110px">${c.or.map(([o, n]) => hbar(o, n, c.or[0][1], n, '#5580aa', `${n} cadastros`)).join('')}</div></section>` : ''}</div></div></div>`
  );
};
// Visitante: só o curso liberado e os certificados
const topoV = (on) =>
  `<header class="vtop"><div class="tn"><a class="lg" href="#portal-externo">${skull()}${NOME}</a><nav aria-label="Principal"><a class="mi" href="#portal-externo" ${on === 0 ? 'aria-current="page"' : ''}>Meu curso</a><a class="mi" href="#certificados" ${on === 1 ? 'aria-current="page"' : ''}>Certificados</a></nav><div class="tr">${av(ME, 'x')}<span class="sm b nw vnm">${esc(ME)}</span><a class="ib" href="#entrar" aria-label="Sair" data-tip="Sair">${ic('log-out')}</a></div></div></header>`;
V['portal-externo'] = () => {
  const e = S.ext.find((x) => x.n === ME);
  return (
    topoV(0) +
    (e?.st === 'Revogado'
      ? negado(
          'O seu acesso a este curso terminou',
          'Os certificados que você já recebeu continuam disponíveis.',
          bt('Ver certificados', '#certificados'),
        )
      : V.curso(S.vis.cur, 1))
  );
};
V.certificados = () => {
  const k = 'x-' + S.vis.cur,
    c = by(COURSES, S.vis.cur),
    p = prog(c, k),
    fim = S.ext.find((x) => x.n === ME)?.st === 'Revogado';
  return (
    topoV(1) +
    band(
      'Certificados',
      p === 100
        ? 'Baixe ou compartilhe quando quiser.'
        : 'O certificado aparece aqui quando você terminar o curso.',
      { ics: ['award', 'graduation-cap', 'check'], seed: 27 },
    ) +
    `<div class="wrap u-${c.c}" style="--pc:var(--c)"><section class="card flush cgrid"><span class="ctm">${cArt(c)}</span><div class="st12" style="padding:24px"><h2 style="font-size:24px;line-height:30px">${esc(c.t)}</h2>${p === 100 ? `<p>Curso concluído, com ${c.h} horas.</p><div>${bt('Ver certificado', 'cert:' + k, '', 'award')}</div>` : `<div style="max-width:420px" class="st8">${bar(p)}<p>${nFeitas(k)} de ${lessons(c).length} aulas concluídas. ${c.des ? 'Falta também ter o desafio aprovado.' : ''}</p></div>${fim ? '' : `<div>${bt('Continuar curso', aulaH(k), '', 'play')}</div>`}`}</div></section></div>`
  );
};

// Analytics
V.analytics = () => {
  const tb = st('an', 'uso'),
    ses = [18, 22, 25, 24, 29, 31];
  const T = {
    uso: () =>
      `<div class="g4 k2">${kpi('Pessoas ativas em dezembro', '31', '65% de 48 pessoas, mês parcial', { c: 'hot' })}${kpi('Buscas que abriram conteúdo', '68%', '2 pontos abaixo da meta de 70%')}${kpi('Docs publicadas', DOCS.length, 'nas cinco coordenações')}${kpi(
        'Cursos concluídos',
        COURSES.reduce((a, c) => a + c.fim, 0),
        `de ${COURSES.reduce((a, c) => a + c.mat, 0)} matrículas`,
      )}</div><div class="g2"><section class="card"><header><h2>Pessoas ativas por mês</h2></header>${cols(ses, ['jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'], 36, 1).replace(/Semana de/g, 'Mês de')}<p class="sm t2" style="margin-top:12px">Dezembro ainda não terminou.</p></section><section class="card"><header><h2>Quem usa, por coordenação</h2></header><div style="--lw:48px">${[
        ['CCE', 83],
        ['PRO', 73],
        ['QAB', 57],
        ['ACE', 60],
        ['MNP', 38],
      ]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => hbar(k, v, 100, v + '%', HUE[k], `${COORDS[k].n}: ${v}% ativos no mês`))
        .join(
          '',
        )}</div><p class="sm t2" style="margin-top:12px">Pessoas ativas no mês sobre o total da coordenação.</p></section></div>`,
    form: () =>
      `<section class="card"><header><h2>Progresso por formação</h2></header><div style="--lw:240px">${[
        ...FORMS,
      ]
        .sort((a, b) => b.pr - a.pr)
        .map((f) =>
          hbar(
            `${esc(f.t)}, ${f.c}`,
            f.pr,
            100,
            f.pr + '%',
            HUE[f.c],
            `${f.mat} pessoas matriculadas`,
          ),
        )
        .join(
          '',
        )}</div></section><section class="card flush"><header style="padding:24px 24px 0;margin:0"><h2>Trilhas de cursos</h2></header>${table(
        'Trilhas',
        [['Pessoa'], ['Trilha'], ['Cursos concluídos'], ['Situação']],
        onbPeople().map(([n, o, d, l]) => [
          `<b>${per(n).n}</b>`,
          esc(o.t),
          `${d} de ${o.cs.length}`,
          l ? bg('Atrasado', 'er', 'clock') : bg('No prazo', 'ok', 'check'),
        ]),
      )}</section>`,
    busca: () =>
      `<section class="card"><header><h2>Buscas sem resultado</h2><span class="end sm t2">Últimos 30 dias</span></header><p class="t2" style="margin-bottom:12px">Cada termo mostra uma doc que falta escrever.</p>${NOBUSCA.map(([t, n], i) => `<div class="row" style="margin-bottom:8px"><div class="rk gr"><i style="width:${(n / 23) * 100}%"></i><b>${i + 1}</b><span>${t}</span><span class="end num">${pl(n, 'busca', 'buscas')}</span></div>${bt('Pedir doc', 'req-new:' + t, 'o p')}</div>`).join('')}</section>`,
    autoria: () =>
      `<div class="g2"><section class="card"><header><h2>Quem mais contribuiu</h2><a class="lk end" href="#ranking">Ver ranking</a></header>${Object.values(
        P,
      )
        .filter((p) => p.st === 'Ativo')
        .sort((a, b) => b.pts - a.pts)
        .slice(0, 6)
        .map(
          (p, i) =>
            `<div class="rk" style="margin-bottom:4px"><i style="width:${(p.pts / 1240) * 100}%"></i><b>${i + 1}</b><span>${p.n}</span><span class="sm t2">${p.c}</span><span class="end num">${p.pts}</span></div>`,
        )
        .join('')}</section><section class="card"><header><h2>Docs mais lidas</h2></header>${[
        ...DOCS,
      ]
        .sort((a, b) => b.v - a.v)
        .slice(0, 6)
        .map(
          (d) =>
            `<a class="li" href="#doc-${d.id}">${cc(d.c)}<span class="gr tt">${d.t}</span><b class="num">${d.v}</b></a>`,
        )
        .join('')}</section></div>`,
  }[tb];
  return (
    G('Analytics', 'Uso, aprendizado e lacunas da base.', {
      ics: ['chart-column', 'trending-up', 'search'],
      seed: 64,
    }) +
    tabs(
      'an',
      [
        ['uso', 'Uso'],
        ['form', 'Aprendizado'],
        ['busca', 'Buscas sem resultado'],
        ['autoria', 'Autoria'],
      ],
      tb,
    ) +
    `<div class="wrap">${T()}</div>`
  );
};

// Integrações de IA
const TOOLS = [
  ['search_knowledge', 'Busca por significado e palavra-chave', 'Segue as permissões da pessoa', 1],
  [
    'get_document',
    'Traz uma doc completa em Markdown',
    'Bloqueia docs restritas de outras coordenações',
    1,
  ],
  ['list_structure', 'Lista coordenações, formações, cursos e pílulas', 'Pessoas internas', 1],
  ['get_glossary_term', 'Consulta siglas e termos', 'Pessoas internas', 1],
  ['find_experts', 'Consulta quem sabe sobre um tema', 'Pessoas internas', 1],
  ['create_doc_draft', 'Salva um rascunho para revisão humana', 'Quem pode criar docs', 0],
];
V.integracoes = () => {
  const tb = st('ig', 'geral'),
    off = S.kill,
    act = S.tok.filter((t) => t.on);
  const T = {
    geral: () =>
      `<div class="g2"><section class="card st16"><div class="row">${ic('cable', 'l')}<h2 style="font-size:24px">Túnel da IA interna</h2><span class="end">${off || !S.tun.on ? bg('Desligado', 'er', 'power') : bg('Funcionando', 'ok', 'check')}</span></div><p class="t2">O agente do sistema interno consulta a base em tempo real. Sem usuário identificado, vê só o que é Interno geral.</p><dl class="g2" style="gap:16px"><div><dt class="sm t2">Consultas hoje</dt><dd style="font:800 40px/1 var(--disp)">${off ? 0 : 184}</dd></div><div><dt class="sm t2">Resposta média</dt><dd style="font:800 40px/1 var(--disp)">${off ? '–' : '0,8 s'}</dd></div></dl><div class="row wr"><span class="sm t2 gr">Credencial trocada em ${S.tun.rot}</span>${bt('Trocar credencial', 'tun-rot', 'o p', 'refresh-cw')}</div></section><section class="card st16"><div class="row">${ic('server', 'l')}<h2 style="font-size:24px">Servidor MCP</h2><span class="end">${off ? bg('Desligado', 'er', 'power') : bg('Funcionando', 'ok', 'check')}</span></div><p class="t2">Assistentes e IDEs entram com a conta da pessoa e herdam as permissões dela. Externos não têm acesso.</p><dl class="g2" style="gap:16px"><div><dt class="sm t2">Tokens ativos</dt><dd style="font:800 40px/1 var(--disp)">${act.length}</dd></div><div><dt class="sm t2">Consultas no mês</dt><dd style="font:800 40px/1 var(--disp)">${S.tok.reduce((a, t) => a + t.q, 0).toLocaleString('pt-BR')}</dd></div></dl><div>${bt('Ver tokens', 'tab:ig:tok', 'o p')}</div></section></div><section class="card row wr" style="background:${off ? 'var(--surface)' : 'var(--er-bg)'}">${ic('power', 'l')}<div class="gr" style="min-width:240px"><h2 style="font-size:20px">${off ? 'Acesso de IA desligado' : 'Desligar todo o acesso de IA'}</h2><p>${off ? 'Nenhuma IA consulta a base até você ligar de novo.' : 'Corta o túnel e o servidor MCP na hora. Use em caso de vazamento ou uso estranho.'}</p></div>${off ? bt('Ligar de novo', 'kill-off') : bt('Desligar acesso', 'kill-on', 'd')}</section>`,
    mcp: () =>
      `<section class="card flush">${table(
        'Ferramentas do MCP',
        [['Ferramenta'], ['O que faz'], ['Quem pode usar'], ['Ligada', 'r']],
        TOOLS.map((t, i) => [
          `<code class="b" style="font-size:14px">${t[0]}</code>`,
          t[1],
          t[2],
          `<button type="button" role="switch" class="sw" aria-checked="${!!t[3]}" aria-label="${t[0]}" data-a="tool:${i}"></button>`,
        ]),
      )}</section>`,
    tok: () =>
      `<section class="card flush">${table(
        'Tokens',
        [['Cliente'], ['Pessoa'], ['Consultas', 'r'], ['Vale até'], ['Situação'], ['', 'r']],
        S.tok.map((t, i) => [
          `<b>${esc(t.n)}</b>`,
          per(t.w).n,
          `<span class="num">${t.q.toLocaleString('pt-BR')}</span>`,
          t.e,
          t.on ? bg('Ativo', 'ok', 'check') : bg('Revogado', '', 'x'),
          t.on ? bt('Revogar', 'tok-rev:' + i, 'o p') : '',
        ]),
      )}</section>`,
    lim: () =>
      `<section class="card st16" style="max-width:640px"><h2 style="font-size:20px">Limite de uso por token</h2>${field('lim', 'Consultas por minuto', `<input id="lim" type="number" min="1" max="600" value="${S.lim}">`, 'Acima do limite, a consulta espera ou é recusada.')}<div>${bt('Salvar limite', 'lim-save')}</div></section>`,
  }[tb];
  return (
    G('Integrações de IA', 'Controle quem consulta a base por máquina e o que cada um enxerga.', {
      ics: ['plug', 'bot', 'key', 'server'],
      seed: 74,
    }) +
    tabs(
      'ig',
      [
        ['geral', 'Visão geral'],
        ['mcp', 'Ferramentas do MCP'],
        ['tok', 'Tokens'],
        ['lim', 'Limites'],
      ],
      tb,
    ) +
    `<div class="wrap">${T()}</div>`
  );
};

V.auditoria = () => {
  const k = st('au', 'Tudo'),
    L = S.log.filter((l) => k === 'Tudo' || l[4] === k);
  return (
    G('Auditoria', 'Quem fez o quê, e quando. O registro não pode ser editado.', {
      ics: ['scroll-text', 'history', 'lock'],
      seed: 88,
    }) +
    `<div class="wrap">${chips(
      'au',
      ['Tudo', 'Acesso', 'Publicação', 'Campanha', 'IA', 'Onboarding'].map((x) => [x, x]),
      k,
    )}<section class="card flush">${
      L.length
        ? table(
            'Registro de ações',
            [['Quando'], ['Quem'], ['Ação'], ['Detalhe'], ['Tipo']],
            L.map((l) => [
              `<span class="num nw">${l[0]}</span>`,
              `<div class="row">${av(l[1], 'x')}${per(l[1]).n}</div>`,
              `<b>${esc(l[2])}</b>`,
              esc(l[3]),
              bg(l[4]),
            ]),
          )
        : empty('Nada registrado neste tipo', 'As próximas ações aparecem aqui.')
    }</section></div>`
  );
};
V.configuracoes = () => {
  const C = (S.cfgD ||= { ...S.cfg }),
    sw = (k, t, d) =>
      `<div class="li"><span class="gr"><span class="tt" id="sw-${k}">${t}</span><span class="sm t2" style="display:block">${d}</span></span><button type="button" role="switch" class="sw" aria-checked="${C[k]}" aria-labelledby="sw-${k}" data-a="cfg:${k}"></button></div>`;
  const dirty = JSON.stringify(C) !== JSON.stringify(S.cfg);
  return (
    G('Configurações', 'Regras que valem para a plataforma inteira.', {
      ics: ['settings', 'bell', 'shield-check'],
      seed: 97,
    }) +
    `<div class="wrap"><div class="g2"><section class="card st16"><h2 style="font-size:20px">Documentações</h2>${field('cf-val', 'Validade padrão', sel('cf-val', 'Validade padrão', ['3 meses', '6 meses', '12 meses'], C.val, 'data-cfg="val"'), 'Depois desse prazo, a doc entra em revisão.')}${sw('aviso', 'Avisar antes de vencer', 'Quem escreveu recebe um aviso 15 dias antes.')}<div class="li"><span class="gr"><span class="tt">Aprovação de docs novas</span><span class="sm t2" style="display:block">Toda doc nova passa pela liderança ou pelo Admin.</span></span>${bg('Sempre ligada', '', 'lock')}</div></section><section class="card st16"><h2 style="font-size:20px">Experiência</h2>${field('cf-dig', 'Dia do resumo semanal', sel('cf-dig', 'Dia do resumo semanal', ['Segunda-feira', 'Quarta-feira', 'Sexta-feira'], C.dig, 'data-cfg="dig"'))}${sw('glos', 'Explicar termos do glossário', 'Mostra a definição sempre que o termo é citado.')}${sw('rank', 'Mostrar ranking', 'Os pontos continuam contando se você esconder.')}</section></div>${dirty ? `<div class="save"><span class="gr">Você tem alterações não salvas.</span>${bt('Descartar', 'cfg-undo', 'g')}${bt('Salvar alterações', 'cfg-save')}</div>` : ''}</div>`
  );
};

// Mapa do protótipo: todas as telas, por fase
const MAPA = [
  [
    'Portal interno',
    [
      ['Home', 'home', 1],
      ['Busca', 'busca', 1],
      ['Catálogo', 'aprender', 1],
      ['Formação', 'formacao-front-end', 1],
      ['Página do curso', 'curso-javascript', 1],
      ['Aula em vídeo', 'aula-javascript-5', 1],
      ['Aula com exercícios', 'aula-javascript-3', 1],
      ['Vídeo em gravação', 'aula-javascript-8', 1],
      ['Falha no vídeo', 'aula-figma-4', 1],
      ['Quiz e certificado', 'aula-html-css-10', 1],
      ['Coordenações', 'coordenacoes', 1],
      ['Página da coordenação', 'coord-cce', 1],
      ['Documentações', 'docs', 1],
      ['Leitor de doc', 'doc-padrao-git', 1],
      ['Editor de doc', 'editor', 1],
      ['Mural de pedidos', 'mural', 2],
      ['Glossário', 'glossario', 2],
      ['Quem sabe o quê', 'especialistas', 2],
      ['Reconhecimento', 'ranking', 2],
      ['Trilhas de cursos', 'onboarding', 2],
      ['Onboarding: cronograma, entregas e gamificação', 'campanha-onboarding', 1],
      ['Mapa do conhecimento', 'grafo', 3],
      ['Assistente', 'assistente', 3],
      ['Modo apresentação', 'apresentar-escopo-aberto', 3],
      ['Resumo da semana', 'digest', 3],
      ['Suas contribuições', 'contribuicoes', 1],
      ['Perfil', 'perfil', 1],
    ],
  ],
  [
    'Gestão',
    [
      ['Painel do Admin', 'painel', 1],
      ['Aprovações', 'aprovacoes', 1],
      ['Conteúdos', 'conteudos', 1],
      ['Montador de curso', 'montar-arduino', 1],
      ['Pessoas e papéis', 'pessoas', 1],
      ['Campanhas', 'campanhas', 1],
      ['Detalhe da campanha', 'campanha-web', 1],
      ['Analytics', 'analytics', 1],
      ['Auditoria', 'auditoria', 1],
      ['Configurações', 'configuracoes', 1],
      ['Saúde da base', 'curadoria', 2],
      ['Integrações de IA', 'integracoes', 2],
    ],
  ],
  [
    'Entrada e portal do visitante',
    [
      ['Login', 'entrar', 1],
      ['Convite da campanha', 'convite-web', 1],
      ['Curso liberado', 'portal-externo', 1],
      ['Aula do visitante', 'aula-x-html-css-8', 1],
      ['Certificados', 'certificados', 1],
    ],
  ],
];
V.mapa = () =>
  band('Mapa de telas', 'Tudo que este protótipo mostra, com a fase em que cada tela entra.', {
    ics: ['map', 'layout-dashboard'],
    seed: 101,
  }) +
  `<div class="wrap">${MAPA.map(([g, l]) => `<section class="card"><header><h2>${g}</h2><span class="end sm t2">${pl(l.length, 'tela', 'telas')}</span></header><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px">${l.map(([t, h, f]) => `<a class="drag" href="#${h}" style="text-decoration:none"><b class="gr">${t}</b>${bg('Fase ' + f, ['', 'ok', 'in', ''][f])}</a>`).join('')}</div></section>`).join('')}<p class="sm t2">Algumas telas de Fase 1 já mostram partes de fases seguintes, como o desafio prático e a sugestão de edição.</p></div>`;
