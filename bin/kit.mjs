#!/usr/bin/env node
// CLI do kit: instalar num projeto, atualizar, diagnosticar, verificar telas, calcular contraste, coletar correções e empacotar.
// Sem dependências. Uso: node bin/kit.mjs ajuda
import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative, sep } from 'node:path';
import { homedir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NOME = 'kit-frontend';
const origem = join(raiz, 'skill', NOME);
const versao = /version:\s*"([^"]+)"/.exec(readFileSync(join(origem, 'SKILL.md'), 'utf8'))?.[1] ?? '0.0.0';
const [comando = 'ajuda', ...resto] = process.argv.slice(2);
const opcao = n => { const i = resto.indexOf(n); if (i < 0) return null; const v = resto[i + 1]; resto.splice(i, 2); return v; };
const marca = n => { const i = resto.indexOf(n); if (i < 0) return false; resto.splice(i, 1); return true; };
const escrever = (c, t) => { mkdirSync(dirname(c), { recursive: true }); writeFileSync(c, t); };
const INICIO = `<!-- ${NOME}:inicio -->`, FIM = `<!-- ${NOME}:fim -->`;

// Aviso curto para os arquivos de instrução que cada agente lê sempre
const aviso = caminho => `${INICIO}
## Frontend

Para qualquer trabalho de interface (tela, página, componente, visual, UI, UX), siga \`${caminho}/SKILL.md\` antes de escrever código. Ele define o processo, os portões de aprovação, o gosto do dono e a verificação obrigatória. \`design/correcoes.md\` e \`DESIGN.md\` deste projeto prevalecem sobre ele, menos no piso de acessibilidade.
${FIM}
`;
// Skill mínima para agentes que só procuram na própria pasta: aponta para a cópia única
const descricao = /description:\s*(.+)/.exec(readFileSync(join(origem, 'SKILL.md'), 'utf8'))[1];
const ponte = caminho => `---\nname: ${NOME}\ndescription: ${descricao}\n---\n\nLeia e siga \`${caminho}/SKILL.md\`. Os caminhos citados lá são relativos a essa pasta.\n`;

// Onde cada agente procura. pasta: sinal de que o agente é usado no projeto.
const PONTES_PROJETO = [
  { agente: 'claude', sempre: true, skill: `.claude/skills/${NOME}/SKILL.md`, instrucao: 'CLAUDE.md' },
  { agente: 'cursor', pasta: '.cursor', skill: `.cursor/skills/${NOME}/SKILL.md`, regra: { arquivo: `.cursor/rules/${NOME}.mdc`, cabecalho: `---\ndescription: Trabalho de frontend, UI e UX\nglobs: ["**/*.{tsx,jsx,vue,svelte,astro,html,css,scss}"]\nalwaysApply: false\n---\n\n` } },
  { agente: 'copilot', pasta: '.github', skill: `.github/skills/${NOME}/SKILL.md`, instrucao: '.github/copilot-instructions.md' },
  { agente: 'gemini', pasta: '.gemini', skill: `.gemini/skills/${NOME}/SKILL.md` },
  { agente: 'windsurf', pasta: '.windsurf', regra: { arquivo: `.windsurf/rules/${NOME}.md`, cabecalho: '' } },
  { agente: 'cline', pasta: '.clinerules', regra: { arquivo: `.clinerules/${NOME}.md`, cabecalho: '' } },
];
const PONTES_GLOBAIS = ['.claude/skills', '.codex/skills', '.gemini/skills', '.copilot/skills', '.cursor/skills'];

function comBloco(arquivo, bloco, cabecalho = '') {
  if (!existsSync(arquivo)) { escrever(arquivo, cabecalho + bloco); return 'criado'; }
  const atual = readFileSync(arquivo, 'utf8');
  if (atual.includes(INICIO)) {
    const novo = atual.replace(new RegExp(`${INICIO}[\\s\\S]*?${FIM}\\r?\\n?`), bloco);
    if (novo === atual) return 'igual';
    writeFileSync(arquivo, novo); return 'atualizado';
  }
  writeFileSync(arquivo, atual.replace(/\s*$/, '\n\n') + bloco);
  return 'acrescentado';
}

