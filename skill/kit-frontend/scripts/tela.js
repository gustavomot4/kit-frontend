// Audita a tela renderizada. Roda dentro da página, pelo verificar.mjs ou colado no console do navegador.
// Devolve { achados: [{ id, nivel, msg, exemplos }], medidas }. nivel: falha | aviso.
// a11y-* vem da WCAG 2.2 e da ABNT NBR 17225; g-* vem do perfil de gosto; ia-* vem de references/marca/anti-generico.md; q-* vem de falhas vistas em teste real (docs/testes/2026-10-31-outro-agente).
((opcoes = typeof __kitOpcoes === 'undefined' ? {} : __kitOpcoes) => {
  const papel = opcoes.papel || 'desktop';
  // linhas de "Do's and Don'ts" que explicam uma escolha; "inter" não pode casar com "interface"
  const motivos = (opcoes.fontesComMotivo || []).map(l => l.toLowerCase());
  const temMotivo = f => { const r = new RegExp('(^|[^\\p{L}\\p{N}])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}\\p{N}])', 'u'); return motivos.some(l => r.test(l)); };
  const publicos = opcoes.publicos || [];   // do PRODUTO.md; ver references/qualidade/publicos.md
  const achados = [];
  const achar = (id, nivel, msg, exemplos = []) => achados.push({ id, nivel, msg, exemplos: [...new Set(exemplos)].slice(0, 5) });
  const cs = (e, p) => getComputedStyle(e, p);
  const num = v => parseFloat(v) || 0;
  const curto = (t, n = 34) => (t || '').replace(/\s+/g, ' ').trim().slice(0, n);

  // Percorre a árvore composta uma vez, na ordem de leitura. O slot recebe os nós
  // distribuídos OU o conteúdo de reserva. Os filhos do host não passam duas vezes.
  const pai = e => e.assignedSlot || e.parentElement || e.getRootNode().host || null;
  const proximo = (e, seletor) => {
    for (let n = e; n; n = pai(n)) if (n.matches(seletor)) return n;
    return null;
  };
  const nos = e => {
    if (e instanceof HTMLSlotElement) {
      const atribuidos = e.assignedNodes();
      if (atribuidos.length) return atribuidos;
    }
    return (e.shadowRoot || e).childNodes;
  };
  const filhos = e => [...nos(e)].flatMap(n => n.nodeType !== 1 ? [] : n instanceof HTMLSlotElement ? filhos(n) : [n]);
  const vizinhos = e => {
    let grupo = pai(e);
    while (grupo instanceof HTMLSlotElement) grupo = pai(grupo);
    const irmaos = grupo ? filhos(grupo) : [], i = irmaos.indexOf(e);
    return { grupo, anterior: irmaos[i - 1], seguinte: irmaos[i + 1] };
  };
  const elementos = [], inicio = new Map(), fim = new Map(), raizes = [document];
  const textosDe = new Map(), compostos = new Set();
  const visitar = e => {
    inicio.set(e, elementos.length);
    elementos.push(e);
    if (e.shadowRoot) raizes.push(e.shadowRoot);
    if (e.shadowRoot || e instanceof HTMLSlotElement) compostos.add(e);
    for (const n of nos(e)) {
      if (n.nodeType === 1) {
        visitar(n);
        if (compostos.has(n)) compostos.add(e);
      } else if (n.nodeType === 3 && n.data.trim() && !e.matches('script,style,noscript,title')) {
        // O slot padrão não tem caixa. O texto projetado ocupa a do contêiner.
        let p = e;
        while (p instanceof HTMLSlotElement && cs(p).display === 'contents') p = pai(p);
        if (p !== e && (cs(e).visibility !== 'visible' || proximo(e, '[inert],[hidden]'))) continue;
        if (!textosDe.has(p)) textosDe.set(p, []);
        textosDe.get(p).push(n);
      }
    }
    fim.set(e, elementos.length);
  };
  visitar(document.body);
  const contem = (a, e) => inicio.get(a) <= inicio.get(e) && inicio.get(e) < fim.get(a);
  const selecionar = seletor => elementos.filter(e => e.matches(seletor));
  const busca = (e, seletor) => {
    for (let i = inicio.get(e) + 1; i < fim.get(e); i++) if (elementos[i].matches(seletor)) return elementos[i];
    return null;
  };
  const textoDe = (e, visivel = false) => {
    if (e.matches('script,style,noscript') || (visivel && cs(e).display === 'none')) return '';
    // Nas subárvores sem host nem slot, preserve o cálculo de texto do navegador.
    if (!compostos.has(e)) return (visivel ? e.innerText : e.textContent) || '';
    let t = '';
    for (const n of nos(e)) {
      if (n.nodeType === 3 && (!visivel || cs(e).visibility === 'visible')) t += n.data;
      if (n.nodeType === 1) {
        const separa = visivel && /^(block|flex|grid|list-item|table)/.test(cs(n).display);
        const trecho = textoDe(n, visivel);
        t += separa ? '\n' + trecho + '\n' : trecho;
      }
    }
    return t;
  };
  const textoVisivel = e => textoDe(e, true);
  const vis = e => {
    const r = e.getBoundingClientRect(), s = cs(e);
    return r.width > 1 && r.height > 1 && s.visibility === 'visible' && +s.opacity > 0 &&
      !proximo(e, '[inert],[hidden]') && (!e.checkVisibility || e.checkVisibility({ checkOpacity: true }));
  };
  // As passadas de imagens, foco e estilos só precisam da árvore. Medir cada
  // caixa nessas passadas torna tabelas grandes caras sem mudar o resultado.
  const elementosVisiveis = () => elementos.filter(e => e !== document.body && (!proximo(e, 'svg') || e.tagName === 'svg') && vis(e));
  if (opcoes.apenasArvore === true) return {
    elementos, raizes, pai, proximo, selecionar, textosDe, textoDe, vis, medirEspacoUtil,
  };
  const todos = elementosVisiveis();
  const imagens = selecionar('img');
  const textoPagina = papel === 'desktop' ? textoVisivel(document.body) : '';
  const estilos = new Set(raizes.flatMap(r => [...r.styleSheets, ...(r.adoptedStyleSheets || [])]));

  // cor: o canvas converte qualquer formato do navegador para sRGB
  const tela2d = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const cor = c => { tela2d.clearRect(0, 0, 1, 1); tela2d.fillStyle = '#000'; tela2d.fillStyle = c; tela2d.fillRect(0, 0, 1, 1); const d = tela2d.getImageData(0, 0, 1, 1).data; return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 }; };
  const sobre = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
  const lum = c => .2126 * lin(c.r) + .7152 * lin(c.g) + .0722 * lin(c.b);
  const razao = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  const satura = c => { const m = Math.max(c.r, c.g, c.b), n = Math.min(c.r, c.g, c.b); return m ? (m - n) / m : 0; };
  const matiz = c => { const m = Math.max(c.r, c.g, c.b), n = Math.min(c.r, c.g, c.b), d = m - n; if (!d) return 0; const h = m === c.r ? (c.g - c.b) / d % 6 : m === c.g ? (c.b - c.r) / d + 2 : (c.r - c.g) / d + 4; return (h * 60 + 360) % 360; };

  const sobrepoe = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const midias = new Map();
  for (const m of selecionar('img,svg,video,picture,canvas')) {
    const r = m.getBoundingClientRect();
    if (r.width <= 80 || proximo(m, 'button,a') || !vis(m)) continue;
    for (let p = pai(m); p; p = pai(p)) {
      if (!midias.has(p)) midias.set(p, []);
      midias.get(p).push({ m, r });
    }
  }
  // fundo efetivo; null quando há imagem ou gradiente atrás do texto (não dá para medir assim)
  const fundo = e => {
    const r = e.getBoundingClientRect(), pilha = [];
    for (let n = e, nivel = 0; n; n = pai(n), nivel++) {
      const s = cs(n);
      if (s.display === 'contents') continue;
      if (s.backgroundImage !== 'none') return null;
      if (nivel < 7 && midias.get(n)?.some(i => !contem(i.m, e) && sobrepoe(i.r, r))) return null;
      const c = cor(s.backgroundColor);
      if (c.a > 0) { pilha.push(c); if (c.a === 1) break; }
    }
    let b = { r: 255, g: 255, b: 255, a: 1 };
    for (const c of pilha.reverse()) b = sobre(c, b);
    return b;
  };

  // textos visíveis
  const comTexto = new Map();
  for (const [p, lista] of textosDe) {
    if (proximo(p, 'svg') || !vis(p)) continue;
    comTexto.set(p, lista.map(n => n.data.trim()).join(' '));
  }
  const textos = [...comTexto.keys()];
  const oculto = e => { const r = e.getBoundingClientRect(); return r.right <= 0 || r.bottom <= -2000 || r.left >= innerWidth + 2000 || proximo(e, '[aria-hidden="true"]'); };

  // medidas gerais
  const contagem = (lista, f) => { const m = {}; lista.forEach(i => { const k = f(i); m[k] = (m[k] || 0) + (comTexto.get(i) || '').length; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const familias = contagem(textos, e => cs(e).fontFamily.split(',')[0].replace(/["']/g, '').trim());
  const tamanhos = [...new Set(textos.map(e => num(cs(e).fontSize)))].sort((a, b) => a - b);
  const primeiraDobra = e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0; };
  // header com o h1 é herói, não cabeçalho: o texto dele conta
  const foraDaConta = e => proximo(e, 'nav,footer,[aria-hidden="true"]') || (proximo(e, 'header') && !busca(proximo(e, 'header'), 'h1'));
  const palavrasDobra = textos.filter(e => primeiraDobra(e) && !foraDaConta(e)).reduce((n, e) => n + (comTexto.get(e) || '').trim().split(/\s+/).length, 0);

  // --- acessibilidade -------------------------------------------------------------------------------
  // O botão do VLibras é do governo, com tamanho e nome que o projeto não controla; o kit manda usá-lo (references/padroes/midia-e-libras.md)
  // Até a 6.x o botão vinha em [vw]; a 7.12.3 (vista em 19/12/2026) cria #vlibras-access com #vlibras-button de 40×40
  const deTerceiro = e => !!proximo(e, '[vw],[vw-access-button],[vw-plugin-wrapper],#vlibras-access,#vlibras-button');
  const interativos = todos.filter(e => e.matches('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=radio],[role=checkbox],[role=switch],[role=menuitem],[tabindex]:not([tabindex="-1"])'));
  const nomeDe = e => {
    const ref = e.getAttribute('aria-labelledby');
    // IDREF e label[for] pertencem à raiz do controle, mesmo se ele vier de um slot.
    if (ref) {
      const rotulos = ref.trim().split(/\s+/).map(i => e.getRootNode().getElementById(i)).filter(Boolean);
      if (rotulos.length) return rotulos.map(l => textoDe(l)).join(' ').trim();
    }
    if (e.getAttribute('aria-label')) return e.getAttribute('aria-label');
    if (e.labels && e.labels.length) return [...e.labels].map(l => textoDe(l)).join(' ').trim();
    if (e.matches('input[type=submit],input[type=button]')) return e.value;
    if (e.matches('input,select,textarea')) return e.title || '';
    return textoDe(e).trim() || busca(e, 'img[alt]')?.alt || busca(e, 'svg[aria-label]')?.getAttribute('aria-label') || busca(e, 'svg title')?.textContent || e.title || '';
  };

  const documento = new URL(location.href);
  documento.hash = '';
  const ancorasAusentes = [], links = [];
  for (const a of interativos.filter(e => e.matches('a[href]'))) {
    let destino;
    try { destino = new URL(a.href); } catch { continue; }
    const local = documento.protocol === 'file:' && destino.protocol === 'file:' && !destino.hostname;
    const mesmaOrigem = ['http:', 'https:'].includes(destino.protocol) && destino.origin === documento.origin;
    if (!local && !mesmaOrigem) continue;
    const fragmento = destino.hash.slice(1).split(':~:')[0];
    destino.hash = '';
    const rotulo = curto(nomeDe(a), 64);
    if (destino.href !== documento.href) {
      links.push({ destino: destino.href, rotulo });
      continue;
    }
    if (!fragmento || /^!?\//.test(fragmento)) continue; // topo, fragmento de texto ou rota por hash
    let alvo = fragmento;
    try { alvo = decodeURIComponent(fragmento); } catch { /* o navegador ainda aceita o ID literal */ }
    if ([fragmento, alvo].some(id => /^top$/i.test(id) || document.getElementById(id) ||
      [...document.getElementsByName(id)].some(e => e.localName === 'a'))) continue;
    ancorasAusentes.push(rotulo ? `${rotulo} → #${fragmento}` : `#${fragmento}`);
  }
  if (ancorasAusentes.length) achar('q-ancora-sem-destino', 'falha', 'Link para uma âncora sem destino nesta tela.', ancorasAusentes);

  const rastros = [];
  for (const e of textos) {
    if (proximo(e, 'code,pre,kbd,samp,var,[data-conferido~="q-texto-de-implementacao"]')) continue;
    if (e.checkVisibility && !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    const trecho = comTexto.get(e).trim();
    const encontrado = /\[object Object\]|\{\{\s*[\w$][\w$.[\]'"]*\s*\}\}|\$\{\s*[\w$][\w$.[\]'"]*\s*\}|(?:R\$|US\$|€|\$|:)\s*NaN\b|\bNaN(?=\s*(?:%|\/))|^NaN$/.exec(trecho);
    if (encontrado) rastros.push(curto(trecho.slice(Math.max(0, encontrado.index - 24)), 96));
  }
  if (rastros.length) achar('q-texto-de-implementacao', 'falha', 'Valor de código ou expressão de template foi exibido na tela.', rastros);

  if (papel === 'desktop') {
    if (!document.documentElement.lang) achar('a11y-idioma', 'falha', '<html> sem lang.');
    if (!document.title.trim()) achar('a11y-titulo-aba', 'falha', 'Página sem <title>.');
    const mains = selecionar('main,[role=main]').length;
    if (mains !== 1) achar('a11y-main', 'falha', `Esperado 1 <main>; há ${mains}.`);
    const h1s = selecionar('h1').filter(vis).length;
    if (h1s !== 1) achar('a11y-h1', 'falha', `Esperado 1 <h1>; há ${h1s}.`);
    const hs = selecionar('h1,h2,h3,h4,h5,h6').map(h => ({ n: +h.tagName[1], t: curto(textoDe(h), 24) }));
    const saltos = hs.filter((h, i) => i && h.n - hs[i - 1].n > 1).map(h => `h${h.n}: ${h.t}`);
    if (saltos.length) achar('a11y-titulos', 'aviso', 'Hierarquia de títulos pula nível.', saltos);
    const navegacoes = selecionar('nav');
    const semNomeNav = navegacoes.filter(n => !n.getAttribute('aria-label') && !n.getAttribute('aria-labelledby')).length;
    if (navegacoes.length > 1 && semNomeNav) achar('a11y-nav', 'aviso', `${semNomeNav} <nav> sem nome, com mais de uma na página.`);
    const semNome = interativos.filter(e => !nomeDe(e).trim());
    if (semNome.length) achar('a11y-nome', 'falha', `${semNome.length} controle(s) sem nome acessível.`, semNome.map(e => e.outerHTML.slice(0, 60)));
    const semAlt = imagens.filter(i => !i.hasAttribute('alt'));
    if (semAlt.length) achar('a11y-alt', 'falha', `${semAlt.length} imagem(ns) sem alt.`, semAlt.map(i => i.src.slice(-40)));
    // canvas e WebGL são pixels: sem nome, o leitor de tela não sabe que há um desenho ali (references/recursos/graficos.md)
    const canvasSemNome = selecionar('canvas').filter(c => { const r = c.getBoundingClientRect(); return r.width >= 120 && r.height >= 80 && vis(c) && !proximo(c, '[aria-hidden="true"]') && !(c.getAttribute('aria-label') || c.getAttribute('aria-labelledby') || textoDe(c).trim()); });
    if (canvasSemNome.length) achar('a11y-canvas-nome', 'aviso', `${canvasSemNome.length} desenho(s) em canvas sem nome: dê role="img" e aria-label, ou aria-hidden se for só enfeite.`, canvasSemNome.map(c => `${Math.round(c.getBoundingClientRect().width)}×${Math.round(c.getBoundingClientRect().height)} ${c.id ? '#' + c.id : ''}`.trim()));
    const vp = document.querySelector('meta[name=viewport]')?.content || '';
    if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(\s|,|$)/i.test(vp)) achar('a11y-zoom', 'falha', 'A meta viewport bloqueia o zoom.', [vp]);

    // contraste de texto
    // O slot pode dar outra cor ou fonte ao texto mesmo sem gerar caixa própria.
    const trechos = new Map();
    for (const e of textos) {
      for (const n of textosDe.get(e)) {
        const estilo = pai(n);
        if (!trechos.has(estilo)) trechos.set(estilo, { caixa: e, texto: '' });
        trechos.get(estilo).texto += ' ' + n.data;
      }
    }
    let semMedida = 0; const reprova = [], semMedidaEx = [];
    for (const [e, { caixa, texto }] of trechos) {
      if (proximo(e, '[aria-hidden="true"]')) continue;
      const b = fundo(caixa); if (!b) { if (!proximo(e, '[data-conferido~="a11y-contraste-imagem"]')) { semMedida++; semMedidaEx.push(curto(texto, 24)); } continue; }
      const c = cor(cs(e).color); if (c.a === 0) continue;
      const rz = razao(sobre(c, b), b), s = num(cs(e).fontSize), g = s >= 24 || (s >= 18.66 && +cs(e).fontWeight >= 700);
      if (rz < 1.05) continue;   // invisível de propósito
      if (rz < (g ? 3 : 4.5) && !proximo(e, 'button:disabled,[aria-disabled="true"]')) reprova.push(`${rz.toFixed(2)}:1 ${hex(c)} sobre ${hex(b)} "${curto(texto, 22)}"`);
    }
    if (reprova.length) achar('a11y-contraste', 'falha', `${reprova.length} texto(s) abaixo do contraste mínimo.`, reprova);
    if (semMedida) achar('a11y-contraste-imagem', 'aviso', `${semMedida} texto(s) sobre imagem ou gradiente não medidos: confira à mão e marque o bloco conferido com data-conferido="a11y-contraste-imagem".`, semMedidaEx);

    // fonte fixa em px ignora o tamanho de letra escolhido no navegador
    let px = 0, rem = 0;
    for (const f of estilos) { try { for (const r of f.cssRules) { const t = r.cssText || ''; px += (t.match(/(font-size|--(text|fs|t)-[a-z0-9-]*):\s*[\d.]+px/g) || []).length; rem += (t.match(/(font-size|--(text|fs|t)-[a-z0-9-]*):\s*(clamp\()?[\d.]+(rem|em)/g) || []).length; } } catch { /* outra origem */ } }
    if (px > 3 && px > rem) achar('a11y-fonte-px', 'aviso', `Fontes em px (${px}) mais que em rem (${rem}): o tamanho de letra do navegador é ignorado.`);
    const miudos = textos.filter(e => {
      const a = proximo(e, 'a');
      return num(cs(e).fontSize) < 12 && !oculto(e) && !(a && (a.hasAttribute('aria-label') || proximo(a, 'header')));
    });
    if (miudos.length) achar('a11y-fonte-pequena', 'aviso', `${miudos.length} texto(s) abaixo de 12px.`, miudos.map(e => `${cs(e).fontSize} "${curto(textoDe(e), 18)}"`));

    // controles e nomes que o teclado e o controle por voz não alcançam
    const simples = t => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const controle = 'a[href],button,input,select,textarea,summary,label,[role=button],[role=link],[role=tab],[role=radio],[role=checkbox],[role=switch],[role=menuitem],[tabindex]';
    const clicaveis = todos.filter(e => (e.hasAttribute('onclick') || (cs(e).cursor === 'pointer' && cs(pai(e)).cursor !== 'pointer')) &&
      !proximo(e, controle) && !proximo(e, '[aria-hidden="true"]') && !busca(e, controle));
    if (clicaveis.length) achar('a11y-clique-sem-semantica', clicaveis.some(e => e.hasAttribute('onclick')) ? 'falha' : 'aviso', `${clicaveis.length} elemento(s) que parecem clicáveis e não são botão nem link: o teclado não chega neles (WCAG 2.1.1).`, clicaveis.map(e => `${e.tagName.toLowerCase()}: ${curto(textoDe(e), 24)}`));
    // em cartão com muito texto, basta o nome trazer a maior parte das palavras visíveis
    const palavrasDe = t => simples(t).split(' ').filter(Boolean);
    const divergentes = interativos.filter(e => { if (!e.hasAttribute('aria-label') || simples(textoVisivel(e)).length < 2) return false; const vistas = palavrasDe(textoVisivel(e)), nome = palavrasDe(e.getAttribute('aria-label')); return vistas.filter(p => nome.includes(p)).length / vistas.length < .6; });
    if (divergentes.length) achar('a11y-nome-visivel', 'falha', `${divergentes.length} controle(s) com aria-label sem o texto visível: quem usa controle por voz fala o que vê (WCAG 2.5.3).`, divergentes.map(e => `"${curto(textoVisivel(e), 20)}" x "${curto(e.getAttribute('aria-label'), 24)}"`));
    const tabPositivo = selecionar('[tabindex]').filter(e => +e.getAttribute('tabindex') > 0);
    if (tabPositivo.length) achar('a11y-tabindex-positivo', 'aviso', `${tabPositivo.length} elemento(s) com tabindex positivo: a ordem do Tab deixa de seguir a tela (WCAG 2.4.3).`, tabPositivo.map(e => curto(nomeDe(e), 24)));
    // ícone desenhado por máscara CSS tem forma própria, como o SVG
    const mascara = e => [cs(e).maskImage, cs(e).webkitMaskImage].some(m => m && m !== 'none');
    const pontos = todos.filter(e => { const r = e.getBoundingClientRect(), c = cor(cs(e).backgroundColor); return !mascara(e) && !filhos(e).length && !textoDe(e).trim() && !e.matches('input,img,svg,video,canvas') && !e.getAttribute('aria-label') && !e.title && r.width >= 6 && r.width <= 24 && Math.abs(r.width - r.height) < 2 && c.a > .5 && satura(c) > .25; });
    const coresDePonto = new Set(pontos.map(e => hex(cor(cs(e).backgroundColor))));
    // cada cor com forma própria não depende só da cor: quadrado e losango se distinguem em cinza
    const formasPorCor = new Map();
    pontos.forEach(e => { const c = hex(cor(cs(e).backgroundColor)), f = [cs(e).borderTopLeftRadius, cs(e).transform, cs(e).clipPath].join('|'); if (!formasPorCor.has(c)) formasPorCor.set(c, new Set()); formasPorCor.get(c).add(f); });
    const formasSeparam = [...formasPorCor.values()].every((a, i, l) => l.every((b, j) => i === j || ![...a].some(f => b.has(f))));
    // Aberto como arquivo, o Chrome não carrega a máscara de url(): o ícone vira um quadrado ou some. Aconteceu no teste de 19/12/2026
    if (location.protocol === 'file:') { const mascaradas = todos.filter(e => mascara(e) && /url\(/.test(cs(e).maskImage || cs(e).webkitMaskImage)); if (mascaradas.length) achar('q-icone-mascara', 'aviso', `${mascaradas.length} ícone(s) por máscara CSS com url(): abertos como arquivo, não aparecem. Use SVG embutido no HTML (references/recursos/bibliotecas.md).`, mascaradas.map(e => e.className && String(e.className) || e.tagName)); }
    if (coresDePonto.size >= 2 && !formasSeparam) achar('a11y-so-cor', 'aviso', `${pontos.length} marcador(es) de ${coresDePonto.size} cores, sem texto nem forma: confira se a situação não depende só da cor (WCAG 1.4.1).`, [...coresDePonto]);
    if (['pouca-leitura', 'idosos', 'cognitivo'].some(p => publicos.includes(p))) {
      // logo com o nome desenhado em curvas é texto para quem olha: passa se for largo e tiver nome para o leitor de tela
      const logoComNome = e => { const m = busca(e, 'svg,img'), r = m.getBoundingClientRect(); return r.width / Math.max(r.height, 1) >= 2.5 && (m.getAttribute('alt') || m.getAttribute('aria-label') || e.getAttribute('aria-label') || '').trim(); };
      const soIcone = interativos.filter(e => !simples(textoVisivel(e)) && busca(e, 'svg,img') && !logoComNome(e) && !deTerceiro(e));
      if (soIcone.length) achar('a11y-icone-sem-texto', 'falha', `${soIcone.length} controle(s) só com ícone: para este público, ícone anda com texto.`, soIcone.map(e => curto(nomeDe(e), 24)));
    }

    // imagem, link e erro que não dizem nada fora de contexto
    const altRuim = imagens.filter(vis).filter(i => /\.(jpe?g|png|gif|webp|avif|svg)$/i.test(i.alt.trim()) || /^(img|imagem|image|foto|figura|picture|dsc|captura|screenshot)[\s_-]*\d*$/i.test(i.alt.trim()));
    if (altRuim.length) achar('a11y-alt-ruim', 'falha', `${altRuim.length} imagem(ns) com alt que não descreve nada (WCAG 1.1.1).`, altRuim.map(i => i.alt));
    const vagos = selecionar('a[href]').filter(vis).filter(a => !a.getAttribute('aria-label') && !a.getAttribute('aria-labelledby') && /^(clique aqui|clique|aqui|saiba mais|leia mais|ver mais|veja mais|mais|acesse|acesse aqui|link|click here|here|read more|learn more)$/.test(simples(textoVisivel(a))));
    if (vagos.length) achar('a11y-link-vago', 'aviso', `${vagos.length} link(s) que não dizem para onde vão: quem navega por lista de links não entende (WCAG 2.4.4).`, vagos.map(a => textoVisivel(a).trim()));
    const ligado = (c, m) => `${c.getAttribute('aria-describedby') || ''} ${c.getAttribute('aria-errormessage') || ''}`
      .split(/\s+/).some(i => i && contem(c.getRootNode().getElementById(i), m));
    const campoPerto = m => {
      const { anterior, seguinte, grupo } = vizinhos(m);
      for (const n of [anterior, seguinte, grupo]) {
        if (!n) continue;
        const campo = 'input,select,textarea';
        const c = n.matches(campo) ? n : busca(n, campo);
        if (c && vis(c)) return c;
      }
      return null;
    };
    const errosSoltos = textos.filter(e => !e.matches('label,legend,button,a,h1,h2,h3,h4,h5,h6,option,th') && !proximo(e, 'label') && (comTexto.get(e) || '').trim().length <= 90 && /(inv[aá]lid|obrigat[oó]ri|incorret|n[aã]o pode ficar|preencha)/i.test(comTexto.get(e))).filter(m => { const c = campoPerto(m); return c && !ligado(c, m); });
    if (errosSoltos.length) achar('a11y-erro-sem-ligacao', 'aviso', `${errosSoltos.length} mensagem(ns) de campo sem aria-describedby: o leitor de tela não anuncia junto do campo (WCAG 1.3.1, 3.3.1).`, errosSoltos.map(e => curto(textoDe(e), 28)));

    // mídia
    const videos = selecionar('video').filter(vis);
    const semLegenda = videos.filter(v => !busca(v, 'track[kind=captions],track[kind=subtitles]') && !(v.hasAttribute('muted') && !v.hasAttribute('controls')));
    if (semLegenda.length) achar('a11y-video-legenda', 'falha', `${semLegenda.length} vídeo(s) sem <track> de legenda (WCAG 1.2.2). Veja references/padroes/midia-e-libras.md.`);
    const semPausa = videos.filter(v => v.hasAttribute('autoplay') && !v.hasAttribute('controls') && !todos.some(b => b.matches('button') && contem(pai(v), b) && /paus|parar|stop/i.test(nomeDe(b))));
    if (semPausa.length) achar('a11y-video-sem-controle', 'falha', `${semPausa.length} vídeo(s) que tocam sozinhos sem como pausar (WCAG 2.2.2).`);
    if (selecionar('audio').filter(vis).length && !/transcri/i.test(textoPagina)) achar('a11y-audio-transcricao', 'aviso', 'Áudio sem transcrição à vista (WCAG 1.2.1).');
    if (publicos.includes('surdos-libras') || opcoes.superficie === 'publica') {
      if (!raizes.some(r => r.querySelector('[vw],#vlibras-access,script[src*="vlibras" i],script[src*="handtalk" i]'))) achar('a11y-libras', publicos.includes('surdos-libras') && opcoes.superficie === 'publica' ? 'falha' : 'aviso', 'Superfície pública sem recurso de Libras ao chegar. Veja references/padroes/midia-e-libras.md.');
    }

    // blocos de texto: dislexia, baixa visão, cognição (WCAG 1.4.8)
    const blocos = textos.filter(e => e.matches('p,li,blockquote,dd,div,td,figcaption')).map(e => { const s = cs(e), fonte = num(s.fontSize), lh = num(s.lineHeight) || fonte * 1.2, t = textoVisivel(e).trim(), linhas = Math.max(1, Math.round(e.getBoundingClientRect().height / lh)); return { e, s, t, fonte, lh, linhas, por: t.length / linhas }; });
    const lista = b => curto(b.t, 28);
    const justificados = blocos.filter(b => b.t.length >= 120 && b.s.textAlign === 'justify');
    if (justificados.length) achar('a11y-justificado', 'aviso', `${justificados.length} bloco(s) justificados: os espaços irregulares atrapalham a leitura.`, justificados.map(lista));
    const emCaixaAlta = blocos.filter(b => b.t.length >= 60 && (b.s.textTransform === 'uppercase' || b.t === b.t.toUpperCase() && /\p{L}/u.test(b.t)));
    if (emCaixaAlta.length) achar('a11y-caixa-alta', 'aviso', `${emCaixaAlta.length} bloco(s) longos em caixa alta: tiram a forma das palavras.`, emCaixaAlta.map(lista));
    const italicos = blocos.filter(b => b.t.length >= 120 && b.s.fontStyle === 'italic');
    if (italicos.length) achar('a11y-italico-longo', 'aviso', `${italicos.length} bloco(s) longos em itálico.`, italicos.map(lista));
    const largas = blocos.filter(b => b.linhas >= 2 && b.por > 88);
    if (largas.length) achar('a11y-linha-longa', 'aviso', `${largas.length} bloco(s) com mais de 80 caracteres por linha: quem lê perde a linha seguinte.`, largas.map(b => `${Math.round(b.por)} por linha: ${lista(b)}`));
    const apertadas = blocos.filter(b => b.linhas >= 2 && b.fonte < 24 && b.lh / b.fonte < 1.3);
    if (apertadas.length) achar('a11y-entrelinha', 'aviso', `${apertadas.length} bloco(s) com entrelinha abaixo de 1,3.`, apertadas.map(b => `${(b.lh / b.fonte).toFixed(2)}: ${lista(b)}`));

    // legibilidade em português: índice de Flesch adaptado (Martins et al., 1996). É alerta, não aprovação.
    // Limites calibrados em docs/testes/2026-10-31-fase-1: textos fáceis deram de 66 a 89; jurídicos, de -86 a -4.
    if ((document.documentElement.lang || '').toLowerCase().startsWith('pt')) {
      const silabas = p => { const w = p.toLowerCase().replace(/qu(?=[aeioáéíóâêô])/g, 'q').replace(/g[uü](?=[eiéí])/g, 'g'); return Math.max(1, (w.match(/[aeiouáéíóúâêôãõàü]+/g) || []).reduce((n, g) => n + (g.length === 1 || /^(ai|au|ei|eu|oi|ou|iu|ui|ãe|ão|õe|ãi|éi|éu|ói|ái|áu)$/.test(g) ? 1 : Math.ceil(g.length / 2) + (g.length === 2 ? 1 : 0)), 0)); };
      const baixa = publicos.includes('pouca-leitura') || publicos.includes('cognitivo');
      const dificeis = blocos.filter(b => b.t.split(/\s+/).length >= 20 && b.t !== b.t.toUpperCase()).map(b => { const pal = b.t.split(/\s+/), frases = Math.max(1, (b.t.match(/[.!?]+(\s|$)/g) || []).length), sil = pal.reduce((n, w) => n + silabas(w), 0); return { t: b.t, porFrase: pal.length / frases, indice: 248.835 - 1.015 * (pal.length / frases) - 84.6 * (sil / pal.length) }; }).filter(b => b.indice < (baixa ? 50 : 10) || (baixa && b.porFrase > 25));
      if (dificeis.length) achar('a11y-leitura-dificil', 'aviso', `${dificeis.length} parágrafo(s) difíceis de ler: frases longas e palavras compridas. Leia em voz alta e reescreva.`, dificeis.map(b => `índice ${Math.round(b.indice)}: ${curto(b.t, 28)}`));
    }
  }

  // alvos
  const desativado = e => e.matches(':disabled') || proximo(e, '[aria-disabled]')?.getAttribute('aria-disabled')?.toLowerCase() === 'true';
  if (papel === 'desktop' || papel === 'celular' || papel === 'tablet') {
    // Um label associado também ativa o controle, inclusive quando o input é só para leitor de tela.
    const controles = new Set(interativos);
    for (const e of todos) if (e.localName === 'label' && e.control) controles.add(e.control);
    const alvos = [];
    // só link no meio da frase é exceção (WCAG 2.5.8); botão e campo dentro de parágrafo são medidos
    for (const e of controles) {
      if (desativado(e) || (e.tagName === 'A' && (cs(e).display === 'inline' || proximo(e, 'p')))) continue;
      let melhor;
      const considerar = (w, h) => {
        if (w > 0 && h > 0 && (!melhor || Math.min(w, h) > Math.min(melhor.w, melhor.h))) melhor = { w, h };
      };
      for (const parte of [e, ...(e.labels || [])]) {
        if (!vis(parte) || oculto(parte) || cs(parte).pointerEvents === 'none') continue;
        // Meça cada área contínua separadamente. Espaço entre controle e label não recebe clique.
        for (const r of parte.getClientRects()) considerar(r.width, r.height);
        const a = cs(parte, '::after');
        if (a.position === 'absolute' && a.content !== 'none' && a.pointerEvents !== 'none') considerar(num(a.width), num(a.height));
      }
      if (melhor) alvos.push({ ...melhor, t: curto(nomeDe(e), 22) || e.tagName, terceiro: deTerceiro(e) });
    }
    const menores = alvos.filter(a => a.w < 24 || a.h < 24);
    if (menores.length) achar('a11y-alvo', 'falha', `${menores.length} alvo(s) abaixo de 24×24px (WCAG 2.5.8).`, menores.map(a => `${a.t} ${Math.round(a.w)}×${Math.round(a.h)}`));
    if (papel === 'celular') {
      const toque = alvos.filter(a => (a.w < 44 || a.h < 44) && a.w >= 24 && a.h >= 24 && !a.terceiro);
      if (toque.length) achar('a11y-toque', 'aviso', `${toque.length} de ${alvos.length} alvo(s) abaixo de 44×44px no toque.`, toque.map(a => `${a.t} ${Math.round(a.w)}×${Math.round(a.h)}`));
    }
  }

  // rolagem horizontal: vale em todo tamanho
  const raiz = document.documentElement;
  if (raiz.scrollWidth > raiz.clientWidth + 1) {
    const larg = raiz.clientWidth;
    const culpados = todos.filter(e => e.getBoundingClientRect().right > larg + 1 && !proximo(e, '[style*="overflow"]')).map(e => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`);
    achar('a11y-rolagem-horizontal', 'falha', `A página rola na horizontal: ${raiz.scrollWidth}px em ${larg}px.`, culpados);
  }

  // camadas fixas em janela baixa
  const faixas = new Array(innerHeight).fill(0);
  todos.filter(e => ['fixed', 'sticky'].includes(cs(e).position) && !proximo(e, 'dialog[open]')).forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.width < innerWidth * .6 || r.left >= innerWidth || r.right <= 0 || r.bottom <= 0 || r.top >= innerHeight || r.height >= innerHeight) return;
    for (let y = Math.max(0, Math.floor(r.top)); y < Math.min(innerHeight, Math.ceil(r.bottom)); y++) faixas[y] = 1;
  });
  const coberto = faixas.reduce((a, b) => a + b, 0), parte = coberto / innerHeight;
  if (innerHeight <= 480 && parte > .5) achar('a11y-camadas-fixas', 'falha', `Em ${innerWidth}×${innerHeight}, camadas fixas cobrem ${Math.round(parte * 100)}% da altura: quem usa zoom alto quase não vê conteúdo.`);
  else if (innerHeight <= 480 && parte > .35) achar('a11y-camadas-fixas', 'aviso', `Em ${innerWidth}×${innerHeight}, camadas fixas cobrem ${Math.round(parte * 100)}% da altura.`);

  // --- fotos e letras: o que passou num teste real com 0 falhas ---------------------------------------
  if (papel !== 'zoom') {
    // height no HTML sem height:auto no CSS ignora o aspect-ratio e deixa a foto na altura original
    const fotos = imagens.filter(vis).map(i => { const r = i.getBoundingClientRect(), naTela = r.width / r.height, natural = i.naturalWidth / i.naturalHeight; return { w: r.width, h: r.height, ajuste: cs(i).objectFit, resta: Math.min(naTela / natural, natural / naTela), nome: curto(i.alt, 24) || (i.currentSrc || i.src).split('/').pop().slice(0, 24), svg: /\.svg(\?|$)|^data:image\/svg/i.test(i.currentSrc || i.src), grande: i.naturalWidth >= 64 && i.naturalHeight >= 64 }; }).filter(f => !f.svg && f.grande && f.w >= 64 && f.h >= 64);
    const caixa = f => `${f.nome}: ${Math.round(f.w)}×${Math.round(f.h)}`;
    const esticadas = fotos.filter(f => f.ajuste === 'fill' && f.resta < .85);
    if (esticadas.length) achar('q-foto-deformada', 'falha', `${esticadas.length} foto(s) esticadas: a caixa tem outra proporção. Use aspect-ratio com height:auto e object-fit.`, esticadas.map(caixa));
    const cortadas = fotos.filter(f => f.ajuste === 'cover' && f.resta < .45);
    if (cortadas.length) achar('q-foto-cortada', cortadas.some(f => f.resta < .25 || f.h > innerHeight * 1.2) ? 'falha' : 'aviso', `${cortadas.length} foto(s) com a maior parte cortada. Se a imagem tem height no HTML, falta height:auto no CSS.`, cortadas.map(f => `${caixa(f)}, aparece ${Math.round(f.resta * 100)}% da foto`));
    // palavras coladas: limites do kit, a partir do mesmo teste
    const rigor = publicos.includes('dislexia') || publicos.includes('pouca-leitura');
    const espacoDe = e => num(cs(e).letterSpacing) / num(cs(e).fontSize);
    const coladas = textos.filter(e => /\S\s+\S/.test((comTexto.get(e) || '').trim()) && espacoDe(e) <= (rigor ? -.03 : -.05));
    if (coladas.length) achar('a11y-letra-apertada', rigor ? 'falha' : 'aviso', `${coladas.length} texto(s) com letras tão apertadas que as palavras se colam.`, coladas.map(e => `${espacoDe(e).toFixed(3)}em: ${curto(textoDe(e), 24)}`));
  }

  // --- gosto -----------------------------------------------------------------------------------------
  if (papel === 'desktop' || papel === 'celular') {
    // a mesma ação duas vezes à vista: menu que sobrou de outra largura, ou botão repetido pela barra fixa
    const repetidos = {};
    interativos.filter(primeiraDobra).filter(e => e.matches('a[href]')).forEach(e => { const nome = curto(nomeDe(e), 40).toLowerCase(); if (nome) (repetidos[`${nome} ${e.href}`] ||= []).push(curto(nomeDe(e), 30)); });
    const acoesIguais = Object.values(repetidos).filter(l => l.length > 1).map(l => l[0]);
    if (acoesIguais.length) achar('g-acao-repetida', 'aviso', `${acoesIguais.length} ação(ões) aparecem duas vezes na primeira dobra: deixe uma (G01).`, acoesIguais);

    const doc = raiz.scrollHeight > innerHeight + 40;
    const presas = todos.filter(e => { const s = cs(e); return /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 40 && e.clientHeight > 80 && e !== document.body && e !== raiz && !proximo(e, 'dialog,[role=dialog],[data-rolagem-propria],textarea,pre'); });
    if (doc && presas.length) achar('g-rolagem-presa', 'aviso', 'Área com rolagem própria dentro de página que também rola: a pessoa fica presa e o resto não aparece (G09).', presas.map(e => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`));
    const limite = papel === 'desktop' ? 180 : 110;
    if (palavrasDobra > limite) achar('g-muito-texto', 'aviso', `${palavrasDobra} palavras na primeira dobra (limite ${limite}): muito texto para bater o olho (G03).`);

    // camada fixa estreita, como botão de Libras ou de conversa: o texto que passa por baixo perde letras. Faixa larga é com a11y-camadas-fixas.
    const camadas = todos.filter(e => { const s = cs(e), r = e.getBoundingClientRect(); return s.position === 'fixed' && r.width > 2 && r.height > 2 && r.width < innerWidth * .6 && r.height < innerHeight * .6 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight && !proximo(e, 'dialog,[role=dialog],[aria-hidden="true"]'); }).map(e => ({ e, r: e.getBoundingClientRect() }));
    if (camadas.length) {
      const fim = Math.max(0, raiz.scrollHeight - innerHeight), folga = 4, sob = new Map();
      for (const e of textos) for (const n of textosDe.get(e)) {
        if (camadas.some(c => contem(c.e, e))) continue;
        const g = document.createRange(); g.selectNodeContents(n);
        for (const t of g.getClientRects()) for (const { r } of camadas) {
          const dx = Math.min(r.right, t.right) - Math.max(r.left, t.left), meio = (r.top + r.bottom) / 2 / innerHeight;
          if (dx <= folga) continue;
          // no meio da tela, conta qualquer ponto da rolagem; nas pontas, só onde rolar não tira o texto de baixo
          const de = meio > 2 / 3 ? fim : 0, ate = meio < 1 / 3 ? 0 : fim;
          if (t.top + scrollY - ate < r.bottom - folga && t.bottom + scrollY - de > r.top + folga) sob.set(curto(n.textContent, 24), Math.max(sob.get(curto(n.textContent, 24)) || 0, Math.round(dx)));
        }
      }
      if (sob.size) achar('q-camada-sobre-texto', 'aviso', `${sob.size} texto(s) ficam sob uma camada fixa: quem lê perde letras. Reserve margem no texto ou mude a camada de lugar.`, [...sob].map(([t, px]) => `${px}px sobre "${t}"`));
    }
  }
  if (papel === 'desktop') {
    const selects = selecionar('select').filter(s => s.options.length > 12);
    if (selects.length) achar('g-lista-suspensa-longa', selects.some(s => s.options.length > 30) ? 'falha' : 'aviso', 'Lista suspensa longa: dado que cresce pede busca, não dropdown (G11).', selects.map(s => `${nomeDe(s) || s.name}: ${s.options.length} opções`));
    const tabelas = selecionar('table').filter(t => vis(t) && t.getAttribute('role') !== 'presentation' && !busca(t, 'th'));
    if (tabelas.length) achar('g-tabela-sem-cabecalho', 'falha', `${tabelas.length} tabela(s) sem cabeçalho: não dá para saber que dado é cada coluna (G12).`);
    const temPaginacao = /(pr[oó]xim|anterior|p[aá]gina \d|ver mais|carregar mais)/i.test(textoPagina);
    const longas = selecionar('tbody,ul,ol').filter(l => filhos(l).length > 30 && vis(l));
    if (longas.length && !temPaginacao) achar('g-lista-sem-paginacao', 'aviso', `Lista com ${filhos(longas[0]).length} itens e sem paginação (G10).`);

  }

  function caixaVisivel(e) {
    const w = innerWidth, h = innerHeight;
    let { left, right, top, bottom } = e.getBoundingClientRect();
    for (let filho = e; cs(filho).position !== 'fixed'; filho = pai(filho)) {
      const p = pai(filho);
      if (!p || p === document.body) break;
      const s = cs(p);
      // display: contents não gera uma caixa para recortar os descendentes.
      if (s.display === 'contents' || (s.overflowX === 'visible' && s.overflowY === 'visible')) continue;
      const r = p.getBoundingClientRect();
      if (s.overflowX !== 'visible') { left = Math.max(left, r.left); right = Math.min(right, r.right); }
      if (s.overflowY !== 'visible') { top = Math.max(top, r.top); bottom = Math.min(bottom, r.bottom); }
    }
    left = Math.max(left, 0); right = Math.min(right, w);
    top = Math.max(top, 0); bottom = Math.min(bottom, h);
    return { e, left, right, top, bottom, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
  }

  // Uma página pode ter 100% de área livre e mesmo assim só mostrar filtros.
  // Observação do 1Extra em 16/12/2026. Só inferir onde há uma tarefa reconhecível.
  function medirPrioridade() {
    const medidas = [], problemas = [];
    const ignorar = 'nav,aside,[role=navigation],[role=complementary],dialog,[role=dialog],[aria-hidden=true]';
    const campo = 'input:not([type=hidden],[type=button],[type=submit],[type=reset],[type=search]),textarea,select,[contenteditable=true],[role=textbox]';
    const lista = 'ol,ul,[role=list],table,[role=grid],[role=feed]';
    const filtro = 'search,[role=search],input[type=search],[role=searchbox],form[aria-label*="filtr" i],fieldset[aria-label*="filtr" i]';
    const marcado = '[data-kit-prioridade]';
    const alvos = [];
    const pontos = todos.filter(e => e.matches(marcado) && !proximo(e,'[aria-hidden=true]'));
    // Indicar um alvo dispensa a inferência. Ex.: a primeira linha, não a grade inteira.
    if (pontos.length) {
      for (const e of pontos) {
        const nome = e.getAttribute('data-kit-prioridade');
        const tipo = ['resultado','campo','mensagem','aulas','acao'].includes(nome) ? nome : 'conteudo';
        alvos.push({ e, tipo, origem: 'marcacao' });
      }
    } else if (!todos.some(e => e.matches('dialog[open],[role=dialog][aria-modal=true]'))) {
      const main = todos.find(e => e.matches('main,[role=main]'));
      if (!main) return medidas;
      const locais = todos.filter(e => contem(main, e) && !proximo(e, '[aria-hidden=true]'));
      const uteis = locais.filter(e => !proximo(e, ignorar));
      const apos = (antes, seletor) => antes && uteis.find(e => inicio.get(e) >= fim.get(antes) && e.matches(seletor));
      const log = uteis.find(e => e.matches('[role=log]'));
      const mensagem = apos(log, 'textarea,input[type=text],[contenteditable=true],[role=textbox]');
      const etapa = locais.find(e => e.matches('[aria-current=step],nav[aria-label*="etapa" i],[role=progressbar][aria-label*="etapa" i]'));
      const primeiro = apos(etapa, campo);
      const pesquisa = uteis.find(e => e.matches(filtro));
      const resultado = pesquisa && uteis.find(e => {
        if (inicio.get(e) < fim.get(pesquisa) || !e.matches('li,[role=listitem],article,tbody tr,[role=row]')) return false;
        const grupo = proximo(e, lista);
        return grupo && inicio.get(grupo) >= fim.get(pesquisa) && !proximo(e, 'form,fieldset,search,[role=search],[role=listbox]') &&
          !busca(e, 'input[type=checkbox],input[type=radio],[aria-pressed],[role=columnheader]');
      });
      if (mensagem) alvos.push({ e: mensagem, tipo: 'mensagem', origem: 'historico' });
      else if (primeiro) alvos.push({ e: primeiro, tipo: 'campo', origem: 'etapas' });
      else if (resultado) alvos.push({ e: resultado, tipo: 'resultado', origem: 'busca' });
    }
    for (const { e, tipo, origem } of alvos) {
      const r = e.getBoundingClientRect(), c = caixaVisivel(e);
      const minimo = Math.min(r.height, 44);
      // Amostrar a faixa inicial evita contar um rodapé sobre o campo como área útil.
      let estado = 'visivel';
      if (!c.height || !c.width) estado = 'fora';
      else if (c.height + .5 < minimo || c.width + .5 < Math.min(44, r.width)) estado = 'parcial';
      else {
        const raiz = e.getRootNode();
        const livre = [0.25, 0.5, 0.75].some(fracao => {
          const x = c.left + c.width * fracao, y = c.top + minimo / 2;
          const alvo = raiz.elementFromPoint(x, y);
          return alvo && (contem(e, alvo) || (cs(e).pointerEvents === 'none' && contem(alvo, e)));
        });
        if (!livre) estado = 'encoberto';
      }
      const topoPx = Math.round(r.top), alturaVisivelPx = Math.round(c.height);
      medidas.push({ tipo, origem, topoPx, alturaVisivelPx, estado });
      if (estado !== 'visivel' && innerHeight > 480 && papel !== 'zoom' && !proximo(e, '[data-conferido~="q-primeira-tarefa"]')) {
        problemas.push(`${innerWidth}×${innerHeight} · ${tipo} · ${estado} · início ${topoPx}px · faixa na janela ${alturaVisivelPx}px`);
      }
    }
    if (problemas.length) achar('q-primeira-tarefa', 'aviso', 'A tarefa principal pode exigir rolagem ao abrir. Reveja filtros, etapas, dicas e barras que a encobrem. Preserve rótulos e alvos de toque.', problemas);
    return medidas;
  }

  // Área disponível na dobra, mesmo quando o conteúdo ainda é curto. A lateral
  // reserva largura na página e, dentro dela, os destinos disputam altura.
  function medirEspacoUtil(avisar, todos = elementosVisiveis()) {
    const w = innerWidth, h = innerHeight, px = Math.round;
    const navegacao = 'nav,[role=navigation],[role=menu]';
    const topo = 'header,[role=banner]', fundo = 'footer,[role=contentinfo]';
    const barra = [topo, fundo, navegacao].join(',');
    const excluir = 'dialog,[role=dialog],[aria-hidden=true]';
    const presa = e => ['fixed', 'sticky'].includes(cs(e).position);
    const caixa = caixaVisivel;

    const laterais = [], menus = [], apertados = [];
    for (const nav of todos.filter(e => e.matches(navegacao))) {
      if (proximo(nav, excluir) || laterais.some(m => contem(m.e, nav))) continue;
      const n = caixa(nav);
      if (!n.height || !n.width) continue;
      let m;
      for (let e = nav; e && e !== document.body && !e.matches('main,[role=main],article'); e = pai(e)) {
        if (e !== nav && !e.matches('aside,[role=complementary]') && !presa(e)) continue;
        const r = caixa(e);
        if (r.height >= h * .5 && r.width > 0 && r.width < w * .6 && (r.left < w * .1 || r.right > w * .9)) m = r;
      }
      if (!m) continue;
      // A caixa rolável inclui o espaço ainda vazio para novos destinos. Medir
      // apenas os links faria um menu com poucos itens parecer espremido.
      const internos = todos.filter(e => contem(m.e, e) && !proximo(e, excluir));
      const rolagem = internos.filter(e => /^(auto|scroll)$/.test(cs(e).overflowY) && proximo(e, navegacao) &&
        busca(e, 'a[href],button,summary,[role=link],[role=menuitem],[role=button]'))
        .map(caixa).filter(r => r.width >= m.width * .5).sort((a, b) => b.height - a.height)[0];
      const principal = rolagem?.e || nav;
      laterais.push({ ...m, nav: principal });
      let inicio = m.top, fim = m.bottom;
      if (rolagem) {
        inicio = Math.max(inicio, rolagem.top);
        fim = Math.min(fim, rolagem.bottom);
      } else {
        for (const e of internos.filter(e => e.matches(topo + ',' + fundo))) {
          const r = caixa(e);
          if (r.width < m.width * .6 || !r.height) continue;
          if (e.matches(topo) && r.top <= m.top + m.height * .1) inicio = Math.max(inicio, r.bottom);
          if (e.matches(fundo) && r.bottom >= m.bottom - m.height * .1) fim = Math.min(fim, r.top);
        }
      }
      const t = Math.min(m.height, inicio - m.top), b = Math.min(m.height - t, m.bottom - fim);
      const destinosPx = px(m.height - t - b);
      menus.push({ larguraPx: px(m.width), alturaPx: px(m.height), topoPx: px(t), rodapePx: px(b), destinosPx });
      if ((Math.max(t, b) > m.height / 4 || t + b > m.height * .4) && !proximo(principal, '[data-conferido~="q-espaco-menu"]')) {
        apertados.push(`${w}×${h} · menu de ${px(m.height)}px de altura, topo ${px(t)}px, rodapé ${px(b)}px, destinos ${destinosPx}px (${px(destinosPx * 100 / m.height)}%)`);
      }
    }

    const barras = [];
    for (const e of todos) {
      const fixa = presa(e);
      if (!fixa && (!e.matches(barra) || proximo(e, 'main,[role=main],article,section') || busca(e, 'h1'))) continue;
      if (proximo(e, excluir) || laterais.some(m => contem(m.e, e)) || e.matches('main,[role=main]') || busca(e, 'main,[role=main]')) continue;
      const r = caixa(e);
      if (r.width < w * .6 || !r.height || (r.top > h / 4 && r.bottom < h * .75)) continue;
      if (r.height >= h && !e.matches(barra)) continue;
      barras.push({ ...r, rodape: e.matches(fundo) || (!e.matches(topo) && r.top + r.bottom > h) });
    }

    // União dos retângulos por faixas verticais. Cabeçalho sobre a lateral e
    // nav dentro do cabeçalho descontam os mesmos pixels uma vez só.
    const extensao = lista => {
      let soma = 0, fim = 0;
      for (const r of lista.sort((a, b) => a.top - b.top)) {
        soma += Math.max(0, r.bottom - Math.max(r.top, fim));
        fim = Math.max(fim, r.bottom);
      }
      return soma;
    };
    const medir = (faixas, lados) => {
      const blocos = [...faixas, ...lados], cortes = [...new Set(blocos.flatMap(r => [r.left, r.right]))].sort((a, b) => a - b);
      let ocupado = 0;
      for (let i = 1; i < cortes.length; i++) {
        const x = cortes[i - 1];
        ocupado += (cortes[i] - x) * extensao(blocos.filter(r => r.left <= x && r.right > x));
      }
      return { livre: 100 * (1 - ocupado / (w * h)), acima: extensao(faixas.filter(r => !r.rodape)), abaixo: extensao(faixas.filter(r => r.rodape)), altura: extensao(faixas) };
    };
    const total = medir(barras, laterais);
    // Em janela baixa já existe a11y-camadas-fixas. Conferir silencia o aviso,
    // mas preserva as medidas reais para comparar as duas versões.
    if (avisar && h > 480) {
      const pendente = r => !proximo(r.nav || r.e, '[data-conferido~="q-espaco-util"]');
      const lados = laterais.filter(pendente), a = medir(barras.filter(pendente), lados);
      if (a.livre < 50 || Math.max(a.acima, a.abaixo) > h / 4 || a.altura > h * .35 || lados.some(r => r.width > w / 3)) {
        const larguras = laterais.map(r => `, menu lateral ${px(r.width)}px`).join('');
        achar('q-espaco-util', 'aviso', 'Compacte as barras ou o menu para deixar mais espaço ao conteúdo, preservando os alvos de toque.',
          [`${w}×${h} · cabeçalho ${px(total.acima)}px, rodapé ${px(total.abaixo)}px${larguras}, área livre ${px(total.livre)}%`]);
      }
      if (apertados.length) achar('q-espaco-menu', 'aviso', 'Reduza o topo ou o rodapé do menu lateral para mostrar mais destinos sem rolar.', apertados);
    }
    return { conteudoPct: px(total.livre), cabecalhoPx: px(total.acima), rodapePx: px(total.abaixo), menus };
  }

  if (papel === 'desktop') {
    // ocupação do espaço no computador
    const conteudo = selecionar('main,[role=main]').find(vis);
    const area = (conteudo || document.body).getBoundingClientRect();
    const folhas = todos.filter(e => { const r = e.getBoundingClientRect(); return (comTexto.has(e) || e.matches('img,svg,table,canvas,video,input,select,button')) && r.top < innerHeight * 2 && r.left >= area.left - 1 && r.right <= area.right + 1 && (!conteudo || contem(conteudo, e)) && !cs(e).position.match(/fixed/); });
    if (folhas.length > 3 && innerWidth >= 1200) {
      const esq = Math.min(...folhas.map(e => e.getBoundingClientRect().left)), dir = Math.max(...folhas.map(e => e.getBoundingClientRect().right));
      // a caixa de um título vai até a borda mesmo com texto curto: G08 mede onde o texto termina
      const fimDoTexto = e => { const r = e.getBoundingClientRect(); if (!comTexto.has(e) || e.matches('button,input,select,table')) return r.right; const g = document.createRange(); g.selectNodeContents(e); const q = g.getBoundingClientRect(); return q.width > 0 ? q.right : r.right; };
      // coluna centralizada na tela já está equilibrada, mesmo com o texto mais curto que ela
      const centrada = area.left > 24 && Math.abs(area.left - (document.documentElement.clientWidth - area.right)) < 32;
      const sobraE = esq - area.left, sobraD = area.right - (centrada ? dir : Math.max(...folhas.map(fimDoTexto))), largura = area.width;
      if (sobraD > largura * .25 && sobraD > 2 * sobraE + 48) achar('g-colado-a-esquerda', 'aviso', `Conteúdo termina ${Math.round(sobraD)}px antes da borda direita e começa a ${Math.round(sobraE)}px da esquerda: parece desalinhado (G08).`);
      else if ((dir - esq) / largura < .5) achar('g-pouco-uso-da-tela', 'aviso', `Conteúdo usa ${Math.round((dir - esq) / largura * 100)}% da largura: parece o celular colado no computador (G07).`);
    }

    // mais de uma ação principal na primeira dobra
    const grupos = {};
    for (const e of interativos.filter(primeiraDobra)) {
      if (desativado(e)) continue;
      const botao = e.matches('button:not([role]),input[type=submit],input[type=button],input[type=reset],[role=button]');
      const linkDeAcao = e.matches('a[href]:not([role]),a[href][role=link]') && !proximo(e, 'nav,[role=navigation],[role=menu],[role=menubar]');
      if (!botao && !linkDeAcao) continue;
      const c = cor(cs(e).backgroundColor);
      if (c.a > .9 && satura(c) > .25) (grupos[hex(c)] ||= []).push(curto(nomeDe(e), 20));
    }
    const maior = Object.values(grupos).sort((a, b) => b.length - a.length)[0];
    if (maior && maior.length >= 3) achar('g-acoes-demais', 'aviso', `${maior.length} botões preenchidos com a mesma cor na primeira dobra: qual é a ação principal? (G01)`, maior);

    // SVG em <img> tem cor fixa: em alto contraste o fundo muda, e o logo pode sumir
    const logosFixos = imagens.filter(vis).filter(i => {
      const src = i.currentSrc || i.src;
      // Ícones decorativos junto de rótulos no cabeçalho não são a marca.
      // Um arquivo identificado como logo continua sendo verificado, mesmo com alt vazio.
      return /\.svg(\?|$)/i.test(src) && (/logo|marca/i.test(src) || (proximo(i, 'header') && i.alt.trim()));
    }).filter(i => !proximo(i, 'picture')?.querySelector('source[media*="forced-colors"]') && !proximo(i, '[data-conferido~="a11y-logo-alto-contraste"]'));
    if (logosFixos.length) achar('a11y-logo-alto-contraste', 'aviso', 'Logo em SVG com cor fixa pode sumir em alto contraste: dê a versão para fundo escuro com <picture> e media="(forced-colors: active)".', logosFixos.map(i => curto(i.alt || i.src.split('/').pop(), 30)));

    // logo em quadradinho
    const logos = todos.filter(e => { const r = e.getBoundingClientRect(), s = cs(e); const raio = num(s.borderTopLeftRadius); return r.top < 140 && r.left < 320 && r.width >= 24 && r.width <= 72 && Math.abs(r.width / r.height - 1) < .15 && raio > 0 && !s.borderTopLeftRadius.includes('%') && raio < r.width / 2 && cor(s.backgroundColor).a > .9 && satura(cor(s.backgroundColor)) > .2 && /^[A-ZÀ-Ú]{1,3}$/.test(textoDe(e).trim()); });
    if (logos.length) achar('g-logo-em-quadrado', 'aviso', 'Marca como iniciais dentro de um quadrado colorido: você já reprovou isso (G17).', logos.map(e => textoDe(e).trim()));

    // --- cara de IA ----------------------------------------------------------------------------------
    const principal = (familias[0]?.[0] || '').toLowerCase();
    const padrao = ['inter', 'roboto', 'arial', 'helvetica', 'helvetica neue', 'system-ui', '-apple-system', 'segoe ui', 'open sans', 'poppins', 'sans-serif', 'montserrat', 'lato'];
    if (padrao.includes(principal) && !temMotivo(principal)) achar('ia-fonte-padrao', 'aviso', `Fonte principal "${familias[0][0]}" é escolha padrão de gerador. Se foi decisão, escreva o motivo em "Do's and Don'ts" no DESIGN.md.`);
    // @font-face só com local() é a fonte do sistema com outro nome; folha de outra origem não dá para ler
    const soLocal = new Set(), comArquivo = new Set();
    for (const f of estilos) { try { for (const r of f.cssRules) if (r.type === CSSRule.FONT_FACE_RULE) (/url\(/.test(r.style.getPropertyValue('src')) ? comArquivo : soLocal).add(r.style.getPropertyValue('font-family').replace(/["']/g, '').trim().toLowerCase()); } catch { /* outra origem */ } }
    const servidas = new Set([...(document.fonts || [])].map(f => f.family.replace(/["']/g, '').toLowerCase()).filter(n => comArquivo.has(n) || !soLocal.has(n)));
    if (principal && !servidas.has(principal) && !['system-ui', '-apple-system', 'ui-sans-serif', 'ui-serif', 'sans-serif', 'serif', 'monospace'].includes(principal)) achar('g-fonte-nao-servida', 'aviso', `Fonte "${familias[0][0]}" vem do sistema, não do projeto: em outro aparelho, como um Android, a tela muda de letra, com motivo ou sem. Sirva em WOFF2, ou use a pilha genérica (system-ui).`);
    const TW = { indigo: 'eef2ff e0e7ff c7d2fe a5b4fc 818cf8 6366f1 4f46e5 4338ca 3730a3 312e81', violeta: 'f5f3ff ede9fe ddd6fe c4b5fd a78bfa 8b5cf6 7c3aed 6d28d9 5b21b6 4c1d95', roxo: 'faf5ff f3e8ff e9d5ff d8b4fe c084fc a855f7 9333ea 7e22ce 6b21a8 581c87', azul: 'eff6ff dbeafe bfdbfe 93c5fd 60a5fa 3b82f6 2563eb 1d4ed8 1e40af 1e3a8a', cinza: 'f9fafb f3f4f6 e5e7eb d1d5db 9ca3af 6b7280 4b5563 374151 1f2937 111827', ardosia: 'f8fafc f1f5f9 e2e8f0 cbd5e1 94a3b8 64748b 475569 334155 1e293b 0f172a', zinco: 'fafafa f4f4f5 e4e4e7 d4d4d8 a1a1aa 71717a 52525b 3f3f46 27272a 18181b', vermelho: 'fef2f2 fee2e2 fecaca fca5a5 f87171 ef4444 dc2626 b91c1c 991b1b 7f1d1d', verde: 'f0fdf4 dcfce7 bbf7d0 86efac 4ade80 22c55e 16a34a 15803d 166534 14532d', esmeralda: 'ecfdf5 d1fae5 a7f3d0 6ee7b7 34d399 10b981 059669 047857 065f46 064e3b', ambar: 'fffbeb fef3c7 fde68a fcd34d fbbf24 f59e0b d97706 b45309 92400e 78350f' };
    const cores = new Set(); todos.forEach(e => { const s = cs(e); [s.color, s.backgroundColor].forEach(v => { const c = cor(v); if (c.a > .5) cores.add(hex(c)); }); });
    const achadas = {}; for (const [fam, lista] of Object.entries(TW)) { const h = lista.split(' ').filter(x => cores.has('#' + x)); if (h.length) achadas[fam] = h; }
    const totalTW = Object.values(achadas).flat().length;
    if (achadas.indigo || achadas.violeta || achadas.roxo) achar('ia-indigo', 'aviso', 'Índigo ou violeta da paleta padrão do Tailwind: a paleta que você reprovou como "muita cara de IA".', [...(achadas.indigo || []), ...(achadas.violeta || []), ...(achadas.roxo || [])].map(x => '#' + x));
    if (totalTW >= 5) achar('ia-paleta-padrao', 'aviso', `${totalTW} cores idênticas à paleta padrão do Tailwind: paleta sem decisão própria.`, Object.keys(achadas));
    const textoGrad = textos.filter(e => cs(e).webkitBackgroundClip === 'text' || cs(e).backgroundClip === 'text');
    if (textoGrad.length) achar('ia-texto-gradiente', 'aviso', 'Texto com gradiente.', textoGrad.map(e => curto(textoDe(e), 24)));
    const gradRoxo = todos.filter(e => /gradient/.test(cs(e).backgroundImage) && (cs(e).backgroundImage.match(/rgba?\([^)]+\)/g) || []).some(v => { const c = cor(v); return c.a > .3 && satura(c) > .3 && matiz(c) >= 230 && matiz(c) <= 300; }));
    if (gradRoxo.length) achar('ia-gradiente-roxo', 'aviso', 'Gradiente em tons de roxo ou azul-violeta.');
    const sobrancelhas = selecionar('h1,h2,h3,h4').filter(vis).filter(h => { const a = vizinhos(h).anterior; if (!a || !vis(a) || textoDe(a).length > 40) return false; const s = cs(a); return num(s.fontSize) <= 15 && (s.textTransform === 'uppercase') && num(s.letterSpacing) > .2; });
    if (sobrancelhas.length >= 2) achar('ia-sobrancelha', 'aviso', `${sobrancelhas.length} rótulos em caixa alta com tracking acima de títulos.`, sobrancelhas.map(h => curto(textoDe(vizinhos(h).anterior), 20)));
    const quadradoIcone = c => elementos.slice(inicio.get(c) + 1, fim.get(c)).some(q => { if (!q.matches('div,span,i,figure')) return false; const r = q.getBoundingClientRect(), s = cs(q); return r.width >= 28 && r.width <= 72 && Math.abs(r.width / r.height - 1) < .15 && num(s.borderTopLeftRadius) > 0 && cor(s.backgroundColor).a > .2 && busca(q, 'svg') && !textoDe(q).trim(); });
    const grades = todos.filter(p => filhos(p).length >= 3 && /grid|flex/.test(cs(p).display)).filter(p => { const f = filhos(p).filter(vis); if (f.length < 3) return false; const w = f[0].getBoundingClientRect().width; return f.every(c => Math.abs(c.getBoundingClientRect().width - w) < w * .06) && f.filter(quadradoIcone).length >= 3; });
    if (grades.length) achar('ia-cards-iguais', 'aviso', 'Grade de cartões iguais com ícone em quadradinho, título e texto: o layout mais repetido por gerador.');
    const cartao = e => { const s = cs(e); return num(s.borderTopLeftRadius) >= 8 && cor(s.backgroundColor).a > .9 && (s.boxShadow !== 'none' || num(s.borderTopWidth) >= 1) && e.getBoundingClientRect().height > 60; };
    const cartoes = todos.filter(cartao);
    const aninhados = cartoes.filter(c => { let p = pai(c); while (p) { if (cartoes.includes(p) && c.getBoundingClientRect().width > p.getBoundingClientRect().width * .4) return true; p = pai(p); } return false; });
    if (aninhados.length >= 2) achar('ia-cartao-em-cartao', 'aviso', `${aninhados.length} cartões dentro de cartões.`);
    const emoji = textos.filter(e => proximo(e, 'button,a,nav,h1,h2,h3') && /\p{Extended_Pictographic}/u.test(comTexto.get(e)) && !/^[\s✓✔✕×←→↑↓]+$/.test(comTexto.get(e)));
    if (emoji.length) achar('ia-emoji', 'aviso', 'Emoji fazendo papel de ícone em controle ou título.', emoji.map(e => curto(textoDe(e), 18)));
    const faiscas = selecionar('svg[class*="sparkle" i],[data-lucide*="sparkle" i],[class*="lucide-sparkle" i]').length;
    if (faiscas) achar('ia-faisca', 'aviso', `${faiscas} ícone(s) de faíscas: virou o símbolo de produto feito por IA.`);
    const bordaEsq = cartoes.filter(c => { const s = cs(c); return num(s.borderLeftWidth) >= 3 && num(s.borderRightWidth) <= 1 && satura(cor(s.borderLeftColor)) > .3; });
    if (bordaEsq.length >= 3) achar('ia-borda-esquerda', 'aviso', `${bordaEsq.length} cartões com borda colorida à esquerda.`);
    const cliches = textoPagina.match(/\b(transforme (seu|sua|a)|revolucion\w+|potencialize|sem complica[cç][aã]o|bem-vindo de volta|bem-vinda de volta|lorem ipsum|simples\. r[aá]pido|solu[cç][aã]o completa|pr[oó]ximo n[ií]vel|sua jornada|em um s[oó] lugar|seamless|supercharge|unleash|all-in-one|elevate your)\b/gi);
    if (cliches) achar('ia-texto-cliche', 'aviso', 'Frases de gerador no texto da tela.', cliches.map(c => c.toLowerCase()));

    // os looks de quem fugiu do índigo; ver references/marca/anti-generico.md
    const luz = c => { const m = Math.max(c.r, c.g, c.b) / 255, n = Math.min(c.r, c.g, c.b) / 255, l = (m + n) / 2; return { l, s: m === n ? 0 : (m - n) / (1 - Math.abs(2 * l - 1)) }; };
    const serifada = f => /(^|,\s*)"?serif/i.test(f) || /georgia|times|garamond|playfair|fraunces|cormorant|lora|newsreader|crimson|instrument serif|dm serif/i.test(f.split(',')[0]);
    const fundoDaPagina = [document.body, raiz].map(n => cor(cs(n).backgroundColor)).find(c => c.a > .9);
    const creme = fundoDaPagina && matiz(fundoDaPagina) >= 30 && matiz(fundoDaPagina) <= 60 && luz(fundoDaPagina).l >= .88 && luz(fundoDaPagina).l < .985 && luz(fundoDaPagina).s >= .15;
    const terracota = [...cores].some(h => { const c = cor(h), { l, s } = luz(c); return matiz(c) >= 8 && matiz(c) <= 28 && s >= .35 && s <= .85 && l >= .22 && l <= .7; });
    const titulo1 = selecionar('h1').find(vis);
    if (creme && terracota && titulo1 && serifada(cs(titulo1).fontFamily)) achar('ia-creme-terracota', 'aviso', 'Fundo creme, título com serifa e acento terracota: virou o padrão de quem foge do índigo.');
    const destaques = selecionar('h1,h2').filter(vis).filter(h => textoDe(h).trim().split(/\s+/).length >= 3 && filhos(h).some(f => f.matches('em,i,span,mark,strong,b') && textoDe(f).trim().split(/\s+/).length <= 2 && (cs(f).color !== cs(h).color || (cs(f).fontStyle === 'italic' && cs(h).fontStyle !== 'italic'))));
    if (destaques.length) achar('ia-palavra-destaque', 'aviso', 'Uma palavra do título em itálico ou em outra cor.', destaques.map(h => curto(textoDe(h), 28)));
    const enfeitesMono = textos.filter(e => /mono|consolas|courier|menlo|monaco|fira code|cascadia/i.test(cs(e).fontFamily.split(',')[0]) && !proximo(e, 'code,pre,kbd,samp,table,time,data') && !/^[\d\s.,:%/-]+$/.test((comTexto.get(e) || '').trim()));
    if (enfeitesMono.length >= 2) achar('ia-mono-enfeite', 'aviso', `${enfeitesMono.length} texto(s) em monoespaçada fora de código ou dado: enfeite de "técnico".`, enfeitesMono.map(e => curto(textoDe(e), 24)));
    const numeracao = textos.filter(e => /^0\d[.)]?$/.test((comTexto.get(e) || '').trim()));
    // identificador fora de ordem (guinchos 01, 03, 02) não é numeração: só conta corrida crescente de três
    const valores = numeracao.map(e => parseInt((comTexto.get(e) || '').trim(), 10));
    if (valores.some((v, i) => valores[i + 1] === v + 1 && valores[i + 2] === v + 2)) achar('ia-numeracao', 'aviso',`Numeração ${numeracao.slice(0, 3).map(e => textoDe(e).trim()).join(', ')}: só vale quando o conteúdo é mesmo uma sequência.`);
    const durasSombras = todos.filter(e => [...cs(e).boxShadow.matchAll(/\)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+0px/g)].some(m => Math.abs(+m[1]) >= 2 && Math.abs(+m[2]) >= 2));
    if (durasSombras.length) achar('ia-sombra-dura', 'aviso', `${durasSombras.length} elemento(s) com sombra dura deslocada, sem desfoque.`, durasSombras.map(e => curto(textoDe(e), 20)));
    const vidros = todos.filter(e => /blur/.test(cs(e).backdropFilter || cs(e).webkitBackdropFilter || '') && !/fixed|sticky/.test(cs(e).position) && !proximo(e, 'dialog,[role=dialog]'));
    if (vidros.length) achar('ia-vidro', 'aviso', `${vidros.length} painel(éis) de vidro e desfoque como decoração.`);
    const metricas = todos.filter(p => /grid|flex/.test(cs(p).display)).filter(p => { const f = filhos(p).filter(vis); return f.length >= 3 && f.every(c => { const n = filhos(c)[0]; return n && /\d/.test(textoDe(n)) && num(cs(n).fontSize) >= 40 && textoDe(c).trim().length <= 40; }); });
    if (metricas.length) achar('ia-metrica-heroi', 'aviso', 'Número enorme com rótulo pequeno, em série: o modelo pronto de "resultados". Número precisa ter fonte real.');
    const jornal = serifada(cs(document.body).fontFamily) && todos.some(p => /grid|flex/.test(cs(p).display) && num(cs(p).borderTopLeftRadius) === 0 && num(cs(p).borderTopWidth) >= 1 && num(cs(p).borderTopWidth) <= 1.5 && num(cs(p).borderBottomWidth) >= 1 && filhos(p).filter(c => num(cs(c).borderLeftWidth) >= 1 && num(cs(c).borderLeftWidth) <= 1.5).length >= 3);
    if (jornal) achar('ia-jornal', 'aviso', 'Serifa, fios finos e colunas de jornal, sem nada do assunto pedindo isso.');
    const pulsos = [...new Set(raizes.flatMap(r => r.getAnimations?.() || []))].filter(a => { const t = a.effect?.getTiming?.(), alvo = a.effect?.target; if (!inicio.has(alvo) || !t || t.iterations !== Infinity) return false; const r = alvo.getBoundingClientRect(); return r.width > 0 && r.width <= 16 && r.height <= 16 && !textoDe(alvo).trim() && !proximo(alvo, '[role=progressbar],[aria-busy=true]'); });
    if (pulsos.length) achar('ia-pulso', 'aviso', `${pulsos.length} ponto(s) pulsando sem parar: se não indica um estado real, é enfeite.`);
    const pontosMedios = textos.filter(e => ((comTexto.get(e) || '').match(/\s[·•]\s/g) || []).length >= 2);
    if (pontosMedios.length) achar('ia-pontos-medios', 'aviso', 'Linha de metadados separada por pontos médios.', pontosMedios.map(e => curto(textoDe(e), 28)));
    const setas = interativos.filter(e => /(\s|^)(→|->|⟶|↗)\s*$/.test(textoVisivel(e)));
    if (setas.length) achar('ia-seta', 'aviso', `${setas.length} botão(ões) ou link(s) com seta no fim do texto.`, setas.map(e => curto(textoVisivel(e), 24)));
    const efeito = textoPagina.match(/\b(n[aã]o [eé] (s[oó]|apenas) [^.!?\n]{1,60}[,:;—-]\s*[eé]?|mais (do )?que (um|uma) [^.!?\n]{1,40}[:,]|n[aã]o (s[oó]|apenas) [^.!?\n]{1,60}, mas|not just [^.!?\n]{1,60})/gi);
    if (efeito) achar('ia-frase-de-efeito', 'aviso', 'Frase de efeito em negativa: "não é só X, é Y".', efeito.map(c => curto(c, 32)));
  }

  const raios = {}; todos.forEach(e => { const v = cs(e).borderTopLeftRadius; if (v !== '0px') raios[v] = (raios[v] || 0) + 1; });
  return {
    url: location.href, tamanho: `${innerWidth}x${innerHeight}`, papel, achados, links,
    medidas: { fontes: familias.slice(0, 4).map(f => f[0]), tamanhosDeFonte: tamanhos, palavrasNaDobra: palavrasDobra, raios, sombras: new Set(todos.map(e => cs(e).boxShadow).filter(v => v !== 'none')).size, camadasFixasPx: coberto, alvos: interativos.length, espacoUtil: medirEspacoUtil(true, todos), primeiraTarefa: medirPrioridade() },
  };
})()
