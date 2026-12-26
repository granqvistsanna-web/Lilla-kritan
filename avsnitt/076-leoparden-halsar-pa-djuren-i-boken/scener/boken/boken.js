// 076 Leoparden hälsar på djuren i boken, grind 6: hela scenen. Kopia av 075:s boken.js (fix 15: sidvändningen 1,8 s, djurens gång,
// munnen ur munljud.json, ansats före rörelser, skuggor), med 075:s kärra, mat, ägg, kycklingar och äppelträd borttagna.
// Motorn i produktion/three-rum/popupbok/uppslag.js, uppslaget (korten, platserna, vyerna) i ../../storyboard/uppslaget.js och raderna i
// ../../storyboard/rader.mjs, samma som storyboarden. Scenens t = 0 är rad 01.
//   node avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/render.mjs avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken 3 12 40
// Leoparden: v2-riggen i 075:s bondgårdskläder. Djuren: riggarna på fyra ben (<djur>-fyra/<djur>-rigg.json), ritade på en duk varje bildruta.
// Djuren kommer ut genom kattluckan, hundkojan och stallets dörrar: djuret står framför väggen men ritas bara i hålet (och det som redan
// är ute), så att inget går genom dörren. Figurerna speglas aldrig i bild: ett djur byter håll bara vid ett klipp eller bakom något.
// Ingen line boil och inget rörligt kritkorn i 076 (Sanna 2026-12-08, CLAUDE.md).
import * as THREE from 'three';
import { SIDA, duk, tex, trim } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan,
  ljuset, BONDGARD, djupskarpa, kamera, starta, mark, mat, lage, fran3, paZ, skjut, markUt } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, MD, DJUR, PINNDRAG, LEO1, LAD2, KOJA3, STALL1, STALL4, VAND_Z, LAYOUT, dorrX, LUCKAX, LUCKHAL, LUCKGANG, KOJHAL, DORRHAL, DORRHAL1, DORRMITT, byggUppslaget } from '../../storyboard/uppslaget.js';

// ingen line boil, inget rörligt kritkorn: kritans linje och klistermärkena får sitt korn utan tid (kritan-ritar.js: "utan t står kornet still")
{ const rb = window.ritBana; window.ritBana = (d, k, o = {}) => rb(d, k, { ...o, t: 0 }); }

const RM = await import('../../storyboard/rader.mjs');
const RD = rader(RM), { RAD, RR, S, MAL, LN, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L;
const M = (id, rid = id) => MAL(id, N(rid)), slut = id => S(id) + RR[id].d;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const PI = Math.PI, GR = PI / 180;
// fix 12 (QA 9/12, "the world never moves"): träden, solrosorna och buskarna svajar lugnt kring foten (märks före tråget tas bort ur UPP[3])
const SVAJ = { trad1: 0.5, trad2: 0.5, trad3: 0.5, solrosor: 1.6, buske: 0.9 };
for (const [n, lista] of Object.entries(LAYOUT.uppslag)) lista.forEach((it, i) => { if (SVAJ[it.b]) U.UPP[n][i].svaj = [SVAJ[it.b] * GR, 0.22 + 0.05 * (i % 3), i * 1.9 + +n]; });

// ---- fix 7 (Sanna 2026-12-09): en liten damm i stället för tråget ("maybe a little pond would be easier to animate", "too much overlap"),
// en vattenskål vid hundkojan ("add a water bowl outside koja") och en korg med morötter bredvid leoparden i hagen ("leo feed donkey and
// horse carrots from a basket"). Allt ritat i kod utom korgen och moroten (rekvisita/korg, rekvisita/morot) ----
const trag = U.UPP[3].find(k => k.h === 0.12 && k.x < 0); U.UPP[3].splice(U.UPP[3].indexOf(trag), 1);
trag.m.visible = false; if (trag.flik) trag.flik.visible = false;
for (const m of U.UPP[3].plattor || []) m.visible = false;
const DAMM = { x: trag.x - 0.06,   // fix 8: 0,1 åt vänster, hunden vid stranden står inte i leoparden (Sanna 9/12, 2:12 "avoid overlap")
  z: trag.z - 0.02, a: 0.25, b: 0.11 };   // vattnets mitt och halva bredd (x) och djup (z)
function dammBild() {   // uppifrån: en mjuk sandstrand, vattnet i två blå, glimtar och några stenar
  const W = 1024, H = 512, c = duk(W, H), q = c.getContext('2d'), cx = W / 2, cy = H / 2;
  q.fillStyle = '#CDBB80'; q.beginPath(); q.ellipse(cx, cy, W * 0.49, H * 0.47, 0, 0, 7); q.fill();
  q.fillStyle = '#4E9AD6'; q.beginPath(); q.ellipse(cx, cy, W * 0.44, H * 0.4, 0, 0, 7); q.fill();
  q.fillStyle = '#6CB4E6'; q.beginPath(); q.ellipse(cx + 10, cy + 14, W * 0.37, H * 0.3, 0, 0, 7); q.fill();
  q.fillStyle = 'rgba(255,255,255,0.6)'; for (const [x, y, w, h] of [[cx - 170, cy - 60, 110, 16], [cx + 100, cy + 40, 80, 12], [cx - 40, cy + 100, 60, 10]]) { q.beginPath(); q.ellipse(x, y, w, h, 0, 0, 7); q.fill(); }
  q.fillStyle = '#A9A39A'; for (const [a, r] of [[0.35, 26], [1.2, 20], [2.6, 30], [3.5, 22], [4.6, 24], [5.6, 18]]) { q.beginPath(); q.ellipse(cx + Math.cos(a) * W * 0.465, cy + Math.sin(a) * H * 0.435, r * 1.3, r, 0, 0, 7); q.fill(); }
  return tex(c);
}
U.UPP[3].plattor = [U.platt(dammBild(), 2 * DAMM.a / 0.88, DAMM.x, DAMM.z, 2 * DAMM.b / 0.8, SIDA + 0.0007)];
function skalBild() {   // hundens vattenskål från sidan: röd skål med vit kant, vattnet ovanför kanten
  const c = duk(400, 172), q = c.getContext('2d');
  q.fillStyle = '#FFFFFF'; q.beginPath(); q.ellipse(200, 52, 188, 42, 0, 0, 7); q.fill();
  q.beginPath(); q.moveTo(12, 52); q.lineTo(50, 160); q.quadraticCurveTo(200, 178, 350, 160); q.lineTo(388, 52); q.fill();
  q.fillStyle = '#D9534A'; q.beginPath(); q.moveTo(24, 58); q.lineTo(58, 150); q.quadraticCurveTo(200, 166, 342, 150); q.lineTo(376, 58); q.quadraticCurveTo(200, 92, 24, 58); q.fill();
  q.fillStyle = '#E87A6E'; q.beginPath(); q.ellipse(200, 54, 176, 32, 0, 0, 7); q.fill();
  q.fillStyle = '#5DA8E0'; q.beginPath(); q.ellipse(200, 56, 150, 22, 0, 0, 7); q.fill();
  q.fillStyle = '#9FD0F2'; q.beginPath(); q.ellipse(168, 51, 60, 7, 0, 0, 7); q.fill();
  return tex(c);
}
U.UPP[3].push(U.kort(skalBild(), 0.045, 0.42, -0.1));
const [KORG_I, MOROT_I] = await Promise.all([bild(RQ + 'korg/cut/korg-v3-natt-tunn.png'), bild(RQ + 'morot/cut/morot.png')]);
function korgBild() {   // korgen med tre morötter nere i korgen (Sanna 9/12 "carrots INSIDE basket not behind"): korgen, morötterna ovanpå
  // med spetsen ner i öppningen, sedan korgens framsida igen ovanpå (allt under öppningens främre kant, ellipsen 510, 495, 310 × 75)
  const c = duk(1024, 1024), q = c.getContext('2d');
  q.drawImage(KORG_I, 0, 0);
  // fix 10 (Sanna 9/12 0:23 "polish placement of carrots in basket"): fem morötter i en solfjäder, nere i korgen ända till främre kanten
  // (förut klipptes de vid öppningens bakre kant och såg ut att stå på kanten)
  for (const [x, y, r] of [[375, 500, 1.2], [648, 500, 1.93], [460, 478, 1.45], [560, 474, 1.7], [512, 515, 1.57]]) { q.save(); q.translate(x, y); q.rotate(r); q.drawImage(MOROT_I, -220, -123, 441, 247); q.restore(); }
  // fix 11 (Sanna 9/12 0:58 "carrots IN basket not behind"): främre (undre) bågen; false gav den bakre, så korgen täckte hela öppningen
  q.save(); q.beginPath(); q.moveTo(0, 495); q.lineTo(200, 495); q.ellipse(510, 495, 310, 75, 0, Math.PI, 0, true); q.lineTo(1024, 495); q.lineTo(1024, 1024); q.lineTo(0, 1024); q.closePath(); q.clip();
  q.drawImage(KORG_I, 0, 0); q.restore(); return tex(trim(c));
}
const KORG_T = korgBild(), KORG = U.kort(KORG_T, 0.1, 0.38, 0.28);   // fix 10: nära vänster tass, där hon ställer ner den
 U.UPP[4].push(KORG);   // vänster om leoparden, framför hästens plats (vänster tass)
const KORG1 = U.kort(KORG_T, 0.1, LEO1[0] - 0.12, LEO1[1] + 0.04); U.UPP[1].push(KORG1);   // fix 9: samma plats vid leoparden på uppslag 1, där hästen äter
// moroten i tassen: spetsen åt vänster (mot djuret), tre tuggor från spetsen (fyra bilder: hel, 2/3, 1/3, borta)
const MOROTT = [0, 1, 2].map(i => { const W = MOROT_I.width, H = MOROT_I.height, c = duk(W, H), q = c.getContext('2d'), kvar = 1 - i / 3;
  q.translate(W, 0); q.scale(-1, 1); q.drawImage(MOROT_I, 0, 0);
  if (i) { q.globalCompositeOperation = 'destination-out'; const x = W * (0.97 - 0.62 * (1 - kvar)); q.beginPath(); q.moveTo(x, 0);
    for (let j = 0; j <= 6; j++) q.lineTo(x + (j % 2 ? 22 : -10), H * j / 6); q.lineTo(W + 10, H); q.lineTo(W + 10, 0); q.fill(); }
  return tex(c); });
const MOROTK = MOROTT.map(T => { const k = U.kort(T, 0.045, 0, 0, { flik: false }); k.m.geometry.translate(0, -0.0225, 0); k.hog = 0; k.m.visible = false; return k; });

// ---- korten: förskjutningen till kontaktskuggan, så att skuggan följer med när ett kort flyttas ----
const alla = [...U.BAK, ...Object.values(U.UPP).flat(), U.STALL_1, ...Object.values(U.LUCKOR), U.STALL_4, U.STALLOPPEN, ...Object.values(U.DORR), U.STALLOPPEN1, ...Object.values(U.DORR1), U.PINNE];
const forbered = k => { if (k.flik) { k.fdx = k.flik.position.x - k.x; k.fdz = k.flik.position.z - k.z; } return k; };
alla.forEach(forbered);
// höstacken flyttas in från uppslagets högra kant (1,02 → 0,8), så att liggvyerna inte ser bokens kant och rummet bakom (granskning 6a)
{ const h = U.UPP[4].find(k => k.h === 0.42); h.x = 0.8; h.m.position.x = 0.8; }
const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
// storyboardens platta kort och hjälpkort ersätts här (riggarna, kritan, luckan och dörrarna i kod)
for (const k of [...Object.values(U.FIG), ...Object.values(U.STALLKONT), U.PINNKONTUR, U.ASNAHUVUD, U.STANK, U.LUCKOR.stangd, U.STALL_4]) gom(k);
const plattKort = m => ({ m, platt: true, x: m.position.x, y: m.position.y, z: m.position.z });

// ---- sidvändningen (075 fix 8–12, oförändrad): bladet fälls rakt bakåt kring bakkanten, det gamla uppslagets kort trycks på bladet ----
const NS = 48, LEDA = 0, KROK = 0.35, BLAD_Y = SIDA + 0.003;
function kolumn(x, u) {
  const ux = k01(u * (1 + LEDA) - LEDA * (MW / 2 - x) / MW), f0 = PI / 2 * mjuk(ux), c = KROK * Math.sin(PI * ux), ds = MD / NS, K = [[0, 0, f0]];
  let y = 0, z = 0;
  for (let j = 1; j <= NS; j++) { const fa = Math.min(f0 + c * (j - 0.5) * ds, PI / 2); y += Math.sin(fa) * ds; z += Math.cos(fa) * ds; K.push([y, z, Math.min(f0 + c * j * ds, PI / 2)]); }
  return K;
}
let KOL = new Map(), KOL_U = -1;
function vid(x, s, u) {
  if (u !== KOL_U) { KOL = new Map(); KOL_U = u; }
  const key = Math.round(x * 200); let K = KOL.get(key); if (!K) KOL.set(key, K = kolumn(key / 200, u));
  const j = Math.max(0, Math.min(NS - 1e-6, s / (MD / NS))), a = Math.floor(j), f = j - a;
  return K[a].map((v, i) => lerp(v, K[a + 1][i], f));
}
function boj(m, u) {
  const p = m.geometry.attributes.position, r = m.userData.vila;
  for (let i = 0; i < p.count; i++) { const x = r[3 * i], h = r[3 * i + 1] - SIDA, [y, z, f] = vid(x, r[3 * i + 2] - VAND_Z, u);
    p.setXYZ(i, x, SIDA + y + h * Math.cos(f), VAND_Z + z - h * Math.sin(f)); }
  p.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere();
}
const BLAD_G = new THREE.PlaneGeometry(MW, MD, 128, NS); BLAD_G.rotateX(-PI / 2); BLAD_G.translate(0, BLAD_Y, 0);
const BLAD = new THREE.Mesh(BLAD_G, mat(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), { side: THREE.FrontSide })); BLAD.receiveShadow = BLAD.castShadow = true;
const SKY = (() => { const i = U.HIMMELTEX.image, c = duk(i.width, i.height), x = c.getContext('2d'), k = Math.round(i.width * 0.018);
  x.drawImage(i, 0, 0); x.strokeStyle = '#F4ECDD'; x.lineWidth = 2 * k; x.strokeRect(0, 0, c.width, c.height);
  x.strokeStyle = 'rgba(120,96,70,0.22)'; x.lineWidth = Math.max(2, k / 6); x.strokeRect(k, k, c.width - 2 * k, c.height - 2 * k);
  const t = tex(c); t.repeat.y = -1; t.offset.y = 1; t.needsUpdate = true; return t; })();
const BLAD_B = new THREE.Mesh(BLAD_G, mat(SKY, { side: THREE.BackSide, transparent: true, emissive: 0xffffff, emissiveMap: SKY, emissiveIntensity: 0.37 }));
for (const m of [BLAD, BLAD_B]) { m.userData.vila = BLAD_G.attributes.position.array.slice(); m.visible = false; scen.add(m); }
const TRYCKG = BLAD.material.map.image, TRYCKC = duk(TRYCKG.width, TRYCKG.height), TRYCKT = tex(TRYCKC); BLAD.material.map = TRYCKT;
let TRYCK = [], TRYCK_N = null;
function tryckBladet() {
  const n = TRYCK.map(([k]) => k.m.uuid).join(); if (n === TRYCK_N) return; TRYCK_N = n;
  const x = TRYCKC.getContext('2d'), W = TRYCKC.width, H = TRYCKC.height; x.clearRect(0, 0, W, H); x.drawImage(TRYCKG, 0, 0);
  const cx = v => (v / MW + 0.5) * W, cz = v => (v / MD + 0.5) * H;
  for (const [k, kx, kz] of TRYCK) {
    const g = k.m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, sx = k.m.scale.x || 1, i = k.m.material.map?.image;
    if (!(i instanceof HTMLCanvasElement || i instanceof HTMLImageElement || i instanceof ImageBitmap || i instanceof OffscreenCanvas)) continue;
    const X0 = cx(kx + Math.min(b.min.x * sx, b.max.x * sx)), X1 = cx(kx + Math.max(b.min.x * sx, b.max.x * sx));
    x.save();
    if (k.platt) { x.translate(sx < 0 ? X1 : X0, cz(kz - b.max.y)); x.scale(sx < 0 ? -1 : 1, 1); x.drawImage(i, 0, 0, X1 - X0, cz(kz - b.min.y) - cz(kz - b.max.y)); }
    else { const Z0 = cz(kz + b.min.y), Z1 = cz(kz + b.max.y); x.translate(sx < 0 ? X1 : X0, Z1); x.scale(sx < 0 ? -1 : 1, -1); x.drawImage(tryck(i), 0, 0, X1 - X0, Z1 - Z0); }
    x.restore();
  }
  TRYCKT.needsUpdate = true;
}
const BAK2 = U.BAK.map(k => { const m = k.m.clone(); m.customDepthMaterial = k.m.customDepthMaterial; scen.add(m); return { ...k, m, flik: null }; });
function tryck(src, ut = duk(src.width, src.height)) {
  const x = ut.getContext('2d'); x.save(); x.clearRect(0, 0, ut.width, ut.height); x.translate(0, ut.height); x.scale(1, -1);
  x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#F4ECDD'; x.fillRect(0, 0, ut.width, ut.height);
  x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.72; x.drawImage(src, 0, 0); x.restore(); return ut;
}
const tryckt = k => { const b = k.m.children.find(c => c.isMesh); if (b) b.material = mat(tex(tryck(k.m.material.map.image)), { alphaTest: 0.5, alphaToCoverage: true, side: THREE.BackSide }); return k; };
const lagHojd = z => 0.01 + 0.0006 * k01((0.7 - z) / 1.4);
let F = { visad: 1, fas: null, tl: 0, u: 0, gammal: 0, ny: 1 };
const golv = z => SIDA + 0.0012 + 0.0006 * k01((0.7 - z) / 1.4);
function sta(k, x, y, z, e = 1, gl) {
  if (k.m.parent !== scen) scen.add(k.m);
  k.m.visible = true;
  if (k.platt) { k.m.position.set(x, y, z); k.m.rotation.x = -PI / 2; return; }
  let yy = y + (k.hog || 0.002) * (1 - k01(e * 4)); if (gl != null) yy = lerp(yy, Math.max(yy, gl), k01(1 - e));
  k.m.rotation.x = PI / 2 * (1 - e); k.m.position.set(x, yy, z);
  // kontaktskuggan krymper när kortet fälls i stället för att slockna på en bildruta: ett dussin kort i rad blinkade i varje sidvändning (Sanna 2026-12-15, "a bit flickery")
  if (k.flik) { const fs = k01((e - 0.35) / 0.55) * (1 - k01((k.luft || 0) / 0.03)); k.flik.visible = fs > 0.01; k.flik.scale.set(fs, fs, 1); k.flik.position.set(x + (k.fdx || 0), SIDA + 0.0009, z + (k.fdz || 0)); }
}
function kolH(x, s, u) { const K = kolumn(x, u), j = Math.max(0, Math.min(NS - 1e-6, s / (MD / NS))), a = Math.floor(j), f = j - a; return K[a].map((v, i) => lerp(v, K[a + 1][i], f)); }
const matt = k => { const g = k.m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox; return [(b.max.x - b.min.x) * Math.abs(k.m.scale.x || 1), k.h || (b.max.y - b.min.y)]; };
const LYFT = new Map(), FRI = new Map();
function uAv(x) { const V = RM.VANDT.vand; if (x <= 0) return 0; const l = k01(x / V), io = l < 0.5 ? 4 * l ** 3 : 1 - (-2 * l + 2) ** 3 / 2; return 0.5 * l + 0.5 * io; }
function tAv(u) { let x = 0; while (x < RM.VANDT.vand && uAv(x) < u) x += 0.005; return RM.VANDT.ner + x; }
function lyftT(k, x, z) {
  const key = k.m.uuid + x.toFixed(3) + z.toFixed(3); if (LYFT.has(key)) return LYFT.get(key);
  const xr = Math.min(MW / 2, x + matt(k)[0] / 2), s = Math.max(0, z - VAND_Z); let u = 0;
  while (u < 1 && kolH(xr, s, u)[0] < 0.004) u += 0.01;
  const tt = tAv(u); LYFT.set(key, tt); return tt;
}
function friT(k, x, z) {
  const key = k.m.uuid + x.toFixed(3) + z.toFixed(3); if (FRI.has(key)) return FRI.get(key);
  const [w, h] = matt(k), xs = [x - w / 2, x, x + w / 2].map(v => Math.max(-MW / 2, Math.min(MW / 2, v)));
  const iVagen = u => xs.some(xx => kolumn(xx, u).some(([y, zz]) => { const zl = VAND_Z + zz; return zl > z - 0.02 && zl < z + h + 0.02 && y < h + 0.03; }));
  let u = 1; while (u > 0 && !iVagen(u - 0.01)) u -= 0.01;
  const tt = tAv(u); FRI.set(key, tt); return tt;
}
function placera(k, sida, x = k.x, y = k.y, z = k.z, syns = true, e = 1) {
  if (!syns) return gom(k);
  if (F.fas && sida === F.gammal) {
    const tL = lyftT(k, x, z); if (F.tl < tL) return sta(k, x, y, z, e * (1 - mjuk((F.tl - tL + 0.3) / 0.3)), SIDA + lagHojd(z));
    gom(k); if (F.fas === 'vand') TRYCK.push([k, x, z]); return;
  }
  if (F.fas && sida === F.ny) {
    if (F.fas === 'ner') return gom(k);
    if (k.platt) return sta(k, x, y, z, e);
    const tF = friT(k, x, z); if (F.tl < tF) return gom(k);
    return sta(k, x, y, z, e * Math.max(0.12, reser((F.tl - tF) / 0.4)), golv(z));
  }
  if (F.fas) return gom(k);
  if (STANGER && e < 1 && y > SIDA + 0.02) y = lerp(y, SIDA + lagHojd(z), k01(1 - e));   // fix 8: högt satta kort fälls ner till sidan, inte i luften över pärmen (Sanna 9/12)
  return sida === F.visad ? sta(k, x, y, z, e) : gom(k);
}
let STANGER = false;

// ---- djurens riggar (075:s djurRigg): delarna i lagerordning på en duk, varje bildruta. Klipp: rektanglar i riggens px, unionen ritas ----
const RIGG = { katt: 'katt-fyra/katt', ku1: 'kattunge-fyra/kattunge', ku2: 'kattunge-gra-fyra/kattunge-gra', ku3: 'kattunge-svartvit-fyra/kattunge-svartvit',
  hund: 'hund-fyra/hund', hast: 'hast-fyra/hast', asna: 'asna-fyra/asna' };
