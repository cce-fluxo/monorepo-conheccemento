// Cursos: página do curso e tela da aula (player, grade curricular, conteúdo e exercícios)
// Títulos das aulas, por módulo. A terceira aula de cada módulo é sempre prática.
const TITULOS = {
  'html-css': [
    [
      'Como o navegador lê uma página',
      'Títulos, textos e links',
      'Prática: a estrutura do seu perfil',
    ],
    ['Seletores e cores', 'Flexbox sem decorar', 'Prática: um card de projeto'],
    ['Pensar primeiro no celular', 'Media queries', 'Prática: a página em duas larguras'],
  ],
  javascript: [
    [
      'Variáveis e tipos',
      'Funções que fazem uma coisa só',
      'Prática: calcular o total de um pedido',
    ],
    ['Ouvir o clique', 'Validar um formulário', 'Prática: aviso de campo vazio'],
    ['O que é uma API', 'Buscar dados com fetch', 'Prática: listar projetos na tela'],
  ],
  git: [
    ['Por que versionar', 'Seu primeiro commit', 'Prática: três commits pequenos'],
    [
      'Criar uma branch',
      'Abrir um PR que alguém consegue revisar',
      'Prática: resolver um conflito',
    ],
  ],
  react: [
    ['Pensar em componentes', 'Props na prática', 'Prática: uma lista de cards'],
    ['Estado com useState', 'Carregar dados', 'Prática: busca com filtro'],
    [
      'Preparar a versão final',
      'Publicar com deploy automático',
      'Prática: conferir a versão no ar',
    ],
  ],
  figma: [
    ['Quadros e grades', 'Estilos de texto e cor', 'Prática: a tela inicial'],
    ['Criar um componente', 'Variantes', 'Prática: um botão completo'],
    ['Nomear e organizar', 'Anotações para devs', 'Prática: entregar uma tela'],
  ],
  bpmn: [
    ['Eventos, atividades e decisões', 'Raias e responsáveis', 'Prática: o processo de um pedido'],
    ['Preparar a entrevista', 'Do relato ao fluxo', 'Prática: mapear uma conversa'],
    ['Validar com o cliente', 'Do AS-IS ao TO-BE', 'Prática: marcar os gargalos'],
  ],
  lean: [
    ['Os oito desperdícios', 'Observar sem julgar', 'Prática: uma volta no chão de fábrica'],
    ['Ler o fluxo de valor', 'Tempo que agrega e tempo de espera', 'Prática: desenhar o mapa'],
    ['Priorizar melhorias', 'Quem faz, até quando', 'Prática: um plano de uma página'],
  ],
  excel: [
    ['Planilha boa e planilha ruim', 'Limpar com Power Query', 'Prática: arrumar 200 linhas'],
    ['Montar uma tabela dinâmica', 'Agrupar por período', 'Prática: vendas por mês'],
    ['Escolher o gráfico', 'Montar o painel', 'Prática: três números que importam'],
  ],
  custos: [
    ['Fixo ou variável', 'Ratear sem inventar', 'Prática: listar os custos'],
    ['Margem e markup', 'Explicar o preço', 'Prática: precificar um serviço'],
  ],
  autocad: [
    ['A tela e os comandos', 'Desenhar com precisão', 'Prática: um cômodo'],
    ['Paredes e esquadrias', 'Cotas e textos', 'Prática: planta de um quarto e sala'],
    ['Escala e prancha', 'Configurar a impressão', 'Prática: gerar o PDF'],
  ],
  eletrica: [
    ['Levantar as cargas', 'Dividir os circuitos', 'Prática: cargas de um apartamento'],
    ['Escolher o condutor', 'Escolher o disjuntor', 'Prática: dimensionar o chuveiro'],
    ['Montar o quadro', 'DR e proteção', 'Prática: o diagrama do quadro'],
  ],
  orcamento: [
    ['Medir pelo projeto', 'Organizar os serviços', 'Prática: área de piso'],
    ['Composição de custo', 'BDI explicado', 'Prática: orçar uma parede'],
  ],
  arduino: [
    ['Conhecer a placa', 'Acender um LED', 'Prática: um semáforo'],
    ['Ler um sensor', 'Filtrar o ruído', 'Prática: termômetro com alerta'],
    ['Guardar as leituras', 'Enviar para o computador', 'Prática: gráfico de um dia'],
  ],
  pcb: [
    ['Do circuito ao esquemático', 'Escolher os encapsulamentos', 'Prática: esquemático do sensor'],
    ['Posicionar componentes', 'Trilhas e plano de GND', 'Prática: rotear a placa'],
    ['Conferir as regras', 'Gerar os arquivos', 'Prática: pedir um orçamento'],
  ],
  solidworks: [
    ['Um esboço definido', 'Relações e cotas', 'Prática: o perfil de um suporte'],
    ['Extrudar e cortar', 'Furos e arredondamentos', 'Prática: um suporte em L'],
    ['Posicionar peças', 'Verificar interferência', 'Prática: montar o conjunto'],
  ],
  residuos: [
    ['As classes de resíduos', 'Ler uma ficha de segurança', 'Prática: classificar dez itens'],
    ['O que entra no PGRS', 'Transporte e destino', 'Prática: um plano resumido'],
  ],
  efluentes: [
    ['O que medir primeiro', 'DQO e DBO', 'Prática: ler um laudo'],
    ['Tratamento físico-químico', 'Tratamento biológico', 'Prática: escolher as etapas'],
    ['Vazão e tempo', 'Volume do tanque', 'Prática: dimensionar um tanque'],
  ],
  bpf: [
    ['Circular pela fábrica', 'Higiene de quem trabalha', 'Prática: uma lista de verificação'],
    ['Escrever um procedimento', 'Treinar a equipe', 'Prática: um procedimento de limpeza'],
  ],
};
// Aulas com texto completo: curso-número
const AULAS = {
  'javascript-1': {
    sum: 'Uma variável guarda um valor com nome. Use const por padrão e let só quando o valor muda.',
    body: '## Escolha o nome antes do tipo\nUm bom nome diz o que o valor representa. Prefira totalDoPedido a x.\n```js\nconst cliente = "Padaria Sol";\nlet itens = 3;\n\nitens = itens + 1;\nconsole.log(cliente, itens);\n```\n> dica: Se o editor reclamar que você mudou uma const, pergunte primeiro se o valor deveria mesmo mudar.\n## Os tipos que você mais usa\n- **Texto**, sempre entre aspas\n- **Número**, com ponto nas casas decimais\n- **Verdadeiro ou falso**, para decisões\n- **Lista**, para vários valores do mesmo assunto',
  },
  'javascript-2': {
    sum: 'Uma função recebe dados, faz uma tarefa e devolve um resultado.',
    body: '## Uma tarefa por função\nSe você precisa de “e” para explicar o que a função faz, ela provavelmente são duas.\n```js\nfunction desconto(total, porcentagem) {\n  return total - total * (porcentagem / 100);\n}\n\ndesconto(200, 10); // 180\n```\n> atencao: Uma função sem return devolve undefined. Esse é o erro mais comum de quem está começando.',
  },
  'javascript-3': {
    sum: 'Junte variáveis, listas e funções para somar um pedido.',
    body: '## O cenário\nO cliente quer ver o total do pedido antes de confirmar. Você recebe uma lista de itens com preço e quantidade.\n## Como fazer\n1. Leia a lista e entenda o que cada item tem.\n2. Multiplique preço por quantidade.\n3. Some tudo e devolva o total.',
    ex: [
      {
        t: 'Some os itens do pedido',
        k: 'CODE',
        p: 10,
        q: 'Complete a função para devolver o valor total do pedido.',
        o: 'Teste com uma lista vazia. O resultado deve ser 0.',
        code: 'function total(itens) {\n  // cada item tem preco e quantidade\n}\n\ntotal([{ preco: 10, quantidade: 2 }]); // 20',
        dicas: [
          'Comece com uma variável soma igual a 0.',
          'Use for...of para passar por cada item.',
        ],
        sol: 'function total(itens) {\n  let soma = 0;\n  for (const item of itens) {\n    soma += item.preco * item.quantidade;\n  }\n  return soma;\n}',
      },
      {
        t: 'Qual declaração usar?',
        k: 'MULTIPLE_CHOICE',
        p: 10,
        q: 'O nome do cliente não muda durante o pedido. Como declarar?',
        op: ['let cliente = "Sol"', 'const cliente = "Sol"', 'cliente = "Sol"'],
        c: 1,
        dicas: ['Pense no que acontece se alguém tentar mudar o valor.'],
      },
      {
        t: 'Aplique um cupom',
        k: 'TASK',
        p: 20,
        q: 'Use a função de desconto da aula anterior no total do pedido e mostre o resultado com duas casas decimais.',
        o: 'Escreva em uma frase por que você calculou o desconto antes ou depois do frete.',
        dicas: ['Procure por toFixed.'],
        sol: 'const final = desconto(total(itens), 10);\nconsole.log(final.toFixed(2));',
      },
    ],
  },
  'javascript-4': {
    sum: 'O navegador avisa quando a pessoa clica. Você decide o que acontece depois.',
    body: '## Escute o evento\n```js\nconst botao = document.querySelector("#enviar");\n\nbotao.addEventListener("click", () => {\n  console.log("Pedido enviado");\n});\n```\n> dica: Use um elemento button de verdade. Ele já funciona com teclado e leitor de tela.',
  },
  'javascript-5': {
    sum: 'Valide enquanto ajuda a pessoa, e não para impedir o envio.',
    body: '## Três regras de um bom formulário\n- Diga o que está errado ao lado do campo\n- Leve o foco para o primeiro erro\n- Não apague o que a pessoa já escreveu\n## Um exemplo pequeno\n```js\nform.addEventListener("submit", (evento) => {\n  evento.preventDefault();\n\n  if (!nome.value.trim()) {\n    erro.textContent = "Digite o seu nome.";\n    nome.focus();\n    return;\n  }\n\n  enviar(new FormData(form));\n});\n```\n> atencao: A validação no navegador ajuda a pessoa, mas não protege o sistema. O servidor precisa conferir de novo.',
  },
  'html-css-3': {
    sum: 'Monte o esqueleto da sua página de perfil só com HTML.',
    body: '## O que a página precisa ter\n- Um título com o seu nome\n- Um parágrafo de apresentação\n- Uma lista com três projetos\n```html\n<main>\n  <h1>Seu nome</h1>\n  <p>O que você faz na Fluxo.</p>\n</main>\n```',
    ex: [
      {
        t: 'Complete o esqueleto',
        k: 'CODE',
        p: 10,
        q: 'Adicione a lista de projetos com um link em cada item.',
        code: '<ul>\n  <!-- três projetos -->\n</ul>',
        dicas: [
          'Cada item da lista fica dentro de li.',
          'O endereço do link vai no atributo href.',
        ],
        sol: '<ul>\n  <li><a href="/projeto-1">Site da padaria</a></li>\n  <li><a href="/projeto-2">Painel de vendas</a></li>\n  <li><a href="/projeto-3">Cardápio digital</a></li>\n</ul>',
      },
    ],
  },
  'git-4': {
    sum: 'Uma branch por tarefa mantém a principal sempre pronta para publicar.',
    body: '## Crie a partir da principal\n```bash\ngit switch main\ngit pull\ngit switch -c feat/tela-de-login\n```\n> dica: O nome diz o tipo e o assunto. Quem olha a lista entende sem abrir.',
  },
  'git-6': {
    sum: 'Conflito não é erro. É o Git pedindo que uma pessoa decida.',
    body: '## Leia antes de apagar\nO trecho de cima é o seu. O de baixo veio da outra branch.\n```text\n<<<<<<< HEAD\nconst limite = 10;\n=======\nconst limite = 20;\n>>>>>>> main\n```\n1. Converse com quem fez a outra mudança.\n2. Deixe só o trecho certo e apague os marcadores.\n3. Teste e faça o commit.',
    ex: [
      {
        t: 'Decida o trecho certo',
        k: 'MULTIPLE_CHOICE',
        p: 15,
        q: 'A outra pessoa mudou o limite para 20 a pedido do cliente. O que você faz?',
        op: [
          'Mantenho o meu, porque é mais antigo',
          'Fico com 20 e apago os marcadores',
          'Deixo os dois valores no arquivo',
        ],
        c: 1,
        dicas: ['Quem pediu a mudança?'],
      },
    ],
  },
  'bpmn-3': {
    sum: 'Transforme um relato simples em um fluxo com começo, meio e fim.',
    body: '## O relato\nO cliente liga e faz o pedido. O atendente confere o estoque. Se tem o produto, separa e entrega. Se não tem, avisa o cliente.\n## Como fazer\n1. Marque onde o processo começa e onde termina.\n2. Sublinhe os verbos. Eles viram atividades.\n3. Procure o “se”. Ele vira uma decisão.',
    ex: [
      {
        t: 'Desenhe o fluxo',
        k: 'TASK',
        p: 15,
        q: 'Desenhe o processo do relato com uma raia para cada pessoa envolvida.',
        o: 'Pode ser no papel. Fotografe e guarde para comparar com a próxima aula.',
        dicas: [
          'São duas raias: cliente e atendente.',
          'A decisão tem duas saídas, e cada uma precisa terminar.',
        ],
      },
    ],
  },
};
const TIPO = {
  CODE: ['Código', 'terminal'],
  TASK: ['Tarefa', 'list-checks'],
  MULTIPLE_CHOICE: ['Múltipla escolha', 'circle-help'],
};
const nivelEx = (p) =>
  p <= 15 ? ['Iniciante', 'ok'] : p <= 20 ? ['Intermediário', 'wa'] : ['Avançado', 'er'];
