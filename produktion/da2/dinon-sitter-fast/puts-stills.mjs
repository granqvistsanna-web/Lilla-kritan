// node puts-stills.mjs "<fråga>" namn t,t,t   → stills/puts/<namn>-<t>.jpg  (stillbilder ur index.html, 1920 × 1080)
import { createServer } from 'node:http'; import { readFile, mkdir } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = '/Users/sannagranqvist/Documents/Lilla-kritan', TYP = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), d = await readFile(join(ROT, p)); r.writeHead(200, { 'Content-Type': TYP[extname(p)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const [fraga, namn, tider, sida = 'index.html'] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.setDefaultTimeout(40000);
p.on('pageerror', e => { console.error('SIDFEL', e.stack); process.exit(1); }); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && console.error('KONSOL', m.text()));
await p.goto(`http://localhost:${s.address().port}/produktion/da2/dinon-sitter-fast/${sida}?rost&${fraga}`); await p.waitForFunction(() => window.FILM, null, { polling: 200 }); await p.evaluate(() => window.ready);
if (process.env.JS) console.log(JSON.stringify(await p.evaluate(x => window.DBG(x), process.env.JS)));
await mkdir('stills/puts', { recursive: true });
for (const t of tider.split(',')) { await p.evaluate(t => window.seek(t), +t); await p.screenshot({ path: `stills/puts/${namn}-${t}.jpg`, type: 'jpeg', quality: 90 }); }
await b.close(); s.close();
