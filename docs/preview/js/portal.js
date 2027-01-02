// Telas do Portal Interno
const V = {}; // cada tela: V.nome = argumento => HTML
const st = (k, d) => (S.page[k] ??= d); // estado de filtros e abas por tela
const pend = () => S.appr.length;
const vencidas = () => DOCS.filter((d) => d.st === 'Vencida' || d.st === 'Revisão pendente');

V.home = () => {
  const m = !adm(),
    tr = S.onb.find((o) => o.ps.some((p) => p[0] === ME)),
    sg = m ? suasSug() : [],
    minhas = S.appr.filter((a) => a.by === ME),
    feitos = COURSES.filter((c) => prog(c) === 100),
    cont = COURSES.filter((c) => prog(c) > 0 && prog(c) < 100 && c.id !== 'git');
  const p = PILLS[m ? 0 : 3],
    c2 = S.camp.find((c) => c.id === 'processos');
  return `<header class="band hero"><div class="in"><div><p class="b">Terça-feira, 22 de dezembro</p><h1 tabindex="-1">Boas-vindas, ${P[ME].n.split(' ')[0]}!</h1>
    <form class="ask" data-f="busca" role="search">${ic('search')}<label class="vh" for="hq">Buscar na base</label><input id="hq" type="search" placeholder="O que você quer aprender ou resolver?"><button class="bt k">Buscar</button></form>
    <div class="acts"><a class="bt w" href="#editor">${ic('plus')}Nova documentação</a><a class="bt g" href="#assistente">Perguntar ao Gnomo</a></div></div><div class="art">${mosaic(5, ['graduation-cap', 'file-text', 'lightbulb', 'users'], 6, 4)}</div></div></header>
  <div class="wrap">
    ${campCard()}
    ${m ? `<div class="g4 k2">${kpi('Sugestões para responder', sg.length, 'Nas docs que você escreveu', { c: 'dk', h: '#contribuicoes' })}${kpi('Em aprovação', minhas.length, 'Enviadas por você', { c: 'pk', h: '#contribuicoes' })}${kpi('Cursos concluídos', feitos.length, 'Com certificado', { h: '#perfil' })}${kpi('Pontos no ciclo', P[ME].pts, 'Ver reconhecimento', { h: '#ranking' })}</div>` : `<div class="g4 k2">${kpi('Esperando aprovação', pend(), pend() ? 'O mais antigo espera há 5 dias' : 'Nada na fila', { c: 'dk', h: '#aprovacoes' })}${kpi('Docs para revisar', vencidas().length, 'Vencidas ou sinalizadas', { c: 'pk', h: '#curadoria' })}${kpi('Vagas em campanha', c2.vag - c2.f[0], `Restam em ${c2.t}`, { h: '#campanha-processos' })}${kpi('Buscas sem resultado', 71, '“Reembolso” foi a mais procurada', { h: '#analytics' })}</div>`}
    ${m && tr ? `<section class="card u-${tr.c}" style="--pc:var(--c);--pon:var(--on)"><header><h2>Sua trilha: ${esc(tr.t)}</h2><a class="lk end" href="#onboarding">Ver trilha</a></header>${trilhaOl(tr, 1)}</section>` : ''}
    <div class="sec"><h2>${m ? 'Continue aprendendo' : 'Continue de onde parou'}</h2><a class="lk end" href="#aprender">Ver catálogo</a></div>${segue((m ? [...new Set([...cont, ...(tr?.cs || []).map((i) => by(COURSES, i)), ...COURSES.filter((c) => c.st === 'Publicado')])].filter((c) => prog(c) < 100) : cont).slice(0, 3))}
    <div class="sec"><h2>Coordenações</h2></div><div class="g5">${CK.map((c) => coordTile(c, DV().filter((d) => d.c === c).length + COURSES.filter((x) => x.c === c).length + PILLS.filter((x) => x.c === c).length, 'conteúdos')).join('')}</div>
    <div class="side"><section class="card"><header><h2>Documentações recentes</h2><a class="lk end" href="#docs">Ver todas</a></header>${DV()
      .filter((d) => S.follow.has(d.c))
      .slice(0, 5)
      .map(docRow)
      .join(
        '',
      )}<p class="sm t2" style="margin-top:16px">Das coordenações que você acompanha: ${[...S.follow].join(', ') || 'nenhuma'}.</p></section>
      <div class="stack">${pillCard(p)}<section class="card"><header><h2>Mais pedidas no mural</h2></header>${[
        ...S.req,
      ]
        .filter((r) => r.st === 'Aberto')
        .sort((a, b) => b.v - a.v)
        .slice(0, 3)
        .map(
          (r) =>
            `<a class="li" href="#mural"><span class="gr tt">${esc(r.t)}</span><span class="b num">${r.v} votos</span></a>`,
        )
        .join('')}</section></div></div>
    ${
      m
        ? ''
        : `<section class="card"><header><h2>Quem está chegando</h2><a class="lk end" href="#onboarding">Ver trilhas</a></header>${onbPeople()
            .map(
              ([n, o, d, late]) =>
                `<div class="li">${av(n, 'u u-' + o.c)}<span style="flex:0 1 200px"><span class="tt">${per(n).n}</span><span class="sm t2" style="display:block">${o.t}</span></span><span class="gr u-${o.c}" style="--pc:var(--c)">${bar(Math.round((d / o.cs.length) * 100))}</span><span class="sm nw">${late ? `<b class="er">Atrasado</b>` : `${d} de ${o.cs.length} cursos`}</span></div>`,
            )
            .join('')}</section>`
    }
  </div>`;
};
const segue = ([c, ...o]) =>
  !c
    ? '<p class="t2">Você concluiu tudo por aqui. O catálogo tem mais cursos.</p>'
    : `<div class="seg0"><a class="gde u-${c.c}" href="${aulaH(c.id)}"><span class="im">${cArt(c)}</span><span class="tx"><span class="sm b">${c.c}, ${c.lv.toLowerCase()}, ${c.h} h</span><b class="ti">${esc(c.t)}</b><span class="sm">${prog(c) ? `${prog(c)}% concluído. A seguir: ${esc(lessons(c)[retoma(c.id)][1])}` : esc(c.d)}</span>${prog(c) ? bar(prog(c), 'Seu progresso') : ''}<span class="bt w">${ic('play')}${prog(c) ? 'Continuar aula' : 'Começar curso'}</span></span></a><div class="ot">${o.map((x) => `<a class="u-${x.c}" href="#curso-${x.id}"><span class="im">${cArt(x)}</span><span class="gr"><b class="ti">${esc(x.t)}</b><span class="sm t2">${prog(x) ? prog(x) + '% concluído' : `${x.lv}, ${x.h} h`}</span></span></a>`).join('')}</div></div>`;
const suasSug = () =>
  S.appr.filter(
    (a) => a.k === 'Sugestão' && a.by !== ME && by(DOCS, a.ref) && minha(by(DOCS, a.ref)),
  );
const trilhaOl = (o, eu) => {
  const cs = o.cs.map((i) => by(COURSES, i)),
    px = cs.findIndex((c) => prog(c) < 100);
  return `<ol class="trail">${cs.map((c, i) => `<li class="${!eu || prog(c) === 100 ? 'dn' : i === px ? 'nw1' : ''}"><span>${eu && prog(c) === 100 ? ic('check') : i + 1}</span><a class="b" href="#curso-${c.id}">${esc(c.t)}</a><div class="sm t2">${eu && prog(c) && prog(c) < 100 ? prog(c) + '% concluído' : c.h + ' h'}</div></li>`).join('')}<li><span>${ic('flag')}</span><b>Trilha concluída</b></li></ol>`;
};
const onbPeople = () => S.onb.flatMap((o) => o.ps.map((p) => [p[0], o, p[1], p[2]]));

