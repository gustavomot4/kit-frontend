#!/usr/bin/env node
// O estúdio roda em localhost. O projeto distribui só as imagens que ele gera.
// Receita e montagem do pacote em references/recursos/graficos.md, nível 3.
import { createServer } from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { readFile, writeFile, mkdir, realpath, rename, rm } from 'node:fs/promises';
import { existsSync, mkdtempSync, statSync } from 'node:fs';
import { join, resolve, dirname, basename, extname, sep } from 'node:path';
import { tmpdir, homedir } from 'node:os';
import { parseArgs } from 'node:util';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';

const uso = 'Uso: node estudio-3d.mjs <cena.html> [--saida pasta] [--amostras 200] [--largura 1600] [--altura 1000] [--nome render] [--tamanhos 1200,800] [--param chave=valor] [--limite 30] [--so-servidor]';
function recusar(motivo) {
  console.error(motivo + '\n' + uso);
  process.exit(2);
}

const texto = { type: 'string' };
let op, arquivos;
try {
  ({ values: op, positionals: arquivos } = parseArgs({
    allowPositionals: true,
    options: {
      ajuda: { type: 'boolean', short: 'h' }, help: { type: 'boolean' }, 'so-servidor': { type: 'boolean' },
      saida: texto, nome: texto, largura: texto, altura: texto, amostras: texto, tamanhos: texto,
      limite: texto, param: { type: 'string', multiple: true }
    }
  }));
} catch (e) { recusar(e.message); }
if (op.ajuda || op.help) {
  console.log(uso + '\n--limite em minutos. Repita --param para passar valores à cena.\n--so-servidor exibe o endereço para abrir manualmente. Ctrl+C para parar.');
  process.exit(0);
}
if (arquivos.length !== 1) recusar('Informe uma cena HTML.');
const cena = resolve(arquivos[0]), raiz = dirname(cena);
if (!/\.html$/i.test(cena) || !statSync(cena, { throwIfNoEntry: false })?.isFile()) recusar('Não achei a cena HTML ' + cena);
const saida = resolve(op.saida || join(raiz, 'renders'));
const nome = op.nome ?? basename(cena, extname(cena)).replace(/[^\p{L}\d_-]+/gu, '-');
if (!/^[\p{L}\d_-][\p{L}\d._-]*$/u.test(nome)) recusar('Use letras, números, ponto, hífen ou sublinhado em --nome.');
const w = op.largura ?? '1600', h = op.altura ?? '1000', amostras = op.amostras ?? '200';
const tamanhos = [...new Set((op.tamanhos ?? '1200,800').split(','))];
for (const v of [w, h, amostras, ...tamanhos]) {
  if (!/^[1-9]\d*$/.test(v) || !Number.isSafeInteger(+v)) recusar('Dimensões e amostras precisam ser inteiros positivos.');
}
const limite = Number(op.limite ?? 30) * 60000;
if (!(limite >= 1 && limite <= 2147483647)) recusar('Informe um --limite válido em minutos.');
const consulta = new URLSearchParams({ w, h, amostras, nome, tamanhos: tamanhos.join(',') });
for (const par of op.param || []) {
  const i = par.indexOf('='), chave = par.slice(0, i);
  if (i < 1 || i === par.length - 1 || consulta.has(chave)) recusar('Parâmetro inválido, repetido ou reservado em --param ' + par);
  consulta.set(chave, par.slice(i + 1));
}
if (!existsSync(join(raiz, 'vendor', 'estudio.min.js'))) recusar('Falta vendor/estudio.min.js ao lado da cena. Monte o pacote como indicado em assets/estudio-3d/entrada.mjs.');

const esperados = new Set([nome + '.png', ...tamanhos.map(t => nome + '-' + t + '.webp')]);
const salvos = new Set();
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.hdr': 'application/octet-stream', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const raizReal = await realpath(raiz);
const manual = op['so-servidor'];
let concluir;
const resultado = new Promise(r => { concluir = r; });

