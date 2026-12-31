// 104 på ett annat språk (en, de, pl): samma bild vid omräknade tider (verktyg/en-tid.mjs). Läser Malins tider ur ljud/ljudlista.md och längderna i avsnitt/104…/<l>/langder.json (node verktyg/en-tid.mjs).
//   node en-karta.mjs [en|de|pl] [isen|djungeln]   (från nalle-flow/; isen = 106: tiderna ur ljud/is-lista.txt, den svenska utskriften från bygg-gard.py, och kartan heter karta-is.json)
//    -> plattor/<l>/karta.json (hela filmen, för ljud/bygg-ljud.py) och plattor/<l>/tid-<del>.txt (delens svenska s per engelsk bildruta, EN_TID i Rust, EN=<l> i lagg-pa.py)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tidskarta } from '../../../verktyg/en-tid.mjs';
// resorna med utskrift från bygg-gard.py. del: delarnas svenska rutor; saknas de räknas de ur utskriftens första rad (delar {…} slut … film …)
const RESOR = { isen: { mapp: '106-bussen-till-isen', lista: 'is-lista.txt', karta: '-is' },
  djungeln: { mapp: '107-bussen-till-djungeln', lista: 'djungel-lista.txt', karta: '-djungeln', namn: { fika: 'fika-djungeln', slut: 'slut-djungeln' }, vagen: 'vagen-in-djungeln' },
  berlin: { mapp: '128-bussen-till-berlin', lista: 'berlin-lista.txt', karta: '-berlin', namn: { fika: 'fika-berlin', slut: 'slut-berlin' }, vagen: 'vagen-in-berlin' },
  washington: { mapp: '130-bussen-till-washington', lista: 'washington-lista.txt', karta: '-washington', namn: { fika: 'fika-washington', slut: 'slut-washington' }, vagen: 'vagen-in-washington' },
  madagaskar: { mapp: '123-bussen-till-madagaskar', lista: 'mada-lista.txt', karta: '-madagaskar', namn: { fika: 'fika-madagaskar', slut: 'slut-madagaskar' }, vagen: 'vagen-in-madagaskar' },
  bondgarden: { mapp: '108-bussen-till-bondgarden', lista: 'gard-lista.txt', karta: '-bondgarden', namn: { fika: 'gard-fika', slut: 'gard-slut' }, vagen: 'gard-vagen-in' } };
const urListan = r => { const m = readFileSync(`ljud/${r.lista}`, 'utf8').match(/^delar \{(.*)\} slut ([\d.]+) film ([\d.]+)/), d = [...m[1].matchAll(/'([^']+)': ([\d.]+)/g)].map(x => [r.namn[x[1]] ?? x[1], Math.round(x[2] * 30)]);
  const g = [['intro', 0], [r.vagen, 300], ...d, ['kort', Math.round(m[2] * 30)], ['', Math.round(m[3] * 30)]]; return g.slice(0, -1).map(([n, a], i) => [n, g[i + 1][1] - a]); };
const SPR = process.argv[2] ?? 'en', PLATS = process.argv[3], IS = !!PLATS, R = PLATS && RESOR[PLATS], L = JSON.parse(readFileSync(`../../../avsnitt/${R ? R.mapp : '104-bussen-till-savannen'}/${SPR}/langder.json`)), FPS = 30;
const DEL = R?.namn ? urListan(R) : IS ? [['intro', 300], ['vagen-in-is', 438], ['salen', 890], ['raven', 1028], ['valen', 1024], ['fika-is', 2295], ['isbjornen', 1093], ['slut-is', 1325], ['kort', 201]] : [['intro', 300], ['vagen-in', 438], ['giraffen', 876], ['lejonet', 898], ['zebran', 918], ['fika', 2184], ['elefanten', 998], ['slut', 1238], ['kort', 201]];   // rutor i den svenska filmen
const s = x => { const [m, r] = x.split(':'); return +m * 60 + +r; }, malin = [], ljud = [], nalle = [];
if (IS) for (const rad of readFileSync(`ljud/${R.lista}`, 'utf8').split('\n')) { const m = rad.match(/^(\d+:[\d.]+) (MALIN)?\s*(\S+)/); if (!m) continue;
  const n = m[3].replace('.m4a', ''); if (m[2]) malin.push({ t: s(m[1]), sv: L[n][0], en: L[n][1], ord: L[n][2], n }); else if (!n.includes('jingel')) { ljud.push(s(m[1])); if (/(^|\/)(brum|nalle)-/.test(n)) nalle.push(s(m[1])); } }