function copiarSkill(destino) {
  rmSync(destino, { recursive: true, force: true });
  cpSync(origem, destino, { recursive: true });
  escrever(join(destino, '.kit.json'), JSON.stringify({ versao, origem: raiz, instalado: new Date().toISOString().slice(0, 10) }, null, 2) + '\n');
}

function instalar() {
  const global = marca('--global');
  const pedidos = opcao('--agentes');
  const inicio = opcao('--home') || homedir();
  if (global) {
    const canonica = join(inicio, '.agents', 'skills', NOME);
    copiarSkill(canonica);
    console.log(`  skill em ${canonica}`);
    for (const p of PONTES_GLOBAIS) { escrever(join(inicio, p, NOME, 'SKILL.md'), ponte(canonica.split(sep).join('/'))); console.log(`  ponte em ${join(p, NOME)}`); }
    console.log(`\nInstalado para todos os projetos desta máquina (versão ${versao}).`);
    return;
  }
  const destino = resolve(opcao('--destino') || resto[0] || '.');
  if (!existsSync(destino) || !statSync(destino).isDirectory()) { console.error(`Pasta não existe: ${destino}`); process.exit(2); }
  const relativa = `.agents/skills/${NOME}`;
  copiarSkill(join(destino, relativa));
  console.log(`  skill em ${relativa}`);
  console.log(`  AGENTS.md: ${comBloco(join(destino, 'AGENTS.md'), aviso(relativa))}`);
  const todos = pedidos === 'todos', lista = pedidos && !todos ? pedidos.split(',') : null;
  for (const p of PONTES_PROJETO) {
    const quer = lista ? lista.includes(p.agente) : todos || p.sempre || existsSync(join(destino, p.pasta));
    if (!quer) continue;
    if (p.skill) { escrever(join(destino, p.skill), ponte(relativa)); console.log(`  ${p.agente}: ${p.skill}`); }
    if (p.instrucao) console.log(`  ${p.agente}: ${p.instrucao} ${comBloco(join(destino, p.instrucao), aviso(relativa))}`);
    if (p.regra) console.log(`  ${p.agente}: ${p.regra.arquivo} ${comBloco(join(destino, p.regra.arquivo), aviso(relativa), p.regra.cabecalho)}`);
  }
  // o que é do projeto nunca é sobrescrito
  const correcoes = join(destino, 'design', 'correcoes.md');
  if (!existsSync(correcoes)) { escrever(correcoes, readFileSync(join(origem, 'assets', 'modelos', 'correcoes.md'), 'utf8')); console.log('  design/correcoes.md criado'); }
  const ignorar = join(destino, '.gitignore');
  if (existsSync(ignorar) && !readFileSync(ignorar, 'utf8').includes('design/verificacao')) { writeFileSync(ignorar, readFileSync(ignorar, 'utf8').replace(/\s*$/, '\n') + '\n# capturas do verificador\ndesign/verificacao/\n'); console.log('  .gitignore: design/verificacao/'); }
  console.log(`\nInstalado (versão ${versao}). Peça ao agente qualquer tarefa de frontend; ele começa por ${relativa}/SKILL.md.`);
}

function acharNavegador() {
  const candidatos = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    `${homedir()}/.cache/ms-playwright/chromium/chrome-linux/chrome`];
  const achado = candidatos.find(c => c && existsSync(c));
  if (achado || process.platform === 'win32') return achado || null;
  for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
    const r = spawnSync('which', [n], { encoding: 'utf8' });
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
  }
  return null;
}