const SVANS_NED = { ku1: 60, ku2: 60, ku3: 60 }, SVANS_SITT = 50, SVANS_GOM = -45;
// fix 13 (Sanna 9/12 1:12 "polish horse tail a bit"): hästens svans 45 px in mot kroppen (riggens px, riggen vänd åt vänster), så att
// taglet börjar vid länden. Förut stack den ljusa roten ut som en pinne med ett hack mot kroppens vita kant
const SVANS_IN = { hast: [-45, 8] };   // SVANS_GOM: fix 12, svansen upp bakom balen
// fix 12 (QA 9/12, "En brun, en grå och en svart"): den första kattungen var orange som katten. Här i 076 blir den brun: bara de orange
// pixlarna i riggens delar (HSV: ton 8–50°, mättnad över ca 0,35) får lägre ljus och mättnad; krämvitt, rosa och den vita kanten är orörda.
// Riggens filer i assets/rekvisita/kattunge-fyra/ ändras inte
function brun(im) {
  const c = duk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0);
  const D = q.getImageData(0, 0, c.width, c.height), p = D.data;
  for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue;
    const r = p[i], g = p[i + 1], b = p[i + 2], mx = Math.max(r, g, b), d = mx - Math.min(r, g, b); if (mx !== r || d < 12) continue;
    const sv = d / mx, h = 60 * (g - b) / d, k = k01((sv - 0.33) / 0.15) * k01((h - 8) / 6) * k01((50 - h) / 8); if (k <= 0) continue;
    const V = mx / 255 * 0.6, S = sv * 0.78, H = 24, f = x => { const kk = (x + H / 60) % 6; return V - V * S * Math.max(0, Math.min(kk, 4 - kk, 1)); };
    p[i] = lerp(r, 255 * f(5), k); p[i + 1] = lerp(g, 255 * f(3), k); p[i + 2] = lerp(b, 255 * f(1), k); }
  q.putImageData(D, 0, 0); return c;
}   // fix 9 (Sanna 9/12 1:09 "lower tails of kittens they sit too high on back"): px i riggen
async function djurRigg(n) {
  const h = DJUR[n], mapp = RQ + RIGG[n].split('/')[0] + '/', rig = await (await fetch(RQ + RIGG[n] + '-rigg.json')).json(), fil = d => mapp + (d === 'body' ? rig.kropp : rig.delar[d].fil);
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(fil(d))])));
  if (n === 'ku1') for (const d of rig.lager) IM[d] = brun(IM[d]);   // fix 12: brun i 076
  const c0 = duk(rig.storlek, rig.storlek), q0 = c0.getContext('2d'); for (const d of rig.lager) q0.drawImage(IM[d], 0, 0);
  // fix 16: katten sitter (2:30): plats för huvudet och örat ovanför när kroppen reser sig (077 fix 3, PT 110 → 240)
  const R = ruta(c0), PX = n === 'katt' ? 170 : 90, PT = n === 'katt' ? 240 : 110, C = duk(R.w + 2 * PX, R.h + PT), q = C.getContext('2d'), T = tex(C);
  const hc = h * C.height / R.h, k = forbered(U.kort(T, hc, 0, 0, { y: SIDA - 0.012 * h }));
  const fx = R.ox + R.w / 2, fy = R.oy + R.h, s = hc / C.height, ox = PX - R.ox, oy = PT - R.oy, P = rig.delar;
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga], HV = P.huvud.vridpunkt, MUN = rig.mun || [ogon[0][0] - 10, ogon[0][1] + 70, 30];
  const vrid = (p, g) => { q.translate(p[0], p[1]); q.rotate(g * GR); q.translate(-p[0], -p[1]); };
  function huvud(st) {
    q.save(); q.translate(0, st.ned); vrid(HV, st.hg);
    for (const d of rig.lager.filter(d => d.startsWith('ora'))) { q.save(); vrid(P[d].vridpunkt, st.oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [kx, ky, r] of rig.kinder || []) { const g = q.createRadialGradient(kx, ky, 0, kx, ky, r); g.addColorStop(0, rig.kind_farg + 'AA'); g.addColorStop(0.6, rig.kind_farg + '66'); g.addColorStop(1, rig.kind_farg + '00'); q.fillStyle = g; q.beginPath(); q.ellipse(kx, ky, r, r * 0.78, 0, 0, 7); q.fill(); }
    for (const [ex0, ey0, r] of ogon) { const ex = ex0 + (st.ox || 0) * r * 0.32 /* fix 12: blicken */, ey = ey0 + (st.oy || 0) * r * 0.28; q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(ex, ey, r, Math.max(1.5, r * 1.12 * st.bl), 0, 0, 7); q.fill();
      if (st.bl > 0.5) { q.fillStyle = 'rgba(255,255,255,0.85)'; q.beginPath(); q.arc(ex - r * 0.35, ey - r * 0.4, r * 0.32, 0, 7); q.fill(); } }
    if (rig.mun && st.tu > 0.01) {   // fix 7: öppen mun med tungan ute (hunden flämtar glatt, Sanna 9/12 "open mouth with tongue")
      const [mx, my, w0] = MUN, w = w0 * 1.15, o = 16 * st.tu * (1 + 0.15 * st.pant), tl = (26 + 7 * st.pant) * st.tu;
      q.fillStyle = '#5A2E14'; q.strokeStyle = '#5A2E14'; q.lineWidth = 5; q.lineJoin = 'round';
      q.beginPath(); q.moveTo(mx - w / 2, my); q.quadraticCurveTo(mx, my + o * 2.2, mx + w / 2, my); q.closePath(); q.fill(); q.stroke();
      q.fillStyle = '#F2788A'; q.strokeStyle = '#C24E62'; q.lineWidth = 3.5; q.beginPath(); q.ellipse(mx + 2, my + o * 0.8 + tl * 0.5, w * 0.27, tl * 0.62, 0, 0, 7); q.fill(); q.stroke();
      q.beginPath(); q.moveTo(mx + 2, my + o * 0.8 + tl * 0.1); q.lineTo(mx + 2, my + o * 0.8 + tl * 0.75); q.stroke(); }
    else if (rig.mun) { const [mx, my, w0] = MUN, o = st.mu * 26, le = 6 + st.gl * 10, w = w0 * (1 + 0.25 * st.mu);
      q.strokeStyle = q.fillStyle = '#5A2E14'; q.lineWidth = 5; q.lineCap = q.lineJoin = 'round'; q.beginPath();
      if (o > 1) { q.moveTo(mx - w / 2, my); q.quadraticCurveTo(mx, my + o * 1.6, mx + w / 2, my); q.closePath(); q.fill(); q.stroke(); }
      else { q.moveTo(mx - w / 2 * (1 + st.gl * 0.2), my - 3); q.quadraticCurveTo(mx, my + le, mx + w / 2 * (1 + st.gl * 0.2), my - 3); q.stroke(); } }
    q.restore();
  }
  let forra = '';
  function rita(st) {
    const nyckel = JSON.stringify(st); if (nyckel === forra) return; forra = nyckel;
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, C.width, C.height); q.setTransform(1, 0, 0, 1, ox, oy);
    q.save(); if (st.klipp) { q.beginPath(); for (const [a, b, c, d] of st.klipp) q.rect(a, b, c - a, d - b); q.clip(); }
    q.translate(fx, fy); q.rotate(st.luta * GR); q.scale(1 - st.sq * 0.6, 1 + st.sq + st.andas); q.translate(-fx, -fy);
    // fix 8: sitter (st.sitt 0–1): kroppen vrids upp kring baken och sänks, bakbenen viks in under kroppen, frambenen sträcks till
    // marken, huvudet hålls nästan rakt (riggen vänd åt vänster: framdelen till vänster)
    const si = st.sitt || 0, SP = [fx + 0.3 * R.w, fy - 0.12 * R.h], sittK = () => { if (si) { q.translate(0, 0.14 * R.h * si); vrid(SP, 32 * si); } };   // fix 10 (Sanna 9/12 4:15 "improve kitten sitting position"): baken ner på marken, bröstet högre
    let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { q.save(); sittK(); vrid(HV, -20 * si); huvud(st); q.restore(); klar = true; } continue; }
      q.save();
      if (d.startsWith('ben')) { const nr = +d.slice(4), par = (nr === 1 || nr === 4) ? 1 : 0, vx = P[d].vridpunkt[0];
        if (si && vx < fx) { q.translate(vx, fy); q.scale(1 - 0.12 * si, 1 + 0.3 * si); q.translate(-vx, -fy); q.translate(0.16 * R.w * si, 0); }   // fix 10: frambenen kortare och in under bröstet (kroppen reser sig bakåt)
        else if (si) { sittK(); q.translate(0.05 * R.w * si, -70 * si); }   // fix 10: bakbenen viks upp under baken, syns inte som en pinne
        q.translate(st.bx ? st.bx[par ? 0 : 1] : 0, -26 * (par ? st.ben[0] : st.ben[1])); }
      else if (d === 'svans') { sittK(); q.translate(SVANS_IN[n]?.[0] || 0, (SVANS_NED[n] || 0) * (1 - si) + (SVANS_IN[n]?.[1] || 0)); vrid(P[d].vridpunkt, st.svans - SVANS_SITT * si); }   // fix 11 (Sanna 9/12 4:33 "sitting cat tail is clipped"): sitter: svansen upp, inte ner under dukens kant   // fix 9: kattungarnas svans lägre på ryggen
      else sittK();
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    q.restore(); T.needsUpdate = true;
  }
  // världen ↔ riggens px, från kortets fot (x, fot) och hållet (flip 1 = vänster, som riggen; −1 = höger)
  const varld = ([px, py], x = k.m.position.x, fot = k.m.position.y, flip = Math.sign(k.m.scale.x || 1)) => v3(x + flip * (px - fx) * s, fot + (fy - py) * s, k.m.position.z + 0.012);
  const iRigg = ([X0, X1, Y0, Y1], x, fot, flip) => { const px = X => fx + (X - x) / (s * flip), py = Y => fy - (Y - fot) / s, a = px(X0), b = px(X1);
    return [Math.min(a, b), py(Y1), Math.max(a, b), py(Y0)]; };
  return { n, k, rita, varld, iRigg, s, MUN, HV, h, fx, hx: (HV[0] - fx) * s, mx: (MUN[0] - fx) * s, halv: R.w * s / 2 };
}

// ---- leoparden: v2-riggen med kläderna ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, TOPP = 104, G = L.figur(512, FOT, 1, $('figurer'));
G.querySelector('.mage').insertAdjacentHTML('afterend', '<g class="klader"><image href="/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png" width="1024" height="1024"/></g>');
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.335 }), { m: leo, BL, nick } = FIG;
leo.name = 'leoparden';   // namnet i render.mjs --kontroll

// ---- ljuset, skärpan, kritan ---- (ljuset, skärpan på figuren, kontaktskuggan, diset och molnskuggan: uppslag.js)
ljuset(scen, BONDGARD);
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- tiderna ----
const VT = RM.VANDT, V0 = v => RR[v].v0, IN = v => S(v) + V0(v) + RM.VANDL + 0.1;
const STALL_KLAR = S('06') + 0.5, KAST = RM.KAST, LAGG = RM.LAGG;
const L1 = LEO1, L2 = [-0.2, 0.18], L3 = [-0.12, 0.22], L4 = [0.5, 0.24], HO = [0.78, 0.04];   // leopardens platser (rader.mjs)
const ENTRE = RM.ENTRE, LAGP = HO, IN_X = RM.IN_X, P4 = RM.P4;

// ---- djuren: rörelser som vägar ----
// En instans per djur och uppslag (katten och kattungarna på 2 och 4, hunden på 3 och 4). vag: [start, slut, punkter [[x, lyft, z] …], typ]
// typ: 'ga' (benen), 'trav' (snabbare steg), 'hopp' (en båge), 'smyg' (glider, inga steg: kikar fram i ett hål). hall: [[t, flip]].
// klipp(t, x, z): världens rektanglar [x0, x1, y0, y1] där djuret syns (hålet och det som redan är ute), eller null.
const DJ = {}, INST = [];
async function inst(namn, n, upp, fran, o = {}) { const D = await djurRigg(n); const I = { namn, n, upp, D, vag: [], hall: [[-1, o.flip ?? 1]], fran, fas: o.fas ?? INST.length * 1.3, syns: o.syns || (() => true), klipp: o.klipp || (() => null), mod: o.mod || null }; D.k.m.name = namn; INST.push(I); DJ[namn] = I; return I; }
const vag = (I, a, b, pts, typ = 'ga') => I.vag.push([a, b, pts.map(p => p.length === 2 ? [p[0], 0, p[1]] : p), typ]);
const hall = (I, t, f) => I.hall.push([t, f]);
const flipVid = (I, t) => I.hall.filter(([a]) => a <= t).at(-1)[1];
function langs(pts) { const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2], pts[i][1] - pts[i - 1][1])); return d; }
function pa(pts, u) { const d = langs(pts), L0 = d.at(-1) * u; let i = 1; while (i < pts.length - 1 && d[i] < L0) i++;
  const w = d[i] === d[i - 1] ? 1 : (L0 - d[i - 1]) / (d[i] - d[i - 1]); return pts[i - 1].map((v, j) => lerp(v, pts[i][j], k01(w))); }
function lage_(I, t) {   // [x, lyft, z, gång 0–1 (u), steg, typ, i vägen]
  let cur = I.fran.length === 2 ? [I.fran[0], 0, I.fran[1]] : I.fran;
  for (const [a, b, pts, typ] of I.vag) {
    if (t < a) break;
    if (t <= b) { const u = (t - a) / (b - a), e = typ === 'hopp' ? mjuk(u) : 0.12 * u + 0.88 * mjuk(u), p = pa(pts, e), L0 = langs(pts).at(-1);
      // fix 14 (Sanna 10/12 4:35 "improve walking animation for animals overall"): steglängden följer djurets storlek (förut 0,06 för
      // alla: hästen och åsnan trippade med 5–7 steg/s); skutt: ett hopp per kroppslängd
      const kliv = Math.max(0.06, (typ === 'skutt' ? 1.6 : typ === 'trav' ? 1.3 : 1.0) * I.D.h);
      return { p, u, e, typ, steg: Math.max(2, 2 * Math.round(L0 / kliv)), langd: L0, a, b }; }
    cur = pts.at(-1);
  }
  return { p: cur, u: 0, typ: null };
}
const in2 = k => k01(k) ** 2, ut3 = k => 1 - (1 - k01(k)) ** 3;
const dampa = (t, f, d) => t < 0 ? 0 : Math.exp(-d * t) * Math.sin(2 * PI * f * t);
function glad(t, t0, hh) {   // litet glatt hopp vid t0: sats, luft, mjuk landning (075)
  const sats = Math.sin(PI * k01((t - t0) / 0.25)), luft = Math.sin(PI * k01((t - t0 - 0.25) / 0.5)), landa = dampa(t - t0 - 0.75, 2.2, 5);
  return { y: 0.12 * hh * luft, sq: -0.05 * sats - 0.06 * landa + 0.035 * luft, gl: bump(t0 + 0.3, t0 + 2.2, t, 0.3), luft };
}
// fix 12 (QA 9/12, "standing animals read as stiff"): svansen stod i en kommentar sedan fix 11, så att den blev NaN och ingen svans rörde
// sig (inte heller viftningarna). Nu: svansen ±9° lugnt, huvudet vrids och sänks lite, två öronryck i olika takt, vikten flyttas
function stall0(t, fas) { return { ben: [0, 0], ned: 1.5 * Math.sin(t * 0.45 + 2 * fas), hg: 3 * Math.sin(t * 0.9 + fas) + 2 * Math.sin(t * 0.37 + 3 * fas),
  oron: [3 * Math.sin(t * 1.7 + fas) + 11 * Math.sin(PI * k01(((t + 3 * fas) % 5.3) / 0.25)), -3 * Math.sin(t * 1.3 + fas) - 9 * Math.sin(PI * k01(((t + 3 * fas + 2.4) % 6.1) / 0.25))],
  svans: 9 * Math.sin(t * 1.6 + fas) + 4 * Math.sin(t * 3.7 + 2 * fas),
  bl: [0, 1.7].reduce((m, o) => Math.min(m, 1 - 0.9 * Math.sin(PI * k01(((t + fas + o) % 4.1) / 0.16))), 1), mu: 0, tu: 0, pant: 0, gl: 0, sq: 0, luta: 0.8 * Math.sin(t * 0.7 + fas), andas: 0.014 * Math.sin(t * 2 * PI / 2.8 + fas) }; }
function ga(st, u, steg = 4, trav = false) {   // 075 fix 7: benen i diagonala par, kroppen gungar, huvudet nickar med stegen
  const fas = PI * steg * u, fart = u > 0 && u < 1 ? Math.sin(PI * u) : 0, A = Math.max(0, Math.sin(fas)) ** 2, B = Math.max(0, -Math.sin(fas)) ** 2, sv = 13 * Math.cos(fas) * Math.min(1, 2.5 * fart);
  // fix 14 (Sanna 10/12 4:35): större kliv (benen svänger ±18 px, förut 13), öronen och svansen guppar med stegen, huvudet följer efter
  // kroppen (fasförskjutet), och kroppen sjunker lite när en fot sätts ner
  const sv2 = 18 * Math.cos(fas) * Math.min(1, 2.5 * fart);
  return { ...st, ben: [A, B], bx: [sv2, -sv2], luta: -2 * fart + 1.6 * Math.sin(2 * fas) * fart, hg: st.hg + (trav ? 5 : 3.5) * Math.sin(2 * fas + 0.9) * fart, ned: st.ned + 3 * Math.cos(2 * fas) * fart,
    svans: st.svans + 9 * fart * Math.sin(fas - 0.5), oron: st.oron.map((v, i) => v + 8 * fart * Math.sin(2 * fas - 0.8 + 0.6 * i)),
    sq: st.sq - 0.016 * Math.abs(Math.cos(fas)) * fart, gupp: (trav ? 9 : 6) * (A + B), andas: 0 };
}
const nicka = (st, t, t0) => { const nk = bump(t0 - 0.1, t0 + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk); };
const hoppa = (st, t, t0, h, o) => { const g = glad(t, t0, h); o.y += g.y; st.sq += g.sq; st.gl = Math.max(st.gl, g.gl); };

