// Överlappskoll för 076 (fix 8): laddar scenen, går igenom tiderna och listar par av figurer vars rutor i bild går in i varandra.
//   node avsnitt/076-leoparden-halsar-pa-djuren-i-boken/ljud/fix8/overlapp.mjs [från] [till] [steg]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const [fran = 0, till = 999, steg = 0.25] = process.argv.slice(2).map(Number);
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${srv.address().port}/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken/index.html?snabb`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
const D = await p.evaluate(() => window.DURATION);
let forra = '';
for (let t = fran; t <= Math.min(till, D); t += steg) {
  await p.evaluate(t => window.seek(t), t);
  const R = await p.evaluate(() => window.QA_RUTOR());
  const ut = [];
  for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i], c = R[j];
    const ox = Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0), oy = Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0);
    if (ox > 4 && oy > 4) { const liten = Math.min((a.x1 - a.x0) * (a.y1 - a.y0), (c.x1 - c.x0) * (c.y1 - c.y0)); const andel = ox * oy / liten;
      if (andel > 0.04) ut.push(`${a.n}/${c.n} ${(andel * 100).toFixed(0)}%`); } }
  const rad = ut.join(', ');
  if (rad) console.log(`${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}  ${rad}`);
}
await b.close(); srv.close();