else for (const rad of readFileSync('ljud/ljudlista.md', 'utf8').split('\n')) { const c = rad.replace(/^\||\|$/g, '').split('|').map(x => x.trim());
  if (c.length !== 8 || !c[3].startsWith('`')) continue; const t = s(c[0]), f = c[3].slice(1, -5);
  if (c[2] === 'Malin') { const n = L[f] ? f : Object.keys(L).find(k => k.startsWith(f.replace('malin-', '') + '-')); malin.push({ t, sv: L[n][0], en: L[n][1], ord: L[n][2], n }); }
  else if (c[2] !== 'B' && !f.startsWith('savann')) { ljud.push(t); if (/^(brum|nalle)-/.test(f)) nalle.push(t); } }
// nallen pratar inte i mun på berättaren (Sanna 24/12, 104 en 0:19: "avoid overlapping talk"): ett nalleläte som på svenska börjar i replikens sista 0,6 s
// ("Hej nallen!" – "hej") börjar på språket först när repliken är slut. Flyttat hela bildrutor, så att delarna efter får samma tider som förut
for (const m of malin) for (const t of nalle) { const u = t - m.t; if (!m.ord && u > m.sv - 0.6 && u < m.sv && m.en + 0.05 > u) m.ord = [[u, u + Math.ceil((m.en + 0.05 - u) * FPS - 1e-6) / FPS]]; }
const K = tidskarta(malin, ljud), P = [];   // skarvarna hamnar på hela engelska bildrutor, så att bild och ljud aldrig glider isär
let a = 0, skift = 0; const G = DEL.map(([n, r]) => { const g = [n, a / FPS, r]; a += r; return g; }), gr = [...G.map(g => g[1]), a / FPS];
for (const x of [...new Set([...K.P.map(p => p[0]), ...gr])].sort((p, q) => p - q)) { let e = K.fram(x) + skift; if (gr.includes(x)) { const h = Math.ceil(e * FPS - 1e-6) / FPS; skift += h - e; e = h; } P.push([x, e]); }
const till = e => { const i = Math.min(P.findLastIndex(p => p[1] <= e + 1e-9), P.length - 2), [p, q] = [P[i], P[i + 1]]; return p[0] + (e - p[1]) * (q[0] - p[0]) / (q[1] - p[1]); }, fram = t => P.find(p => p[0] === t)[1];
mkdirSync(`plattor/${SPR}`, { recursive: true });
// kapningarna i kameran (kamera-*.txt, lage-*.txt): hamnar en engelsk bildruta mellan rutan före och efter klippet flyttas den till rutan efter, så att Rust och lagg-pa.py klipper på samma ruta
const KAM = { giraffen: 'kamera-giraff', lejonet: 'kamera-lejon', zebran: 'kamera-zebra', elefanten: 'kamera-elefant', fika: 'kamera-fika', slut: 'lage-slut', 'vagen-in': 'lage-vagen-in',
  salen: 'kamera-sal', raven: 'kamera-rav', valen: 'kamera-val', isbjornen: 'kamera-isbjorn', 'fika-is': 'kamera-fika-is', 'slut-is': 'lage-slut-is', 'vagen-in-is': 'lage-vagen-in-is',
  grodan: 'kamera-groda', apan: 'kamera-apa', sengangaren: 'kamera-sengangare', papegojan: 'kamera-papegoja', 'fika-djungeln': 'kamera-fika-djungeln', 'slut-djungeln': 'lage-slut-djungeln', 'vagen-in-djungeln': 'lage-vagen-in-djungeln',
  sparven: 'kamera-sparv', sparvagnen: 'kamera-sparvagn', vildsvinet: 'kamera-vildsvin', stenbjornen: 'kamera-stenbjorn', 'fika-berlin': 'kamera-fika-berlin', 'slut-berlin': 'lage-slut-berlin', 'vagen-in-berlin': 'lage-vagen-in-berlin',
  tvattbjornen: 'washington-kamera-tvatt', vitahuset: 'washington-kamera-hus', gasen: 'washington-kamera-gas', washingtontornet: 'washington-kamera-torn', 'fika-washington': 'kamera-fika-washington', 'slut-washington': 'lage-slut-washington', 'vagen-in-washington': 'lage-vagen-in-washington',
  lemuren: 'kamera-lemur', flamingon: 'kamera-flamingo', geckon: 'kamera-gecko', kameleonten: 'kamera-kameleont', 'fika-madagaskar': 'kamera-fika-madagaskar', 'slut-madagaskar': 'lage-slut-madagaskar', 'vagen-in-madagaskar': 'lage-vagen-in-madagaskar',
  kon: 'kamera-gard-kon', grisen: 'kamera-gard-grisen', honan: 'kamera-gard-honan', 'gard-fika': 'kamera-gard-fika', 'lamm-a': 'kamera-gard-lamm-a', 'lamm-ute': 'lage-gard-lamm-ute', 'lamm-b': 'kamera-gard-lamm-b', 'gard-slut': 'lage-gard-slut', 'gard-vagen-in': 'lage-gard-vagen-in' };