// munnen följer ljudets styrka (munljud.json) varje gång djurets ljud spelas, som 075 fix 6
const MUNL = await (await fetch(new URL('./munljud.json', import.meta.url))).json();
const MUNRE = { katt: /^mjau/, ku: /^(pip-mjau|kattunge-mjau)\//, hund: /^(vov|skall)/, hast: /^gnagg\//, asna: /^i-a(-en)?\// };
const MUNT = Object.fromEntries(Object.entries(MUNRE).map(([n, re]) => [n, RAD.flatMap(r => (r.ljud || []).filter(([f]) => re.test(f) && MUNL.env[f]).map(([f, o]) => [r.s + o, MUNL.env[f]]))]));
function munLjud(n, t) {
  let m = 0;
  for (const [a, e] of MUNT[n]) { const i = (t - a) * MUNL.hz; if (i < -1 || i > e.length) continue;
    const j = Math.floor(i), v = k => e[Math.max(0, Math.min(e.length - 1, k))] ?? 0; m = Math.max(m, (v(j - 1) + 2 * v(j) + v(j + 1)) / 4 * (i < 0 || i >= e.length ? 0.5 : 1)); }
  return m;
}

// ---- hålen i världen (y över sidan) ----
const LADFOT = U.LAD_2.m.position.y, KOJFOT = U.KOJA.m.position.y, STALLFOT = U.STALLOPPEN.m.position.y, STALLFOT1 = U.STALLOPPEN1.m.position.y;
const HAL_L = [LUCKHAL[0], LUCKHAL[1], LADFOT + LUCKHAL[2], LADFOT + LUCKHAL[3]], HAL_K = [KOJHAL[0], KOJHAL[1], KOJFOT + KOJHAL[2], KOJFOT + KOJHAL[3]];
const LYFT_L = LADFOT + LUCKHAL[2] - SIDA;   // kattluckans tröskel över marken
const Z_LAD = LAD2[1] + 0.008, Z_KOJ = KOJA3[1] + 0.006, Z_STALL = STALL4[1] + 0.02, Z_STALL1 = STALL1[1] + 0.02;
const BRED = 9;   // "allt" i en riktning
const VANSTER_OM = x => [-BRED, x, -BRED, BRED], HOGER_OM = x => [x, BRED, -BRED, BRED];
// stallets dörröppningar: det öppna dörrbladet (förkortat vid gångjärnet, som i storyboarden) täcker sin del av hålet
const DORRTID = { vo: [], vn: [], ho: [], hn: [], '1vo': [], '1vn': [], '1ho': [], '1hn': [] };   // [start, slut, från, till] öppning 0–1 ('1…' stallet på uppslag 1)
const dorr = (d, t) => DORRTID[d].reduce((o, [a, b, v0, v1]) => t < a ? o : t > b ? v1 : lerp(v0, v1, mjuk((t - a) / (b - a))), 0);
function stallHal(d, t, st = '') {   // d 'v' (gångjärn till vänster) eller 'h': [övre, nedre] öppningens synliga del; en stängd halvdörr ger ingen. st '1': uppslag 1
  const [x0, x1, y0, y1] = (st ? DORRHAL1 : DORRHAL)[d], R = [], FOT_ = st ? STALLFOT1 : STALLFOT;
  for (const [del, ya, yb] of [['o', DORRMITT, y1], ['n', y0, DORRMITT]]) { const o = dorr(st + d + del, t); if (o < 0.02) continue;
    const blad = (x1 - x0) * (1 - 0.75 * o); R.push(d === 'v' ? [x0 + blad, x1, FOT_ + ya, FOT_ + yb] : [x0, x1 - blad, FOT_ + ya, FOT_ + yb]); }
  return R;
}

// ---- djurens vägar per uppslag ----
const S12 = S('12'), S13 = S('13'), S14 = S('14'), S17 = S('17'), S22 = S('22'), S23 = S('23'), S24 = S('24');
const K23 = 0.3 + L_('27') + 0.6;   // rad 23: kastet börjar här (rader.mjs)
const LMID = (LUCKHAL[0] + LUCKHAL[1]) / 2, KMID = (KOJHAL[0] + KOJHAL[1]) / 2;
// uppslag 2: katten och kattungarna ut genom kattluckan. Inne i hålet: foten på tröskeln, huvudet i hålet
const KATTER2 = { katt: [0.55, 0.0], ku1: [0.805, 0.14],   // QA 26/12: jämna avstånd (förut 0,8 och 0,92, den grå stod över den brunas svans)
  // fix 12: 0,8 (förut 0,76), katten utanför närbilden på kattungarna
  ku2: [0.942, 0.2], ku3: [1.08, 0.12] };
const iLuckan = (I, t, x, z, ut0) => z > Z_LAD + 0.025 ? null : t < ut0 ? [HAL_L] : [HAL_L, VANSTER_OM(HAL_L[0])];
const KU = RM.KATTUT;   // fix 12: huvudet i luckan ca 1,1 s (mjau, blink, öronryck) innan hon kliver ut
{ const K = await inst('katt2', 'katt', 2, [LMID + 0.2, LYFT_L, Z_LAD], { syns: t => t > S12 + KU.kik[0], klipp: (t, x, z) => iLuckan(null, t, x, z, S12 + KU.ut[0]) });
  const x0 = LMID - K.D.hx;
  vag(K, S12 + KU.kik[0], S12 + KU.kik[1], [[x0 + 0.12, LYFT_L, Z_LAD], [x0, LYFT_L, Z_LAD]], 'smyg');
  vag(K, S12 + KU.ut[0], S12 + KU.ut[1], [[x0, LYFT_L, Z_LAD], [x0 - 0.06, LYFT_L * 0.6, Z_LAD + 0.08], [...KATTER2.katt.slice(0, 1), 0, KATTER2.katt[1]]], 'hopp');
}
const KU_UT = { ku1: [S13 + 1.15, S13 + 1.3, S13 + 1.85, [0.84, 0.0]], ku2: [S14 + 0.25, S14 + 0.4, S14 + 0.95, KATTER2.ku2], ku3: [S14 + 0.9, S14 + 1.55, S14 + 2.1, KATTER2.ku3] };   // fix 16 (QA 10/12): den tredje glider in i hålet när den andra hoppat ut (0,9), så att hålet aldrig står tomt och mörkt   // fix 12 (QA 9/12): den tredje kommer när den andra har landat (förut 0,95–1,55)
for (const [n, [p0, p1, p2, mal]] of Object.entries(KU_UT)) {
  const K = await inst(n + '_2', n, 2, [LMID + 0.15, LYFT_L, Z_LAD], { syns: t => t > p0, klipp: (t, x, z) => iLuckan(null, t, x, z, p1) }), x0 = LMID - K.D.hx;
  vag(K, p0, p1, [[x0 + 0.08, LYFT_L, Z_LAD], [x0, LYFT_L, Z_LAD]], 'smyg');
  vag(K, p1, p2, [[x0, LYFT_L, Z_LAD], [lerp(x0, mal[0], 0.5), LYFT_L + 0.03, lerp(Z_LAD, mal[1], 0.5)], [mal[0], 0, mal[1]]], 'hopp');
}
vag(DJ.ku1_2, S14, S14 + 0.55, [[0.84, 0.0], KATTER2.ku1]);
// fix 9 (Sanna 9/12 1:20): den svarta kattungen (ku3) smyger bakom de andra till höbalen och gömmer sig med svansspetsen utanför balens
// högra kant (ledtråden), sedan tittar den fram vid vänstra kanten. Vänd åt vänster hela tiden (riggens håll), ingen vändning
const BAL2 = U.UPP[2].find(k => k.h === 0.15), BALZ = BAL2.z - 0.04, BALW = matt(BAL2)[0];
const GOM_X = BAL2.x + BALW / 2 - DJ.ku3_2.D.halv - 0.01, TITT_X = BAL2.x - BALW / 2 - 0.07 + DJ.ku3_2.D.halv;
const S15c = S('15c'), S15e = S('15e'), S15d = S('15d'), GO = RM.GOMMA, TT = RM.TITTUT;
vag(DJ.ku3_2, S15c + GO.ga[0], S15c + GO.ga[1], [KATTER2.ku3, [KATTER2.ku3[0] - 0.08, BALZ + 0.02], [GOM_X, BALZ]], 'trav');
// fix 12 (QA 9/12, "hide-and-seek gives the wrong clue"): i rad 15e reser den sig bakom balen (LYFT_GOM) så att öronspetsarna syns över
// balen, och svansen står upp och viftar ovanför balens högra hörn (mot ladans röda vägg). På "Tittut!" skuttar den åt vänster bakom balen
// och hoppar fram framför balens vänstra hörn, aldrig genom balen
const LYFT_GOM = 0.065, UT_X = BAL2.x - BALW / 2 - DJ.ku3_2.D.halv - 0.02;
vag(DJ.ku3_2, S15e + 0.25, S15e + 0.85, [[GOM_X, 0, BALZ], [GOM_X, LYFT_GOM, BALZ]], 'smyg');
vag(DJ.ku3_2, S15d + TT.ut[0], S15d + TT.ut[1], [[GOM_X, LYFT_GOM, BALZ], [BAL2.x - BALW / 2 + 0.05, 0.01, BALZ], [UT_X, 0, BALZ]], 'trav');   // QA 26/12: ner på marken bakom balen (förut hängde den i luften bredvid)
vag(DJ.ku3_2, S15d + TT.ut[1], S15d + TT.ut[2], [[UT_X, 0, BALZ], [UT_X, 0.03, BAL2.z + 0.07], [BAL2.x - BALW / 2 + 0.05, 0, BAL2.z + 0.16]], 'hopp');   // fix 16 (QA 10/12 2:25): först fram förbi balens kant, sedan åt höger (förut rakt snett genom hörnet)   // fix 12: fram framför balens vänstra hörn, mitt i bild
// egna mjau: under rad 15a och tittut rör bara den kattunge som låter munnen ([start, ljud, kattunge])
const KUEGEN = [...RM.KUMJAU.map((o, i) => [S('15a') + o, ['kattunge-mjau/kattunge-mjau-3', 'kattunge-mjau/kattunge-mjau-4', 'kattunge-mjau/kattunge-mjau-6'][i], 'ku' + (i + 1)]),
  [S15d + TT.pip, 'pip-mjau/pip-mjau-1', 'ku3']];
function kuMun(n, t) {
  const e = KUEGEN.find(([a, f]) => t >= a - 0.05 && t <= a + MUNL.env[f].length / MUNL.hz + 0.05); if (!e) return munLjud('ku', t);
  if (e[2] !== n) return 0; const v = MUNL.env[e[1]], i = Math.round((t - e[0]) * MUNL.hz); return v[Math.max(0, Math.min(v.length - 1, i))] ?? 0;
}

// uppslag 3: hunden ur hundkojan, leken med pinnen, plasket i tråget
const KOJ = RM.KOJ;   // fix 7: två skall inne i kojan, huvudet tittar ut, skall, sedan ut (Sanna 9/12 "more anticipation and voff")
const H3 = await inst('hund3', 'hund', 3, [KMID + 0.2, 0, Z_KOJ], { syns: t => t > S17 + KOJ.kik[0],
  klipp: (t, x, z) => z > Z_KOJ + 0.04 ? null : t < S17 + KOJ.ut[0] ? [HAL_K] : [HAL_K, VANSTER_OM(HAL_K[0])] });
const HX = H3.D.hx, HMX = H3.D.mx;   // huvudets och munnens förskjutning (vänster, negativa)
const FOTTER3 = [L3[0] + 0.22, L3[1] + 0.06];   // fix 11: 0,22 (förut 0,16), hundens huvud bredvid leoparden, inte över hennes ben
// fix 8: längre ut (förut 0,1), hunden lägger pinnen utan att stå i leoparden   // där pinnen läggs vid leopardens fötter
const HEM3 = [FOTTER3[0] - HMX, FOTTER3[1] + 0.01];   // hunden med munnen vid fötterna (vänd åt vänster)
vag(H3, S17 + KOJ.kik[0], S17 + KOJ.kik[1], [[KMID - HX + 0.1, 0, Z_KOJ], [KMID - HX, 0, Z_KOJ]], 'smyg');
vag(H3, S17 + KOJ.ut[0], S17 + KOJ.ut[1], [[KMID - HX, 0, Z_KOJ], [KMID - HX - 0.05, 0, Z_KOJ + 0.12], [0.6, 0.1]]);   // fix 11: bredvid skålen, inte med nosen i den
vag(H3, S('18a'), S('18a') + 0.5, [[0.6, 0.1], [0.3, 0.12]]);
const H18 = [0.16, 0.27];   // fix 11: framför leopardens svans (förut [0,14, 0,16], bakom den)
vag(H3, S('18') + 0.1, S('18') + 0.7, [[0.3, 0.12], H18]);
// kasten: P1, P2 där pinnen landar (rad 22, 23), P3 i tråget (rad 24). Hunden vänd åt höger när den springer efter (klipp till 'kast'),
// tar pinnen, klipp till närbilden ('hund'), och travar tillbaka vänd åt vänster
// fix 7: tredje kastet landar i dammen; hunden står vid dammens högra strand, vänd åt vänster, med munnen över vattnet
// fix 12 (QA 9/12, "the pond gag is nearly invisible"): pinnen landar inne i dammen (förut på den högra stranden), hunden står på strandkanten
// framför dammen, till vänster om korgen i leopardens tass, så att korgen aldrig skymmer den
const P1 = [0.48, 0, 0.13], P2 = [0.5, 0, 0.26], P3 = [DAMM.x + DAMM.a - 0.18, 0.004, DAMM.z + 0.06];   // fix 12 (QA 9/12): P2 längre in, inte framför kojans öppning; P3 0,08 åt vänster, så att hunden vid stranden går fri från korgen
const KASTEN = [[S22, P1], [S23 + K23, P2], [S24, P3]];
for (const [i, [a, P]] of KASTEN.entries()) {
  if (i === 2) break;
  const start = i ? HEM3 : H18, hamta = [P[0] + HMX, P[2] + 0.02];   // vänd åt höger: munnen till höger om mitten (−HMX)
  hall(H3, a, -1);
  vag(H3, a + KAST.spring, a + KAST.tar - 0.1, [start, hamta], 'trav');
  hall(H3, a + KAST.tar + 0.1, 1);   // klippet till närbilden
  vag(H3, a + KAST.tillbaka[0], a + KAST.tillbaka[1], [hamta, HEM3], 'trav');
}
const TRAGPLATS = [P3[0] - HMX + 0.05, DAMM.z + 0.13];   // fix 12: på strandkanten framför dammen, munnen vid pinnens högra ände
const PL = RM.PLASKT, PLASK_T = S24 + PL.T.land, DOPP = S24 + PL.T.dopp, SKAK = S24 + PL.T.skak, BLOT = S24 + PL.T.blot;
// fix 8: en båge framför leopardens fötter till dammen, aldrig bakom henne (Sanna 9/12, 2:12); fix 12: vänster om korgen innan den går bakåt mot vattnet
vag(H3, S24 + 1.4, S24 + 2.9, [HEM3, [0.02, 0.32], [-0.3, 0.33], [-0.47, 0.22], TRAGPLATS], 'trav');
// v3: vänd åt höger (klippet till vändningens vy), lägger pinnen vid leopardens fötter, och går ut till höger med henne
const SV3 = S('v3'), FOTTER3B = [L3[0] - 0.17, L3[1] + 0.06], VID3 = [FOTTER3B[0] + HMX, FOTTER3B[1] + 0.01];
hall(H3, SV3, -1);
vag(H3, SV3 + 0.2, SV3 + 0.9, [TRAGPLATS, VID3]);
vag(H3, SV3 + 1.7, SV3 + V0('v3') - 0.05, [VID3, [VID3[0] + 0.05, 0.14], [2.2, 0.14]], 'trav');   // fix 12 (QA 9/12, överlapp): efter henne, vänster om henne hela vägen (förut samtidigt, bakom henne)

// uppslag 4 (fix 8, Sanna 9/12 "avoid overlap", "feed horse earlier", "lots of overlap on running around"): var och en har sin plats
// (rader.mjs P4) och vägarna korsar inte varandra. Hunden går in efter leoparden och stannar längst till vänster; hästen går ut ur
// vänstra dörren direkt till korgen och äter (rad 28m), sedan bakom leoparden till sin plats framför höstacken; hunden hjälper åsnan ut
// (rad 31) från vänster om dörren, åsnan kliver ut till höger om den och går till korgen och äter (rad 31m); hunden går till mitten.
// Hästen springer ensam ut över sidans högra kant och tillbaka (rad 33). Alla vänd åt höger (flip −1) utom hästen efter springet
const S26 = S('26'), S28 = S('28'), S29 = S('29'), S30 = S('30'), S31 = S('31'), S33 = S('33'), S34 = S('34'), S28m = S('28m'), S31m = S('31m');
const HU = RM.HASTUT, AK = RM.ASNAKIK, HJ = RM.HJALP, SP = RM.SPRING, MA = RM.MATA;
const K28 = RM.KIK28;   // fix 12: huvudet i övre dörren ca 1,3 s (gnägg, blink, öronryck) innan nedre dörren öppnas
DORRTID['1vo'].push([S28 + 0.1, S28 + 0.4, 0, 1]); DORRTID['1vn'].push([S28 + K28.nedre, S28 + K28.nedre + 0.3, 0, 1]);   // fix 9: hästens dörr i stallet på uppslag 1
// fix 7: dörren vickar (någon är där bakom), "Vem är det?", paus, sedan öppnas den på glänt
DORRTID.ho.push([S29 + AK.vick, S29 + AK.vick + 0.12, 0, 0.08], [S29 + AK.vick + 0.12, S29 + AK.vick + 0.3, 0.08, 0], [S29 + AK.vick + 0.45, S29 + AK.vick + 0.55, 0, 0.05], [S29 + AK.vick + 0.55, S29 + AK.vick + 0.7, 0.05, 0], [S29 + AK.oppna, S29 + AK.oppna + 0.3, 0, 0.6], [S30 + 0.9, S30 + 1.3, 0.6, 0.35], [S31 + HJ.oppna[0], S31 + HJ.oppna[1], 0.35, 1]); DORRTID.hn.push([S31 + HJ.oppna[0], S31 + HJ.oppna[1], 0, 1]);
// fix 12 (QA 9/12, "the three listening blocks are stills"): dörren skakar till på varje ljud i "Hör du?" (rad 08h hästens övre dörr,
// rad 26 åsnans övre dörr; kattluckan i VICK)
const skaka = (d, t0) => DORRTID[d].push([t0, t0 + 0.07, 0, 0.12], [t0 + 0.07, t0 + 0.2, 0.12, 0], [t0 + 0.24, t0 + 0.3, 0, 0.07], [t0 + 0.3, t0 + 0.42, 0.07, 0]);
for (const [, o] of RR['08h'].ljud) skaka('1vo', S('08h') + o + 0.05);
for (const [, o] of RR['26'].ljud) skaka('ho', S('26') + o + 0.05);
for (const k of Object.keys(DORRTID)) DORRTID[k].sort((a, b) => a[0] - b[0]);
const H4_0 = [IN_X, P4.H0[1]], H4IN = IN('v3') + 1.0;   // hunden en bit efter leoparden
const H4 = await inst('hund4', 'hund', 4, H4_0, { flip: -1 });
vag(H4, H4IN, H4IN + RM.gangTid(H4_0, P4.H0), [H4_0, P4.H0]);
// fix 14 (Sanna 10/12 4:10 "improve dog walking animation, have dog jump or run in from the left"): förut gick hunden åt vänster vänd åt
// höger (baklänges). I klippet till rad 31 står den utanför bilden till vänster och skuttar in åt höger till platsen vänster om dörren
const H4_V = [P4.HD[0] - 0.55, P4.HD[1] + 0.04];
vag(H4, S31 - 0.03, S31 - 0.02, [P4.H0, H4_V], 'smyg');
vag(H4, S31 + HJ.ga[0], S31 + HJ.ga[1], [H4_V, P4.HD], 'skutt');   // till vänster om åsnans dörr
vag(H4, S31m + MA.asna.hund[0], S31m + MA.asna.hund[1], [P4.HD, P4.HM]);   // till mitten när åsnan gått till korgen
const HV_ = DORRHAL.v, HH_ = DORRHAL.h, MOROTX = L4[0] - 0.2;   // morotens spets i världen (x), vänster om leoparden
const ATA = I => [MOROTX + I.D.mx, L4[1] - 0.05];   // vänd åt höger: munnen vid moroten (x − mx)
// fix 9 (Sanna 9/12 0:31): hästen bor i stallet som kritan ritade (uppslag 1), går ut till korgen och äter, och står kvar där
const HV1 = DORRHAL1.v, ATA1 = I => [LEO1[0] - 0.2 + I.D.mx, LEO1[1] - 0.05];
const HAST = await inst('hast', 'hast', 1, [HV1[1] - 0.2, 0, Z_STALL1], { flip: -1, syns: t => t > S28 + 0.25,
  klipp: (t, x, z) => z > Z_STALL1 + 0.03 ? null : t < S28 + HU[0] ? stallHal('v', t, '1') : [...stallHal('v', t, '1'), HOGER_OM(HV1[1])] });
const HASTFRAM = 0.105;   // fix 22: stannar så långt från platsen där den äter (förut 0,07), så att mulen når moroten när den sträcker fram den
const HAST_IN = HV1[1] - 0.06 + HAST.D.hx, HAST_LANGS = Math.max(HAST_IN, HV1[0] + 0.25 * (HV1[1] - HV1[0]) + HAST.D.halv + 0.015), HAST_ATA = [Math.max(HAST_LANGS, ATA1(HAST)[0] - HASTFRAM), ATA1(HAST)[1]];   // fix 11: HAST_LANGS: bakdelen i dörrhålet, till höger om det öppna dörrbladet   // fix 11: 0,07 längre bort, kliver fram till moroten (djurNu)   // vänd åt höger: huvudet (−hx) strax innanför dörrens högra kant
vag(HAST, S28 + K28.in[0], S28 + K28.in[1], [[HAST_IN - 0.1, 0, Z_STALL1], [HAST_IN, 0, Z_STALL1]], 'smyg');
vag(HAST, S28 + HU[0], S28 + RM.HASTLANGS, [[HAST_IN, 0, Z_STALL1], [HAST_LANGS, 0, Z_STALL1]]);   // fix 11: ut åt höger längs väggen (bara det som är ute syns)
vag(HAST, S28 + RM.HASTLANGS + 0.05, S28 + HU[1], [[HAST_LANGS, 0, Z_STALL1], HAST_ATA]);   // sedan fram till korgen, när ingenting av den är kvar bakom väggen
// uppslag 4: hästen travar in från höger till sin plats framför höstacken (rad 33), vänd åt vänster som riggen
const HAST4 = await inst('hast4', 'hast', 4, [1.75, 0, P4.H_VILA[1]], { flip: 1 });
vag(HAST4, S33 + RM.ANKOMST.in[0], S33 + RM.ANKOMST.in[1], [[1.75, P4.H_VILA[1]], P4.H_VILA], 'trav');
const HMITT = (HH_[0] + HH_[1]) / 2;
const ASNA = await inst('asna', 'asna', 4, [HMITT + 0.0, 0, Z_STALL], { flip: -1, syns: t => t > S29 + AK.oppna + 0.05,
  klipp: (t, x, z) => z > Z_STALL + 0.03 ? null : t < S31 + HJ.oppna[1] ? stallHal('h', t) : [...stallHal('h', t), HOGER_OM(HH_[1])] });
const ASNA_IN = HMITT - 0.01 + ASNA.D.hx, ASNA_ATA = ATA(ASNA);
// fix 11: lyft 0,06 i dörren så att ögonen och mulen syns över nedre halvdörren (hon är klippt i hålet); backar in och sjunker så att bara öronen syns
ASNA.fran = [ASNA_IN - 0.04, 0.06, Z_STALL];
vag(ASNA, S29 + AK.oppna + 0.05, S29 + AK.oppna + 0.6, [[ASNA_IN - 0.04, 0.06, Z_STALL], [ASNA_IN, 0.06, Z_STALL]], 'smyg');
vag(ASNA, S30 + 0.9, S30 + 1.5, [[ASNA_IN, 0.06, Z_STALL], [ASNA_IN - 0.06, 0, Z_STALL]], 'smyg');   // backar in
vag(ASNA, S31 + HJ.ut[0], S31 + HJ.ut[1], [[ASNA_IN - 0.06, 0, Z_STALL], [ASNA_IN + 0.04, 0, Z_STALL + 0.14], P4.A_UT]);   // ut, till höger om hunden
vag(ASNA, S31m + MA.asna.ga[0], S31m + MA.asna.ga[1], [P4.A_UT, ASNA_ATA]);   // till korgen
const HOSTACK = U.UPP[4].find(k => k.h === 0.42);
// katterna: lugnt in från vänster, en i taget (rader.mjs KATT_IN); den orange kattungen sätter sig när den är framme (Sanna 9/12 "can one kitty sit down?")
const KATTER4 = { katt: [-1.02, 0.28], ku1: [-0.78, 0.36], ku2: [-0.6, 0.3], ku3: [-0.42, 0.38] };   // fix 8: glesare, ingen står i någon annan
for (const [i, [n, p]] of Object.entries(KATTER4).entries()) {
  const I = await inst(n + '_4', n, 4, [-1.6, p[1]], { flip: -1 }), [a, b] = RM.KATT_IN[i];   // fix 11: samma start, ingen går om någon (rader.mjs KATT_IN)
  vag(I, S34 + a, S34 + b, [[-1.6, p[1]], p]);
}
const SITT = S34 + RM.KATT_IN[1][1] + 0.3;
// fix 11 (Sanna 9/12 2:18 "maybe one cat in sitting position and mama cat breathing, walking a bit"): medan den svarta gömmer sig
// sitter den orange kattungen, katten andas tydligt och går några lugna steg framåt (åt vänster, sitt håll)
const SITT2 = [S15c + 0.6, S15d + TT.reak - 0.6];   // fix 12: reser sig före tittut-skuttet
vag(DJ.katt2, S15c + 1.2, S15c + 3.0, [KATTER2.katt, [KATTER2.katt[0] - 0.03, KATTER2.katt[1] + 0.03]]);   // fix 12: 0,03 (förut 0,09), utanför bilden på balen

// ---- fix 12 (QA 9/12, "they look at the camera"): vart djuret tittar (världens x), eller null = barnet (kameran) ----
// Standard: leoparden när hon är på samma uppslag. Kritan när den ritar pinnen, åsnan när den kommer ut, kattungen som mjauar
function titta(I, t) {
  const r = rad(t), id = r.id, nm = I.namn;
  if (/^(39b|35|38|39|40|41|42|43|44)$/.test(id)) return null;
  if (nm === 'hund3' && t > S('19') + 0.3 && t < S('20') + 1.4) return PINNRIT[0];
  if (nm === 'hund4' && t > S31 + HJ.ut[0] - 0.4 && t < S31m + 1) return lage_(ASNA, t).p[0];
  if (nm === 'asna' && t > S31 + HJ.vov[0] - 0.2 && t < S31 + HJ.ut[0]) return lage_(H4, t).p[0];
  if (I.upp === 2 && id === '15a') { const j = RM.KUMJAU.findLastIndex(o => t >= S('15a') + o - 0.1); if (j >= 0 && nm !== `ku${j + 1}_2`) return lage_(DJ[`ku${j + 1}_2`], t).p[0]; }
  if (nm === 'katt2' && t > S13 && t < S13 + 1.9) return LMID;
  if (nm === 'katt2' && ['14', '14b', '15a', '15b'].includes(id)) return lage_(DJ.ku2_2, t).p[0];
  const lx = lvag(t)[0]; return r.st.upp === I.upp && Math.abs(lx) < 1.5 && t > S('07') ? lx : null;
}
// ---- djurens ställning vid t: rörelserna utöver vägen (ljud, hopp, nickar, leken) ----
const MATN = [['hast', S28m, MA.hast], ['asna', S31m, MA.asna]];
// fix 8: djuret sänker huvudet så att munnen hamnar där leopardens tass når (SIDA + 0,2), [andel, px]
const NEDPX = {}, sankMat = (nm, t) => { const M = MATN.find(([n]) => n === nm); if (!M) return null; const [, R0, m] = M;
  const u = bump(R0 + m.fram - 0.6, R0 + m.bett[2] + 0.35, t, 0.4); if (u <= 0) return null;
  const D = (nm === 'hast' ? HAST : ASNA).D; NEDPX[nm] ??= Math.max(0, (D.varld([D.MUN[0], D.MUN[1]], 0, D.k.y, 1).y - (SIDA + 0.165)) / D.s);
  return [u, NEDPX[nm]]; };   // fix 8: hästen äter på rad 28m, åsnan på 31m
// fix 22 (Sanna 12/12 0:59 "maybe horse sniff first"): hästen håller mulen en bit från moroten, sträcker fram den tills den rör spetsen,
// nosar tre gånger och kliver sedan fram till första tuggan. nar: andel nosning, x: fram från platsen, ned: mulen ner mot spetsen och upp: tassen upp mot mulen (världen; sänks huvudet mer syns halsens topp bakom pannluggen),
// p: nospuffarna, kliv: ett litet steg med benen
const nosa = t => { const [a, b] = MA.hast.nos.map(v => S28m + v), b0 = S28m + MA.hast.bett[0], nar = bump(a - 0.3, b + 0.2, t, 0.25),
  fram = mjuk((t - b) / (b0 - b)) * (1 - mjuk((t - S28m - MA.hast.bett[2] - 0.1) / 0.5)), p = nar * (0.5 - 0.5 * Math.cos((t - a) / (b - a) * 3 * 2 * PI));
  return { nar, p, x: lerp(0.022 * nar, HASTFRAM, fram) + 0.005 * p, ned: 0.004 * nar * (1 - fram), upp: 0.018 * nar * (1 - fram), kliv: Math.sin(PI * k01((t - b) / (b0 - b))) }; };
const HOPP = RM.HOPP.map(o => S('39b') + o), HOPPN = RM.RAKNA_ORDNING;   // fix 7: ett hopp per tal; fix 11: från vänster till höger
function djurNu(I, t) {
  const D = I.D, h = D.h, n = I.n, ku = n.startsWith('ku'), l = lage_(I, t);
  let st = stall0(t, I.fas), [x, y, z] = l.p; const o = { y: 0 };
  if (l.typ && l.typ !== 'smyg' && l.u > 0 && l.u < 1) {
    if (l.typ === 'hopp') { const b = Math.sin(PI * l.e); o.y += 0.03 * b; st.sq += 0.05 * b - 0.06 * bump(l.a, l.a + 0.15, t, 0.06); st.luta += (ku ? -14 : -6) * b; }
    else if (l.typ === 'skutt') {   // fix 14 (Sanna 10/12 4:10 "have dog jump or run in"): glada skutt, ett per kliv: upp med nosen, landar mjukt
      const fas = PI * l.steg * l.e, fart = Math.sin(PI * l.u) ** 0.3, luft = Math.abs(Math.sin(fas)), land = (1 - luft) ** 6;
      st = ga(st, l.e, l.steg, true); st.ben = [0.55 * luft, 0.55 * luft]; st.bx = [14 * Math.cos(fas), -14 * Math.cos(fas)];
      o.y += 0.22 * h * luft * fart; st.luta += -7 * Math.cos(fas) * fart; st.sq += (0.04 * luft - 0.07 * land) * fart;
      st.oron = st.oron.map((v, i) => v - 18 * Math.cos(fas + 0.4 * i) * fart); st.gl = Math.max(st.gl, 0.8); }
    else { st = ga(st, l.e, l.steg, l.typ === 'trav'); o.y += st.gupp * D.s; }
  }
  // ansats: hukar lite innan den går ut eller hoppar (075 7/12)
  for (const [a, , , typ] of I.vag) { const an = bump(a - 0.35, a + 0.05, t, 0.12) * (typ === 'smyg' ? 0 : 1); st.sq -= 0.05 * an; st.hg -= 4 * an; }
  st.mu = Math.max(st.mu, ku ? kuMun(n, t) : munLjud(n, t));
  const nm = I.namn;
  // uppslag 2
  if (nm === 'katt2') { st.bl = Math.min(st.bl, 1 - 0.9 * bump(S12 + KU.ut[1] + 0.1, S12 + KU.ut[1] + 0.3, t, 0.06)); nicka(st, t, S12 + KU.ut[1] + 0.3);
    st.bl = Math.min(st.bl, 1 - 0.95 * bump(S12 + KU.blink, S12 + KU.blink + 0.18, t, 0.06)); st.oron[0] += 24 * Math.sin(PI * k01((t - S12 - KU.ora) / 0.3));   // fix 12: blink och öronryck i luckan
    st.hg += 8 * bump(S13 + 0.1, S13 + 1.6, t, 0.3);   // tittar på luckan när det piper bakom den
    nicka(st, t, M('14b', '16') + 0.4); }
  if (nm.endsWith('_2') && ku) { const i = +n[2] - 1, tt = S14 + RM.R14 + RM.TRE[i]; hoppa(st, t, tt - 0.2, h, o); }
  if (nm === 'katt2' || nm.endsWith('_2') && ku) nicka(st, t, S('v2') + 0.4 + 0.1 * (+n[2] || 0));   // fix 11: svarar när leoparden vinkar hej då
  if (nm === 'ku1_2' || nm === 'ku2_2') hoppa(st, t, S15d + TT.reak - 0.15 + 0.25 * (+n[2] - 1), h, o);   // fix 12: syskonen skuttar på tittut
  if (nm === 'katt2') nicka(st, t, S15d + TT.reak);
  if (nm.endsWith('_2') && ku) { const i = +n[2] - 1; nicka(st, t, S('15a') + RM.KUMJAU[i] + 0.1); hoppa(st, t, S('15b') + 0.3 + RM.FARG[i] - 0.15, h, o); }   // fix 9: mjau och färgen
  if (nm === 'ku3_2') { const k = bump(S15e + 0.4, S15d + TT.ut[1], t, 0.4);   // fix 12: svansen upp och viftar lugnt, öronen rör sig (ledtråden)
    st.svans += k * (SVANS_GOM + 24 * Math.sin((t - S15e) * 2 * PI * 1.3)); st.oron[0] += 9 * k * Math.sin((t - S15e) * 2 * PI * 0.9); st.oron[1] -= 9 * k * Math.sin((t - S15e) * 2 * PI * 0.7 + 1);
    hoppa(st, t, S15d + TT.malin + 0.1, h, o); st.gl = Math.max(st.gl, bump(S15d + TT.ut[1], slut('15d'), t, 0.3)); }
  // uppslag 3: hunden
  if (nm === 'hund3') {
    hoppa(st, t, S17 + KOJ.ut[1] + 0.1, h, o); st.svans += 14 * bump(S17 + KOJ.ut[1], slut('18') + 2, t, 0.4) * Math.sin(t * 2 * PI * 3);
    st.hg += 5 * bump(S17 + KOJ.kik[1], S17 + KOJ.ut[0], t, 0.15) * Math.sin((t - S17) * 2 * PI * 1.2);   // tittar sig omkring i öppningen
    // fix 7 (Sanna 9/12 "add animation of dog sniff ground and open mouth with tongue"): rad 20 nosar i gräset, sedan flämtar med tungan ute
    const S20 = S('20'), sn = bump(S20 + 0.2, S20 + 1.9, t, 0.25); st.ned += 30 * sn + 4 * sn * Math.sin((t - S20) * 2 * PI * 5); st.hg += 7 * sn; x -= 0.015 * sn;
    const tu = bump(S20 + 2.1, S('22') + KAST.spring - 0.15, t, 0.25); st.tu = tu; st.pant = Math.sin((t - S20) * 2 * PI * 3.2); st.bl = tu > 0.5 ? Math.min(st.bl, 0.75) : st.bl;
    hoppa(st, t, S('18a') + 0.3 + L_('21') + 0.3, h, o);
    // fix 12 (QA 9/12): hunden följer kritan när den ritar pinnen: huvudet på sned, öronen upp, viftar, glad när pinnen fylls i
    { const S19 = S('19'), kr = bump(S19 + 0.4, S('20') + 0.6, t, 0.3); st.hg += kr * (6 + 7 * Math.sin((t - S19) * 2 * PI * 0.55));
      st.oron = st.oron.map(v => v - 14 * kr); st.svans += 12 * kr * Math.sin(t * 2 * PI * 2.6); st.gl = Math.max(st.gl, bump(S('20') - 0.1, S('20') + 1.0, t, 0.25)); }
    st.hg += 9 * bump(S('18') + 0.7, S('18') + 1.3, t, 0.2) * Math.sin((t - S('18')) * 2 * PI * 1.4);   // tittar sig omkring
    x += 0.02 * bump(S('18') + 0.6, S('18') + 0.85, t, 0.1) - 0.055 * bump(S('18') + 0.85, S('18') + 1.25, t, 0.12);   // fix 11: drar sig bakåt (ansats), puttar leoparden med nosen
    for (const [i, [a]] of KASTEN.entries()) { if (i === 2) break;   // tar pinnen: huvudet ner
      const ner = bump(a + KAST.tar - 0.25, a + KAST.tar + 0.4, t, 0.18); st.ned += 70 * ner; st.hg += 8 * ner;   // QA 26/12: nere över klippet, lyfter pinnen efter det
      const ge = bump(PLOCK[i] + 0.1, PLOCK[i] + 1.0, t, 0.25); st.hg -= 8 * ge; st.ned -= 10 * ge;   // räcker upp pinnen till tassen
      st.svans += 12 * bump(a + KAST.kast, a + KAST.tillbaka[1] + 0.3, t, 0.3) * Math.sin(t * 2 * PI * 3); }
    hoppa(st, t, S23 + 0.3 + L_('27') + 0.05, h, o);
    // plasket: stannar och tittar (stilla), doppar nosen bakom trågets kant, upp med pinnen, skakar sig
    const dopp = bump(DOPP, DOPP + 0.75, t, 0.25); st.ned += 120 * dopp; st.hg += 12 * dopp;   // QA 26/12: nosen ända ner till vattnet (förut 46)
    { const lagg = bump(SV3 + 0.9, SV3 + 1.6, t, 0.25); st.ned += 90 * lagg; st.hg += 8 * lagg; }   // lägger ner pinnen
    const sk = bump(SKAK, SKAK + 0.7, t, 0.1); st.luta += 9 * sk * Math.sin((t - SKAK) * 2 * PI * 4.5); st.sq += 0.04 * sk * Math.sin((t - SKAK) * 2 * PI * 9); st.bl = Math.min(st.bl, 1 - 0.9 * sk);
    st.svans += 10 * bump(SKAK + 0.7, SKAK + 2.5, t, 0.3) * Math.sin(t * 2 * PI * 3);
    // fix 16 (QA 10/12 3:27–3:32 "dog frozen by the pond"): viftar vidare, tittar sig omkring och flämtar tills de går till stallet
    { const ef = bump(SKAK + 2.3, S('v3') + 1.0, t, 0.4); st.svans += 9 * ef * Math.sin(t * 2 * PI * 2.4); st.hg += ef * (5 * Math.sin((t - SKAK) * 2 * PI * 0.35) + 3 * Math.sin((t - SKAK) * 2 * PI * 0.9));
      st.oron = st.oron.map((v, i) => v + 8 * ef * Math.sin((t - SKAK) * 2 * PI * (0.6 + 0.25 * i))); st.tu = Math.max(st.tu || 0, 0.7 * bump(SKAK + 3.0, SKAK + 5.5, t, 0.3)); st.pant = Math.sin((t - SKAK) * 2 * PI * 3.2); }
  }
  // uppslag 4
  if (nm === 'hund4') { for (const v of HJ.vov) hoppa(st, t, S31 + v - 0.15, h, o); st.svans += 14 * bump(S31 + HJ.ga[1], S31 + HJ.ia + 1, t, 0.3) * Math.sin(t * 2 * PI * 3.2);
    st.svans += 14 * bump(S('41'), slut('41'), t, 0.3) * Math.sin(t * 2 * PI * 3); hoppa(st, t, S('41') + 0.3 + L_('80') - 0.1, h, o); }
  if (nm === 'hast') { nicka(st, t, S28 + HU[1] + 0.05);
    st.bl = Math.min(st.bl, 1 - 0.95 * bump(S28 + K28.blink, S28 + K28.blink + 0.18, t, 0.06)); st.oron[0] += 24 * Math.sin(PI * k01((t - S28 - K28.ora) / 0.3)); }   // fix 12: blink och öronryck i dörren
  if (nm === 'hast') { const g0 = S('28s') + RM.GN28.gnagg, up = bump(g0 - 0.25, g0 + 1.7, t, 0.3); st.hg -= 9 * up; st.ned -= 6 * up; nicka(st, t, S('28s') + RM.GN28.svar + 0.2); }   // fix 10: lyfter huvudet och gnäggar
  if (nm === 'hast4') { nicka(st, t, S33 + RM.ANKOMST.in[1] + 0.1); nicka(st, t, S('40') + 0.3 + 0.9); }
  if (nm === 'asna') { const sk = bump(S30 + 0.2, S30 + 0.9, t, 0.12); st.hg += 10 * sk * Math.sin((t - S30) * 2 * PI * 2.6); st.bl = Math.min(st.bl, 1 - 0.6 * sk);
    st.hg -= 6 * bump(S30 + 0.9, S31 + HJ.oron, t, 0.3); st.hg += 5 * bump(S31 + HJ.oron, S31 + HJ.oron + 0.7, t, 0.2);   // surt ner, öronen upp när hunden skäller
    nicka(st, t, S31 + HJ.ia - 0.2); nicka(st, t, S('40') + 0.3 + L_('79'));
    // fix 14 (Sanna 10/12 4:13): ut ur stallet: huvudet först, lite nedåtböjt och nyfiket, kliver ner över tröskeln (sjunker och reser sig)
    const ut0 = S31 + HJ.ut[0], fram = bump(ut0 - 0.3, ut0 + 0.9, t, 0.3), kliv = Math.sin(PI * k01((t - ut0 - 0.15) / 0.5));
    st.hg -= 7 * fram; st.ned += 6 * fram; st.oron = st.oron.map(v => v - 10 * fram); st.sq -= 0.03 * kliv; st.luta -= 3 * kliv; }
  if (nm === 'katt_4') nicka(st, t, S('42') + 0.3 + 1.1);
  if (nm.endsWith('_4') && ku) nicka(st, t, S('42') + 0.3 + L_('81') + 0.1 * (+n[2]));
  // "Titta, alla djuren!": ett i taget, ett litet glatt hopp med sitt ljud
  if (I.upp === 4) { const j = HOPPN.indexOf(nm); if (j >= 0) hoppa(st, t, HOPP[j] - 0.15, h, o); }
  // fix 7: matningen: huvudet ner mot moroten och tuggar efter varje bett
  for (const [D_, R0, m] of MATN) if (nm === D_) for (const b of m.bett) { const a = R0 + b;
    st.ned += 7 * bump(a - 0.25, a + 0.15, t, 0.1); st.hg -= 3 * bump(a - 0.25, a + 0.15, t, 0.1);
    st.mu = Math.max(st.mu, 0.45 * bump(a, a + (nm === 'hast' ? 0.9 : 0.55), t, 0.05) * Math.abs(Math.sin((t - a) * 2 * PI * 3))); }
  { const sk = sankMat(nm, t); if (sk) { st.ned += sk[0] * sk[1]; if (nm === 'hast') { const N = nosa(t); x += N.x; st.ned += N.ned / D.s + 4 * N.p; st.hg -= 3 * N.p; st.ben = [Math.max(st.ben[0], 0.4 * N.kliv), st.ben[1]];
    st.oron = st.oron.map(v => v * (1 - 0.6 * N.nar) - 12 * N.nar); st.snus = N.nar; } } }   // fix 11: hästen kliver fram till moroten   // fix 8: sänker huvudet till moroten i leopardens tass (Sanna 9/12, 3:21)
  if (nm === 'hast') { nicka(st, t, S28m + MA.hast.gnagg + 0.1); nicka(st, t, S28m + MA.hast.gnagg + 0.85); }   // fix 22: två nickar på gnägget
 
  if (nm === 'asna') { nicka(st, t, S31m + MA.asna.bett[2] + 0.4); nicka(st, t, S31m + MA.asna.svar + 0.2); }   // fix 16: nickar på "Ja, den säger tack!"
  if (nm === 'ku1_4') st.sitt = mjuk((t - SITT) / 0.6);   // fix 8: sätter sig
  if (nm === 'ku1_2') st.sitt = bump(SITT2[0], SITT2[1], t, 0.6);   // fix 11
  if (nm === 'katt2') st.andas += 0.025 * bump(S15c, S('v2'), t, 0.6) * Math.sin((t - S15c) * 2 * PI / 2.4);   // fix 11: andas lugnt och synligt
  // fix 16 (Sanna 10/12 2:30 "have mama cat sit"): katten sätter sig när leoparden vinkar hej då och sitter kvar tills sidan vänds
  if (nm === 'katt2') st.sitt = mjuk((t - S('v2') - 0.25) / 0.6);
  // fix 16 (Sanna 10/12 2:31 "have brown kitty sniff ground"): den bruna kattungen nosar i gräset efter nicken, som hunden på rad 20
  if (nm === 'ku1_2') { const V2 = S('v2'), sn = bump(V2 + 1.1, V2 + 3.3, t, 0.3); st.ned += 130 * sn + 8 * sn * Math.sin((t - V2) * 2 * PI * 5); st.hg += 22 * sn; x -= 0.008 * sn; st.snus = sn;
    st.oron = st.oron.map((v, i) => v + (i ? 6 : -6) * sn * Math.sin((t - V2) * 2 * PI * 0.9)); }
  // fix 12 (QA 9/12, "every animal holds one pose for 3–4 s after its entrance"): när djuret kommit fram gungar det till, tittar upp
  // och rycker på svansen och ett öra
  for (const [, b, , typ] of I.vag) { if (typ === 'smyg' || t < b || t > b + 1.3) continue; const u = t - b;
    st.sq -= 0.035 * dampa(u, 1.6, 3.5); st.hg += 7 * Math.sin(PI * k01(u / 1.1)); st.svans -= 14 * Math.sin(PI * k01(u / 0.7)); st.oron[0] -= 12 * Math.sin(PI * k01((u - 0.3) / 0.35)); }
  { const mx = titta(I, t); if (mx != null) { st.ox = Math.max(-1, Math.min(1, Math.tanh((mx - x) * 7) * flipVid(I, t))); st.oy = -0.35; } }
  if (st.snus) { st.oy = lerp(st.oy || 0, 0.5, st.snus); st.ox = lerp(st.ox || 0, 0.6 * flipVid(I, t), st.snus); }   // fix 16: tittar ner i gräset när den nosar
  st.svans += 8 * st.gl * Math.sin(t * 2 * PI * 2);
  { const m = 12 * Math.min(1, 2 * st.mu); st.oron = st.oron.map((v, i) => v + (i ? -m : m)); }   // fix 11: öronen följer djurets eget ljud
  return { x, y: y + o.y, z, st, flip: flipVid(I, t) };
}

// ---- kattluckan: locket svänger ut på gångjärnet upptill ----
const LOCK = U.LUCKOR.lock, RAM = U.LUCKOR.ram;
{ const g = LOCK.m.geometry.clone().translate(0, -LOCK.h, 0); LOCK.m.geometry = g; for (const c of LOCK.m.children) c.geometry = g; LOCK.m.scale.y = 1;
  LOCK.y = LADFOT + LUCKGANG; LOCK.z = LAD2[1] + 0.012; LOCK.hog = 0; }
const LUCKTID = [[S12 + 0.3, S12 + 0.55, S12 + KU.stang[0], S12 + KU.stang[1]], [S13 + 1.0, S13 + 1.15, S13 + 1.9, S13 + 2.1], [S14 + 0.12, S14 + 0.25, S14 + 2.15, S14 + 2.35]];
// fix 16 (QA 10/12): katten och kattungarna i luckans hål var suddiga och bleka (skärpan låg på vyns mål framför ladan). Medan någon
// är i hålet flyttas skärpan till hålet och oskärpan minskas
// fix 22 (Sanna 12/12 0:47 "fix focus so horse is not out of focus"): alla djur som syns i bild är skarpa, inte bara leoparden. Skärpan får en
// zon (zon) från det närmaste till det bortersta djuret; bara det som ligger utanför zonen blir oskarpt. Tonas vid bildkanten som i uppslag.js
const BOKEHP = DOF.komp.passes.find(p => p.uniforms?.focus), BOKEH = BOKEHP.uniforms;
{ const m = BOKEHP.materialBokeh, rad_ = 'float factor = ( focus + viewZ );'; if (!m.fragmentShader.includes(rad_)) throw new Error('BokehShader har ändrats: zonen passar inte');
  BOKEH.zon = { value: 0 }; m.fragmentShader = 'uniform float zon;\n' + m.fragmentShader.replace(rad_, 'float factor = focus + viewZ; factor = sign( factor ) * max( 0.0, abs( factor ) - zon );'); m.needsUpdate = true; }
function skarpZon() {
  cam.updateMatrixWorld(); const bas = BOKEH.focus.value, fram = cam.getWorldDirection(v3()); let a = bas, b = bas;
  for (const [m, h] of [...INST.map(I => [I.D.k.m, I.D.h]), [leo, 0.335]]) { if (!m.visible) continue;
    const p = m.position.clone().add(v3(0, h * 0.6, 0)), d = p.clone().sub(cam.position).dot(fram); if (d <= 0) continue;
    const q = p.project(cam), w = mjuk((1.15 - Math.max(Math.abs(q.x), Math.abs(q.y))) / 0.25); a = Math.min(a, lerp(bas, d, w)); b = Math.max(b, lerp(bas, d, w)); }
  BOKEH.focus.value = (a + b) / 2; BOKEH.zon.value = b > a ? (b - a) / 2 + 0.03 : 0;
}
const LUCKMITT = v3(LMID, (HAL_L[2] + HAL_L[3]) / 2, Z_LAD), LUCKFOKUS = [[S12 + KU.kik[0], S12 + KU.ut[1]], ...Object.values(KU_UT).map(([a, , c]) => [a, c])];
const VICK = [S12, S13 + 0.2, S('11') + 1.6, S('11') + 3.0, ...RR['10'].ljud.map(([, o]) => S('10') + o + 0.05)];   // fix 12: och på varje mjau i "Hör du?"   // vickar innan den öppnas (ansats) och när det piper bakom den
function luckan(t) {
  let a = 0; for (const [o0, o1, s0, s1] of LUCKTID) { if (t < o0 || t > s1 + 0.6) continue; a = 1.75 * (t < s0 ? mjuk((t - o0) / (o1 - o0)) : 1 - in2((t - s0) / (s1 - s0))) - 0.12 * dampa(t - s1, 3, 6); }
  return Math.abs(a + VICK.reduce((s, v) => s + 0.12 * bump(v, v + 0.3, t, 0.06) * Math.sin((t - v) * 2 * PI * 5), 0));   // fix 15 (render.mjs --kontroll, 10/12): vickningen och studsen gick bakåt in genom ramen; nu studsar locket mot ramen
}

// ---- pinnen: ritas av kritan (rad 19), i tassen, i luften, i munnen, vid fötterna, i tråget ----
const PINNE = U.PINNE;
{ const g = PINNE.m.geometry.clone().translate(0, -PINNE.h / 2, 0); PINNE.m.geometry = g; for (const c of PINNE.m.children) c.geometry = g; PINNE.hog = 0; }   // vrids kring mitten
const PINNRIT = [0.4, 0.45];   // fix 12 (QA 9/12): på fri mark framför och till höger om hunden (förut mellan leopardens svans och hundens fötter), större i bild
let TASS = null;   // tassen som håller pinnen (världen), sätts i leoparden()
const PLOCK = [S23 + 0.5, S23 + K23 + 4.0];   // fix 12: hon tar upp pinnen vid fötterna (ner 0,4 s, tag, upp 0,4 s)
const PR = 1.25, GREPP = 0.035;   // fix 12: tassen håller pinnen en bit under mitten, och tassen ligger över den (pinnen bakom leoparden)   // fix 11: pinnen i tassen nästan lodrät, som en fackla (förut 0,35: vågrät genom hundens huvud)
function munNu(t) {
  const D = H3.D, l = djurNu(H3, t), st = l.st, vr = ([px, py], [ox, oy], g) => { const c = Math.cos(g * GR), s = Math.sin(g * GR); return [ox + c * (px - ox) - s * (py - oy), oy + s * (px - ox) + c * (py - oy)]; };
  const h = vr([D.MUN[0] - 10, D.MUN[1] + 20], D.HV, st.hg), w = D.varld([h[0], h[1] + st.ned], 0, 0, l.flip), g = -st.luta * l.flip * GR, c = Math.cos(g), s = Math.sin(g);
  return { x: l.x + c * w.x - s * w.y, y: D.k.y + l.y + s * w.x + c * w.y, z: w.z + 0.01, r: 0.1 * l.flip + g };
}
function pinnen(t) {
  const S19 = S('19'), S20 = S('20');
  if (t < S20 + 0.05 || t > S('v3') + V0('v3') + 0.1) return gom(PINNE);
  const kast = [...KASTEN].reverse().find(([a]) => t > a + KAST.kast - 0.02);
  let x, y, z, r = PR;
  const iTass = () => { x = TASS.x + GREPP * Math.cos(PR); y = TASS.y + 0.02 + GREPP * Math.sin(PR); z = TASS.z - 0.004; r = PR; };
  // QA 26/12: pinnen följer huvudet (ned, hg) och kroppens lutning, så att den aldrig ligger över nosen
  const iMun = () => { const m = munNu(t); x = m.x; y = m.y; z = m.z; r = m.r; };
  const fran = (X, Y, Z, R, u) => { x = lerp(X, x, u); y = lerp(Y, y, u); z = lerp(Z, z, u); r = lerp(R, r, u); };
  // rad 20: ur teckningen (stående på marken) till tassen
  if (t < S20 + 0.6 + L_('24') - 0.4) { const u = mjuk((t - S20 - 0.55) / 0.75), [hx, hy, hz] = TASS ? [TASS.x + GREPP * Math.cos(PR), TASS.y + 0.02 + GREPP * Math.sin(PR), TASS.z - 0.004] : [PINNRIT[0], SIDA + 0.1, PINNRIT[1]];   // fix 12: hon sträcker fram tassen och tar emot den
    x = lerp(PINNRIT[0], hx, u); y = lerp(SIDA + 0.025, hy, u) + 0.16 * Math.sin(PI * u) ** 0.8; z = lerp(PINNRIT[1], hz, u); r = lerp(0, PR, u); }
  else if (!kast || TASS && t < kast[0] + KAST.kast) { if (!TASS) return gom(PINNE); iTass(); }
  else {
    const [a, P] = kast, i = KASTEN.indexOf(kast), land = a + (i === 2 ? PL.landa + KAST.ansats : KAST.luft[1]), rel = a + KAST.kast, A = kast.A ??= [TASS?.x ?? L3[0] + 0.1, TASS?.y ?? SIDA + 0.15, TASS?.z ?? L3[1]];
    if (t < land) { const u = (t - rel) / (land - rel), topp = i === 2 ? 0.15 : 0.34;   // fix 12: tredje kastet lågt, så att pinnen stannar i bild
      x = lerp(A[0], P[0], u); z = lerp(A[2], P[2], u); y = lerp(A[1], SIDA + P[1] + 0.012, u) + 4 * topp * u * (1 - u) * (1 - 0.2 * u);
      r = i === 2 ? lerp(PR, 0.12 + 2 * PI, u) : lerp(PR, 0.08 - 2 * PI, u); }   // vänder sig i luften (en sak, ingen figur); fix 11: landar liggande, inte lodrät
    else if (i < 2 && t < a + KAST.tar + 0.1) { x = P[0]; y = SIDA + 0.012; z = P[2]; r = 0.08; }
    // QA 26/12: hunden lyfter pinnen efter klippet och håller den tills leoparden tar den ur munnen (förut hoppade den till marken och reste sig själv)
    else if (i < 2) { iMun(); fran(x, SIDA + 0.012, z, 0.08, mjuk((t - a - KAST.tar - 0.1) / 0.3));
      const upp = mjuk((t - PLOCK[i] - 0.5) / 0.45); if (TASS && upp > 0) { const X = x, Y = y, Z = z, R = r; iTass(); fran(X, Y, Z, R, upp); } }
    else if (t < DOPP + 0.3) { x = P[0]; y = SIDA + P[1]; z = P[2]; r = 0.12 + 0.05 * dampa(t - land, 2, 4); }   // i tråget, bakom framkanten, tills huvudet är uppe ur tråget
    else if (t < SV3 + 1.15) { iMun(); fran(P[0], SIDA + P[1], P[2], 0.12, mjuk((t - DOPP - 0.3) / 0.25)); }
    else { iMun(); const X = x, Y = y, Z = z, R = r; x = FOTTER3B[0]; y = SIDA + 0.012; z = FOTTER3B[1]; r = 0.05; fran(X, Y, Z, R, mjuk((t - SV3 - 1.15) / 0.2)); }
  }
  PINNE.m.rotation.set(0, 0, r); placera(PINNE, 3, x, y, z, true);
  PINNE.m.rotation.z = r;
}

// ---- fix 7: moroten i tassen, spetsen åt vänster mot djurets mun, kortare för varje bett ----
function moroten(t) {
  MOROTK.forEach((k, i) => { if (!MTASS || MTASS.bitar !== i) return gom(k);
    const u = MTASS.ur, r = lerp(1.3, 0.08, u);   // QA 26/12: kommer upp ur korgen, blasten först (förut dök den upp i tassen)
    k.m.rotation.set(0, 0, r); placera(k, MTASS.sida, lerp(MTASS.korg.x, MTASS.w.x + MTASS.d[0], u), lerp(MTASS.korg.y, MTASS.w.y + MTASS.d[1], u), leo.position.z - 0.004, true); k.m.rotation.z = r; });   // fix 12 (QA 9/12, 40 px under tassen): i tassen, bakom den, spetsen åt vänster
}
// ringar på vattnet där pinnen landar och där hunden doppar nosen (dammen)
function ringar(t) {
  let h = '';
  for (const [t0, n] of [[PLASK_T, 3], [DOPP + 0.2, 2]]) for (let j = 0; j < n; j++) { const u = (t - t0 - 0.28 * j) / 1.6; if (u < 0 || u > 1) continue;   // fix 12: fler och större ringar
    const ra = 0.02 + 0.085 * u, pts = [];
    for (let i = 0; i <= 28; i++) { const a = i / 28 * 2 * PI, [x, y] = skarm(v3(P3[0] + Math.cos(a) * ra, SIDA + 0.001, P3[2] + Math.sin(a) * ra * 0.6)); pts.push(x.toFixed(1) + ',' + y.toFixed(1)); }
    h += `<polyline points="${pts.join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${(0.9 * (1 - u)).toFixed(2)}"/>`; }
  return h;
}

// ---- kritan: stallet (rad 04–06) och pinnen (rad 19–20) ----
{ const sh = RQ + 'stall/cut/stall.png', ph = RQ + 'kvist/cut/kvist.png', [si, pi] = await Promise.all([bild(sh), bild(ph)]);
  const a = S('04'), e = S('06');
  KR.teckning('stall', sh, await kontur(RQ + 'stall/cut/stall-kontur.json'), ruta(si), U.STALL_1.m,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, M('05') + L_('05') + 0.1], vanta: [M('05') + L_('05') + 0.2, e - 0.05], ut: [e + 0.05, e + 0.8] }, [e, STALL_KLAR], [330, 60]);
  // pinnen: konturen och kvistarna för hand (uppslaget.js PINNDRAG), ritad stående på en egen yta bredvid leoparden
  const PY = U.kort(PINNE.m.material.map, 0.05, PINNRIT[0], PINNRIT[1], { flik: false }); PY.m.visible = false; PY.m.material.visible = false;
  const a2 = S('19'), e2 = S('20');
  KR.teckning('pinne', ph, PINNDRAG, ruta(pi), PY.m,
    { in: [a2 + 0.05, a2 + 0.45], rit: [a2 + 0.5, M('19', '23') + L_('23') - 0.1], vanta: [M('19', '23') + L_('23'), e2 - 0.05], ut: [e2 + 0.05, e2 + 0.8] }, [e2, e2 + 0.35], [110, 30], { gnista: 26 }); }

