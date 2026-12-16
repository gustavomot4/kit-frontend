// Executada no navegador pelo verificar.mjs. Uma única rodada síncrona, com
// os mesmos elementos e estilos. Nenhum valor de campo ou atributo é escrito.
export function ensaiarExtremos({ textosDe, pai, proximo, vis, medirEspacoUtil }, base) {
  const exemplos = {
    nome: 'Maria Aparecida de Albuquerque Cavalcanti',
    cargo: 'Coordenadora regional de atendimento e relacionamento com a comunidade',
    menu: 'Acompanhamento de solicitações e pendências',
    texto: 'Solicitação encaminhada para a equipe responsável pelo atendimento e pela revisão dos documentos enviados pelo solicitante.',
    codigo: 'PROTOCOLO202612150000000018934567890ABCDEF',
  };
  const ignorar = 'form, input, select, textarea, option, [contenteditable], [role=textbox], [aria-live], [role=status], [role=alert], [aria-hidden=true], svg, pre, code, [data-kit-extremo="ignorar"]';
  const tipoDe = e => {
    const marca = proximo(e, '[data-kit-extremo]');
    if (marca) return Object.hasOwn(exemplos, marca.dataset.kitExtremo) ? marca.dataset.kitExtremo : null;
    const campo = [e.getAttribute('itemprop'), e.getAttribute('data-testid'), e.id, e.className]
      .join(' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z]+/);
    if (campo.some(t => ['nome', 'name'].includes(t))) return 'nome';
    if (campo.some(t => ['cargo', 'role', 'funcao', 'jobtitle'].includes(t))) return 'cargo';
    if (proximo(e, 'nav,[role=navigation],[role=menu]') && proximo(e, 'a,button,[role=menuitem]')) return 'menu';
    if (e.matches('td,th,[role=cell],[role=gridcell]')) return 'texto';
    return null;
  };
  const porTipo = {}, alvos = [];
  // Limita a amostra por categoria para uma tabela grande não esconder o menu.
  for (const [e, nos] of textosDe) {
    if (proximo(e, ignorar) || e.isContentEditable) continue;
    const tipo = tipoDe(e);
    if (!tipo || (porTipo[tipo] || 0) >= 24 || !vis(e)) continue;
    const no = nos.find(n => /\p{L}/u.test(n.data) || tipo === 'codigo');
    if (!no || no.data.trim().length >= exemplos[tipo].length) continue;
    alvos.push({ e, no, tipo, original: no.data });
    porTipo[tipo] = (porTipo[tipo] || 0) + 1;
  }

  const caixas = new Map();
  for (const { e, tipo } of alvos) {
    for (let n = e; n && n !== document.body && !caixas.has(n); n = pai(n)) caixas.set(n, tipo);
  }
  const cortes = () => {
    const recortados = new Set();
    for (const e of caixas.keys()) {
      const s = getComputedStyle(e);
      if (s.textOverflow === 'ellipsis' || parseInt(s.webkitLineClamp) > 0) continue;
      const corta = v => v === 'hidden' || v === 'clip';
      if ((corta(s.overflowX) && e.scrollWidth > e.clientWidth + 2) ||
          (corta(s.overflowY) && e.scrollHeight > e.clientHeight + 2)) recortados.add(e);
    }
    return recortados;
  };
  const excesso = () => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const antes = cortes(), largura = excesso();
  const medidas = { amostras: alvos.length, porTipo, cortes: 0, rolagemExtraPx: 0, perdasMenu: [] };
  const problemas = [];
  if (!alvos.length) return { medidas, problemas };
  try {
    for (const { no, tipo, original } of alvos) no.data = original.replace(/\S[\s\S]*\S|\S/u, exemplos[tipo]);
    for (const e of cortes()) {
      if (antes.has(e)) continue;
      medidas.cortes++;
      const classe = [...e.classList].find(c => /^[a-z][\w-]{0,45}$/i.test(c));
      problemas.push(caixas.get(e) + ' em ' + e.localName + (classe ? '.' + classe : '') + ' ficou cortado');
    }
    medidas.rolagemExtraPx = Math.max(0, excesso() - largura);
    if (medidas.rolagemExtraPx > 2) problemas.push('A página ganhou ' + medidas.rolagemExtraPx + ' px de rolagem horizontal');
    if (base.menus.length) {
      const atual = medirEspacoUtil(false);
      base.menus.forEach((menu, i) => {
        const depois = atual.menus[i];
        if (!depois || menu.destinosPx - depois.destinosPx < Math.max(44, 0.15 * menu.destinosPx)) return;
        medidas.perdasMenu.push({ antesPx: menu.destinosPx, depoisPx: depois.destinosPx });
        problemas.push('Menu ' + (i + 1) + ' passou de ' + menu.destinosPx + ' para ' + depois.destinosPx + ' px para os destinos');
      });
    }
    return { medidas, problemas };
  } finally {
    for (const { no, original } of alvos) no.data = original;
  }
}
