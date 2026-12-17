// 098: storyboarden (grind 5) i hela världen utan bok (varlden.js). window.tid(t) ritar bilden vid t s: kameran glider mellan radernas vyer, vagnen,
// hästen och traktorn glider till sina nya platser, Fia flyger. Poserna är platta kort ur kort/ (kort.html) och byts per rad; riggarna kommer i
// grind 6. Kortet: 1920 × 1080 i 2x, foten i (960, 1008), 1350 px per världsenhet. s.k = [[kort, x, z, y], …] i rader.mjs. Ingen line boil.
import * as THREE from 'three';
import { duk, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { bild, scenen, urklipp, djup, djupskarpa, lerp, mjuk, k01, v3 } from '/produktion/three-rum/popupbok/uppslag.js';
import { byggVarlden } from './varlden.js';
import { KORTEN, RADER, FIA } from './rader.mjs';

const SC = scenen(), { scen, cam } = SC, O = await byggVarlden(SC), DOF = djupskarpa(SC), PX = 1350, KORT = {};
const SLAG = n => n.startsWith('vagn') ? 'vagn' : n.startsWith('h-') ? 'hast' : n.startsWith('tr-') ? 'trak' : n;   // samma sak i olika poser
const SKUGGA = { vagn: [0.46, 0], hast: [0.3, -0.02], trak: [0.6, 0], 'k-knyter': [0.22, 0] };
for (const n of KORTEN) {   // kortet beskärs till det som syns, annars tar 4K-bilderna för mycket minne
  const i = await bild(`kort/${n}.png`), l = duk(480, 270), x = l.getContext('2d'); x.drawImage(i, 0, 0, 480, 270); const a = x.getImageData(0, 0, 480, 270).data; let [x0, y0, x1, y1] = [480, 270, 0, 0];
  for (let k = 0; k < 480 * 270; k++) if (a[k * 4 + 3] > 4) { const u = k % 480, v = k / 480 | 0; x0 = Math.min(x0, u); x1 = Math.max(x1, u + 1); y0 = Math.min(y0, v); y1 = Math.max(y1, v + 1); }
  [x0, y0] = [Math.max(0, x0 - 2), Math.max(0, y0 - 2)]; [x1, y1] = [Math.min(480, x1 + 2), Math.min(270, y1 + 2)];
  const s = i.width / 480, c = duk((x1 - x0) * s, (y1 - y0) * s); c.getContext('2d').drawImage(i, -x0 * s, -y0 * s); const t = tex(c), g = new THREE.PlaneGeometry((x1 - x0) * 4 / PX, (y1 - y0) * 4 / PX); g.translate(((x0 + x1) * 2 - 960) / PX, (1008 - (y0 + y1) * 2) / PX, 0);
  const m = new THREE.Mesh(g, urklipp(t)); m.customDepthMaterial = djup(t); Object.assign(m.material, { emissive: new THREE.Color('#fff'), emissiveMap: t, emissiveIntensity: 0.1 }); m.visible = false; scen.add(m); KORT[n] = m; }
const SK = Object.fromEntries(Object.entries(SKUGGA).map(([n, [w]]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.25, 0.15), O.KSKUGGA); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scen.add(m); return [n, m]; }));

const resa = u => { const a = 0.18, b = 0.35, v = 1 / (1 - (a + b) / 2); return u < a ? v * u * u / (2 * a) : u < 1 - b ? v * (u - a / 2) : 1 - v * (1 - u) ** 2 / (2 * b); };   // mjuk start, jämn fart, mjukt stopp
const platsen = (s, n) => s?.k?.find(k => SLAG(k[0]) === n);
function vy(i, e) { const s = RADER[i].s, [p, m, f] = O.VY[s.vy](s.g ?? 0); return { p, m, f, d: 1 - 0.035 * e }; }   // d: en svag inglidning i varje bild
function kameran(i, o) {
  const r = RADER[i], till = vy(i, k01(o / r.d)); till.p.lerpVectors(till.m, till.p, till.d);
  if (i && !r.klipp) { const u = mjuk(o / (r.glid ?? 1.3)); if (u < 1) { const f = vy(i - 1, 1); f.p.lerpVectors(f.m, f.p, f.d); till.p.lerpVectors(f.p, till.p, u); till.m.lerpVectors(f.m, till.m, u); till.f = lerp(f.f, till.f, u); } }
  return till;
}
// Fia: [t, x, y, z, storlek, sitter] i rader.mjs, mjuk kurva (Catmull-Rom) mellan punkterna; null = ur bild
const BANA = FIA.map(b => b.map(([id, o, ...p]) => [RADER.find(r => r.id === id).t + o, ...p]));
function fiaVid(t) { for (const b of BANA) if (t >= b[0][0] && t < b.at(-1)[0]) { const i = b.findLastIndex(p => p[0] <= t), u = (t - b[i][0]) / (b[i + 1][0] - b[i][0]), q = n => b[Math.max(0, Math.min(b.length - 1, i + n))];
  return [1, 2, 3, 4, 5].map(k => { const [a, c, d, e] = [-1, 0, 1, 2].map(n => q(n)[k]); return k > 3 ? lerp(c, d, u) : 0.5 * (2 * c + (d - a) * u + (2 * a - 5 * c + 4 * d - e) * u * u + (3 * c - a - 3 * d + e) * u ** 3); }); } return null; }