// Busca
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
function find(q) {
  const w = norm(q).split(/\s+/).filter(Boolean),
    hit = (s) => w.every((x) => norm(s).includes(x));
  if (!w.length) return [];
  return [
    ...FORMS.filter((f) => hit(f.t + f.d + f.sk)).map((f) => ({
      k: 'Formação',
      t: f.t,
      d: f.d,
      c: f.c,
      h: 'formacao-' + f.id,
      i: 'route',
    })),
    ...COURSES.filter((c) => hit(c.t + c.d + c.m)).map((c) => ({
      k: 'Curso',
      t: c.t,
      d: c.d,
      c: c.c,
      h: 'curso-' + c.id,
      i: 'graduation-cap',
    })),
    ...DV()
      .filter((d) => hit(d.t + d.tags + JSON.stringify(d.b)))
      .map((d) => ({
        k: 'Documentação',
        t: d.t,
        d: d.b[0][1],
        c: d.c,
        h: 'doc-' + d.id,
        i: 'file-text',
        up: d.up,
      })),
    ...PILLS.filter((p) => hit(p.t + p.b)).map((p) => ({
      k: 'Pílula',
      t: p.t,
      d: p.b,
      c: p.c,
      a: 'pill:' + p.id,
      i: 'lightbulb',
    })),
    ...GLOSS.filter((g) => hit(g.s + g.d)).map((g) => ({
      k: 'Glossário',
      t: g.s,
      d: g.d,
      c: g.c,
      h: 'glossario',
      i: 'book-marked',
    })),
  ];
}
V.busca = () => {
  const q = st('q', 'processo'),
    k = st('bk', 'Tudo'),
    c = st('bc', 'Todas'),
    dt = st('bd', 'Qualquer data');
  const all = find(q),
    res = all.filter(
      (r) =>
        (k === 'Tudo' || r.k === k) &&
        (c === 'Todas' || r.c === c) &&
        (dt === 'Qualquer data' || (r.up && r.up.slice(3) === '12/2026')),
    );
  return (
    band(
      'Busca',
      q
        ? `${pl(all.length, 'resultado', 'resultados')} para “${esc(q)}”`
        : 'Digite um tema, ferramenta ou sigla.',
      { ics: ['search', 'file-text'], seed: 4 },
    ) +
    `<div class="wrap">
  <form class="ask" data-f="busca" role="search">${ic('search')}<label class="vh" for="bq">Buscar</label><input id="bq" type="search" value="${esc(q)}" placeholder="Ex.: Git, licenciamento, planilha"><button class="bt">Buscar</button></form>
  <div class="flt">${chips(
    'bk',
    ['Tudo', 'Formação', 'Curso', 'Documentação', 'Pílula', 'Glossário'].map((x) => [x, x]),
    k,
  )}<span class="end flt">${sel('f-bc', 'Coordenação', [['Todas', 'Todas as coordenações'], ...CK], c, 'data-s="bc"')}${sel('f-bd', 'Data de atualização', ['Qualquer data', ['mes', 'Atualizadas neste mês']], dt, 'data-s="bd"')}</span></div>
  <section class="card">${res.length ? res.map((r) => `<${r.h ? `a href="#${r.h}"` : `button type="button" data-a="${r.a}" style="background:none;border-width:1px 0 0;width:100%;text-align:left"`} class="li">${tile(r.c)}<span class="gr"><span class="sm t2">${r.k}, ${r.c}${r.up ? ', ' + r.up : ''}</span><span class="tt" style="display:block">${r.t}</span><span class="sm t2 cut2">${r.d}</span></span>${ic('chevron-right')}</${r.h ? 'a' : 'button'}>`).join('') : empty(q ? 'Nada encontrado com essa busca' : 'O que você procura?', q ? 'O termo entra no relatório de buscas sem resultado. Você também pode pedir uma documentação.' : 'Tente “Git”, “Excel” ou “efluentes”.', all.length ? bt('Limpar filtros', 'bclear', 'o') : q ? bt('Pedir documentação', 'req-new', '') : '')}</section></div>`
  );
};

// Catálogo
V.aprender = () => {
  const tb = st('ap', 'cursos'),
    c = st('apc', 'Todas'),
    lv = st('apl', 'Todos'),
    f = (l) =>
      l.filter(
        (x) =>
          (c === 'Todas' || x.c === c || x.rel?.includes(c)) &&
          (lv === 'Todos' || !x.lv || x.lv === lv),
      );
  const L = {
    formacoes: f(FORMS).map(formCard),
    cursos: f(COURSES)
      .filter((x) => x.st === 'Publicado')
      .map(courseCard),
    pilulas: f(PILLS).map(pillCard),
  }[tb];
  return (
    band(
      'Aprender',
      'Formações para seguir em ordem, cursos avulsos e pílulas de até dois minutos.',
      {
        ics: ['graduation-cap', 'play', 'lightbulb'],
        seed: 9,
        acts: adm() ? `<a class="bt k" href="#montar">${ic('plus')}Criar curso</a>` : '',
      },
    ) +
    tabs(
      'ap',
      [
        ['formacoes', 'Formações'],
        ['cursos', 'Cursos'],
        ['pilulas', 'Pílulas'],
      ],
      tb,
    ) +
    `<div class="wrap"><div class="flt">${chips('apc', [['Todas', 'Todas'], ...CK.map((x) => [x, x])], c)}${tb !== 'pilulas' ? `<span class="end">${sel('f-apl', 'Nível', [['Todos', 'Todos os níveis'], 'Iniciante', 'Intermediário', 'Avançado'], lv, 'data-s="apl"')}</span>` : ''}</div>${L.length ? `<div class="g3">${L.join('')}</div>` : `<section class="card">${empty('Nenhum conteúdo com esses filtros', 'Tente outro nível ou outra coordenação.', bt('Limpar filtros', 'apclear', 'o'))}</section>`}</div>`
  );
};
V.formacao = (id) => {
  const f = by(FORMS, id);
  if (!f) return V.nada();
  const cs = f.cs.map((i) => by(COURSES, i)),
    p = Math.round(cs.reduce((a, c) => a + prog(c), 0) / cs.length),
    nx = cs.find((c) => prog(c) < 100) || cs[0];
  return (
    band(f.t, f.d, {
      c: `u u-${f.c}`,
      crumb: [['Aprender', '#aprender'], ['Formações', '#aprender'], [f.t]],
      acts: `<a class="bt w" href="${aulaH(nx.id)}">${ic('play')}${p ? 'Continuar' : 'Começar'}</a>${adm() ? bt('Editar formação', '#conteudos', 'g') : ''}`,
      art: `<div class="art">${art(f.c, FORMS.indexOf(f) + 31, 480, 270)}</div>`,
    }) +
    `<div class="wrap u-${f.c}"><div class="side"><section class="card"><header><h2>Cursos da formação</h2><span class="end sm t2">Siga nesta ordem</span></header>${cs
      .map((c, i) => {
        const q = prog(c);
        return `<a class="li" href="#curso-${c.id}"><span class="av" style="${q === 100 ? 'background:var(--ok);color:var(--ok-bg)' : q ? 'background:var(--c);color:var(--on)' : 'background:var(--subtle);color:var(--ink)'}">${q === 100 ? ic('check') : i + 1}</span><span class="gr"><span class="tt">${c.t}</span><span class="sm t2" style="display:block">${c.h} h, ${c.lv}</span>${q && q < 100 ? `<span style="display:block;margin-top:8px;--pc:var(--c)">${bar(q)}</span>` : ''}</span>${q === 100 ? bg('Concluído', 'ok', 'check') : q ? bg('Em andamento', 'in') : bg('Não iniciado')}</a>`;
      })
      .join('')}</section>
  <div class="stack"><section class="card st12"><h2 class="b">Seu progresso</h2><div class="kpi" style="padding:0;box-shadow:none;background:none"><span class="v">${p}%</span></div><div style="--pc:var(--c)">${bar(p)}</div><p class="sm t2">${pl(cs.filter((c) => prog(c) === 100).length, 'curso concluído', 'cursos concluídos')} de ${cs.length}, ${cs.reduce((a, c) => a + c.h, 0)} h no total</p></section><section class="card st12"><h2 class="b">O que você vai aprender</h2><div class="chips">${f.sk.map((s) => bg(s)).join('')}</div><p class="sm t2"><b>Pré-requisito:</b> ${f.pre}</p></section></div></div></div>`
  );
};

