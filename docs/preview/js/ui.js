// Peças de interface reutilizadas por todas as telas
const $ = (q, r = document) => r.querySelector(q),
  $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m],
  );
const ic = (n, c = '') =>
  `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const by = (l, id) => l.find((x) => x.id === id);
const per = (k) => P[k] || { n: k === 'sis' ? 'Sistema' : k, c: 'CCE', cg: 'Trainee' };
const ini = (n) =>
  n
    .split(' ')
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
const av = (k, c = '') => `<span class="av ${c}" aria-hidden="true">${ini(per(k).n)}</span>`;
const bg = (t, c = '', i = '') => `<span class="bg ${c}">${i ? ic(i) : ''}${t}</span>`;
const cc = (c) => `<span class="bg c u-${c}">${c}</span>`;
const tile = (c, s = '') => `<span class="tile u-${c}" ${s}>${ic(COORDS[c].ic)}</span>`;
const bt = (t, act, c = '', i = '') =>
  act?.startsWith('#')
    ? `<a class="bt ${c}" href="${act}">${i ? ic(i) : ''}${t}</a>`
    : `<button type="button" class="bt ${c}" data-a="${act}">${i ? ic(i) : ''}${t}</button>`;
const ib = (i, l, act, x = '') =>
  `<button type="button" class="ib" data-a="${act}" aria-label="${esc(l)}" data-tip="${esc(l)}" ${x}>${ic(i)}</button>`;
const bar = (p, l = 'Progresso') =>
  `<div class="bar" role="progressbar" aria-label="${esc(l)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const hbar = (l, v, max, txt, col, tip) =>
  `<div class="br" ${tip ? `data-tip="${esc(tip)}" tabindex="0"` : ''}><span class="cut">${l}</span><span class="trk"><i style="width:${Math.max(1, (v / max) * 100)}%;${col ? `--pc:${col}` : ''}"></i></span><b>${txt}</b></div>`;
const kpi = (t, v, s, o = {}) =>
  `<${o.h ? `a href="${o.h}"` : 'div'} class="kpi ${o.c || ''}"><span class="b sm">${t}</span>${o.h ? `<span class="go">${ic('arrow-up-right')}</span>` : ''}<span class="v">${v}</span><span class="sm t2">${s}</span></${o.h ? 'a' : 'div'}>`;
const empty = (t, s, b = '') =>
  `<div class="empty">${gnome()}<h3>${t}</h3><p class="t2">${s}</p>${b}</div>`;
const alertBox = (t, c = '', i = 'info', b = '') =>
  `<div class="al ${c}">${ic(i)}<div class="gr">${t}</div>${b}</div>`;
const chips = (name, list, cur) =>
  `<div class="chips" role="group" aria-label="${esc(name)}">${list.map(([v, l]) => `<button type="button" class="chip" aria-pressed="${v === cur}" data-a="f:${name}:${v}">${l}</button>`).join('')}</div>`;
const sel = (id, l, opts, cur, x = '') =>
  `<select id="${id}" aria-label="${esc(l)}" ${x}>${opts
    .map((o) => {
      const [v, t] = Array.isArray(o) ? o : [o, o];
      return `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`;
    })
    .join('')}</select>`;
const field = (id, l, inp, help = '') =>
  `<div class="fd"><label for="${id}">${l}</label>${inp}${help ? `<span class="sm t2">${help}</span>` : ''}<span class="msg" id="${id}-m" hidden></span></div>`;
