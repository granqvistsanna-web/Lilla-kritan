// Renderar rörelseprovet till rorelseprov.mp4 (37 s, 25 bilder/s, 960 × 540) och ett kontaktark med två bilder per del.
// Kör från repots rot: bash verktyg/rendera-plats.sh node avsnitt/077-leoparden-mjolkar-kon-i-boken/rorelseprov/render.mjs [--stilla t1,t2,…]
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)) + (q.url.endsWith('/') ? 'index.html' : '');
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error('konsol:', m.text()));
await p.goto(`http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`);
await p.waitForFunction(() => window.klar || document.title.startsWith('FEL'), null, { timeout: 180000 });
const titel = await p.title(); if (titel.startsWith('FEL')) { console.error(titel); process.exit(1); }
const ut = HÄR + 'bilder/'; await rm(ut, { recursive: true, force: true }); await mkdir(ut);
const i = process.argv.indexOf('--stilla');
if (i > 0) {   // bara stillbilder på de givna tiderna
  for (const t of process.argv[i + 1].split(',').map(Number)) { await p.evaluate(t => window.render(t), t); await p.screenshot({ path: `${ut}t${t.toFixed(2)}.jpg`, type: 'jpeg', quality: 85 }); }
  console.log(JSON.stringify(await p.evaluate(() => window.MJ))); await b.close(); srv.close(); process.exit(0);
}
const FPS = 25, N = 37 * FPS;
for (let k = 0; k < N; k++) { await p.evaluate(t => window.render(t), k / FPS); await p.screenshot({ path: `${ut}${String(k).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85 }); }
await b.close(); srv.close();
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', ut + '%04d.jpg', '-vf', 'scale=960:540,format=yuv420p', '-c:v', 'libx264', '-crf', '22', HÄR + 'rorelseprov.mp4']);
const T = [4, 7, 9.5, 11, 14, 19, 23, 24.5, 28, 30, 32, 35].map(t => Math.round(t * FPS));
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...T.flatMap(k => ['-i', `${ut}${String(k).padStart(4, '0')}.jpg`]),
  '-filter_complex', `${T.map((_, j) => `[${j}]scale=640:-1[s${j}]`).join(';')};${[0, 1, 2, 3].map(r => `[s${3 * r}][s${3 * r + 1}][s${3 * r + 2}]hstack=3[r${r}]`).join(';')};[r0][r1][r2][r3]vstack=4`, HÄR + 'kontaktark.jpg']);
console.log('rorelseprov.mp4, kontaktark.jpg (bilderna kvar i bilder/ för täta kontroller)');
