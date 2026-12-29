// 065 Våren i boken, grind 6: hela scenen i Kritans bok. Förlaga: 062 scener/boken/boken.js (kortmotorn, kontaktskuggan, figuren
// på kortet, kritan på en 3D-yta, kameran, skärpedjupet, ljudet). Uppslaget och vyerna ur storyboard/uppslaget.js (samma som storyboarden),
// rörelserna som manus.md "Så rör det sig". Scenens t = 0 är rad 01 (loggan, rad 00, läggs på i sammansättningen).
//   node avsnitt/065-varen-i-boken/scener/render.mjs avsnitt/065-varen-i-boken/scener/boken --snabb
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, kl, k01, lerp, mjuk, bump, reser, v3, bild, rader, scenen, dataUrl, kontur, mat, djup, vik, stall, PARM, fallning, figurKort,
  renaOgon, kritan, ljuset, djupskarpa, kamera, starta, SLUTET, SHORT } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, KH, BO_OFF, MH, TH, MUSPOS, LUFT, INSEKTER, byggUppslaget } from '/avsnitt/065-varen-i-boken/storyboard/uppslaget.js';
import { fagelBo, maskDuk, RAM, UNGE_X, MUN } from './fagelungar.js';

// ---- raderna ----
const RD = rader(await import('/avsnitt/065-varen-i-boken/storyboard/rader.mjs')), { RAD, RR, S, LN, MAL, SVAR, DURATION, rad, GLES, EN, DE, PL } = RD;
const ORD = (id, n, s) => MAL(id, n) + s;   // ett ord i replik n, s in i röstfilen
// Orden i Shannys engelska filer (whisper -ml 1 + silencedetect −32 dB, 2026-12-04). sv = Malins (uppmätta 2026-11-27, se nedan)
// Mamas tyska (whisper dtw + silencedetect −32 dB, 2026-12-13); sol: 0,75/0,86 s in i de ordlösa raderna 07 och 20b
// Julias polska (whisper dtw + silencedetect −32 dB, 2026-12-14)
const O = PL
  ? { upp: [1.00, 0.91, 0.92], siffra: [0.87, 0.77, 0.93], rakna: [0.05, 0.72, 1.35], agg: [0.06, 0.75, 1.41], fjaril: 0.05, piga: 0.12, bo: 0.39,
      hejBlommor: 0.43, hejFjaril: 0.37, hejPiga: 1.65, hejBo: 0.35, fagel: [0.06, 0.77, 1.46], sol: [0.75, 0.86] }
  : DE
  ? { upp: [1.26, 1.26, 1.26], siffra: [1.00, 1.02, 0.98], rakna: [0.07, 0.71, 1.31], agg: [0.07, 0.70, 1.31], fjaril: 0.30, piga: 0.62, bo: 0.40,
      hejBlommor: 0.52, hejFjaril: 0.36, hejPiga: 1.60, hejBo: 0.40, fagel: [0.07, 0.89, 1.66], sol: [0.75, 0.86] }
  : EN
  ? { upp: [1.74, 1.80, 1.90], siffra: [1.71, 1.49, 1.59], rakna: [0.06, 0.79, 1.49], agg: [0.05, 0.84, 1.67], fjaril: 0.29, piga: 0.56, bo: 0.10,
      hejBlommor: 0.41, hejFjaril: 0.23, hejPiga: 1.95, hejBo: 0.28, fagel: [0.05, 1.52, 2.70], sol: [0.75, 0.86] }
  : { upp: [2.35, 2.48, 2.39], siffra: [1.64, 1.54, 1.45], rakna: [0.07, 1.10, 2.20], agg: [0.05, 0.98, 1.97], fjaril: 0.24, piga: 0.59, bo: 0.35,
      hejBlommor: 0.5, hejFjaril: 0.5, hejPiga: 1.9, hejBo: 0.62, fagel: [0.05, 1.08, 2.13], sol: [1.35, 1.0] };

// Orden, uppmätta 2026-11-27 (whisper-cli large-v3-turbo + ljudets energi, sekunder in i röstfilen)
const UPP = { rod: ORD('14', 22, O.upp[0]), gul: ORD('15', 24, O.upp[1]), lila: ORD('19', 29, O.upp[2]) };   // "upp": blomman reser sig
const SIFFRA_T = [ORD('14b', 23, O.siffra[0]), ORD('15b', 25, O.siffra[1]), ORD('19b', 30, O.siffra[2])];   // "En!", "Två!", "Tre!"
const RAKNA = O.rakna.map(s => ORD('20', 31, s));   // "En, två, tre." (rad 20)
const AGG = O.agg.map(s => ORD('24c', 40, s));     // "Ett, två, tre små ägg."
const ORD_FJARIL = ORD('22', 34, O.fjaril), ORD_PIGA = ORD('22b', 35, O.piga), ORD_BO = ORD('24b', 39, O.bo);
// hej då (Sanna 2026-12-02, v4-tagningarna 61–63, whisper 2/12): "blommorna" 0,49, "fjärilen" 0,47, "nyckelpigan" 1,87, "fågelboet" ca 0,6
const HEJ_BLOMMOR = ORD('26b', 61, O.hejBlommor), HEJ_FJARIL = ORD('26c', 62, O.hejFjaril), HEJ_PIGA = ORD('26c', 62, O.hejPiga), HEJ_BO = ORD('26d', 63, O.hejBo);

// ---- renderaren ----
const SC = scenen(), { scen, cam } = SC;

// ---- uppslaget: boken, korten, koordinaterna och vyerna ur storyboard/uppslaget.js (samma som storyboarden) ----
const { insida, satt, kort, BAK, SOLEN, MOLNEN, SKOG, LOVTRAD, BUSKE_K, TULPAN, TB, GUL_R, KSKUGGA, ROSA_K, GULA_K, KANNA_K, KANNA_R, BOET, BO, solMin, VY } = await byggUppslaget(scen);
const KNOPP_BILD = '/produktion/three-rum/popupbok/bilder/tulpan-gul-knopp';
const KONTUR = { knopp: await kontur(KNOPP_BILD + '-kontur.json'), vattenkanna: await kontur(`${RQ}vattenkanna/cut/vattenkanna-kontur.json`) };
// knoppens detaljstreck, mätta i tulpan-gul-knopp.png: den gula toppens v och vecket mitt på knoppen
KONTUR.knopp = [KONTUR.knopp[0], 'M118 27 Q123 42 128 60 Q137 44 142 28', 'M125 64 Q98 136 118 202'];
const KANNA_URL = await dataUrl(RQ + 'vattenkanna/cut/vattenkanna.png');

// ---- fjärilen och nyckelpigan: ritade i kod (prov/insekter/prov.js, Sanna valde kod 2026-11-27) ----
// Vaxkorn med kritYta, vit kant 3 px i bild och line boil 2,5 px i bild (räknat mot kamerans avstånd), ny brusbild 6 gånger/s.
let KANT = 14, BOIL = 3, fas = 0;
const brus = (i, k) => Math.sin(i * 12.9898 + k * 78.233 + fas * 37.719) * 43758.5453 % 1;
function blob(x, cx, cy, rx, ry, rot = 0, n = 48) {
  x.beginPath();
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, j = 1 + BOIL / Math.max(rx, ry) * brus(i % n, cx + cy);
    const px = Math.cos(a) * rx * j, py = Math.sin(a) * ry * j;
    x.lineTo(cx + px * Math.cos(rot) - py * Math.sin(rot), cy + px * Math.sin(rot) + py * Math.cos(rot)); }
  x.closePath();
}
const streck = (x, pts, w, farg) => { x.strokeStyle = farg; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath();
  pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a + BOIL * 0.5 * brus(i, a), b + BOIL * 0.5 * brus(i + 7, b))); x.stroke(); };