const table = (cap, heads, rows, stack = 1) =>
  `<div class="tw ${stack ? 'sk' : ''}"><table><caption class="vh">${cap}</caption><thead><tr>${heads.map((h) => `<th scope="col" ${h[1] ? `class="${h[1]}"` : ''}>${h[0] || '<span class="vh">Ações</span>'}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td ${heads[i][1] ? `class="${heads[i][1]}"` : ''} ${i && heads[i][0] ? `data-l="${heads[i][0]}"` : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const more = (label, items) =>
  `<button type="button" class="ib" aria-haspopup="menu" aria-label="${esc(label)}" data-menu="${esc(JSON.stringify(items))}">${ic('ellipsis')}</button>`;
const stBadge = (s) =>
  ({
    Verificada: bg('Verificada', 'ok', 'shield-check'),
    'Revisão pendente': bg('Revisão pendente', 'wa', 'file-clock'),
    Vencida: bg('Validade vencida', 'er', 'clock'),
    Publicado: bg('Publicado', 'ok', 'check'),
    'Em aprovação': bg('Em aprovação', 'wa', 'clock'),
    Rascunho: bg('Rascunho', '', 'pencil'),
    Ativa: bg('Ativa', 'ok', 'circle-dot'),
    Encerrada: bg('Encerrada'),
    Ativo: bg('Ativo', 'ok', 'check'),
    Desativado: bg('Desativado', '', 'user-x'),
    Revogado: bg('Acesso revogado', 'er', 'x'),
    Aberto: bg('Aberto', '', 'hand'),
    'Em escrita': bg('Em escrita', 'in', 'pencil'),
    Entregue: bg('Entregue', 'ok', 'check'),
  })[s] || bg(s);
const visB = (v) =>
  v.startsWith('Restrito')
    ? bg('Restrito à coordenação', 'wa', 'lock')
    : v.startsWith('Externo')
      ? bg('Aberto a externos', 'in', 'globe')
      : bg('Interno geral', '', 'building-2');

// O Gnomo do ImpulCCE, exportado do arquivo do Figma
const gnome = () =>
  `<svg class="gn" viewBox="4 4 36 36" aria-hidden="true"><path d="M7 23.667c0-2.323 0-3.485.177-4.453a10.67 10.67 0 0 1 8.704-8.703c.968-.178 2.13-.178 4.452-.178s3.485 0 4.453.178a10.67 10.67 0 0 1 8.703 8.703c.178.968.178 2.13.178 4.453s0 3.484-.178 4.452a10.67 10.67 0 0 1-8.703 8.704c-.968.177-2.13.177-4.453.177s-3.484 0-4.452-.177a10.67 10.67 0 0 1-8.704-8.704C7 27.151 7 25.99 7 23.667Z" fill="#FC4E03"/><path d="M7.007 21.72c5.56-3.508 18.806-5.98 26.651-.143.009.578.009 1.26.009 2.09 0 .744-.001 1.369-.007 1.907-1.724.778-4.175.468-4.368-.45-.292 4.334-5.75 4.334-6.042 2.292-.292 3.875-5.542 3.875-5.833 0-.292 2.042-5.75 2.042-6.042-2.292-.193.918-2.645 1.228-4.369.45C7 25.036 7 24.411 7 23.666c0-.763 0-1.4.007-1.947Z" fill="#FCB07B"/><path d="M19.084 7.376c1.459-.25 2.709-.417 3.75-.042 2.696.995 5.392 3.641 7.627 6.14 1.539 1.525 2.62 3.51 3.03 5.74.113.622.154 1.325.168 2.364-7.845-5.838-21.092-3.366-26.651.142.013-1.118.051-1.856.17-2.506.536-2.92 2.225-5.422 4.584-7.02-.874.05-1.852.437-2.636 1.14-.916.833-2.083.166-1.75-1 .833-2.833 6.5-4.083 11.708-4.958Z" fill="#288429"/><rect x="15.75" y="19.5" width="2.5" height="5.833" rx="1.25" fill="#101820"/><rect x="22.418" y="19.5" width="2.5" height="5.833" rx="1.25" fill="#101820"/><path d="m33.665 7 .896 2.438 2.438.895-2.438.896-.896 2.438-.895-2.438-2.438-.896 2.438-.895L33.665 7Z" fill="#FC4E03"/></svg>`;

// Mosaico das faixas do topo: peças geométricas nas cores das cinco coordenações
const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const HUE = { PRO: '#6d28d9', CCE: '#be185d', ACE: '#fddd0f', MNP: '#e00000', QAB: '#0f766e' };
function mosaic(seed, icons, cols = 6, rows = 3, dark = 0, cls = '') {
  const r = rng(seed * 7919 + 13),
    pal = [...Object.values(HUE), '#f9fbff', '#fcb07b', dark ? '#fc4e03' : '#101820'],
    bgc = dark ? '#101820' : '#fc4e03';
  let o = '',
    k = 0,
    last = '';
  const slots = new Set();
  const span = cols * rows;
  icons.forEach((_, i) => slots.add(Math.floor(((i + 0.5) * span) / icons.length)));
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x,
        X = x * 80,
        Y = y * 80;
      let a = pal[Math.floor(r() * pal.length)];
      if (a === last) a = pal[(pal.indexOf(a) + 3) % pal.length];
      last = a;
      let b = pal[Math.floor(r() * pal.length)];
      if (b === a) b = pal[(pal.indexOf(a) + 2) % pal.length];
      const t = Math.floor(r() * 7),
        rot = Math.floor(r() * 4) * 90,
        lite = ['#fddd0f', '#f9fbff', '#fcb07b', '#fc4e03'].includes(a);
      if (slots.has(i)) {
        o += `<g transform="translate(${X} ${Y})"><rect width="80.5" height="80.5" fill="${a}"/><g transform="translate(18 18) scale(1.84)" fill="none" stroke="${lite ? '#101820' : '#f9fbff'}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[icons[k++]]}</g></g>`;
        continue;
      }
      if (x < 1 && r() > 0.45) {
        continue;
      }
      const base =
        r() > 0.28
          ? `<rect width="80.5" height="80.5" fill="${a}"/>`
          : `<rect width="80.5" height="80.5" fill="${bgc}"/>`;
      const sh = [
        `<path d="M0 0h80A80 80 0 0 1 0 80Z" fill="${b}"/>`,
        `<circle cx="40" cy="40" r="28" fill="${b}"/>`,
        `<path d="M0 80 80 0v80Z" fill="${b}"/>`,
        `<path d="M0 40a40 40 0 0 1 80 0Z" fill="${b}"/><path d="M0 80a40 40 0 0 1 80 0Z" fill="${b}"/>`,
        `<path d="M0 0h16v80H0zM32 0h16v80H32zM64 0h16v80H64z" fill="${b}"/>`,
        `<circle cx="40" cy="40" r="30" fill="none" stroke="${b}" stroke-width="14"/>`,
        `<path d="M0 0a80 80 0 0 0 80 80V0Z" fill="${b}"/>`,
      ][t];
      o += `<g transform="translate(${X} ${Y})">${base}<g transform="rotate(${rot} 40 40)">${sh}</g></g>`;
    }
  return `<svg class="${cls}" viewBox="0 0 ${cols * 80} ${rows * 80}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}</svg>`;
}