// O que falta nesta máquina para os scripts, e onde o kit está instalado
function diagnostico() {
  const projeto = resolve(resto[0] || '.');
  let faltas = 0;
  const linha = (bom, texto, dica) => { console.log(`  ${bom ? 'ok   ' : 'falta'} ${texto}`); if (!bom) { faltas++; if (dica) console.log(`        ${dica}`); } };
  const nota = texto => console.log(`  nota  ${texto}`);
  const wsl = process.platform === 'linux' && existsSync('/proc/version') && /microsoft/i.test(readFileSync('/proc/version', 'utf8'));
  console.log(`kit-frontend ${versao}, ${process.platform}${wsl ? ' (WSL)' : ''}\n`);
  linha(+process.versions.node.split('.')[0] >= 22, `Node ${process.versions.node} (pede 22 ou mais novo)`, 'Instale o Node 22 ou mais novo.');
  const nav = acharNavegador();
  linha(!!nav, nav ? `navegador: ${nav}` : 'navegador: Chrome, Edge ou Chromium',
    wsl ? 'No WSL, rode o kit com o Node do Windows, que acha o Chrome do Windows: "/mnt/c/Program Files/nodejs/node.exe" <kit>/bin/kit.mjs <comando>.' : 'Instale o Chrome ou defina CHROME_PATH. Sem navegador, cole scripts/tela.js no console.');
  const pythons = ['python3', 'python', 'py'].map(p => [p, spawnSync(p, ['-c', 'import fontTools, brotli'], { encoding: 'utf8' })]).filter(([, r]) => !r.error && !/Microsoft Store/i.test(r.stderr || ''));
  const comFontes = pythons.find(([, r]) => r.status === 0);
  linha(!!comFontes, comFontes ? `Python com fonttools e brotli (${comFontes[0]}), para scripts/logotipo.py` : pythons.length ? `Python sem fonttools ou brotli (${pythons.map(([p]) => p).join(', ')})` : 'Python 3, para scripts/logotipo.py', 'pip install fonttools brotli');
  const instalado = pasta => { const k = join(pasta, '.agents', 'skills', NOME, '.kit.json'); return existsSync(k) ? JSON.parse(readFileSync(k, 'utf8')).versao : existsSync(join(pasta, '.agents', 'skills', NOME, 'SKILL.md')) ? '?' : null; };
  const vp = instalado(projeto), vg = instalado(homedir());
  if (vp) nota(`instalado em ${projeto}, versão ${vp}${vp !== versao ? `: rode atualizar para a ${versao}` : ''}`);
  else nota(`não instalado em ${projeto}: o agente do projeto não acha o kit. Rode node ${join(raiz, 'bin', 'kit.mjs').split(sep).join('/')} instalar ${projeto.split(sep).join('/')}`);
  nota(vg ? `instalado para esta conta (${homedir()}), versão ${vg}` : `sem instalação global em ${homedir()}`);
  if (wsl) nota('WSL e Windows têm pastas de usuário diferentes: --global de um lado não vale no outro. Instale nos dois, ou use --home para apontar a outra pasta.');
  console.log(faltas ? `\n${faltas} item(ns) faltando: os scripts que dependem deles não rodam aqui.` : '\nTudo pronto para os scripts do kit.');
  process.exit(faltas ? 1 : 0);
}

function delegar(script) {
  const r = spawnSync(process.execPath, [join(origem, 'scripts', script), ...resto], { stdio: 'inherit' });
  process.exit(r.status ?? 2);
}

function coletar() {
  const projeto = resolve(resto[0] || '.');
  const arquivo = join(projeto, 'design', 'correcoes.md');
  if (!existsSync(arquivo)) { console.error(`Não achei ${arquivo}`); process.exit(2); }
  const nome = projeto.split(sep).pop();
  const novas = readFileSync(arquivo, 'utf8').split(/\r?\n/).filter(l => /^- \d{4}-\d{2}-\d{2} \|/.test(l));
  const destino = join(origem, 'references', 'gosto', 'correcoes-coletadas.md');
  const atual = readFileSync(destino, 'utf8');
  const inedita = novas.filter(l => !atual.includes(l.slice(2)));
  if (inedita.length) writeFileSync(destino, atual.replace(/\s*$/, '\n') + inedita.map(l => `${l} | origem: ${nome}`).join('\n') + '\n');
  console.log(`${inedita.length} correção(ões) nova(s) de ${nome}; ${novas.length - inedita.length} já estavam. Instale de novo nos projetos para que recebam.`);
}

