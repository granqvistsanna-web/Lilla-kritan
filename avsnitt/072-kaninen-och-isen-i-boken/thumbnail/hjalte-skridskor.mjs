// Miniatyrens hjälte 2026-12-13 (Sanna: "new isen thumbnail thats more clear"): kaninen ur 072:s egen scen med pannband, vantar och skridskor, jublar → hjalte-skridskor.png
//   node avsnitt/072-kaninen-och-isen-i-boken/thumbnail/hjalte-skridskor.mjs
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), UT = join(HAR, 'hjalte-skridskor.png');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const d = await readFile(join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  r.writeHead(200, { 'content-type': T[extname(new URL(q.url, 'http://x').pathname)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1700, height: 1500 } });
p.on('pageerror', e => console.error(e.message));
await p.goto(`http://localhost:${s.address().port}/avsnitt/072-kaninen-och-isen-i-boken/scener/boken/index.html?snabb`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.seek && window.ready, null, { timeout: 90000 });
await p.evaluate(async () => { await window.ready; await window.seek(99);   // rad 25: skridskorna, pannbandet och vantarna är på
  const L = await v2rigg('kaninen-kanel'), G = document.querySelector('#figurer > g'), A = L.ARMROR;
  let f = L.blanda('neutral', 'jatteglad', 1), q = { ...L.POSE0, luta: -5, oron: [-5, 6] };
  [f, q] = A.satt(f, q, 0, 38, 1); [f, q] = A.satt(f, q, 1, 38, 1);
  q.ben = [0, 0]; q.benY = [0, 0];
  L.rita(G, f, q);
  for (const [c, dx] of [['.arm-l', 24], ['.arm-r', -24]]) G.querySelectorAll(':scope > g > ' + c).forEach(e => e.setAttribute('transform', `translate(${dx} 0) ${e.getAttribute('transform') || ''}`));   // armarnas rot in bakom kroppen
  G.querySelectorAll('.skridsko').forEach(e => e.setAttribute('display', 'inline'));
  G.querySelectorAll('.sno-ora, .sno-huvud').forEach(e => e.setAttribute('display', 'none'));
  const svg = document.getElementById('kort'); svg.setAttribute('viewBox', '-350 -250 1700 1500'); svg.setAttribute('width', 1700); svg.setAttribute('height', 1500);
  svg.style.cssText = 'position:fixed;left:0;top:0;visibility:visible;overflow:visible';
  document.getElementById('figurer').parentElement.removeAttribute('filter');
  document.querySelectorAll('#figurer > g').forEach((e, i) => i && e.remove());
  document.querySelectorAll('canvas,#ov,#vinjett').forEach(e => e.remove()); document.documentElement.style.background = document.body.style.background = 'transparent'; });
await p.waitForTimeout(800); await p.screenshot({ path: UT, omitBackground: true }); await b.close(); s.close();
execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${UT}'); a=a.crop(a.getbbox()); a.save('${UT}'); print(a.size)`]);