window.tid = t => {
  const i = RADER.findLastIndex(r => r.t <= t + 1e-6), r = RADER[i], o = t - r.t; O.liv(t);
  for (const m of [...Object.values(KORT), ...Object.values(SK)]) m.visible = false;
  const lista = r.byt && o >= r.byt[0] ? r.byt[1] : r.s.k || [];
  for (const [n, x, z, y = 0] of lista) { const c = SLAG(n), innan = RADER[i - 1], f = lista === r.s.k ? r.s.fran?.[c] ?? (innan?.byt?.[1] ?? innan?.s.k)?.find(k => SLAG(k[0]) === c)?.slice(1) ?? [x, z] : platsen(r.s, c)?.slice(1) ?? [x, z],
    T = lista === r.s.k ? r.flytt ?? 1.3 : 0.5, u = resa(k01((lista === r.s.k ? o : o - r.byt[0]) / T)), m = KORT[n];
    const kor = Math.abs(x - f[0]) > 0.02 && u < 1, xx = lerp(f[0], x, u), zz = lerp(f[1], z, u); m.visible = true;
    m.position.set(xx, SIDA + y + (kor ? (c === 'hast' ? 0.012 : 0.003) * Math.abs(Math.sin(2 * Math.PI * (c === 'hast' ? 1.4 : 2.6) * o)) : 0) + (n === 'puff2' ? 0.05 * o / r.d : 0), zz);
    if (SK[c]) { SK[c].visible = true; SK[c].position.set(xx + SKUGGA[c][1], SIDA + 0.0015, zz + 0.004); } }
  const a = fiaVid(t), b = a && (fiaVid(t + 0.08) || a); O.fia(t, a && v3(...a), b && v3(...b), a?.[3], a?.[4]);
  const k = kameran(i, o); cam.position.copy(k.p); cam.fov = k.f; cam.updateProjectionMatrix(); cam.lookAt(k.m); scen.updateMatrixWorld(true);
  DOF.fokus({ mal: r.s.vy === 'titel' || (r.id === '02' && o < 1) ? k.m : v3(k.m.x, k.m.y, 0.13), blur: 0.0028 }); DOF.komp.render();
  // kritringen i slutet sluter sig mjukt runt kaninen (082: nästan rund, utan boil)
  const iris = document.getElementById('iris'); let h = ''; if (r.iris) { const e = o - r.iris[0], w = e < 1.1 ? lerp(1300, 400, mjuk(e / 1.1)) : lerp(400, 0, mjuk((e - 1.5) / 0.7)), p = v3(...r.iris[1]).project(cam), x = (p.x + 1) * 960, y = (1 - p.y) * 540;
    if (e > 0) h = `<path d="M0 0H1920V1080H0Z${w > 1 ? `M${x - w} ${y}a${w} ${w} 0 1 0 ${2 * w} 0a${w} ${w} 0 1 0 ${-2 * w} 0Z` : ''}" fill="#101010" fill-rule="evenodd"/>${w > 1 ? `<circle cx="${x}" cy="${y}" r="${w}" fill="none" stroke="#FFF8E0" stroke-width="${Math.min(14, w / 4)}"/>` : ''}`; }
  iris.innerHTML = h;
};
window.klar = true;