// ---- boken: korten upp när pärmen slås upp (bara uppslag 1), ner när den stängs ----
const OPPNA = S('02'), STANG = S('44'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
FALL.upp([...U.BAK, ...U.UPP[1]]);
const DJ4 = INST.filter(I => I.upp === 4).map(I => I.D.k);
FALL.ner([...U.BAK, ...U.UPP[4], U.STALLOPPEN, ...Object.values(U.DORR), ...DJ4, FIG]);
for (const I of INST) I.D.rita(stall0(0, 0));
[...[2, 3, 4].flatMap(n => U.UPP[n]), ...U.BAK, ...INST.map(I => I.D.k), RAM, LOCK, U.STALLOPPEN, ...Object.values(U.DORR)].forEach(tryckt);
[...U.UPP[1], ...BAK2, U.STALL_1, U.STALLOPPEN1, ...Object.values(U.DORR1)].forEach(tryckt);
const UT_T = RM.UT_T, UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];
function utPos(t) {
  const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45);
  return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(Math.PI * u), UTZ];
}

// ---- leopardens väg: [start, slut, från, till] ----
const LVAG = [[S('07') + 0.2, S('07') + 0.2 + ENTRE, [IN_X, L1[1]], L1]];
const UTV = { v1: [L1, L2, 1.3], v2: [L2, L3, 1.3], v3: [L3, L4, 1.2] };
// fix 12 (QA 9/12, "the leopard walks in front of and covers the mother cat and kittens"): på uppslag 2 backar hon först in bakom
// balen och går sedan ut längs ladans vägg, bakom katterna (förut framför dem, z 0,34, så att hon skymde dem)
const UTZ_ = { v2: -0.25 }, BAKOM = { v2: [[-0.12, -0.25], 0.9] };
for (const [v, [fr, ti, ut0]] of Object.entries(UTV)) { const b = BAKOM[v], a = S(v) + ut0;
  if (b) { LVAG.push([a, a + b[1], fr, b[0]]); LVAG.push([a + b[1], S(v) + V0(v) - 0.05, b[0], [1.75, UTZ_[v]]]); }
  else LVAG.push([a, S(v) + V0(v) - 0.05, fr, [1.75, UTZ_[v] ?? fr[1] + 0.06]]);
  LVAG.push([IN(v), IN(v) + RM.INGV[v], [IN_X, ti[1]], ti]); }
