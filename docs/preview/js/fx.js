// Movimento das partes-chave. SlideUpText, ExplodingInput, TiltCard, RandomizedText e AnimatedCheckbox
// são versões em JavaScript puro dos componentes do Spell UI (https://github.com/xxtomm/spell-ui),
// Copyright (c) 2025 Spell UI, licença MIT. Quem pede menos movimento no sistema não vê nenhum deles.
const FX = (() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)'),
    EASE = 'cubic-bezier(.625,.05,0,1)';
  const CORES = ['#6d28d9', '#be185d', '#fddd0f', '#e00000', '#0f766e', '#fc4e03'];

  // SlideUpText: as letras sobem de trás da linha. No fim, o texto original volta para o lugar.
  function sobe(el, passo = 22, espera = 0) {
    if (!el || el.children.length || !el.textContent.trim()) return;
    const txt = el.textContent,
      rot = el.getAttribute('aria-label');
    let n = 0;
    el.setAttribute('aria-label', txt);
    el.textContent = '';
    txt.split(/(\s+)/).forEach((w) => {
      if (!w.trim()) return el.append(w);
      const p = document.createElement('span');
      p.className = 'su';
      p.setAttribute('aria-hidden', 'true');
      for (const c of w) {
        const s = document.createElement('span');
        s.textContent = c;
        p.append(s);
        s.animate([{ transform: 'translateY(115%)' }, { transform: 'none' }], {
          duration: 520,
          delay: espera + n++ * passo,
          easing: EASE,
          fill: 'backwards',
        });
      }
      el.append(p);
    });
    setTimeout(
      () => {
        if (!el.isConnected) return;
        el.textContent = txt;
        rot === null ? el.removeAttribute('aria-label') : el.setAttribute('aria-label', rot);
      },
      560 + espera + n * passo,
    );
  }

  // ExplodingInput: as peças do mosaico saltam do ponto da ação
  const FORMAS = [
    'border-radius:50%',
    'border-radius:100% 0 0 0',
    'clip-path:polygon(0 100%,100% 0,100% 100%)',
    '',
    'border-radius:99px 99px 0 0',
  ];
  function pecas(x, y, q = 14, forca = 1) {
    if (calmo.matches) return;
    const onde = document.querySelector('dialog[open]') || document.body;
    for (let i = 0; i < q; i++) {
      const e = document.createElement('i'),
        t = 10 + Math.random() * 14,
        vx = (Math.random() * 2 - 1) * 170 * forca,
        sobeY = (70 + Math.random() * 130) * forca,
        g = Math.random() * 540 - 270;
      e.className = 'pc0';
      e.setAttribute('aria-hidden', 'true');
      e.style.cssText = `left:${x - t / 2}px;top:${y - t / 2}px;width:${t}px;height:${t}px;background:${CORES[i % CORES.length]};${FORMAS[Math.floor(Math.random() * FORMAS.length)]}`;
      onde.append(e);
      e.animate(
        [
          { transform: 'none', easing: 'cubic-bezier(.1,.7,.4,1)' },
          {
            transform: `translate(${vx * 0.6}px,${-sobeY}px) rotate(${g * 0.6}deg)`,
            offset: 0.4,
            easing: 'cubic-bezier(.5,0,.9,.6)',
          },
          {
            transform: `translate(${vx}px,${160 * forca}px) rotate(${g}deg) scale(.4)`,
            opacity: 0,
          },
        ],
        { duration: 850 + Math.random() * 400 },
      ).onfinish = () => e.remove();
    }
  }
  const meio = (e, q, f) => {
    const r = e.getBoundingClientRect();
    pecas(r.left + r.width / 2, r.top + r.height / 2, q, f);
  };
  addEventListener(
    'click',
    (e) => {
      const b = e.target.closest?.('[data-a]'),
        a = b?.dataset.a || '';
      if (!b) return;
      if (a.startsWith('vote:') && b.getAttribute('aria-pressed') === 'false') meio(b, 16);
      if (
        /^les-ok:/.test(a) &&
        (b.getAttribute('aria-pressed') ?? b.getAttribute('aria-checked')) === 'false'
      ) {
        meio(b, 10, 0.7);
        setTimeout(() => risca(document.querySelector(`.ckb[data-a="${a}"] path`)));
      }
      if (a.startsWith('cert:'))
        setTimeout(() => {
          const c = document.querySelector('#dlg .cert');
          if (c) meio(c, 36, 1.8);
        }, 60);
    },
    true,
  );
  addEventListener('input', (e) => {
    if (e.target.id !== 'hq' || !e.data) return;
    const i = e.target,
      r = i.getBoundingClientRect(),
      c = (pecas.c ||= document.createElement('canvas').getContext('2d')),
      s = getComputedStyle(i);
    c.font = `${s.fontSize} ${s.fontFamily}`;
    pecas(
      Math.min(r.right - 12, r.left + parseFloat(s.paddingLeft) + c.measureText(i.value).width),
      r.top + r.height / 2,
      3,
      0.5,
    );
  });

  // AnimatedCheckbox: o traço do visto se desenha
  function risca(p) {
    if (!p || calmo.matches) return;
    const n = p.getTotalLength();
    p.animate(
      [
        { strokeDasharray: n, strokeDashoffset: n },
        { strokeDasharray: n, strokeDashoffset: 0 },
      ],
      { duration: 300, easing: 'ease-out' },
    );
  }

  // TiltCard: o bloco inclina na direção do ponteiro
  let tc;
  const solta = () => {
    if (tc) tc.style.transform = '';
    tc = null;
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || calmo.matches) return;
    const c = e.target.closest?.('.ct,.cert,.gde,.pil');
    if (c !== tc) solta();
    if (!c) return;
    tc = c;
    const r = c.getBoundingClientRect(),
      lim = c.offsetWidth > 500 ? 3 : 9,
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(1000px) rotateX(${(-y * lim * 2).toFixed(2)}deg) rotateY(${(x * lim * 2).toFixed(2)}deg)`;
  });
  document.documentElement.addEventListener('pointerleave', solta);

  // RandomizedText: a resposta do Gnomo aparece palavra por palavra, fora de ordem
  function fala(p) {
    if (!p || calmo.matches) return;
    const t = p.textContent;
    p.innerHTML = t
      .split(' ')
      .map((w) => `<span>${esc(w)}</span>`)
      .join(' ');
    [...p.children].forEach((s) =>
      s.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 700,
        delay: Math.random() * 450,
        easing: 'cubic-bezier(.16,1,.3,1)',
        fill: 'backwards',
      }),
    );
  }

  // Peças do mosaico: cada uma gira um quarto de volta quando o ponteiro passa
  addEventListener('pointerover', (e) => {
    const t = e.target.closest?.('.mt');
    if (!t || t.contains(e.relatedTarget) || calmo.matches) return;
    const g = t.lastElementChild;
    g.dataset.g = +(g.dataset.g || 0) + 90;
    g.style.transform = `rotate(${g.dataset.g}deg)`;
  });

  // Barras e colunas crescem quando entram na tela
  const olho = new IntersectionObserver((l) =>
    l.forEach(({ isIntersecting, target: t }) => {
      if (!isIntersecting) return;
      olho.unobserve(t);
      const v = t.matches('.col i,.stp>div>div');
      t.animate([{ transform: v ? 'scaleY(0)' : 'scaleX(0)' }, { transform: 'none' }], {
        duration: 800,
        delay: v ? [...t.parentElement.parentElement.children].indexOf(t.parentElement) * 50 : 0,
        easing: EASE,
        fill: 'backwards',
      });
    }),
  );

  let falas = 0;
  return {
    pecas,
    // Chamada depois de cada desenho. Só a chegada em uma tela anima; filtrar ou marcar não repete nada.
    tela(mesma, v) {
      const n = S.chat.length;
      if (v === 'assistente' && n > falas && !S.chat[n - 1][0])
        fala($$('.msg1:not(.me1) .bub>p').pop());
      falas = n;
      olho.disconnect();
      if (mesma || calmo.matches) return;
      if (!['aula', 'apresentar'].includes(v)) sobe($('#main h1'), v === 'doc' ? 8 : 22);
      $$('#main .nb .v').forEach((e, i) => sobe(e, 40, 120 + i * 70));
      $$('#main .msc').forEach((m) => {
        m.classList.add('mon');
        setTimeout(() => m.classList.remove('mon'), 1400);
      });
      $$('#main .bar i,#main .trk i,#main .rk>i,#main .col i,#main .stp>div>div').forEach((e) =>
        olho.observe(e),
      );
    },
  };
})();