// Capas dos cursos: cada coordenação tem o próprio tema de desenho
function art(c, seed = 1, w = 480, h = 270) {
  const r = rng(seed * 104729 + 7),
    R = (a, b) => a + r() * (b - a);
  let o = '';
  const col = {
      PRO: ['#6d28d9', '#3f1391', '#c084fc', '#fddd0f'],
      CCE: ['#be185d', '#7a0c3a', '#f9a8d4', '#bee5ee'],
      ACE: ['#fddd0f', '#101820', '#fff3a0', '#fc4e03'],
      MNP: ['#e00000', '#7d0000', '#ff8f8a', '#fddd0f'],
      QAB: ['#0f766e', '#04423d', '#2dd4bf', '#fddd0f'],
    }[c],
    [m, d, l, a] = col;
  if (c === 'CCE') {
    const sx = R(280, 400),
      sy = R(60, 90);
    o += `<circle cx="${sx}" cy="${sy}" r="${R(38, 60)}" fill="${a}"/>`;
    [
      [l, 118],
      ['#f9fbff', 150],
      [a, 178],
      [d, 212],
    ].forEach(([f, y], i) => {
      const s = R(0, 90),
        am = 26 - i * 3;
      let p = `M${-120 + s} ${y}`;
      for (let x = 0; x < 9; x++) p += `q30 ${x % 2 ? am : -am} 60 0 t60 0`;
      o += `<path d="${p}V290H-120Z" fill="${f}"/>`;
    });
    o += `<path d="M70 54 34 90l36 36M120 126l36-36-36-36" fill="none" stroke="#f9fbff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (c === 'PRO') {
    const ys = [58, 135, 212];
    const x0 = R(28, 50);
    let prev = null;
    const f = [l, '#f9fbff', a];
    for (let i = 0; i < 4; i++) {
      const x = x0 + i * 116,
        y = ys[Math.floor(r() * 3)];
      if (prev)
        o += `<path d="M${prev[0] + 74} ${prev[1]}h21V${y}H${x}" fill="none" stroke="#f9fbff" stroke-width="5"/>`;
      o +=
        i % 2
          ? `<path d="M${x + 37} ${y - 38}l37 38-37 38-37-38Z" fill="${f[(i + seed) % 3]}"/>`
          : `<rect x="${x}" y="${y - 28}" width="74" height="56" rx="10" fill="${f[(i + seed) % 3]}"/>`;
      prev = [x, y];
    }
    o =
      `<path d="M0 ${R(150, 200)}H480V270H0Z" fill="${d}"/>` +
      Array.from(
        { length: 6 },
        (_, i) =>
          `<path d="M${i * 90 + 20} 0V270" stroke="${l}" stroke-opacity=".25" stroke-width="2"/>`,
      ).join('') +
      o;
  } else if (c === 'ACE') {
    if (seed % 2) {
      o += `<circle cx="${R(340, 420)}" cy="70" r="42" fill="${a}"/><path d="M0 196H480V214H0Z" fill="${d}"/>`;
      [
        [130, 60],
        [340, 60],
      ].forEach(([x, y]) => {
        o += `<path d="M${x - 9} ${y}h18V262h-18Z" fill="${d}"/>`;
        for (let i = 1; i < 7; i++)
          o += `<path d="M${x} ${y + 6}L${x - i * 19} 196M${x} ${y + 6}L${x + i * 19} 196" stroke="${d}" stroke-width="3"/>`;
      });
      o += `<path d="M0 240q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V270H0Z" fill="#5580aa"/>`;
    } else {
      o += Array.from(
        { length: 7 },
        (_, i) =>
          `<path d="M0 ${i * 45}H480M${i * 80} 0V270" stroke="${d}" stroke-opacity=".14" stroke-width="2"/>`,
      ).join('');
      [
        [40, 90, 80],
        [140, 150, 96],
        [256, 118, 74],
        [350, 190, 92],
      ].forEach(([x, hh, ww], i) => {
        hh += R(-20, 16);
        o += `<rect x="${x}" y="${250 - hh}" width="${ww}" height="${hh}" fill="${i % 2 ? d : a}"/>`;
        for (let yy = 0; yy < hh - 40; yy += 30)
          for (let xx = 0; xx < 3; xx++)
            o += `<rect x="${x + 10 + (xx * (ww - 14)) / 3}" y="${262 - hh + yy}" width="14" height="16" fill="${r() > 0.4 ? l : '#5580aa'}"/>`;
      });
      o += `<path d="M0 250H480V270H0Z" fill="${d}"/>`;
    }
  } else if (c === 'MNP') {
    const gear = (x, y, q, n, f, rot) =>
      `<g transform="translate(${x} ${y}) rotate(${rot})" fill="${f}"><circle r="${q}"/>${Array.from({ length: n }, (_, i) => `<rect x="${-q * 0.17}" y="${-q * 1.24}" width="${q * 0.34}" height="${q * 0.4}" rx="3" transform="rotate(${(i * 360) / n})"/>`).join('')}<circle r="${q * 0.42}" fill="${m}"/></g>`;
    for (let i = 0; i < 5; i++) {
      const y = 26 + i * 52,
        x = R(40, 150);
      o += `<path d="M0 ${y}H${x}l24 24H${x + 90}" fill="none" stroke="${l}" stroke-width="5"/><circle cx="${x + 96}" cy="${y + 24}" r="9" fill="${a}"/>`;
    }
    const gx = R(300, 330);
    o +=
      gear(gx, 116, 74, 12, '#f9fbff', R(0, 30)) +
      gear(gx + 100, 214, 44, 9, d, R(0, 40)) +
      gear(gx - 98, 212, 34, 8, a, 10);
  } else {
    const hx = (x, y, q, f, s = '') =>
      `<path d="M${Array.from({ length: 6 }, (_, i) => {
        const t = (Math.PI / 3) * i + Math.PI / 6;
        return `${(x + q * Math.cos(t)).toFixed(1)} ${(y + q * Math.sin(t)).toFixed(1)}`;
      }).join('L')}Z" fill="${f}" ${s}/>`;
    const f = [d, l, '#f9fbff', m, a, d, l];
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 6; x++)
        if (r() > 0.36)
          o += hx(
            x * 90 + (y % 2) * 45 + 180,
            y * 78 - 10,
            48,
            f[Math.floor(r() * f.length)],
            `stroke="${m}" stroke-width="4"`,
          );
    o += `<path d="M74 58h52v58l44 94a22 22 0 0 1-20 32H50a22 22 0 0 1-20-32l44-94Z" fill="#f9fbff"/><path d="M52 170h96l20 42a20 20 0 0 1-18 28H50a20 20 0 0 1-18-28Z" fill="${a}"/><path d="M64 52h72" stroke="${d}" stroke-width="12" stroke-linecap="round"/><circle cx="84" cy="196" r="9" fill="${m}"/><circle cx="118" cy="214" r="6" fill="${m}"/><circle cx="108" cy="186" r="5" fill="${m}"/>`;
  }
  return `<svg class="a" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" fill="${m}"/>${o}</svg>`;
}
const cArt = (c) => art(c.c, COURSES.indexOf(c) + 1);