async function atender(req, res) {
  const responder = (codigo, msg = '') => { res.writeHead(codigo); res.end(msg); };
  if (req.headers.host !== host) return responder(403);
  const url = new URL(req.url, origem);
  if (req.method === 'GET') {
    const caminho = resolve(raiz, '.' + decodeURIComponent(url.pathname));
    const tipo = tipos[extname(caminho)];
    if (!tipo || !caminho.startsWith(raiz + sep)) return responder(403);
    const real = await realpath(caminho);
    if (!real.startsWith(raizReal + sep)) return responder(403);
    res.setHeader('Content-Type', tipo);
    return responder(200, await readFile(real));
  }
  if (req.method !== 'POST' || req.headers.origin !== origem) return responder(403);
  const estado = url.pathname === '/estado';
  const arquivo = url.searchParams.get('nome');
  if (!estado && (url.pathname !== '/salvar' || !esperados.has(arquivo))) return responder(400);
  const tamanho = Number(req.headers['content-length']);
  if (!tamanho || tamanho > (estado ? 8192 : 128 * 1024 * 1024)) return responder(413);
  const partes = [];
  for await (const p of req) partes.push(p);
  const dados = Buffer.concat(partes);
  if (estado) {
    const msg = dados.toString();
    if (msg.startsWith('ERRO ')) {
      console.error(msg);
      concluir(msg.includes('WebGPU indisponível') ? 3 : 1);
    } else if (msg.startsWith('PRONTO')) {
      if (salvos.size !== esperados.size) { console.error('A cena terminou sem gravar todas as imagens.'); concluir(1); }
      else { console.log(msg + '\nGravado em ' + saida + ' — ' + [...salvos].join(', ')); concluir(0); }
      salvos.clear();
    }
    return responder(200);
  }
  const png = dados.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
  const webp = dados.toString('ascii', 0, 4) === 'RIFF' && dados.toString('ascii', 8, 12) === 'WEBP';
  if (arquivo.endsWith('.png') ? !png : !webp) return responder(415);
  await mkdir(saida, { recursive: true });
  const temporario = join(saida, randomUUID() + '.tmp');
  try {
    await writeFile(temporario, dados, { flag: 'wx' });
    await rename(temporario, join(saida, arquivo));
  } finally { await rm(temporario, { force: true }); }
  salvos.add(arquivo);
  responder(200);
}

const servidor = createServer((req, res) => atender(req, res).catch(e => {
  res.statusCode = e instanceof URIError ? 400 : e.code === 'ENOENT' ? 404 : 500;
  if (res.statusCode === 500) console.error(e.message);
  res.end();
}));
servidor.listen(0, '127.0.0.1');
await once(servidor, 'listening');
const host = '127.0.0.1:' + servidor.address().port, origem = 'http://' + host;
const endereco = origem + '/' + encodeURIComponent(basename(cena)) + '?' + consulta;

function acharNavegador() {
  const exe = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', process.env.LOCALAPPDATA + '/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    join(homedir(), '.cache/ms-playwright/chromium/chrome-linux/chrome')].find(c => c && existsSync(c));
  if (exe) return exe;
  for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
    const r = spawnSync('which', [n], { encoding: 'utf8' });
    if (r.status === 0) return r.stdout.trim();
  }
}

if (manual) {
  console.log('Servindo em ' + endereco);
  console.log('Os arquivos vão para ' + saida + '. Ctrl+C para parar.');
} else {
  const exe = acharNavegador();
  if (!exe) recusar('Informe CHROME_PATH ou rode com --so-servidor e abra em um navegador com WebGPU.');
  const perfil = mkdtempSync(join(tmpdir(), 'kit-estudio-'));
  // Perfil descartável, sem porta de depuração. Só abra cenas locais de confiança.
  const nav = spawn(exe, ['--headless=new', '--enable-unsafe-webgpu', '--user-data-dir=' + perfil,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', endereco], { stdio: 'ignore', windowsHide: true });
  nav.once('error', e => { console.error(e.message); concluir(2); });
  nav.once('exit', () => { console.error('O navegador fechou antes de concluir a cena.'); concluir(1); });
  process.once('SIGINT', () => concluir(130));
  process.once('SIGTERM', () => concluir(143));
  const timer = setTimeout(() => { console.error('Tempo esgotado. Diminua --amostras ou aumente --limite.'); concluir(1); }, limite);
  console.log('Renderizando ' + nome + ' (' + w + '×' + h + ', ' + amostras + ' amostras)…');
  process.exitCode = await resultado;
  clearTimeout(timer);
  servidor.close();
  servidor.closeAllConnections();
  nav.removeAllListeners('exit');
  if (nav.pid && nav.exitCode === null && nav.kill()) await once(nav, 'exit');
  await rm(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => console.warn('Perfil temporário ainda em uso: ' + perfil));
}
