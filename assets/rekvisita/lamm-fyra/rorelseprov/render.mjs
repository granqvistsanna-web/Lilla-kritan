// Snabbprov: rorelseprov.mp4 (8 s, 25 bilder/s, 960 × 540). Kör från repots rot:
//   bash verktyg/rendera-plats.sh node assets/rekvisita/lamm-fyra/rorelseprov/render.mjs
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../../', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.png': 'image/png', '.json': 'application/json', '.jpeg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)) + (q.url.endsWith('/') ? 'index.html' : '');
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`);
await p.waitForFunction(() => window.klar, null, { timeout: 60000 });
const ut = HÄR + 'bilder/'; await rm(ut, { recursive: true, force: true }); await mkdir(ut);
const FPS = 25, N = 8 * FPS;
for (let i = 0; i < N; i++) {
  await p.evaluate(t => window.render(t), i / FPS);
  await p.screenshot({ path: `${ut}${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85 });
}
await b.close(); srv.close();
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', ut + '%04d.jpg', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '22', HÄR + 'rorelseprov.mp4']);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...[0, 50, 75, 100, 125, 150].flatMap(i => ['-i', `${ut}${String(i).padStart(4, '0')}.jpg`]),
  '-filter_complex', '[0][1][2]hstack=3[a];[3][4][5]hstack=3[b];[a][b]vstack', HÄR + 'kontaktark.jpg']);
await rm(ut, { recursive: true });
console.log('rorelseprov.mp4, kontaktark.jpg');