LVAG.sort((a, b) => a[0] - b[0]);
// ---- fix 10 (Sanna 9/12 0:25 "can leo hold the basket"): leoparden bär korgen i vänster tass när hon går, ställer ner den bredvid sig
// när hon kommit fram och tar upp den innan hon går (hon vinkar med höger). På marken: uppslag 1 och 4 där korgen stod förut (där hon tar
// morötterna), uppslag 2 bredvid henne likadant, på uppslag 3 behåller hon den i tassen
KORG1.ute = KORG.ute = true;
const KORGB = forbered(tryckt(U.kort(KORG_T, 0.1, KORG1.x, KORG1.z))), KN = 0.45;
const KPLATS = { 1: [KORG1.x, KORG1.z], 2: [L2[0] - 0.12, L2[1] + 0.04], 3: [L3[0] - 0.2, L3[1] - 0.03], 4: [KORG.x, KORG.z] };
const KEV = [[LVAG[0][1], 'ner', 1], ...['v1', 'v2', 'v3'].flatMap((v, i) => [[S(v) + UTV[v][2] - KN, 'upp', i + 1], [IN(v) + RM.INGV[v], 'ner', i + 2]])].filter(([, typ, u]) => u !== 3).sort((a, b) => a[0] - b[0]);   // uppslag 3: hon behåller korgen i vänster tass (kastar och tar pinnen med höger), så den aldrig står framför hunden
function korgNu(t) { let hand = 1, upp = 1; for (const [a, typ, u] of KEV) { if (t < a) break; upp = u; hand = typ === 'ner' ? 1 - mjuk((t - a) / KN) : mjuk((t - a) / KN); } return { hand, upp }; }
let KH = null;   // tassen med korgen (leoparden() räknar den)
function korgen(t) {
  const { hand, upp } = korgNu(t), [gx, gz] = KPLATS[upp];
  if (hand > 0.001 && (!leo.visible || !KH || F.fas)) return gom(KORGB);
  const e = upp === 4 ? FALL.e(KORG, t, 1) : 1;
  if (hand <= 0.001) { KORGB.m.rotation.z = 0; KORGB.luft = 0; return placera(KORGB, upp, gx, KORG1.y, gz, true, e); }
  // fix 14 (Sanna 10/12 0:22 "looks like basket fly after leo on walking"): korgen gupper med kroppen i varje steg (förut stod den stilla
  // i höjd medan tassen och kroppen guppade, så att den såg ut att sväva efter henne), hänger lite högre i tassen och svänger mindre
  const hx = KH.w.x + 0.04, hy = Math.max(KORG1.y, KH.w.y + KH.dy - 0.105), hz = leo.position.z + 0.015;   // handtaget i tassen, korgen hänger under den; fix 17 (Sanna 11/12 "flies in the air, need to be closer to body"): 4 cm in mot kroppen och 2,7 cm lägre
  KORGB.m.rotation.z = 0.035 * Math.sin((KH.fas - 0.06) * 2.4 * PI) * hand;
  KORGB.luft = lerp(0, hy - KORG1.y, hand);   // fix 12 (QA 9/12, korgen såg ut att sväva): ingen kontaktskugga på marken när den hänger i tassen   // gungar i takt med stegen (fix 11: en sving per stegpar, som stegets egen fas)
  placera(KORGB, F.visad, lerp(gx, hx, hand), lerp(KORG1.y, hy, hand), lerp(gz, hz, hand), true, 1);
}
const gaM = u => 0.6 * u + 0.4 * mjuk(u),   // fix 8: jämn fart (förut 0,15/0,85: snabb mitt)
  gaN = (f, t) => 2 * Math.max(2, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.26));   // fix 11 (Sanna 9/12 0:26 "improve leo walking"): ca 3 steg/s (förut 8, så att hon trippade och såg ut att glida)
function lvag(t) {   // [x, z, gång 0–1, riktning, stegfas]
  let cur = LVAG[0][2];
  for (const [a, b, f, ti] of LVAG) {
    if (t < a) break;
    if (t <= b) { const u = k01((t - a) / (b - a)), e = gaM(u); return [lerp(f[0], ti[0], e), lerp(f[1], ti[1], e), bump(a, b, t, 0.25), Math.sign(ti[0] - f[0]) || 1, gaN(f, ti) * e / 2.4]; }
    cur = ti;
  }
  return [cur[0], cur[1], 0, 0, 0];
}

// ---- leoparden per rad ----
// fix 12 (QA 9/12, "frontal with both arms out to the sides"): armarna vilar lägre, och hon vänder sig lite (riktningsposen, lutningen)
// mot det hon har att göra med (MOT: −1 vänster, 1 höger), utom när hon går
const ARMVILA = 22, MOT = { '28': -1, '28m': -1, '28s': -1, '08n': -0.5, '12': 1, '13': 1, '14': 1, '14b': 1, '15a': 1, '15b': 1, '17': 1, '18a': 1, '18': 1,
  '19': 0.6, '20': 0.6, '22': 0.5, '23': 0.5, '29': -1, '30': -1, '31': -1, '31m': -1, '33': 1, '34': -1 };
