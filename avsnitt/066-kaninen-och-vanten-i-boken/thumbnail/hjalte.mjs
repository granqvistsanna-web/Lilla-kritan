// Miniatyrens hjälte: kaninen ur 066:s egen scen (pannband, rosa vantar) på pulkan, tassarna i luften → hjalte-klipp.png
//   node avsnitt/066-kaninen-och-vanten-i-boken/thumbnail/hjalte.mjs
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname, dirname } from 'node:path'; import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HAR = dirname(fileURLToPath(import.meta.url)), ROT = join(HAR, '../../..'), UT = join(HAR, 'hjalte-klipp.png');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.jpg': 'image/jpeg' };
const s = createServer(async (q, r) => { try { const d = await readFile(join(ROT, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  r.writeHead(200, { 'content-type': T[extname(new URL(q.url, 'http://x').pathname)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1700, height: 1500 } });
p.on('pageerror', e => console.error(e.message));
await p.goto(`http://localhost:${s.address().port}/avsnitt/066-kaninen-och-vanten-i-boken/scener/boken/index.html?snabb`, { waitUntil: 'networkidle' });
await p.waitForFunction(() => window.seek && window.ready, null, { timeout: 90000 });
await p.evaluate(async () => { await window.ready; await window.seek(181);   // sitter på pulkan med vantarna på
  const L = await v2rigg('kaninen-kanel'), G = document.querySelector('#figurer > g'), A = L.ARMROR;
  const ben = [...G.querySelectorAll('.leg-l, .leg-r')].map(e => [e, e.getAttribute('transform')]);
  let f = L.blanda('neutral', 'jatteglad', 1), q = { ...L.POSE0, fram: [0, 0], ...L.POSER.sitter, benFram: 0, ben: [0, 0], benY: [-28, -28], benS: [-0.12, -0.12] };
  q.oron = [-6, -6];
  for (const i of [0, 1]) [f, q] = A.satt(f, q, i, 44, 1);
  L.rita(G, f, q); ben.forEach(([e, t]) => e.setAttribute('transform', t));
  // armarnas rötter in bakom kroppen
  for (const [n, dx] of [['l', 48], ['r', -48]]) G.querySelectorAll(':scope > g > .arm-' + n).forEach(e => e.setAttribute('transform', `translate(${dx} 0) ${e.getAttribute('transform') || ''}`));
  // pulkan: sitsens mitt (421, 243 i bilden) ligger 71 under figurens fot, som i scenen (sittPunkt i boken.js)
  const E = 0.34 / (947 - 31), i = new Image(); i.src = '/assets/rekvisita/pulka/cut/pulka-utan-snore.png'; await i.decode();
  const c = new OffscreenCanvas(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); const a = x.getImageData(0, 0, i.width, i.height).data;
  let y0 = i.height, y1 = 0; for (let k = 3; k < a.length; k += 4) if (a[k] > 20) { const y = (k >> 2) / i.width | 0; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  // bara den största sammanhängande biten (lösa kritsmulor bort)
  const W = i.width, H = i.height, id = x.getImageData(0, 0, W, H), m = new Int32Array(W * H); let nr = 0, bast = [0, 0];
  for (let k = 0; k < W * H; k++) if (!m[k] && a[k * 4 + 3] > 128) { const st = [k]; m[k] = ++nr; let n = 0;
    while (st.length) { const u = st.pop(); n++; for (const v of [u - 1, u + 1, u - W, u + W]) if (v >= 0 && v < W * H && !m[v] && a[v * 4 + 3] > 128) { m[v] = nr; st.push(v); } }
    if (n > bast[0]) bast = [n, nr]; }
  const nara = k => { const X = k % W, Y = k / W | 0; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) if (m[(Y + dy) * W + X + dx] === bast[1]) return true; };
  for (let k = 0; k < W * H; k++) if (a[k * 4 + 3] && !nara(k)) id.data[k * 4 + 3] = 0;
  // och den vita resten efter snöret längst fram: vitt längre än 7 px från färg
  const farg = k => a[k * 4 + 3] > 200 && Math.min(a[k * 4], a[k * 4 + 1], a[k * 4 + 2]) < 120;
  for (let k = 0; k < W * H; k++) if (k % W > 780 && a[k * 4 + 3]) { const X = k % W, Y = k / W | 0; let ok = false;
    for (let dy = -7; dy <= 7 && !ok; dy++) for (let dx = -7; dx <= 7; dx++) if (dx * dx + dy * dy <= 49 && X + dx < W && Y + dy >= 0 && Y + dy < H && farg((Y + dy) * W + X + dx)) { ok = true; break; }
    if (!ok) id.data[k * 4 + 3] = 0; }
  x.putImageData(id, 0, 0);
  const ren = await new Promise(async ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(await c.convertToBlob()); });
  const sk = 0.105 / E / (y1 - y0 + 1);
  const grupp = document.getElementById('figurer').parentElement, kf = document.querySelector('#defs filter[id^="kant-"]');
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('filter', `url(#${kf.id})`);
  g.innerHTML = `<image href="${ren}" width="${i.width}" height="${i.height}" transform="translate(512 876) scale(${sk}) translate(-421 -243)"/>`;
  grupp.prepend(g); grupp.setAttribute('transform', 'rotate(-7 512 900)'); grupp.removeAttribute('filter');   // medarna lyfter lite fram, som i åket
  kf.querySelector('feMorphology[result="d"]')?.setAttribute('radius', 3);
  const svg = document.getElementById('kort'); svg.setAttribute('viewBox', '-350 -250 1700 1500'); svg.setAttribute('width', 1700); svg.setAttribute('height', 1500);
  svg.style.cssText = 'position:fixed;left:0;top:0;visibility:visible;overflow:visible';
  document.querySelectorAll('canvas,#ov,#vinjett').forEach(e => e.remove()); document.documentElement.style.background = document.body.style.background = 'transparent'; });
await p.waitForTimeout(800); await p.screenshot({ path: UT, omitBackground: true }); await b.close(); s.close();
execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${UT}'); a=a.crop(a.getbbox()); a.save('${UT}'); print(a.size)`]);