function krit(x, f, farg, ljus, mork) {
  const W = x.canvas.width, H = x.canvas.height, m = duk(W, H), mx = m.getContext('2d'); mx.fillStyle = '#000'; f(mx); mx.fill();
  const c = duk(W, H), y = c.getContext('2d'); kritYta(y, W, H, farg, ljus, mork, 1.4);
  y.globalCompositeOperation = 'destination-in'; y.drawImage(m, 0, 0); x.drawImage(c, 0, 0);
}
const vit = (x, f) => { f(x); x.fillStyle = '#FFF'; x.fill(); x.strokeStyle = '#FFF'; x.lineWidth = KANT * 2; x.lineJoin = 'round'; x.stroke(); };
// nyckelpigan (Sanna 28/11 2:47 "polish nyckelpiga"): rund kupa med en ljusare och en mörkare sida i kritan, ett svart halsparti med två
// vita fläckar, litet huvud med klubbor på antennerna, skarven som öppnar sig lite nedtill, sju jämna prickar och sex korta böjda ben
function nyckelpiga(steg) {   // uppifrån, huvudet uppåt; steg 0/1 växlar benen (tre och tre)
  const K2 = 2, c = duk(300 * K2, 340 * K2), x = c.getContext('2d'), cx = 150, cy = 205, B0 = BOIL; x.scale(K2, K2); BOIL = B0 * 0.6;
  const ben = [-1, 1].flatMap(s => [-52, 2, 54].map((dy, i) => { const g = ((i + steg) % 2 ? 1 : -1) * (s > 0 ? 1 : -1) * 7, r = [84, 96, 80][i];
    return [[cx + s * (r - 16), cy + dy], [cx + s * (r + 14), cy + dy * 1.12 - 6 + g], [cx + s * (r + 24), cy + dy * 1.3 + 12 + g]]; }));
  const ant = [-1, 1].map(s => [[cx + s * 14, 82], [cx + s * 25, 56], [cx + s * 42, 46]]);
  const kropp = y => blob(y, cx, cy, 98, 96), hals = y => blob(y, cx, 122, 62, 34), huvud = y => blob(y, cx, 92, 34, 24);
  const bage = (y, p) => { y.beginPath(); y.moveTo(...p[0]); y.quadraticCurveTo(...p[1], ...p[2]); };
  x.save(); x.strokeStyle = x.fillStyle = '#FFF'; x.lineCap = x.lineJoin = 'round'; x.lineWidth = 13 + KANT * 2; for (const p of ben) { bage(x, p); x.stroke(); }
  x.lineWidth = 8 + KANT * 2; for (const p of ant) { bage(x, p); x.stroke(); x.beginPath(); x.arc(...p[2], 7 + KANT, 0, 7); x.fill(); }
  vit(x, kropp); vit(x, hals); vit(x, huvud); x.restore();
  x.save(); x.strokeStyle = x.fillStyle = '#2A1F1A'; x.lineCap = 'round'; x.lineWidth = 13; for (const p of ben) { bage(x, p); x.stroke(); }
  x.lineWidth = 8; for (const p of ant) { bage(x, p); x.stroke(); x.beginPath(); x.arc(...p[2], 7, 0, 7); x.fill(); } x.restore();
  const kr = (f, ...q) => { const d = duk(300, 340); krit(d.getContext('2d'), f, ...q); x.drawImage(d, 0, 0, 300, 340); };
  kr(huvud, '#2A1F1A', '#3A302A', '#1C1410'); kr(hals, '#2A1F1A', '#3A302A', '#1C1410');
  x.fillStyle = '#FFF3E2'; for (const s of [-1, 1]) { blob(x, cx + s * 40, 114, 11, 9, s * 0.5, 20); x.fill(); }
  kr(kropp, '#E8322E', '#F4594A', '#CE2823');
  x.save(); kropp(x); x.clip();   // kupan: en mjuk mörkare kant nedtill till höger och en kritglans uppe till vänster
  const g = x.createRadialGradient(cx - 26, cy - 34, 30, cx, cy, 108); g.addColorStop(0, 'rgba(255,130,105,0.32)'); g.addColorStop(0.55, 'rgba(255,130,105,0)'); g.addColorStop(0.78, 'rgba(120,10,10,0)'); g.addColorStop(1, 'rgba(120,10,10,0.3)');
  x.fillStyle = g; x.fillRect(0, 0, 300, 340);
  x.fillStyle = '#2A1F1A'; x.beginPath(); x.moveTo(cx - 3, cy - 98); x.lineTo(cx + 3, cy - 98); x.lineTo(cx + 2.5, cy + 60); x.lineTo(cx + 9, cy + 98); x.lineTo(cx - 9, cy + 98); x.lineTo(cx - 2.5, cy + 60); x.fill();
  blob(x, cx, cy - 72, 21, 19, 0, 28); x.fill();
  for (const [dx, dy, r] of [[-46, -30, 17], [46, -30, 17], [-60, 24, 15], [60, 24, 15], [-32, 60, 14], [32, 60, 14]]) { blob(x, cx + dx, cy + dy, r, r, 0, 28); x.fill(); }
  x.restore();
  x.strokeStyle = 'rgba(255,225,210,0.75)'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, 78, Math.PI * 1.13, Math.PI * 1.27); x.stroke();
  BOIL = B0; return c;
}
function vinge(s) {   // en vinge (s = -1 vänster, 1 höger), roten vid x = 0 för höger, x = W för vänster
  const c = duk(230, 300), x = c.getContext('2d'), r = s > 0 ? 18 : 212, u = (dx, dy) => [r + s * dx, dy];
  const over = y => blob(y, ...u(100, 100), 96, 84, s * -0.35), under = y => blob(y, ...u(78, 222), 66, 62, s * 0.3);
  vit(x, over); vit(x, under);
  krit(x, y => { over(y); y.fill(); under(y); }, '#FF8A1F', '#FFA64A', '#E8700E');
  krit(x, y => blob(y, ...u(128, 88), 22, 22, 0, 20), '#FFC61A', '#FFD958', '#F0B000');
  krit(x, y => blob(y, ...u(88, 232), 17, 17, 0, 20), '#FFC61A', '#FFD958', '#F0B000');
  return c;
}
function fjarilKropp() {
  const c = duk(120, 340), x = c.getContext('2d'), k = [[60, 92], [60, 300]], a = [-1, 1].map(s => [[60, 92], [60 + s * 22, 40], [60 + s * 38, 26], [60 + s * 30, 16]]);
  x.strokeStyle = '#FFF'; x.lineCap = 'round'; for (const p of [k, ...a]) { x.lineWidth = (p === k ? 26 : 8) + KANT * 2; x.beginPath(); x.moveTo(...p[0]); p.slice(1).forEach(q => x.lineTo(...q)); x.stroke(); }
  for (const p of a) streck(x, p, 8, '#4A2A18'); streck(x, k, 26, '#5A341E');
  return c;
}
// ---- tulpanerna i rörelse (Sanna 28/11 0:07 "knopp and then slå ut", 0:49 "can transition to hängande blomma be better"): mellan bilderna
// knopp, uppe och hänger ritas blomman i kod på ett eget kort med samma fot och skala. k 0 = uppe, 1 = hänger: stjälken böjer sig (varje
// bits riktning och längd tonas), kronan följer stjälkens ände, bladen viker sig. Slår ut: kronan växer fram ur knoppen. I ändlägena
// tonas den riktiga bilden in i samma duk, så bytet syns inte. Punkterna är mätta i bilderna (px från foten, y neråt).
const MD = { W: 560, H: 490, fx: 230, fy: 480 };
const hamta = i => i.image ?? i;
const VAG = {   // [punkt, halva bredden]
  stam: [[[0, -14], [0, -60], [0, -105], [0, -150], [0, -185], [0, -210], [0, -234]], [[-1, -14], [-2, -110], [0, -200], [20, -290], [70, -350], [126, -328], [152, -278]]],
  v: [[[-18, -22], [-50, -82], [-77, -137], [-97, -185], [-108, -216]], [[-24, -22], [-56, -100], [-80, -162], [-124, -138], [-158, -80]]],
  h: [[[18, -22], [50, -82], [77, -137], [97, -187], [109, -220]], [[14, -22], [34, -84], [62, -122], [98, -92], [140, -32]]],
}, BR = { stam: [[12, 12, 11, 11, 11, 11, 11], [12, 12, 11, 11, 12, 11, 11]], v: [[10, 23, 25, 20, 5], [12, 22, 25, 25, 6]], h: [[10, 23, 25, 20, 5], [12, 22, 23, 22, 6]] };
function bojd(n, k, sx = 1) {   // vägen vid k: bitarnas vinkel och längd tonas, summeras från foten
  const [A, B] = VAG[n], Bx = B.map(([x, y]) => [x * sx, y]), P = [[lerp(A[0][0], Bx[0][0], k), lerp(A[0][1], Bx[0][1], k)]];
  for (let i = 1; i < A.length; i++) { const d = (p, q) => [Math.atan2(q[1] - p[1], q[0] - p[0]), Math.hypot(q[0] - p[0], q[1] - p[1])];
    const [a0, l0] = d(A[i - 1], A[i]), [a1, l1] = d(Bx[i - 1], Bx[i]); let da = a1 - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
    const a = a0 + da * k, l = lerp(l0, l1, k), q = P.at(-1); P.push([q[0] + l * Math.cos(a), q[1] + l * Math.sin(a)]); }
  return P;
}
function band(P, W) {   // ett band med mjuk mittlinje och bredden W: en sluten kontur
  const cr = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3), M = [], n = P.length - 1;
  for (let i = 0; i < n; i++) for (let j = 0; j < 10 + (i === n - 1 ? 1 : 0); j++) { const u = j / 10, g = q => P[kl(0, n, q)];
    M.push([0, 1].map(e => cr(g(i - 1)[e], g(i)[e], g(i + 1)[e], g(i + 2)[e], u)).concat(lerp(W[i], W[Math.min(n, i + 1)], mjuk(u)))); }
  const V = [], H = []; M.forEach(([x, y, w], i) => { const a = M[Math.max(0, i - 1)], b = M[Math.min(M.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    V.push([x + nx * w, y + ny * w]); H.unshift([x - nx * w, y - ny * w]); });
  return new Path2D('M' + [...V, ...H].map(q => q.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z');
}
const GRON = (() => { const c = duk(MD.W, MD.H), x = c.getContext('2d'); kritYta(x, MD.W, MD.H, '#54B350', '#74C56C', '#479E45', 1.2); return c; })();
const MORF = {};
for (const fl of ['rod', 'gul', 'lila']) {
  const T = TULPAN[fl], c = duk(MD.W, MD.H), k = kort(tex(c), TH * MD.H / hamta(T.uppe.m.material.map).height, T.x, T.z, { flik: false });
  // bilderna (beskurna som korten) och var foten sitter i dem; korten är centrerade kring foten, den hängande kring FOTFR
  const bi = l => hamta(T[l].m.material.map), hb = bi('hanger'), hfx = hb.width / 2 - (k0 => (T.hanger.m.geometry.computeBoundingBox(), (T.hanger.m.geometry.boundingBox.min.x + T.hanger.m.geometry.boundingBox.max.x) / 2 / k0))(T.hanger.h / hb.height);
  k.m.geometry.translate((MD.W / 2 - MD.fx) * k.h / MD.H, -(MD.H - MD.fy) * k.h / MD.H, 0);
  // kronorna: den öppna ur uppe (rad 0–205), den hängande ur hänger (allt som inte är grönt, till höger), knoppen ur knopp
  const klipp = (i, x0, y0, w, h) => {   // urklippet, bara det som hänger ihop med mitten (bladspetsarna i rutan bort)
    const d = duk(w, h), q = d.getContext('2d'); q.drawImage(i, -x0, -y0); const D = q.getImageData(0, 0, w, h), a = D.data, sett = new Uint8Array(w * h), ko = [Math.floor(h / 2) * w + Math.floor(w / 2)];
    while (ko.length) { const p = ko.pop(); if (sett[p] || a[p * 4 + 3] < 8) continue; sett[p] = 1; const px = p % w; if (px) ko.push(p - 1); if (px < w - 1) ko.push(p + 1); if (p >= w) ko.push(p - w); if (p < w * (h - 1)) ko.push(p + w); }
    for (let p = 0; p < w * h; p++) if (!sett[p]) a[p * 4 + 3] = 0; q.putImageData(D, 0, 0); return d; };
  const u = bi('uppe'), kn = bi('knopp'), KY = 204, hx0 = Math.round(hb.width * 0.6), kronaH = klipp(hb, hx0, 82, hb.width - hx0, 184);
  MORF[fl] = { c, k, u, kn, hb, hfx, KY, krona: klipp(u, 0, 0, u.width, KY), knopp: klipp(kn, 0, 0, kn.width, KY), kronaH, hx0, sx: fl === 'rod' ? 1 : fl === 'gul' ? 0.93 : 0.91, nyckel: '' };
  k.m.visible = false;
}
function ritaMorf(fl, n, v) {   // n: 'ut' (v 0 knopp → 1 uppe) eller 'boj' (v 0 uppe → 1 hänger, kan gå lite över)
  const M = MORF[fl], ny = n + v.toFixed(3); if (ny === M.nyckel) return; M.nyckel = ny;
  const x = M.c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, MD.W, MD.H); x.translate(MD.fx, MD.fy);
  const ub = -M.u.height;   // uppe-bildens överkant från foten
  if (n === 'ut') {   // stjälken och bladen stilla, kronan öppnar sig ur knoppen med en liten överslagning
    const R = M.u.height - M.KY; x.drawImage(M.u, 0, M.KY, M.u.width, R, -M.u.width / 2, -R, M.u.width, R);
    const o = reser(k01((v - 0.22) / 0.78)), tryck = bump(0, 0.3, v, 0.15), kb = ub + M.KY + 1;
    const lagg = (b, sx, sy, a) => { x.save(); x.globalAlpha = a; x.translate(0, kb); x.scale(sx, sy); x.drawImage(b, -b.width / 2, -b.height); x.restore(); };
    if (v > 0.22) lagg(M.krona, lerp(0.6, 1, o), lerp(0.88, 1, o), 1);
    const ner = mjuk((v - 0.26) / 0.36);   // det gröna höljet drar sig ner mot foten av kronan (tonas inte, då blev det brunt)
    if (ner < 1) lagg(M.knopp, (1 + 0.07 * tryck + 0.1 * k01((v - 0.22) / 0.2)) * (1 - 0.65 * ner), (1 - 0.07 * tryck) * (1 - 0.92 * ner), 1);
  } else {
    const k = v, S = bojd('stam', k, M.sx), vl = bojd('v', k), hl = bojd('h', k), W = e => BR[e][0].map((a, i) => lerp(a, BR[e][1][i], kl(0, 1, k)));
    const delar = [band(vl, W('v')), band(hl, W('h')), band(S, W('stam'))];
    x.fillStyle = x.strokeStyle = '#FFF'; x.lineJoin = 'round'; x.lineWidth = 10; for (const d of delar) { x.stroke(d); x.fill(d); }
    // foten (platta) ur bilden, stilla
    x.drawImage(M.u, 0, M.u.height - 36, M.u.width, 36, -M.u.width / 2, -36, M.u.width, 36);
    for (const d of delar) { x.save(); x.clip(d); x.drawImage(GRON, -MD.fx, -MD.fy); x.restore(); }
    // kronan vid stjälkens ände: den öppna roteras och smalnar, den hängande tonas in i samma läge (båda växer ur fästet)
    const [ax, ay] = S.at(-1), [bx, by] = S.at(-2), kk = kl(0, 1.1, k), vink = lerp(-Math.PI / 2, 72 * Math.PI / 180, kk) + 0;
    const till = mjuk((k - 0.45) / 0.45);
    x.save(); x.translate(ax, ay); x.rotate(vink + Math.PI / 2); x.scale(lerp(1, 0.8, kk), lerp(1, 0.88, kk)); x.globalAlpha = till > 0.98 ? 0 : 1; x.drawImage(M.krona, -M.krona.width / 2, 6 - M.krona.height); x.restore();
    const fa = [152 * M.sx, -278];   // fästet i den hängande bilden
    x.save(); x.globalAlpha = till; x.translate(ax, ay); x.rotate((k - 1) * 162 * Math.PI / 180); x.translate(-fa[0], -fa[1]);
    x.beginPath(); x.rect(M.hx0 - M.hfx, -M.hb.height + 82, 300, 184); x.clip(); x.drawImage(M.kronaH, M.hx0 - M.hfx, -M.hb.height + 82); x.restore();
    // ändlägena: den riktiga bilden tonas in
    const a0 = 1 - k01(k / 0.025), a1 = k01((k - 0.975) / 0.025);
    if (a0 > 0) { x.globalAlpha = a0; x.drawImage(M.u, -M.u.width / 2, ub); }
    if (a1 > 0) { x.globalAlpha = a1; x.drawImage(M.hb, -M.hfx, -M.hb.height); }
    x.globalAlpha = 1;
  }
  M.k.m.material.map.needsUpdate = true;
}
const insMat = map => new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide });
const plan = (c, w, h) => { const map = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), insMat(map)); m.customDepthMaterial = djup(map); return m; };
const byt = (m, c) => { m.material.map.image = c; m.material.map.needsUpdate = true; m.customDepthMaterial.map = m.material.map; };
const NH = 0.045, FH = 0.056;   // fjärilen 0,075 → 0,056 (Sanna 28/11 2:53 "smaller butterfly")
const NYCKELPIGA = plan(nyckelpiga(0), NH * 300 / 340, NH); scen.add(NYCKELPIGA);
// insekterna kastar ingen hård skugga på blomman och musens panna (Sanna 28/11 "polish shadows"), bara en liten mjuk fläck under
const INSKUGGA = (w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), KSKUGGA); m.renderOrder = 2; scen.add(m); return m; };
const NSK = INSKUGGA(NH * 0.95, NH * 0.95), FSK = INSKUGGA(FH * 0.9, FH * 0.75);
const FJARIL = new THREE.Group(), VL = new THREE.Group(), VR = new THREE.Group();
const vl = plan(vinge(-1), FH * 230 / 300, FH), vr = plan(vinge(1), FH * 230 / 300, FH), kr = plan(fjarilKropp(), FH * 120 / 340, FH);
vl.geometry.translate(-FH * 230 / 300 / 2, 0, 0); vr.geometry.translate(FH * 230 / 300 / 2, 0, 0); kr.position.z = 0.001;
VL.add(vl); VR.add(vr); FJARIL.add(VL, VR, kr); scen.add(FJARIL);
let insFas = -1;
function ritaInsekter(t, steg) {   // ny brusbild 6 gånger/s, kanten och boilen i texturens px räknade mot kamerans avstånd
  const f = Math.floor(t * 6), k = `${f}-${steg}`; if (k === insFas) return; insFas = k; fas = f;
  const pxPerTex = m => { const d = m.getWorldPosition(v3()).sub(cam.position).dot(cam.getWorldDirection(v3())) || 1; return 540 / (d * Math.tan(cam.fov * Math.PI / 360)) * (NH / 340); };
  let s = pxPerTex(NYCKELPIGA); BOIL = kl(1, 12, 2.5 / s); KANT = kl(6, 30, 3 / s); byt(NYCKELPIGA, nyckelpiga(steg));
  s = pxPerTex(FJARIL) * FH / NH; BOIL = kl(1, 12, 2.5 / s); KANT = kl(6, 30, 3 / s); byt(vl, vinge(-1)); byt(vr, vinge(1)); byt(kr, fjarilKropp());
}

// ---- fågeln vid boet (Sanna 28/11 3:16 "Incl bird in scene too"): 043:s fagel.js som 064:s tre fåglar (kroppen urklippt, vinge,
// näbb och öga i kod). En liten röd fågel (Sanna 28/11 2:36 "make bird red") på boets bortre kant till höger, bakom äggen (boet täcker fötterna), näbben utåt. Piper på
// fagel-pip (rad 24 och 24d) med ett litet hopp, blinkar ibland. Följer trädet som boet.
const FB = { x: -150, y: -330, w: 1100, h: 1050 }, FE = 0.058 / 689, FAGEL_PLATS = v3(0.046, 0.048, -0.004);   // fötterna i boets ruta (boets fot = 0)
const FAGEL_URL = await dataUrl(`${RQ}smafaglar/cut/fagel-kropp-rod-kod.png`);
const FAGEL = (() => { const c = duk(440, 420), T = tex(c), g = new THREE.PlaneGeometry(FB.w * FE, FB.h * FE);
  g.translate((FB.x + FB.w / 2 - 400) * FE, (689 - (FB.y + FB.h / 2)) * FE, 0);   // origo i fötterna
  const m = new THREE.Mesh(g, mat(T, { alphaTest: 0.5, side: THREE.DoubleSide })); m.castShadow = true; m.customDepthMaterial = djup(T); scen.add(m);
  return { c, T, m, nyckel: '', img: new Image() }; })();
// ---- boet i lager: äggen kläcks och mamman matar (fagelungar.js) ----
const BOU = 0.085 / BO.image.height, boPx = (x, y) => v3((x - 202) * BOU, (273 - y) * BOU, 0);   // bildens px → boets ruta
const BOB = await fagelBo(await bild('/produktion/three-rum/popupbok/bilder/fagelbo.png'), await bild(`${RQ}smafaglar/cut/fagelunge-kropp.png`)), BOT = tex(BOB.c);
{ const m = BOET.m, g = new THREE.PlaneGeometry(RAM.w * BOU, RAM.h * BOU); g.translate((RAM.x + RAM.w / 2 - 202) * BOU, (273 - RAM.y - RAM.h / 2) * BOU, 0);
  m.geometry = g; m.material.map = BOT; m.material.needsUpdate = true; m.customDepthMaterial = djup(BOT); m.children.forEach(c => { c.visible = false; }); }
const T_AGG = S('24e'), VAGG = [2.9, 6.6, 9.4].map(d => T_AGG + d), UPPE = VAGG.map(w => w + 2.55), T_TRE = S('24f2'), T_HUNG = MAL('24f2', 52), AV = [UPPE[0] + 1.6, T_TRE + 2.3, UPPE[2] + 0.9];   // av: skalmössan tippar av (mittens sist)
const FAGELORD = O.fagel.map(s => ORD('24e', 54, s));   // "En fågel … två fåglar … tre fåglar!"
const T_MAT = S('24g'), MATT = [3.4, 5.1, 7.4].map(d => T_MAT + d), SKUTTM = [[T_MAT + 4.4, T_MAT + 4.8], [T_MAT + 6.4, T_MAT + 6.8]];
const PIPP = [0, 1, 2].flatMap(i => [UPPE[i] + 0.75, FAGELORD[i] + 0.5, MATT[i] + 1.3].map((t, j) => ({ i, t, vol: j === 1 ? 0.3 : 0.45 })))
  .concat(VAGG.map((w, i) => ({ i, t: w + 1.72, vol: 0.28 })))   // ett litet pip inifrån när ungen kikar ut
  .concat([-1.0, -0.6, -0.25, 1.3, 1.6].map((d, j) => ({ i: [1, 0, 2, 0, 2][j], t: T_HUNG + d, vol: 0.4 })))   // hungriga: pip före och efter repliken
  .concat([0.4, 0.9, 1.3, 1.9].map((d, j) => ({ i: j % 3, t: T_MAT + d, vol: 0.4 })), [{ i: 0, t: MAL('26d', 63) + LN(63) + 0.5, vol: 0.3 }, { i: 2, t: MAL('26d', 63) + LN(63) + 0.85, vol: 0.3 }]);
