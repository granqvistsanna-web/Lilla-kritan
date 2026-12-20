// tät närbild av vika-läget per rigg och ben: node knan.mjs ut.jpg rigg1.glb rigg2.glb ...
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', [UT, ...RIGG] = process.argv.slice(2);
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); r.writeHead(200, { 'Content-Type': extname(f) === '.html' ? 'text/html' : extname(f) === '.js' ? 'text/javascript' : 'application/octet-stream' }); r.end(await readFile(f)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 640, height: 480 } });
p.on('pageerror', e => console.error('sidfel', e.message));
const VAL = [['frontLwr.R', 0], ['frontLwr.R', 1], ['rearHorselink.R', 0], ['rearHorselink.R', 1]], filer = [];
for (const g of RIGG) for (const [mot, vy] of VAL) {
  await p.goto(`http://localhost:${srv.address().port}/produktion/meshy-prov/da1-dino/prov-rigg/index.html?fil=${g}&konturdjup=0.03&svep=vika&vy=${vy}&mot=${mot}&zoom=2.4&t=0`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.ready, null, { timeout: 120000 }); await p.evaluate(() => window.bild('vika', 1, false));
  const f = `/tmp/knan-${filer.length}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); filer.push(f); }
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...filer.flatMap(f => ['-i', f]), '-filter_complex', `xstack=inputs=${filer.length}:layout=${filer.map((_, i) => `${(i % 4) * 640}_${Math.floor(i / 4) * 480}`).join('|')}`, '-q:v', '4', UT]);
await b.close(); srv.close();
