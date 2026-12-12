// Miniatyrens hjälte 2026-12-12 ("Hitta vanten"): kaninen ur 066:s egen scen med en vante på och den bara tassen mot den borttappade → hjalte-letar.png,
// och filmens gren med snö → gren.png (hjalte.mjs är den äldre bilden på pulkan)
//   node avsnitt/066-kaninen-och-vanten-i-boken/thumbnail/hjalte-letar.mjs
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), UT = join(HAR, 'hjalte-letar.png');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const d = await readFile(join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  r.writeHead(200, { 'content-type': T[extname(new URL(q.url, 'http://x').pathname)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1700, height: 1500 } });
p.on('pageerror', e => console.error(e.message));
await p.goto(`http://localhost:${s.address().port}/avsnitt/066-kaninen-och-vanten-i-boken/scener/boken/index.html?snabb`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.seek && window.ready, null, { timeout: 90000 });
const trad = await p.evaluate(async () => { await window.ready; await window.seek(40);
  const { kaltTrad } = await import('/avsnitt/064-vintern-i-boken/prov/trad/trad.js'), gren = new OffscreenCanvas(320, 240);
  gren.getContext('2d').drawImage(kaltTrad({ sno: 1 }), 0, -500);   // bara den låga grenen, utan stam
  const url = await new Promise(async ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(await gren.convertToBlob()); });
  const L = await v2rigg('kaninen-kanel'), G = document.querySelector('#figurer > g'), A = L.ARMROR;
  let f = L.blanda('neutral', 'ivrig', 1), q = { ...L.POSE0, fram: [0, 0], rikt: 0.35, strack: 0.03, oron: [-6, -6] };
  f.glad = [0, 0];
  [f, q] = A.satt(f, q, 0, -62, 1); [f, q] = A.satt(f, q, 1, 48, 1);
  f = { ...f, titt: [26, -20] };
  L.rita(G, f, q);
  G.querySelectorAll(':scope > g > .arm-r').forEach(e => e.setAttribute('transform', `translate(-22 0) ${e.getAttribute('transform') || ''}`));   // armens rot in bakom kroppen
  G.querySelectorAll('.vante-l').forEach(e => e.setAttribute('display', 'inline'));
  G.querySelectorAll('.vante-r, .vante-hall-r').forEach(e => e.setAttribute('display', 'none'));   // den bara tassen
  const svg = document.getElementById('kort'); svg.setAttribute('viewBox', '-350 -250 1700 1500'); svg.setAttribute('width', 1700); svg.setAttribute('height', 1500);
  svg.style.cssText = 'position:fixed;left:0;top:0;visibility:visible;overflow:visible';
  document.getElementById('figurer').parentElement.removeAttribute('filter');
  document.querySelectorAll('canvas,#ov,#vinjett').forEach(e => e.remove()); document.documentElement.style.background = document.body.style.background = 'transparent';
  return url; });
await writeFile(join(HAR, 'gren.png'), Buffer.from(trad.split(',')[1], 'base64'));
await p.waitForTimeout(800); await p.screenshot({ path: UT, omitBackground: true }); await b.close(); s.close();
execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${UT}'); a=a.crop(a.getbbox()); a.save('${UT}'); print(a.size)`]);