const courseCard = (c) => {
  const p = prog(c);
  return `<a class="cv u-${c.c}" href="#curso-${c.id}"><div class="im">${cArt(c)}<span class="tag">${cc(c.c)}</span></div><div class="bd"><h3>${c.t}</h3><p class="sm t2 cut2">${c.d}</p><div class="row sm t2 wr"><span>${c.lv}</span><span>${c.h} h</span><span>${pl(c.m.length, 'módulo', 'módulos')}</span>${c.st !== 'Publicado' ? stBadge(c.st) : ''}</div>${p ? `<div class="st8">${bar(p, 'Seu progresso')}<span class="sm">${p}% concluído</span></div>` : ''}</div></a>`;
};
const formCard = (f) => {
  const tot = f.cs.reduce((a, i) => a + by(COURSES, i).h, 0);
  return `<a class="cv u-${f.c}" href="#formacao-${f.id}"><div class="im">${art(f.c, FORMS.indexOf(f) + 31)}<span class="tag">${cc(f.c)}</span></div><div class="bd"><span class="sm b" style="color:var(--ct)">Formação</span><h3>${f.t}</h3><p class="sm t2">${f.d}</p><div class="row sm t2 wr"><span>${pl(f.cs.length, 'curso', 'cursos')}</span><span>${tot} h</span><span>${f.lv}</span></div></div></a>`;
};
const pillCard = (p) =>
  `<button type="button" class="pil u-${p.c}" data-a="pill:${p.id}"><span class="row sm b">${p.c}<span class="end">${p.k} · ${p.m}</span></span><h3>${p.t}</h3><span class="ft">${ic(p.k === 'Vídeo' ? 'play' : 'book-open', 's')} ${p.k === 'Vídeo' ? 'Assistir' : 'Ler'}</span><svg class="ic bgi" viewBox="0 0 24 24" aria-hidden="true">${ICONS[p.ic]}</svg></button>`;