// Sanna 30/11 3:36 "more anticipation": skalet spricker, ungen kikar ut under locket (KIK) och dyker ner igen, ägget darrar, och sedan kommer den upp
const KIK = VAGG.map(w => [w + 1.55, w + 2.2]);
const unge = (i, t) => {
  const w = VAGG[i], up = k01((t - UPPE[i]) / 0.85), steg = [0.5, 0.85, 1.2].reduce((s, d) => s + k01((t - w - d) / 0.12) / 3, 0);
  const alla = T_AGG + 0.5;   // alla tre vickar lite på "äggen rör sig"
  const q = { vagg: 3.2 * bump(alla, alla + 2.1, t, 0.35) * Math.sin(2 * Math.PI * 1.7 * (t - alla) + i * 2.1) + 5 * bump(w, w + 1.5, t, 0.25) * (0.5 + 0.5 * k01((t - w) / 1.3)) * Math.sin(2 * Math.PI * 2 * (t - w)) + 2.5 * bump(KIK[i][1], UPPE[i], t, 0.12) * Math.sin(2 * Math.PI * 4 * (t - KIK[i][1])), spricka: steg, oppen: t >= w + 1.45 ? k01((t - w - 1.45) / 0.2) : 0, upp: up > 0 ? mjuk(up * 1.35) + 0.09 * Math.sin(Math.PI * k01((up - 0.55) / 0.45)) : 0.8 * bump(...KIK[i], t, 0.16),   // kikar ut, dyker ner, darrar, och sedan upp
    av: k01((t - AV[i]) / 0.7), hattV: [-5, 4, 6][i] + 3 * Math.sin(t * 2.2 + i) };
  if (!q.oppen) return q;
  const pip = Math.max(0, ...PIPP.filter(p => p.i === i).map(p => bump(p.t, p.t + 0.28, t, 0.08))), ord = bump(FAGELORD[i] - 0.1, FAGELORD[i] + 0.75, t, 0.2);
  q.upp += 0.02 * Math.sin(t * 2.1 + i * 1.7) + 0.07 * ord; q.tryck = 0.05 * bump(UPPE[i] + 0.7, UPPE[i] + 1.05, t, 0.15);
  q.blink = (t + i * 1.27) % 3.3 < 0.13 ? 1 : 0; q.gap = 0.6 * pip; q.luta = 2.5 * Math.sin(t * 1.3 + i * 2);
  // blicken: först ut mot oss, sedan på de andra när de kommer, mamman när hon flyger och kommer med mat
  const ut = [0, 1, 2].map(j => j === i ? 0 : bump(UPPE[j] + 0.1, UPPE[j] + 1.5, t, 0.25) * Math.sign(UNGE_X[j] - UNGE_X[i])).reduce((a, b) => a + b, 0);
  const iv = bump(FAGEL_BORT[0], FAGEL_BORT[1] + 1, t, 0.3), kom = bump(T_MAT, MATT[2] + 0.9, t, 0.3) * (1 - bump(MATT[i] + 0.8, MATT[i] + 2.4, t, 0.3));
  const till = bump(UPPE[i] + 0.9, UPPE[i] + 2.2, t, 0.3) * (1 - Math.abs(kl(-1, 1, ut))), kik = t < UPPE[i] ? Math.sin(2 * Math.PI * (t - KIK[i][0]) / 0.5) : 0;   // tittar upp på mamman (till höger), kikar åt sidorna under locket
  q.titt = [9 * kl(-1, 1, ut) + 8 * till + 9 * kik - 9 * iv - 9 * kom * (i + 1) / 3, -7 * iv - 10 * kom - 7 * till];
  q.glad = Math.max(ord > 0.5 || bump(T_TRE + 0.3, T_TRE + 2.2, t, 0.1) > 0.5 ? 1 : 0, bump(MATT[i] + 0.8, MATT[i] + 2.0, t, 0.05) > 0.5 ? 1 : 0, bump(MATT[2] + 1.2, MATT[2] + 2.6, t, 0.05) > 0.5 ? 1 : 0);
  const F = MATT[i];   // gapar efter mat, sväljer, blir glad
  q.gap = Math.max(q.gap, bump(T_HUNG - 0.9, FAGEL_BORT[0] + 0.1, t, 0.25) * (0.55 + 0.3 * Math.sin(2 * Math.PI * 1.3 * t + i * 2)), bump(T_MAT + 0.3, F - 0.3, t, 0.25) * (0.4 + 0.25 * Math.sin(2 * Math.PI * 1.3 * t + i * 2)), bump(F - 0.4, F + 0.75, t, 0.18));
  q.luta *= 1 - bump(F - 0.6, F + 1, t, 0.3);
  q.upp += 0.06 * bump(F - 0.5, F + 0.9, t, 0.35); q.tryck += 0.06 * bump(F + 0.75, F + 1.15, t, 0.16);
  return q;
};
let boNyckel = '';
const ritaBo = t => { const L3 = [0, 1, 2].map(i => unge(i, t)), n = t < T_AGG ? '0' : JSON.stringify(L3, (k, v) => typeof v === 'number' ? +v.toFixed(3) : v); if (n !== boNyckel) { boNyckel = n; BOB.rita(L3); BOT.needsUpdate = true; } };
// masken i näbben: ett eget litet kort framför ungarna
const MASK = maskDuk(), MASKT = tex(MASK.c), MU = 1.6 * BOU, MASKKORT = new THREE.Mesh(new THREE.PlaneGeometry(60 * MU, 60 * MU), mat(MASKT, { alphaTest: 0.5, side: THREE.DoubleSide }));
MASKKORT.geometry.translate(0, -24 * MU, 0); MASKKORT.visible = false; scen.add(MASKKORT);
// QA 29/11 (fynd 13): mamman hukar och lyfter vingarna halvt (HUK, 0,35 s) före lyftet, och flyger lugnare (1,35 → 2,0 s)
const NABBSPETS = v3(384 * FE, 508 * FE, 0), FAGEL_BORT = [T_TRE + 4.85, T_TRE + 6.85], HUK = 0.35;
// mammans plats vid unge i när hon matar: näbbspetsen 46 px över ungens mun när hon lutar sig v (rad)
// QA 29/11 (fynd 13): vid den första ungen 20 px åt höger och 12 px ner, så att hon står på boets kant och inte i luften till vänster om den
const lutM = 0.16, fotVid = i => { const [mx, my] = MUN(i), c = Math.cos(-lutM), s = Math.sin(-lutM); return boPx(mx + [24, -3, 3][i], my - [34, 46, 46][i]).sub(v3(NABBSPETS.x * c - NABBSPETS.y * s, NABBSPETS.x * s + NABBSPETS.y * c, 0)).setZ(-0.004); };
// Sanna 30/11 3:36 "turn mama bird": från rad 24 (trädet utanför bild då, så hon vänds aldrig i bild) sitter hon på samma plats med näbben in mot
// äggen. VAND speglar kortet; lutningen v räknas i hennes egen riktning (negativ = framåt, ner mot ungarna)
// Matningen (24g) har henne vänd åt höger: hon flög ut åt vänster och kommer tillbaka därifrån. Sedan står hon kvar bakom ungarna.
const vand = t => t >= S('24') && t < T_MAT ? -1 : 1;
function mamma(t, hem) {   // hem: platsen i boet (lokalt). Ger platsen, lutningen, vingarna och masken
  const P = [0, 1, 2].map(fotVid), o = { p: hem.clone(), v: 0, flax: 0, oppen: 0, syns: true, mask: null };
  if (t >= FAGEL_BORT[0] - HUK && t < FAGEL_BORT[0]) { const k = bump(FAGEL_BORT[0] - HUK, FAGEL_BORT[0] + 0.1, t, 0.2); o.huk = k; o.p.y -= 0.004 * k; o.flax = 0.3 * k; return o; }
  if (t >= FAGEL_BORT[0] && t < T_MAT) { const u = (t - FAGEL_BORT[0]) / (FAGEL_BORT[1] - FAGEL_BORT[0]); o.syns = u < 1; o.flax = 0.3 + 0.7 * mjuk(u / 0.2); o.ben = mjuk(u / 0.3); o.p.add(v3(-0.38 * u * u, 0.03 * Math.sin(Math.PI / 2 * k01(u / 0.28)) + 0.012 * u * u - 0.004 * (1 - mjuk(u / 0.12)), 0.02 * mjuk(u / 0.3))); return o; }
  // Sanna 29/11 3:49: mamman reagerar på de hungriga ungarna i stället för att sitta frusen.
  // Fötterna står kvar på kanten: två lugna lutningar och ett litet vinglyft, sedan upp inför avfärden.
  // Alla gester tonas till noll före hukningen (HUK), så övergången är sammanhängande även vid seek().
  if (t >= T_TRE && t < FAGEL_BORT[0] - HUK) {
    const t0 = T_TRE, t1 = T_HUNG, a = bump(t0 + 0.15, t0 + 2.5, t, 0.65), b = bump(t1 - 0.7, FAGEL_BORT[0] - HUK, t, 0.6);
    o.v = -0.09 * a - 0.1 * b;
    o.flax = 0.22 * bump(t1 - 0.2, FAGEL_BORT[0] - HUK, t, 0.45);
    o.ben = 0;   // vinglyftet drar inte in benen medan hon sitter
  }
  // kläckningen: hon hör äggen, lutar sig närmare medan ägget spricker, hukar stilla i pausen och gör ett litet glädjeskutt när ungen är uppe
  if (t >= T_AGG && t < T_TRE) VAGG.forEach((w, i) => { const nara = bump(w + 0.1, UPPE[i] + 0.25, t, 0.45), g = UPPE[i] + 0.45;
    o.v -= 0.07 * nara; o.huk = Math.max(o.huk || 0, 0.7 * bump(KIK[i][1], UPPE[i] + 0.2, t, 0.18)); o.glad = Math.max(o.glad || 0, bump(g, g + 0.4, t, 0.16)); o.flax = Math.max(o.flax, 0.3 * bump(g, g + 0.6, t, 0.2)); o.ben = 0; });
  if (t < T_MAT) return o;
  const slutp = P[1].clone().add(v3(0, 0.012, 0));   // efter matningen: mitt bakom de tre ungarna
  if (t >= S('25')) { o.p.copy(slutp); o.ben = 1; return o; }
  const tl = t - T_MAT, inn = k01((tl - 0.25) / 1.5), e = mjuk(inn);
  o.syns = tl > 0.25; o.ben = 1;   // benen indragna på kanten (hon sitter bakom boet)
  o.p.copy(P[0]); let nu = 0;
  if (inn < 1) { o.p.add(v3(-0.3 * (1 - e), 0.07 * (1 - e) + 0.02 * Math.sin(Math.PI * e), 0.02 * (1 - mjuk((inn - 0.6) / 0.4)))); }
  o.flax = 1 - mjuk((tl - 1.5) / 0.35);
  SKUTTM.forEach(([a, b], j) => { if (t >= a) { const u = k01((t - a) / (b - a)); o.p.lerpVectors(P[j], P[j + 1], mjuk(u)); o.p.y += 0.014 * Math.sin(Math.PI * u); o.flax = Math.max(o.flax, 0.6 * bump(a, b, t, 0.12)); if (u > 0.5) nu = j + 1; } });
  { const u = k01((tl - 8.7) / 0.5); if (u > 0) { o.p.lerp(slutp, mjuk(u)); o.p.y += 0.008 * Math.sin(Math.PI * u); o.flax = Math.max(o.flax, 0.6 * bump(T_MAT + 8.7, T_MAT + 9.2, t, 0.12)); } }   // sist upp bakom ungarna
  const dopp = Math.max(...MATT.map(a => bump(a - 0.35, a + 0.85, t, 0.3)));   // lutar sig fram och ner mot ungen
  o.v = (-lutM * 0.4 - lutM * 0.6 * dopp) * (1 - mjuk((tl - 8.7) / 0.5)); o.oppen = 0.5 * Math.max(...MATT.map(a => bump(a + 0.12, a + 0.5, t, 0.1)));
  o.dopp = dopp;
  // tre maskar: j = 0, 1, 2 i den ordning de matas. vinkeln går till 0 (rakt ner) när det är dess tur; släpps vid MATT + 0,2 och glider ner i ungens mun (dx, ner: räknat från munnen, så att den inte följer med näbben upp)
  o.mask = MATT.map((a, j) => { const tur = j === 0 ? 1 : mjuk((t - SKUTTM[j - 1][0]) / 0.4), slapp = mjuk((t - a - 0.2) / 0.55); return { v: [0, 0.75, 1.15][j] * (1 - tur), l: lerp(13, 30, tur), ner: slapp, klipp: tur > 0.9 ? nu : -1, borta: t > a + 0.78 }; });
  return o;
}
// fågeln flyger (Sanna 28/11 "bird flying around in spring"): på rad 20b, under solen, lyfter ur boet, ut framför trädet och i en mjuk
// båge över himlen ut till höger (näbben åt höger, vänds aldrig). Utanför bild till rad 22, då sitter den i boet igen (trädet syns inte där emellan).
// Lyfter först (y) och går sedan fram (z +0,1, framför alla träd, moln och solen), så att den aldrig går genom boet, trädet eller himlen.
// QA 29/11 (fynd 2): flygturen låg under "Vatten och sol. Så växer blommorna." och drog blicken från solen och repliken. Borttagen: kameran
// tiltar nu ner till rabatten på repliken, och mamman flyger ändå i 24f2–24g. (Sätt tiderna igen för att få tillbaka den.)
const FAGEL_FLYG = [Infinity, Infinity], FAGEL_HEM = S('22');
const fagelBana = (P0, u) => v3(P0.x + 1.6 * (0.35 * u * u + 0.65 * u), P0.y + 0.2 * Math.sin(Math.PI / 2 * Math.min(1, u / 0.45)) + 0.02 * Math.sin(2 * Math.PI * 1.6 * u) * k01(u / 0.3),
  P0.z + 0.35 * mjuk((u - 0.06) / 0.4));   // närmare kameran: större i bild
async function ritaFagel(o) {   // ritar om bara när läget ändras (064)
  const F = FAGEL, q = { flax: +(o.flax || 0).toFixed(2), ben: +(o.ben ?? o.flax ?? 0).toFixed(2), oppen: +o.oppen.toFixed(2), blink: +o.blink.toFixed(1), t: o.flax > 0.01 ? +o.t.toFixed(3) : 0 }, n = JSON.stringify(q);
  if (n === F.nyckel) return; F.nyckel = n;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="440" height="420">${window.fagelSvg('rod', { ...q, href: FAGEL_URL })}</svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); F.img.src = url; await F.img.decode(); URL.revokeObjectURL(url);
  const x = F.c.getContext('2d'); x.clearRect(0, 0, 440, 420); x.drawImage(F.img, 0, 0, 440, 420); F.T.needsUpdate = true;
}

