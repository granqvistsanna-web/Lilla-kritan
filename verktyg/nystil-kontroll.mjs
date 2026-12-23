// Kontroll av nya stilen (verktyg/rigg-nystil.js): node verktyg/nystil-kontroll.mjs [figur …]
// 1) varje figur genom varje rörelse, 30 bilder/s: inga trasiga tal, inga ryck: foten högst 15 px (figurens mått) och en led högst 20° per bild utöver den gamla riggen
//    (landningen i ett hopp tar 0,1 s och ligger på ca 15–20°)
//    ögonen aldrig halvgenomskinliga (öga, glad båge, sovbåge)
//    öronens och svansens mjuka böj högst 14° per bild
// 2) den gamla riggen (v2rigg) ger exakt samma SVG före och efter att nya stilen laddats
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { readFileSync } from 'node:fs'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT = new URL('..', import.meta.url).pathname, T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const SIDA = '<!doctype html><svg><g id="figurer"></g></svg><g id="etiketter"></g><script src="/verktyg/blinka.js"></script><script src="/verktyg/rigg-three.js"></script><script src="/produktion/youtube/shorts/godnatt/v2-rigg.js"></script><script src="/verktyg/rigg-nystil.js"></script>';
const srv = createServer(async (q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (u === '/') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end(SIDA); }
  try { const d = await readFile(join(ROT, u)); r.writeHead(200, { 'Content-Type': T[extname(u)] || 'application/octet-stream' }); r.end(d); } catch { r.writeHead(404); r.end(); } }).listen(0);
const alla = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(JSON.parse(readFileSync(ROT + 'assets/karaktarer/nystil.json'))), b = await chromium.launch(); let fel = 0, i = 0;
await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage(); await p.route('**/*.png', r => r.abort()); await p.goto(`http://localhost:${srv.address().port}/`);
  while (i < alla.length) { const m = alla[i++], r = await p.evaluate(async m => { const ut = [], F = document.getElementById('figurer'), G = await v2rigg(m), g = G.figur(960, 1000, .9, F);
      const prov = () => { const e = G.figur(960, 1000, .9, F); let s = ''; for (const n of ['ga', 'hoppa', 'dansa']) for (let t = 0; t < 4; t += .37) { const [f, q] = G.ROR[n](t); G.rita(e, f, q); s += e.innerHTML; } e.remove(); return s.replaceAll(new RegExp(m + '-\\d+', 'g'), ''); };
      const fore = prov(), K = await v2riggNy(m), k = K.figur(960, 1000, .9, F); let ms = 0, nr = 0;
      // fotens verkliga läge (ben × ledens sista band) och ledernas vinklar
      const mat = e => { const t = e && e.transform.baseVal.consolidate(); return t ? DOMMatrix.fromMatrix(t.matrix) : new DOMMatrix(); };
      const fot = (fig, ny) => ['l', 'r'].map(s => { const px = K.RIGG['leg-' + s][0]; let M = mat(fig.querySelector('.leg-' + s)); const L = ny && fig.querySelector('.led-leg-' + s);
        M = M.translate(px, 0); if (L && L.getAttribute('display') !== 'none') M = M.multiply(mat(L.lastElementChild)); const q = M.transformPoint(new DOMPoint(0, 905)); return [q.x, q.y]; });
      const led = fig => ['leg-l', 'leg-r', 'arm-l', 'arm-r'].map(n => { const e = fig.querySelector('.led-' + n); if (!e || e.getAttribute('display') === 'none') return 0; const q = mat(e.lastElementChild); return Math.atan2(q.b, q.a) * 180 / Math.PI; });
      const steg = (a, b) => Math.max(...a.map((x, j) => Math.hypot(x[0] - b[j][0], x[1] - b[j][1])));
      for (const n of Object.keys(K.ROR)) { if (n === 'personlighet') continue; try { G.ROR[n]?.(0); } catch { continue; }   // kräver figurens egen sida, även i den gamla riggen
        const L = (K.PERSON.find(x => x[0] === n) || [0, 13])[1]; let a = null, gra = 0, bm = 0, bvid = 0, max = 0, vid = 0, ledm = 0, lvid = 0;
        for (let j = 0; j < L * 30 - 1; j++) { const t = j / 30; let f, q; try { [f, q] = K.ROR[n](t); const t0 = performance.now(); K.rita(k, f, q); ms += performance.now() - t0; nr++; } catch (e) { ut.push(`${n} ${t.toFixed(2)} ${e.message}`); break; }
          const c = fot(k, true), v = led(k); if ([...c.flat(), ...v].some(x => !isFinite(x)) || (j % 15 === 0 && /NaN|undefined/.test(k.innerHTML))) { ut.push(`${n} ${t.toFixed(2)} NaN`); break; }
          if (a) { let d = steg(c, a[0]); if (d > 9 && G.ROR[n]) { const [f0, q0] = G.ROR[n]((j - 1) / 30); G.rita(g, f0, q0); const o = fot(g); G.rita(g, f, q); d -= steg(fot(g), o); }   // bara det nya, inte rörelsens egna snabba steg
            const l = Math.max(...v.map((x, i) => Math.abs(x - a[1][i]))); if (d > max) [max, vid] = [d, t]; if (l > ledm) [ledm, lvid] = [l, t]; }
          if ([...k.querySelectorAll('.oga, .glad, .sov, .sovoga')].some(e => { const o = +(e.getAttribute('opacity') ?? 1); return o > 0.001 && o < 0.999; })) gra++;
          const bj = [...(q.bojOra || [0, 0]), q.bojSvans || 0]; if (bj.some(x => !isFinite(x))) { ut.push(`${n} ${t.toFixed(2)} NaN i böjen`); break; }
          if (a) { const d = Math.max(...bj.map((x, i) => Math.abs(x - a[2][i]))); if (d > bm) [bm, bvid] = [d, t]; }
          a = [c, v, bj]; }
        if (gra) ut.push(`${n} grå ögon i ${gra} bilder`);
        if (bm > 14) ut.push(`${n} böjhopp ${bm.toFixed(1)}° vid ${bvid.toFixed(2)}`);
        if (max > 15) ut.push(`${n} fothopp ${max.toFixed(1)} px vid ${vid.toFixed(2)}`); if (ledm > 20) ut.push(`${n} ledhopp ${ledm.toFixed(1)}° vid ${lvid.toFixed(2)}`); }
      if (prov() !== fore) ut.push('GAMLA RIGGEN ÄNDRAD'); g.remove(); k.remove(); return { ut, ms: (ms / nr).toFixed(2) }; }, m);
    fel += r.ut.length; console.log(m, r.ms + ' ms/bild', r.ut.length ? r.ut.join(' | ') : 'ok'); } }));
console.log(fel ? `${fel} fel` : 'Allt ok'); await b.close(); srv.close(); process.exit(fel ? 1 : 0);