const docRow = (d) =>
  `<a class="li" href="#doc-${d.id}">${tile(d.c)}<span class="gr"><span class="tt">${d.t}</span><span class="sm t2" style="display:block">${d.cat} · ${per(d.own ? ME : d.by).n} · ${d.up}</span></span>${stBadge(d.st)}</a>`;
const coordTile = (c, big, small) =>
  `<a class="ct u-${c}" href="#coord-${c.toLowerCase()}" aria-label="${c}, ${COORDS[c].n}: ${big} ${small}"><span class="top">${ic(COORDS[c].ic)}${ic('arrow-up-right')}</span><b>${big}</b><small>${small}</small><span class="big" aria-hidden="true">${c}</span></a>`;

// Faixa do topo de cada tela
const band = (t, lead, o = {}) =>
  `<header class="band ${o.g ? 'g' : ''} ${o.c || ''}"><div class="in"><div>${o.crumb ? crumb(o.crumb) : ''}<h1 tabindex="-1">${t}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${o.acts ? `<div class="acts">${o.acts}</div>` : ''}</div>${o.art ?? (o.ics ? `<div class="art">${mosaic(o.seed || 1, o.ics, 6, 3, o.g)}</div>` : '')}</div></header>`;
const crumb = (l) =>
  `<nav class="crumb" aria-label="Caminho">${l.map(([t, h], i) => (i < l.length - 1 ? `<a href="${h}">${t}</a>${ic('chevron-right')}` : `<span aria-current="page" class="b">${t}</span>`)).join('')}</nav>`;