// Divide cada PRD em arquivos por seção: o agente carrega só o que a tarefa pede
function gerarEstilos() {
  const saida = join(origem, 'estilos');
  rmSync(saida, { recursive: true, force: true });
  const tokens = t => Math.round(t.length / 3.4);
  const slug = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44) || 'secao';
  for (const s of readdirSync(join(raiz, 'prds'), { withFileTypes: true }).filter(i => i.isDirectory()).map(i => i.name)) {
    const texto = readFileSync(join(raiz, 'prds', s, 'prd.md'), 'utf8').replace(/\r\n/g, '\n');
    const corpo = texto.replace(/^---\n[\s\S]*?\n---\n/, '');
    const partes = []; let atual = { titulo: 'Abertura', linhas: [] }, cerca = false;
    for (const l of corpo.split('\n')) {
      if (/^(```|~~~)/.test(l)) cerca = !cerca;
      if (!cerca && /^#{2,4} /.test(l) && (l.startsWith('## ') || tokens(atual.linhas.join('\n')) > 700)) { partes.push(atual); atual = { titulo: l.replace(/^#+\s*/, ''), linhas: [] }; }
      atual.linhas.push(l);
    }
    partes.push(atual);
    const pasta = join(saida, s); mkdirSync(pasta, { recursive: true });
    const indice = [`# Índice do estilo ${s}`, '', 'Gerado de `prds/' + s + '/prd.md` por `kit empacotar`. Não edite aqui. Abra só o que a tarefa pede e confira as ressalvas em `references/recursos/estilos.md`.', '', '| Seção | Arquivo | Tokens |', '| --- | --- | --- |'];
    partes.filter(p => p.linhas.join('').trim()).forEach((p, i) => {
      const nome = `${String(i).padStart(2, '0')}-${slug(p.titulo)}.md`, t = p.linhas.join('\n').trim() + '\n';
      writeFileSync(join(pasta, nome), t);
      indice.push(`| ${p.titulo.replace(/\|/g, '/')} | \`${nome}\` | ${tokens(t)} |`);
    });
    const ex = join(raiz, 'prds', s, 'exemplos');
    const htmls = readdirSync(ex).filter(n => n.endsWith('.html'));
    mkdirSync(join(pasta, 'exemplos'), { recursive: true });
    htmls.forEach(n => cpSync(join(ex, n), join(pasta, 'exemplos', n)));
    indice.push('', `Exemplos em HTML: ${htmls.map(n => '`exemplos/' + n + '`').join(', ')}. Eles mostram estrutura; foram medidos e têm falhas conhecidas (ver \`references/recursos/estilos.md\`).`, '');
    writeFileSync(join(pasta, 'indice.md'), indice.join('\n'));
  }
}

// Um arquivo único para LLM sem acesso a arquivos, e um índice para quem lê da web
function empacotar() {
  gerarEstilos();
  const dist = join(raiz, 'dist'); mkdirSync(dist, { recursive: true });
  const ler = n => readFileSync(join(origem, n), 'utf8').replace(/\r\n/g, '\n');
  const lerParaPrompt = n => {
    const texto = ler(n);
    const compacto = texto.match(/<!-- prompt-unico:inicio -->([\s\S]*?)<!-- prompt-unico:fim -->/);
    return compacto ? compacto[1].trim() : texto;
  };
  const skill = ler('SKILL.md').replace(/^---\n[\s\S]*?\n---\n/, '');
  const todasRefs = readdirSync(join(origem, 'references'), { recursive: true }).map(n => String(n).split(sep).join('/')).filter(n => n.endsWith('.md')).sort();
  const refs = todasRefs.filter(n => n !== 'recursos/estilos.md' && n !== 'gosto/correcoes-coletadas.md').sort((a, b) => (a === 'gosto/perfil.md' ? -1 : b === 'gosto/perfil.md' ? 1 : a.localeCompare(b)));
  const blocos = [`# Kit de frontend (versão ${versao}): prompt único`, '', 'Cole este arquivo numa conversa com qualquer LLM. As referências de uso estão incluídas abaixo, com sínteses dos estudos e do repertório de composição. Os textos completos, os estilos de partida e os scripts ficam no repositório. Sem acesso a arquivos ou terminal, entregue o HTML e os comandos e relate os limites da verificação.', '', skill, ...refs.map(n => `\n---\n\n<!-- references/${n} -->\n\n${lerParaPrompt('references/' + n)}`), `\n---\n\n<!-- assets/modelos/design.md -->\n\n\`\`\`markdown\n${ler('assets/modelos/design.md')}\`\`\`\n`, `\n<!-- assets/modelos/produto.md -->\n\n\`\`\`markdown\n${ler('assets/modelos/produto.md')}\`\`\`\n`, `\n<!-- assets/modelos/marca.md -->\n\n\`\`\`markdown\n${ler('assets/modelos/marca.md')}\`\`\`\n`];
  const unico = blocos.join('\n');
  writeFileSync(join(dist, 'prompt-unico.md'), unico);
  const ll = [`# Kit de frontend`, '', '> Identidade própria, padrões de mercado e acessibilidade verificada para agentes que criam frontend.', '', '## Comece aqui', '- [SKILL.md](../skill/kit-frontend/SKILL.md): processo e portões', '- [Prompt único](prompt-unico.md): tudo em um arquivo, para LLM sem acesso a arquivos', '', '## Referências', ...todasRefs.map(n => `- [${n}](../skill/kit-frontend/references/${n})`), ''];
  writeFileSync(join(dist, 'llms.txt'), ll.join('\n'));
  console.log(`estilos gerados em ${relative(raiz, join(origem, 'estilos'))}; dist/prompt-unico.md com cerca de ${Math.round(unico.length / 3.4 / 1000)} mil tokens`);
}

const AJUDA = `kit-frontend ${versao}

  diagnostico [pasta]         mostra o que falta na máquina (Node, navegador, Python) e onde o kit está instalado
  instalar [pasta]            instala no projeto (padrão: pasta atual)
      --agentes claude,cursor,copilot,gemini,windsurf,cline | todos
      --global                instala para todos os projetos desta máquina
  atualizar [pasta]           igual a instalar; nunca toca em DESIGN.md, PRODUTO.md nem design/correcoes.md
  verificar <url|arquivo>     audita telas em 4 tamanhos e sai com 1 se houver falha
      --publicos a,b          ajusta o rigor para os públicos informados
      --axe arquivo.js        inclui a verificação com a cópia local do axe-core
      --celular-curto         inclui 369 × 670 px e mede onde a tarefa começa
      --extremos              simula textos longos e mede perdas de espaço, cortes e rolagem
  contraste <a> <b>           razão entre duas cores; ou contraste DESIGN.md
  marca [pasta]               confere se MARCA.md e design/marca/ estão completos
  paleta <cor>                gera paleta completa com contraste calculado; --tema, --harmonia, --evitar, --css
  estudio-3d <cena.html>      renderiza PNG e WebP no navegador com WebGPU. Veja --ajuda
  referencia <url|arquivo>    mede fontes, escala, cores e raios de páginas de que a pessoa gosta
  direcoes <pasta|arquivos>   compara as direções visuais; sai com 1 se duas forem quase iguais
  escolha [pasta]             prepara a escolha da direção por um agente novo, às cegas; sai com 1 se faltar ideias.md
  prancha [pasta]             junta as direções num HTML e num PDF para o dono decidir; rode depois de verificar
  prancha-marca <pasta|svg>   mostra logos e ícones de 16 a 96 px, claro, escuro, uma cor e como ícone; --nome, --claro, --escuro
  tokens <pasta|arquivos>     confere se as cores e as fontes do código estão no DESIGN.md; sai com 1 se houver desvio
  coletar <pasta>             traz as correções de um projeto para o kit
  empacotar                   gera estilos/ por seção e dist/prompt-unico.md
`;
switch (comando) {
  case 'instalar': case 'atualizar': instalar(); break;
  case 'diagnostico': diagnostico(); break;
  case 'verificar': delegar('verificar.mjs'); break;
  case 'contraste': delegar('contraste.mjs'); break;
  case 'marca': delegar('conferir-marca.mjs'); break;
  case 'paleta': delegar('paleta.mjs'); break;
  case 'estudio-3d': delegar('estudio-3d.mjs'); break;
  case 'referencia': delegar('medir-referencia.mjs'); break;
  case 'direcoes': delegar('comparar-direcoes.mjs'); break;
  case 'escolha': delegar('escolha-cega.mjs'); break;
  case 'prancha': delegar('prancha.mjs'); break;
  case 'prancha-marca': delegar('prancha-marca.mjs'); break;
  case 'tokens': delegar('conferir-tokens.mjs'); break;
  case 'coletar': coletar(); break;
  case 'empacotar': empacotar(); break;
  default: console.log(AJUDA);
}
