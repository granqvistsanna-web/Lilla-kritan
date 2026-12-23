// Engelska 104 (Shanny): samma bild vid omräknade tider (verktyg/en-tid.mjs). Läser Malins tider ur ljud/ljudlista.md och längderna i avsnitt/104…/en/langder.json.
//   node en-karta.mjs   (från nalle-flow/)  -> plattor/en/karta.json (hela filmen, för ljud/bygg-ljud.py) och plattor/en/tid-<del>.txt (delens svenska s per engelsk bildruta, EN_TID i Rust, EN=1 i lagg-pa.py)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tidskarta } from '../../../verktyg/en-tid.mjs';
const L = JSON.parse(readFileSync('../../../avsnitt/104-bussen-till-savannen/en/langder.json')), FPS = 30;
const DEL = [['intro', 300], ['vagen-in', 438], ['giraffen', 876], ['lejonet', 898], ['zebran', 918], ['fika', 2184], ['elefanten', 998], ['slut', 1238], ['kort', 201]];   // rutor i den svenska filmen
const s = x => { const [m, r] = x.split(':'); return +m * 60 + +r; }, malin = [], ljud = [];
for (const rad of readFileSync('ljud/ljudlista.md', 'utf8').split('\n')) { const c = rad.replace(/^\||\|$/g, '').split('|').map(x => x.trim());
  if (c.length !== 8 || !c[3].startsWith('`')) continue; const t = s(c[0]), f = c[3].slice(1, -5);
  if (c[2] === 'Malin') { const n = L[f] ? f : Object.keys(L).find(k => k.startsWith(f.replace('malin-', '') + '-')); malin.push({ t, sv: L[n][0], en: L[n][1], n }); }
  else if (c[2] !== 'B' && !f.startsWith('savann')) ljud.push(t); }
const K = tidskarta(malin, ljud), P = [];   // skarvarna hamnar på hela engelska bildrutor, så att bild och ljud aldrig glider isär
let a = 0, skift = 0; const G = DEL.map(([n, r]) => { const g = [n, a / FPS, r]; a += r; return g; }), gr = [...G.map(g => g[1]), a / FPS];
for (const x of [...new Set([...K.P.map(p => p[0]), ...gr])].sort((p, q) => p - q)) { let e = K.fram(x) + skift; if (gr.includes(x)) { const h = Math.ceil(e * FPS - 1e-6) / FPS; skift += h - e; e = h; } P.push([x, e]); }
const till = e => { const i = Math.min(P.findLastIndex(p => p[1] <= e + 1e-9), P.length - 2), [p, q] = [P[i], P[i + 1]]; return p[0] + (e - p[1]) * (q[0] - p[0]) / (q[1] - p[1]); }, fram = t => P.find(p => p[0] === t)[1];
mkdirSync('plattor/en', { recursive: true });
// kapningarna i kameran (kamera-*.txt, lage-*.txt): hamnar en engelsk bildruta mellan rutan före och efter klippet flyttas den till rutan efter, så att Rust och lagg-pa.py klipper på samma ruta
const KAM = { giraffen: 'kamera-giraff', lejonet: 'kamera-lejon', zebran: 'kamera-zebra', elefanten: 'kamera-elefant', fika: 'kamera-fika', slut: 'lage-slut', 'vagen-in': 'lage-vagen-in' };
const klippen = n => { const k = readFileSync(`plattor/${KAM[n]}.txt`, 'utf8').trim().split('\n').map(r => r.split(' ').map(Number)); return k.flatMap((r, i) => i && (Math.abs(Math.log(r[3] / k[i - 1][3])) > 0.1 || Math.hypot(r[1] - k[i - 1][1], r[2] - k[i - 1][2]) > 60) ? [r[0]] : []); };
const delar = G.map(([n, t0, r], i) => { const e0 = Math.round(fram(gr[i]) * FPS), e1 = Math.round(fram(gr[i + 1]) * FPS);
  if (KAM[n]) { const C = klippen(n), hopp = t => { const c = C.find(c => t > c - 1 / FPS + 1e-4 && t < c); return c == null ? t : Math.round(c * FPS) / FPS; }; console.log(n, 'klipp', C.map(c => c.toFixed(2)).join(' '));
    writeFileSync(`plattor/en/tid-${n}.txt`, Array.from({ length: e1 - e0 }, (_, j) => hopp(Math.max(0, Math.min(till((e0 + j) / FPS) - t0, (r - 1) / FPS))).toFixed(5)).join('\n') + '\n'); }
  return { n, sv: [t0, r], en: [e0 / FPS, e1 - e0] }; });
writeFileSync('plattor/en/karta.json', JSON.stringify({ P, delar, rutor: Math.round(P.at(-1)[1] * FPS), malin: malin.map(m => m.n) }));
console.log(delar.map(d => `${d.n} ${d.sv[1]}→${d.en[1]}`).join('  '), 'längd', P.at(-1)[1].toFixed(2));
for (let i = 1; i < P.length; i++) { const v = (P[i][0] - P[i - 1][0]) / (P[i][1] - P[i - 1][1]), d = G.findLast(g => g[1] <= P[i - 1][0]); if (v < 0.85) console.log(d[0], (P[i - 1][0] - d[1]).toFixed(2), '–', (P[i][0] - d[1]).toFixed(2), 'fart', v.toFixed(2), malin.findLast(m => m.t <= P[i - 1][0])?.n); }