// ---- musen: v2-riggen på ett kort ----
// HAND finns inte i musens uttryck.html: händerna mätta ur mille-arm-l/-r.png (punkten längst från axeln, en bit in), munnen ur
// munbågen (y ca 460). Bara i den här scenen, riggen ändras inte.
window.HAND = { l: [172, 624], r: [851, 623], kant: 8, mun: [511, 460] };
const FOT = 924, TOPP = 103;   // TOPP: öronens topp (mille-ear-r.png)
const L = await v2rigg('musen-mille'), G = L.figur(512, FOT, 1, $('figurer'));
// kannan i vänster hand framför magen (Sanna 28/11 1:21 "place in the left hand so it makes better sense pouring water on feet"):
// greppet mitt på handtagets ovankant, upprätt (folj 0), pipen åt höger in över fötterna och mot blomman till höger om musen
const PIP = [368, 78], KSKALA = KH / (MH / (FOT - TOPP)) / 339;   // musens höjd MH (0,235 i ?prov=l): kannan i handen lika stor som 3D-kannan
const SAK = L.sakBild(KANNA_URL, 388, 339, { grepp: [144, 36], fot: [194, 323], skala: KSKALA, folj: 0, kant: 4 });
L.sakIn(G, SAK);
const MUSKORT = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, hog: 0.008, kontakt: false }), { m: mus, ENHET, fig2varld, BL, nick } = MUSKORT;
G.insertAdjacentHTML('beforeend', '<g id="dropparG"></g>');
L.rita(G, L.NEUTRAL, L.POSE0);
// baksidan grön medan kortet ligger nedfällt i gräset (före rad 06), och en kontaktskugga under fötterna som under de andra korten
const MUSBAK = mus.children[0].material;
const MUSFLIK = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.05), KSKUGGA); MUSFLIK.rotation.x = -Math.PI / 2; MUSFLIK.renderOrder = 1; scen.add(MUSFLIK);

// ---- ljuset och skärpedjupet ----
// Sanna 28/11 "polish shadows": mjukare kant på skuggorna (PCF med radie, PCFSoft har ingen)
SC.R.shadowMap.type = THREE.PCFShadowMap;
{ const { ljus } = ljuset(scen); ljus.shadow.radius = 7; ljus.shadow.mapSize.set(2048, 2048); }
// kortens vita baksidor får också bildens form i djupet (annars syns en fyrkantig ruta med annan skärpa runt blommorna)
scen.traverse(o => { const m = o.material; if (o.isMesh && !o.customDepthMaterial && m?.alphaTest && m.map && m.side === THREE.BackSide) o.customDepthMaterial = djup(m.map); });
const DOF = djupskarpa(SC);

// kannans kort: emissiveMap med sin egen bild (tonas in på väg till handen, QA 29/11), flikens sidförskjutning från foten
{ const m = KANNA_K.m.material; m.emissiveMap = m.map; m.emissive.setScalar(0); m.needsUpdate = true; }
const FLIK_DX = KANNA_K.flik.position.x - KANNA_K.x;

// ---- tiderna ----
const OPPNA = S('02'), STANG = S('28');
// korten upp bakifrån och fram när pärmen slås upp; ner framifrån när boken stängs (musen först)
const SLOT = f => TULPAN[f].knopp;
// stängningen (rad 28, 3,6 s): kameran glider ut till slut (0,1–1,5), musen fälls först (1,2), korten (1,25–1,65), pärmen (1,8–2,5),
// den stängda boken står 1,1 s medan kameran trycker in sakta
const MUS_NER = STANG + SLUTET.ner[0];   // musen fälls ner först (SLUTET)
const FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });   // slutet ur uppslag.js (Sanna 28/11 "more snappy")
const ORDNING = FALL.upp([...BAK, ...SKOG, LOVTRAD, BUSKE_K, ...['rod', 'gul', 'lila'].map(SLOT), ROSA_K, GULA_K]);
FALL.ner([...ORDNING, KANNA_K]);
for (const f of ['rod', 'gul', 'lila']) SLOT(f).upp = -10;   // tulpanerna står (osynliga) tills de ritas eller växer upp
// musen går in i bild (Sanna 28/11, samma entré i alla fyra bokavsnitten, som 064:s kanin): kortet står redan, musen är osynlig till rad 06
// och kommer in från höger i gräset framför rabatten (där inget kort står i vägen), 6 lugna steg, stannar på sin plats med en liten settle
const IN = { t0: S('06') + 0.2, t1: S('06') + 2.5, fran: [0.8, MUSPOS.start[1]], till: MUSPOS.start };
// stegfasen ur hur långt musen har gått (062 gaFas/gaN): jämnt antal steg, ingen trampning på stället i början och slutet
const gaM = (H, t) => { const u = k01((t - H.t0) / (H.t1 - H.t0)); return 0.15 * u + 0.85 * mjuk(u); };
const gaN = H => 2 * Math.max(2, Math.round(Math.hypot(H.till[0] - H.fran[0], H.till[1] - H.fran[1]) / 0.16));
const gaFas = (H, t) => gaN(H) * gaM(H, t) / 2.4;   // tiden till L.steg: ett steg per halv period (2,4 steg/s i riggen)
// ett mjukt tass-ljud där en fot sätts ner (stegfasen byter steg), lågt
const STEGLJUD = []; { let fore = 0; for (let t = IN.t0; t <= IN.t1 + 1e-6; t += 1 / 240) { const n = Math.floor(gaFas(IN, t) * 2.4 + 1e-6); if (n > fore) { fore = n;
  STEGLJUD.push({ t, fil: `assets/ljud/effekter/tass/tass-${(n - 1) % 6 + 1}.m4a`, vol: 0.32 }); } } }
// tulpanerna (Sanna 28/11 0:07): gräset är tomt, kritan ritar den gula knoppen (04–05), den slår ut. De två andra knopparna växer upp ur
// gräset (05b) och slår ut på "blir blommor". Sedan hänger de ner, en efter en (07b), och reser sig på "upp"
const GUL_KLAR = S('05') + 0.7, GUL_UPP = S('05') + 0.95, UT_D = 0.75;
const VAXER = { rod: S('05b') + 0.8, lila: S('05b') + 1.25 }, SLAR_UT = { gul: S('05') + 1.25, rod: S('05b') + 3.1, lila: S('05b') + 3.7 };
const FINNS = { gul: GUL_KLAR - 0.05, ...VAXER };
const HANGER = { rod: S('07b') + 0.9, gul: S('07b') + 1.5, lila: S('07b') + 2.1 }, HANG_D = 1.5, UPP_D = 0.75;
const UPP0 = fl => UPP[fl] - 0.3;   // börjar resa sig strax före "upp"
// kannan: ritas (09), fylls och fälls upp (10), glider till handen (12), ställs tillbaka i gräset (20)
// QA 29/11 (fynd 5): rad 12 kameran glider först (0–0,8), sedan sträcker musen sig efter kannan (GLIDA). Rad 19b: musen böjer sig (SATT_NER[0]),
// ställer ner kannan framför fötterna vid den lila (SLAPP, kannan går över till 3D-kortet där riggens kanna står) och rätar på sig (SATT_NER[1])
const KANNA_KLAR = S('10') + 0.55, KANNA_UPP = S('10') + 1.1, GLIDA = [S('12') + 0.75, S('12') + 1.45], SATT_NER = [S('19b') + 2.3, S('19b') + 3.45];   // efter "Tre!", inte under rad 20:s glidning
const SLAPP = S('19b') + 2.8, NER_D = 0.3;   // kannan släpps vid fötterna och sjunker de sista mm till marken på NER_D s
// kannan i handen är riggens bild (388 × 339 px, synlig 307 px hög) i KSKALA, 3D-kortet är den beskurna bilden i KH: i handen 307/339 så stor
const KHAND = 307 / 339, KLJUS = 0.3;   // och lika ljus som muskortet (emissive 0,3 med sin egen bild, figurKort)
// kannan byter hand i bild i slutet av rad 12b (Sanna 28/11 1:35 "polish transition changing hands of vattenkanna": förut hoppade den vid klippet
// till rad 13). 0–0,7 höger hand kommer fram, 0,7–1,0 händerna möts mitt på magen med kannan, 1,0–1,3 kannan går över, 1,3–1,5 höger hand
// för den åt sitt håll, 1,4–2,15 ut vid sidan medan vänster arm gått tillbaka; kannan
// ligger hel framför magen tills den är ute vid sidan (2,13)
const BYTE = S('12b') + 4.4;
const FOTLUT = [S('12') + 1.5, S('12') + 2.15];   // lutar kannan för tidigt (först när den är i handen)
const FOTDROPPAR = [1.6, 1.75, 1.9].map(s => S('12') + s);   // ur pipen när kannan är i handen (GLIDA[1]), landar 0,35 s senare med droppljuden
// vattna: kannan lutas, dropparna faller i en båge på blomman, den reser sig på "upp"
const VATTNA = { rod: [S('14') + 0.1, UPP.rod], gul: [S('15') + 1.0, UPP.gul], lila: [S('19') + 1.0, UPP.lila] };
// musens platser och promenader (storyboardens MUSPOS): till vänster om blomman den vattnar, kannan i höger hand
const GA = [[S('13') + 3.0, S('14') - 0.05, 'start', 'rod'], [S('15') - 0.7, S('15') + 0.9, 'rod', 'gul'], [S('19') - 0.7, S('19') + 0.9, 'gul', 'lila'],
  [S('20b') + 1.0, S('20b') + 2.4, 'lila', 'blommor'], ...(INSEKTER === 'tulpan' ? [] : [[S('26b') + 1.5, S('26b') + 3.0, 'blommor', 'start']])];   // tulpan: musen stannar till höger om den lila (hemma skymde den djuren)   // 21: kameran följer med, pausen stilla; 26b: hem efter "Hej då, blommorna!"
const SVAR25 = MAL('25', 57) + LN(57) + 0.3;   // Sanna 5/12 4:11: musen svarar på "Eller hur?" med två glada skutt och svansen
const SKUTT = [{ t0: S('12b') + 0.15, d: 0.38, h: 0.03 }, { t0: S('12b') + 0.6, d: 0.34, h: 0.022 },   // två små glädjeskutt
  { t0: SVAR25, d: 0.38, h: 0.03 }, { t0: SVAR25 + 0.45, d: 0.34, h: 0.022 }];
function musPos(t) {
  let [x, z] = t < IN.t1 ? [lerp(IN.fran[0], IN.till[0], gaM(IN, t)), lerp(IN.fran[1], IN.till[1], gaM(IN, t))] : MUSPOS.start, y = 0;
  for (const [a, b, f, g] of GA) { if (t >= b) [x, z] = MUSPOS[g]; else if (t >= a) { const u = (t - a) / (b - a), m = 0.12 * u + 0.88 * mjuk(u);
    x = lerp(MUSPOS[f][0], MUSPOS[g][0], m); z = lerp(MUSPOS[f][1], MUSPOS[g][1], m); } }
  for (const K of SKUTT) { const u = (t - K.t0) / K.d; if (u > 0 && u < 1) y += K.h * Math.sin(Math.PI * u); }
  return [x, y, z];
}
const gar = t => { for (const [a, b, f, g] of GA) if (t > a - 0.25 && t < b + 0.25) return { k: bump(a, b, t, 0.25), dir: Math.sign(MUSPOS[g][0] - MUSPOS[f][0]) }; return null; };
// fjärilen: flyger till huvudet (rad 23) och tillbaka (rad 23b)
// QA 29/11 (fynd 1): musen går till blommorna medan kameran står på solen (utanför bild), kameran tiltar ner på "Så växer blommorna" (TILT),
// sedan kommer fjärilen och därefter nyckelpigan, en i taget, när kameran står still. Malins fråga (rad 21) först när båda sitter
const TILT = [S('20b') + 1.9, S('20b') + 3.3];
const INFLYG = [S('20b') + 3.5, S('20b') + 4.9], KRYP_IN = [S('20b') + 4.7, S('20b') + 6.2];   // tulpan: djuren kommer till de vattnade tulpanerna
// QA 29/11 (fynd 4): fjärilen laddar (vingarna slår snabbare 0,4 s) före varje lyft, och musen följer den med blicken
const FLYG = [[S('23') + 0.55, S('23') + 1.55], [S('23b') + 2.4, S('23b') + 3.4]], LADDA = 0.4;
let FJ_POS = null;   // fjärilens plats i världen (sätts i bildruta före musen)
const SKIM0 = S('17') + 0.2 + LN(27) + 2.0;   // den lila börjar skimra
const HUVUD = [512, 212];   // mellan öronen, huvudets topp
const KLAPP = S('20') + 0.3 + LN(31) + 0.1 - 1.0;   // riggens klapp möts vid 1, 1,5 och 2 s
const HEJ = [[MAL('06', 8) + 0.3, S('06b') - 0.4, 1, false],   // efter "Hej, musen!", på den fria sidan (höger)
 [S('27') + 0.2, STANG + 0.25, 0, true]];   // hej då (2/12): bara en vinkning, på "Och hej då, musen!", vinken först och Malin 0,4 s efter

// ---- kritan ritar ----
const KR = kritan(cam), { skarm } = KR;
{ const a = S('04'), b = S('05'), c = S('09'), d = S('10');
  KR.teckning('tulpan-gul', KNOPP_BILD + '.png', KONTUR.knopp, GUL_R, TULPAN.gul.knopp.m,
    { in: [a + 0.5, a + 0.9], rit: [a + 1.0, a + 4.3], vanta: [a + 4.4, a + 5.1], ut: [b + 0.1, b + 0.9] }, [b + 0.1, b + 0.7], [330, -60]);
  KR.teckning('vattenkanna', RQ + 'vattenkanna/cut/vattenkanna.png', KONTUR.vattenkanna, KANNA_R, KANNA_K.m,
    { in: [c + 0.1, c + 0.5], rit: [c + 0.6, c + 3.2], vanta: [c + 3.3, c + 4.0], ut: [d + 0.1, d + 0.9] }, [d + 0.05, d + 0.55], [300, 20]); }
KR.RIT[0].farg = linjeFarg(TB.gul.uppe.map.image);   // knoppens linje i den gula blommans mörka ton (mörkgrönt syntes inte mot kullen)
// siffrorna 1, 2, 3 (Sanna 28/11 1:46 "thicker number with white circle number"): det delade klistermärket (skillen klistermarken,
// verktyg/klistermarke.js, som 063): vit kant, gyllene platta, tjock kritsiffra, slås upp på ordet snett ovanför kronan till höger (rakt ovanför hamnade i bildkanten i halvbilderna), aldrig över blomman eller musen
function siffror(t) {
  let h = '';
  const visa = (i, t0, t1) => { if (t < t0 - 0.2 || t > t1) return; const T = TULPAN[['rod', 'gul', 'lila'][i]];
    const p = v3(T.x + 0.13, SIDA + TH * 0.86, T.z + 0.03), [x, y] = skarm(p), [, y2] = skarm(p.clone().add(v3(0, 0.075, 0)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -4][i] }); };
  // QA 29/11 (fynd 8): ettan är borta innan musen går förbi (#ov har inget djup)
  visa(0, SIFFRA_T[0], GA[1][0] - 0.1); visa(1, SIFFRA_T[1], S('16') + 0.3); visa(2, SIFFRA_T[2], S('20'));
  const slut = S('20') + RR['20'].d - 0.7; RAKNA.forEach((a, i) => visa(i, a, slut));
  // Sanna 30/11 3:41 "numbers on counting": samma märken på boets framsida, under varje ägg (rad 24c) och varje unge (rad 24e)
  const boet = (i, t0, t1) => { if (t < t0 - 0.2 || t > t1) return; const [x, y] = skarm(BOET.m.localToWorld(boPx(UNGE_X[i], 203).setZ(0.006))), [, y2] = skarm(BOET.m.localToWorld(boPx(UNGE_X[i], 203 - 68).setZ(0.006)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -4][i] }); };
  AGG.forEach((a, i) => boet(i, a, S('24d'))); FAGELORD.forEach((a, i) => boet(i, a, S('24f')));
  return h;
}