// Coordenações
V.coordenacoes = () =>
  band(
    'Coordenações',
    'Cinco áreas, cada uma com as suas formações, cursos, pílulas e documentações.',
    { ics: Object.values(COORDS).map((c) => c.ic), seed: 21 },
  ) +
  `<div class="wrap" style="gap:0">${CK.map((k) => {
    const c = COORDS[k],
      f = FORMS.find((f) => f.c === k);
    return `<section class="fx1 u-${k}"><a class="sg" href="#coord-${k.toLowerCase()}" aria-label="Abrir ${k}, ${c.n}">${k}</a><div class="gr st8"><h2>${c.n}</h2><p>${pl(COURSES.filter((x) => x.c === k).length, 'curso', 'cursos')}, ${pl(DV().filter((x) => x.c === k).length, 'doc', 'docs')} e ${pl(PILLS.filter((x) => x.c === k).length, 'pílula', 'pílulas')} para ${pl(c.m, 'pessoa', 'pessoas')}. Comece por <a class="b" href="#formacao-${f.id}">${f.t}</a>.</p><p class="sm">Liderança: ${per(c.lid[0]).n}</p></div><button type="button" class="bt w p" aria-pressed="${S.follow.has(k)}" data-a="follow:${k}">${S.follow.has(k) ? ic('check', 's') + 'Acompanhando' : 'Acompanhar'}</button></section>`;
  }).join('')}</div>`;
V.coord = (id) => {
  const k = id.toUpperCase(),
    c = COORDS[k];
  if (!c) return V.nada();
  const tb = st('co', 'geral'),
    lv = st('col', 'Todos');
  const cs = COURSES.filter(
      (x) =>
        (x.c === k || x.rel.includes(k)) && x.st === 'Publicado' && (lv === 'Todos' || x.lv === lv),
    ),
    av1 = cs.filter((x) => !FORMS.some((f) => f.cs.includes(x.id))),
    ds = DV().filter((d) => d.c === k),
    ps = PILLS.filter((p) => p.c === k),
    fs = FORMS.filter((f) => f.c === k);
  const lvs = chips(
    'col',
    ['Todos', 'Iniciante', 'Intermediário', 'Avançado'].map((x) => [x, x]),
    lv,
  );
  const T = {
    geral: `<div class="side"><div class="stack"><div class="sec"><h2>Formação em destaque</h2></div><a class="card flush" href="#formacao-${fs[0].id}" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));text-decoration:none"><span style="min-height:220px;position:relative;overflow:hidden">${art(k, FORMS.indexOf(fs[0]) + 31).replace('class="a"', 'style="position:absolute;inset:0;width:100%;height:100%"')}</span><span style="padding:24px" class="st12"><b style="font:800 40px/1 var(--disp)">${fs[0].t}</b><span class="t2">${fs[0].d}</span><span class="sm">${fs[0].cs.map((i) => by(COURSES, i).t).join(', ')}</span></span></a><section class="card"><header><h2>Mais lidas</h2></header>${[
      ...ds,
    ]
      .sort((a, b) => b.v - a.v)
      .slice(0, 4)
      .map(docRow)
      .join('')}</section></div>
    <div class="stack"><section class="card st12"><h2 class="b">Liderança</h2>${c.lid.map((l) => `<div class="row">${av(l, 'u')}<div><b>${per(l).n}</b><p class="sm t2">${per(l).cg}</p></div></div>`).join('')}<p class="sm t2">Aprova docs, cursos e desafios da ${k}.</p></section>${ps.slice(0, 1).map(pillCard).join('')}</div></div>`,
    formacoes: `<div class="g3">${fs.map(formCard).join('')}</div>`,
    cursos:
      lvs +
      (cs.length
        ? `<div class="g3">${[...av1, ...cs.filter((x) => !av1.includes(x))].map(courseCard).join('')}</div>`
        : `<section class="card">${empty('Nenhum curso neste nível', 'Veja os outros níveis da coordenação.', bt('Ver todos', 'f:col:Todos', 'o'))}</section>`),
    pilulas: `<div class="g3">${ps.map(pillCard).join('')}</div>`,
    docs: `<section class="card">${ds.map(docRow).join('')}</section>`,
  }[tb];
  return (
    `<header class="band hero u u-${k}"><div class="in"><div><p class="b">Coordenação da Fluxo</p><h1 tabindex="-1" style="font-size:clamp(110px,17vw,232px)!important;letter-spacing:-6px">${k}</h1><p class="b" style="font-size:22px;line-height:28px;margin-top:8px">${c.fr}</p><div class="acts"><button type="button" class="bt w" data-a="follow:${k}" aria-pressed="${S.follow.has(k)}">${ic(S.follow.has(k) ? 'check' : 'bell')}${S.follow.has(k) ? 'Acompanhando' : 'Acompanhar'}</button>${adm() ? bt('Gerenciar conteúdos', '#conteudos', 'g') : ''}</div></div><div class="art">${art(k, 77 + CK.indexOf(k), 480, 270).replace('xMidYMid', 'CCE QAB'.includes(k) ? 'xMinYMid' : 'xMidYMid')}</div></div></header>` +
    tabs(
      'co',
      [
        ['geral', 'Visão geral'],
        ['formacoes', 'Formações'],
        ['cursos', 'Cursos'],
        ['pilulas', 'Pílulas'],
        ['docs', 'Documentações'],
      ],
      tb,
    ) +
    `<div class="wrap">${T}</div>`
  );
};

