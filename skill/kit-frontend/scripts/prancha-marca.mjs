#!/usr/bin/env node
// Prancha de marca: cada logo ou ícone em SVG do tamanho de aba ao de cartaz, em fundo claro, escuro e em uma cor,
// recortado como ícone de aplicativo e na barra do app. Gera um HTML e a captura em PNG, para olhar antes de mostrar.
// Uso: node prancha-marca.mjs <pasta|arquivo.svg ...> [--nome "Nome"] [--claro "#ffffff"] [--escuro "#141414"] [--saida <pasta>/prancha-marca]
// Saída: 0 gerou sem falha; 1 gerou, com falha em algum SVG; 2 entrada inválida ou sem navegador para a captura.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve, basename, dirname } from 'node:path';
import { tmpdir, homedir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { lerCor } from './contraste.mjs';

const USO = 'Uso: prancha-marca.mjs <pasta|arquivo.svg ...> [--nome "Nome"] [--claro "#ffffff"] [--escuro "#141414"] [--saida <pasta>/prancha-marca]';
const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) { console.log(USO); process.exit(0); }
const valor = n => { const i = args.indexOf(n); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const nome = valor('--nome') || '';
const claro = valor('--claro') || '#ffffff', escuro = valor('--escuro') || '#141414';
const saidaPedida = valor('--saida');
const estranha = args.find(a => a.startsWith('-'));
if (estranha) { console.error(`Opção desconhecida: ${estranha}\n${USO}`); process.exit(2); }
if (!lerCor(claro) || !lerCor(escuro)) { console.error(`Cor inválida em --claro ou --escuro.\n${USO}`); process.exit(2); }
if (!args.length) { console.error(USO); process.exit(2); }

const arquivos = [];
for (const a of args.map(x => resolve(x))) {
  if (!existsSync(a)) { console.error(`Não achei ${a}.`); process.exit(2); }
  if (statSync(a).isDirectory()) arquivos.push(...readdirSync(a).filter(n => n.toLowerCase().endsWith('.svg')).sort().map(n => join(a, n)));
  else if (a.toLowerCase().endsWith('.svg')) arquivos.push(a);
}
if (!arquivos.length) { console.error(`Nenhum SVG em ${args.join(', ')}.`); process.exit(2); }
const primeiro = resolve(args[0]);
const saida = resolve(saidaPedida || join(statSync(primeiro).isDirectory() ? primeiro : dirname(primeiro), 'prancha-marca'));

const esc = t => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const TAMANHOS = [16, 24, 32, 48, 96];

// O que se confere só lendo o arquivo. O resto é com o olho, na imagem.
function conferir(texto) {
  const falhas = [], avisos = [];
  const vb = /viewBox\s*=\s*["']\s*([-\d.]+)[\s,]+([-\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(texto);
  if (!vb) falhas.push('Sem viewBox: o desenho não acompanha o tamanho do lugar.');
  if (/<text[\s>]/.test(texto)) falhas.push('Texto em <text>: depende da fonte instalada. Converta em curvas com scripts/logotipo.py.');
  if (/<image[\s>]/.test(texto)) avisos.push('Imagem dentro do SVG: o logo precisa ser vetor para não borrar.');
  const [w, h] = vb ? [+vb[3], +vb[4]] : [0, 0];
  const quadrado = vb && Math.abs(w - h) <= Math.max(w, h) * .005;
  const cheio = v => new RegExp(`(?<![\\w-])${v}\\s*=\\s*["'](100%|${v === 'width' ? w : h}(\\.0+)?)["']`);
  const fundo = vb && [...texto.matchAll(/<rect\b[^>]*>/g)].some(m => cheio('width').test(m[0]) && cheio('height').test(m[0]) && !/\b[xy]\s*=\s*["']-?[1-9]/.test(m[0]));
  if (fundo) avisos.push('Fundo quadrado: serve para ícone de aplicativo e de aba. Na barra, no cabeçalho e em uma cor, use o símbolo sem fundo, senão vira um bloco (G17).');
  return { falhas, avisos, quadrado, largo: vb && w > h * 1.6 };
}

const opcoes = arquivos.map(a => {
  const texto = readFileSync(a, 'utf8');
  return { arquivo: basename(a), url: `data:image/svg+xml;base64,${Buffer.from(texto).toString('base64')}`, ...conferir(texto) };
});
const gerais = [];
if (/[1lI|]/.test(nome)) gerais.push(`"${nome}" tem 1, l ou I: confira com 24 px se cada um se distingue na fonte do logotipo.`);
if (/[0O]/.test(nome)) gerais.push(`"${nome}" tem 0 ou O: confira com 24 px se os dois se distinguem.`);

const faixa = (o, fundo, filtro) => `<div class="faixa" style="background:${fundo}">${TAMANHOS.map(z => `<figure><img src="${o.url}" style="height:${z}px${filtro ? `;filter:${filtro}` : ''}" alt=""><figcaption>${z} px</figcaption></figure>`).join('')}</div>`;
const secoes = opcoes.map(o => `<section class="opcao">
  <h2>${esc(o.arquivo)}</h2>
  ${[...o.falhas.map(f => `<p class="falha">Falha: ${esc(f)}</p>`), ...o.avisos.map(f => `<p class="aviso">Aviso: ${esc(f)}</p>`)].join('\n  ')}
  <h3>Fundo claro e fundo escuro</h3>
  ${faixa(o, claro)}
  ${faixa(o, escuro)}
  <h3>Uma cor: alto contraste, carimbo e bordado</h3>
  ${faixa(o, '#ffffff', 'brightness(0)')}
  ${faixa(o, '#000000', 'brightness(0) invert(1)')}
  ${o.quadrado ? `<h3>Como ícone de aplicativo</h3>
  <div class="faixa icones" style="background:${claro}">
    <figure><span class="zona"><img src="${o.url}" alt=""></span><figcaption>Área segura: o essencial dentro do círculo</figcaption></figure>
    <figure><span class="corte circulo"><img src="${o.url}" alt=""></span><figcaption>Recorte em círculo</figcaption></figure>
    <figure><span class="corte arredondado"><img src="${o.url}" alt=""></span><figcaption>Recorte arredondado</figcaption></figure>
    <figure><span class="tela"><img src="${o.url}" alt=""><b>${esc(nome || 'Nome')}</b></span><figcaption>Na tela do celular</figcaption></figure>
  </div>` : ''}
  <h3>Na barra do aplicativo</h3>
  <div class="barra" style="background:${claro}"><img src="${o.url}" alt="">${nome && !o.largo ? `<span>${esc(nome)}</span>` : ''}<em>Início · Buscar · Perfil</em></div>
</section>`).join('\n');

const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Prancha de marca${nome ? `: ${esc(nome)}` : ''}</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; padding: 28px 32px; background: #f2f2f2; color: #1a1a1a; font: 400 16px/1.45 system-ui, sans-serif; }
h1 { font-size: 30px; margin: 0 0 6px; } h2 { font-size: 22px; margin: 0 0 8px; } h3 { font-size: 15px; margin: 18px 0 6px; color: #444; }
.gerais { margin: 0 0 20px; }
.opcao { background: #fff; border: 1px solid #d6d6d6; border-radius: 14px; padding: 20px 22px; margin: 0 0 22px; }
.falha { color: #a4161a; font-weight: 700; margin: 4px 0; } .aviso { color: #7a4a00; margin: 4px 0; }
.faixa { display: flex; align-items: flex-end; gap: 28px; padding: 18px 20px; border-radius: 10px; margin: 0 0 6px; flex-wrap: wrap; }
figure { margin: 0; text-align: center; } figure img { display: block; width: auto; margin: 0 auto; }
figcaption { font-size: 12px; margin-top: 6px; color: #666; }
[style*="#000000"] figcaption, .faixa[style*="${escuro}"] figcaption { color: #bbb; }
.icones { align-items: flex-start; }
.zona, .corte, .tela { position: relative; display: block; width: 112px; height: 112px; margin: 0 auto; }
.zona img, .corte img { width: 112px; height: 112px; }
.zona::after { content: ""; position: absolute; inset: 11.2px; border: 2px dashed #e0006a; border-radius: 50%; }
.corte { overflow: hidden; } .circulo { border-radius: 50%; } .arredondado { border-radius: 24px; }
.tela { width: 132px; height: 112px; background: linear-gradient(160deg, #3b4a6b, #1c2333); border-radius: 14px; padding-top: 14px; }
.tela img { width: 58px; height: 58px; border-radius: 14px; }
.tela b { display: block; color: #fff; font-size: 12px; font-weight: 500; margin-top: 6px; }
.barra { display: flex; align-items: center; gap: 10px; padding: 12px 18px; border: 1px solid #ddd; border-radius: 10px; }
.barra img { height: 28px; width: auto; } .barra span { font-weight: 700; font-size: 20px; } .barra em { margin-left: auto; font-style: normal; font-size: 14px; color: #555; }
</style></head>
<body>
<h1>Prancha de marca${nome ? `: ${esc(nome)}` : ''}</h1>
${gerais.length ? `<div class="gerais">${gerais.map(g => `<p class="aviso">Aviso: ${esc(g)}</p>`).join('')}</div>` : ''}
${secoes}
</body></html>`;
writeFileSync(`${saida}.html`, html);

let falhas = 0;
for (const o of opcoes) {
  for (const f of o.falhas) { falhas++; console.log(`  FALHA ${o.arquivo}: ${f}`); }
  for (const a of o.avisos) console.log(`  aviso ${o.arquivo}: ${a}`);
}
for (const g of gerais) console.log(`  aviso ${g}`);

const exe = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', `${homedir()}/.cache/ms-playwright/chromium/chrome-linux/chrome`].find(c => c && existsSync(c));
if (!exe) { console.error(`${saida}.html gerado, mas sem Chrome ou Edge para a captura. Defina CHROME_PATH ou abra o HTML e olhe antes de mostrar.`); process.exit(2); }
const altura = 160 + opcoes.reduce((s, o) => s + (o.quadrado ? 1200 : 880), 0);
const perfil = mkdtempSync(join(tmpdir(), 'kit-frontend-'));
spawnSync(exe, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=${perfil}`, `--window-size=1200,${altura}`, '--virtual-time-budget=3000', `--screenshot=${saida}.png`, pathToFileURL(`${saida}.html`).href], { stdio: 'ignore', timeout: 120000 });
try { rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* o sistema limpa depois */ }
if (!existsSync(`${saida}.png`)) { console.error(`${saida}.html gerado, mas a captura falhou.`); process.exit(2); }
console.log(`${opcoes.length} SVG(s) em ${saida}.html e ${saida}.png. Abra a imagem e olhe cada tamanho antes de mostrar ao dono.`);
process.exit(falhas ? 1 : 0);