// ---- musens rörelser per rad ----
const BU = n => L.blanda('neutral', n, 1);
const OPPEN = { ...L.param('jatteglad'), glad: [0, 0] };   // glad med öppna ögon och munnen synlig (Sannas regel)
// vinkar: armen framför kroppen (Sanna 2026-12-05, som uppslag.js vink(), 063 en: "arm goes behind body"), snett upp och ut förbi kanten; hej då lite högre och tydligare
function vink(f, p, tl, d, i, stor) {   // armens hela vinkel (uttrycket + posen) blir 70° ± 14°: snett upp och ut förbi kroppens kant
  if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.4, (d - tl) / 0.4)), s = Math.sin(2 * Math.PI * 1.2 * tl), [a, b] = stor ? [76, 16] : [70, 14];
  const f2 = L.blanda(f, OPPEN, upp * 0.8); f2.armar = f.armar.map(v => lerp(v, 8, upp));   // den andra armen vilar
  const armar = [...p.armar], fram = [...(p.fram || [0, 0])]; armar[i] = lerp(armar[i], a + b * s - f2.armar[i], upp); armar[1 - i] *= 1 - upp; fram[i] = 1;
  return [f2, { ...p, armar, fram, luta: (p.luta || 0) + (i ? -1 : 1) * upp * (1.5 + 1.0 * s) }];
}
// reaktionsslaget i radens slut: aldrig samma uttryck som raden före (Sanna 28/11, alla bokavsnitten: "lots of expressions")
const REAKTION = { '06': 'skrattar', '06b': 'kawaii', '07': 'nyfiken', '07b': 'forvanad', '08': 'ledsen', '08b': 'tanker', '09': 'nyfiken', '10': 'kawaii', '11': OPPEN, '12': 'forvanad',
  '12b': 'skrattar', '13': 'stolt', '14': OPPEN, '14b': 'kawaii', '15': OPPEN, '15b': 'skrattar', '16': 'nyfiken', '17': 'tanker', '18': 'kawaii', '19': OPPEN,
  '19b': 'stolt', '20': 'skrattar', '20b': 'kawaii', '21': 'nyfiken', '22': 'kawaii', '22b': 'nyfiken', '23': 'forvanad', '23b': 'fnissig', '24': 'nyfiken',
  '25': OPPEN, '25b': 'kawaii', '26': 'skrattar', '24b': 'kawaii', '24c': 'forvanad', '24d': OPPEN, '24f': 'skrattar', '24f3': 'nyfiken' };
let fotDroppar = '', handIDetta = false, BYTEK = 0;   // BYTEK: kannan på väg från vänster till höger hand (0–1)
function musen(t) {
  const r = rad(t), tl = t - r.s, id = r.id;
  let f = BU('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  handIDetta = t >= GLIDA[1] && t < SLAPP;
  // lutar kannan: för tidigt (rad 12) och när den vattnar
  let lut = bump(FOTLUT[0], FOTLUT[1], t, 0.2);
  for (const [a, b] of Object.values(VATTNA)) lut = Math.max(lut, bump(a, b + 0.45, t, 0.35));
  switch (id) {
    case '06': { // går in och tittar framåt i gångriktningen, stannar, tittar på blommorna, sedan jätteglad på oss före Malins hej
      const e = tl - (IN.t1 - r.s), blom = bump(0.05, 0.75, e, 0.25), oss = mjuk((e - 0.45) / 0.4);
      f = { ...BU('glad'), titt: [-7, 2] }; f = L.blanda(f, { ...BU('nyfiken'), titt: [-9, -8] }, blom); p.rikt = -0.25 * blom; p.luta = 3 * blom;
      f = L.blanda(f, { ...OPPEN, titt: [0, 0] }, oss); break; }   // glad med öppna ögon (Sannas regel)
    case '06b': { const sv = SVAR('06b', 9) - r.s; f = { ...f, titt: tl < 1.4 ? [-9, -9] : [0, 0] }; p.rikt = tl < 1.4 ? -0.3 * mjuk(tl / 0.4) : 0;
      f = L.blanda(f, 'kawaii', bump(sv, sv + 1.4, tl)); [f, p] = nick(f, p, tl - sv); break; }
    case '07': f = { ...f, titt: [9, -11] }; p.rikt = 0.25; break;   // tittar upp mot solen
    case '07b': { f = L.blanda({ ...f, titt: [-6, -4] }, 'nyfiken', 0.5); const k = mjuk((tl - 1.4) / 1.2); f = L.blanda(f, 'ledsen', 0.35 * k); p.oron = [12 * k, 12 * k]; break; }
    case '08': f = L.blanda(BU('nyfiken'), 'ledsen', 0.4); f.titt = [-6, 6]; p.luta = 5 * mjuk(tl / 0.6); p.oron = [16, 16]; break;   // huvudet på sned, öronen sjunker
    case '08b': f = L.blanda(BU('nyfiken'), 'ledsen', 0.2); p.oron = [10, 10]; break;
    case '09': f = L.blanda(BU('nyfiken'), 'forvanad', 0.45 * bump(1.2, r.d - 1.4, tl, 0.5)); f.titt = [10, 8]; p.rikt = 0.4 * mjuk(tl / 0.6); p.luta = 4 * mjuk((tl - 1.0) / 0.8); break;   // tittar på kritan som ritar, stora ögon medan den ritar
    case '10': f = L.blanda(BU('nyfiken'), 'kawaii', mjuk((tl - 1.1) / 0.4)); f.titt = [8, 6]; p.rikt = 0.35 * (1 - mjuk((tl - 2.5) / 0.6)); break;
    case '11': f = OPPEN; [f, p] = nick(f, p, tl - 1.3); break;
    case '12': { // QA 29/11: vänder sig mot kannan och sträcker fram armen medan den kommer; chocken när dropparna landar, stora ögon, sedan pausen
      const ner = mjuk((t - FOTLUT[0] - 0.35) / 0.3); p.rikt = 0.3 * bump(GLIDA[0] - 0.35, GLIDA[1] + 0.15, t, 0.3);
      f = L.blanda({ ...BU('glad'), titt: [10, 7] }, { ...BU('forvanad'), titt: [2, 14], ogonS: [1.08, 1.12] }, ner); p.upp = -0.5 * ner; break; }
    case '12b': { f = L.blanda(BU('forvanad'), OPPEN, mjuk(tl / 0.4)); f.titt = [0, 8]; { const b = bump(BYTE - 0.2, BYTE + 2.0, t, 0.35); f = L.blanda(f, { ...BU('glad'), titt: [-5 + 11 * mjuk((t - BYTE - 0.9) / 0.5), 10] }, b); }   // tittar på kannan när den byter hand
      const sk = bump(1.0, 2.2, tl, 0.2);   // skakar foten lite
      p.benY = [0, -22 * sk * Math.max(0, Math.sin(2 * Math.PI * 3 * tl))]; p.ben = [0, 8 * sk]; break; }
    case '13': { const sv = SVAR('13', 20) - r.s; f = { ...f, titt: [-6, -2] }; [f, p] = nick(f, p, tl - sv); f = L.blanda(f, OPPEN, bump(sv, sv + 1.2, tl)); break; }
    case '14': case '15': case '19': { const fl = id === '14' ? 'rod' : id === '15' ? 'gul' : 'lila'; f = { ...BU('glad'), titt: [9, 4] }; p.rikt = 0.35 * mjuk(tl / 0.5);
      f = L.blanda(f, OPPEN, mjuk((t - UPP[fl] - 0.1) / 0.3)); break; }
    case '14b': case '15b': case '19b': f = L.blanda(OPPEN, 'stolt', 0.6 * mjuk((tl - 0.3) / 0.45)); break;   // glad från "upp", stolt på talet
    case '16': p.rikt = 0.5 * Math.sin(tl * 1.4); f = L.blanda(BU('nyfiken'), 'tanker', 0.5 * mjuk((tl - 1.2) / 0.5)); f.titt = [10 * Math.sin(tl * 1.4), -2]; p.luta = -4 * mjuk((tl - 1.2) / 0.5); break;
    case '17': { const ser = mjuk((t - SKIM0 - 0.3) / 0.4); p.rikt = lerp(0.4 * Math.sin(tl * 0.9), 0.45, ser); f = L.blanda(BU('nyfiken'), 'forvanad', 0.5 * ser);   // ser skimret
      f.titt = [lerp(9 * Math.sin(tl * 0.9), 10, ser), -3]; break; }
    case '18': { const sv = SVAR('18', 28) - r.s; f = L.blanda({ ...BU('nyfiken'), titt: [10, -2] }, 'kawaii', bump(sv, sv + 1.2, tl)); p.rikt = 0.5; break; }
    case '20': if (t > KLAPP && t < KLAPP + 2.8) { [f, p] = L.ROR.klappa(t - KLAPP); f = L.blanda(f, OPPEN, 0.6); } break;
    case '20b': f = L.blanda({ ...f, titt: [7, -10] }, { ...BU('nyfiken'), titt: [-10, -2] }, mjuk((t - INFLYG[0]) / 0.5)); break;   // efter gången: ser fjärilen komma till den lila
    case '21': f = { ...BU('nyfiken'), titt: [-10, -2] }; break;   // framme: tittar på djuren
    case '22': f = L.blanda(BU('nyfiken'), 'kawaii', mjuk((t - ORD_FJARIL) / 0.4)); f.titt = [12, -4]; p.rikt = 0.5; break;
    case '22b': f = BU('nyfiken'); f.titt = [10, 8]; p.rikt = 0.4; break;
    case '23': { const land = FLYG[0][1]; f = { ...BU('glad'), titt: [10, -6] }; p.rikt = 0.4 * (1 - mjuk((t - land + 0.4) / 0.5));
      if (FJ_POS && t > FLYG[0][0] - LADDA - 0.2) { const h = fig2varld(HUVUD), k = mjuk((t - FLYG[0][0] + LADDA + 0.2) / 0.3);   // följer fjärilen med blicken (QA 29/11)
        f.titt = [lerp(10, kl(-12, 12, (FJ_POS.x - h.x) * 70), k), lerp(-6, kl(-15, 10, -(FJ_POS.y - h.y) * 70), k)]; }
      const up = mjuk((t - land + 0.1) / 0.4); f = L.blanda(f, { ...BU('forvanad'), titt: [0, -15], ogonS: [1.05, 1.1] }, up); p.upp = 0.35 * up; break; }
    case '23b': { f = L.blanda({ ...BU('forvanad'), titt: [0, -15] }, OPPEN, mjuk(tl / 0.4)); const w = bump(0, 1.4, tl, 0.2) * Math.sin(2 * Math.PI * 3 * tl);   // öronen vickar
      p.oron = [12 * w, -12 * w]; const ut = mjuk((t - FLYG[1][0]) / 0.5); f.titt = [12 * ut, -15 * (1 - ut)]; p.rikt = 0.4 * ut; break; }
    case '24': f = BU('nyfiken'); f.titt = [-12, -12]; p.rikt = -0.5 * mjuk(tl / 0.6); break;   // upp mot trädet
    case '24b': case '24c': case '24d': f = L.blanda(BU('glad'), 'kawaii', id === '24d' ? 0.4 : 0.9); f.titt = [-12, -10]; p.rikt = -0.5; break;
    case '24f3': f = BU('nyfiken'); f.titt = [lerp(-6, -13, mjuk(tl / 0.9)), -12]; p.rikt = lerp(-0.15, -0.5, mjuk(tl / 0.9)); p.upp = 0.25; break;   // ser efter mamman: upp åt vänster, dit hon flög
    case '24f': { const k = mjuk((tl - 0.7) / 0.45); f = L.blanda(BU('forvanad'), 'kawaii', k); f.titt = [-11, -11]; p.rikt = -0.45; p.upp = 0.25; break; }   // ser ungarna
    case '25': { const k = mjuk((tl - 0.1) / 0.7), g = bump(SVAR25 - 0.2, SVAR25 + 1.7, t, 0.3); f = { ...f, titt: [-9 * (1 - k), -10 * (1 - k)] }; p.rikt = -0.35 * (1 - k);   // från boet till oss
      f = L.blanda(f, OPPEN, g); p.svans = 16 * g * Math.sin(2 * Math.PI * 2.2 * (t - SVAR25)); break; }   // svarar glad med skutt (SKUTT), svansen viftar
    case '25b': { const sv = SVAR('25b', 58) - r.s; [f, p] = nick(f, p, tl - sv); f = L.blanda(f, OPPEN, bump(sv, sv + 1.4, tl)); break; }
  }
  for (const [a, b, i, stor] of HEJ) [f, p] = vink(f, p, t - a, b - a, i, stor);
  // gången in (rad 06): riggens steg med fasen ur sträckan, tonas in och ut; en liten settle (huka) när musen stannar
  if (t > IN.t0 - 0.2 && t < IN.t1 + 0.5) { const g = bump(IN.t0, IN.t1, t, 0.3); if (g > 0) { const [, ps] = L.steg(gaFas(IN, t), 0.9 * g, -g);
      p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g)), svans: 14 * g * Math.sin(2 * Math.PI * 1.2 * t) }; }
    p = L.blandaPose(p, 'huka', 0.35 * bump(IN.t1 - 0.05, IN.t1 + 0.35, t, 0.15)); }
  // gången: lugna små steg, svansen vickar i takt
  const g = gar(t);
  if (g && g.k > 0) { const [, ps] = L.steg(t, 0.55 * g.k, g.dir * g.k);
    p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar[i], g.k)), hall: p.hall, sakV: p.sakV, svans: 14 * g.k * Math.sin(2 * Math.PI * 1.2 * t) };
    f = { ...f, titt: [6 * g.dir * g.k, 2] }; }
  // glädjeskutten: hukar före, landar mjukt
  for (const K of SKUTT) p = L.blandaPose(p, 'huka', 0.5 * bump(K.t0 - 0.18, K.t0 + 0.03, t, 0.1) + 0.35 * bump(K.t0 + K.d - 0.02, K.t0 + K.d + 0.18, t, 0.08));
  // kannan: vänster arm kommer fram över magen medan kannan glider till handen (riggens bara med fram, efter gången) och går tillbaka när den ställs ner
  const fk = t < GLIDA[0] ? 0 : t < GLIDA[1] ? mjuk((t - GLIDA[0]) / (GLIDA[1] - GLIDA[0])) : t < SLAPP + 0.1 ? 1 : 1 - mjuk((t - SLAPP - 0.1) / 0.5);
  // från rad 13 (klipp) håller musen kannan i höger hand ut åt sidan mot tulpanen (Sanna 28/11 "maybe change hand to get better aim"):
  // armen lyfts när den vattnar, så att pipen står över bladen och vattnet faller rakt ner i plantan; rad 12 (fötterna) framför magen
  const lyft = Math.max(0, ...Object.values(VATTNA).map(([a, b]) => bump(a - 0.15, b + 0.5, t, 0.4)));
  window.HAND.bara = 14 + 64 * lyft;
  const bu = t - BYTE; BYTEK = 0;
  if (fk > 0 && bu < 0) [f, p] = L.ARMROR.bara(f, p, fk, { fram: true, hand: 0 });
  else if (fk > 0 && bu < 2.15) {
    const V = k => L.ARMROR.bara(f, L.POSE0, k, { fram: true, hand: 0 })[1], kv = 1 - mjuk((bu - 1.15) / 0.65), kh = bu < 1 ? mjuk(bu / 0.7) : bu < 1.95 ? 1 - 0.46 * mjuk((bu - 1.4) / 0.55) : 0.54 * (1 - k01((bu - 1.95) / 0.2));
    const v = V(kv), h = V(kh), mot = 92 * mjuk((bu - 0.5) / 0.5) * (1 - mjuk((bu - 1.3) / 0.45));   // händerna glider ihop på mitten
    p = { ...p, hall: bu < 1.15 ? [1, 0] : [0, 1], armar: [v.armar[0], h.armar[0]], fram: [v.fram[0], h.fram[0]], hand: 1, klapp: (bu < 1.5 ? Math.max(V(1).klapp, h.klapp) : h.klapp) + mot,
      armY: bu < 1.5 ? V(1).armY : h.armY, sakGrepp: 1 };
    }
  else if (fk > 0) [f, p] = L.ARMROR.bara(f, p, fk * mjuk((bu - 2.15) / 0.45), { hand: 1 });
  BYTEK = fk > 0 && bu < 2.13 ? mjuk((bu - 1.0) / 0.3) : 0;
  p.sakV = 34 * lut;
  // rad 19b: böjer sig och ställer ner kannan framför fötterna (som 062:s hink), tittar på den (QA 29/11, fynd 5)
  // blandaPose behåller bara POSE0:s nycklar: greppet (hall, hand …) och armen med kannan läggs tillbaka
  { const b = bump(SATT_NER[0], SATT_NER[1], t, 0.4); if (b > 0) { p = { ...p, ...L.blandaPose(p, 'huka', 0.6 * b), armar: p.armar }; f = { ...f, titt: [lerp(f.titt?.[0] ?? 0, 8, b), lerp(f.titt?.[1] ?? 0, 12, b)] }; } }
  // reaktionsslaget i radens slut (GLES)
  const RE = REAKTION[id];
  if (RE) { const k = bump(r.d - GLES - 0.15, r.d, tl, 0.3); f = L.blanda(f, RE, 0.85 * k); p.luta = (p.luta || 0) + (RAD.indexOf(r) % 2 ? 2.5 : -2.5) * k; }   // klart till radens slut, inget hopp i nästa rad
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas

  return [renaOgon(BL, f, t, true), p];
}