const motV = t => MOT[rad(t).id] ?? 0;
// fix 8 (Sanna 9/12 "polish leo wave"): egen hej då-vinkning i 076: armen bakom kroppen men högre (förut 115 ± 18), lugnare och större
// sving med mjuk upp- och nedgång (0,6 s), kroppen gungar med svingen och huvudet lutar, ögonen glada. Den delade vink() är orörd
function vinkHejda(f, p, tl, d) {
  if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.6, (d - tl) / 0.6)), s = Math.sin(2 * PI * 1.4 * Math.max(0, tl - 0.3));
  return [L.blanda(f, 'jatteglad', mjuk(Math.min(tl, d - tl) / 0.15)),   // QA 26/12: hela uttrycket (0,7 gav halva ögon)
    { ...p, armar: [p.armar[0] + upp * (62 + ARMVILA + 16 * s), p.armar[1]], fram: [0, p.fram?.[1] || 0],   // fix 8: i den här riggen är 0 armen rakt ut; 124 svängde den bakom kroppen så att vinken inte syntes. 46–78°: tassen över axeln
    luta: (p.luta || 0) + upp * (2 + 2.2 * s) }];
}
const vinka = (f, p, tl, d) => tl < 0 || tl > d ? [f, p] : L.ARMROR.vinka(f, p, tl, L.ARMROR.inUt(tl, d), { hand: 0 });
const peka = (f, p, mal, k) => k > 0.001 ? L.ARMROR.peka(f, p, mal, k, { hand: 1 }) : [f, p];
const tillRigg = (w, pos) => [512 + (w.x - pos.x) / FIG.ENHET, FOT - (w.y - pos.y) / FIG.ENHET];
function handPos(f, p, n = 'r') { const i = n === 'r' ? 1 : 0, h = L.ARMROR.hojd(n, (f.armar?.[i] || 0) + (p.armar?.[i] || 0)); return FIG.fig2varld(L.ARMROR.tass(n, h)); }
const REAK = [M('08', '67') + 0.1, S('28s') + RM.GN28.svar + 0.1, STALL_KLAR + 0.2, S12 + KU.ut[1] + 0.1, M('14', '15') + L_('15') + 0.1, S17 + KOJ.ut[1] + 0.2, S('18') + 1.4, S15d + TT.reak, S('20') + 0.4, BLOT + PL.fniss, S28 + HU[1], S28m + MA.hast.bett[2] + 0.5, S31 + HJ.ia, S31m + MA.asna.bett[2] + 0.5, S('39b') + RM.RAKNA.sju + 0.3, S('35') + 0.5];
const leoHopp = t => REAK.reduce((y, t0) => y + glad(t, t0, 0.335).y, 0) + [0.3, 1.5, 2.7].map(o => S33 + RM.ANKOMST.in[1] + o).reduce((y, t0) => y + 0.5 * glad(t, t0, 0.335).y, 0);
let LIGG = 0, MTASS = null;   // MTASS: tassen med moroten (rad 34m)   // riggens egen kroppRita vrider och sänker kroppen (p.ligg), som rigg-motorns laggaSlinga
function leoparden(t, pos, g) {
  const r = rad(t), id = r.id, tl = t - r.s, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }; LIGG = 0;
  [f, p] = L.vila(f, p, t); p = { ...p, armar: (p.armar || [0, 0]).map(v => v - ARMVILA), fram: p.fram || [0, 0] };
  { const m = (motV(t) + motV(t - 0.2) + motV(t - 0.4) + motV(t - 0.6)) / 4; if (m) p = { ...p, rikt: (p.rikt || 0) + 0.28 * m, luta: (p.luta || 0) + 1.2 * m }; }
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  TASS = null; MTASS = null;
  // fix 12 (QA 9/12): "Hör du?" och gisspausen: vänd mot dörren (dir −1 vänster, 1 höger), lutar sig och örat mot den, spetsar öronen
  // och lutar sig lite till på varje ljud, och gungar lugnt medan hon väntar, så att bilden inte står still
  const lyssna = (dir, id0) => { const R0 = S(id0), k = mjuk((t - R0) / 0.6), lj = RR[id0].ljud.reduce((m, [, o]) => Math.max(m, bump(R0 + o, R0 + o + 0.8, t, 0.12)), 0), sv = Math.sin((t - R0) * 2 * PI / 3.1);
    p = { ...p, rikt: (p.rikt || 0) + 0.55 * dir * k, luta: (p.luta || 0) + dir * (4 * k + 3 * lj + 1.2 * sv * k),
      oron: [(p.oron?.[0] || 0) - (dir < 0 ? 12 : 5) * k - 16 * lj, (p.oron?.[1] || 0) - (dir > 0 ? 12 : 5) * k - 16 * lj] };
    f = L.blanda(f, 'nyfiken', 0.45 * k + 0.35 * lj); blick(10 * dir, 1 - 2 * lj); };
  f = L.blanda(f, 'jatteglad', REAK.reduce((mx, t0) => Math.max(mx, bump(t0 - 0.1, t0 + 1.7, t, 0.3)), 0));
  const n = r.st.upp;
  switch (id) {
    case '07': [f, p] = vinka(f, p, t - S('07') - ENTRE - 0.3, 2.0); f = L.blanda(f, 'jatteglad', bump(M('07') + 1.3, slut('07'), t, 0.3) * 0.7); break;
    case '08': { const R8 = S('08'), sv = M('08', '67'), ly = bump(M('08', '08') + 0.2, M('08', '08') + L_('08') + 0.3, t, 0.5);   // fix 15 (stilla 2,6 s): lyssnar på frågan med huvudet på sned
      p = { ...p, luta: (p.luta || 0) + 5 * ly }; f = L.blanda(f, 'nyfiken', 0.45 * ly); [f, p] = nick(f, p, t - M('08', '08') - L_('08') - 0.3); f = L.blanda(f, 'jatteglad', bump(sv - 0.1, slut('08'), t, 0.3)); break; }   // fix 10
    case '28s': { const R = S('28s'); blick(-10, 1); f = L.blanda(f, 'nyfiken', 0.5 * bump(R + 0.2, R + RM.GN28.gnagg, t, 0.3)); f = L.blanda(f, 'jatteglad', bump(R + RM.GN28.gnagg + 0.4, slut('28s'), t, 0.3)); break; }   // fix 10
    case '08h': case '08v': lyssna(-1, '08h'); break;   // fix 12
    case '28': { const k = bump(S('28') + 0.4, S('28') + HU[1] + 0.3, t, 0.5); blick(-10, 1); p = { ...p, rikt: (p.rikt || 0) - 0.3 * k, luta: (p.luta || 0) - 4 * k }; f = L.blanda(f, 'nyfiken', 0.4 * k); break; }   // fix 9: stallet och hästen till vänster; fix 15 (stilla 2,0 s): vänder sig och lutar sig mot hästen som kommer ut
    case '08n': { const k = mjuk(tl / 0.4) * (1 - mjuk((tl - 0.9) / 0.3)); blick(-10 + 22 * mjuk((tl - 0.1) / 0.8), -2, k); [f, p] = nick(f, p, t - M('08n', '59') - L_('59') - 0.3); break; }
    case '10': case '11': lyssna(1, '10'); break;   // fix 12 (utanför bild i vyn lucka)
    case '12': blick(10, 4); [f, p] = nick(f, p, t - M('12', '13') - L_('13') - 0.1); break;
    case '13': blick(11, 5); f = L.blanda(f, 'forvanad', 0.6 * bump(S13 + 1.3, S13 + 3.0, t, 0.3)); break;
    case '14': case '14b': blick(10, 5); break;
    case '15a': case '15b': blick(10, 5); break;
    case '15c': {   // fix 10: närbild, klappar i händerna och fnissar, slutar, tittar sig omkring efter den svarta kattungen
      const [a, b] = GO.klapp; if (tl > a && tl < b) [f, p] = L.ROR.klappa(tl - a);
      f = L.blanda(f, 'jatteglad', bump(a, b + 0.2, tl, 0.3));
      const om = bump(GO.fraga - 0.3, GO.d, tl, 0.3); f = L.blanda(f, 'forvanad', 0.7 * bump(GO.fraga - 0.3, GO.gomt, tl, 0.3)); f = L.blanda(f, 'nyfiken', 0.6 * bump(GO.gomt - 0.2, GO.d, tl, 0.3));
      blick(9 * Math.sin((tl - GO.fraga) * 2 * PI * 0.35) * om, 3 * om, 1);
      p = { ...p, rikt: (p.rikt || 0) + 0.35 * Math.sin((tl - GO.fraga) * 2 * PI * 0.35) * om, luta: (p.luta || 0) + 3 * om };   // fix 15 (stilla 2,2 + 2,0 s): huvudet följer blicken när hon letar
      break; }
    case '15e': blick(lerp(-4, 6, mjuk(tl / 1.2)), 4); f = L.blanda(f, 'nyfiken', 0.5 * bump(GO.hitta, GO.giss[1], tl, 0.3)); break;
    case '15d': blick(lerp(4, 8, mjuk((tl - TT.glid) / 1.0)), 4); f = L.blanda(f, 'jatteglad', bump(TT.reak - 0.3, slut('15d') - S15d, tl, 0.3)); break;
    case 'v1': [f, p] = vinka(f, p, t - S('v1') - 0.2, 1.1); blick(-10, 2, 1 - mjuk((tl - 1.2) / 0.3)); break;   // fix 9: vinkar till hästen
    case 'v2': [f, p] = vinka(f, p, t - S('v2') - 0.2, 1.1); blick(10, 4, 1 - mjuk((tl - 1.2) / 0.3)); break;
    case '17': blick(10, 2, mjuk((tl - 0.2) / 0.4)); break;
    case '18a': blick(9, 3); break;
    case '18': blick(9, 3 + 5 * bump(S('18') + 0.6, S('18') + 2.6, t, 0.3)); break;   // fix 11: tittar ner på hunden som puttar henne
    case '19': { blick(6, 6, mjuk(tl / 0.4)); f = L.blanda(f, 'nyfiken', 0.5); const k = mjuk((tl - 0.3) / 0.6);   // fix 15 (stilla 2,8 s): följer kritan, lutar huvudet åt teckningen
      p = { ...p, rikt: (p.rikt || 0) + 0.25 * k, luta: (p.luta || 0) + k * (4 + 2 * Math.sin((tl - 0.3) * 2 * PI / 2.4)) }; break; }
    case '21': blick(5, 4); [f, p] = nick(f, p, t - M('21', '25') - L_('25') - 0.05); break;
    case '24': {   // fix 12: närbilden efter skakningen: stora ögon när dropparna träffar, blink, sedan fniss (och skutt, REAK), sedan Malin
      f = L.blanda(f, 'forvanad', bump(BLOT - 0.05, BLOT + PL.fniss - 0.05, t, 0.12)); if (t > BLOT + PL.blink && t < BLOT + PL.blink + 0.16) f = { ...f, sov: 1 };
      f = L.blanda(f, 'jatteglad', bump(BLOT + PL.fniss - 0.1, slut('24'), t, 0.25)); break; }
    case '26': case '27': lyssna(-1, '26'); break;   // fix 12 (utanför bild i vyn stall4)
    case '29': case '30': blick(-10, 1); break;
    case '31': blick(-9, 3); break;
    case '33': { const a = RM.ANKOMST.in[1] + 0.3; if (tl > a && tl < a + 2.8) [f, p] = L.ROR.klappa(tl - a); blick(10, 3); f = L.blanda(f, 'jatteglad', 0.8 * mjuk((tl - 1) / 0.5)); break; }
    case '34': blick(-12, 2, mjuk(tl / 0.6)); break;
    case '28m': case '31m': {
      if (id === '28m') [f, p] = nick(f, p, t - M('28m', '52') - L_('52') + 0.1);
      if (id === '31m') { [f, p] = nick(f, p, t - S31m - MA.asna.ia - 0.3);
        const ned = bump(S31m + MA.asna.bett[2] + 0.6, slut('31m') + 0.6, t, 0.5); p = { ...p, armar: [p.armar[0] - 30 * ned, p.armar[1]] }; }   // fix 16 (QA 10/12 4:25): tassen ner från åsnans mun när moroten är slut   // fix 16: nickar mot åsnan när den svarar   // fix 15 (stilla 2,4 s): nickar glatt efter Malins mums   // fix 7/8: tar en morot ur korgen, håller fram den till hästens (28m) eller åsnans (31m) mun
      { const [I, R0, { tar, fram: f0, bett }] = id === '28m' ? [HAST, S28m, MA.hast] : [ASNA, S31m, MA.asna], S34m = R0;
        const a = S34m + tar[0], b = S34m + bett[2] + 0.3; if (t < a - 0.35 || t > b + 0.45) break;
        const l = djurNu(I, t), D = I.D, sk = sankMat(I.D === HAST.D ? 'hast' : 'asna', t), mun = D.varld([D.MUN[0], D.MUN[1] + (sk ? sk[0] * sk[1] : 0)], l.x + (id === '28m' ? HASTFRAM - nosa(t).x : 0), D.k.y + l.y, l.flip).add(id === '31m' ? v3(0.04, -0.03, 0) : v3(0.036, 0.004 + nosa(t).upp, 0));   // fix 14 (Sanna 10/12 4:21 "hold carrot a bit lower by åsna mouth"): 0,02 lägre vid åsnan
        const KG = id === '28m' ? KORG1 : KORG, korg = v3(KG.x + 0.01, SIDA + 0.07, KG.z), hall_ = v3(pos.x - 0.16, SIDA + (id === '31m' ? 0.13 : 0.18), pos.z);   // QA 26/12: i munhöjd för åsnan (förut vid ögat)
        const mal = korg.clone().lerp(hall_, mjuk((t - S34m - tar[1] + 0.15) / 0.45)).lerp(mun, mjuk((t - S34m - f0) / 0.5));
        const k = mjuk((t - a + 0.35) / 0.35) * (1 - mjuk((t - b) / 0.45));
        if (k > 0.001) [f, p] = L.ARMROR.peka(f, p, tillRigg(mal, pos), k, { hand: 0 });   // vänster tass
        if (t > a + 0.05 && t < S34m + bett[2] + 0.05) MTASS = { w: handPos(f, p, 'l'), bitar: bett.filter(x => t > S34m + x).length, sida: n, ur: mjuk((t - a - 0.05) / 0.4), korg: v3(KG.x + 0.01, SIDA + 0.06, 0), d: id === '28m' ? [-0.03, 0.006] : [-0.03, 0.02] };   // fix 22: bladen i hästens morot under tassen (den svävade ovanför)
        blick(-10, lerp(8, 3, mjuk((t - S34m - tar[1] + 0.1) / 0.4)), k);
        f = L.blanda(f, 'jatteglad', 0.6 * bump(S34m + bett[0], b, t, 0.3));
      }
      break; }
    case '39b': { const R = S('39b'), RK = RM.RAKNA, k = bump(R + RK.fraga - 0.2, R + RK.sju + 0.5, t, 0.5);   // fix 15 (stilla 2,4 s): ser över djuren medan de räknas, vänster till höger
      p = { ...p, rikt: (p.rikt || 0) + k * (-0.3 + 0.6 * mjuk((t - R - RK.start) / (RK.sju - RK.start))), luta: (p.luta || 0) + 3 * k }; f = L.blanda(f, 'nyfiken', 0.4 * k); break; }
    case '38': [f, p] = nick(f, p, tl - 0.9); break;   // fix 15 (stilla 2,0 s): nickar varmt på "Det får vi göra om snart"
    case '36': f = L.blanda(f, 'somnig', bump(r.s + 0.1, M('36', '41') - 0.1, t, 0.3) * 0.8); [f, p] = nick(f, p, t - M('36', '41') - L_('41') - 0.1); break;
  }
  // kasten (rad 20–24): håller pinnen framför sig; ansats (armen bakåt, lutar bakåt), kastet (armen upp mot målet, lutar fram)
  if (t > S('20') + 0.2 && t < S('v3') + 0.2) {
    // fix 12 (QA 9/12): rad 20 sträcker hon fram tassen mot pinnen som kommer; vid fötterna går tassen ner (0,4 s), tar tag och lyfts
    // (0,4 s) med pinnen; kasten har en tydlig ansats (armen ner och in, hon lutar bakåt) och ett snabbt kast upp och ut (lutar fram)
    const hall = v3(pos.x + 0.11, SIDA + 0.2, pos.z), vid = KASTEN.find(([a]) => t > a - 0.1 && t < a + KAST.kast + 0.4);
    const ner = PLOCK.reduce((m, p0) => Math.max(m, bump(p0, p0 + 1.3, t, 0.4)), 0);
    let kh = t < S('22') ? 1 : 0;
    for (const [a, P] of KASTEN) { if (t > a - 0.6 && t < a + KAST.kast + 0.05) kh = 1; }
    if (t > PLOCK[0] && t < S23 + K23 + 0.75 + 0.05) kh = 1; if (t > PLOCK[1]) kh = 1;
    if (vid) { const [a, P] = vid, hoger = P[0] > pos.x, sg = hoger ? 1 : -1, an = bump(a + KAST.ansats - 0.2, a + KAST.kast - 0.05, t, 0.2), ka = bump(a + KAST.kast - 0.1, a + KAST.kast + 0.45, t, 0.12);
      p.luta = (p.luta || 0) + sg * (-7 * an + 9 * ka); p.strack = (p.strack || 0) - 0.02 * an + 0.025 * ka; blick(hoger ? 10 : -10, -3, Math.max(an, ka));
      const mal = hall.clone().lerp(v3(pos.x + 0.03 * sg, SIDA + 0.09, pos.z), an).lerp(v3(pos.x + 0.32 * sg, SIDA + 0.44, pos.z), ka);
      [f, p] = peka(f, p, tillRigg(mal, pos), Math.max(an, ka, 0.6)); }
    else if (kh > 0.5 || ner > 0.01) { const k0 = 0.6 * mjuk((t - S('20') - 0.2) / 0.6);
      if (ner > 0.01) { p.luta = (p.luta || 0) - 6 * ner; blick(4, 9, ner); }
      [f, p] = peka(f, p, tillRigg(hall.clone().lerp(v3(FOTTER3[0], SIDA + 0.1, FOTTER3[1]), ner), pos), Math.max(k0, 0.6 + 0.4 * ner)); }
    if ((kh > 0.5 || ner > 0.01 || vid) && !(vid && t > vid[0] + KAST.kast)) TASS = handPos(f, p);
    if (t > PLASK_T - 1.1 && t < BLOT) blick(-10, 4);
    else if (t >= BLOT && t < SV3) blick(lerp(-9, 0, mjuk((t - BLOT - PL.fniss) / 0.5)), lerp(3, 1, mjuk((t - BLOT - PL.fniss) / 0.5)));   // fix 12: mot hunden, sedan till barnet när hon fnissar
  }
  // rad 43: leoparden står kvar vid staketet och vinkar hej då (Sanna 2026-12-09: inget liggande i höet)
  if (t > S('43')) { const S43 = S('43'); [f, p] = vinkHejda(f, p, t - S43 - 0.3, slut('43') - S43 - 0.3); }
  if (g) { const [, ps] = L.steg(g.fas, 1.1 * g.k, g.dir * g.k); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g.k)) }; blick(6 * g.dir, 2, g.k); }
  // fix 10: korgen i vänster tass (efter gången, så att armen står still när hon går); böjer sig lite när hon ställer ner och tar upp den
  { const kb = korgNu(t); KH = null;
    if (kb.hand > 0.001) { [f, p] = L.ARMROR.bara(f, p, kb.hand, { hand: 0 }); const dip = kb.hand < 1 ? Math.sin(PI * kb.hand) : 0;
      p = { ...p, boj: (p.boj || 0) - 4 * dip, luta: (p.luta || 0) + 2.5 * dip }; KH = { w: handPos(f, p, 'l'), fas: g ? g.fas : 0, dy: -(p.lyft || 0) * FIG.ENHET }; } }   // fix 14: dy, kroppens gupp i stegen (riggens lyft), som handPos inte räknar med
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p];
}

// ---- överlägg: ljudkrumelurer, siffrorna, stänken ----
// fix 12 (QA 9/12): ur luckan/dörren själv (förut ovanför luckan och vid taket på uppslag 4)
const HORR = { '10': [() => v3(LMID, (HAL_L[2] + HAL_L[3]) / 2 + 0.01, LAD2[1] + 0.03), RR['10']], '26': [() => v3((HH_[0] + HH_[1]) / 2, STALLFOT + (HH_[2] + HH_[3]) / 2, STALL4[1] + 0.03), RR['26']],
  '08h': [() => v3((HV1[0] + HV1[1]) / 2, STALLFOT1 + (HV1[2] + HV1[3]) / 2, STALL1[1] + 0.03), RR['08h']] };   // fix 11: mitt i dörren, inte ur taket   // fix 9: gnägget ur stallet på uppslag 1, i-a ur åsnans dörr
function krumelurer(t) {   // små krumelurer i krita som stiger ur kattluckan/stallet på varje ljud (rad 10 och 26)
  let h = '';
  for (const [id, [p, r]] of Object.entries(HORR)) for (const [j, [, o]] of r.ljud.entries()) {
    const u = (t - r.s - o) / 1.4; if (u < 0 || u > 1) continue;
    const w = p(), [x0, y0] = skarm(w), sk = Math.abs(skarm(w.clone().add(v3(0, 0.05, 0)))[1] - y0) / 50, sy = Math.min(sk, 1.2);   // fix 11: stiger lika högt i närbild
    // fix 12 (QA 9/12): ljust gräddvita (förut mörkbruna på de mörka dörrarna), ca dubbelt så stora, med en svag brun kant så att de syns mot ljust trä
    for (let i = 0; i < 3; i++) { const x = x0 + (i - 1) * 50 * sk + 12 * Math.sin(u * 6 + i), y = y0 - (10 + 150 * u) * sy - (i === 1 ? 20 : 0) * sk, op = mjuk(u / 0.15) * (1 - mjuk((u - 0.7) / 0.3)), s2 = (1.3 + 0.6 * u) * sk;
      const d = `d="M${x - 14 * s2} ${y} q${7 * s2} ${-16 * s2} ${14 * s2} 0 t${14 * s2} 0" fill="none" stroke-linecap="round" transform="rotate(${(i - 1) * 28} ${x} ${y})" opacity="${op.toFixed(2)}"`;
      h += `<path ${d} stroke="rgba(74,46,28,0.45)" stroke-width="${(7.5 * s2).toFixed(1)}"/><path ${d} stroke="#FFF2D2" stroke-width="${(4.8 * s2).toFixed(1)}"/>`; }
  }
  return h;
}
// ---- fix 12 (QA 9/12, "the count 1–7 is one 20 s wide shot"): kameran glider in till halvnära före "En", åker från vänster till höger
// längs raden så att djuret som hoppar på sitt tal står helt i bild nära mitten (en mjuk kurva genom ett läge per tal, ingen stannar
// tvärt), och ut till helbilden före "Sju djur!". RKL: [x i mitten, bildens höjd i världen] per djur; större djur får en vidare bild
const RKL = { katt_4: [0.1, 0.5], ku1_4: [0.1, 0.48], ku2_4: [0.1, 0.48], ku3_4: [0.1, 0.48], hund4: [0.1, 0.5], asna: [0.12, 0.64], hast4: [-0.22, 0.78] };   // fix 13: de små lite vidare (förut 0,4–0,46), så att bilden ändrar storlek mindre mellan talen
let RKK = null; const mjuk2 = k => k * k * k * (k * (k * 6 - 15) + 10);
function raknaKamera(t) {
  const t0 = HOPP[0] - 1.3, t1 = HOPP[6] + 0.55; if (t < t0 || t > t1 + 0.95) return null;
  // fix 12 (andra gången): kameran stannar vid varje djur från strax före hoppet till strax efter (siffran syns), och glider lugnt
  // till nästa emellan (förut en jämn kurva som aldrig stannade: hunden stod redan i kanten på "fem")
  RKK ??= HOPPN.flatMap((n, i) => { const x = lage_(DJ[n], HOPP[i]).p[0], [dx, hf] = RKL[n], c = Math.min(x + dx, MW / 2 - hf * 0.89 - 0.02); return [[HOPP[i] - 0.12, c, hf], [HOPP[i] + 0.12, c, hf]]; });   // fix 13 (Sanna 9/12 4:46 "a bit softer camera movement"): kortare stopp (0,24 s, förut 0,55) och längre glid emellan (ca 0,7 s, förut 0,4), med mjukare start och slut (mjuk2)
  const j = Math.max(0, RKK.findLastIndex(k => k[0] <= t)), A = RKK[j], B = RKK[Math.min(j + 1, RKK.length - 1)], e = B === A ? 0 : mjuk2(k01((t - A[0]) / (B[0] - A[0])));
  const [c, hf] = [lerp(A[1], B[1], e), lerp(A[2], B[2], e)], w = mjuk((t - t0) / 1.15) * (1 - mjuk((t - t1) / 0.95)), D = hf / 2 / Math.tan(15 * GR);
  const mal = v3(c, SIDA + 0.34 * hf, 0.24), pos = mal.clone().add(v3(0, D * Math.sin(9 * GR), D * Math.cos(9 * GR)));
  const p0 = cam.position.clone(), m0 = p0.clone().addScaledVector(cam.getWorldDirection(v3()), pos.distanceTo(mal));
  cam.position.lerpVectors(p0, pos, w); const m = m0.lerp(mal, w); cam.fov = lerp(cam.fov, 30, w); cam.updateProjectionMatrix(); cam.lookAt(m); cam.updateMatrixWorld();
  return { mal: m, blur: 0.004 };
}
const MARKEN = [0, 1, 2].map(i => [S14 + RM.R14 + RM.TRE[i], slut('14') - 0.25, i]);
const MARKEN4 = HOPP.map((t0, i) => [t0, S('39b') + RM.RAKNA.sju + L_('55') + 0.5, i]);   // fix 7: räkningen på uppslag 4
function siffror(t) {
  let h = '';
  for (const [t0, t1, i] of MARKEN4) { if (t < t0 - 0.4 || t > t1 + 0.05) continue;
    const I = DJ[HOPPN[i]], k = I.D.k, pv = v3(k.m.position.x, SIDA + I.D.h + 0.05, k.m.position.z + 0.02), [x, y] = skarm(pv), y2 = skarm(pv.clone().add(v3(0, 0.035, 0)))[1];
    h += klistermarke(t, { x, y, d: Math.min(190, Math.max(110, 1.7 * Math.abs(y - y2))), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3, 5, -4, 3, -2][i] }); }   // fix 12: större (förut 84–130 px)
  for (const [t0, t1, i] of MARKEN) { if (t < t0 - 0.4 || t > t1 + 0.05) continue;
    // fix 12 (QA 9/12): större (förut 64–150 px) och närmare huvudet; trean flyttas in över ladans röda vägg, inte på den ljusgröna busken
    const k = DJ['ku' + (i + 1) + '_2'].D.k, pv = v3(k.m.position.x - (i === 2 ? 0.05 : 0), SIDA + DJUR.ku1 + 0.05, k.m.position.z + 0.02), [x, y] = skarm(pv), y2 = skarm(pv.clone().add(v3(0, 0.035, 0)))[1];
    h += klistermarke(t, { x, y, d: Math.min(200, Math.max(120, 1.6 * Math.abs(y - y2))), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); }
  return h;
}
// fix 14 (Sanna 10/12 3:28 "improve animation of water drops"): dropparna är droppformade (spetsen bakåt i flygriktningen, en vit glans),
// mindre och snabbare med tydligare tyngd (förut runda blåsor som klumpade ihop sig och svävade). Smulorna (orange) är kvar som prickar
const dropp = (x, y, R, rot, farg, op) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})" opacity="${op.toFixed(2)}">` +
  `<path d="M0 ${(-2.1 * R).toFixed(1)} C${(0.5 * R).toFixed(1)} ${(-1.2 * R).toFixed(1)} ${R.toFixed(1)} ${(-0.5 * R).toFixed(1)} ${R.toFixed(1)} 0 A${R.toFixed(1)} ${R.toFixed(1)} 0 0 1 ${(-R).toFixed(1)} 0 C${(-R).toFixed(1)} ${(-0.5 * R).toFixed(1)} ${(-0.5 * R).toFixed(1)} ${(-1.2 * R).toFixed(1)} 0 ${(-2.1 * R).toFixed(1)}Z" fill="${farg}" stroke="#FFFFFF" stroke-width="${Math.max(1.6, 0.28 * R).toFixed(1)}" stroke-linejoin="round"/>` +
  `<ellipse cx="${(-0.35 * R).toFixed(1)}" cy="${(-0.35 * R).toFixed(1)}" rx="${(0.22 * R).toFixed(1)}" ry="${(0.4 * R).toFixed(1)}" fill="#FFFFFF" opacity="0.8"/></g>`;