// Documentações
V.docs = () => {
  const c = st('dc', 'Todas'),
    k = st('dk', 'Todas'),
    s = st('ds', 'Todos'),
    o = st('do', 'rec'),
    q = st('dq', '');
  const dt = (d) => d.up.split('/').reverse().join(''),
    L = DV()
      .filter(
        (d) =>
          (c === 'Todas' || d.c === c) &&
          (k === 'Todas' || d.cat === k) &&
          (s === 'Todos' || d.st === s) &&
          (!q || norm(d.t + d.tags).includes(norm(q))),
      )
      .sort((a, b) =>
        o === 'rec' ? dt(b).localeCompare(dt(a)) : o === 'ace' ? b.v - a.v : b.u - a.u,
      );
  return (
    band(
      'Documentações',
      'Guias, processos, soluções de problemas e lições das cinco coordenações.',
      {
        ics: ['file-text', 'book-open', 'wrench', 'lightbulb'],
        seed: 14,
        acts: `<a class="bt k" href="#editor">${ic('plus')}Nova documentação</a><a class="bt g" href="#mural">Ver mural de pedidos</a>`,
      },
    ) +
    `<div class="wrap"><div class="cats" role="group" aria-label="Categoria">${CATS.map((x) => `<button type="button" aria-pressed="${k === x}" data-a="f:dk:${k === x ? 'Todas' : x}">${x}<span class="num">${DV().filter((d) => d.cat === x).length}<span class="vh"> docs</span></span></button>`).join('')}</div>
  <div class="flt"><form class="sr" data-f="dq">${ic('search')}<label class="vh" for="dq">Filtrar documentações</label><input id="dq" type="search" value="${esc(q)}" placeholder="Filtrar por título ou tag" data-live="dq"></form>${chips('dc', [['Todas', 'Todas'], ...CK.map((x) => [x, x])], c)}${sel('f-ds', 'Selo', [['Todos', 'Todos os selos'], 'Verificada', 'Revisão pendente', ['Vencida', 'Validade vencida']], s, 'data-s="ds"')}${sel(
    'f-do',
    'Ordenar',
    [
      ['rec', 'Mais recentes'],
      ['ace', 'Mais acessadas'],
      ['ava', 'Mais bem avaliadas'],
    ],
    o,
    'data-s="do"',
  )}</div>
  <section class="card flush">${
    L.length
      ? table(
          'Documentações',
          [
            ['Documentação'],
            ['Coordenação'],
            ['Selo'],
            ['Atualizada'],
            ['Acessos', 'r'],
            ['Útil', 'r'],
          ],
          L.map((d) => [
            `<a class="tt" href="#doc-${d.id}">${esc(d.t)}</a><div class="sm t2">${d.cat}, ${per(d.own ? DONO : d.by).n}</div>`,
            cc(d.c) +
              (d.vis.startsWith('Res')
                ? ` <span data-tip="Restrito à coordenação" tabindex="0">${ic('lock', 's')}</span>`
                : ''),
            stBadge(d.st),
            `<span class="num">${d.up}</span>`,
            `<span class="num">${d.v}</span>`,
            `<span class="num">${d.u}%</span>`,
          ]),
        )
      : empty(
          'Nenhuma documentação com esses filtros',
          'Limpe os filtros ou peça o conteúdo no mural.',
          `<div class="row wr">${bt('Limpar filtros', 'dclear', 'o')}${bt('Pedir documentação', 'req-new')}</div>`,
        )
  }</section></div>`
  );
};
V.doc = (id) => {
  const d = by(DOCS, id);
  if (!d) return V.nada();
  if (!podeVer(d))
    return negado(
      'Esta doc é restrita a outra coordenação',
      'Só quem faz parte dela pode abrir. Se você precisa do conteúdo, peça no mural.',
      bt('Pedir no mural', '#mural'),
    );
  const u = S.useful[id],
    fv = S.fav.has(id),
    a = per(d.own ? DONO : d.by),
    pode = adm() || minha(d),
    rv = pode ? `<span class="end">${bt('Confirmar validade', 'renew:' + id, 'o p')}</span>` : '';
  return `<div class="u-${d.c}" style="background:var(--c);color:var(--on);height:12px"></div><div class="wrap"><div>${crumb([['Documentações', '#docs'], [d.c, '#coord-' + d.c.toLowerCase()], [esc(d.t)]])}<div class="row wr" style="margin:4px 0 12px">${cc(d.c)}${stBadge(d.st)}${visB(d.vis)}${bg(d.cat)}</div><h1 tabindex="-1" style="font:900 clamp(40px,5vw,64px)/.95 var(--disp);max-width:18em;text-wrap:balance">${esc(d.t)}</h1><div class="row wr" style="margin-top:16px">${av(d.own ? DONO : d.by, 'u u-' + d.c)}<div class="sm"><b>${a.n}</b><div class="t2">Atualizada em ${d.up}, ${d.min} min de leitura, vale até ${d.val}</div></div><div class="end row wr" style="gap:4px">${ib('star', fv ? 'Remover dos favoritos' : 'Favoritar', 'fav:' + id, `aria-pressed="${fv}"`)}<a class="ib" href="#apresentar-${id}" aria-label="Apresentar" data-tip="Apresentar">${ic('presentation')}</a>${ib('history', 'Histórico de versões', 'hist:' + id)}${ib('flag', 'Marcar como desatualizada', 'flag:' + id)}${minha(d) ? '' : bt('Sugerir edição', 'sug:' + id, pode ? 'o' : '', 'git-pull-request')}${pode ? bt('Editar', '#editor-' + id, '', 'pencil') : ''}</div></div></div>
  ${d.st === 'Vencida' ? alertBox(`A validade desta doc passou em ${d.val}. Confirme o conteúdo antes de usar.`, 'wa', 'triangle-alert', rv) : d.st === 'Revisão pendente' ? alertBox(`${d.flag ? `${pl(d.flag, 'pessoa marcou', 'pessoas marcaram')} esta doc como desatualizada.` : 'Esta doc espera revisão.'}`, 'wa', 'triangle-alert', rv) : ''}
  <div class="side"><div class="stack"><article class="card read" style="max-width:none;padding:32px"><div style="max-width:70ch">${docBody(d.b)}</div></article>
    <section class="card row wr"><b style="font-size:18px">Isso foi útil?</b><span class="sm t2">${d.u}% acharam útil</span><span class="end row"><button type="button" class="chip" aria-pressed="${u === 1}" data-a="use:${id}:1">${ic('thumbs-up', 's')}Sim</button><button type="button" class="chip" aria-pressed="${u === 0}" data-a="use:${id}:0">${ic('thumbs-down', 's')}Não</button></span></section>
    <section class="card st16"><h2 style="font-size:20px">Comentários</h2>${(S.page['cm-' + id] ||= [['rafael', 'Usei em um projeto novo e funcionou. Só senti falta de um exemplo no começo.']]).map(([w, x]) => `<div class="row" style="align-items:start">${av(w)}<div><b>${per(w).n}</b><p>${esc(x)}</p></div></div>`).join('')}<form class="row" data-f="coment:${id}"><label class="vh" for="cmt">Seu comentário</label><input id="cmt" type="text" placeholder="Escreva um comentário"><button class="bt o">Comentar</button></form></section></div>
  <aside class="stack"><nav class="card toc" aria-label="Sumário"><h2 class="b" style="margin-bottom:12px">Nesta página</h2>${d.b.map((b, i) => `<a href="#doc-${id}" data-a="goto:s${i}">${esc(b[0])}</a>`).join('')}</nav>${
    d.rel.length
      ? `<section class="card"><h2 class="b" style="margin-bottom:12px">Cursos relacionados</h2>${d.rel
          .map((r) => {
            const c = by(COURSES, r);
            return `<a class="li" href="#curso-${r}"><span style="width:72px;border-radius:8px;overflow:hidden;flex:none;line-height:0">${cArt(c)}</span><span class="tt gr">${c.t}</span></a>`;
          })
          .join('')}</section>`
      : ''
  }<section class="card st8"><h2 class="b">Tags</h2><div class="chips">${d.tags.map((t) => `<button type="button" class="chip" data-a="q:${esc(t)}">${esc(t)}</button>`).join('')}</div></section></aside></div></div>`;
};
V.apresentar = (id) => {
  const d = by(DOCS, id);
  if (!d || !podeVer(d)) return V.nada();
  const i = Math.min(st('sl', 0), d.b.length),
    s = d.b[i - 1];
  return `<div class="slide u-${d.c}" style="border-top:20px solid var(--c)">${i ? `<h2>${esc(s[0])}</h2><p>${esc(s[1])}</p>` : `<p style="margin:0 0 24px">${d.c}, ${COORDS[d.c].n}</p><h2>${esc(d.t)}</h2>`}<div class="row" style="margin-top:56px">${bt('Anterior', `slide:${i - 1}`, 'g').replace('<button', i ? '<button' : '<button disabled')}<span class="num">${i + 1} de ${d.b.length + 1}</span>${i < d.b.length ? bt('Próximo', `slide:${i + 1}`, 'w') : ''}<a class="bt g end" href="#doc-${id}">${ic('x')}Sair</a></div></div>`;
};