// solens ansikte (Sanna 28/11 0:47 "add more expression/personality, happy face or wink eye"): blinkar då och då, skrattar när den glimtar
// (rad 07 och 20b) och blinkar med ena ögat mot barnet efter "Solen skiner." och när fågeln flyger förbi
const SOL_GLAD = [[S('07') + 0.35, S('07') + 4.6], [S('20b') + 0.2, S('20b') + 3.0]], SOL_BLINK = [MAL('07', 11) + O.sol[0], MAL('20b', 32) + O.sol[1]];   // 20b: blinkar på "sol" (fågeln flyger inte längre förbi)
const SOL_NER = [[S('07') + 2.9, S('07b') + 0.3], [TILT[0] - 0.5, TILT[1]]];   // tittar ner mot blommorna
const SOL_MJUK = t => Math.max(...SOL_GLAD.map(([a, b]) => bump(a, b, t, 0.9)));
let solNyckel = '';
function ritaSol(t) {
  // Sanna 30/11 2:36 "make sun a bit less happy, polish expressions and motion": stängd mun och ett mjukt leende i stället för skrattet,
  // blinkningen och den vanliga blinken tonas (ögat smalnar till en båge), och blicken går ner mot blommorna
  const glad = 0.6 * SOL_MJUK(t), vink = Math.max(...SOL_BLINK.map(a => bump(a, a + 1.0, t, 0.28)));
  const bl = vink < 0.05 ? 0.6 * bump(0, 0.26, t % 4.3, 0.11) : 0, ner = Math.max(...SOL_NER.map(([a, b]) => bump(a, b, t, 0.5)));
  const r = v => Math.round(v * 24) / 24, n = [r(glad), r(bl), r(vink), r(ner)].join(); if (n === solNyckel) return vink; solNyckel = n;
  SOLEN.material.map.image = solMin({ glad: r(glad), blink: [r(Math.max(bl, 0.12 * vink)), r(Math.max(bl, vink))], titt: [-14 * r(ner), 14 * r(ner)] }); SOLEN.material.map.needsUpdate = true; return vink;
}
// ---- en bildruta ----
let PIPV = null;
const FOTMAL = [[575, 884], [628, 888], [600, 880]];   // dropparna landar på högra foten, under pipen   // pipens spets i världen (räknas efter att riggen ritats)
const sakPunkt = pt => { const ting = G.querySelector('.sak-plats[display="inline"] .sak-ting'); if (!ting) return null;
  const M = DOMMatrix.fromMatrix($('figurer').getCTM()).inverse().multiply(DOMMatrix.fromMatrix(ting.getCTM())); const q = M.transformPoint(new DOMPoint(...pt)); return [q.x, q.y]; };
const pipPunkt = () => sakPunkt(PIP);
let KFOT = null;   // kannans fot i riggen (i världen), dit 3D-kannan glider
let KF_SLAPP = null, KNED = null;   // kannans fot i handen när musen släpper den (rad 19b) och platsen på marken framför fötterna
async function kfotVid(tt) {   // riggens kannfot vid tiden tt (musen står still vid den lila), räknad en gång: samma i varje bit av renderingen
  const [x, y, z] = musPos(tt), pos = v3(x, MUSKORT.y + y, z), [f, p] = musen(tt); L.rita(G, f, p); L.sakRita(G, p);
  return fig2varld(sakPunkt([194, 323]), pos);
}
async function ritaMus(t) {
  if (!KF_SLAPP && t >= SLAPP - 0.6) { KF_SLAPP = await kfotVid(SLAPP); KNED = v3(KF_SLAPP.x, KANNA_K.y, KF_SLAPP.z + 0.05); }
  const [x, y, z] = musPos(t); mus.position.set(x, MUSKORT.y + y, z);
  const [f, p] = musen(t);
  L.rita(G, f, p); L.sakRita(G, p);
  if (BYTEK > 0) {   // mellan händerna och ut vid sidan: hel framför magen, på linjen mellan de två händernas lägen
    const fot = hall => { const q = { ...p, hall }; L.rita(G, f, q); L.sakRita(G, q); return sakPunkt([194, 323]); }, b = fot([0, 1]), a = BYTEK < 1 ? fot([1, 0]) : b;
    if (a && b) { const q = { ...p, hall: [0, 0], sakFri: [lerp(a[0], b[0], BYTEK), lerp(a[1], b[1], BYTEK), 0], sakLager: 1 }; L.rita(G, f, q); L.sakRita(G, q); } }
  G.querySelectorAll('.sak-plats image').forEach(im => im.setAttribute('opacity', handIDetta ? 1 : 0));
  const pp = handIDetta ? pipPunkt() : null; PIPV = pp ? fig2varld(pp).add(v3(0, 0, 0.015)) : null;   // dropparna börjar framför kortet
  const fot = sakPunkt([194, 323]); KFOT = fot ? fig2varld(fot) : null;
  // dropparna på fötterna (rad 12): ur pipen i en båge ner på högra foten, delar sig och rinner av
  let d = '';
  const dr = (x, y, s, op = 1) => `<path d="M${x.toFixed(1)} ${(y - 24 * s).toFixed(1)} Q${(x + 14 * s).toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${(y + 9 * s).toFixed(1)} Q${(x - 14 * s).toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${(y - 24 * s).toFixed(1)}Z" fill="#9FD8F5" stroke="#fff" stroke-width="5" opacity="${op.toFixed(2)}"/>`;
  if (pp) FOTDROPPAR.forEach((a, i) => { const u = (t - a) / 0.35, mal = FOTMAL[i];
    if (u > 0 && u < 1) d += dr(lerp(pp[0], mal[0], u), lerp(pp[1], mal[1], u * u) - 90 * Math.sin(Math.PI * u) * (1 - u), 2.0);
    const v = (t - a - 0.35) / 0.3; if (v > 0 && v < 1) for (const sd of [-1, 1]) d += `<circle cx="${(mal[0] + sd * 60 * v).toFixed(1)}" cy="${(mal[1] - 40 * Math.sin(Math.PI * v)).toFixed(1)}" r="${(13 * (1 - v * 0.5)).toFixed(1)}" fill="#BDE7FA" stroke="#fff" stroke-width="5"/>`; });
  for (const [i, a] of FOTDROPPAR.entries()) { const w = (t - a - 0.35) / 1.2, mal = FOTMAL[i];   // pärlan rinner av foten
    if (w > 0 && w < 1) d += dr(mal[0] + 12 * mjuk(w), mal[1] + 30 * mjuk(w), 1.3, Math.min(1, (1 - w) * 4)); }
  $('dropparG').innerHTML = d;
  await MUSKORT.textur(t);
}

// vattnet ur kannan (Sanna 28/11 "calmer better water animation", "match water animation with water sound"): en jämn, lugn stråle
// av små droppar ur pipen i en båge ner till stjälkens fot. En droppe var 0,06 s medan kannan är helt lutad (STRALE), 0,5 s i luften,
// tunnare i början och slutet, landar med en liten tryckning. Vattenljudet går från första droppen landar till sista (ljudet nedan).
const FLYG_V = 0.38, TAKT_V = 0.045;   // tätare: läses som en stråle
const STRALE = Object.fromEntries(Object.entries(VATTNA).map(([f, [a, b]]) => [f, [a + 0.35, b + 0.05]]));
const DROPPAR = new THREE.Group();
for (let i = 0; i < 12; i++) DROPPAR.add(new THREE.Mesh(new THREE.SphereGeometry(0.0056, 12, 10), mat(null, { color: '#BFE6FF', emissive: '#3f86c0', emissiveIntensity: 0.35 })));
scen.add(DROPPAR);
function vattna(t) {
  DROPPAR.visible = false; DROPPAR.children.forEach(d => { d.visible = false; }); if (!PIPV) return;
  const e = Object.entries(STRALE).find(([, [a, b]]) => t >= a && t < b + FLYG_V); if (!e) return;
  const [fl, [a, b]] = e, T = TULPAN[fl], mal = v3(PIPV.x + 0.018, SIDA + 0.03, T.z + 0.025);   // rakt ner från pipen på bladen
  DROPPAR.visible = true;
  for (let k = Math.max(0, Math.ceil((t - FLYG_V - a) / TAKT_V)); a + k * TAKT_V <= Math.min(t, b); k++) {
    const s = a + k * TAKT_V, u = (t - s) / FLYG_V, d = DROPPAR.children[k % 12];
    const r = 0.55 + 0.45 * mjuk((s - a) / 0.3) * mjuk((b - s) / 0.3), plask = k01((u - 0.88) / 0.12);
    d.visible = true;
    const sp = 0.006 * Math.sin(k * 2.39 + 0.7) * u, rk = 0.8 + 0.25 * (0.5 + 0.5 * Math.sin(k * 1.71));   // QA 29/11 (puts): lite spridning i sidled och olika stora droppar, läses som vatten
    d.position.set(lerp(PIPV.x, mal.x, u) + sp, PIPV.y + (mal.y - PIPV.y) * u * u, lerp(PIPV.z, mal.z, u) + 0.4 * sp);   // faller med tyngden ur pipen (Sanna 28/11 "looks like water flying to flower")
    d.scale.set(r * rk * (1 + 0.5 * plask), r * rk * (1.25 - 0.25 * u - 0.6 * plask), r * rk);   // lite avlång i fallet, trycks platt när den landar
  }
}
// vattenljudet följer strålen: in när första droppen landar, ut när den sista har landat (i stället för radernas fasta 5,4 s)
for (const r of RAD) if (r.ljud) r.ljud = r.ljud.filter(l => !/regn-droppar-1-stark/.test(l[0]));
const VATTENLJUD = Object.values(STRALE).map(([a, b]) => ({ t: a + FLYG_V * 0.85, fil: 'assets/ljud/effekter/regn-droppar/regn-droppar-1-stark.m4a', vol: 2.0, langd: b - a + 0.25, fadeIn: 0.15, fade: 0.35 }));

