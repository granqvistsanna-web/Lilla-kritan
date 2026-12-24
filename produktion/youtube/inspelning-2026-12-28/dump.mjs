// node dump.mjs <scenmapp> <ut.json> sv,en[,de,pl]  -> DURATION, LJUD, TIDER och bildhash (duk + #ov) vid åtta tider per språk
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { extname, join, resolve } from 'node:path'; import { homedir } from 'node:os'; import { createHash } from 'node:crypto';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const [scen, ut, sprak] = process.argv.slice(2), ROT = '/Users/sannagranqvist/Documents/Lilla-kritan';
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const h = s => createHash('md5').update(s).digest('hex').slice(0, 12), J = {};
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
await Promise.all(sprak.split(',').map(async l => { const p = await b.newPage({ viewport: { width: 960, height: 540 } }); p.setDefaultTimeout(180000); p.on('pageerror', e => console.error(l, 'sidfel', e.message));
  await p.goto(`http://localhost:${srv.address().port}/${scen}/index.html?snabb${l === 'sv' ? '' : '&' + l}`, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
  const o = await p.evaluate(() => ({ D: window.DURATION, TIDER: window.TIDER, LJUD: window.LJUD })); o.bild = [];
  for (let i = 0; i < 8; i++) { const t = +(o.D * (i + 0.5) / 8).toFixed(3); await p.evaluate(t => window.seek(t), t); const s = await p.evaluate(() => [document.getElementById('bild')?.toDataURL('image/png') ?? '', document.getElementById('ov')?.innerHTML ?? '']); o.bild.push([t, h(s[0]), h(s[1])]); }
  J[l] = o; console.log(l, o.D.toFixed(3), 'ljud', o.LJUD.length, h(JSON.stringify([o.D, o.TIDER, o.LJUD])), o.bild.map(x => x[1].slice(0, 5)).join(' ')); await p.close(); }));
await writeFile(ut, JSON.stringify(J)); await b.close(); srv.close();