const tabs = (key, list, cur) =>
  `<div class="tabs"><div role="tablist" aria-label="Seções da tela">${list.map(([v, l, n]) => `<button type="button" role="tab" aria-selected="${v === cur}" tabindex="${v === cur ? 0 : -1}" data-a="tab:${key}:${v}">${l}${n ? ` ${bg(n)}` : ''}</button>`).join('')}</div></div>`;

// Explicação do glossário toda vez que o termo é citado
const reG = new RegExp(
  `(?<![\\wÀ-ÿ-])(${GLOSS.map((g) => g.s)
    .sort((a, b) => b.length - a.length)
    .join('|')})(?![\\wÀ-ÿ-])`,
  'g',
);
const glos = (t) =>
  S.cfg.glos
    ? esc(t).replace(
        reG,
        (m) =>
          `<span class="gl" tabindex="0" data-tip="${esc(GLOSS.find((g) => g.s === m).d)}">${m}</span>`,
      )
    : esc(t);
const docBody = (b) =>
  b
    .map(
      ([h, p, x], i) =>
        `<h2 id="s${i}">${esc(h)}</h2><p>${glos(p)}</p>${
          !x
            ? ''
            : x[0] === '#'
              ? `<div style="position:relative;margin-top:14px"><pre><code>${esc(x.slice(1))}</code></pre><button type="button" class="bt w p" style="position:absolute;top:8px;right:8px" data-a="copy" data-c="${esc(x.slice(1))}">${ic('copy', 's')} Copiar</button></div>`
              : `<ul>${x
                  .slice(1)
                  .split('|')
                  .map((l) => `<li>${glos(l)}</li>`)
                  .join('')}</ul>`
        }`,
    )
    .join('');

// Toast, janela, menu e dica
function toast(t, undo, err) {
  const e = document.createElement('div');
  e.className = 'toast' + (err ? ' er' : '');
  e.innerHTML = `${ic(err ? 'circle-alert' : 'circle-check-big')}<span>${esc(t)}</span>${undo ? '<button type="button">Desfazer</button>' : ''}`;
  if (undo)
    $('button', e).onclick = () => {
      undo();
      e.remove();
    };
  $('#toasts').append(e);
  setTimeout(() => e.remove(), undo ? 7000 : 5000);
}
let dlgDone = null;
function modal(title, body, foot, o = {}) {
  const d = $('#dlg'),
    was = d.open ? d.ret : document.activeElement;
  d.ret = was;
  d.className = o.wide ? 'wide' : '';
  d.innerHTML = `<form method="dialog" novalidate><header><h2 id="dlgt">${title}</h2>${ib('x', 'Fechar', 'close')}</header>${body}${foot ? `<footer>${foot}</footer>` : ''}</form>`;
  dlgDone = o.ok || null;
  if (!d.open) d.showModal();
  (o.foc ? $(o.foc, d) : $('input,select,textarea', d) || $('footer .bt', d))?.focus();
}
const closeDlg = () => {
  const d = $('#dlg');
  if (d.open) d.close();
};
const ask = (title, text, verb, ok, danger = 1) =>
  modal(
    title,
    `<p>${text}</p>`,
    `${bt('Cancelar', 'close', 'o')}<button class="bt ${danger ? 'd' : ''}" value="ok">${verb}</button>`,
    {
      ok: () => {
        ok();
        return true;
      },
      foc: 'footer .bt',
    },
  );
const bad = (id, msg) => {
  const i = $('#' + id),
    m = $(`#${id}-m`);
  i?.setAttribute('aria-invalid', !!msg);
  if (m) {
    m.hidden = !msg;
    m.innerHTML = msg ? ic('circle-alert', 's') + esc(msg) : '';
    if (msg) i.setAttribute('aria-describedby', id + '-m');
  }
  return !msg;
};
const need = (l) => {
  const r = l.map(([id, m, t]) =>
    bad(id, (t ? t($('#' + id).value) : $('#' + id).value.trim()) ? '' : m),
  );
  const f = r.indexOf(false);
  if (f >= 0) $('#' + l[f][0]).focus();
  return f < 0;
};
const log = (a, d, k) => S.log.unshift(['22/12 agora', ME, a, d, k]);