const glimt = (t, a, d = 0.6) => bump(a, a + d, t, 0.2);
const PIP_T = ['24', '24d'].map(id => S(id) + RR[id].ljud.find(l => /fagel-pip/.test(l[0]))[1]);
async function bildruta(t) {
  FALL.parm(t);
  const fallE = k => FALL.e(k, t);
  for (const k of ORDNING) { stall(k, fallE(k)); k.m.rotation.z = 0; k.m.scale.setScalar(1); }
  // tulpanerna: samma fällning för alla tre lägen, bildbyte mellan dem
  const svaj = t >= S('20') && t < S('21') || t >= S('26b') && t < S('26c') ? 1 : 0;
  ['rod', 'gul', 'lila'].forEach((fl, i) => {
    const T = TULPAN[fl], e = fallE(T.knopp);
    const FI = t >= FINNS[fl];
    const lage = t < SLAR_UT[fl] ? 'knopp' : t < HANGER[fl] ? 'uppe' : t < UPP0(fl) + UPP_D * 0.6 ? 'hanger' : 'uppe';
    for (const l of ['knopp', 'uppe', 'hanger']) { const k = T[l]; k.m.visible = FI && l === lage; vik(k, e); k.m.rotation.z = 0; k.m.scale.setScalar(1); k.m.material.emissive.setScalar(0); }
    const vx = VAXER[fl] ? reser((t - VAXER[fl]) / 0.7) : 1;   // knoppen växer upp ur gräset
    if (T.knopp.flik) { T.knopp.flik.visible &&= FI; T.knopp.flik.scale.setScalar(k01(vx)); }
    const k = T[lage].m, MO = MORF[fl].k.m; MO.visible = false;
    if (lage === 'knopp' && VAXER[fl]) k.scale.set(0.6 + 0.4 * vx, Math.max(0.02, vx), 1);
    if (fl === 'gul' && t < SLAR_UT.gul) k.scale.setScalar(1 + 0.05 * bump(GUL_UPP - 0.2, GUL_UPP + 0.2, t, 0.15));
    // mellan bilderna ritas blomman i rörelse: slår ut, hänger ner, reser sig (eftergungningen i den riktiga bilden efteråt)
    const ut = (t - SLAR_UT[fl]) / UT_D, hg = (t - HANGER[fl]) / HANG_D, re = (t - UPP0(fl)) / UPP_D;
    let mo = null;
    if (ut >= 0 && ut < 1) mo = ['ut', ut];
    else if (hg >= 0 && hg < 1) mo = ['boj', mjuk(hg)];
    else if (re >= 0 && re < 1) mo = ['boj', 1 - mjuk(re)];
    if (mo && FI) { ritaMorf(fl, ...mo); for (const l of ['knopp', 'uppe', 'hanger']) T[l].m.visible = false; MO.visible = true; MO.rotation.x = T.uppe.m.rotation.x; MO.position.copy(T.uppe.m.position); }
    if (lage === 'uppe' && !mo && t >= UPP[fl]) { const u = t - UPP0(fl) - UPP_D; k.rotation.z += 0.035 * Math.exp(-u * 3) * Math.sin(u * 8); }
    if (lage === 'hanger' && !mo) { const u = t - HANGER[fl] - HANG_D; k.rotation.z = -0.025 * Math.exp(-u * 2) * Math.sin(u * 6); }
    if (svaj && lage === 'uppe') k.rotation.z += 0.03 * Math.sin(t * 1.6 + i * 2.1);
    if (t >= HEJ_BLOMMOR - 0.2 && t < HEJ_BLOMMOR + 1.2) k.scale.setScalar(1 + 0.07 * glimt(t, HEJ_BLOMMOR + i * 0.12));
  });
  // den lila skimrar (rad 17 svagt efter 2 s, rad 18 tydligt)
  const sk0 = SKIM0, skim = t < S('18') ? 0.35 * k01((t - sk0) / 0.6) * (0.6 + 0.4 * Math.sin((t - sk0) * 5)) : t < S('19') ? 0.7 + 0.3 * Math.sin((t - S('18')) * 5) : 0;
  TULPAN.lila.hanger.m.material.emissive.setScalar(0.12 * skim);
  // musens kort: fälls upp sist (rad 06) med en efterstudsning, ner först när boken stängs
  vik(MUSKORT, 1 - mjuk((t - MUS_NER) / 0.35)); mus.visible = t >= IN.t0 - 0.01;   // står redan, osynlig tills musen går in (rad 06)
  MUSBAK.emissive.set('#F4ECDD');
  { const e = mus.rotation.x < 0.3 && mus.visible, [x, y, z] = musPos(t); MUSFLIK.visible = e; MUSFLIK.position.set(x, SIDA + 0.0009, z + 0.003); MUSFLIK.scale.setScalar(1 - 4 * y); }
  // solen glimtar (rad 07, 20b)
  { const lut = mjuk(ritaSol(t)); SOLEN.scale.setScalar(1 + 0.006 * Math.sin(t * 1.5) + 0.03 * SOL_MJUK(t)); SOLEN.rotation.z = 0.03 * Math.sin(t * 0.9) - 0.045 * lut; }   // andas och vajar lugnt (±2°), snurrar aldrig
  for (const k of MOLNEN) k.m.position.x = k.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * k.i) + 2 * k.i);
  // kannan: ligger platt där kritan ritade den, reser sig, glider till handen; ställs tillbaka i gräset (rad 20)
  const K = KANNA_K, ke = fallE(K);
  K.m.scale.setScalar(1); K.m.position.set(K.x, K.y, K.z); K.m.material.emissive.setScalar(0); K.m.visible = t >= KANNA_KLAR - 0.05 && (t < GLIDA[1] || t >= SLAPP);
  // Sanna 5/12 1:13 "kannan fälls fortfarande upp, ta bort det": kortet tar över stående efter teckningen och står bara kvar, ingen fällning
  if (t < GLIDA[1]) { K.m.rotation.x = 0; K.m.position.y = SIDA; }
  else { if (KNED) { K.m.position.set(KNED.x, K.y, KNED.z); K.m.scale.setScalar(KHAND); K.m.material.emissive.setScalar(KLJUS * (1 - mjuk((t - SLAPP - NER_D - 0.5) / 1.5))); }   // nedställd: samma storlek som i handen, ljuset tonas sakta tillbaka
    vik(K, t >= K.ner ? 1 - mjuk((t - K.ner) / 0.35) : 1); }   // fälls som de andra korten (fallE ger 0 utan upp)
  K.flik.visible = K.m.visible && (t > KANNA_KLAR && t < GLIDA[0] || t >= SLAPP + NER_D * 0.7) && t < K.ner + 0.1;
  if (KNED && t >= SLAPP) { K.flik.position.set(KNED.x + FLIK_DX * KHAND, K.flik.position.y, KNED.z + 0.004); K.flik.scale.setScalar(KHAND); }
  else { K.flik.position.set(K.x + FLIK_DX, K.flik.position.y, K.z + 0.004); K.flik.scale.setScalar(1); }
  // boet i lövträdets grenklyka, fälls med trädet; glimtar på "fågelbo" och "Hej då, fågelboet!"
  LOVTRAD.m.updateMatrixWorld(true);
  { const p = LOVTRAD.m.localToWorld(BO_OFF.clone()); BOET.m.position.copy(p); BOET.m.rotation.x = LOVTRAD.m.rotation.x; BOET.m.rotation.z = 0;
    BOET.m.scale.setScalar(1 + 0.12 * Math.max(glimt(t, ORD_BO, 0.7), glimt(t, HEJ_BO, 0.7))); BOET.m.visible = LOVTRAD.m.rotation.x < 1.5;
    for (const a of PIP_T) if (t > a && t < a + 1.6) BOET.m.rotation.z = 0.06 * Math.exp(-(t - a) * 2.5) * Math.sin((t - a) * 11);   // äggen gungar när fågeln piper
    // fågeln: piper (näbben öppnas två gånger) och hoppar lite på varje pip
    const pip = Math.max(0, ...PIP_T.map(a => Math.max(bump(a, a + 0.22, t, 0.07), bump(a + 0.32, a + 0.54, t, 0.07)))), hopp = Math.max(0, ...PIP_T.map(a => bump(a - 0.05, a + 0.35, t, 0.12)));
    ritaBo(t);
    const MA = mamma(t, FAGEL_PLATS.clone().add(v3(vand(t) < 0 ? 0.003 : 0, vand(t) < 0 ? 0.005 : 0, 0))), P0 = LOVTRAD.m.localToWorld(BO_OFF.clone().add(MA.p)), fl = t >= FAGEL_FLYG[0] && t < FAGEL_FLYG[1];
    FAGEL.m.position.copy(fl ? fagelBana(P0, (t - FAGEL_FLYG[0]) / (FAGEL_FLYG[1] - FAGEL_FLYG[0])) : P0.add(v3(0, 0.008 * hopp + 0.007 * (MA.glad || 0), 0))); FAGEL.m.rotation.x = fl ? 0 : LOVTRAD.m.rotation.x;
    FAGEL.m.scale.set(vand(t) * (1 + 0.03 * (MA.huk || 0)), 1 + 0.05 * hopp - 0.09 * (MA.huk || 0), 1); FAGEL.m.visible = BOET.m.visible && MA.syns && !(t >= FAGEL_FLYG[1] && t < FAGEL_HEM); FAGEL.m.rotation.z = vand(t) * MA.v;
    MASKKORT.visible = !!MA.mask && MA.syns && MA.mask.some(m => !m.borta);
    if (MASKKORT.visible) { FAGEL.m.updateMatrixWorld(true); const tip = FAGEL.m.localToWorld(NABBSPETS.clone()); MASKKORT.position.copy(tip).setZ(BOET.m.position.z + 0.004);
      MASK.rita(MA.mask.filter(m => !m.borta).map(m => { const my = m.klipp < 0 ? 1e3 : (tip.y - BOET.m.position.y - boPx(...MUN(m.klipp)).y) / MU + 1; const s = m.ner, dx = m.klipp < 0 ? 0 : s * (BOET.m.position.x + boPx(...MUN(m.klipp)).x - tip.x) / MU; return { ...m, klippY: my, dx, ner: s > 0 ? my - 29.75 + s * 28 : 0 }; }), t); MASKT.needsUpdate = true; }
    const fk = fl ? mjuk((t - FAGEL_FLYG[0]) / 0.3) : 0;   // vingarna kommer igång mjukt, 2,4 slag/s (fagel.js slår 4/s, tiden × 0,6)
    await ritaFagel({ oppen: Math.max(pip, MA.oppen), blink: (t % 3.7) < 0.12 ? 1 : 0, flax: 0.5 * Math.max(fk, MA.flax), ben: MA.ben, t: t * 0.6 }); }
  // fjärilen: på den rosa blomman (fälls med den), vingarna fälls sakta; flyger till huvudet och tillbaka
  // ?insekter=tulpan: fjärilen på den lila tulpanens krona och nyckelpigan på den gulas vänstra blad (de vattnade), småblommorna borta
  const TUL = INSEKTER === 'tulpan', FK = TUL ? TULPAN.lila.uppe : ROSA_K, NK = TUL ? TULPAN.gul.uppe : GULA_K;
  if (TUL) for (const K of [ROSA_K, GULA_K]) { K.m.visible = false; if (K.flik) K.flik.visible = false; }
  FK.m.updateMatrixWorld(true); NK.m.updateMatrixWorld(true);
  const paRosa = TUL ? FK.m.localToWorld(v3(0.004, TH * 0.9, 0.045)) : ROSA_K.m.localToWorld(v3(0, 0.12, 0.045)), paHuvud = fig2varld(HUVUD).add(v3(0, FH * 0.32, 0.035));   // 0,045 framför kortet (fig2varld lägger 0,01): receptets avstånd, lutningen och vingarna går aldrig in i det (QA 29/11)
  const flyger = FLYG.find(([a, b]) => t >= a && t < b), paHuvudet = t >= FLYG[0][1] && t < FLYG[1][0];
  let fp = paHuvudet ? paHuvud : paRosa, flaxa = 0.12 + 0.32 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 0.35 * t));
  // tulpan: djuren kommer som tack för vattnet (rad 21): fjärilen flyger in uppifrån höger i en mjuk båge och landar på den lila
  const inflyg = TUL && t >= INFLYG[0] && t < INFLYG[1];
  if (inflyg) { const u = (t - INFLYG[0]) / (INFLYG[1] - INFLYG[0]), p0 = paRosa.clone().add(v3(0.55, 0.28, 0.12));
    fp = p0.lerp(paRosa, mjuk(u)); fp.y += 0.06 * Math.sin(Math.PI * u); flaxa = 0.25 + 0.55 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * (t - INFLYG[0]))); }
  if (flyger) { const [a, b] = flyger, u = (t - a) / (b - a), [p0, p1] = flyger === FLYG[0] ? [paRosa, paHuvud] : [paHuvud, paRosa];
    fp = p0.clone().lerp(p1, mjuk(u)); fp.y += (flyger === FLYG[0] ? 0.045 : 0.01) * Math.sin(Math.PI * u); flaxa = 0.25 + 0.55 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * (t - a))); }   // bågen 0,12 → 0,045: toppen under bildens överkant (QA 29/11, fynd 6)
  { const L0 = FLYG.find(([a]) => t >= a - LADDA && t < a); if (L0) { const k = mjuk((t - L0[0] + LADDA) / 0.15); flaxa = lerp(flaxa, 0.2 + 0.5 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * (t - L0[0]))), k); } }   // laddar: vingarna slår snabbare före lyftet
  FJARIL.position.copy(fp); FJ_POS = fp.clone(); FJARIL.rotation.set(paHuvudet || flyger || inflyg ? -0.25 : FK.m.rotation.x - 0.25, 0, flyger || inflyg ? 0.15 * Math.sin(t * 4) : 0);
  VL.rotation.y = flaxa; VR.rotation.y = -flaxa;   // vingarna fälls fram mot kameran, inte bakåt in i blomkortet (Sanna 28/11 2:42 "butterfly looks clipped": blomman skar av dem)
  FJARIL.scale.setScalar(1 + 0.15 * Math.max(glimt(t, ORD_FJARIL), glimt(t, HEJ_FJARIL)));
  FJARIL.visible = (FK.m.visible && FK.m.rotation.x < 1.5 && (!TUL || t >= INFLYG[1])) || paHuvudet || !!flyger || inflyg;
  // nyckelpigan på de gula blommorna: kryper lite (benen växlar 4 gånger/s) på rad 22b och 26c
  const kryp = Math.max(bump(S('22b') + 0.2, S('22b') + 2.6, t, 0.3), bump(S('26c') + 0.2, S('26c') + 2.0, t, 0.3), TUL ? bump(KRYP_IN[0], KRYP_IN[1], t, 0.15) : 0);
  const ki = TUL ? mjuk((t - KRYP_IN[0]) / (KRYP_IN[1] - KRYP_IN[0])) : 1;   // tulpan: kryper upp ur gräset på bladet
  const kx = 0.014 * Math.sin(Math.min(t - S('22b'), 9) * 0.9) * (t > S('22b') ? 1 : 0);
  // mitt på den gulas vänstra blad, vriden längs bladet (27° åt vänster), kryper uppåt längs det (aldrig utanför bladets kant)
  const bu = lerp(0.3, 0.56, ki) + (TUL ? 0.5 * kx / 0.014 * 0.1 : 0);   // läget längs bladet, 0 vid foten, 1 i spetsen
  const bl = TH / 432, bp = (u, z) => v3((-24 - 66 * u) * bl, (28 + 190 * u) * bl, z);
  NYCKELPIGA.position.copy(TUL ? NK.m.localToWorld(bp(bu, 0.012)) : GULA_K.m.localToWorld(v3(kx, 0.1, 0.02))); NYCKELPIGA.rotation.set(NK.m.rotation.x, 0, TUL ? 0.47 : 0);
  if (TUL) { NSK.position.copy(NK.m.localToWorld(bp(bu, 0.004).add(v3(0.003, -0.004, 0)))); NSK.rotation.set(NK.m.rotation.x, 0, 0.47); }
  NYCKELPIGA.scale.setScalar(1 + 0.15 * Math.max(glimt(t, ORD_PIGA), glimt(t, HEJ_PIGA))); NYCKELPIGA.visible = NK.m.visible && NK.m.rotation.x < 1.5 && (!TUL || t >= KRYP_IN[0]);
  NSK.visible = NYCKELPIGA.visible; FSK.visible = FJARIL.visible && !flyger && !inflyg; FSK.position.copy(FJARIL.position).add(v3(0.002, -0.006, -0.041)); FSK.rotation.copy(FJARIL.rotation);
  ritaInsekter(t, kryp > 0.1 ? Math.floor(t * 4) % 2 : 0);
  await ritaMus(t);
  // kannan glider till handen och tillbaka: målet är kannans fot i riggen just nu (KFOT, räknad i ritaMus), lite framför kortet
  // QA 29/11 (fynd 3): på vägen till handen krymper 3D-kortet till riggens storlek (KHAND) och blir lika ljust som muskortet (KLJUS), så att
  // bytet vid GLIDA[1] inte syns. Rad 19b: släpps vid fötterna där riggens kanna stod (KF_SLAPP) och sjunker ner till marken framför musen (KNED)
  if (t >= GLIDA[0] && t < GLIDA[1] && KFOT) { const u = mjuk((t - GLIDA[0]) / (GLIDA[1] - GLIDA[0])), p0 = v3(K.x, K.y, K.z), p1 = KFOT.clone().add(v3(0, 0, 0.004));
    K.m.visible = true; K.m.rotation.x = 0; K.m.position.set(lerp(p0.x, p1.x, u), lerp(p0.y, p1.y, u) + 0.05 * Math.sin(Math.PI * u), lerp(p0.z, p1.z, u));
    K.m.scale.setScalar(lerp(1, KHAND, u)); K.m.material.emissive.setScalar(KLJUS * u); K.flik.visible = false; }
  if (t >= SLAPP && t < SLAPP + NER_D && KF_SLAPP) { const u = mjuk((t - SLAPP) / NER_D), p0 = KF_SLAPP.clone().add(v3(0, 0, 0.004));
    K.m.rotation.x = 0; K.m.position.set(lerp(p0.x, KNED.x, u), lerp(p0.y, K.y, u), lerp(p0.z, KNED.z, u)); }
  vattna(t);
  DOF.fokus(KAM.aktiv(t));   // i en glidning tonas fokus och oskärpa från förra vyn (uppslag.js)
  scen.updateMatrixWorld(true);
  // kritan, siffrorna och glimtarnas gnistor i #ov
  let ov = KR.rita(t) + siffror(t);
  // Sanna 28/11 0:24 "smaller sparkles": stjärnorna 0,55 av den delade storleken, ringen runt saken nästan lika stor
  const liten = (x, y, R, tt, n, k = 0.55) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})">${gnistor(0, 0, R * 0.9 / k, tt, n)}</g>`;
  const gn = (t0, p, R = 90, n = 4) => { if (t < t0 || t > t0 + 1.2) return ''; const [x, y] = skarm(p); return liten(x, y, R, t - t0, n); };
  ov += gn(SLAR_UT.rod + 0.4, TULPAN.rod.krona) + gn(SLAR_UT.lila + 0.4, TULPAN.lila.krona);
  for (const fl of ['rod', 'gul', 'lila']) ov += gn(UPP[fl], TULPAN[fl].krona, 110, 5);
  SOLEN.updateMatrixWorld(true); const solp = SOLEN.getWorldPosition(v3());
  ov += gn(S('07') + 0.3, solp, 130, 5) + gn(S('20b') + 0.2, solp, 130, 5);
  if (t > sk0 && t < S('19')) { const [x, y] = skarm(TULPAN.lila.kronaH); ov += liten(x, y, 110, (t - sk0) % 1.2, 4); }
  ov += ['rod', 'gul', 'lila'].map((fl, i) => gn(TILT[0] + 0.9 + i * 0.15, TULPAN[fl].krona) + gn(HEJ_BLOMMOR + i * 0.12, TULPAN[fl].krona)).join('');
  ov += gn(ORD_FJARIL, FJARIL.position, 70) + gn(HEJ_FJARIL, FJARIL.position, 70) + gn(ORD_PIGA, NYCKELPIGA.position, 60) + gn(HEJ_PIGA, NYCKELPIGA.position, 60);
  const bop = BOET.m.localToWorld(v3(0, 0.045, 0.005)); ov += gn(ORD_BO, bop, 110, 5) + gn(HEJ_BO, bop, 110, 5);
  // äggen glimtar ett i taget (rad 24c): ett mjukt ljus och små gnistor på varje ägg
  AGG.forEach((a, i) => { if (t < a || t > a + 1.0) return; const p = BOET.m.localToWorld(v3((-0.25 + 0.25 * i) * 0.085 * 404 / 293, 0.085 * 0.72, 0.006)), [x, y] = skarm(p), k = bump(a, a + 0.9, t, 0.25);
    ov += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(40 * k).toFixed(1)}" fill="#FFF" opacity="${(0.35 * k).toFixed(2)}"/>` + liten(x, y, 60, t - a, 3); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
satt(PARM[1]); scen.updateMatrixWorld(true);
// halvbilden vid blommorna (musen till höger, x 0,64): vyns vanliga förskjutning åt höger visade bokens kant, pärmen och bordet i bildens
// högra kant (Bokkollen: boken fyller bilden). Där står kameran i stället lite till vänster om musen, med den lila tulpanen i bild.
{ const halv = VY.halv; VY.halv = g => g.x > 0.5 ? [g.clone().add(v3(-0.1, 0.24, 0.84)), g.clone().add(v3(-0.09, 0.14, -0.05)), 30] : halv(g); }   // QA 29/11: 0,04 åt vänster, så att den nedställda kannan står hel i bild
// samma för vinkningen där (hejda visade bokens hörn och bordet uppe till höger), och närbilden (rad 25) lite längre bort, så att den lila
// med fjärilen står hel bredvid musen (förut avskuren uppe i hörnet). Fjärilens närbild (rad 22) var musen halvt i kanten: nu något bredare med den lila, fjärilen
// och hela musen, som ser den (kawaii på "fjäril").
{ const hejda = VY.hejda, nara = VY.nara, B = g => g.x > 0.5;
  VY.hejda = g => B(g) ? [g.clone().add(v3(-0.24, 0.28, 0.8)), g.clone().add(v3(-0.2, 0.15, -0.1)), 32] : hejda(g);
  VY.nara = g => B(g) ? [g.clone().add(v3(0, 0.22, 0.62)), g.clone().add(v3(-0.02, 0.17, 0)), 30] : nara(g);
  if (INSEKTER === 'tulpan') VY.fjaril = () => [v3(0.52, 0.4, 0.88), v3(0.52, 0.21, 0.06), 26]; }
// bara i ?short (stående): [filmtid, x (andel av 16:9-bredden i mitten), bak, upp]
const SIKTE = [[167.85, 0.565, 2.3], [171.3, 0.57, 2.2], [171.45, 0.57, 1.5], [177, 0.57, 1.5], [177.1, 0.53, 2], [188.2, 0.53, 2], [198.5, 0.55, 1.9], [225.6, 0.55, 1.9]];
const KAM = kamera(cam, VY, { fovGlid: SHORT, sikte: SIKTE, lyft: () => 0.06, blur: n => /nara|rita|nyckelpiga|fjaril/.test(n) ? 0.008 : /halv|kanna|bo|hejda|insekter/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
// 05 klipps när den gula reser sig (se slingan). 21 glider med musen till blommorna (GA[3]), som rad 13.
// QA 29/11 (fynd 12): 18 en lugn push in från helbilden mot den lila, 22b glider i sidled från fjärilen till nyckelpigan, 26c glider in mot
// djuren. 15 följer musen till den gula, 20b tiltar från solen ner till uppslaget och 24 åker upp till trädet (se slingan)
const GLID = { '03': S('04') + 0.3 - S('03'), '24e': 1.2, '13': 1.2,  '05b': 1.0, '06': 1.0, '07': 1.1, '07b': 1.0, '08': 0.9, '08b': 0.9, '09': 0.9, '11': 0.8, '12': 0.8, '14': 0.8, '16': 0.9, '17': 1.0,
  '18': 1.1, '20': 1.0, '20b': 1.1, '22b': 0.8, '24b': 0.8, '25b': 0.8, '26': 0.8, '26c': 0.7 };   // 25 klipps från boet till uppslaget (platsbyte)
const gPos = n => v3(MUSPOS[n][0], SIDA, MUSPOS[n][1]);
// zoomen (Sanna 28/11, alla bokavsnitten: "some zoom effects"): en lugn push in mot vyns mål på de viktiga reaktionerna, 2,5 s med mjuk
// start och slut, sedan en svag drift. Läggs in i slingan, så att nästa glidning startar där pushen slutade (förut ändrades 20b efteråt
// och glidningen till rad 21 startade från det gamla läget: ett hopp). [tid, avståndet ×]
// ("Tack, kritan!", rad 11, är redan en närbild där musen fyller 85 % av höjden: en push skar av öronen, så den lugna drift den har räcker)
// QA 29/11: 18 och 20b har nu en åkning i stället (pushen in mot den lila, tilten från solen ner till blommorna)
const ZOOM = {
  '12': [FOTDROPPAR[2] + 0.35, 0.88],                         // "Oj! Vatten på fötterna!"
  '23': [FLYG[0][1], 0.88],                                  // fjärilen landar på huvudet
  '24c': [S('24c'), 0.94] };   // boet är redan nära: mer skar av fågelns huvud                                 // de tre små äggen
const narmare = (l, k) => [l[0], l[1] * k, l[4] + (l[2] - l[4]) * k, l[3], l[4]];
function tryck(t, k, r) {   // pushen hinner klart före nästa rad (nästa vy kan börja där)
  const V = KAM.VYER, f = V.at(-1), d = Math.min(2.5, r.s + r.d - t - 0.05);
  if (t - f.t < 0.05) { f.till = narmare(f.fran, k); f.rorelse = SHORT ? 'push' : 'glid'; }   // vyn börjar med pushen
  else { f.till = f.fran; V.push({ ...f, t, till: narmare(f.fran, k), rorelse: 'glid', fovTill: undefined }); }   // står still till ögonblicket
  const z = V.at(-1); V.push({ ...z, t: t + d, fran: z.till, till: [z.till[0] + 0.4, z.till[1] * 0.985, z.till[2], z.till[3], z.till[4]], rorelse: 'push' });
}
let forra = '';
for (const r of RAD) {
  // nyckeln: bara vyer som följer musen (halv, nara, hejda) byts när musen flyttar; annars startade samma vy om (ryck i pushen)
  const namn = r.st.vy === 'in' ? 'bred' : r.st.vy, g = gPos(INSEKTER === 'tulpan' && r.s >= S('26b') && r.st.pos === 'start' ? 'blommor' : r.st.pos), key = namn + (KAM.VY[namn].length ? r.st.pos : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.9, 'bred'); forra = 'bred'; continue; }
  if (r.id === '02') continue;
  // Sanna 28/11 0:10 "polish transition": förut gled kameran till rabatten och klippte till kritans vy vid rad 04. Nu en enda lång, mjuk
  // glidning från helbilden, under Malins replik, fram till där kritan ritar (framme 0,2 s innan kritan kommer in)
  if (r.id === '03') { glid(r.s, GLID['03'], 'gul-rita', g); forra = 'gul-rita'; continue; }
  if (r.id === '05') { vy(GUL_UPP - 0.05, 'gul-nara', g); forra = key; continue; }   // fyllningen ses uppifrån, klipp när kortet reser sig
  if (r.id === '24') { glid(r.s + 0.7, 1.8, 'trad', g); forra = 'trad'; continue; }   // musen tittar upp på "Titta upp i trädet" och kameran åker efter blicken upp till trädet (QA 29/11, förut ett klipp)
  if (r.id === '15') { glid(GA[1][0], GA[1][1] - GA[1][0], 'gul-nara', g); forra = key; continue; }   // följer musen till den gula (förut ett klipp mitt i gången)
  if (r.id === '20b') { glid(r.s, GLID['20b'], 'halv-sol', g); glid(TILT[0], TILT[1] - TILT[0], 'uppslag', g); forra = 'uppslag'; continue; }   // "Vatten och sol." på solen, "Så växer blommorna." tiltar ner
  if (r.id === '24b') { glid(r.s, GLID[r.id], namn, g); vy(r.s + 1.6, 'nara', g); forra = 'nara-bo'; continue; }   // musens kawaii-reaktion på boet
  if (r.id === '28') { KAM.slutet(r.s, insida); continue; }   // ut ur boken, pärmen slår igen, kameran åker upp mot medaljongen, kritirisen sluter sig (Sanna 28/11)
  if (r.id === '13') { glid(r.s, GLID['13'], 'halv', gPos('start')); glid(GA[0][0], GA[0][1] - GA[0][0], 'halv', gPos('rod')); forra = 'halvrod'; continue; }   // följer musen till den röda
  if (key === forra) { if (ZOOM[r.id]) tryck(...ZOOM[r.id], r); continue; } forra = key;
  if (GLID[r.id]) glid(r.s, GLID[r.id], namn, g); else vy(r.s, namn, g);
  if (ZOOM[r.id]) tryck(...ZOOM[r.id], r);
}
const planK = KAM.plan(DURATION);

// ---- ljudet: Malin, musen och effekterna ur raderna, kritans ritljud som slinga, fågelkvitter lågt under allt ----
// musens ljud: 3 dB under Malin (−18,4 LUFS med vol 2,5), räknat ur varje fils egen nivå (LUFS utan tystnad, uppmätt 2026-11-28)
const MUS_LUFS = { 'mus-hej-1': -15.4, 'mus-hej-2': -13.9, 'mus-hej-3': -13.7, 'mus-fortjust-1': -20.1, 'mus-fortjust-2': -19.9, 'mus-fortjust-3': -20.0,
  'mus-fortjust-4': -20.2, 'mus-nyfiken-1': -19.4, 'mus-nyfiken-3': -19.5, 'mus-pratar-1': -19.4, 'mus-pratar-3': -19.5, 'oj-oj-1': -16.0, 'mus-fniss-4': -17.2,
  'mus-suck-1': -11.5, 'mus-suck-2': -15.6, 'ooh-1': -14.2, 'mus-fniss-kort-1': -20.1, 'mus-hejda-1': -16.0, 'mus-hejda-3': -14.1 };
if (EN && !PL) Object.assign(MUS_LUFS, { 'mus-hej-1': -10.3, 'mus-hej-2': -10.6, 'mus-hej-3': -10.6, 'mus-hejda-3': -12.7 });
if (DE) Object.assign(MUS_LUFS, { 'mus-hej-1': -9.9, 'mus-hejda-3': -10.9 });     // engelska tagningarna (mus-hej-en/, mus-hejda-en/)
const musVol = f => { const L = MUS_LUFS[f.split('/').pop()]; return L == null ? 1.5 : 2.5 * 10 ** ((-18.4 - 3 - L) / 20); };
const VOL = f => /mus-|oj-oj|ooh/.test(f) ? musVol(f) : /regn-droppar-1-stark/.test(f) ? 2.0 : /(glitter|glimt)/.test(f) ? 0.85 : /tindra/.test(f) ? 0.6 : /prassel-tyg/.test(f) ? 0.9
  : /(pop|swoosh|hopp-mjuk|landa-mjuk)/.test(f) ? 0.7 : /regn-droppar|fagel-pip/.test(f) ? 0.5 : /droppar/.test(f) ? 0.8 : 1.0;
// kläckningen: två dova knack inifrån per spricksteg, ett kort knaster när skalet går, pop när ungen kommer upp, ungarnas pip (fagel-pip 1,28 × ljusare)
const BOLJUD = [...VAGG.flatMap((w, i) => [0.5, 0.85, 1.2].map((d, j) => ({ t: w + d, fil: `assets/ljud/effekter/knack/knack-${(i + j) % 3 + 1}.m4a`, vol: 0.28 }))),
  ...VAGG.map(w => ({ t: w + 1.4, fil: 'assets/ljud/effekter/knaster/knaster-1.m4a', vol: 0.6, langd: 0.4, fade: 0.2 })), ...UPPE.map((t, i) => ({ t: t + 0.15, fil: `assets/ljud/effekter/pop/pop-${1 + i % 2}.m4a`, vol: 0.5 })),
  ...PIPP.map((p, k) => ({ t: p.t, fil: `assets/ljud/effekter/fagelunge-pip/fagelunge-pip-${k % 3 + 1}.m4a`, vol: p.vol }))];
// mattan: kopian +22,8 dB (−26,8 LUFS som 062:s skogsljud), vol 0,4 ger pauser runt −42 LUFS
starta(RD, planK, bildruta, { rost: n => 'assets/ljud/roster/' + (!EN && [54, 55].includes(n) ? 'grisen-matar-faglarna' : 'varen-i-boken'), vol: VOL, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.4], RIT: KR.RIT,
  extra: [...VATTENLJUD, ...BOLJUD, ...STEGLJUD, ...[0.5, 1.0].map((k, i) => ({ t: KLAPP + 1.0 + k, fil: `assets/ljud/effekter/klapp/klapp-${2 - i}.m4a`, vol: 1.0 }))] });   // riggens andra och tredje klapp