// Editor
const newDraft = (d) => ({
  id: d?.id,
  t: d?.t || '',
  c: d?.c || '',
  cat: d?.cat || '',
  vis: d?.vis || 'Interno geral',
  tags: d?.tags.join(', ') || '',
  b: d
    ? d.b.flatMap(([h, p, x]) => [
        ['h', h],
        ['t', p],
        ...(x
          ? [
              x[0] === '#'
                ? ['c', x.slice(1)]
                : [
                    't',
                    x
                      .slice(1)
                      .split('|')
                      .map((l) => '• ' + l)
                      .join('\n'),
                  ],
            ]
          : []),
      ])
    : [['t', '']],
  pv: 0,
});
V.editor = (id) => {
  {
    const e = id && by(DOCS, id);
    if (id && (!e || !(adm() || minha(e))))
      return negado(
        'Você não pode editar esta doc',
        'Quem edita é a pessoa responsável. Você pode sugerir uma edição.',
        bt('Abrir a doc', '#doc-' + id),
      );
  }
  if (!S.draft || S.draft.id !== (id || undefined)) S.draft = newDraft(id ? by(DOCS, id) : null);
  const D = S.draft;
  const BL = {
    t: ['type', 'Texto'],
    h: ['heading', 'Título'],
    c: ['code', 'Código'],
    f: ['figma', 'Link do Figma'],
    v: ['video', 'Vídeo do Loom'],
    p: ['table', 'Planilha'],
    a: ['info', 'Aviso'],
  };
  return `<div class="wrap"><div class="row wr"><div class="gr">${crumb([['Documentações', '#docs'], [id ? 'Editar documentação' : 'Nova documentação']])}<h1 tabindex="-1" style="font:900 48px/1 var(--disp);text-transform:uppercase">${id ? 'Editar documentação' : 'Nova documentação'}</h1></div>${bt(D.pv ? 'Voltar a editar' : 'Ver prévia', 'ed-pv', 'g', D.pv ? 'pencil' : 'eye')}${bt('Salvar rascunho', 'ed-save', 'o')}${bt('Enviar para aprovação', 'ed-send', '', 'send')}</div>
  ${id ? '' : `<div class="side" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))"><button type="button" class="kpi hot" style="border:0;text-align:left" data-a="ia-video">${ic('mic', 'l')}<b style="font:800 30px/1 var(--disp);margin-top:12px">Criar a partir de áudio ou vídeo</b><span class="sm">Envie a gravação. A IA transcreve e escreve a documentação para você conferir.</span></button><div class="kpi st8"><b>Ou comece por um template</b><div class="chips">${TEMPL.map((t, i) => `<button type="button" class="chip" data-a="tpl:${i}">${ic(t.ic, 's')}${t.t}${t.c ? `, ${t.c}` : ''}</button>`).join('')}</div></div></div>`}
  <div class="side"><div class="stack">${
    D.pv
      ? `<article class="card read" style="max-width:none"><div style="max-width:70ch"><h2 style="font:900 48px/1 var(--disp)">${esc(D.t) || 'Sem título'}</h2>${D.b.map(([k, x]) => (k === 'h' ? `<h2>${esc(x)}</h2>` : k === 'c' ? `<pre style="margin-top:14px"><code>${esc(x)}</code></pre>` : k === 't' ? `<p style="white-space:pre-line">${glos(x)}</p>` : `<div class="al">${ic(BL[k][0])}<span>${esc(x) || BL[k][1]}</span></div>`)).join('')}</div></article>`
      : `<section class="card st16">${field('ed-t', 'Título', `<input id="ed-t" type="text" value="${esc(D.t)}" placeholder="Ex.: Como preparar uma visita técnica" data-ed="t" autocomplete="off">`)}<div id="dup" aria-live="polite">${dupes()}</div><div class="st12">${D.b.map(([k, x], i) => `<div class="fd"><div class="row"><label class="sm b row" style="gap:6px" for="b${i}">${ic(BL[k][0], 's')}${BL[k][1]}</label><span class="end">${i ? ib('chevron-up', 'Subir bloco', `ed-up:${i}`) : ''}${D.b.length > 1 ? ib('trash-2', 'Remover bloco', `ed-rm:${i}`) : ''}</span></div>${k === 't' || k === 'c' || k === 'a' ? `<textarea id="b${i}" data-bl="${i}" ${k === 'c' ? 'style="font:14px/22px monospace"' : ''} rows="${Math.min(10, Math.max(3, Math.ceil(x.length / 80) + x.split('\n').length))}">${esc(x)}</textarea>` : `<input id="b${i}" type="text" data-bl="${i}" value="${esc(x)}" placeholder="${k === 'h' ? 'Título da seção' : 'Cole o link'}">`}</div>`).join('')}</div><div><span class="lb">Adicionar bloco</span><div class="chips" style="margin-top:8px">${Object.entries(
          BL,
        )
          .map(
            ([k, [i, l]]) =>
              `<button type="button" class="chip" data-a="ed-add:${k}">${ic(i, 's')}${l}</button>`,
          )
          .join('')}</div></div></section>`
  }</div>
  <aside class="card st16">${field('ed-c', 'Coordenação responsável', sel('ed-c', 'Coordenação responsável', [['', 'Escolha'], ...CK.map((k) => [k, `${k}, ${COORDS[k].n}`])], D.c, 'data-ed="c"'), 'A liderança dela aprova a publicação.')}${field('ed-cat', 'Categoria', sel('ed-cat', 'Categoria', [['', 'Escolha'], ...CATS], D.cat, 'data-ed="cat"'))}${field('ed-vis', 'Quem pode ver', sel('ed-vis', 'Quem pode ver', ['Interno geral', 'Restrito à coordenação'], D.vis, 'data-ed="vis"'))}${field('ed-tags', 'Tags (opcional)', `<input id="ed-tags" type="text" value="${esc(D.tags)}" placeholder="Ex.: git, revisão" data-ed="tags">`)}<fieldset style="border:0;padding:0;margin:0"><legend class="lb">Também aparece em (opcional)</legend><div class="chips" style="margin-top:8px">${CK.map((k) => `<button type="button" class="chip" aria-pressed="${!!D.rel?.includes(k)}" data-a="ed-rel:${k}">${k}</button>`).join('')}</div></fieldset></aside></div></div>`;
};
const dupes = () => {
  const D = S.draft,
    w = norm(D.t)
      .split(/\s+/)
      .filter((x) => x.length > 3);
  if (!w.length || D.id) return '';
  const L = DV()
    .filter((d) => w.some((x) => norm(d.t + d.tags).includes(x)))
    .slice(0, 3);
  return L.length
    ? `<div class="al wa">${ic('copy')}<div><b>Já existe algo parecido?</b>${L.map((d) => `<div><a href="#doc-${d.id}">${d.t}</a> <span class="t2">${d.c}</span></div>`).join('')}</div></div>`
    : '';
};

// Mural, glossário, grafo, especialistas
V.mural = () => {
  const f = st('mu', 'Todos'),
    L = S.req.filter((r) => f === 'Todos' || r.st === f).sort((a, b) => b.v - a.v);
  return (
    band(
      'Mural de pedidos',
      'Não achou na base? Peça aqui. Os votos mostram o que escrever primeiro.',
      {
        ics: ['hand', 'message-square', 'thumbs-up'],
        seed: 33,
        acts: bt('Pedir documentação', 'req-new', 'k', 'plus'),
      },
    ) +
    `<div class="wrap">${chips(
      'mu',
      ['Todos', 'Aberto', 'Em escrita', 'Entregue'].map((x) => [x, x]),
      f,
    )}<div class="g2">${L.map((r) => `<section class="pd u-${r.c}"><button type="button" data-a="vote:${r.id}" aria-pressed="${!!r.me}" aria-label="${r.me ? 'Retirar voto' : 'Votar'} em ${esc(r.t)}, ${r.v} votos" class="vt">${ic('chevron-up')}<b>${r.v}</b><span class="sm">votos</span></button><div class="st8 gr"><div class="row wr" style="gap:8px">${cc(r.c)}${stBadge(r.st)}</div><h3>${esc(r.t)}</h3><p class="sm t2">Pedido por ${per(r.by).n}${r.w ? `, ${r.st === 'Entregue' ? 'escrita' : 'em escrita'} por ${per(r.w).n}` : ''}</p><div>${r.st === 'Entregue' ? `<a class="lk" href="#doc-${r.doc}">Abrir documentação</a>` : r.st === 'Aberto' ? bt('Escrever esta doc', 'req-take:' + r.id, 'o p', 'pencil') : r.w === ME ? bt('Continuar escrevendo', '#editor', 'o p') : ''}</div></div></section>`).join('')}</div></div>`
  );
};
V.glossario = () => {
  const q = st('gq', ''),
    L = GLOSS.filter((g) => !q || norm(g.s + g.d).includes(norm(q))).sort((a, b) =>
      a.s.localeCompare(b.s),
    );
  return (
    band(
      'Glossário',
      'Siglas e termos da Fluxo. A explicação aparece sempre que o termo é citado em docs e cursos.',
      {
        ics: ['book-marked', 'type'],
        seed: 41,
        acts: adm() ? bt('Adicionar termo', 'new:termo', 'k', 'plus') : '',
      },
    ) +
    `<div class="wrap"><div class="flt"><form class="sr" data-f="gq">${ic('search')}<label class="vh" for="gq">Buscar termo</label><input id="gq" type="search" value="${esc(q)}" placeholder="Buscar sigla ou termo" data-live="gq"></form></div>${L.length ? `<dl class="gls">${L.map((g) => `<div class="u-${g.c}"><dt>${esc(g.s)}</dt><dd>${esc(g.d)} <a class="sm b" href="#coord-${g.c.toLowerCase()}">${g.c}</a></dd></div>`).join('')}</dl>` : `<section class="card">${empty('Termo não encontrado', adm() ? 'Adicione a explicação para ajudar a próxima pessoa.' : 'Peça a explicação no mural.', adm() ? bt('Adicionar termo', 'new:termo') : bt('Pedir documentação', 'req-new'))}</section>`}</div>`
  );
};
V.grafo = () => {
  const c = st('gc', 'Todas');
  return (
    band(
      'Mapa do conhecimento',
      'Veja como formações, cursos e docs se ligam entre coordenações.',
      { ics: ['network', 'route'], seed: 52 },
    ) +
    `<div class="wrap"><div class="flt">${chips('gc', [['Todas', 'Todas'], ...CK.map((x) => [x, x])], c)}<span class="end row wr sm">${[
      ['●', 'Formação', 22],
      ['●', 'Curso', 16],
      ['●', 'Doc', 10],
    ]
      .map(
        ([d, l, s]) =>
          `<span class="row" style="gap:6px"><span style="width:${s}px;height:${s}px;border-radius:50%;background:var(--ink)"></span>${l}</span>`,
      )
      .join(
        '',
      )}</span></div><div class="side"><section class="card flush"><svg class="gphx" id="gph" viewBox="0 0 900 600" role="group" aria-label="Mapa de conteúdos ligados"></svg></section><aside class="card" id="gside" aria-live="polite"></aside></div></div>`
  );
};
V.especialistas = () => {
  const q = st('eq', ''),
    L = Object.entries(P).filter(
      ([, p]) => p.st === 'Ativo' && (!q || norm(p.n + p.t + p.c).includes(norm(q))),
    );
  return (
    band('Quem sabe o quê', 'Encontre quem já escreveu, revisou ou ensinou sobre o tema.', {
      ics: ['users', 'message-square', 'award'],
      seed: 61,
    }) +
    `<div class="wrap"><div class="flt"><form class="sr" data-f="eq">${ic('search')}<label class="vh" for="eq">Buscar por tema ou pessoa</label><input id="eq" type="search" value="${esc(q)}" placeholder="Ex.: React, normas, Excel" data-live="eq"></form></div>${L.length ? `<div class="esp">${L.map(([k, p]) => `<section class="u-${p.c}"><span class="fc" aria-hidden="true">${ini(p.n)}</span><div class="gr"><h3>${p.n}</h3><p class="sm t2">${p.cg} da ${p.c}. ${pl(DV().filter((d) => d.by === k).length, 'doc publicada', 'docs publicadas')} e ${pl(COURSES.filter((c) => c.ins === k).length, 'curso criado', 'cursos criados')}.</p></div><div class="chips">${p.t.map((t) => `<button type="button" class="chip" data-a="q:${t}">${t}</button>`).join('')}</div></section>`).join('')}</div>` : `<section class="card">${empty('Ninguém com esse tema ainda', 'Tente outra palavra ou pergunte no mural.', bt('Pedir documentação', 'req-new'))}</section>`}</div>`
  );
};

V.onboarding = () => {
  const m = !adm(),
    L = m ? S.onb.filter((o) => o.ps.some((p) => p[0] === ME)) : S.onb;
  return (
    band(
      m ? 'Sua trilha de cursos' : 'Trilhas de cursos',
      m
        ? 'Os cursos para começar bem na sua coordenação, na ordem sugerida.'
        : 'O caminho de cursos de quem está chegando. Cada trilha tem o próprio prazo.',
      {
        ics: ['route', 'map', 'flag'],
        seed: 72,
        acts: m ? '' : bt('Criar trilha', 'new:trilha', 'k', 'plus'),
      },
    ) +
    `<div class="wrap">${
      L.map((o) => {
        const cs = o.cs.map((i) => by(COURSES, i));
        return `<section class="card u-${o.c}" style="--pc:var(--c);--pon:var(--on)"><header>${tile(o.c)}<div><h2>${esc(o.t)}</h2><p class="sm t2">${o.cg}, prazo de ${esc(o.pz)}, ${pl(cs.length, 'curso', 'cursos')}</p></div><span class="end">${m ? '' : bt('Editar trilha', 'trilha:' + o.id, 'o p', 'pencil')}</span></header>${trilhaOl(o, m)}${m ? '' : o.ps.length ? `<h3 class="b" style="margin:20px 0 8px">Quem está nesta trilha</h3>${o.ps.map(([n, d, late]) => `<div class="li">${av(n, 'u')}<span class="b" style="flex:0 1 180px">${per(n).n}</span><span class="gr">${bar(Math.round((d / cs.length) * 100))}</span><span class="sm nw">${d} de ${cs.length}</span>${late ? bg('Atrasado', 'er', 'clock') : bg('No prazo', 'ok', 'check')}</div>`).join('')}` : '<p class="t2">Ninguém nesta trilha ainda. Ela aparece para novas pessoas no primeiro acesso.</p>'}</section>${m ? `<div class="sec"><h2>Cursos da trilha</h2></div><div class="g3">${cs.map(courseCard).join('')}</div>` : ''}`;
      }).join('') ||
      `<section class="card">${empty('Você não tem trilha de cursos', 'Ela aparece no primeiro acesso, conforme o cargo e a coordenação.', bt('Ver cursos', '#aprender'))}</section>`
    }</div>`
  );
};
V.ranking = () => {
  const L = Object.entries(P)
      .filter(([, p]) => p.st === 'Ativo')
      .sort((a, b) => b[1].pts - a[1].pts),
    pod = [L[1], L[0], L[2]];
  return (
    band('Reconhecimento', 'Pontos para quem escreve, revisa e mantém a base viva.', {
      ics: ['trophy', 'medal', 'star'],
      seed: 85,
    }) +
    `<div class="wrap"><div class="g2"><section class="card"><header><h2>Destaques do ciclo</h2></header><div class="stp">${pod.map(([k, p], i) => `<div>${av(k, 'u u-' + p.c)}<p class="b" style="margin-top:6px">${p.n}</p><p class="sm t2">${p.pts.toLocaleString('pt-BR')} pontos</p><div style="height:${[130, 190, 96][i]}px;background:${['#fcb07b', '#fc4e03', 'var(--subtle)'][i]};color:${i === 2 ? 'var(--ink)' : '#101820'}">${[2, 1, 3][i]}º</div></div>`).join('')}</div></section><section class="card"><header><h2>Como pontua</h2></header>${[
      ['Documentação publicada', 80, 'file-check'],
      ['Curso publicado', 120, 'graduation-cap'],
      ['Pedido do mural entregue', 60, 'hand'],
      ['Sugestão aprovada', 30, 'git-pull-request'],
      ['Revisão de validade', 25, 'shield-check'],
      ['Curso concluído', 10, 'check'],
    ]
      .map(
        ([t, n, i]) =>
          `<div class="li">${ic(i)}<span class="gr">${t}</span><b class="num">${n} pontos</b></div>`,
      )
      .join(
        '',
      )}</section></div><section class="card"><header><h2>Ranking completo</h2></header><ol class="st8">${L.map(([k, p], i) => `<li class="rk u-${p.c}" style="--brand-soft:var(--cs)"><i style="width:${(p.pts / L[0][1].pts) * 100}%"></i><b style="width:24px">${i + 1}</b>${av(k, 'x u')}<span class="${k === ME ? 'b' : ''}">${p.n}${k === ME ? ' (você)' : ''}</span><span class="sm t2">${p.c}</span><span class="end num">${p.pts.toLocaleString('pt-BR')}</span></li>`).join('')}</ol></section></div>`
  );
};

// Assistente
const RESP = [
  [
    /git|branch|commit|conflito/i,
    'Crie uma branch por tarefa a partir da principal e abra um PR com um assunto só. Outra pessoa revisa antes de entrar na principal.',
    ['padrao-git'],
  ],
  [
    /esp32|reinicia|arduino|placa/i,
    'O mais comum é a fonte não aguentar o pico de corrente. Troque a fonte e o cabo, e alimente o relé em separado com o GND em comum.',
    ['esp32-falhas'],
  ],
  [
    /escopo|aditivo|cliente|proposta/i,
    'Registre todo pedido fora do escopo no dia em que ele chega e revise a lista na weekly, com impacto em prazo e custo. Para entender o pedido, use o roteiro de entrevista.',
    ['escopo-aberto', 'entrevista-diagnostico'],
  ],
  [
    /licen|ambient/i,
    'Confirme primeiro qual órgão é responsável no município e peça os documentos de uma vez. Atenção: a doc que usei está com revisão pendente.',
    ['licenciamento'],
  ],
  [
    /excel|planilha|dados/i,
    'Se a limpeza se repete a cada planilha, use o Power Query: os passos ficam gravados e rodam de novo ao atualizar.',
    ['excel-powerquery'],
  ],
];
V.assistente = () =>
  `<div class="wrap" style="max-width:980px;min-height:calc(100vh - 64px);grid-template-rows:auto 1fr auto"><div class="row"><h1 tabindex="-1" style="font:900 48px/1 var(--disp);text-transform:uppercase">Pergunte ao Gnomo</h1>${S.chat.length ? `<span class="end">${bt('Nova conversa', 'chat-new', 'o p')}</span>` : ''}</div><div class="chat" aria-live="polite">${
    S.chat.length
      ? S.chat
          .map(([w, t, src]) =>
            w
              ? `<div class="msg1 me1"><div class="bub">${esc(t)}</div></div>`
              : `<div class="msg1">${gnome()}<div class="bub st12"><p>${esc(t)}</p>${
                  src?.length
                    ? `<div class="st8"><span class="sm b">Fontes</span>${src
                        .map((s) => {
                          const d = by(DOCS, s);
                          return `<a class="row sm" href="#doc-${s}">${tile(d.c, 'style="width:28px;height:28px"')}<span>${d.t}<span class="t2">, revisada em ${d.up}</span></span></a>`;
                        })
                        .join('')}</div>`
                    : ''
                }${src && !src.length ? `<div>${bt('Pedir documentação', 'req-new', 'o p')}</div>` : ''}</div></div>`,
          )
          .join('')
      : `<div style="background:#fc4e03;color:#101820;border-radius:4px;padding:40px;display:flex;gap:32px;align-items:center;flex-wrap:wrap"><span>${gnome().replace('class="gn"', 'class="gn" style="width:150px;height:150px"')}</span><div class="gr" style="min-width:240px"><h2 style="font:900 52px/.95 var(--disp)">Eu leio a base e mostro de onde tirei</h2><p style="margin-top:12px">Só uso o conteúdo que você pode ver. Se não encontrar, eu aviso.</p></div></div><div class="chips">${['Como resolver um conflito no Git?', 'O ESP32 reinicia sozinho, e agora?', 'O cliente pediu algo fora do escopo', 'Como pedir férias?'].map((q) => `<button type="button" class="chip" data-a="ask:${q}">${q}</button>`).join('')}</div>`
  }</div><form class="ask" data-f="chat" style="position:sticky;bottom:16px"><label class="vh" for="cq">Sua pergunta</label>${gnome()}<input id="cq" type="text" placeholder="Pergunte sobre cursos, processos ou problemas" autocomplete="off"><button class="bt" aria-label="Enviar pergunta">${ic('arrow-up')}</button></form></div>`;

V.perfil = () => {
  const p = P[ME],
    tk = S.tok.filter((t) => t.w === ME && t.on);
  return `<header class="band u u-${p.c}"><div class="in"><div class="row wr" style="gap:24px"><span class="av h">${ini(p.n)}</span><div><h1 tabindex="-1">${p.n}</h1><p class="lead">${p.cg}, ${p.c}, ${p.r}</p></div></div><div class="art">${art(p.c, 77 + CK.indexOf(p.c))}</div></div></header><div class="wrap"><div class="g4 k2">${kpi('Pontos no ciclo', p.pts, 'Ver reconhecimento', { c: 'hot', h: '#ranking' })}${kpi('Docs sob sua responsabilidade', DOCS.filter(minha).length, adm() ? 'Inclui docs recebidas de quem saiu' : 'Você aprova as sugestões delas', { h: adm() ? '#docs' : '#contribuicoes' })}${kpi('Cursos concluídos', COURSES.filter((c) => prog(c) === 100).length, 'Com certificado')}${kpi('Favoritos', S.fav.size, 'Docs salvas')}</div><div class="side"><div class="stack"><section class="card"><header><h2>Certificados</h2></header>${
    COURSES.filter((c) => prog(c) === 100)
      .map(
        (c) =>
          `<div class="li"><span style="width:88px;border-radius:8px;overflow:hidden;line-height:0;flex:none">${cArt(c)}</span><span class="gr tt">${c.t}</span>${bt('Ver certificado', 'cert:' + c.id, 'o p')}</div>`,
      )
      .join('') || '<p class="t2">Conclua um curso para receber o primeiro certificado.</p>'
  }</section><section class="card"><header><h2>Favoritos</h2></header>${
    DV()
      .filter((d) => S.fav.has(d.id))
      .map(docRow)
      .join('') || '<p class="t2">Você ainda não salvou nenhuma doc.</p>'
  }</section><section class="card"><header><h2>Tokens para assistentes de IA</h2><span class="end">${bt('Gerar token', 'tok-new', 'o p', 'plus')}</span></header><p class="t2" style="margin-bottom:12px">Conecte o Claude Desktop, o Cursor e outros. O token enxerga só o que você enxerga.</p>${tk.map((t) => `<div class="li">${ic('plug')}<span class="gr"><span class="tt">${esc(t.n)}</span><span class="sm t2" style="display:block">Vale até ${t.e}</span></span>${bt('Revogar', 'tok-rev:' + S.tok.indexOf(t), 'o p')}</div>`).join('') || '<p>Nenhum token ativo.</p>'}</section></div><div class="stack"><section class="card st12"><h2 class="b">Seu acesso</h2><dl class="dl"><dt>Papel</dt><dd>${p.r}</dd><dt>Coordenação</dt><dd>${p.c}</dd></dl><p class="sm t2">A coordenação vem do login da Fluxo. O papel é definido por quem administra.</p></section><section class="card st12"><h2 class="b">Coordenações que acompanha</h2><p class="sm t2">Definem a Home e o resumo semanal.</p><div class="chips">${CK.map((k) => `<button type="button" class="chip" aria-pressed="${S.follow.has(k)}" data-a="follow:${k}">${k}</button>`).join('')}</div></section></div></div></div>`;
};
// O que a pessoa escreveu: sugestões que esperam por ela, envios em aprovação e docs no ar
V.contribuicoes = () => {
  const sg = suasSug(),
    en = S.appr.filter((a) => a.by === ME),
    dv = S.dev.filter((x) => x.by === ME),
    pb = DOCS.filter(minha);
  return (
    band(
      'Suas contribuições',
      'As docs que você escreveu, o que está em aprovação e as sugestões que recebeu.',
      {
        ics: ['pencil', 'file-check', 'git-pull-request'],
        seed: 44,
        acts: bt('Nova documentação', '#editor', 'k', 'plus'),
      },
    ) +
    `<div class="wrap">${sg.length ? `<section class="card"><header><h2>Sugestões para você responder</h2></header>${sg.map((a) => `<div class="st16"><div class="row">${av(a.by)}<div><b>${esc(a.t)}</b><p class="sm t2">${per(a.by).n} sugeriu ${wait(a.d)}, ${esc(a.n)}</p></div></div><div class="diff"><div><b class="sm">Como está</b><p><del>${esc(a.o)}</del></p></div><div><b class="sm">Como fica</b><p><ins>${esc(a.w)}</ins></p></div></div><div class="row wr">${bt('Aprovar sugestão', 'ap-ok:' + a.id, '', 'check')}${bt('Pedir ajustes', 'ap-no:' + a.id, 'o')}</div></div>`).join('')}</section>` : ''}<section class="card"><header><h2>Enviadas para aprovação</h2></header>${en.map((a) => `<div class="li">${tile(a.c)}<span class="gr"><span class="tt">${esc(a.t)}</span><span class="sm t2" style="display:block">${a.k}, enviado ${wait(a.d)}, avaliação da liderança da ${a.c} ou do Admin</span></span>${bg('Em aprovação', 'wa', 'clock')}</div>`).join('') || (dv.length ? '' : '<p class="t2">Nada em aprovação agora.</p>')}${dv.map((a) => `<div class="li">${tile(a.c)}<span class="gr"><span class="tt">${esc(a.t)}</span><span class="sm" style="display:block">Ajuste pedido: ${esc(a.msg)}</span></span>${bg('Devolvida', 'er')}</div>`).join('')}</section><section class="card"><header><h2>No ar</h2></header>${pb.map(docRow).join('') || '<p class="t2">Você ainda não publicou nenhuma doc.</p>'}</section></div>`
  );
};
V.digest = () =>
  band('Resumo da semana', '15 a 21 de dezembro, das coordenações que você acompanha.', {
    ics: ['mail', 'sparkles'],
    seed: 95,
  }) +
  `<div class="wrap"><div class="side"><section class="card"><header><h2>Docs novas e atualizadas</h2></header>${
    DV()
      .filter((d) => S.follow.has(d.c) && +d.up.slice(0, 2) >= 11 && d.up.slice(3) === '12/2026')
      .map(docRow)
      .join('') || '<p class="t2">Nada novo nesta semana.</p>'
  }</section><section class="card st12"><h2 class="b">Receber por e-mail</h2><p class="t2">Enviado toda ${S.cfg.dig.toLowerCase()}, às 8h.</p>${adm() ? bt('Mudar preferências', '#configuracoes', 'o') : bt('Escolher coordenações', '#perfil', 'o')}</section></div><div class="sec"><h2>Vale começar</h2></div><div class="g3">${COURSES.filter(
    (c) => S.follow.has(c.c) && !prog(c) && c.st === 'Publicado',
  )
    .slice(0, 3)
    .map(courseCard)
    .join('')}</div></div>`;
const negado = (t, s, b = '') =>
  `<div class="wrap"><section class="card">${empty(t, s, b)}</section></div>`
    .replace('<h3', '<h1 tabindex="-1"')
    .replace('</h3>', '</h1>');
V.entrar = () => {
  const tb = st('lg', 'flu'),
    esc1 = st('lgp', 0);
  const flu = !esc1
    ? `<p>Use a mesma conta do outro sistema da Fluxo. Nome, coordenação e cargo vêm junto, e a senha fica só lá.</p>${bt('Entrar com a conta Fluxo', 'lg-flu', '', 'log-out')}`
    : `<div><p style="margin-bottom:12px">Escolha a conta para entrar neste protótipo.</p>${S.page.lge ? `<div style="margin-bottom:12px" role="alert">${alertBox('<b>Este acesso foi desativado.</b> Quem sai da Fluxo perde a entrada aqui também. Fale com a liderança da sua coordenação se for um engano.', 'er', 'user-x')}</div>` : ''}${[
        ['marina', 'admin'],
        ['larissa', 'membro'],
        ['julia', 'trainee'],
        ['camila', 'onb'],
        ['igor', 'fora'],
        ['pedro', ''],
      ]
        .map(
          ([k, r]) =>
            `<button type="button" class="conta" data-a="lg-conta:${r}">${av(k, 'u u-' + P[k].c)}<span class="gr"><span class="tt">${P[k].n}</span><span class="sm t2">${P[k].cg} da ${P[k].c}</span></span><span class="sm">${{ admin: 'Admin', trainee: 'Trainee', onb: 'Admin de onboarding' }[r] || (r ? 'Membro' : 'Desativada')}</span></button>`,
        )
        .join('')}</div><div>${bt('Voltar', 'lg-volta', 'o p', 'arrow-left')}</div>`;
  const ext = `<form class="st12" data-f="codigo" novalidate>${field('cod', 'Código do convite', '<input id="cod" type="text" placeholder="Ex.: FLUXOWEB" autocomplete="off" autocapitalize="characters">')}<button class="bt">Abrir o meu convite</button></form><form class="st12" data-f="visita" novalidate style="border-top:1px solid var(--line);padding-top:24px">${field('vem', 'Já tem cadastro? Entre com o seu e-mail', '<input id="vem" type="email" placeholder="voce@example.com" autocomplete="email">')}<button class="bt o">Continuar o curso</button></form>`;
  return `<div class="login"><div class="lf">${mosaic(3, ['graduation-cap', 'workflow', 'cog', 'hard-hat', 'code', 'flask-conical', 'lightbulb', 'file-text'], 8, 8, 0, 'mz')}<h1>O que a Fluxo sabe</h1></div><div class="rt">${marca()}<h2 style="font-size:32px;line-height:40px" tabindex="-1">Entre para continuar</h2><div class="seg" role="tablist" aria-label="Quem é você"><button type="button" role="tab" aria-selected="${tb === 'flu'}" tabindex="${tb === 'flu' ? 0 : -1}" data-a="tab:lg:flu">Sou da Fluxo</button><button type="button" role="tab" aria-selected="${tb !== 'flu'}" tabindex="${tb !== 'flu' ? 0 : -1}" data-a="tab:lg:ext">Tenho um convite</button></div>${tb === 'flu' ? flu : ext}${daFluxo()}</div></div>`;
};
// Convite: primeira tela de quem recebe o link de uma campanha
V.convite = (id) => {
  const c = by(S.camp, id || 'web');
  if (!c) return V.nada();
  const k = by(COURSES, c.cur),
    L = lessons(k),
    cheia = c.f[0] >= c.vag;
  const form =
    c.st !== 'Ativa' || cheia
      ? `<h2 style="font-size:32px;line-height:40px">${cheia && c.st === 'Ativa' ? 'As vagas acabaram' : 'As inscrições terminaram'}</h2><p>${cheia && c.st === 'Ativa' ? 'Todas as vagas desta turma já foram preenchidas.' : `Este convite valia até ${c.fim}.`} Quem já tem cadastro continua entrando normalmente.</p>${bt('Já tenho cadastro', 'lg-ext', 'o')}`
      : `<h2 style="font-size:32px;line-height:40px">Crie a sua conta</h2><form class="st16" data-f="cadastro:${c.id}" novalidate>${field('cn', 'Nome completo', '<input id="cn" type="text" autocomplete="name">', 'É o nome que sai no certificado.')}${field('ce', 'E-mail', '<input id="ce" type="email" placeholder="voce@example.com" autocomplete="email">')}${field('cc', 'Área de interesse', sel('cc', 'Área de interesse', [['', 'Escolha'], ...CK.map((x) => [x, COORDS[x].n])], ''), 'Não muda o que você pode ver.')}<div class="fd"><label class="ck"><input type="checkbox" id="cl">Concordo que a Fluxo use estes dados para o meu acesso e certificado.</label><span class="msg" id="cl-m" hidden></span></div><button class="bt">Criar conta e começar</button></form><p class="sm">Já tem cadastro? <button type="button" class="lk" data-a="lg-ext">Entrar com o e-mail</button></p>`;
  return `<div class="login cv1 u-${k.c}"><div class="lf">${cArt(k)}<div class="cvt"><p class="b">Convite para um curso da Fluxo</p><h1 tabindex="-1">${esc(k.t)}</h1><p class="lead">${esc(k.d)}</p><dl class="row wr">${[
    ['Aulas', L.length],
    ['Carga horária', k.h + ' h'],
    ['Acesso', c.val],
    ['Vagas livres', c.vag - c.f[0]],
  ]
    .map(([a, b]) => `<div><dt class="sm">${a}</dt><dd>${b}</dd></div>`)
    .join('')}</dl></div></div><div class="rt">${marca()}${form}${daFluxo()}</div></div>`;
};
V.nada = () =>
  negado(
    'Essa página não existe',
    'O endereço mudou ou o conteúdo foi arquivado.',
    bt('Voltar ao início', S.role === 'visitante' ? '#portal-externo' : '#home'),
  );