function droppar(t, t0, fran, mot, n, v, farg = '#6CB4E6', stor = 1, bred = 0.25, tung = 1.6) {   // vattendroppar i en båge (i #ov); fix 12: stor, bred; fix 14: tung
  let h = ''; const u = t - t0; if (u < 0 || u > 1.0) return '';
  let s0 = Math.floor(t0 * 997) % 991 + 5; const r = () => (s0 = (s0 * 9301 + 49297) % 233280) / 233280;
  const vatten = farg !== '#F08A2A';
  for (let i = 0; i < n; i++) { const vx = (mot + (r() - 0.5) * bred) * v, vy = (0.35 + r() * 0.3) * v, sk = 0.7 + r() * 0.5, sen = vatten ? r() * 0.12 : 0, uu = u - sen;
    const pos = uu => v3(fran.x + vx * uu, fran.y + vy * uu - tung * uu * uu, fran.z + 0.04); if (uu < 0) continue;
    const w = pos(uu); if (w.y < SIDA + 0.003) continue;
    const [x, sy] = skarm(w), sy2 = skarm(w.clone().add(v3(0, 0.005, 0)))[1], rad = Math.max(3, 1.3 * Math.abs(sy - sy2)) * sk * stor, op = 1 - mjuk((uu - 0.55) / 0.3);
    if (!vatten) { h += `<ellipse cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(rad * 1.2).toFixed(1)}" ry="${(rad * 1.45).toFixed(1)}" fill="${farg}" stroke="#FFFFFF" stroke-width="2.2" opacity="${op.toFixed(2)}"/>`; continue; }
    const [x2, y2] = skarm(pos(uu + 0.02)), rot = Math.atan2(sy - y2, x - x2) * 180 / PI + 90;
    h += dropp(x, sy, rad, rot, farg, op); }
  return h;
}
// ---- fix 12 (QA 9/12): dropparna på leoparden i närbilden efter skakningen: de flyger in från vänster, fastnar och rinner sakta ner ----
// fix 14 (Sanna 10/12 3:28): sex droppar (förut nio, som satt kvar som prickar till sidvändningen), droppformade, rinner ner och tonas bort efter ca 2 s
const BLOTD = [[-0.075, 0.27], [0.05, 0.29], [-0.02, 0.21], [0.085, 0.19], [-0.1, 0.16], [0.01, 0.32]];
function blotDroppar(t) {
  const a = BLOT - 0.12, b = a + 3.2; if (t < a || t > b || !leo.visible || F.fas) return '';
  let h = '';
  BLOTD.forEach(([dx, dy], i) => { const t0 = a + 0.035 * i, u = mjuk(k01((t - t0) / 0.2)); if (t < t0) return;
    const fall = k01((t - t0 - 0.5) / (1.4 + 0.3 * (i % 3))), ner = 0.05 * fall * fall, op = 1 - mjuk((t - t0 - 1.5 - 0.15 * (i % 3)) / 0.5);
    if (op <= 0.01) return;
    const w = v3(leo.position.x + dx - 0.12 * (1 - u), leo.position.y + dy + 0.04 * (1 - u) - ner, leo.position.z + 0.03);
    const [x, y] = skarm(w), r = Math.abs(skarm(w.clone().add(v3(0, 0.0055, 0)))[1] - y);
    h += dropp(x, y, r, 0, '#7EC3EE', op); });   // spetsen upp: droppen rinner nedåt
  return h;
}
// ---- fix 11 (Sanna 9/12 0:06 "maybe add a little butterfly for some visual interest"): en liten fjäril i krita på uppslag 1.
// fix 13 (Sanna 9/12 0:11 "make butterfly fly in to guide the eye and then maybe land on fence so its a bit more subtle in bg"):
// den fladdrar in från vänster till den tomma platsen (blicken dit kritan ska rita), och när kritan kommer flyger den till staketet
// och sätter sig: liten, stilla, vingarna öppnas och stängs långsamt. Borta vid klippet till leoparden (rad 08). Ritad i #ov
const STK1 = U.UPP[1].filter(k => k.h === 0.14).sort((a, b) => b.x - a.x)[0], FJ_SITTP = [STK1.x + 0.05, STK1.y + 0.14 + 0.004, STK1.z + 0.012];
const FJ = (() => { const S02 = S('02'), S03 = S('03'), S04 = S('04');
  // fix 14 (Sanna 10/12 0:08 "jagged cut just have butterfly fly past"): den fladdrar bara förbi, från vänster över den tomma platsen och
  // ut till höger, i den vida bilden innan kritan börjar; den sätter sig inte på staketet, och kameran glider in till stallet (förut ett klipp)
  return [[S02 + 2.0, -1.9, 0.52, 0.3], [S03 + 0.4, STALL1[0] + 0.02, 0.42, 0.05], [S04 - 0.1, 1.5, 0.5, 0.15]]; })();