const PENDENTE = ['javascript-8', 'react-7', 'react-8', 'pcb-8'],
  FALHA = ['figma-4'];

// Cada aula: [módulo, título, tipo, detalhes]
function lessons(c) {
  const L = [],
    src =
      c.ls ||
      c.m.map((m, i) =>
        (TITULOS[c.id]?.[i] || ['Visão geral', 'Exemplo de projeto', 'Prática guiada']).map(
          (t, j) => [t, j === 2 || (j === 1 && i % 2) ? 'Texto' : 'Vídeo'],
        ),
      );
  src.forEach((ls, i) =>
    ls.forEach(([t, k, x]) => {
      const n = L.length + 1,
        id = `${c.id}-${n}`,
        pr = t.startsWith('Prática'),
        h = (c.t.length * 37 + n * 101) % 360;
      L.push([
        i,
        t,
        k,
        {
          dur: 260 + h,
          vs: PENDENTE.includes(id) ? 'pend' : FALHA.includes(id) ? 'erro' : 'ok',
          sum: '',
          ...(pr && !AULAS[id]
            ? {
                ex: [
                  {
                    t: 'Coloque em prática',
                    k: 'TASK',
                    p: 15,
                    q: `Faça uma versão pequena de “${t.replace('Prática: ', '')}” com um caso que você conhece.`,
                    o: 'Reserve até 20 minutos. O objetivo é repetir o processo, e não acertar de primeira.',
                    dicas: [
                      'Comece pelo caso mais simples.',
                      'Compare com o exemplo da aula anterior.',
                    ],
                  },
                ],
              }
            : {}),
          ...AULAS[id],
          ...x,
        },
      ]);
    }),
  );
  L.push([src.length, 'Quiz final', 'Quiz', { dur: 300 }]);
  if (c.des) L.push([src.length, 'Desafio prático', 'Desafio', { dur: 0 }]);
  return L;
}
// Progresso por aula. A chave com "x-" guarda o progresso da pessoa externa do exemplo.
const kid = (k) => k.replace(/^x-/, ''),
  feitas = (k) => (S.done[k] ||= new Set());
