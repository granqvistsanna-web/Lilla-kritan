// Stillbilder P1 (greppet) och P2 (kojan): node avsnitt/078-raven-och-paraplyet-i-boken/grind2/p1.mjs (från repots rot)
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const H = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname, T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json' };
const srv = createServer(async (q, r) => { try { const f = join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); const d = await readFile(f); r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const bas = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.error('sidfel:', e.message));
await p.goto(bas + 'assets/karaktarer/raven-rut/premium/uttryck.html?bara=glad');
await p.waitForTimeout(1500);
const ta = (f, po) => p.evaluate(([f, po]) => { const g = figur(512, 925, 1); rita(g, param(f), { ...POSE0, ...po });
  const bas = new URL('cut-tunn/', location.href).pathname, defs = document.querySelector('defs').innerHTML;
  const ut = (`<defs>${defs}</defs>` + g.outerHTML).replaceAll('href="cut-tunn/', `href="${bas}`).replaceAll('href="cut/', `href="${bas.replace('cut-tunn', 'cut')}`);
  const V = c => { const e = g.querySelector('.' + c), m = e.getAttribute('transform'); return m; }; const r = { ut, arm: V('arm-l') }; g.remove(); return r; }, [f, po]);
const B = await ta('glad', { armar: [92, 0] }), C = await ta('jatteglad', {});
const q = await b.newPage({ viewport: { width: 1920, height: 1080 } }); q.on('pageerror', e => console.error('sidfel:', e.message));
await q.goto(bas + 'avsnitt/078-raven-och-paraplyet-i-boken/grind2/p1.html');
const ta2 = async n => { await q.waitForTimeout(1200); await q.screenshot({ path: H + n, type: 'jpeg', quality: 88 }); };
await q.evaluate(r => window.p1(r, [140, 458]), B.ut); await ta2('p1-paraplyet.jpg');   // tassens spets uppmätt ur armens vridning
for (const n of [1, 3]) { await q.evaluate(([r, n]) => window.p2(r, n), [C.ut, n]); await ta2(`p2-koja-${n}.jpg`); }
await b.close(); srv.close();