const FJ_SITT = Infinity, FJ_SLUT = S('04');
function fjaril(t) {
  if (t < FJ[0][0] || t >= FJ_SLUT || F.fas || F.visad !== 1) return '';
  const i = FJ.findLastIndex(k => k[0] <= t), a = FJ[i], b = FJ[Math.min(i + 1, FJ.length - 1)], e = b === a ? 0 : mjuk((t - a[0]) / (b[0] - a[0]));
  const sitt = mjuk((t - FJ_SITT + 0.5) / 0.5), fri = 1 - sitt;   // sitter: inget fladder i banan, långsamma vingar, lite mindre
  const w = v3(lerp(a[1], b[1], e) + fri * (0.03 * Math.sin(t * 2.1) + 0.012 * Math.sin(t * 5.3)), lerp(a[2], b[2], e) + fri * (0.022 * Math.sin(t * 3.7) + 0.008 * Math.sin(t * 11)) + 0.05 * Math.sin(PI * e) * (b[2] < a[2] ? 0.6 : 0), lerp(a[3], b[3], e));
  const dx = lerp(a[1], b[1], Math.min(1, e + 0.02)) - lerp(a[1], b[1], e);
  const fl = lerp(0.25 + 0.75 * Math.abs(Math.cos(t * 2 * PI * 6.5)) ** 0.7, 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2 * PI * 0.45)) ** 1.5, sitt);
  return fjarilSvg(t, w, fri * (Math.max(-14, Math.min(14, dx * 4000)) + 6 * Math.sin(t * 2.3)), undefined, 1, fl, lerp(1, 0.8, sitt));
}
function fjarilSvg(t, w, tilt, farg = ['#FFC83D', '#FFB02E', '#F27BA0'], op = 1, fl = 0.25 + 0.75 * Math.abs(Math.cos(t * 2 * PI * 6.5)) ** 0.7, stor = 1) {
  const [x, y] = skarm(w), W = stor * Math.abs(skarm(w.clone().add(v3(0, 0.05, 0)))[1] - y);
  const vinge = s => `<g transform="scale(${(s * fl).toFixed(3)} 1)"><ellipse cx="${0.55 * W}" cy="${-0.28 * W}" rx="${0.55 * W}" ry="${0.48 * W}" transform="rotate(-22 ${0.55 * W} ${-0.28 * W})" FU/>
    <ellipse cx="${0.42 * W}" cy="${0.36 * W}" rx="${0.36 * W}" ry="${0.3 * W}" transform="rotate(20 ${0.42 * W} ${0.36 * W})" FL/><circle cx="${0.66 * W}" cy="${-0.36 * W}" r="${0.14 * W}" FP/><circle cx="${0.44 * W}" cy="${0.38 * W}" r="${0.1 * W}" FP/></g>`;
  const kropp = `<ellipse cx="0" cy="${0.05 * W}" rx="${0.11 * W}" ry="${0.5 * W}" FB/><path d="M0 ${-0.4 * W} q${-0.1 * W} ${-0.35 * W} ${-0.3 * W} ${-0.45 * W} M0 ${-0.4 * W} q${0.1 * W} ${-0.35 * W} ${0.3 * W} ${-0.45 * W}" fill="none" stroke="#4A3226" stroke-width="${(0.07 * W).toFixed(1)}" stroke-linecap="round"/>`;
  const form = vinge(-1) + vinge(1) + kropp, kant = `stroke="#FFFFFF" stroke-width="${(0.16 * W).toFixed(1)}" stroke-linejoin="round"`;
  const g = `<g opacity="${op.toFixed(2)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt.toFixed(1)})">`;
  return g + form.replace(/F[ULPB]\/>/g, `fill="#FFFFFF" ${kant}/>`) + '</g>' + g + form.replace(/FU\/>/g, `fill="${farg[0]}"/>`).replace(/FL\/>/g, `fill="${farg[1]}"/>`).replace(/FP\/>/g, `fill="${farg[2]}"/>`).replace(/FB\/>/g, 'fill="#4A3226"/>') + '</g>';
}
// ---- fix 12 (QA 9/12, "the world never moves"): lugnt liv på varje uppslag: en fjäril som fladdrar kring en plats (i bild i
// uppslagets vida bilder; borta i fix 13), glittret på dammen, några höstrån som rör sig vid balen och höstacken. Inget av det under "Hör du?" och
// gisspausen (HOR: tonas ut), så att det inte tar blicken från dörren
const HORRAD = new Set(['08h', '08v', '10', '11', '26', '27', '15e']);
const horK = t => [-0.6, -0.3, 0, 0.3, 0.6].reduce((n, o) => n + (HORRAD.has(rad(t + o).id) ? 0.2 : 0), 0);
// fix 13 (Sanna 9/12 0:31 "less butterflies", 1:24, 1:41, 2:35, 4:51 "remove butterfly they are too distracting"): fjärilarna som
// fladdrade på varje uppslag (fix 12) är borta. Kvar av livet: trädens svaj, molnen, glittret på dammen och höstråna
function glitter(t) {   // dammen: fyra små ljusa streck som tänds och släcks långsamt och glider lite
  if (F.fas || F.visad !== 3) return ''; let h = '';
  for (const [i, [dx, dz]] of [[-0.12, -0.02], [0.06, 0.04], [-0.02, -0.06], [0.13, -0.01]].entries()) {
    const u = (Math.sin(t * 1.1 + i * 1.7) + 1) / 2, w = v3(DAMM.x + dx + 0.015 * Math.sin(t * 0.4 + i), SIDA + 0.002, DAMM.z + dz), [x, y] = skarm(w), [x2] = skarm(v3(w.x + 0.03, w.y, w.z));
    h += `<line x1="${(x - (x2 - x) / 2).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + (x2 - x) / 2).toFixed(1)}" y2="${y.toFixed(1)}" stroke="#FFFFFF" stroke-width="${Math.max(2, (x2 - x) * 0.12).toFixed(1)}" stroke-linecap="round" opacity="${(0.15 + 0.6 * u).toFixed(2)}"/>`; }
  return h;
}
const STRAN = { 2: () => [BAL2.x, SIDA + 0.15, BAL2.z + 0.02, BALW], 4: () => [HOSTACK.x - 0.05, SIDA + 0.36, HOSTACK.z + 0.03, 0.4] };
function stran(t) {   // höstrån som lossnar, svävar lite och sjunker, tre i taget
  if (F.fas || !STRAN[F.visad]) return ''; const [bx, by, bz, bw] = STRAN[F.visad](), op0 = 1 - horK(t); if (op0 < 0.02) return ''; let h = '';
  for (let i = 0; i < 3; i++) { const T = 4.2, u = ((t + i * T / 3) % T) / T, n = Math.floor((t + i * T / 3) / T), xr = ((n * 7 + i * 3) % 10) / 10 - 0.5;
    const w = v3(bx + xr * bw * 0.8 + 0.03 * Math.sin(u * 2 * PI * 1.5), by + 0.05 * Math.sin(PI * u) - 0.02 * u, bz), [x, y] = skarm(w), [x2] = skarm(v3(w.x + 0.02, w.y, w.z)), l = x2 - x, a = 30 * Math.sin(u * 2 * PI + i), op = op0 * Math.sin(PI * u);
    h += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})" opacity="${op.toFixed(2)}"><line x1="${(-l / 2).toFixed(1)}" y1="0" x2="${(l / 2).toFixed(1)}" y2="0" stroke="#FFFFFF" stroke-width="${Math.max(3, l * 0.16).toFixed(1)}" stroke-linecap="round"/><line x1="${(-l / 2).toFixed(1)}" y1="0" x2="${(l / 2).toFixed(1)}" y2="0" stroke="#E8B64A" stroke-width="${Math.max(1.5, l * 0.09).toFixed(1)}" stroke-linecap="round"/></g>`; }
  return h;
}
const GLIMTAR = [[S15d + TT.ut[2] - 0.05, () => { const k = DJ.ku3_2.D.k.m.position; return v3(k.x, SIDA + 0.13, k.z + 0.02); }, 70], [S31 + HJ.ut[1] - 0.1, () => { const k = ASNA.D.k.m.position; return v3(k.x, SIDA + 0.3, k.z + 0.02); }, 90],   // fix 12: tittut och åsnan ute
  [STALL_KLAR - 0.4, () => v3(STALL1[0], SIDA + STALL1[2] * 0.62, STALL1[1] + 0.02), 120], [S('39') + 0.1, () => v3(STALL4[0], STALL4[2] * 0.82, STALL4[1] + 0.02), 110]];

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t);
  const RKV = raknaKamera(t);   // fix 12: räkningen (ersätter planens kamera medan den åker längs raden)
  STANGER = t >= STANG;
  const r = rad(t), vr = r.st.vand ? r : null, ny = r.st.upp;
  const u = vr ? t - vr.s - vr.v0 : -1, vfas = !vr || u < 0 || u >= RM.VANDL ? null : u < VT.ner ? 'ner' : u < VT.ner + VT.vand ? 'vand' : 'upp';
  const uu = uAv(u - VT.ner);
  F = { visad: vr && u < 0 ? ny - 1 : ny, fas: vfas, tl: u, u: uu, gammal: vr ? ny - 1 : 0, ny };
  TRYCK = [];
  BLAD.visible = BLAD_B.visible = vfas === 'vand';
  if (vfas === 'vand') { boj(BLAD, uu); const ton = 1 - mjuk((u - VT.ner - VT.vand + 0.3) / 0.3); BLAD.castShadow = ton > 0.999; BLAD_B.material.opacity = ton; BLAD.material.transparent = true; BLAD.material.opacity = ton; }
  U.BAK.forEach((k, i) => { const e = FALL.e(k, t), s = vfas ? F.ny : F.visad; placera(k, s, k.x, k.y, k.z, s !== 1, e);
    if (vfas) placera(BAK2[i], F.gammal, k.x, k.y, k.z, F.gammal !== 1, 1); else gom(BAK2[i]); });
  for (const [u_, ks] of Object.entries(U.UPP)) {
    const sida = +u_;
    ks.forEach(k => k.ute ? gom(k) : placera(k, sida, k.x, k.y, k.z, true, sida === 1 ? FALL.e(k, t) : sida === 4 ? FALL.e(k, t, 1) : 1));   // ute: korgen, som leoparden bär (korgen())
    if (!F.fas) { const hk = 1 - horK(t); for (const k of ks) if (k.svaj) k.m.rotation.z = hk * k.svaj[0] * (Math.sin(t * 2 * PI * k.svaj[1] + k.svaj[2]) + 0.3 * Math.sin(t * 2 * PI * 0.53 + 2 * k.svaj[2])); }   // fix 12
    for (const m of ks.plattor || []) placera(m.__k ??= plattKort(m), sida);
  }
  // stallet som kritan ritar, kattluckan, stallets dörrar
  const ST1 = t >= STALL_KLAR + 0.4;   // fix 9: när kritan är klar byts teckningen mot stallet med dörrar (samma bild)
  placera(U.STALL_1, 1, U.STALL_1.x, U.STALL_1.y, U.STALL_1.z, t >= STALL_KLAR - 0.05 && !ST1);
  placera(U.STALLOPPEN1, 1, U.STALLOPPEN1.x, U.STALLOPPEN1.y, U.STALLOPPEN1.z, ST1);
  for (const [d, k] of Object.entries(U.DORR1)) { const sx = 1 - 0.75 * dorr('1' + d, t); k.m.scale.x = sx; placera(k, 1, k.gang + (k.x - k.gang) * sx, k.y, k.z, ST1); }
  placera(RAM, 2); placera(LOCK, 2, LOCK.x, LOCK.y, LOCK.z); if (!F.fas && LOCK.m.visible) LOCK.m.rotation.x = -luckan(t);
  placera(U.STALLOPPEN, 4, U.STALLOPPEN.x, U.STALLOPPEN.y, U.STALLOPPEN.z, true, FALL.e(U.STALLOPPEN, t, 1));
  for (const [d, k] of Object.entries(U.DORR)) { const sx = 1 - 0.75 * dorr(d, t); k.m.scale.x = sx; placera(k, 4, k.gang + (k.x - k.gang) * sx, k.y, k.z, true, FALL.e(k, t, 1)); }
  // djuren
  for (const I of INST) {
    if (!I.syns(t)) { gom(I.D.k); continue; }
    const l = djurNu(I, t), D = I.D, fot = D.k.y + l.y, kl = I.klipp(t, l.x, l.z);
    if (Math.abs(l.x) - D.halv > MW / 2) { gom(I.D.k); continue; }   // fix 7: utanför boken syns inget djur (Sanna 9/12, 2:15)
    let kl2 = kl; if (Math.abs(l.x) + D.halv > MW / 2 - 0.01) kl2 = (kl || [[-BRED, BRED, -BRED, BRED]]).map(([a, b, c, d]) => [Math.max(a, -MW / 2 + 0.004), Math.min(b, MW / 2 - 0.004), c, d]).filter(([a, b]) => b > a);   // fix 8: klipps vid sidans kant (hästen springer ut över kanten)
    l.st.klipp = kl2 ? kl2.map(R => D.iRigg(R, l.x, fot, l.flip)) : null;
    D.rita(l.st); D.k.m.scale.x = l.flip; D.k.luft = l.y;
    placera(D.k, I.upp, l.x, fot, l.z, true, I.upp === 4 ? FALL.e(D.k, t, 1) : 1);
  }
  // leoparden
  const [lx, lz, gk, dir, fas] = lvag(t), ute = Math.abs(lx) > 1.55 || t < S('07'), utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { leo.position.set(lx, FIG.y, lz); vik(FIG, FALL.e(FIG, t, 1)); leo.position.y += leoHopp(t); leo.visible = !ute; }
  if (leo.visible) { let [f, p] = leoparden(t, leo.position, !utanfor && gk > 0.01 ? { k: gk, dir, fas } : 0);
    if (utanfor) { LIGG = 0; [f, p] = vinkHejda(f, p, t - STANG - UT_T.vink, UT_T.vinkD);
      const w = bump(STANG + UT_T.vink, STANG + UT_T.vink + UT_T.vinkD, t, 0.4); p.luta = (p.luta || 0) + 3 * w * Math.sin((t - STANG - UT_T.vink) * 2 * PI * 0.9); }
    L.rita(G, f, p);
    await FIG.textur(t); }
  pinnen(t); moroten(t); korgen(t);

  if (vfas === 'vand') tryckBladet();
  U.SOLMOLN.forEach((m, i) => { if (i < 3) { m.userData.x0 ??= m.position.x; m.position.x = m.userData.x0 + 0.07 * Math.sin(2 * PI * t / 150 + 1.7 * i) + 0.03 * Math.sin(2 * PI * t / 61 + i); }   // fix 12: molnen driver långsamt
    const s = !vr || u < VT.ner ? 1 : u < VT.ner + VT.vand ? 1 - mjuk((uu - 0.5) / 0.3) : reser((u - VT.ner - VT.vand - 0.05 - 0.09 * i) / 0.4);
    m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.01; });
  // kameran, kritan, krumelurerna, siffrorna, dropparna, glimtarna
  { const v = RKV || KAM.aktiv(t), k = LUCKFOKUS.reduce((m, [a, b]) => Math.max(m, bump(a - 0.2, b, t, 0.3)), 0);   // fix 16: skärpan på kattluckan
    DOF.fokus(k > 0.001 ? { ...v, mal: v.mal.clone().lerp(LUCKMITT, k), blur: v.blur * (1 - 0.6 * k) } : v); skarpZon(); }
  scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + krumelurer(t) + siffror(t) + fjaril(t) + glitter(t) + stran(t);   // fix 12: livet på uppslagen
  // fix 12 (QA 9/12): ett stort plask (en krona av droppar åt alla håll och ljusa stänk), och stora droppar när hunden skakar sig, åt båda hållen
  ov += droppar(t, PLASK_T, v3(P3[0], SIDA + 0.01, P3[2] + 0.02), 0, 22, 1.7, '#6CB4E6', 1.25, 0.8, 2.4) + droppar(t, PLASK_T + 0.04, v3(P3[0] + 0.02, SIDA + 0.01, P3[2] + 0.02), 0.1, 10, 1.35, '#9FD0F2', 1.0, 0.9, 2.4) + ringar(t);   // fix 14: mindre, snabbare
  if (t > SKAK && t < SKAK + 1.7) { const l = djurNu(H3, t), b = v3(l.x, SIDA + DJUR.hund * 0.7, l.z);
    ov += droppar(t, SKAK + 0.1, b, 0.6, 14, 1.25, '#6CB4E6', 1.0, 1.0, 2.2) + droppar(t, SKAK + 0.3, b, -0.5, 12, 1.15, '#6CB4E6', 1.0, 1.0, 2.2) + droppar(t, SKAK + 0.5, b, 0.6, 10, 1.2, '#9FD0F2', 0.9, 1.0, 2.2); }   // fix 14: mindre, snabbare, åt båda hållen
  ov += blotDroppar(t);
  for (const [t0, p, rr] of GLIMTAR) ov += glimt(t, t0, p(), rr);
  for (const [n, R0, m] of MATN) for (const b of m.bett) { const a = R0 + b, I = n === 'hast' ? HAST : ASNA; if (t < a || t > a + 1) continue;   // smulor vid varje bett
    const l = djurNu(I, t), D = I.D, w = D.varld([D.MUN[0], D.MUN[1] + (sankMat(n, a)?.[1] || 0)], l.x, D.k.y + l.y, l.flip); ov += droppar(t, a, w, 0.25, 5, 0.5, '#F08A2A'); }
  HOPP.forEach((t0, i) => { const I = DJ[HOPPN[i]]; ov += glimt(t, t0, v3(I.D.k.m.position.x, SIDA + I.D.h * 0.8, I.D.k.m.position.z), 50, 4, 26); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
U.VY.vandUt = () => [v3(0, 2.7, 3.3), v3(0, 0.45, -0.3), 34];
U.VY.halv1B = () => { const [p, m, f] = U.VY.halv1(); return [p.clone().lerp(m, 0.12), m.clone(), f]; };   // fix 7: rakt in, inte i sidled ("it looks like leo is sliding")
U.VY.alla = () => [v3(-0.06, 0.52, 2.4), v3(-0.06, 0.32, -0.05), 35];   // fix 11 (andra gången): målet 0,3, så att bokens kant och bordet inte tar en fjärdedel av bilden   // fix 11: katten i bild, mindre bokkant   // fix 7/8: räkningen, katterna till vänster och hästen vid höet syns
U.VY.luckaNara = () => { const [p, m, f] = U.VY.lucka(); return [p.clone().lerp(m, 0.22), m.clone().add(v3(0, 0.01, 0)), f]; };
U.VY.stallNara = () => { const [p, m, f] = U.VY.stall4(); return [p.clone().lerp(m, 0.22), m.clone().add(v3(0, 0.01, 0)), f]; };
// höstacken står nära uppslagets högra kant: liggvyerna tittar lite åt vänster, så att bildens högra kant hamnar på höstacken och himlen
// och aldrig når bokens kant eller rummet bakom (granskning 6a)
U.VY.liggNara = () => [v3(HO[0] + 0.02, 0.32, HO[1] + 1.0), v3(HO[0] - 0.12, 0.16, HO[1]), 31];
U.VY.ho = () => [v3(0.74, 0.36, 1.05), v3(0.58, 0.18, -0.05), 30];
// fix 9: uppslag 1 (stallet 0,75 vid x −0,25, hästen och korgen vid leoparden) och höbalen på uppslag 2
U.VY.gard = () => [v3(0.05, 0.46, 1.6), v3(0.05, 0.27, -0.12), 32];
U.VY.stall1N = () => [v3(-0.04, 0.42, 1.14), v3(-0.04, 0.27, STALL1[1]), 30];   // fix 12 (QA 9/12): leoparden och svansen hela i bild, stallet helt      // fix 11: leoparden hel till höger om stallet (förut x = stallet, hon skars av)
U.VY.stall1Nara = () => { const [p, m, f] = U.VY.stall1N(); return [p.clone().lerp(m, 0.05), m.clone().add(v3(0, 0.005, 0)), f]; };   // fix 12: 0,05 (förut 0,1), svansen kvar i bild
U.VY.hast1 = () => [v3(-0.22, 0.4, 1.45), v3(-0.22, 0.22, -0.1), 32];   // fix 11: vidare, stallet och leoparden hela
U.VY.mata1 = () => [v3(-0.1, 0.34, 1.2), v3(-0.1, 0.21, 0.1), 30];   // fix 11: leoparden står 0,12 längre åt höger
U.VY.nara2 = () => [v3(L2[0] + 0.02, 0.33, L2[1] + 0.53), v3(L2[0] + 0.02, 0.27, L2[1] - 0.02), 28];   // fix 10: leopardens ansikte på uppslag 2 (som nara3)
U.VY.saknas = () => [v3(0.4, 0.44, 1.7), v3(0.4, 0.2, -0.08), 34];   // fix 11: leoparden, höbalen, katten och två kattungar: man ser att den svarta saknas
U.VY.gomma = () => [v3(0.15, 0.24, 0.85), v3(0.15, 0.165, -0.2), 15];   // fix 12 (andra gången): längre bort med smalare vinkel: balen i mitten med plats ovanför för ledtråden och till vänster för tittut, katten utanför   // fix 12 (QA 9/12): närmare, balen i mitten, varken leopardens svans eller katten i kanten      // fix 11 (andra gången): höbalen i mitten, leoparden utanför bild (hel i bild tog över gisspausen)   // fix 11: leoparden hel i bild (förut halv i vänsterkanten)
// fix 12 (QA 9/12): tredje kastet: dammen hel och pinnens båge i bild (trag), dammen nära för landningen och hunden (damm), leoparden blöt (naraBlot)
U.VY.trag = () => [v3(-0.22, 0.4, 1.34), v3(-0.22, 0.19, 0.0), 32];   // fix 12: hunden hel i bild vid leoparden
U.VY.damm = () => [v3(-0.63, 0.27, 0.78), v3(-0.63, 0.09, -0.05), 30];
U.VY.blot = () => [v3(-0.29, 0.3, 1.1), v3(-0.29, 0.24, 0.15), 28];   // fix 12: leoparden och hunden hela (närbilden skar hunden och korgen)
// fix 12 (QA 9/12, utsnitt): ingen halv figur i kanten i en stillastående bild, och de långa inställningarna bryts
U.VY.mataNara = () => [v3(-0.03, 0.38, 0.88), v3(-0.03, 0.33, 0.15), 30];
U.VY.mata = () => [v3(0.19, 0.35, 1.3), v3(0.19, 0.21, 0.1), 30];   // fix 16 (QA 10/12 4:29): hunden i mitten (P4.HM) hel i bild, inte halv i kanten (förut x 0,3, z 1,2)   // fix 16 (QA 10/12 1:00): lite längre ut och högre, hästens öron i bild   // hästens huvud och leoparden nära vid tuggorna och "Vad säger hästen?"
U.VY.mata1H = () => { const [p, m, f] = U.VY.mata1(), up = v3(0, 0.02, 0); return [p.add(up), m.add(up), f]; };   // QA 26/12: hästens öron i bild på rad 08n
U.VY.mata1B = () => { const [p, m, f] = U.VY.mata1H(); return [p.clone().lerp(m, 0.04), m.clone(), f]; };
U.VY.kattungarNara = () => [v3(0.95, 0.17, 0.85), v3(0.95, 0.13, 0.15), 21];   // de tre kattungarna nära (15a, 15b), katten utanför
U.VY.hund = () => [v3(-0.06, 0.32, 1.15), v3(-0.06, 0.25, 0.25), 30];   // leoparden, korgen och hunden hela (förut x 0,12, korgen och hatten skars)
U.VY.nara3 = () => [v3(-0.03, 0.28, 0.93), v3(-0.03, 0.238, 0.22), 30];   // fix 13 (Sanna 9/12 3:08 "too close"): leoparden nästan hel (ca 90 % av bildhöjden) med pinnen, korgen i tassen och hundens ansikte hela; förut 190 %, ansiktet kapat vid munnen
U.VY.pinne = () => [v3(0.09, 0.36, 1.45), v3(0.09, 0.22, 0.3), 30];   // kritan ritar till höger om hunden: pinnen hel, leoparden, korgen och hunden hela
for (const [i, P] of [P1, P2].entries()) U.VY['hamta' + (i + 1)] = () => { const x = P[0] + HMX - 0.02; return [v3(x, 0.2, P[2] + 0.58), v3(x, 0.14, P[2]), 30]; };   // hunden tar pinnen, leoparden utanför
U.VY.asna = () => { const x = dorrX(STALL4, 800) + 0.02; return [v3(x - 0.04, 0.42, 0.68), v3(x - 0.04, 0.36, -0.3), 30]; };   // åsnan mitt i bild, inte i övre kanten, hunden hel
U.VY['hej-katter'] = () => [v3(-0.72, 0.33, 1.3), v3(-0.72, 0.15, 0.3), 30];   // alla fyra hela
U.VY['hej-stall'] = () => [v3(-0.62, 0.55, 0.9), v3(-0.62, 0.44, -0.32), 30];   // stallets övre del, inga huvuden i nederkanten
U.VY['hej-hund'] = () => [v3(-0.12, 0.17, 0.63), v3(-0.12, 0.15, 0.3), 30];   // bara hunden
U.VY.leo4 = () => [v3(0.62, 0.36, 1.55), v3(0.62, 0.25, 0.2), 30];   // leoparden vinkar mellan åsnan och hästen, alla tre hela (förut två halva huvuden)
U.VY.hastKom = () => [v3(0.66, 0.38, 1.5), v3(0.66, 0.22, 0.0), 30];   // fix 9: hästen in från höger till höstacken, leoparden och korgen i bild, inte bokens kant
// shortsen i helskärm (bara ?short): vad som står mitt i den stående bilden, se sikte i uppslag.js. Klippen: avsnitt/gor-shorts-ur-srt.py
markUt(scen, MW, MD, ['#7CCB4E', '#A2DE72', '#5DB040']);   // gräset över bokens kant, bara i ?short
const SIKTE = [[91.6,0.6,1.2], [98,0.62,1.3], [101,0.62,1.3], [101.7,0.66,1.2], [102.7,0.66,1.2], [103.7,0.5,1.6,0.05], [106.7,0.5,1.6,0.05], [107.7,0.465,1.8,0.05], [111.7,0.465,1.85,0.05], [112.7,0.475,1.95,0.05], [113.7,0.5,2,0.05], [114.7,0.77,1.8,0.08], [121,0.77,1.8,0.08], [122,0.48,3.1,0.05], [167.1,0.575,1.3,0.08], [169.3,0.575,1.3,0.08], [170.1,0.575,1.35,0.08], [171.04,0.655,2.5,0.04], [174.1,0.655,2.5,0.04], [175.1,0.605,2.25,0.04], [179.6,0.605,2.25,0.04], [181.2,0.63,2.8,0.05], [186.4,0.63,2.8,0.05], [187.9,0.425,1.7,0.04], [190.5,0.425,1.7,0.04], [190.7,0.52,2.95,0.04]];
const KAM = kamera(cam, U.VY, { fovGlid: true, sikte: SIKTE, lyft: () => 0, blur: n => /nara|Nara/.test(n) ? 0.008 : /halv|hund|katt|lek|pinne|trag|asna|hast|leo4|ho|hej|lucka|koja|stall4|mata/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '03': [0, 1.6], '04': [0, 1.0], '07': [0.2, 1.2], '12': [0.1, 1.0], '13': [0.1, 1.0], '15e': [0, 1.2], '18a': [0, 0.8], '19': [0.05, 1.2], '33': [0.2, 1.0], '35': [0, 1.0], '36': [0, 1.0], '38': [0, 1.2], '39': [0, 1.4], '40': [0, 1.4], '41': [0, 1.4], '42': [0, 1.4] };   // fix 16 (QA 10/12): lugnare glid mellan hej då-bilderna (förut 0,9–1,0)
// QA 26/12: förslagen till Sanna, bara med ?forslag=1,2 … (före/efter-klippen); de som väljs blir vanliga vyer
const FORSLAG = new Set((new URLSearchParams(location.search).get('forslag') || '').split(','));
if (FORSLAG.has('1')) U.VY.stall1 = () => [v3(STALL1[0] + 0.03, 0.56, 1.72), v3(STALL1[0] + 0.03, 0.43, STALL1[1]), 37];
if (FORSLAG.has('2')) U.VY['hej-katter'] = () => [v3(-0.72, 0.25, 1.2), v3(-0.72, 0.185, 0.3), 28];
if (FORSLAG.has('5')) U.VY.alla = () => [v3(-0.03, 0.5, 2.2), v3(-0.03, 0.36, -0.05), 35];
let forra = '';
const G0 = v3(0, SIDA, 0);
for (const r of RAD) {
  const namn = r.st.vy, key = namn + ':' + r.st.upp;
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in:1'; continue; }
  if (r.id === '02') continue;
  if (r.id === '44') {   // 075:s slut: pärmen slår igen, kameran sänks till bordet framför boken, leoparden skuttar in och vinkar, kritirisen
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P = [0, 0, UTZ], mal = v3(0, 0.19, UTZ), L1_ = lage(v3(0, 0.245, UTZ + 0.95), mal, P), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + SLUTET.ut, fran: f.till, till: f.till, rorelse: 'hold' }); KAM.platser.pUt = P;
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P), till: L1_, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1_, till: skjut(L1_), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  if (namn === 'vand') { const v = r.s + r.v0;
    if (r.id === 'v1') glid(r.s, 1.5, 'vand', G0); else vy(r.s, 'vand', G0);   // fix 13 (Sanna 9/12 1:16 "a bit jagged cut"): från närbilden på hästen och leoparden glider kameran ut till uppslaget (förut ett klipp rakt bakåt i samma axel)
    glid(v - 0.3, 0.7, 'vandUt', G0); glid(v + VT.ner + VT.vand + 0.05, 0.8, 'vand', G0); forra = key; continue; }
  // kasten: klipp till 'kast' när hunden springer efter, och till närbilden när den tar pinnen (där byter hunden håll)
  // fix 12: när hunden tar pinnen klipp till närbilden på hunden (hamta), som följer den tillbaka till leoparden
  if (r.id === '22') { vy(r.s, 'kast', G0); vy(r.s + KAST.tar + 0.1, 'hamta1', G0); glid(r.s + KAST.tillbaka[0], KAST.tillbaka[1] - KAST.tillbaka[0], 'hund', G0); forra = 'hund:3'; continue; }
  if (r.id === '23') { vy(r.s + K23, 'kast', G0);   // QA 26/12: hon tar pinnen i den nära bilden, klippet när kastet börjar (där hunden byter håll)
    vy(r.s + K23 + KAST.tar + 0.1, 'hamta2', G0); glid(r.s + K23 + KAST.tillbaka[0], KAST.tillbaka[1] - KAST.tillbaka[0], 'hund', G0); forra = 'hund:3'; continue; }
  if (r.id === '08') { vy(r.s, 'halv1', G0); glid(r.s + 0.5, r.d - 0.6, 'halv1B', G0); forra = key; continue; }   // fix 10
  if (r.id === '24') { vy(r.s, 'trag', G0); vy(r.s + RM.PLASKT.T.land - RM.PLASKT.dammen, 'damm', G0); vy(r.s + RM.PLASKT.T.blot, 'blot', G0); forra = 'blot:3'; continue; }   // fix 12
  if (r.id === '15d') { if (FORSLAG.has('3')) vy(r.s + RM.TITTUT.glid, 'saknas', G0); else glid(r.s + RM.TITTUT.glid, 1.0, 'saknas', G0); forra = 'saknas:2'; continue; }   // fix 12: ut så att syskonen och leoparden syns när de skuttar
  if (r.id === '15c') { vy(r.s, 'nara2', G0); glid(r.s + RM.GOMMA.ut, 1.0, 'saknas', G0); forra = 'saknas:2'; continue; }   // fix 11 (Sanna 9/12 2:18 "zoom out when commenting its borta")
  if (r.id === '08n') { vy(r.s, 'mata1H', G0); glid(r.s + 0.5, r.d - 1.3, 'mata1B', G0); forra = key; continue; }   // fix 12: hästen hel (halvbilden skar hästens ansikte)
  if (r.id === '28m') { glid(r.s + RM.MATA.hast.nos[0] - 1.0, 0.9, 'mataNara', G0); forra = 'mataNara:1'; continue; }   // fix 12: närmare vid tuggorna
  if (r.id === '28s') { glid(r.s + 0.2, 1.0, 'mata1', G0); forra = 'mata1:1'; continue; }   // fix 12: ut igen, hästen hel
  if (r.id === '15a') { vy(r.s, 'kattungarNara', G0); forra = 'kattungarNara:2'; continue; }   // fix 12: kattungarna nära när de mjauar och skuttar
  if (r.id === '15b') continue;
  if (r.id === '10') { vy(r.s, 'lucka', G0); glid(r.s + 0.6, RR['11'].s + RR['11'].d - r.s - 0.9, 'luckaNara', G0); forra = 'luckaNara:2'; continue; }
  if (r.id === '11') continue;
  if (r.id === '08h') { vy(r.s, 'stall1N', G0); glid(r.s + 0.6, RR['08v'].s + RR['08v'].d - r.s - 0.9, 'stall1Nara', G0); forra = 'stall1Nara:1'; continue; }
  if (r.id === '08v') continue;
  if (r.id === '26') { vy(r.s, 'stall4', G0); glid(r.s + 0.6, RR['27'].s + RR['27'].d - r.s - 0.9, 'stallNara', G0); forra = 'stallNara:4'; continue; }
  if (r.id === '27') continue;
  // fix 8 (Sanna 9/12 "make camera follow horse"): kameran följer hästen ut till korgen (rad 28) och till höet (rad 28m)
  if (r.id === '28') { vy(r.s, 'hast1', G0); glid(r.s + HU[0] + 0.3, HU[1] - HU[0] + 0.3, 'mata1', G0); forra = 'mata1:1'; continue; }
  if (r.id === '31') { vy(r.s, 'asnaUt', G0); forra = 'asnaUt:4'; continue; }
  // fix 13: det nya slutet (rad 35 och 38, 8,5 s) står kvar i räkningens helbild 'alla', där alla sju djuren är hela
  // (förut vyn 'uppslag', som skar katten i vänsterkanten; en glidning ut visade för mycket av bordet)
  if (r.id === '35' || r.id === '38') continue;
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, G0); else vy(r.s, namn, G0);
}

// QA (fix 8): figurernas rutor i bild (px i 1920 × 1080) för överlappskollen, verktyg i ljud/fix8/overlapp.mjs
window.QA_SCEN = scen; window.QA_RUTOR = () => { const W = 1920, H = 1080, px = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }, R = [];
  const ruta = (n, x, y0, y1, z, hw, djup) => { const P = [px(v3(x - hw, y0, z)), px(v3(x + hw, y0, z)), px(v3(x - hw, y1, z)), px(v3(x + hw, y1, z))];
    R.push({ n, z: djup, x0: Math.min(...P.map(p => p[0])), x1: Math.max(...P.map(p => p[0])), y0: Math.min(...P.map(p => p[1])), y1: Math.max(...P.map(p => p[1])) }); };
  for (const I of INST) { const k = I.D.k; if (!k.m.visible) continue; ruta(I.namn, k.m.position.x, k.m.position.y + 0.012 * I.D.h, k.m.position.y + I.D.h, k.m.position.z, I.D.halv * 0.9, k.m.position.z); }
  if (leo.visible) ruta('leo', leo.position.x, leo.position.y, leo.position.y + 0.3, leo.position.z, 0.1, leo.position.z);
  return R; };

// ---- ljudet ----
const VOL = f => /(glitter|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : /spinn/.test(f) ? 1.1 : 1.0;
// fix 22: Sannas hästljud (12/12), avklippta efter rörelsen: går ut ur stallet (trav-3), äter moroten (hast-ater-1, krasen på tuggorna),
// travar in på uppslag 4 (trav-2)
const EFF = 'assets/ljud/effekter/', HASTLJUD = [
  { t: S28 + HU[0], fil: EFF + 'trav/trav-3.m4a', vol: 0.6, langd: HU[1] - HU[0] + 0.1, fade: 0.25 },
  { t: S28m + MA.hast.bett[0] - 0.93, fil: EFF + 'hast-ater/hast-ater-1.m4a', vol: 1.3, langd: 3.55, fadeIn: 0.5, fade: 0.3 },
  { t: S33 + RM.ANKOMST.in[0], fil: EFF + 'trav/trav-2.m4a', vol: 0.7, langd: RM.ANKOMST.in[1] - RM.ANKOMST.in[0] + 0.1, fade: 0.25 }];
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT, extra: HASTLJUD });