const nFeitas = (k) => {
  const n = lessons(by(COURSES, kid(k))).length;
  return [...feitas(k)].filter((i) => i < n).length;
};
const prog = (c, k = c.id) => Math.min(100, Math.round((nFeitas(k) / lessons(c).length) * 100));
const retoma = (k) => {
  const L = lessons(by(COURSES, kid(k))),
    i = L.findIndex((_, j) => !feitas(k).has(j));
  return i < 0 ? 0 : i;
};
const aulaH = (k, i = retoma(k)) => `#aula-${k}-${i + 1}`;
const mmss = (s) =>
  s ? `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : '';
const leit = (x) => Math.max(1, Math.ceil((x.body || '').length / 1000)) * 2,
  durL = (l) => (l[2] === 'Texto' ? leit(l[3]) + ' min' : mmss(l[3].dur));
const num3 = (i) => '#' + String(i + 1).padStart(3, '0');
const lesIc = (l) =>
  l[2] === 'Quiz'
    ? 'circle-help'
    : l[2] === 'Desafio'
      ? 'target'
      : l[3].ex?.length
        ? 'terminal'
        : l[2] === 'Texto'
          ? 'file-text'
          : l[3].vs === 'pend'
            ? 'clock'
            : 'circle-play';
const modN = (c, i) => c.m[i] || 'Conclusão';

// Página do curso
V.curso = (id, ext) => {
  const c = by(COURSES, id);
  if (!c) return V.nada();
  const k = (ext ? 'x-' : '') + id,
    L = lessons(c),
    p = prog(c, k),
    nx = retoma(k),
    D = feitas(k),
    exs = L.reduce((a, l) => a + (l[3].ex?.length || 0), 0);
  const go1 = `<a class="bt w" href="${aulaH(k)}">${ic('play')}${p === 100 ? 'Rever curso' : p ? 'Continuar curso' : 'Começar curso'}</a>`;
  return (
    band(
      ext ? `Olá, ${esc(per(ME).n.split(' ')[0])}!` : esc(c.t),
      ext ? `Continue ${esc(c.t)} de onde parou.` : esc(c.d),
      {
        c: `u u-${c.c}`,
        crumb: ext ? null : [['Aprender', '#aprender'], ['Cursos', '#aprender'], [esc(c.t)]],
        acts:
          go1 +
          (ext || !adm()
            ? ''
            : bt('Editar curso', '#montar-' + id, 'g', 'pencil') +
              (c.vis.startsWith('Ext') ? bt('Ver campanhas', '#campanhas', 'g') : '')),
        art: `<div class="art">${cArt(c)}</div>`,
      },
    ) +
    `<div class="wrap u-${c.c}" style="--brand-ic:var(--ct)"><div class="side"><div class="stack"><section class="card"><header><h2>Conteúdo do curso</h2><span class="end sm t2">${pl(L.length, 'aula', 'aulas')}, ${pl(exs, 'exercício', 'exercícios')}</span></header>${[
      ...c.m,
      'Conclusão',
    ]
      .map((m, i) => {
        const ls = L.map((l, j) => [l, j]).filter(([l]) => l[0] === i);
        return ls.length
          ? `<details class="mdl" ${L[nx][0] === i ? 'open' : ''}><summary><span class="gr"><span class="sm t2">${i < c.m.length ? 'Módulo ' + String(i + 1).padStart(2, '0') : 'Para terminar'}</span><b>${esc(m)}</b></span><span class="sm t2">${ls.filter(([, j]) => D.has(j)).length}/${ls.length}</span>${ic('chevron-down')}</summary>${ls.map(([l, j]) => `<a class="les ${D.has(j) ? 'dn' : ''}" href="${aulaH(k, j)}">${ic(D.has(j) ? 'circle-check-big' : lesIc(l))}<span class="gr"><span class="t2 num">${num3(j)}</span> ${esc(l[1])}</span>${l[3].vs === 'pend' && l[2] === 'Vídeo' ? bg('Em gravação', 'wa') : ''}<span class="sm t2 num">${durL(l)}</span></a>`).join('')}</details>`
          : '';
      })
      .join('')}</section>${
      ext || !c.docs?.length
        ? ''
        : `<section class="card"><header><h2>Docs relacionadas</h2></header>${c.docs
            .map((d) => by(DOCS, d))
            .filter(podeVer)
            .map(docRow)
            .join('')}</section>`
    }</div>
  <aside class="stack"><section class="card st12"><h2 class="b">Seu progresso</h2><span style="font:800 52px/1 var(--disp)">${p}%</span><div style="--pc:var(--c)">${bar(p)}</div><p class="sm t2">${nFeitas(k)} de ${L.length} aulas concluídas</p>${p === 100 ? bt('Ver certificado', 'cert:' + k, '', 'award') : `<p class="sm">A seguir: <a class="b" href="${aulaH(k)}">${esc(L[nx][1])}</a></p>`}</section><section class="card st12"><h2 class="b">Sobre o curso</h2>${ext ? `<p>${esc(c.d)}</p>` : ''}<dl class="dl"><dt>Nível</dt><dd>${c.lv}</dd><dt>Carga horária</dt><dd>${c.h} h</dd><dt>Certificado</dt><dd>${c.des ? 'Aulas, quiz e desafio aprovado' : 'Aulas e quiz'}</dd>${ext ? `<dt>Seu acesso vale até</dt><dd>${S.ext.find((e) => e.n === ME)?.ex || '21/02/2027'}</dd>` : `<dt>Quem pode ver</dt><dd>${c.vis}</dd>`}</dl><div class="row">${av(c.ins, 'u')}<div><b>${per(c.ins).n}</b><p class="sm t2">Responsável pelo curso, ${c.c}</p></div></div></section></aside></div></div>`
  );
};

// Texto da aula: títulos, listas, avisos e blocos de código
const inl = (t) => glos(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const codeB = (code, lang) =>
  `<div class="cb"><div class="cbh"><span>${{ js: 'JavaScript', html: 'HTML', bash: 'Terminal', text: 'Arquivo' }[lang] || 'Código'}</span><button type="button" class="lk" data-a="copy" data-c="${esc(code)}">${ic('copy', 's')}Copiar</button></div><pre tabindex="0"><code>${code
    .split('\n')
    .map((l) => `<span class="ln">${esc(l) || ' '}</span>`)
    .join('')}</code></pre></div>`;
const md = (b) =>
  b
    .split(/```(\w*)\n([\s\S]*?)\n```/)
    .map((s, i, a) =>
      i % 3 === 1
        ? ''
        : i % 3 === 2
          ? codeB(s, a[i - 1])
          : s
              .trim()
              .split('\n')
              .filter(Boolean)
              .reduce((o, l) => {
                const m = l.match(/^(## |- |\d+\. |> (\w+): )(.*)/),
                  g = m?.[1][0] === '-' ? 'ul' : /^\d/.test(m?.[1] || '') ? 'ol' : '';
                if (g) {
                  const u = o[o.length - 1];
                  if (u?.g === g) u.l.push(m[3]);
                  else o.push({ g, l: [m[3]] });
                } else
                  o.push(
                    !m
                      ? `<p>${inl(l)}</p>`
                      : m[1] === '## '
                        ? `<h2>${esc(m[3])}</h2>`
                        : alertBox(
                            `<b>${m[2] === 'dica' ? 'Dica' : 'Atenção'}.</b> ${inl(m[3])}`,
                            m[2] === 'dica' ? '' : 'wa',
                            m[2] === 'dica' ? 'lightbulb' : 'triangle-alert',
                          ),
                  );
                return o;
              }, [])
              .map((x) =>
                x.g ? `<${x.g}>${x.l.map((l) => `<li>${inl(l)}</li>`).join('')}</${x.g}>` : x,
              )
              .join(''),
    )
    .join('');

// Vídeo: disponível, em gravação ou com falha ao carregar
const palco = (c, k, i, l) => {
  const key = k + '-' + i,
    x = l[3],
    tot = mmss(x.dur),
    s = S.vp[key] || 0,
    T = Math.round((x.dur * s) / 100);
  if (x.vs === 'pend')
    return `<div class="vid ph1"><div><span class="bg wa"><i class="pulse"></i>Vídeo em gravação</span><h2>${esc(l[1])}</h2><p>${esc(modN(c, l[0]))}, cerca de ${Math.round(x.dur / 60)} minutos</p><p>O texto da aula já está pronto. Você pode estudar por ele e voltar quando o vídeo sair.</p>${bt('Ir para o texto', 'ao-texto', '', 'arrow-down')}</div></div>`;
  if (x.vs === 'erro' && !S.page['rt-' + key])
    return `<div class="vid ph1"><div>${ic('circle-alert', 'l')}<h2>O vídeo não carregou</h2><p>Confira a sua conexão e tente de novo. O texto da aula continua disponível.</p><div class="row wr" style="justify-content:center">${bt('Tentar novamente', 'v-rt:' + key, '', 'refresh-cw')}${bt('Assistir no YouTube', 'demo:Na plataforma final, este botão abre o vídeo no YouTube', 'w', 'external-link')}</div></div></div>`;
  return `<div class="vid">${cArt(c)}${S.page.cap ? '<p class="cap">Nesta aula, você vai ver um exemplo de um projeto da Fluxo.</p>' : ''}<button type="button" class="pl" id="pl" data-a="play" data-k="${key}" data-s="${s}" aria-label="Reproduzir aula">${ic('play')}</button><div class="bt2"><span id="vt" class="num">${mmss(T) || '00:00'} / ${tot}</span><div class="gr" style="--pc:#fc4e03;--track:#f9fbff40"><div class="bar"><i id="vb" style="width:${s}%"></i></div></div><button type="button" data-a="cap" aria-pressed="${!!S.page.cap}" aria-label="Legendas em português">${ic('captions')}</button></div>${S.page.ldd === key ? '' : `<div class="vld" aria-hidden="true">${ic('loader-circle', 'l')}<b>${esc(l[1])}</b><span class="bg">Legendas em português</span></div>`}</div><p class="row sm t2">${ic('captions')}Legendas em português disponíveis no botão do player.</p>`;
};

const exCard = (e, k, i, j) => {
  const id = `${k}-${i}-${j}`,
    ok = S.exd.has(id),
    [tn, ti] = TIPO[e.k],
    [nn, nc] = nivelEx(e.p),
    r = S.page['r-' + id];
  return `<article class="card st16 exc ${ok ? 'ok1' : ''}"><div class="row wr">${bg(tn, '', ti)}${bg(nn, nc)}${ok ? `<span class="end">${bg('Concluído', 'ok', 'check')}</span>` : ''}</div><h3>${esc(e.t)}</h3><p>${esc(e.q)}</p>${e.o ? `<p class="t2">${esc(e.o)}</p>` : ''}${e.code ? codeB(e.code, e.code[0] === '<' ? 'html' : 'js') : ''}${e.op ? `<fieldset class="st8" style="border:0;padding:0;margin:0"><legend class="vh">Escolha uma resposta</legend>${e.op.map((o, n) => `<label class="opt"><input type="radio" name="ex-${id}" value="${n}" data-ex="${id}" ${+r === n && r != null ? 'checked' : ''}>${esc(o)}</label>`).join('')}</fieldset>${r != null ? (+r === e.c ? alertBox('Resposta certa.', 'ok', 'circle-check-big') : alertBox('Ainda não. Leia a dica e tente de novo.', 'wa', 'info')) : ''}` : ''}${[
    [
      'dica',
      'Dicas',
      e.dicas && `<ul>${e.dicas.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>`,
      'lightbulb',
    ],
    ['sol', 'Solução', e.sol && codeB(e.sol, e.sol[0] === '<' ? 'html' : 'js'), 'eye'],
  ]
    .map(([a, l, h, n]) =>
      h
        ? `<details class="exd" data-op="${a}-${id}" ${S.op.has(`${a}-${id}`) ? 'open' : ''}><summary>${ic(n)}<b class="gr">${l}</b>${ic('chevron-down')}</summary>${h}</details>`
        : '',
    )
    .join(
      '',
    )}<div>${bt(ok ? 'Desmarcar exercício' : 'Concluir exercício', 'ex-ok:' + id, ok ? 'o' : '', ok ? 'rotate-ccw' : 'check')}</div></article>`;
};

const QZ = [
  [
    'O que fazer antes de propor uma solução?',
    ['Entender o problema com um exemplo real', 'Escolher a ferramenta', 'Copiar o último projeto'],
    0,
  ],
  [
    'Quando pedir revisão de outra pessoa?',
    ['Só se der erro', 'Antes de entregar ao cliente', 'Depois da entrega'],
    1,
  ],
  [
    'Qual é o melhor registro de uma decisão?',
    ['Uma mensagem solta', 'A memória da equipe', 'Uma documentação que outras pessoas encontram'],
    2,
  ],
];
const quiz = (k, ok) =>
  `<form class="card st16" data-f="quiz:${k}" novalidate><div class="row wr"><h2 style="font-size:24px;line-height:32px">Quiz final</h2><span class="end sm t2">Nota mínima: 2 de 3, com 3 tentativas</span></div>${ok ? alertBox('Você passou no quiz.', 'ok', 'circle-check-big') : ''}${QZ.map(([q, o], i) => `<fieldset style="border:0;padding:0;margin:0" class="st8"><legend class="b" style="padding:0 0 8px">${i + 1}. ${q}</legend>${o.map((x, j) => `<label class="opt"><input type="radio" name="q${i}" value="${j}">${x}</label>`).join('')}</fieldset>`).join('')}<p class="msg er b" id="qm" role="alert" hidden></p><div><button class="bt">${ok ? 'Refazer quiz' : 'Enviar respostas'}</button></div></form>`;

// Tela da aula: cabeçalho fixo, conteúdo com rolagem própria e grade curricular
V.aula = (arg) => {
  const m = arg.match(/^(.+?)(?:-(\d+))?$/),
    k = m[1],
    ext = k.startsWith('x-'),
    id = kid(k),
    c = by(COURSES, id);
  if (!c) return V.nada();
  const L = lessons(c),
    i = m[2] ? Math.min(Math.max(m[2] - 1, 0), L.length - 1) : retoma(k),
    l = L[i],
    [mi, t, tp, x] = l,
    D = feitas(k),
    ok = D.has(i),
    p = prog(c, k),
    key = k + '-' + i,
    man = tp === 'Vídeo' || tp === 'Texto';
  const XP = (S.page['xp-' + k] ||= new Set());
  if (S.page.au !== key) {
    S.page.au = key;
    S.page.drw = 0;
    S.page.ct = 'mat';
    XP.add(mi);
  }
  const sb = st('sb', true),
    tea = st('tea', false),
    tb = st('ct', 'mat');
  const nav = (j, lb, ico, big) => {
    const on = j >= 0 && j < L.length,
      inner = big ? (ico === 'chevron-left' ? ic(ico) + lb : lb + ic(ico)) : ic(ico),
      cl = big ? `bt ${lb === 'Próxima aula' && ok ? '' : 'o'}` : 'ib';
    return on
      ? `<a class="${cl}" href="${aulaH(k, j)}" ${big ? '' : `aria-label="${lb}" data-tip="${lb}"`}>${inner}</a>`
      : `<button type="button" class="${cl}" disabled ${big ? '' : `aria-label="${lb}"`}>${inner}</button>`;
  };
  const okB = (big) =>
    man
      ? `<button type="button" class="bt ${ok ? 'o' : big ? '' : 'w'} ${big ? '' : 'hok'}" data-a="les-ok:${k}:${i}" aria-pressed="${ok}" ${big ? '' : 'id="hok"'}>${ic(ok ? 'circle-check-big' : 'check')}<span>${ok ? 'Concluída' : big ? 'Marcar como concluída' : 'Concluir'}</span></button>`
      : '';
  const min =
    tp === 'Texto' ? leit(x) + ' min de leitura' : Math.round(x.dur / 60) + ' min de vídeo';
  const gen =
    tp === 'Vídeo'
      ? `## O que você vai ver\n- O problema que esta técnica resolve\n- Um exemplo de projeto, do começo ao fim\n- Os erros mais comuns e como evitar\n> dica: Pause no exemplo e tente prever o próximo passo antes de continuar.`
      : `## Antes de começar\nSepare um caso simples que você conhece. Ele ajuda a entender cada passo.\n## Passo a passo\n1. Leia o enunciado e separe o que você já sabe.\n2. Faça uma primeira versão em até 20 minutos.\n3. Compare com o exemplo e anote a diferença.`;
  const txt = `<section class="card" id="lesson-content"><div class="row wr sm t2">${ic(tp === 'Texto' ? 'book-open' : 'circle-play')}<span>${min}</span>${!ext && c.docs?.length ? `<a class="lk end" href="#doc-${c.docs[0]}">${ic('file-text', 's')}Ver doc da aula</a>` : ''}</div><h2 class="lt">${esc(t)}</h2><p class="sum">${esc(x.sum || `Nesta aula de ${modN(c, mi)}, você vê a ideia principal e um exemplo para adaptar ao seu projeto.`)}</p><div class="read">${md(x.body || gen)}</div></section>`;
  const main =
    tp === 'Quiz'
      ? quiz(k, ok)
      : tp === 'Desafio'
        ? `<section class="card st16"><h2 class="lt">Desafio prático</h2><p>Aplique o que aprendeu em um caso pequeno e envie o resultado. Uma pessoa instrutora ou a liderança da ${c.c} avalia antes de liberar o certificado.</p>${ok ? alertBox('Desafio aprovado. O seu certificado está liberado.', 'ok', 'circle-check-big') : S.appr.some((a) => a.key === k && a.by === ME) ? alertBox('Entrega enviada. Você recebe uma notificação quando a avaliação sair.', '', 'clock') : `${field('dsl', 'Link da entrega', '<input id="dsl" type="text" placeholder="https://...">')}${field('dst', 'Conte como você fez (opcional)', '<textarea id="dst"></textarea>')}<div>${bt('Enviar desafio', 'desafio:' + k, '', 'send')}</div>`}</section>`
        : (tp === 'Vídeo' ? `<div class="st8">${palco(c, k, i, l)}</div>` : '') + txt;
  const exs = x.ex?.length
    ? `<section class="stack" style="gap:16px"><div class="sec"><h2>Exercícios</h2><span class="end sm t2">${x.ex.filter((_, j) => S.exd.has(`${k}-${i}-${j}`)).length} de ${x.ex.length} concluídos</span></div>${x.ex.map((e, j) => exCard(e, k, i, j)).join('')}</section>`
    : '';
  const ab = [
    ['mat', 'Materiais'],
    ...(ext
      ? []
      : [
          ['docs', 'Docs relacionadas'],
          ['duv', 'Dúvidas'],
        ]),
  ];
  const extra = {
    mat: () =>
      [
        ['Material de apoio.pdf', '1,2 MB'],
        ['Arquivos do exercício.zip', '640 KB'],
      ]
        .map(
          ([n, s]) =>
            `<div class="li">${ic('file-text')}<span class="gr tt">${n}</span><span class="sm t2">${s}</span>${ib('download', 'Baixar ' + n, 'demo:O download funciona na plataforma final')}</div>`,
        )
        .join(''),
    docs: () =>
      c.docs?.length
        ? c.docs
            .map((d) => by(DOCS, d))
            .filter(podeVer)
            .map(docRow)
            .join('')
        : '<p class="t2">Este curso ainda não tem docs relacionadas.</p>',
    duv: () =>
      `<div class="st16">${(S.page['dv-' + id] ||= [
        ['larissa', 'O exercício vale para o quiz?'],
        [c.ins, 'Não. O quiz usa só o conteúdo das aulas, mas o exercício ajuda bastante.'],
      ])
        .map(
          ([w, y]) =>
            `<div class="row" style="align-items:start">${av(w)}<div><b>${per(w).n}</b><p>${esc(y)}</p></div></div>`,
        )
        .join(
          '',
        )}<form class="row" data-f="duvida:${id}"><label class="vh" for="dvt">Sua dúvida</label><input id="dvt" type="text" placeholder="Escreva sua dúvida"><button class="bt o">Enviar</button></form></div>`,
  }[tb]();
  return `<div class="player u-${c.c} ${sb ? '' : 'nosb'} ${tea ? 'tea' : ''} ${S.page.drw ? 'drw' : ''}" style="--brand-ic:var(--ct)">
  <header class="phd"><a class="ib" href="${ext ? '#portal-externo-' + id : '#aprender'}" aria-label="${ext ? 'Voltar ao curso' : 'Voltar ao catálogo'}" data-tip="${ext ? 'Voltar ao curso' : 'Voltar ao catálogo'}">${ic('arrow-left')}</a><div class="gr"><p class="cut"><a href="${ext ? '#portal-externo-' + id : '#curso-' + id}">${esc(c.t)}</a><span class="pmn">, ${mi < c.m.length ? `Módulo ${mi + 1}: ` : ''}${esc(modN(c, mi))}</span></p><h1 class="cut" tabindex="-1"><span class="num">${num3(i)}</span> ${esc(t)}</h1></div>
  <div class="phb"><span class="hd1">${nav(i - 1, 'Aula anterior', 'chevron-left')}${nav(i + 1, 'Próxima aula', 'chevron-right')}</span>${okB()}<span class="hd2">${ib(tea ? 'minimize-2' : 'maximize-2', tea ? 'Sair do modo teatro' : 'Modo teatro', 'tea', `aria-pressed="${tea}"`)}${ib(sb ? 'panel-right-close' : 'panel-right-open', sb ? 'Esconder aulas' : 'Mostrar aulas', 'sbt', `aria-expanded="${sb}"`)}</span>${ext ? '' : more('Mais opções do curso', [...(adm() ? [['Editar curso', '#montar-' + id, 'pencil']] : []), ['Ver página do curso', '#curso-' + id, 'graduation-cap']])}<button type="button" class="ib hd3" data-a="drw" aria-label="Ver aulas do curso">${ic('menu')}</button></div></header>
  <div class="pbd"><div class="pm" id="pm"><div class="pc">${main}${exs}${man ? `<section class="card"><div class="chips" style="margin-bottom:20px">${ab.map(([v, y]) => `<button type="button" class="chip" aria-pressed="${tb === v}" data-a="tab:ct:${v}">${y}</button>`).join('')}</div>${extra}</section>` : ''}<nav class="pnv" aria-label="Entre aulas">${nav(i - 1, 'Aula anterior', 'chevron-left', 1)}${okB(1)}${nav(i + 1, 'Próxima aula', 'chevron-right', 1)}</nav><p class="xs t2">Protótipo com conteúdo fictício.</p></div></div>
  <button type="button" class="pvl" data-a="drw" aria-label="Fechar lista de aulas" tabindex="-1"></button>
  <aside class="ps" aria-label="Aulas do curso"><div class="psh"><div class="row"><b class="gr">Conteúdo do curso</b><button type="button" class="ib hd3" data-a="drw" aria-label="Fechar">${ic('x')}</button><span class="row" style="gap:0">${ib('chevrons-up-down', 'Expandir módulos', 'xp:' + k + ':1')}${ib('chevrons-down-up', 'Recolher módulos', 'xp:' + k + ':0')}</span></div><div style="--pc:var(--c)">${bar(p, 'Progresso do curso')}</div><p class="sm t2">${nFeitas(k)} de ${L.length} aulas concluídas (${p}%)</p>${p === 100 ? bt('Ver certificado', 'cert:' + k, 'p', 'award') : ''}</div>
  <div class="cl" id="cl">${[...c.m, 'Conclusão']
    .map((mo, a) => {
      const ls = L.map((y, j) => [y, j]).filter(([y]) => y[0] === a),
        on = XP.has(a);
      return ls.length
        ? `<section><button type="button" class="mdh" data-a="mdl:${k}:${a}" aria-expanded="${on}"><span class="gr"><span class="xs t2">${a < c.m.length ? 'Módulo ' + String(a + 1).padStart(2, '0') : 'Para terminar'} (${ls.filter(([, j]) => D.has(j)).length}/${ls.length})</span><b class="cut">${esc(mo)}</b></span>${ic(on ? 'chevron-up' : 'chevron-down')}</button>${
            on
              ? ls
                  .map(([y, j]) => {
                    const d = D.has(j),
                      mn = y[2] === 'Vídeo' || y[2] === 'Texto';
                    return `<div class="lr ${j === i ? 'on' : ''}">${mn ? `<button type="button" class="ckb" role="checkbox" aria-checked="${d}" aria-label="Concluir ${esc(y[1])}" data-a="les-ok:${k}:${j}"><i>${d ? ic('check') : ''}</i></button>` : `<span class="ckb" data-tip="${y[2] === 'Quiz' ? 'Conclui quando você passa no quiz' : 'Conclui quando o desafio é aprovado'}"><i>${ic(d ? 'check' : 'lock')}</i></span>`}<a href="${aulaH(k, j)}" ${j === i ? 'aria-current="true"' : ''}>${ic(lesIc(y))}<span class="gr"><span class="t2 num xs">${num3(j)}</span><span style="display:block">${esc(y[1])}</span></span><span class="xs t2 num">${durL(y)}</span></a></div>`;
                  })
                  .join('')
              : ''
          }</section>`
        : '';
    })
    .join('')}</div></aside></div></div>`;
};
