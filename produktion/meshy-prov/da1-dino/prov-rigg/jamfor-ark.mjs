// jämförelseark: rader = lägen, kolumner = riggar (prov-rigg/index.html). Kör från repots rot genom rendera-plats.sh:
// node …/jamfor-ark.mjs ut.jpg "../dino5-rigg.glb,dino6-rigg.glb" "svep=framH-fot&vy=0&mot=frontToe.R&zoom=6|framH-fot|60" "gang&vy=0|seek|0.5" …
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', [UT, RIGG, ...LAGE] = process.argv.slice(2);
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); r.writeHead(200, { 'Content-Type': extname(f) === '.html' ? 'text/html' : extname(f) === '.js' ? 'text/javascript' : 'application/octet-stream' }); r.end(await readFile(f)); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 640, height: 480 } });
p.on('pageerror', e => console.error('sidfel', e.message));
const filer = [], rig = RIGG.split(',');
for (const l of LAGE) for (const g of rig) { const [fr, lage, v] = l.split('|');
  await p.goto(`http://localhost:${srv.address().port}/produktion/meshy-prov/da1-dino/prov-rigg/index.html?fil=${g}&konturdjup=0.03&${fr}`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.ready, null, { timeout: 120000 });
  if (lage === 'seek') await p.evaluate(t => window.seek(t), +v); else await p.evaluate(([n, x]) => window.bild(n, x, false), [lage, +v]);
  const f = `/tmp/ta-${filer.length}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); filer.push(f); }
const K = rig.length;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...filer.flatMap(f => ['-i', f]), '-filter_complex', `xstack=inputs=${filer.length}:layout=${filer.map((_, i) => `${(i % K) * 640}_${Math.floor(i / K) * 480}`).join('|')}`, '-q:v', '4', UT]);
await b.close(); srv.close();
