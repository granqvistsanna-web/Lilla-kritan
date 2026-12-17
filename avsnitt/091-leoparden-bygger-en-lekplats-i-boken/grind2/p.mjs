// Stillbilderna i grind 2: node avsnitt/091-leoparden-bygger-en-lekplats-i-boken/grind2/p.mjs (från repots rot)
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)) + (q.url.endsWith('/') ? 'index.html' : '');
  const d = await readFile(f); r.writeHead(200, { 'Content-Type': TYP[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), bas = `http://localhost:${srv.address().port}/${HÄR.slice(ROT.length)}`;
async function sida(fil) { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.error('sidfel:', e.message)); p.on('console', m => m.type() === 'error' && console.error('konsol:', m.text().slice(0, 300)));
  await p.goto(bas + fil); await p.waitForFunction(() => window.klar || document.title.startsWith('FEL'), null, { timeout: 120000 }); return p; }


const q = await sida('boken.html');
for (const n of await q.evaluate(() => window.NAMN)) { await q.evaluate(n => window.visa(n), n); await q.waitForTimeout(80); await (await q.$('canvas')).screenshot({ path: `${HÄR}${n}.jpg`, type: 'jpeg', quality: 88 }); }
await b.close(); srv.close();
