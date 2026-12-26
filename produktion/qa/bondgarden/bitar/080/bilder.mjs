// node bilder.mjs <fråga> <utmapp> t1 t2 a:b:fps ...  -> <utmapp>/<t>.jpg, 960×540
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', [fraga, ut, ...ar] = process.argv.slice(2); await mkdir(ut, { recursive: true });
const ts = ar.flatMap(a => { if (!a.includes(':')) return [+a]; const [x, y, f] = a.split(':').map(Number); return Array.from({ length: Math.round((y - x) * f) }, (_, i) => +(x + i / f).toFixed(3)); });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const sv = createServer(async (q, r) => { try { const f = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, f)); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 960, height: 540 } }); p.setDefaultTimeout(180000);
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(`http://localhost:${sv.address().port}/avsnitt/080-leoparden-odlar-morotter-i-boken/scener/boken/index.html?snabb&${fraga}`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.ready); await p.evaluate(() => window.ready);
for (const t of ts) { await p.evaluate(t => window.seek(t), t); await p.screenshot({ path: `${ut}/${t.toFixed(3).padStart(8, '0')}.jpg`, quality: 88, type: 'jpeg' }); }
await b.close(); sv.close(); console.log('klart', ts.length);
