// 101 utkast 3 (manus 2): renderar scen.html bildruta för bildruta och lägger på Malin, ljuden och mattan ur ../storyboard/rader-2.mjs.
// Kör från repots rot (genom verktyg/rendera-plats.sh):
//   node avsnitt/101-var-ar-mamma/utkast-3/bygg.mjs --snabb                  hela filmen, 960×540, 25 bilder/s → film/utkast-3.mp4
//   node avsnitt/101-var-ar-mamma/utkast-3/bygg.mjs --stillbilder 10,41+3.6 --r b   stillbilder (full storlek, riktning b) i stillbilder/; 41+3.6 = 3,6 s in i rad 41
//   node avsnitt/101-var-ar-mamma/utkast-3/bygg.mjs --snabb --fran 30 --till 50   en bit (utan ljud), film/bit-30-50.mp4
//   node avsnitt/101-var-ar-mamma/utkast-3/bygg.mjs --snabb --bara-ljud            bara ljudet om, på förra hela bilden (tiderna oförändrade)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { RADER, ROST, ROSTMAPP, MATTA } from '../storyboard/rader-2.mjs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));

const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const EFF = ROT + 'assets/ljud/effekter/', RÖST = ROT + 'assets/ljud/roster/' + ROSTMAPP + '/';
const ARG = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const SNABB = process.argv.includes('--snabb'), Q = SNABB ? 0.5 : 1, FPS = SNABB ? 25 : 30;
const R = ARG('--r') || 'a';   // riktningen (varld.js)
let t = 0; for (const r of RADER) { r.t = t; t += r.d; }
const LANGD = t;

const TYP = { '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.jpeg': 'image/jpeg', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch();
const sida = async q => { const p = await b.newPage({ viewport: { width: Math.round(1920 * q), height: Math.round(1080 * q) } });
  p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error('konsol:', m.text()));
  await p.goto(`http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}scen.html?q=${q}&r=${R}${(process.env.BAKGRUND || '').startsWith('gras-1') ? '&berg=0' : ''}`); await p.waitForFunction(() => window.klar, null, { timeout: 180000 }); return p; };
const ruta = (p, T, kv) => p.evaluate(async ([T, kv]) => { await window.bild(T); return document.getElementById('bild').toDataURL('image/jpeg', kv); }, [T, kv]);

const STILL = ARG('--stillbilder');
if (STILL) {
  const p = await sida(1); await mkdir(HÄR + 'stillbilder', { recursive: true });
  const tid = s => s.includes('+') ? RADER.find(r => r.id === s.split('+')[0]).t + +s.split('+')[1] : +s;   // "41+3.6" = 3,6 s in i rad 41
  for (const s of STILL.split(',')) { const d = await ruta(p, tid(s), 0.9); await writeFile(HÄR + `stillbilder/${R}-${s.replace('+', '_')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); srv.close(); console.log('stillbilder klara'); process.exit(0);
}

const FRAN = +(ARG('--fran') || 0), TILL = Math.min(LANGD, +(ARG('--till') || LANGD)), HEL = !ARG('--fran') && !ARG('--till');
await mkdir(HÄR + 'film', { recursive: true });
const UTV = HEL ? join(tmpdir(), 'lk101-utkast3-bild.mp4') : HÄR + `film/bit-${FRAN}-${TILL}.mp4`;
// bildrutorna i två flikar samtidigt (halva filmen var), sedan ihop
const BARA_LJUD = process.argv.includes('--bara-ljud') && HEL && existsSync(UTV);
const N = Math.round((TILL - FRAN) * FPS), DELAR = 2, delar = [];
const t0 = Date.now();
if (!BARA_LJUD) {
await Promise.all(Array.from({ length: DELAR }, async (_, di) => {
  const a = Math.floor(N * di / DELAR), e = Math.floor(N * (di + 1) / DELAR), fil = join(tmpdir(), `lk101-utkast3-del${di}.mp4`); delar[di] = fil;
  const p = await sida(Q);
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', SNABB ? '23' : '18', fil], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = a; i < e; i++) { const d = await ruta(p, FRAN + i / FPS, 0.9); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (di === 0 && i % 250 === 0) console.log(`${i}/${e} (${((Date.now() - t0) / 1000).toFixed(0)} s)`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}));
await b.close(); srv.close();
const lista = join(tmpdir(), 'lk101-utkast3-lista.txt'); await writeFile(lista, delar.map(f => `file '${f}'`).join('\n'));
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', UTV]);
} else { await b.close(); srv.close(); }
const n = +execFileSync('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', UTV]);
console.log(`bildrutor: ${n} av ${N}`);
if (!HEL) { console.log(UTV); process.exit(0); }

// ---- ljudet: som storyboardens animatik (bygg.mjs --animatik) ----
const ljud = [], saknas = new Set();
const med = (f, s, v, x) => existsSync(f) ? ljud.push([f, s, v, x]) : saknas.add(f.replace(ROT, ''));
const TOPP = {}, jamn = f => existsSync(f) ? TOPP[f] ??= 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20) : 1;
for (let s = 2, f = EFF + MATTA[0], l = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]); s < LANGD - 8; s += l) med(f, s, MATTA[1] * jamn(f));
for (const r of RADER) {
  for (const [n, o] of r.malin || []) med(RÖST + ROST[n - 1][0] + '.m4a', r.t + o, 1.0);
  for (const [f, o, v, x] of r.ljud || []) if (f) med(EFF + f + '.m4a', r.t + o, (v ?? 0.6) * jamn(EFF + f + '.m4a'), x);
}
if (saknas.size) console.log(`saknas (tyst): ${[...saknas].join(', ')}`);
const fil = ljud.map(([, s, v, x], i) => `[${i + 1}:a]${x ? `atrim=0:${x.langd},afade=t=out:st=${x.langd - x.fade}:d=${x.fade},` : ''}adelay=${Math.round(s * 1000)}:all=1,volume=${v}[a${i}]`).join(';')
  + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,alimiter=limit=0.84:level=false,atrim=0:${LANGD}[ut]`;
const UT = HÄR + 'film/utkast-3.mp4';
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', UTV, ...ljud.flatMap(([f]) => ['-i', f]), '-filter_complex', fil, '-map', '0:v', '-map', '[ut]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', String(LANGD), UT]);
console.log(`klar: ${UT} (${Math.floor(LANGD / 60)}:${(LANGD % 60).toFixed(1).padStart(4, "0")}, ${((Date.now() - t0) / 60000).toFixed(1)} min)`);
