// Navegação, ações e estado
{
  const NAV = [
    [
      '',
      [
        ['Home', 'home', 'house'],
        ['Onboarding', 'campanha-onboarding', 'flag', 'l'],
        ['Aprender', 'aprender', 'graduation-cap'],
        ['Coordenações', 'coordenacoes', 'network', 'c'],
        ['Documentações', 'docs', 'file-text'],
        ['Mural de pedidos', 'mural', 'hand'],
        ['Assistente', 'assistente', 'sparkles'],
        ['Suas contribuições', 'contribuicoes', 'pencil', 'm'],
      ],
    ],
    [
      'Gestão',
      [
        ['Painel', 'painel', 'gauge'],
        ['Aprovações', 'aprovacoes', 'circle-check-big', 'n'],
        ['Saúde da base', 'curadoria', 'shield-check'],
        ['Conteúdos', 'conteudos', 'layers'],
        ['Pessoas', 'pessoas', 'user-check'],
        ['Campanhas', 'campanhas', 'megaphone'],
        ['Analytics', 'analytics', 'chart-column'],
        ['Integrações de IA', 'integracoes', 'plug'],
        ['Auditoria', 'auditoria', 'scroll-text'],
      ],
    ],
    [
      'Descobrir',
      [
        ['Trilhas de cursos', 'onboarding', 'route'],
        ['Glossário', 'glossario', 'book-marked'],
        ['Mapa', 'grafo', 'compass'],
        ['Quem sabe o quê', 'especialistas', 'users'],
        ['Reconhecimento', 'ranking', 'trophy'],
      ],
    ],
  ];
  const PAR = {
    doc: 'docs',
    editor: 'docs',
    formacao: 'aprender',
    curso: 'aprender',
    aula: 'aprender',
    montar: 'conteudos',
    apresentar: 'docs',
    campanha: 'campanhas',
    coord: 'coordenacoes',
  };
  const GEST = [...NAV[1][1].map((x) => x[1]), 'montar', 'campanha', 'configuracoes'],
    VISIT = ['portal-externo', 'certificados', 'aula', 'convite', 'entrar', 'mapa'];
  const VERS = [
      ['admin', 'Admin'],
      ['fora', 'Membro'],
      ['visitante', 'Visitante'],
      ['trainee', 'Trainee', 1],
      ['onb', 'Admin de onboarding', 1],
      ['buddy', 'Buddy', 1],
    ],
    INICIO = {
      admin: 'home',
      membro: 'home',
      trainee: 'campanha-onboarding',
      onb: 'campanha-onboarding',
      buddy: 'campanha-onboarding',
      fora: 'home',
      visitante: 'portal-externo',
    };
  // Troca a pessoa que está usando o protótipo: guarda o que é dela e carrega o da outra
  const SEUS = [
    'done',
    'exd',
    'op',
    'vp',
    'fav',
    'useful',
    'follow',
    'noti',
    'chat',
    'draft',
    'mods',
    'page',
  ];
  function setRole(r) {
    if (!r || r === S.role) return;
    SES[S.role] = {
      me: ME,
      votos: new Set(S.req.filter((q) => q.me).map((q) => q.id)),
      ...Object.fromEntries(SEUS.map((k) => [k, S[k]])),
    };
    const n = SES[r],
      comum = Object.fromEntries(Object.entries(S.page).filter(([k]) => /^(cm|dv)-/.test(k)));
    SEUS.forEach((k) => (S[k] = n[k]));
    Object.assign(S.page, comum);
    S.req.forEach((q) => (q.me = n.votos.has(q.id) ? 1 : 0));
    ME = n.me;
    S.role = r;
    open = false;
  }
  // Diz por que a tela não abre para este papel, ou nada quando abre
  const barrado = ([v, a]) => {
    const x = v === 'aula' && a.startsWith('x-');
    if (S.role === 'visitante')
      return VISIT.includes(v) &&
        (v !== 'aula' ||
          (a.replace(/-\d+$/, '') === 'x-' + S.vis.cur &&
            S.ext.find((e) => e.n === ME)?.st !== 'Revogado'))
        ? ''
        : 'v';
    if (GEST.includes(v) && !adm()) return 'g';
    if (v === 'campanha-onboarding' && !podeCamp()) return 'l';
    return v === 'portal-externo' || v === 'certificados' || x ? 'x' : '';
  };
  const recado = (m) => {
    const b = (r) => bt(`Ver como ${VERS.find((x) => x[0] === r)[1]}`, `papel:${r}:1`, 'o');
    return m === 'l'
      ? negado(
          'Você não participa deste onboarding',
          'O cronograma, a gamificação e o ranking são só de quem participa do onboarding. Se você deveria estar, fale com quem cuida dele.',
          `<div class="acts" style="margin-top:8px">${bt('Voltar ao início', '#home')}${b('trainee')}</div>`,
        )
      : m === 'g'
        ? negado(
            'Só quem administra abre esta tela',
            `O seu papel é ${P[ME].r}. Se você precisa deste acesso, fale com a liderança da sua coordenação.`,
            `<div class="acts" style="margin-top:8px">${bt('Voltar ao início', '#home')}${b('admin')}</div>`,
          )
        : m === 'v'
          ? topoV() +
            negado(
              'Esta tela é só para quem é da Fluxo',
              'Com o seu convite, você vê o curso liberado e os seus certificados.',
              `<div class="acts" style="margin-top:8px">${bt('Ir para o meu curso', '#portal-externo')}${b('fora')}</div>`,
            )
          : negado(
              'Esta tela é do visitante',
              'Ela mostra o curso liberado por uma campanha.',
              b('visitante'),
            );
  };
  const SOLO = ['entrar', 'convite', 'portal-externo', 'certificados', 'apresentar', 'aula'],
    TIT = Object.fromEntries(
      MAPA.flatMap((g) => g[1].map(([t, h]) => [V[h] ? h : h.split('-')[0], t])),
    );
  let open = false,
    dark = false,
    cur = ['home', ''];
  const parse = () => {
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    if (V[h] && h !== 'nada') return [h, ''];
    const m = h.match(
      /^(convite|coord|doc|editor|formacao|curso|aula|montar|campanha|apresentar)-(.+)$/,
    );
    return m ? [m[1], m[2]] : ['nada', ''];
  };

  const comNav = (l) => l.filter((x) => (x[3] !== 'm' || !adm()) && (x[3] !== 'l' || podeCamp()));
  const GRP = {
    de: ['Descobrir', [NAV[0][1][5], NAV[0][1][6], ...NAV[2][1]]],
    ge: ['Gestão', [...NAV[1][1], ['Configurações', 'configuracoes', 'settings']]],
  };
  const nLink = ([t, h, i, x], cls, on, ico = 1) =>
    h === 'ranking' && !S.cfg.rank
      ? ''
      : `<a class="${cls}" href="#${h}" ${cls === 'nli' ? 'role="menuitem"' : ''} ${on === h ? 'aria-current="page"' : ''}>${ico ? ic(i) : ''}${t}${x === 'n' && pend() ? `<span class="n">${pend()}<span class="vh"> pendentes</span></span>` : ''}</a>`;
  function navTopo() {
    const [v] = cur,
      on = PAR[v] || v,
      inG = (k) => GRP[k][1].some((x) => x[1] === on),
      nw = S.noti.filter((n) => n[3]).length;
    const dd = (k, t, act, n) =>
      `<button type="button" class="mi" data-a="nav:${k}" aria-haspopup="menu" aria-expanded="false" ${act ? 'aria-current="page"' : ''}>${t}${n ? `<span class="n">${n}<span class="vh"> pendentes</span></span>` : ''}${ic('chevron-down')}</button>`;
    $('#top').innerHTML =
      `<div class="tn"><a class="lg" href="#home" aria-label="Escola de Caveiras, ir para a Home">${skull()}${NOME}</a><nav aria-label="Principal">${nLink(NAV[0][1][0], 'mi', on, 0)}${podeCamp() ? nLink(NAV[0][1][1], 'mi', on, 0) : ''}${nLink(NAV[0][1][2], 'mi', on, 0)}${dd('co', 'Coordenações', on === 'coordenacoes')}${nLink(NAV[0][1][4], 'mi', on, 0)}${dd('de', 'Descobrir', inG('de'))}${adm() ? dd('ge', 'Gestão', inG('ge'), pend()) : nLink(['Contribuições', 'contribuicoes', 'pencil'], 'mi', on, 0)}</nav><div class="tr"><button type="button" class="find" data-a="pal" aria-label="Buscar">${ic('search')}<span>Buscar...</span><kbd>Ctrl K</kbd></button><button type="button" class="ib" data-a="bell" aria-haspopup="menu" aria-label="Notificações, ${nw} novas">${ic('bell')}${nw ? `<span class="dot">${nw}</span>` : ''}</button><button type="button" class="avb" data-a="nav:me" aria-haspopup="menu" aria-expanded="false" aria-label="Sua conta: ${P[ME].n}, ${P[ME].r}">${av(ME)}${ic('chevron-down', 's')}</button></div></div>${adm() && inG('ge') ? `<nav class="tg" aria-label="Gestão"><div>${GRP.ge[1].map((x) => nLink(x, 'tgl', on, 0)).join('')}</div></nav>` : ''}`;
    $('.tgl[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function barra() {
    $('#mlg').innerHTML ||= skull();
    const bts = (g) =>
      VERS.filter((x) => (x[2] || 0) === g)
        .map(
          ([r, t]) =>
            `<button type="button" data-a="papel:${r}" aria-pressed="${S.role === r && !/entrar|convite/.test(cur[0])}">${t}</button>`,
        )
        .join('');
    $('#cmp').innerHTML =
      `<span>Ver como</span>${bts(0)}<i class="sep" aria-hidden="true"></i><span>Onboarding</span>${bts(1)}<i class="sep" aria-hidden="true"></i><button type="button" data-a="papel:entrar" aria-pressed="${/entrar|convite/.test(cur[0])}">Login</button>`;
  }
  const MENU = {
    co: () =>
      `<div class="mg mgc">${CK.map((k) => `<a role="menuitem" class="mc u-${k}" href="#coord-${k.toLowerCase()}">${ic(COORDS[k].ic)}<b>${k}</b><span>${COORDS[k].n}</span></a>`).join('')}</div><a class="nli b" role="menuitem" href="#coordenacoes">Ver todas as coordenações${ic('arrow-right')}</a>`,
    de: () =>
      `<div class="mg">${GRP.de[1].map((x) => nLink(x, 'nli', PAR[cur[0]] || cur[0])).join('')}</div>`,
    ge: () =>
      `<div class="mg mg2">${GRP.ge[1].map((x) => nLink(x, 'nli', PAR[cur[0]] || cur[0])).join('')}</div>`,
    me: () =>
      `<div class="mgm"><b>${P[ME].n}</b><span class="sm t2">${P[ME].cg}, ${P[ME].c}</span><span class="sm t2">Papel: ${P[ME].r}</span></div><a role="menuitem" href="#perfil">${ic('user')}Seu perfil</a><button type="button" role="menuitem" data-a="dark">${ic('moon')}${dark ? 'Usar modo claro' : 'Usar modo escuro'}</button><a role="menuitem" href="#entrar">${ic('log-out')}Sair</a>`,
  };

  function side() {
    barra();
    if (S.role === 'visitante') return;
    navTopo();
    const [v, a] = cur,
      on = PAR[v] || v,
      sc = $('nav.menu')?.scrollTop || 0,
      nw = S.noti.filter((n) => n[3]).length;
    $('#side').innerHTML =
      `<div class="me"><a href="#perfil">${av(ME)}<span><strong>${P[ME].n}</strong><small>${P[ME].r}, ${P[ME].c}</small></span></a><button type="button" class="ib" data-a="bell" aria-haspopup="menu" aria-label="Notificações, ${S.noti.filter((n) => n[3]).length} novas">${ic('bell')}${S.noti.some((n) => n[3]) ? `<span class="dot">${S.noti.filter((n) => n[3]).length}</span>` : ''}</button></div>
  <button type="button" class="find" data-a="pal">${ic('search')}Buscar...<kbd>Ctrl K</kbd></button>
  <nav class="menu" aria-label="Principal">${NAV.filter(([g]) => g !== 'Gestão' || adm())
    .map(
      ([g, l]) =>
        `${g ? `<h2>${g}</h2>` : ''}${comNav(l)
          .map(([t, h, i, x]) =>
            h === 'ranking' && !S.cfg.rank
              ? ''
              : x === 'c'
                ? `<div class="row" style="gap:0"><a class="mi" href="#${h}" ${on === h && !a ? 'aria-current="page"' : ''}>${ic(i)}${t}</a><button type="button" class="ib" style="width:36px;height:36px" data-a="navc" aria-expanded="${open}" aria-label="Mostrar coordenações">${ic(open ? 'chevron-up' : 'chevron-down')}</button></div>${open ? `<div class="sub">${CK.map((k) => `<a class="mi" href="#coord-${k.toLowerCase()}" ${v === 'coord' && a === k.toLowerCase() ? 'aria-current="page"' : ''}>${tile(k)}${k}</a>`).join('')}</div>` : ''}`
                : `<a class="mi" href="#${h}" ${on === h ? 'aria-current="page"' : ''}>${ic(i)}${t}${x === 'n' && pend() ? `<span class="n">${pend()}<span class="vh"> pendentes</span></span>` : ''}</a>`,
          )
          .join('')}`,
    )
    .join('')}</nav>
  <div class="low">${adm() ? `<a class="mi" href="#configuracoes" ${on === 'configuracoes' ? 'aria-current="page"' : ''}>${ic('settings')}Configurações</a>` : ''}<button type="button" class="mi" role="switch" aria-checked="${dark}" data-a="dark">${ic('moon')}Modo escuro<span class="sw"></span></button><a class="mi" href="#entrar">${ic('log-out')}Sair</a></div>`;
    const M = $('nav.menu'),
      at = $('[aria-current]', M);
    M.scrollTop = sc;
    if (at) {
      const r = at.getBoundingClientRect(),
        q = M.getBoundingClientRect();
      if (r.top < q.top || r.bottom > q.bottom) M.scrollTop += r.top - q.top - q.height / 2;
    }
  }
  // Depois de desenhar a aula: devolve a rolagem, mostra a aula ativa na lista e encerra o carregamento do vídeo
  let ldT;
  function aulaPronta(keep, pm, cl) {
    const l = $('#cl'),
      on = $('.lr.on', l);
    l.scrollTop = cl || 0;
    if (keep) $('#pm').scrollTop = pm || 0;
    else if (on) {
      const r = on.getBoundingClientRect(),
        q = l.getBoundingClientRect();
      if (r.bottom > q.bottom || r.top < q.top) l.scrollTop += r.top - q.top - q.height / 3;
    }
    const b = $('#pl');
    clearTimeout(ldT);
    if (b) {
      ldT = setTimeout(() => {
        S.page.ldd = b.dataset.k;
        $('.vld')?.remove();
      }, 900);
      if (S.vrun === b.dataset.k) A.play([], b);
    }
  }
  function render(keep) {
    const [v, a] = cur,
      y = scrollY,
      f = document.activeElement?.id,
      fa = document.activeElement?.closest?.('#main') && document.activeElement.dataset.a,
      pm = $('#pm')?.scrollTop,
      cl = $('#cl')?.scrollTop,
      m = $('#main'),
      blq = barrado(cur),
      solo = S.role === 'visitante' || (SOLO.includes(v) && !blq);
    const sel0 = f && document.activeElement.selectionStart;
    $('#app').classList.toggle('solo', solo);
    document.body.classList.toggle('livre', solo);
    document.body.classList.add('topo');
    m.className =
      v === 'coord' && !blq && COORDS[a.toUpperCase()] ? `uni u-${a.toUpperCase()}` : '';
    ['aula', 'apresentar'].forEach((k, i) =>
      document.body.classList.toggle(['aulando', 'apres'][i], v === k && !blq),
    );
    m.innerHTML =
      (blq ? recado(blq) : V[v](a)) +
      (['apresentar', 'entrar', 'convite', 'aula'].includes(v) && !blq
        ? ''
        : `<footer class="foot"><span>Protótipo com dados fictícios</span>${solo ? '' : '<a href="#mapa">Mapa de telas</a>'}</footer>`);
    side();
    if (v === 'grafo' && !blq) graph();
    if (keep) {
      scrollTo(0, y);
      if (f && $('#' + CSS.escape(f))) {
        const e = $('#' + CSS.escape(f));
        e.focus({ preventScroll: true });
        try {
          if (sel0 != null) e.setSelectionRange(sel0, sel0);
        } catch {}
      }
    } else {
      scrollTo(0, 0);
    }
    if (keep && !f && fa) $(`#main [data-a="${CSS.escape(fa)}"]`)?.focus({ preventScroll: true });
    if ($('.player')) aulaPronta(keep, pm, cl);
    FX.tela(keep, v);
    document.title = `${TIT[v] || 'Plataforma'} | Escola de Caveiras`;
  }
  const go = (h) => {
    if (location.hash === '#' + h) route();
    else location.hash = h;
  };
  function route() {
    closeDlg();
    popOff();
    tipOff();
    menu(0);
    clearInterval(tick);
    S.vrun = 0;
    const rv = location.hash.match(/^#ver-(admin|membro|trainee|onb|buddy|fora|visitante)$/);
    if (rv) {
      setRole(rv[1]);
      history.replaceState(null, '', '#' + INICIO[rv[1]]);
    }
    const n = parse();
    if (n[0] !== cur[0] || n[1] !== cur[1]) {
      if (n[0] === 'curso') S.page.ct = 'mat';
      if (n[0] === 'apresentar') S.page.sl = 0;
      if (n[0] === 'coord') {
        S.page.co = 'geral';
        S.page.col = 'Todos';
      }
    }
    cur = n;
    if (/^#(portal-externo|certificados|aula-x-)/.test(location.hash) && adm() && !routed)
      setRole('visitante');
    if (n[0] === 'coord') open = true;
    if (n[0] === 'entrar') S.page.lge = 0;
    render();
    if (routed) $('#main h1')?.focus({ preventScroll: true });
    routed = 1;
    if (n[0] === 'campanha-onboarding') campAterrissa(1);
    else lvAvisoDesc();
  }
  let routed = 0,
    tick;
  const re = () => render(1);
  function menu(o) {
    $('#side').classList.toggle('on', !!o);
    $('#veil').hidden = !o;
  }

  // menus suspensos e dicas
  let popBtn;
  const popOff = (f) => {
    const p = $('.pop');
    if (p) {
      p.remove();
      popBtn?.setAttribute('aria-expanded', 'false');
      if (f) popBtn?.focus();
    }
  };
  function pop(b, html, left) {
    const was = popBtn === b && $('.pop');
    popOff();
    if (was) return;
    popBtn = b;
    b.setAttribute('aria-expanded', 'true');
    const p = document.createElement('div');
    p.className = 'pop' + (b.closest('#top') ? ' fx' : '');
    p.setAttribute('role', 'menu');
    p.innerHTML = html;
    document.body.append(p);
    const r = b.getBoundingClientRect(),
      w = p.offsetWidth,
      h = p.offsetHeight;
    p.style.left =
      Math.max(8, Math.min(innerWidth - w - 8, left ? r.left : r.right - w)) +
      (b.closest('#top') ? 0 : scrollX) +
      'px';
    p.style.top =
      (r.bottom + h + 8 > innerHeight ? Math.max(8, r.top - h - 4) : r.bottom + 4) +
      (b.closest('#top') ? 0 : scrollY) +
      'px';
    $('button,a', p)?.focus();
  }
  const tipOff = () => {
    $('#tip')?.remove();
  };
  function tip(e) {
    tipOff();
    const t = document.createElement('div');
    t.id = 'tip';
    t.setAttribute('role', 'tooltip');
    t.textContent = e.dataset.tip;
    (e.closest('dialog') || document.body).append(t);
    const r = e.getBoundingClientRect(),
      inD = e.closest('dialog');
    if (inD) {
      t.style.position = 'fixed';
    }
    const ox = inD ? 0 : scrollX,
      oy = inD ? 0 : scrollY;
    t.style.left =
      Math.max(
        8,
        Math.min(innerWidth - t.offsetWidth - 8, r.left + r.width / 2 - t.offsetWidth / 2),
      ) +
      ox +
      'px';
    t.style.top =
      (r.top - t.offsetHeight - 8 < 0 ? r.bottom + 8 : r.top - t.offsetHeight - 8) + oy + 'px';
  }

  // mapa do conhecimento
  function graph() {
    const c = S.page.gc,
      N = [],
      E = [],
      id = {};
    const add = (k, t, co, r, h) => {
      id[k] = N.length;
      N.push({ k, t, c: co, r, h, x: 0, y: 0 });
    };
    FORMS.forEach((f) => add('f' + f.id, f.t, f.c, 24, 'formacao-' + f.id));
    COURSES.forEach((x) => add('c' + x.id, x.t, x.c, 15, 'curso-' + x.id));
    DV().forEach((d) => add('d' + d.id, d.t, d.c, 9, 'doc-' + d.id));
    const link = (a, b) => {
      if (id[a] != null && id[b] != null && !E.some((e) => e[0] === id[a] && e[1] === id[b]))
        E.push([id[a], id[b]]);
    };
    FORMS.forEach((f) => f.cs.forEach((x) => link('f' + f.id, 'c' + x)));
    DOCS.forEach((d) => d.rel.forEach((x) => link('c' + x, 'd' + d.id)));
    COURSES.forEach((x) => x.docs?.forEach((d) => link('c' + x.id, 'd' + d)));
    COURSES.forEach((x) =>
      x.rel.forEach((k) => link('f' + FORMS.find((f) => f.c === k).id, 'c' + x.id)),
    );
    S.onb.forEach((o) =>
      o.cs.forEach((x) => link('f' + FORMS.find((f) => f.c === o.c).id, 'c' + x)),
    );
    const r = rng(77);
    N.forEach((n) => {
      const a = (CK.indexOf(n.c) / 5) * 6.283 - 1.57;
      n.x = 450 + Math.cos(a) * 270 + r() * 90 - 45;
      n.y = 300 + Math.sin(a) * 185 + r() * 90 - 45;
      n.hx = 450 + Math.cos(a) * 290;
      n.hy = 300 + Math.sin(a) * 195;
    });
    for (let s = 0; s < 260; s++) {
      for (let i = 0; i < N.length; i++) {
        const a = N[i];
        a.x += (a.hx - a.x) * 0.012;
        a.y += (a.hy - a.y) * 0.012;
        for (let j = i + 1; j < N.length; j++) {
          const b = N[j],
            dx = a.x - b.x,
            dy = a.y - b.y,
            q = Math.hypot(dx, dy) || 1,
            m = a.r + b.r + 30;
          if (q < m) {
            const k = ((m - q) / q) * 0.4;
            a.x += dx * k;
            a.y += dy * k;
            b.x -= dx * k;
            b.y -= dy * k;
          }
        }
      }
      E.forEach(([i, j]) => {
        const a = N[i],
          b = N[j],
          dx = b.x - a.x,
          dy = b.y - a.y,
          q = Math.hypot(dx, dy) || 1,
          k = ((q - 80) / q) * 0.02;
        a.x += dx * k;
        a.y += dy * k;
        b.x -= dx * k;
        b.y -= dy * k;
      });
      N.forEach((n) => {
        n.x = Math.max(40, Math.min(860, n.x));
        n.y = Math.max(36, Math.min(556, n.y));
      });
    }
    const xs = N.map((n) => n.x),
      ys = N.map((n) => n.y),
      x0 = Math.min(...xs),
      y0 = Math.min(...ys),
      kx = 760 / (Math.max(...xs) - x0),
      ky = 470 / (Math.max(...ys) - y0);
    N.forEach((n) => {
      n.x = 70 + (n.x - x0) * kx;
      n.y = 50 + (n.y - y0) * ky;
    });
    const seln = N[id[S.page.gn] ?? 0],
      near = new Set([seln]);
    E.forEach(([i, j]) => {
      if (N[i] === seln) near.add(N[j]);
      if (N[j] === seln) near.add(N[i]);
    });
    const vis = (n) => c === 'Todas' || n.c === c;
    $('#gph').innerHTML =
      E.map(([i, j]) => {
        const a = N[i],
          b = N[j],
          h = a === seln || b === seln;
        return `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="${h ? 'var(--ink)' : 'var(--line2)'}" stroke-width="${h ? 3 : 1.25}" stroke-opacity="${vis(a) || vis(b) ? (h ? 1 : 0.5) : 0.08}"/>`;
      }).join('') +
      N.map(
        (n) =>
          `<g class="nd" tabindex="0" role="button" aria-label="${esc(n.t)}, ${n.c}" data-a="gn:${n.k}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})" opacity="${vis(n) ? 1 : 0.15}"><circle r="${n.r + 8}" fill="transparent"/><circle r="${n.r}" fill="${HUE[n.c]}" stroke="${n === seln ? 'var(--ink)' : 'var(--surface)'}" stroke-width="${n === seln ? 4 : 2}"/></g>`,
      ).join('') +
      N.filter((n) => vis(n) && (n.r > 20 || n === seln))
        .map(
          (n) =>
            `<text x="${n.x}" y="${n.y + n.r + 18}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)" stroke="var(--surface)" stroke-width="5" paint-order="stroke" pointer-events="none">${esc(n.t)}</text>`,
        )
        .join('');
    near.delete(seln);
    $('#gside').innerHTML =
      `<div class="st12 u-${seln.c}"><div>${cc(seln.c)}</div><h2 style="font:800 32px/1.05 var(--disp)">${esc(seln.t)}</h2><div>${bt('Abrir', '#' + seln.h)}</div><h3 class="b" style="margin-top:8px">Ligado a</h3><div>${[...near].map((n) => `<button type="button" class="les" data-a="gn:${n.k}"><span style="width:14px;height:14px;border-radius:50%;background:${HUE[n.c]};flex:none"></span><span class="gr">${esc(n.t)}</span><span class="sm t2">${n.c}</span></button>`).join('') || '<p class="t2">Sem ligações ainda.</p>'}</div></div>`;
  }

  const reqForm = (t) =>
    modal(
      'Pedir documentação',
      field(
        'rq-t',
        'O que você precisa saber?',
        `<input id="rq-t" type="text" value="${esc(t || '')}" placeholder="Ex.: Como pedir acesso ao servidor">`,
      ) +
        field(
          'rq-c',
          'Coordenação que deve responder',
          sel(
            'rq-c',
            'Coordenação',
            [['', 'Escolha'], ...CK.map((k) => [k, `${k}, ${COORDS[k].n}`])],
            '',
          ),
        ),
      `${bt('Cancelar', 'close', 'o')}<button class="bt">Publicar pedido</button>`,
      {
        ok: () => {
          if (
            !need([
              ['rq-t', 'Escreva o que você precisa.'],
              ['rq-c', 'Escolha uma coordenação.'],
            ])
          )
            return;
          const n = {
            id: 'r' + Date.now(),
            t: $('#rq-t').value.trim(),
            c: $('#rq-c').value,
            by: ME,
            v: 1,
            me: 1,
            st: 'Aberto',
          };
          S.req.push(n);
          S.page.mu = 'Todos';
          go('mural');
          toast('Pedido publicado', () => {
            S.req.splice(S.req.indexOf(n), 1);
            re();
          });
          return true;
        },
      },
    );
  const campForm = (cur0) =>
    modal(
      'Criar campanha',
      field(
        'cp-t',
        'Nome da campanha',
        '<input id="cp-t" type="text" placeholder="Ex.: Semana de tecnologia">',
      ) +
        field(
          'cp-c',
          'Curso',
          sel(
            'cp-c',
            'Curso',
            [
              ['', 'Escolha'],
              ...COURSES.filter((c) => c.st === 'Publicado').map((c) => [c.id, `${c.t}, ${c.c}`]),
            ],
            cur0 || '',
          ),
        ) +
        `<div class="g2" style="gap:16px">${field('cp-k', 'Código de acesso', '<input id="cp-k" type="text" placeholder="Ex.: TECH27" autocapitalize="characters">')}${field('cp-v', 'Vagas', '<input id="cp-v" type="number" min="1" value="100">')}${field('cp-f', 'Inscrições até', '<input id="cp-f" type="date" min="2026-12-22" value="2027-02-28">')}${field('cp-a', 'Validade do acesso', sel('cp-a', 'Validade', ['30 dias', '60 dias', 'Vitalício'], '60 dias'))}</div>` +
        alertBox(
          'Docs internas e comentários ficam escondidos. A pessoa externa vê só o curso, os materiais públicos e o certificado.',
        ),
      `${bt('Cancelar', 'close', 'o')}<button class="bt">Criar campanha</button>`,
      {
        ok: () => {
          if (
            !need([
              ['cp-t', 'Dê um nome para a campanha.'],
              ['cp-c', 'Escolha o curso.'],
              [
                'cp-k',
                'Use de 4 a 12 letras ou números, sem repetir um código.',
                (v) =>
                  /^[a-z0-9]{4,12}$/i.test(v.trim()) &&
                  !S.camp.some((c) => c.cod === v.trim().toUpperCase()),
              ],
              ['cp-v', 'Informe pelo menos 1 vaga.', (v) => +v >= 1],
              ['cp-f', 'Escolha uma data a partir de hoje.', (v) => v >= '2026-12-22'],
            ])
          )
            return;
          const id = 'n' + S.camp.length,
            cu = by(COURSES, $('#cp-c').value);
          S.camp.unshift({
            id,
            t: $('#cp-t').value.trim(),
            cur: cu.id,
            cod: $('#cp-k').value.trim().toUpperCase(),
            by: ME,
            ini: '22/12/2026',
            fim: $('#cp-f').value.split('-').reverse().join('/'),
            vag: +$('#cp-v').value,
            val: $('#cp-a').value,
            st: 'Ativa',
            f: [0, 0, 0, 0],
            or: [],
          });
          cu.vis = 'Externo / Campanha';
          log('Criou a campanha', $('#cp-t').value.trim(), 'Campanha');
          go('campanha-' + id);
          toast('Campanha criada');
          return true;
        },
      },
    );
  const pal = () => {
    if (S.role === 'visitante' || cur[0] === 'entrar') return;
    modal(
      'Buscar na plataforma',
      `<label class="vh" for="pq">Buscar</label><input id="pq" type="search" placeholder="Curso, doc, pílula ou sigla" autocomplete="off"><div id="pr"></div>`,
      '',
      {
        ok: () => {
          S.page.q = $('#pq').value;
          S.page.bk = 'Tudo';
          go('busca');
          return true;
        },
      },
    );
    palR();
  };
  const palR = () => {
    const q = $('#pq').value,
      L = q
        ? find(q).slice(0, 7)
        : [
            ['Nova documentação', 'editor', 'plus'],
            ...(adm()
              ? [
                  ['Aprovações', 'aprovacoes', 'circle-check-big'],
                  ['Campanhas', 'campanhas', 'megaphone'],
                ]
              : [
                  ['Suas contribuições', 'contribuicoes', 'pencil'],
                  ['Aprender', 'aprender', 'graduation-cap'],
                ]),
            ['Mapa de telas', 'mapa', 'map'],
          ];
    $('#pr').innerHTML =
      (q
        ? L.map(
            (r) =>
              `<${r.h ? `a href="#${r.h}"` : `button type="button" data-a="${r.a}"`} class="les" style="text-decoration:none">${ic(r.i)}<span class="gr">${r.t}</span><span class="sm t2">${r.k}, ${r.c}</span></${r.h ? 'a' : 'button'}>`,
          ).join('')
        : L.map(
            ([t, h, i]) =>
              `<a class="les" href="#${h}" style="text-decoration:none">${ic(i)}${t}</a>`,
          ).join('')) ||
      '<p class="t2" style="padding:12px">Nada encontrado. Pressione Enter para ver opções.</p>';
  };
  const NEW = {
    termo: [
      'Adicionar termo',
      'Adicionar termo',
      () =>
        field('n1', 'Sigla ou termo', '<input id="n1" type="text" placeholder="Ex.: OEE">') +
        field(
          'n2',
          'Explicação',
          '<textarea id="n2" placeholder="Uma frase que qualquer coordenação entenda"></textarea>',
        ),
      () => {
        GLOSS.push({ s: $('#n1').value.trim(), d: $('#n2').value.trim(), c: $('#n3').value });
        return 'Termo adicionado';
      },
    ],
    pilula: [
      'Criar pílula',
      'Publicar pílula',
      () =>
        field(
          'n1',
          'Título',
          '<input id="n1" type="text" placeholder="Ex.: Três perguntas antes da visita">',
        ) +
        field(
          'n2',
          'Conteúdo',
          '<textarea id="n2" placeholder="Até 2 minutos de leitura"></textarea>',
        ),
      () => {
        PILLS.unshift({
          id: 'p' + Date.now(),
          t: $('#n1').value.trim(),
          c: $('#n3').value,
          k: 'Leitura',
          m: '1 min',
          ic: 'lightbulb',
          b: $('#n2').value.trim(),
        });
        return 'Pílula publicada';
      },
    ],
    formacao: [
      'Criar formação',
      'Criar formação',
      () =>
        field('n1', 'Nome', '<input id="n1" type="text" placeholder="Ex.: Análise de dados">') +
        field('n2', 'O que a pessoa aprende', '<textarea id="n2"></textarea>'),
      () => {
        const k = $('#n3').value;
        FORMS.unshift({
          id: 'f' + Date.now(),
          t: $('#n1').value.trim(),
          c: k,
          lv: 'Iniciante',
          cs: [COURSES.find((c) => c.c === k && c.st === 'Publicado').id],
          sk: ['A definir'],
          pre: 'Nenhum',
          d: $('#n2').value.trim(),
          mat: 0,
          pr: 0,
        });
        return 'Formação criada com o primeiro curso da coordenação';
      },
    ],
    trilha: [
      'Criar trilha de cursos',
      'Criar trilha',
      () =>
        field('n1', 'Nome', '<input id="n1" type="text" placeholder="Ex.: Entrada na MNP">') +
        field(
          'n2',
          'Prazo para concluir',
          '<input id="n2" type="text" placeholder="Ex.: 5 meses">',
          'Cada trilha tem o próprio prazo.',
        ),
      () => {
        const k = $('#n3').value;
        S.onb.unshift({
          id: 'o' + Date.now(),
          t: $('#n1').value.trim(),
          c: k,
          cg: 'Consultor',
          pz: $('#n2').value.trim(),
          cs: COURSES.filter((c) => c.c === k && c.st === 'Publicado')
            .slice(0, 2)
            .map((c) => c.id),
          ps: [],
        });
        return 'Trilha criada';
      },
    ],
  };
  const pickCourse = (title, ex, cb) =>
    modal(
      title,
      field(
        'pk',
        'Curso',
        sel(
          'pk',
          'Curso',
          COURSES.filter((c) => c.st === 'Publicado' && !ex.includes(c.id)).map((c) => [
            c.id,
            `${c.t}, ${c.c}`,
          ]),
        ),
      ),
      `${bt('Cancelar', 'close', 'o')}<button class="bt">Adicionar curso</button>`,
      {
        ok: () => {
          cb($('#pk').value);
          return true;
        },
      },
    );
  const trailForm = (o) =>
    modal(
      `Editar ${esc(o.t)}`,
      field('tz', 'Prazo para concluir', `<input id="tz" type="text" value="${esc(o.pz)}">`) +
        `<div class="st8"><span class="lb">Cursos, na ordem</span>${o.cs.map((id, i) => `<div class="drag"><b>${i + 1}</b><span class="gr">${by(COURSES, id).t}</span>${i ? ib('chevron-up', 'Subir', `t-mv:${o.id}:${i}`) : ''}${o.cs.length > 1 ? ib('x', 'Tirar da trilha', `t-rm:${o.id}:${i}`) : ''}</div>`).join('')}</div><div>${bt('Adicionar curso', 't-add:' + o.id, 'o p', 'plus')}</div><p class="sm t2">Mudar a trilha não apaga o que a pessoa já concluiu.</p>`,
      '<button class="bt">Concluir edição</button>',
      {
        ok: () => {
          if (!need([['tz', 'Informe o prazo.']])) return;
          o.pz = $('#tz').value.trim();
          re();
          toast('Trilha atualizada');
          return true;
        },
      },
    );
  // Admin avalia tudo; membro só responde sugestões nas próprias docs
  const podeAvaliar = (a) => adm() || (a.k === 'Sugestão' && minha(by(DOCS, a.ref)));
  const quizPass = (k) =>
    lessons(by(COURSES, kid(k))).some(
      (l, i) => !['Quiz', 'Desafio'].includes(l[2]) && !feitas(k).has(i),
    )
      ? 'Conclua as outras aulas antes de enviar o quiz.'
      : '';

  const A = {
    papel: ([r, fica]) => {
      if (r === 'entrar') return go('entrar');
      const era = cur;
      setRole(r);
      if (fica) return render();
      const ok =
        !barrado(era) && !['entrar', 'convite', 'aula', 'home', 'portal-externo'].includes(era[0]);
      ok ? render() : go(INICIO[r]);
    },
    'lg-flu': () => {
      S.page.lgp = 1;
      re();
      $('.conta').focus();
    },
    'lg-volta': () => {
      S.page.lgp = 0;
      S.page.lge = 0;
      re();
    },
    'lg-ext': () => {
      S.page.lg = 'ext';
      go('entrar');
      setTimeout(() => $('#vem')?.focus(), 60);
    },
    'lg-conta': ([r]) => {
      if (!r) {
        S.page.lge = 1;
        return re();
      }
      S.page.lgp = 0;
      setRole(r);
      go('home');
    },
    ...campAcoes(re),
    ...budAcoes(re),
    nav: ([k], b) => pop(b, MENU[k](), k !== 'me'),
    close: closeDlg,
    pal,
    navc: () => {
      open = !open;
      side();
    },
    menuo: () => menu(1),
    menuc: () => menu(0),
    dark: () => {
      dark = !dark;
      document.documentElement.classList.toggle('dark', dark);
      side();
    },
    bell: (_, b) => {
      pop(
        b,
        `<div style="width:min(340px,calc(100vw - 40px))"><b style="padding:8px 10px;display:block">Notificações</b>${S.noti.map((n) => `<a href="#${n[2]}" role="menuitem"><span class="gr"><span class="sm t2">${n[0]}</span><span style="display:block" class="${n[3] ? 'b' : ''}">${n[1]}</span></span>${n[3] ? '<span style="width:10px;height:10px;border-radius:50%;background:#fc4e03"></span>' : ''}</a>`).join('')}<a href="#digest" role="menuitem">${ic('mail')}Ver resumo da semana</a></div>`,
      );
      S.noti.forEach((n) => (n[3] = 0));
      $$('.me .dot,#top .dot').forEach((e) => e.remove());
    },
    f: ([k, ...v]) => {
      S.page[k] = v.join(':');
      re();
    },
    tab: ([k, v]) => {
      S.page[k] = v;
      re();
      if (k === 'lv' && v === 'fix') campAterrissa();
      $(`[role=tab][aria-selected=true]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    },
    bclear: () => {
      Object.assign(S.page, { bk: 'Tudo', bc: 'Todas', bd: 'Qualquer data' });
      re();
    },
    apclear: () => {
      Object.assign(S.page, { apc: 'Todas', apl: 'Todos' });
      re();
    },
    dclear: () => {
      Object.assign(S.page, { dc: 'Todas', dk: 'Todas', ds: 'Todos', dq: '' });
      re();
    },
    aclear: () => {
      Object.assign(S.page, { ak: 'Tudo', ac: 'Todas' });
      re();
    },
    peclear: () => {
      Object.assign(S.page, { pec: 'Todas', per: 'Todos', peq: '' });
      re();
    },
    q: ([v]) => {
      S.page.q = v;
      S.page.bk = 'Tudo';
      go('busca');
    },
    copy: async (_, b) => {
      try {
        await navigator.clipboard.writeText(b.dataset.c);
        toast('Copiado');
      } catch {
        toast('Não foi possível copiar. Selecione o texto e copie.', null, 1);
      }
    },
    demo: ([t]) => toast(t),
    pill: ([id]) => {
      const p = by(PILLS, id);
      modal(
        esc(p.t),
        `<div class="u-${p.c} st16">${p.k === 'Vídeo' ? `<div class="vid">${art(p.c, 40 + PILLS.indexOf(p))}<button type="button" class="pl" data-a="play" aria-label="Reproduzir pílula">${ic('play')}</button><div class="bt2"><span id="vt">0:00 / 1:30</span><div class="gr" style="--pc:#fc4e03;--track:#f9fbff40"><div class="bar"><i id="vb" style="width:0"></i></div></div></div></div>` : ''}<p style="font-size:18px;line-height:28px">${esc(p.b)}</p><div class="row">${cc(p.c)}<span class="sm t2">${p.k}, ${p.m}</span></div></div>`,
        '<button class="bt">Entendi</button>',
        { ok: () => true, foc: 'footer .bt' },
      );
    },
    play: (_, b) => {
      clearInterval(tick);
      const on = b.dataset.on !== '1',
        k = b.dataset.k;
      b.dataset.on = on ? '1' : '';
      if (k) S.vrun = on ? k : 0;
      b.innerHTML = ic(on ? 'pause' : 'play');
      b.setAttribute('aria-label', on ? 'Pausar' : 'Reproduzir');
      b.classList.toggle('run', on);
      if (on) {
        let s = +(b.dataset.s || 0);
        if (s >= 100) s = 0;
        const tot = $('#vt').textContent.split('/ ')[1];
        tick = setInterval(() => {
          if (!$('#vb')) return clearInterval(tick);
          s = Math.min(100, s + 1);
          b.dataset.s = s;
          if (k) S.vp[k] = s;
          $('#vb').style.width = s + '%';
          const T = tot.split(':'),
            x = Math.round(((+T[0] * 60 + +T[1]) * s) / 100);
          $('#vt').textContent =
            `${String(Math.floor(x / 60)).padStart(T[0].length, '0')}:${String(x % 60).padStart(2, '0')} / ${tot}`;
          if (s >= 100) {
            clearInterval(tick);
            b.dataset.on = '';
            S.vrun = 0;
            b.innerHTML = ic('play');
            b.classList.remove('run');
          }
        }, 250);
      }
    },
    'les-ok': ([k, i]) => {
      i = +i;
      const D = feitas(k),
        on = !D.has(i),
        t = on ? 'add' : 'delete',
        u = on ? 'delete' : 'add';
      D[t](i);
      re();
      toast(on ? 'Aula concluída' : 'Aula desmarcada', () => {
        D[u](i);
        re();
      });
    },
    'ex-ok': ([id]) => {
      const on = !S.exd.has(id);
      S.exd[on ? 'add' : 'delete'](id);
      re();
      toast(on ? 'Exercício concluído' : 'Exercício desmarcado', () => {
        S.exd[on ? 'delete' : 'add'](id);
        re();
      });
    },
    mdl: ([k, i]) => {
      const X = S.page['xp-' + k];
      i = +i;
      X.has(i) ? X.delete(i) : X.add(i);
      re();
    },
    xp: ([k, o]) => {
      S.page['xp-' + k] = new Set(+o ? Array(99).keys() : []);
      re();
    },
    sbt: () => {
      S.page.sb = !S.page.sb;
      if (S.page.sb) S.page.tea = false;
      re();
    },
    tea: () => {
      S.page.tea = !S.page.tea;
      S.page.sb = !S.page.tea;
      re();
    },
    cap: () => {
      S.page.cap = !S.page.cap;
      re();
    },
    drw: () => {
      S.page.drw = S.page.drw ? 0 : 1;
      re();
      if (S.page.drw) $('.ps .hd3')?.focus();
    },
    'v-rt': ([k]) => {
      S.page['rt-' + k] = 1;
      re();
      $('#pl')?.focus({ preventScroll: true });
    },
    'ao-texto': () =>
      $('#lesson-content').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
      }),
    desafio: ([k]) => {
      if (
        !need([
          [
            'dsl',
            'Cole um link que comece com https://',
            (v) => /^https:\/\/\S+\.\S+/.test(v.trim()),
          ],
        ])
      )
        return;
      const id = kid(k),
        c = by(COURSES, id),
        L = lessons(c);
      if (!L.every((l, i) => l[2] === 'Desafio' || feitas(k).has(i)))
        return toast('Conclua as aulas e passe no quiz antes de enviar o desafio.', null, 1);
      S.appr.push({
        id: 'x' + Date.now(),
        k: 'Desafio',
        t: `Desafio de ${c.t}`,
        c: c.c,
        by: ME,
        rl: S.role,
        d: 0,
        ref: id,
        key: k,
        n: `Entrega do curso ${c.t}`,
        x: $('#dst').value.trim() || 'Entrega enviada sem comentário.',
      });
      re();
      toast('Desafio enviado para avaliação');
    },
    cert: ([k]) => {
      const c = by(COURSES, kid(k));
      modal(
        'Certificado',
        `<div class="cert">${logo()}<p>A Fluxo Consultoria certifica que</p><h3>${esc(per(ME).n)}</h3><p>concluiu o curso <b>${esc(c.t)}</b>, com carga horária de ${c.h} horas.</p><p class="sm">Código de verificação: FLX-${c.id.toUpperCase().slice(0, 4)}-2612</p></div>`,
        bt('Fechar', 'close', 'o'),
      );
    },
    follow: ([k]) => {
      S.follow.has(k) ? S.follow.delete(k) : S.follow.add(k);
      re();
      toast(S.follow.has(k) ? `Você acompanha a ${k}` : `Você deixou de acompanhar a ${k}`);
    },
    fav: ([id]) => {
      S.fav.has(id) ? S.fav.delete(id) : S.fav.add(id);
      re();
      toast(S.fav.has(id) ? 'Doc salva nos favoritos' : 'Doc removida dos favoritos');
    },
    use: ([id, v]) => {
      S.useful[id] = S.useful[id] === +v ? undefined : +v;
      re();
    },
    goto: ([s]) => $('#' + s)?.scrollIntoView({ behavior: 'smooth' }),
    hist: ([id]) => {
      const d = by(DOCS, id);
      modal(
        'Histórico de versões',
        `<div>${[
          [d.up, 'Versão atual', d.by],
          ['Versão 2', 'Ajustes na segunda seção', d.by],
          ['Versão 1', 'Primeira publicação', d.by],
        ]
          .map(
            ([a, b, w], i) =>
              `<div class="li">${av(w)}<span class="gr"><span class="tt">${b}</span><span class="sm t2" style="display:block">${a}, ${per(w).n}</span></span>${i ? bt('Restaurar', 'demo:Versão restaurada em rascunho (demonstração)', 'o p') : bg('No ar', 'ok')}</div>`,
          )
          .join('')}</div>`,
        bt('Fechar', 'close', 'o'),
      );
    },
    flag: ([id]) => {
      const d = by(DOCS, id);
      modal(
        'Marcar como desatualizada',
        field(
          'fl',
          'O que mudou?',
          '<textarea id="fl" placeholder="Ex.: O endereço do sistema é outro"></textarea>',
        ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Enviar aviso</button>`,
        {
          ok: () => {
            if (!need([['fl', 'Conte o que mudou.']])) return;
            const o = [d.st, d.flag];
            if (d.st !== 'Vencida') d.st = 'Revisão pendente';
            d.flag = (d.flag || 0) + 1;
            re();
            toast('Doc enviada para revisão', () => {
              [d.st, d.flag] = o;
              re();
            });
            return true;
          },
        },
      );
    },
    renew: ([id]) => {
      const d = by(DOCS, id),
        o = [d.st, d.val, d.flag];
      const m = parseInt(S.cfg.val),
        x = new Date(2026, 11 + m, 22);
      d.st = 'Verificada';
      d.val = x.toLocaleDateString('pt-BR');
      d.flag = 0;
      log('Confirmou a validade', d.t, 'Publicação');
      re();
      toast(`Validade renovada até ${d.val}`, () => {
        [d.st, d.val, d.flag] = o;
        S.log.shift();
        re();
      });
    },
    remind: ([id]) => toast(`Aviso enviado para ${per(by(DOCS, id).by).n}`),
    arch: ([id]) => {
      const d = by(DOCS, id);
      ask(
        'Arquivar esta doc?',
        `“${d.t}” sai da busca e das listas. Você pode restaurar depois pela auditoria.`,
        'Arquivar doc',
        () => {
          const i = DOCS.indexOf(d);
          DOCS.splice(i, 1);
          COURSES.forEach((c) => {
            if (c.docs) c.docs = c.docs.filter((x) => x !== id);
          });
          log('Arquivou a documentação', d.t, 'Publicação');
          re();
          toast('Doc arquivada', () => {
            DOCS.splice(i, 0, d);
            d.rel.forEach((r) => {
              const c = by(COURSES, r);
              if (c.docs && !c.docs.includes(id)) c.docs.push(id);
            });
            S.log.shift();
            re();
          });
        },
      );
    },
    transf: ([id]) => {
      const d = by(DOCS, id);
      modal(
        'Transferir documentação',
        field(
          'tr',
          'Nova pessoa responsável',
          sel(
            'tr',
            'Pessoa',
            Object.entries(P)
              .filter(([, p]) => p.c === d.c && p.st === 'Ativo')
              .map(([k, p]) => [k, p.n]),
          ),
        ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Transferir doc</button>`,
        {
          ok: () => {
            d.by = $('#tr').value;
            delete d.own;
            log('Transferiu a documentação', `${d.t} para ${per(d.by).n}`, 'Publicação');
            re();
            toast(`Doc transferida para ${per(d.by).n}`);
            return true;
          },
        },
      );
    },
    sug: ([id]) => {
      const d = by(DOCS, id);
      modal(
        'Sugerir edição',
        field(
          'sg-s',
          'Seção',
          sel(
            'sg-s',
            'Seção',
            d.b.map((b, i) => [String(i), b[0]]),
          ),
        ) +
          field(
            'sg-t',
            'Texto proposto',
            `<textarea id="sg-t" rows="6">${esc(d.b[0][1])}</textarea>`,
            'Edite o texto atual. Quem aprova vê o antes e o depois.',
          ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Enviar sugestão</button>`,
        {
          ok: () => {
            const i = +$('#sg-s').value,
              w = $('#sg-t').value.trim();
            if (
              !need([
                [
                  'sg-t',
                  'Mude alguma coisa no texto antes de enviar.',
                  (v) => v.trim() && v.trim() !== d.b[i][1],
                ],
              ])
            )
              return;
            S.appr.push({
              id: 's' + Date.now(),
              k: 'Sugestão',
              t: d.t,
              c: d.c,
              by: ME,
              d: 0,
              ref: id,
              n: `Seção “${d.b[i][0]}”`,
              o: d.b[i][1],
              w,
            });
            re();
            toast('Sugestão enviada para aprovação');
            return true;
          },
        },
      );
      $('#sg-s').onchange = (e) => ($('#sg-t').value = d.b[+e.target.value][1]);
    },
    slide: ([i]) => {
      S.page.sl = Math.max(0, +i);
      re();
    },
    'ed-pv': () => {
      S.draft.pv ^= 1;
      re();
    },
    'ed-save': () => toast('Rascunho salvo. Só você pode ver.'),
    'ed-add': ([k]) => {
      S.draft.b.push([k, '']);
      re();
      $('#b' + (S.draft.b.length - 1))?.focus();
    },
    'ed-rm': ([i]) => {
      const x = S.draft.b.splice(+i, 1)[0];
      re();
      toast('Bloco removido', () => {
        S.draft.b.splice(+i, 0, x);
        re();
      });
    },
    'ed-up': ([i]) => {
      const b = S.draft.b;
      i = +i;
      [b[i - 1], b[i]] = [b[i], b[i - 1]];
      re();
    },
    'ed-rel': ([k]) => {
      const D = S.draft;
      D.rel ||= [];
      D.rel = D.rel.includes(k) ? D.rel.filter((x) => x !== k) : [...D.rel, k];
      re();
    },
    tpl: ([i]) => {
      const D = S.draft,
        set = () => {
          D.b = TEMPL[i].b.map((x) => [...x]);
          if (TEMPL[i].c) D.c = TEMPL[i].c;
          re();
          toast(`Template ${TEMPL[i].t} aplicado`);
        };
      D.b.some((b) => b[0] === 't' && b[1].trim())
        ? ask(
            'Trocar o template?',
            'O texto que você já escreveu será substituído.',
            'Trocar template',
            set,
          )
        : set();
    },
    'tpl-go': ([i]) => {
      S.draft = newDraft();
      go('editor');
      setTimeout(() => A.tpl([i]), 60);
    },
    'ed-send': () => {
      const D = S.draft;
      if (D.pv) {
        D.pv = 0;
        re();
      }
      if (
        !need([
          ['ed-t', 'Dê um título para a doc.'],
          ['ed-c', 'Escolha a coordenação responsável.'],
          ['ed-cat', 'Escolha uma categoria.'],
        ])
      )
        return;
      if (!D.b.some((b) => b[1].trim()))
        return ($('#b0').focus(), toast('Escreva o conteúdo antes de enviar.', null, 1));
      const b = [];
      D.b.forEach(([k, x]) => {
        if (!x.trim()) return;
        if (k === 'h') b.push([x, '']);
        else {
          if (!b.length) b.push(['Introdução', '']);
          const l = b[b.length - 1];
          if (k === 'c') l[2] = '#' + x;
          else l[1] += (l[1] ? '\n' : '') + x;
        }
      });
      const id = 'e' + Date.now();
      S.appr.push({
        id,
        k: 'Doc nova',
        t: D.t.trim(),
        c: D.c,
        by: ME,
        d: 0,
        n: `${D.cat}, ${D.vis}`,
        b,
        dc: {
          cat: D.cat,
          vis: D.vis,
          tags: D.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          ed: D.id,
        },
      });
      if (D.req) D.req.st = 'Em escrita';
      S.draft = null;
      if (adm()) {
        Object.assign(S.page, { ak: 'Tudo', ac: 'Todas', aid: id });
        go('aprovacoes');
      } else go('contribuicoes');
      toast('Doc enviada para aprovação');
    },
    'ia-video': () =>
      modal(
        'Criar a partir de áudio ou vídeo',
        `<div class="fd"><label for="up">Gravação</label><input id="up" type="file" accept="audio/*,video/*" style="padding:24px;border:2px dashed var(--line2);border-radius:12px;width:100%"><span class="sm t2">No protótipo, o arquivo não sai do seu computador. Você também pode usar um exemplo.</span></div><div>${bt('Usar gravação de exemplo', 'ia-run', 'o p')}</div><div id="ia" aria-live="polite"></div>`,
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Criar documentação</button>`,
        {
          ok: () => {
            A['ia-run']();
          },
        },
      ),
    'ia-run': () => {
      const s = [
          'Transcrevendo a gravação',
          'Escrevendo a documentação',
          'Pronta para você conferir',
        ],
        e = $('#ia');
      let i = 0;
      clearInterval(tick);
      const step = () => {
        if (!e.isConnected || !$('#dlg').open) return clearInterval(tick);
        e.innerHTML = `<div class="st8">${s.map((x, j) => `<div class="row">${ic(j < i ? 'circle-check-big' : j === i ? 'refresh-cw' : 'circle')}<span class="${j === i ? 'b' : 't2'}">${x}</span></div>`).join('')}</div>`;
        if (i++ >= s.length) {
          clearInterval(tick);
          closeDlg();
          S.draft = {
            ...newDraft(),
            t: 'Como preparar a sala para uma oficina',
            c: 'PRO',
            cat: 'Processo',
            b: [
              ['h', 'Antes do dia'],
              [
                't',
                'Confirme a sala, o projetor e o número de participantes com dois dias de antecedência. Separe os materiais por grupo.',
              ],
              ['h', 'Uma hora antes'],
              [
                't',
                'Monte as mesas em grupos de quatro, teste o projetor e deixe a lista de presença na entrada.',
              ],
              ['h', 'Ao terminar'],
              [
                't',
                'Fotografe os quadros, recolha os materiais e envie o resumo para o cliente no mesmo dia.',
              ],
            ],
          };
          re();
          toast('Documentação criada a partir da transcrição. Confira antes de enviar.');
        }
      };
      step();
      tick = setInterval(step, 900);
    },
    'req-new': ([t]) => reqForm(t || (cur[0] === 'busca' ? S.page.q : '')),
    vote: ([id]) => {
      const r = by(S.req, id);
      r.me = r.me ? 0 : 1;
      r.v += r.me ? 1 : -1;
      re();
    },
    'req-take': ([id]) => {
      const r = by(S.req, id);
      r.st = 'Em escrita';
      r.w = ME;
      S.draft = { ...newDraft(), t: r.t, c: r.c, req: r };
      go('editor');
      toast('Pedido reservado para você', () => {
        r.st = 'Aberto';
        delete r.w;
        go('mural');
      });
    },
    new: ([k]) => {
      const [t, v, body, sv] = NEW[k];
      modal(
        t,
        body() +
          field(
            'n3',
            'Coordenação',
            sel(
              'n3',
              'Coordenação',
              [['', 'Escolha'], ...CK.map((x) => [x, `${x}, ${COORDS[x].n}`])],
              '',
            ),
          ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">${v}</button>`,
        {
          ok: () => {
            if (
              !need([
                ['n1', 'Preencha este campo.'],
                ['n2', 'Preencha este campo.'],
                ['n3', 'Escolha uma coordenação.'],
              ])
            )
              return;
            const m = sv();
            re();
            toast(m);
            return true;
          },
        },
      );
    },
    gn: ([k]) => {
      S.page.gn = k;
      graph();
    },
    ask: ([q]) => A._ask(q),
    'chat-new': () => {
      S.chat = [];
      re();
    },
    _ask: (q) => {
      const r = RESP.find((x) => x[0].test(q));
      S.chat.push(
        [1, q],
        r
          ? [0, r[1], r[2].filter((d) => DV().some((x) => x.id === d))]
          : [
              0,
              'Não encontrei isso na base. Prefiro avisar a inventar uma resposta. Quer pedir que alguém escreva?',
              [],
            ],
      );
      re();
      $('.chat').lastElementChild.scrollIntoView({ block: 'end' });
      scrollBy(0, 120);
      $('#cq')?.focus({ preventScroll: true });
    },
    trilha: ([id]) => trailForm(by(S.onb, id)),
    't-mv': ([id, i]) => {
      const o = by(S.onb, id);
      i = +i;
      [o.cs[i - 1], o.cs[i]] = [o.cs[i], o.cs[i - 1]];
      trailForm(o);
    },
    't-rm': ([id, i]) => {
      const o = by(S.onb, id);
      o.cs.splice(+i, 1);
      o.ps.forEach((p) => (p[1] = Math.min(p[1], o.cs.length)));
      trailForm(o);
    },
    't-add': ([id]) => {
      const o = by(S.onb, id);
      pickCourse('Adicionar à trilha', o.cs, (c) => {
        o.cs.push(c);
        re();
        toast('Curso adicionado à trilha');
      });
    },
    // gestão
    'appr-go': ([id]) => {
      Object.assign(S.page, { ak: 'Tudo', ac: 'Todas', aid: id });
      go('aprovacoes');
    },
    appr: ([id]) => {
      S.page.aid = id;
      re();
      if (innerWidth < 1000) $('[aria-label="Detalhe"]')?.scrollIntoView();
    },
    'ap-ok': ([id]) => {
      const a = by(S.appr, id),
        i = S.appr.indexOf(a);
      if (!podeAvaliar(a)) return;
      let un = () => {};
      S.appr.splice(i, 1);
      if (a.k === 'Curso') {
        const c = by(COURSES, a.ref),
          o = c.st;
        c.st = 'Publicado';
        un = () => (c.st = o);
      }
      if (a.k === 'Sugestão') {
        const d = by(DOCS, a.ref);
        if (d) {
          const o = JSON.stringify(d.b),
            up = d.up;
          d.b = JSON.parse(o, (k, v) => (typeof v === 'string' ? v.split(a.o).join(a.w) : v));
          d.up = '22/12/2026';
          un = () => {
            d.b = JSON.parse(o);
            d.up = up;
          };
        }
      }
      if (a.k === 'Doc nova') {
        const x = a.dc || { cat: 'Tutorial de ferramenta', vis: 'Interno geral', tags: [] },
          m = new Date(2026, 11 + parseInt(S.cfg.val), 22).toLocaleDateString('pt-BR'),
          ex = x.ed && by(DOCS, x.ed),
          nd = {
            id: ex ? ex.id : 'nova-' + id,
            t: a.t,
            c: a.c,
            cat: x.cat,
            by: a.by,
            up: '22/12/2026',
            min: 3,
            v: ex?.v || 0,
            u: ex?.u ?? 100,
            st: 'Verificada',
            val: m,
            vis: x.vis,
            tags: x.tags,
            rel: ex?.rel || [],
            b: a.b,
          };
        if (ex) {
          const p = DOCS.indexOf(ex);
          DOCS[p] = nd;
          un = () => (DOCS[p] = ex);
        } else {
          DOCS.unshift(nd);
          un = () => DOCS.splice(DOCS.indexOf(nd), 1);
        }
      }
      if (a.k === 'Desafio' && a.key) {
        const dn = a.rl && a.rl !== S.role ? SES[a.rl].done : S.done,
          D = (dn[a.key] ||= new Set()),
          n = lessons(by(COURSES, a.ref)).findIndex((l) => l[2] === 'Desafio');
        D.add(n);
        un = () => D.delete(n);
      }
      log(
        {
          Curso: 'Aprovou o curso',
          'Doc nova': 'Aprovou a documentação',
          Sugestão: 'Aprovou a sugestão em',
          Desafio: 'Aprovou o desafio',
        }[a.k],
        a.t,
        'Publicação',
      );
      re();
      toast(
        {
          Curso: 'Curso publicado',
          'Doc nova': 'Doc publicada',
          Sugestão: 'Sugestão aplicada à doc',
          Desafio: 'Desafio aprovado e certificado liberado',
        }[a.k],
        () => {
          S.appr.splice(i, 0, a);
          un();
          S.log.shift();
          re();
        },
      );
    },
    'ap-no': ([id]) => {
      const a = by(S.appr, id),
        i = S.appr.indexOf(a);
      if (!podeAvaliar(a)) return;
      modal(
        'Pedir ajustes',
        field(
          'no',
          `O que ${per(a.by).n} precisa mudar?`,
          '<textarea id="no" placeholder="Seja específico: seção, problema e o que você espera"></textarea>',
        ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Devolver com comentário</button>`,
        {
          ok: () => {
            if (!need([['no', 'Escreva um comentário para devolver.']])) return;
            S.appr.splice(i, 1);
            const vt = { ...a, msg: $('#no').value.trim() };
            S.dev.unshift(vt);
            const c = a.k === 'Curso' && by(COURSES, a.ref);
            if (c) c.st = 'Rascunho';
            log('Pediu ajustes em', a.t, 'Publicação');
            re();
            toast(`Devolvido para ${per(a.by).n}`, () => {
              S.appr.splice(i, 0, a);
              S.dev.splice(S.dev.indexOf(vt), 1);
              if (c) c.st = 'Em aprovação';
              S.log.shift();
              re();
            });
            return true;
          },
        },
      );
    },
    'f-mv': ([id, i, d]) => {
      const f = by(FORMS, id);
      i = +i;
      const j = i + +d;
      [f.cs[i], f.cs[j]] = [f.cs[j], f.cs[i]];
      re();
      toast('Ordem atualizada', () => {
        [f.cs[i], f.cs[j]] = [f.cs[j], f.cs[i]];
        re();
      });
    },
    'f-rm': ([id, i]) => {
      const f = by(FORMS, id);
      if (f.cs.length < 2) return toast('A formação precisa de pelo menos um curso.', null, 1);
      const x = f.cs.splice(+i, 1)[0];
      re();
      toast('Curso retirado da formação', () => {
        f.cs.splice(+i, 0, x);
        re();
      });
    },
    'f-add': ([id]) => {
      const f = by(FORMS, id);
      pickCourse(`Adicionar a ${esc(f.t)}`, f.cs, (c) => {
        f.cs.push(c);
        re();
        toast('Curso adicionado à formação');
      });
    },
    'c-st': ([id]) => {
      const c = by(COURSES, id);
      ask(
        'Voltar para rascunho?',
        `“${c.t}” sai do catálogo até ser publicado de novo. Ninguém perde o progresso.`,
        'Voltar para rascunho',
        () => {
          c.st = 'Rascunho';
          log('Tirou do ar o curso', c.t, 'Publicação');
          re();
          toast('Curso em rascunho', () => {
            c.st = 'Publicado';
            S.log.shift();
            re();
          });
        },
      );
    },
    'p-rm': ([id]) => {
      const i = PILLS.findIndex((p) => p.id === id),
        p = PILLS[i];
      if (PILLS.length < 5)
        return toast('Mantenha ao menos quatro pílulas neste protótipo.', null, 1);
      PILLS.splice(i, 1);
      re();
      toast('Pílula excluída', () => {
        PILLS.splice(i, 0, p);
        re();
      });
    },
    'l-ed': ([i, j]) => {
      const l = S.mods.m[i][1][j],
        x = l[2] || {},
        e = x.ex?.[0],
        v = l[1] === 'Vídeo';
      modal(
        'Detalhes da aula',
        (v
          ? field(
              'le-u',
              'Link do vídeo no YouTube (opcional)',
              `<input id="le-u" type="text" value="${esc(x.link || '')}" placeholder="https://www.youtube.com/watch?v=...">`,
            ) +
            field(
              'le-s',
              'Situação do vídeo',
              sel(
                'le-s',
                'Situação',
                [
                  ['ok', 'Disponível'],
                  ['pend', 'Em gravação'],
                ],
                x.vs === 'pend' ? 'pend' : 'ok',
              ),
              'Em gravação, a pessoa estuda pelo texto da aula.',
            )
          : '') +
          field(
            'le-r',
            'Resumo',
            `<textarea id="le-r" placeholder="A ideia principal em uma ou duas frases">${esc(x.sum || '')}</textarea>`,
          ) +
          field(
            'le-k',
            'Exercício',
            sel(
              'le-k',
              'Exercício',
              [
                ['', 'Sem exercício'],
                ['TASK', 'Tarefa'],
                ['CODE', 'Código'],
              ].concat(e?.k === 'MULTIPLE_CHOICE' ? [['MULTIPLE_CHOICE', 'Múltipla escolha']] : []),
              e?.k || '',
            ),
          ) +
          field(
            'le-q',
            'Enunciado do exercício (opcional)',
            `<textarea id="le-q">${esc(e?.q || '')}</textarea>`,
          ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Salvar aula</button>`,
        {
          ok: () => {
            const k = $('#le-k').value,
              q = $('#le-q').value.trim();
            if (k && !need([['le-q', 'Escreva o enunciado ou escolha “Sem exercício”.']])) return;
            l[2] = {
              ...x,
              sum: $('#le-r').value.trim(),
              ex: k
                ? [{ t: 'Coloque em prática', p: 15, ...e, k, q }, ...(x.ex || []).slice(1)]
                : [],
              ...(v ? { link: $('#le-u').value.trim(), vs: $('#le-s').value } : {}),
            };
            re();
            toast('Aula atualizada');
            return true;
          },
        },
      );
    },
    'm-add': () => {
      S.mods.m.push([`Módulo ${S.mods.m.length + 1}`, [['Nova aula', 'Vídeo']]]);
      re();
      $('#mm' + (S.mods.m.length - 1)).focus();
    },
    'm-rm': ([i]) => {
      const x = S.mods.m.splice(+i, 1)[0];
      re();
      toast('Módulo removido', () => {
        S.mods.m.splice(+i, 0, x);
        re();
      });
    },
    'm-up': ([i]) => {
      const m = S.mods.m;
      i = +i;
      [m[i - 1], m[i]] = [m[i], m[i - 1]];
      re();
    },
    'l-add': ([i, k]) => {
      S.mods.m[i][1].push(['Nova aula', k]);
      re();
      $(`#ml${i}-${S.mods.m[i][1].length - 1}`).select();
    },
    'l-rm': ([i, j]) => {
      const x = S.mods.m[i][1].splice(+j, 1)[0];
      re();
      toast('Aula removida', () => {
        S.mods.m[i][1].splice(+j, 0, x);
        re();
      });
    },
    'm-des': () => {
      S.mods.des = !S.mods.des;
      re();
    },
    'm-save': () => toast('Rascunho salvo'),
    'm-pub': () => {
      if (
        !need([
          ['m-t', 'Dê um nome para o curso.'],
          ['m-c', 'Escolha a coordenação.'],
          ['m-d', 'Descreva o curso em uma frase.'],
        ])
      )
        return;
      const M = S.mods;
      let c = M.id && by(COURSES, M.id);
      if (!c) {
        c = mk('curso' + Date.now(), M.t, M.c, M.lv, 4, ME, [], { docs: [] });
        COURSES.push(c);
      }
      const i = S.appr.findIndex((a) => a.k === 'Curso' && a.ref === c.id);
      if (i >= 0) S.appr.splice(i, 1);
      Object.assign(c, {
        t: M.t.trim(),
        lv: M.lv,
        d: M.d.trim(),
        des: M.des ? 1 : 0,
        m: M.m.map((x) => x[0]),
        ls: M.m.map((x) => x[1]),
        st: 'Publicado',
      });
      log('Publicou o curso', c.t, 'Publicação');
      S.mods = null;
      S.page.cm = 'cursos';
      S.page.cmc = 'Todas';
      go('conteudos');
      toast('Curso publicado');
    },
    lead: ([k]) =>
      modal(
        `Liderança da ${k}`,
        `<fieldset style="border:0;padding:0;margin:0"><legend class="lb">Quem aprova conteúdos da ${k}</legend>${Object.entries(
          P,
        )
          .filter(([, p]) => p.c === k && p.st === 'Ativo')
          .map(
            ([id, p]) =>
              `<label class="ck"><input type="checkbox" name="ld" value="${id}" ${COORDS[k].lid.includes(id) ? 'checked' : ''}>${p.n}, ${p.cg}</label>`,
          )
          .join(
            '',
          )}</fieldset><p class="msg er b" id="ldm" hidden>Escolha pelo menos uma pessoa.</p>`,
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Salvar liderança</button>`,
        {
          ok: () => {
            const v = $$('[name=ld]:checked').map((x) => x.value);
            if (!v.length) {
              $('#ldm').hidden = false;
              return;
            }
            COORDS[k].lid.forEach((x) => {
              if (!v.includes(x) && P[x].r === 'Líder') P[x].r = 'Membro';
            });
            v.forEach((x) => {
              if (P[x].r !== 'Admin') P[x].r = 'Líder';
            });
            COORDS[k].lid = v;
            log(`Mudou a liderança da ${k}`, v.map((x) => P[x].n).join(', '), 'Acesso');
            re();
            toast('Liderança atualizada');
            return true;
          },
        },
      ),
    role: ([k]) => {
      const p = P[k];
      modal(
        `Mudar papel de ${p.n}`,
        `<fieldset style="border:0;padding:0;margin:0" class="st8"><legend class="vh">Papel</legend>${[
          ['Membro', 'Consome conteúdos, cria docs e sugere edições'],
          ['Instrutor', 'Também cria cursos e avalia desafios dos seus cursos'],
          ['Líder', `Também aprova, publica e abre campanhas na ${p.c}`],
          ['Admin', 'Acesso total à plataforma'],
        ]
          .map(
            ([r, d]) =>
              `<label class="opt u-${p.c}"><input type="radio" name="rl" value="${r}" ${p.r === r ? 'checked' : ''}><span><b>${r}</b><span class="sm t2" style="display:block">${d}</span></span></label>`,
          )
          .join(
            '',
          )}</fieldset><p class="sm t2">A mudança vale já na próxima ação da pessoa e fica na auditoria.</p>`,
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Salvar papel</button>`,
        {
          ok: () => {
            const n = $('[name=rl]:checked').value,
              o = p.r,
              lid = [...COORDS[p.c].lid];
            if (n === o) return true;
            if (o === 'Líder' && lid.length === 1 && lid[0] === k) {
              toast(
                `A ${p.c} ficaria sem liderança. Escolha outra pessoa em Conteúdos, na aba Coordenações.`,
                null,
                1,
              );
              return true;
            }
            p.r = n;
            COORDS[p.c].lid =
              n === 'Líder' ? [...new Set([...lid, k])] : lid.filter((x) => x !== k);
            log(`Mudou o papel de ${p.n}`, `${o} para ${n}`, 'Acesso');
            re();
            toast(`${p.n} agora tem o papel ${n}`, () => {
              p.r = o;
              COORDS[p.c].lid = lid;
              S.log.shift();
              re();
            });
            return true;
          },
        },
      );
    },
    'ext-rev': ([i]) => {
      const e = S.ext[i];
      ask(
        'Revogar o acesso?',
        `O curso deixa de abrir para ${e.n}. Certificados já emitidos continuam disponíveis.`,
        'Revogar acesso',
        () => {
          e.st = 'Revogado';
          log('Revogou o acesso externo', e.n, 'Acesso');
          re();
          toast('Acesso revogado', () => {
            e.st = 'Ativo';
            S.log.shift();
            re();
          });
        },
      );
    },
    'ext-back': ([i]) => {
      S.ext[i].st = 'Ativo';
      log('Devolveu o acesso externo', S.ext[i].n, 'Acesso');
      re();
      toast('Acesso devolvido');
    },
    'ext-del': ([i]) => {
      const e = S.ext[i];
      ask(
        'Excluir os dados pessoais?',
        `Nome, e-mail e progresso de ${e.n} serão apagados. Não é possível desfazer.`,
        'Excluir dados',
        () => {
          S.ext.splice(+i, 1);
          log('Excluiu dados pessoais', 'Pessoa externa, a pedido', 'Acesso');
          re();
          toast('Dados pessoais excluídos');
        },
      );
    },
    'camp-new': ([c]) => campForm(c),
    'camp-end': ([id]) => {
      const c = by(S.camp, id);
      ask(
        'Encerrar a campanha?',
        'O link para de aceitar cadastros. Quem já entrou continua com acesso até o fim da validade.',
        'Encerrar campanha',
        () => {
          c.st = 'Encerrada';
          log('Encerrou a campanha', c.t, 'Campanha');
          re();
          toast('Campanha encerrada', () => {
            c.st = 'Ativa';
            S.log.shift();
            re();
          });
        },
      );
    },
    'camp-vag': ([id]) => {
      const c = by(S.camp, id);
      modal(
        'Aumentar vagas',
        field(
          'vg',
          'Total de vagas',
          `<input id="vg" type="number" min="${c.vag}" value="${c.vag + 50}">`,
          `${c.f[0]} já ocupadas.`,
        ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Salvar vagas</button>`,
        {
          ok: () => {
            if (!need([['vg', `Informe ${c.vag} ou mais.`, (v) => +v >= c.vag]])) return;
            c.vag = +$('#vg').value;
            log('Aumentou as vagas', `${c.t}: ${c.vag}`, 'Campanha');
            re();
            toast('Vagas atualizadas');
            return true;
          },
        },
      );
    },
    'kill-on': () =>
      ask(
        'Desligar todo o acesso de IA?',
        'O túnel e o servidor MCP param de responder na hora. As credenciais são mantidas.',
        'Desligar acesso',
        () => {
          S.kill = true;
          log('Desligou o acesso de IA', 'Túnel e servidor MCP', 'IA');
          re();
          toast('Acesso de IA desligado');
        },
      ),
    'kill-off': () => {
      S.kill = false;
      log('Ligou o acesso de IA', 'Túnel e servidor MCP', 'IA');
      re();
      toast('Acesso de IA ligado');
    },
    'tun-rot': () =>
      ask(
        'Trocar a credencial?',
        'O sistema interno precisa receber a nova credencial. A atual vale por mais 24 horas.',
        'Trocar credencial',
        () => {
          S.tun.rot = '22/12/2026';
          log('Trocou a credencial do túnel', 'IA interna', 'IA');
          re();
          toast('Credencial trocada');
        },
        0,
      ),
    tool: ([i]) => {
      TOOLS[i][3] ^= 1;
      log(`${TOOLS[i][3] ? 'Ligou' : 'Desligou'} ferramenta do MCP`, TOOLS[i][0], 'IA');
      re();
      toast(`${TOOLS[i][0]} ${TOOLS[i][3] ? 'ligada' : 'desligada'}`);
    },
    'tok-rev': ([i]) => {
      const t = S.tok[i];
      ask(
        'Revogar o token?',
        `${esc(t.n)} deixa de consultar a base na hora.`,
        'Revogar token',
        () => {
          t.on = 0;
          log('Revogou um token', `${t.n}, ${per(t.w).n}`, 'IA');
          re();
          toast('Token revogado');
        },
      );
    },
    'tok-new': () =>
      modal(
        'Gerar token',
        field(
          'tk',
          'Onde vai usar',
          '<input id="tk" type="text" placeholder="Ex.: Claude Desktop no notebook">',
        ) +
          field(
            'tk-e',
            'Validade',
            sel('tk-e', 'Validade', [
              ['21/01/2027', '30 dias'],
              ['22/03/2027', '90 dias'],
            ]),
          ),
        `${bt('Cancelar', 'close', 'o')}<button class="bt">Gerar token</button>`,
        {
          ok: () => {
            if (!need([['tk', 'Diga onde o token será usado.']])) return;
            const n = $('#tk').value.trim();
            S.tok.push({ n, w: ME, e: $('#tk-e').value, q: 0, on: 1 });
            log('Gerou um token', n, 'IA');
            re();
            modal(
              'Token gerado',
              `<p>Copie agora. Por segurança, ele não aparece de novo.</p><pre>exemplo-de-token-ficticio</pre>`,
              bt('Fechar', 'close', ''),
            );
          },
        },
      ),
    'lim-save': () => {
      if (!need([['lim', 'Use um número de 1 a 600.', (v) => +v >= 1 && +v <= 600]])) return;
      S.lim = +$('#lim').value;
      log('Mudou o limite de uso', `${S.lim} consultas por minuto`, 'IA');
      toast('Limite atualizado');
    },
    cfg: ([k]) => {
      S.cfgD[k] = !S.cfgD[k];
      re();
    },
    'cfg-undo': () => {
      S.cfgD = null;
      re();
    },
    'cfg-save': () => {
      S.cfg = { ...S.cfgD };
      S.cfgD = null;
      log('Mudou as configurações', 'Regras da plataforma', 'Acesso');
      re();
      toast('Configurações salvas');
    },
  };
  const run = (s, b) => {
    const i = s.indexOf(':'),
      k = i < 0 ? s : s.slice(0, i),
      a = i < 0 ? [] : s.slice(i + 1).split(':');
    A[k]?.(a, b);
  };
  const emailOk = (v) => /^\S+@\S+\.\S+$/.test(v.trim());
  const FORM = {
    busca: (f) => {
      S.page.q = $('input', f).value.trim();
      S.page.bk = 'Tudo';
      cur[0] === 'busca' ? render() : go('busca');
    },
    chat: (f) => {
      const q = $('#cq').value.trim();
      if (q) {
        $('#cq').value = '';
        A._ask(q);
      }
    },
    quiz: (f, [k]) => {
      const c = by(COURSES, kid(k)),
        m = $('#qm'),
        v = QZ.map((_, i) => f['q' + i].value),
        w = quizPass(k),
        say = (t) => {
          m.textContent = t;
          m.hidden = false;
        };
      m.hidden = true;
      if (v.includes('')) return say('Responda todas as perguntas.');
      if (w) return say(w);
      const n = v.filter((x, i) => +x === QZ[i][2]).length;
      if (n < 2) return say(`Você acertou ${n} de 3. Revise as aulas e tente de novo.`);
      feitas(k).add(lessons(c).findIndex((l) => l[2] === 'Quiz'));
      re();
      toast(`Você acertou ${n} de 3 e passou no quiz`);
      if (prog(c, k) === 100) A.cert([k]);
    },
    duvida: (f, [id]) => {
      const v = $('#dvt').value.trim();
      if (v) {
        S.page['dv-' + id].push([ME, v]);
        $('#dvt').value = '';
        re();
      }
    },
    coment: (f, [id]) => {
      const v = $('#cmt').value.trim();
      if (v) {
        S.page['cm-' + id].push([ME, v]);
        $('#cmt').value = '';
        re();
      }
    },
    codigo: () => {
      const v = $('#cod').value.trim().toUpperCase(),
        c = S.camp.find((x) => x.cod === v);
      if (!c || c.st !== 'Ativa') {
        bad(
          'cod',
          c
            ? 'Essa campanha já foi encerrada.'
            : v
              ? 'Código não encontrado. Confira o convite.'
              : 'Digite o código do convite.',
        );
        return $('#cod').focus();
      }
      go('convite-' + c.id);
    },
    visita: () => {
      if (!need([['vem', 'Digite um e-mail completo, como voce@example.com.', emailOk]])) return;
      S.page.lg = 'flu';
      setRole('visitante');
      go('portal-externo');
    },
    cadastro: (f, [id]) => {
      const l = $('#cl'),
        m = $('#cl-m'),
        ok = need([
          ['cn', 'Digite o seu nome completo.', (v) => v.trim().split(/\s+/).length > 1],
          ['ce', 'Digite um e-mail completo, como voce@example.com.', emailOk],
          ['cc', 'Escolha uma área.'],
        ]);
      m.hidden = l.checked;
      m.textContent = l.checked ? '' : 'Marque para criar a conta.';
      if (!ok) return;
      if (!l.checked) return l.focus();
      const c = by(S.camp, id),
        n = $('#cn').value.trim(),
        cc = $('#cc').value,
        dias = parseInt(c.val),
        ate = dias ? new Date(2026, 11, 22 + dias).toLocaleDateString('pt-BR') : 'Sem prazo';
      if (S.role === 'visitante') {
        S.done = {};
        S.page = {};
        S.exd = new Set();
        S.vp = {};
        ME = n;
      } else {
        SES.visitante = novaSessao(n);
        setRole('visitante');
      }
      c.f[0]++;
      S.ext.unshift({ n, c: cc, k: id, p: 0, ex: ate, st: 'Ativo' });
      S.vis = { cur: c.cur, k: id };
      go('portal-externo');
      toast('Conta criada. Bom curso!');
    },
  };
  addEventListener('click', (e) => {
    const t = e.target.closest('[data-a],[data-menu]');
    if (!e.target.closest('.pop') && !t?.dataset.menu && !/^(bell|nav:)/.test(t?.dataset.a || ''))
      popOff();
    if (!t) {
      if (e.target.closest('.pop a')) popOff();
      return;
    }
    if (t.dataset.menu)
      return pop(
        t,
        JSON.parse(t.dataset.menu)
          .map(([l, a, i, d]) =>
            a[0] === '#'
              ? `<a role="menuitem" href="${a}">${ic(i)}${esc(l)}</a>`
              : `<button type="button" role="menuitem" class="${d ? 'dg1' : ''}" data-a="${esc(a)}">${ic(i)}${esc(l)}</button>`,
          )
          .join(''),
      );
    e.preventDefault();
    const inP = t.closest('.pop');
    if (inP) popOff(1);
    tipOff();
    run(t.dataset.a, t);
  });
  addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.closest('#dlg')) {
      const f = dlgDone;
      if (!f) return closeDlg();
      if (f()) {
        if (dlgDone === f) closeDlg();
      }
      return;
    }
    const [k, ...a] = (e.target.dataset.f || '').split(':');
    FORM[k]?.(e.target, a);
  });
  addEventListener('input', (e) => {
    const t = e.target,
      d = t.dataset;
    if (d.live) {
      S.page[d.live] = t.value;
      re();
    }
    if (d.ed) {
      S.draft[d.ed] = t.value;
      if (d.ed === 't') $('#dup').innerHTML = dupes();
      if (t.value) bad(t.id, '');
    }
    if (d.bl) S.draft.b[d.bl][1] = t.value;
    if (d.m) S.mods.m[d.m][0] = t.value;
    if (d.l) {
      const [i, j] = d.l.split(':');
      S.mods.m[i][1][j][0] = t.value;
    }
    if (d.mk) {
      S.mods[d.mk] = t.value;
      if (t.value && $(`#${t.id}-m`)) bad(t.id, '');
    }
    if (t.id === 'pq') palR();
  });
  addEventListener(
    'toggle',
    (e) => {
      const k = e.target.dataset?.op;
      if (k) S.op[e.target.open ? 'add' : 'delete'](k);
    },
    true,
  );
  addEventListener('change', (e) => {
    const d = e.target.dataset;
    if (d.ex) {
      S.page['r-' + d.ex] = e.target.value;
      re();
    }
    if (d.s) {
      S.page[d.s] = e.target.value;
      re();
    }
    if (d.cfg) {
      S.cfgD[d.cfg] = e.target.value;
      re();
    }
    if (d.mk === 'c') re();
  });
  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      return pal();
    }
    if (e.key === 'Escape') {
      if (e.target.id === 'pq') {
        e.preventDefault();
        closeDlg();
      }
      tipOff();
      popOff(1);
      menu(0);
      if (S.page.drw && !$('#dlg').open) A.drw();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.nd')) {
      e.preventDefault();
      run(e.target.dataset.a);
      $(`.nd[data-a="${e.target.dataset.a}"]`)?.focus();
    }
    if (/^Arrow/.test(e.key)) {
      const m = e.target.closest?.('.pop'),
        tl = e.target.closest?.('[role=tablist]'),
        L = m ? $$('button,a', m) : tl ? $$('[role=tab]', tl) : null;
      if (L) {
        e.preventDefault();
        const i = L.indexOf(e.target) + (/Down|Right/.test(e.key) ? 1 : -1),
          n = L[(i + L.length) % L.length];
        if (tl) {
          const a = n.dataset.a;
          n.click();
          $(`[data-a="${a}"][role=tab]`)?.focus();
        } else n.focus();
      }
      if (cur[0] === 'apresentar' && !e.target.matches('input')) {
        const n = (S.page.sl || 0) + (/Right|Down/.test(e.key) ? 1 : -1);
        if (n >= 0 && n <= by(DOCS, cur[1]).b.length) A.slide([n]);
      }
    }
  });
  for (const [a, b] of [
    ['mouseover', 'mouseout'],
    ['focusin', 'focusout'],
  ]) {
    addEventListener(a, (e) => {
      const t = e.target.closest?.('[data-tip]');
      if (t) tip(t);
    });
    addEventListener(b, (e) => {
      if (e.target.closest?.('[data-tip]')) tipOff();
    });
  }
  $('#dlg').addEventListener('close', () => {
    clearInterval(tick);
    dlgDone = null;
    const r = $('#dlg').ret;
    $('#dlg').ret = null;
    if (r?.isConnected) r.focus();
  });
  $('#dlg').addEventListener('click', (e) => {
    if (e.target.id === 'dlg') closeDlg();
  });
  // arrastar cursos dentro da formação
  let dg;
  addEventListener('dragstart', (e) => {
    const l = e.target.closest?.('.drag[draggable]');
    if (l) {
      dg = l;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', '');
    }
  });
  addEventListener('dragover', (e) => {
    const l = e.target.closest?.('.drag[draggable]');
    $$('.over').forEach((x) => x.classList.remove('over'));
    if (dg && l && l !== dg && l.dataset.f === dg.dataset.f) {
      e.preventDefault();
      l.classList.add('over');
    }
  });
  addEventListener('drop', (e) => {
    const l = e.target.closest?.('.drag[draggable]');
    if (dg && l && l.dataset.f === dg.dataset.f) {
      e.preventDefault();
      const f = by(FORMS, dg.dataset.f),
        o = [...f.cs];
      f.cs.splice(+l.dataset.i, 0, f.cs.splice(+dg.dataset.i, 1)[0]);
      re();
      toast('Ordem atualizada', () => {
        f.cs = o;
        re();
      });
    }
    dg = null;
  });
  addEventListener('dragend', () => {
    dg = null;
    $$('.over').forEach((x) => x.classList.remove('over'));
  });

  const root = document.documentElement,
    mq = matchMedia('(prefers-color-scheme: dark)');
  const theme = () => {
    const t = root.dataset.theme;
    dark = t ? t === 'dark' : mq.matches;
    root.classList.toggle('dark', dark);
    if ($('.low')) side();
  };
  theme();
  new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('hashchange', route);
  route();
}
