// Kontroll av flygödlans rigg (som dinons ryck.mjs + fotkoll): node kontroll.mjs   (tom lista under varje rubrik = rent)
// 1. ryck: ett tal i lage(t) som ändras över 15 % av sitt omfång på en ruta (60 fps) och 4 × grannarna
// 2. marken: ingen del (vingspetsar, svans, näbb) under marken någon gång; fötterna i marken (glapp < 1,5 px) när hon står
// 3. lugnt: kropp och huvud vrids högst 15°, vingen högst ±30°, vingen vrids högst 130°/s (inget snurrar, lugna slag)
// 4. vit kant: mäts i bilden (pixlar) på en stillbild, mot regeln 3 px + 1 % av figurens höjd i bild
import { join, extname } from 'path'; import { homedir } from 'os'; import http from 'http'; import { readFileSync } from 'fs';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const rot = new URL('..', import.meta.url).pathname, typ = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const srv = http.createServer((q, s) => { try { const f = join(rot, decodeURIComponent(q.url.split('?')[0])); s.writeHead(200, { 'content-type': typ[extname(f)] || 'application/octet-stream' }); s.end(readFileSync(f)); } catch { s.writeHead(404); s.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto(`http://localhost:${srv.address().port}/rigg/rigg.html?render`); await p.waitForFunction(() => window.klar);
const res = await p.evaluate(() => {
  const ryck = [], mark = [], lugnt = [], N = LANGD * 60, rows = [];
  for (let i = 0; i <= N; i++) { const t = i / 60, st = lage(t), r = {}; for (const k in st) if (typeof st[k] === 'number' && k !== 't' && k !== 's') r[k] = st[k]; rows.push(r);
    const y0 = 790 - FlygodlaDocka.lagst({ ...st, x: 0, y: 0, sta: 1, fall: Math.max(st.fall, 0.6) }), pos = { ...st, x: 0, y: y0 - st.h }, low = FlygodlaDocka.lagst(pos);
    if (low > 790.5) mark.push(`${t.toFixed(2)}s del ${(low - 790).toFixed(1)} px under marken`);
    if (t > 8.0 && t < 11.0) { const f = Math.max(...FlygodlaDocka.fotter(pos).map(p => p[1])); if (790 - f > 1.5) mark.push(`${t.toFixed(2)}s fötterna ${(790 - f).toFixed(1)} px över marken`); }
    if (Math.abs(st.rot) > 15 || Math.abs(st.huvud) > 15) lugnt.push(`${t.toFixed(2)}s rot ${st.rot.toFixed(1)} huvud ${st.huvud.toFixed(1)}`);
    if (Math.abs(st.vinge) > 30) lugnt.push(`${t.toFixed(2)}s vinge ${st.vinge.toFixed(1)}°`);
    if (i && Math.abs(st.vinge - rows[i - 1].vinge) * 60 > 130) lugnt.push(`${t.toFixed(2)}s vingen ${(Math.abs(st.vinge - rows[i - 1].vinge) * 60).toFixed(0)}°/s`); }
  for (const k of Object.keys(rows[0])) { const v = rows.map(r => r[k]), range = Math.max(...v) - Math.min(...v); if (range < 1e-3) continue;
    const d = v.map((x, i) => i ? Math.abs(x - v[i - 1]) : 0);
    for (let i = 2; i < d.length - 2; i++) { const nb = Math.max(d[i - 2], d[i - 1], d[i + 1], d[i + 2]);
      if (d[i] > 0.15 * range && d[i] > 4 * nb + 1e-3) ryck.push(`${(i / 60).toFixed(2)}s ${k} Δ${d[i].toFixed(2)} (omfång ${range.toFixed(1)})`); } }
  // kanten: stillbild på enfärgad botten utan boil; vit kant = ljusa pixlar intill figuren; bredd = kantens yta / ytterkantens längd
  const kant = [];
  for (const t of [0.3, 3.2, 9.0]) {
    document.getElementById('c').style.filter = 'none'; history.replaceState(null, '', '?render&vit'); window.utanSkugga = true; rita(t);
    const c = document.getElementById('c').getContext('2d'), { data, width: W, height: H } = c.getImageData(0, 0, 1600, 900);
    const bg = [data[0], data[1], data[2]], typ = new Uint8Array(W * H);   // 0 botten, 1 vit, 2 figur
    for (let i = 0; i < W * H; i++) { const r = data[4 * i], g = data[4 * i + 1], bb = data[4 * i + 2];
      typ[i] = r > 235 && g > 232 && bb > 225 ? 1 : r - bb > 45 ? 2 : 0; }   // vit kant, figuren (varm), resten (botten, skugga)
    // längs varje rad och kolumn: botten → vit → figur, vita körningens längd (kanten mätt vinkelrätt ungefär); medianen
    const lop = []; let top = H, bot = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (typ[y * W + x] === 2) { top = Math.min(top, y); bot = Math.max(bot, y); }
    const skanna = (n, steg, start) => { let i = start, j = 0;
      while (j < n) { if (typ[i] === 1 && typ[i - steg] === 0) { let k = 0; while (j + k < n && typ[i + k * steg] === 1) k++; if (typ[i + k * steg] === 2 && k < 40) lop.push(k); i += k * steg; j += k; } i += steg; j++; } };
    for (let y = 1; y < H - 1; y += 2) skanna(W - 2, 1, y * W + 1);
    for (let x = 1; x < W - 1; x += 2) skanna(H - 2, W, W + x);
    lop.sort((a, b) => a - b); const matt = lop[lop.length >> 1], h = bot - top, regel = 3 + 0.01 * h;
    kant.push(`${t}s: kant ${matt.toFixed(1)} px i bild, figuren ${h} px hög → regeln ${regel.toFixed(1)} px (3 px + 1 %)`); }
  return { ryck, mark, lugnt, kant };
});
for (const [k, v] of Object.entries(res)) console.log(`${k}: ${v.length ? '\n  ' + v.slice(0, 30).join('\n  ') + (v.length > 30 ? `\n  … ${v.length} st` : '') : 'rent'}`);
await b.close(); srv.close();
