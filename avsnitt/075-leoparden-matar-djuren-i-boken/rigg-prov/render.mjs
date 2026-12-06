// Renderar riggprovet till rigg-prov.mp4 (12 s, 25 bilder/s, 960 × 540) och ett kontaktark. Kör från repots rot:
//   bash verktyg/rendera-plats.sh node avsnitt/075-leoparden-matar-djuren-i-boken/rigg-prov/render.mjs
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.png': 'image/png', '.json': 'application/json', '.jpeg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)) + (q.url.endsWith('/') ? 'index.html' : '');
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`);
await p.waitForFunction(() => window.klar, null, { timeout: 60000 });
const ut = HÄR + 'bilder/'; await rm(ut, { recursive: true, force: true }); await mkdir(ut);
const FPS = 25, N = 12 * FPS;
for (let i = 0; i < N; i++) {
  await p.evaluate(t => window.render(t), i / FPS);
  await p.screenshot({ path: `${ut}${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 85 });
}
await b.close(); srv.close();
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', ut + '%04d.jpg', '-vf', 'scale=960:540,format=yuv420p', '-c:v', 'libx264', '-crf', '22', HÄR + 'rigg-prov.mp4']);
// kontaktark: 1, 4,5 (steg), 7,2 (äter, munnen öppen), 9,6 (nick), 2 bilder/rad
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...[25, 112, 180, 240].flatMap(i => ['-i', `${ut}${String(i).padStart(4, '0')}.jpg`]),
  '-filter_complex', '[0][1]hstack[a];[2][3]hstack[b];[a][b]vstack,scale=1920:-1', HÄR + 'kontaktark.jpg']);
await rm(ut, { recursive: true });
console.log('rigg-prov.mp4, kontaktark.jpg');
