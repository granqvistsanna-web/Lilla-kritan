// Provbilderna i grind 2 (P1, P2): node avsnitt/079-leoparden-sager-god-natt-i-boken/grind2/p.mjs (från repots rot)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)) + (q.url.endsWith('/') ? 'index.html' : '');
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), bas = `http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`;
const q = await b.newPage({ viewport: { width: 1920, height: 1080 } }); q.on('pageerror', e => console.error('sidfel:', e.message)); q.on('console', m => m.type() === 'error' && console.error('konsol:', m.text().slice(0, 300)));
await q.goto(bas + 'boken.html'); await q.waitForFunction(() => window.klar || document.title.startsWith('FEL'), null, { timeout: 180000 });
if ((await q.title()).startsWith('FEL')) { console.error(await q.title()); process.exit(1); }
for (const n of await q.evaluate(() => window.NAMN)) { await q.evaluate(n => window.visa(n), n); await q.waitForTimeout(80); await (await q.$('canvas')).screenshot({ path: `${HÄR}${n}.jpg`, type: 'jpeg', quality: 88 }); console.log(n); }
await b.close(); srv.close();