const klippen = n => { const k = readFileSync(`plattor/${KAM[n]}.txt`, 'utf8').trim().split('\n').map(r => r.split(' ').map(Number)); return k.flatMap((r, i) => i && (Math.abs(Math.log(r[3] / k[i - 1][3])) > 0.1 || Math.hypot(r[1] - k[i - 1][1], r[2] - k[i - 1][2]) > 60) ? [r[0]] : []); };
const delar = G.map(([n, t0, r], i) => { const e0 = Math.round(fram(gr[i]) * FPS), e1 = Math.round(fram(gr[i + 1]) * FPS);
  if (KAM[n]) { const C = klippen(n), hopp = t => { const c = C.find(c => t > c - 1 / FPS + 1e-4 && t < c); return c == null ? t : Math.round(c * FPS) / FPS; }; 
    // en ruta precis på klippet läggs 1 ms efter, annars kan nallen klippa en ruta före bakgrunden (107, sengångaren 18,80 s). Inte 104 och 106, som är färdiga
    // vägen in: samma sak där åkningen in i bussen slutar (3,6 s före delens slut). Annars saknas nallen i en ruta (128 tyska, 23,5 s)
    const G2 = n === R?.vagen ? [...C, r / FPS - 3.6] : C, efter = t => R?.namn && G2.some(c => Math.abs(t - c) < 2e-3) ? t + .002 : t; console.log(n, 'klipp', C.map(c => c.toFixed(2)).join(' '));
    writeFileSync(`plattor/${SPR}/tid-${n}.txt`, Array.from({ length: e1 - e0 }, (_, j) => efter(hopp(Math.max(0, Math.min(till((e0 + j) / FPS) - t0, (r - 1) / FPS)))).toFixed(5)).join('\n') + '\n'); }
  return { n, sv: [t0, r], en: [e0 / FPS, e1 - e0] }; });
writeFileSync(`plattor/${SPR}/karta${R?.karta ?? ''}.json`, JSON.stringify({ P, delar, rutor: Math.round(P.at(-1)[1] * FPS), malin: malin.map(m => m.n) }));
console.log(delar.map(d => `${d.n} ${d.sv[1]}→${d.en[1]}`).join('  '), 'längd', P.at(-1)[1].toFixed(2));
for (let i = 1; i < P.length; i++) { const v = (P[i][0] - P[i - 1][0]) / (P[i][1] - P[i - 1][1]), d = G.findLast(g => g[1] <= P[i - 1][0]); if (v < 0.85) console.log(d[0], (P[i - 1][0] - d[1]).toFixed(2), '–', (P[i][0] - d[1]).toFixed(2), 'fart', v.toFixed(2), malin.findLast(m => m.t <= P[i - 1][0])?.n); }
