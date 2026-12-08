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
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, PARM, SLUTET, fallning, figurKort, renaOgon, vink, kritan,
  ljuset, djupskarpa, kamera, starta, mark, mat, lage, fran3, paZ, skjut } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, MW, MD, DJUR, PINNDRAG, LEO1, LAD2, KOJA3, STALL1, STALL4, VAND_Z, LUCKAX, LUCKHAL, LUCKGANG, KOJHAL, DORRHAL, DORRMITT, byggUppslaget } from '../../storyboard/uppslaget.js';

// ingen line boil, inget rörligt kritkorn: kritans linje och klistermärkena får sitt korn utan tid (kritan-ritar.js: "utan t står kornet still")
{ const rb = window.ritBana; window.ritBana = (d, k, o = {}) => rb(d, k, { ...o, t: 0 }); }

const RM = await import('../../storyboard/rader.mjs');
const RD = rader(RM), { RAD, RR, S, MAL, LN, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L;
const M = (id, rid = id) => MAL(id, N(rid)), slut = id => S(id) + RR[id].d;
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const PI = Math.PI, GR = PI / 180;

// ---- korten: förskjutningen till kontaktskuggan, så att skuggan följer med när ett kort flyttas ----
const alla = [...U.BAK, ...Object.values(U.UPP).flat(), U.STALL_1, ...Object.values(U.LUCKOR), U.STALL_4, U.STALLOPPEN, ...Object.values(U.DORR), U.PINNE];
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
  if (k.flik) { k.flik.visible = e > 0.6 && (k.luft || 0) < 0.03; k.flik.position.set(x + (k.fdx || 0), SIDA + 0.0009, z + (k.fdz || 0)); }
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
  return sida === F.visad ? sta(k, x, y, z, e) : gom(k);
}

// ---- djurens riggar (075:s djurRigg): delarna i lagerordning på en duk, varje bildruta. Klipp: rektanglar i riggens px, unionen ritas ----
const RIGG = { katt: 'katt-fyra/katt', ku1: 'kattunge-fyra/kattunge', ku2: 'kattunge-gra-fyra/kattunge-gra', ku3: 'kattunge-svartvit-fyra/kattunge-svartvit',
  hund: 'hund-fyra/hund', hast: 'hast-fyra/hast', asna: 'asna-fyra/asna' };
async function djurRigg(n) {
  const h = DJUR[n], mapp = RQ + RIGG[n].split('/')[0] + '/', rig = await (await fetch(RQ + RIGG[n] + '-rigg.json')).json(), fil = d => mapp + (d === 'body' ? rig.kropp : rig.delar[d].fil);
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(fil(d))])));
  const c0 = duk(rig.storlek, rig.storlek), q0 = c0.getContext('2d'); for (const d of rig.lager) q0.drawImage(IM[d], 0, 0);
  const R = ruta(c0), PX = 90, PT = 110, C = duk(R.w + 2 * PX, R.h + PT), q = C.getContext('2d'), T = tex(C);
  const hc = h * C.height / R.h, k = forbered(U.kort(T, hc, 0, 0, { y: SIDA - 0.012 * h }));
  const fx = R.ox + R.w / 2, fy = R.oy + R.h, s = hc / C.height, ox = PX - R.ox, oy = PT - R.oy, P = rig.delar;
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga], HV = P.huvud.vridpunkt, MUN = rig.mun || [ogon[0][0] - 10, ogon[0][1] + 70, 30];
  const vrid = (p, g) => { q.translate(p[0], p[1]); q.rotate(g * GR); q.translate(-p[0], -p[1]); };
  function huvud(st) {
    q.save(); q.translate(0, st.ned); vrid(HV, st.hg);
    for (const d of rig.lager.filter(d => d.startsWith('ora'))) { q.save(); vrid(P[d].vridpunkt, st.oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [kx, ky, r] of rig.kinder || []) { const g = q.createRadialGradient(kx, ky, 0, kx, ky, r); g.addColorStop(0, rig.kind_farg + 'AA'); g.addColorStop(0.6, rig.kind_farg + '66'); g.addColorStop(1, rig.kind_farg + '00'); q.fillStyle = g; q.beginPath(); q.ellipse(kx, ky, r, r * 0.78, 0, 0, 7); q.fill(); }
    for (const [ex, ey, r] of ogon) { q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(ex, ey, r, Math.max(1.5, r * 1.12 * st.bl), 0, 0, 7); q.fill();
      if (st.bl > 0.5) { q.fillStyle = 'rgba(255,255,255,0.85)'; q.beginPath(); q.arc(ex - r * 0.35, ey - r * 0.4, r * 0.32, 0, 7); q.fill(); } }
    if (rig.mun) { const [mx, my, w0] = MUN, o = st.mu * 26, le = 6 + st.gl * 10, w = w0 * (1 + 0.25 * st.mu);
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
    let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { huvud(st); klar = true; } continue; }
      q.save();
      if (d.startsWith('ben')) { const nr = +d.slice(4), par = (nr === 1 || nr === 4) ? 1 : 0; q.translate(st.bx ? st.bx[par ? 0 : 1] : 0, -26 * (par ? st.ben[0] : st.ben[1])); }
      else if (d === 'svans') vrid(P[d].vridpunkt, st.svans);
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

// ---- ljuset, skärpan, kritan ----
ljuset(scen);
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- tiderna ----
const VT = RM.VANDT, V0 = v => RR[v].v0, IN = v => S(v) + V0(v) + RM.VANDL + 0.1;
const STALL_KLAR = S('06') + 0.5, KAST = RM.KAST, LAGG = RM.LAGG;
const L1 = LEO1, L2 = [-0.2, 0.18], L3 = [-0.12, 0.22], L4 = [0.5, 0.24], HO = [0.78, 0.04];   // leopardens platser (rader.mjs)
const ENTRE = 2.4, LAGP = HO;

// ---- djuren: rörelser som vägar ----
// En instans per djur och uppslag (katten och kattungarna på 2 och 4, hunden på 3 och 4). vag: [start, slut, punkter [[x, lyft, z] …], typ]
// typ: 'ga' (benen), 'trav' (snabbare steg), 'hopp' (en båge), 'smyg' (glider, inga steg: kikar fram i ett hål). hall: [[t, flip]].
// klipp(t, x, z): världens rektanglar [x0, x1, y0, y1] där djuret syns (hålet och det som redan är ute), eller null.
const DJ = {}, INST = [];
async function inst(namn, n, upp, fran, o = {}) { const D = await djurRigg(n); const I = { namn, n, upp, D, vag: [], hall: [[-1, o.flip ?? 1]], fran, fas: o.fas ?? INST.length * 1.3, syns: o.syns || (() => true), klipp: o.klipp || (() => null), mod: o.mod || null }; INST.push(I); DJ[namn] = I; return I; }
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
      return { p, u, e, typ, steg: Math.max(2, 2 * Math.round(L0 / (typ === 'trav' ? 0.09 : 0.06))), langd: L0, a, b }; }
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
function stall0(t, fas) { return { ben: [0, 0], ned: 0, hg: 2 * Math.sin(t * 0.9 + fas), oron: [2 * Math.sin(t * 4.4 + fas), -2 * Math.sin(t * 4.1 + fas)], svans: 4 * Math.sin(t * 5 + fas),
  bl: [0, 1.7].reduce((m, o) => Math.min(m, 1 - 0.9 * Math.sin(PI * k01(((t + fas + o) % 4.1) / 0.16))), 1), mu: 0, gl: 0, sq: 0, luta: 0, andas: 0.012 * Math.sin(t * 2 * PI / 2.8 + fas) }; }
function ga(st, u, steg = 4, trav = false) {   // 075 fix 7: benen i diagonala par, kroppen gungar, huvudet nickar med stegen
  const fas = PI * steg * u, fart = u > 0 && u < 1 ? Math.sin(PI * u) : 0, A = Math.max(0, Math.sin(fas)) ** 2, B = Math.max(0, -Math.sin(fas)) ** 2, sv = 13 * Math.cos(fas) * Math.min(1, 2.5 * fart);
  return { ...st, ben: [A, B], bx: [sv, -sv], luta: -2 * fart + 1.4 * Math.sin(2 * fas) * fart, hg: st.hg + (trav ? 5 : 3.5) * Math.sin(2 * fas + 0.6) * fart, svans: st.svans + 6 * fart * Math.sin(fas),
    sq: st.sq - 0.012 * Math.abs(Math.cos(fas)) * fart, gupp: (trav ? 9 : 6) * (A + B), andas: 0 };
}
const nicka = (st, t, t0) => { const nk = bump(t0 - 0.1, t0 + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk); };
const hoppa = (st, t, t0, h, o) => { const g = glad(t, t0, h); o.y += g.y; st.sq += g.sq; st.gl = Math.max(st.gl, g.gl); };

// munnen följer ljudets styrka (munljud.json) varje gång djurets ljud spelas, som 075 fix 6
const MUNL = await (await fetch(new URL('./munljud.json', import.meta.url))).json();
const MUNRE = { katt: /^mjau/, ku: /^pip-mjau\//, hund: /^vov/, hast: /^gnagg\//, asna: /^i-a\// };
const MUNT = Object.fromEntries(Object.entries(MUNRE).map(([n, re]) => [n, RAD.flatMap(r => (r.ljud || []).filter(([f]) => re.test(f) && MUNL.env[f]).map(([f, o]) => [r.s + o, MUNL.env[f]]))]));
function munLjud(n, t) {
  let m = 0;
  for (const [a, e] of MUNT[n]) { const i = (t - a) * MUNL.hz; if (i < -1 || i > e.length) continue;
    const j = Math.floor(i), v = k => e[Math.max(0, Math.min(e.length - 1, k))] ?? 0; m = Math.max(m, (v(j - 1) + 2 * v(j) + v(j + 1)) / 4 * (i < 0 || i >= e.length ? 0.5 : 1)); }
  return m;
}

// ---- hålen i världen (y över sidan) ----
const LADFOT = U.LAD_2.m.position.y, KOJFOT = U.KOJA.m.position.y, STALLFOT = U.STALLOPPEN.m.position.y;
const HAL_L = [LUCKHAL[0], LUCKHAL[1], LADFOT + LUCKHAL[2], LADFOT + LUCKHAL[3]], HAL_K = [KOJHAL[0], KOJHAL[1], KOJFOT + KOJHAL[2], KOJFOT + KOJHAL[3]];
const LYFT_L = LADFOT + LUCKHAL[2] - SIDA;   // kattluckans tröskel över marken
const Z_LAD = LAD2[1] + 0.008, Z_KOJ = KOJA3[1] + 0.006, Z_STALL = STALL4[1] + 0.02;
const BRED = 9;   // "allt" i en riktning
const VANSTER_OM = x => [-BRED, x, -BRED, BRED], HOGER_OM = x => [x, BRED, -BRED, BRED];
// stallets dörröppningar: det öppna dörrbladet (förkortat vid gångjärnet, som i storyboarden) täcker sin del av hålet
const DORRTID = { vo: [], vn: [], ho: [], hn: [] };   // [start, slut, från, till] öppning 0–1
const dorr = (d, t) => DORRTID[d].reduce((o, [a, b, v0, v1]) => t < a ? o : t > b ? v1 : lerp(v0, v1, mjuk((t - a) / (b - a))), 0);
function stallHal(d, t) {   // d 'v' (gångjärn till vänster) eller 'h': [övre, nedre] öppningens synliga del; en stängd halvdörr ger ingen
  const [x0, x1, y0, y1] = DORRHAL[d], R = [];
  for (const [del, ya, yb] of [['o', DORRMITT, y1], ['n', y0, DORRMITT]]) { const o = dorr(d + del, t); if (o < 0.02) continue;
    const blad = (x1 - x0) * (1 - 0.75 * o); R.push(d === 'v' ? [x0 + blad, x1, STALLFOT + ya, STALLFOT + yb] : [x0, x1 - blad, STALLFOT + ya, STALLFOT + yb]); }
  return R;
}

// ---- djurens vägar per uppslag ----
const S12 = S('12'), S13 = S('13'), S14 = S('14'), S15 = S('15'), S17 = S('17'), S22 = S('22'), S23 = S('23'), S24 = S('24');
const K23 = 0.3 + L_('27') + 0.6;   // rad 23: kastet börjar här (rader.mjs)
const LMID = (LUCKHAL[0] + LUCKHAL[1]) / 2, KMID = (KOJHAL[0] + KOJHAL[1]) / 2;
// uppslag 2: katten och kattungarna ut genom kattluckan. Inne i hålet: foten på tröskeln, huvudet i hålet
const KATTER2 = { katt: [0.55, 0.0], ku1: [0.76, 0.14], ku2: [0.92, 0.2], ku3: [1.08, 0.12] };
const iLuckan = (I, t, x, z, ut0) => z > Z_LAD + 0.025 ? null : t < ut0 ? [HAL_L] : [HAL_L, VANSTER_OM(HAL_L[0])];
{ const K = await inst('katt2', 'katt', 2, [LMID + 0.2, LYFT_L, Z_LAD], { syns: t => t > S12 + 0.35, klipp: (t, x, z) => iLuckan(null, t, x, z, S12 + 0.8) });
  const x0 = LMID - K.D.hx;
  vag(K, S12 + 0.35, S12 + 0.8, [[x0 + 0.12, LYFT_L, Z_LAD], [x0, LYFT_L, Z_LAD]], 'smyg');
  vag(K, S12 + 0.8, S12 + 1.6, [[x0, LYFT_L, Z_LAD], [x0 - 0.06, LYFT_L * 0.6, Z_LAD + 0.08], [...KATTER2.katt.slice(0, 1), 0, KATTER2.katt[1]]], 'hopp');
  vag(K, S15, S15 + 1.0, [[KATTER2.katt[0], 0, KATTER2.katt[1]], [0.4, 0, 0.02]]); }
const KU_UT = { ku1: [S13 + 1.15, S13 + 1.3, S13 + 1.85, [0.84, 0.0]], ku2: [S14 + 0.25, S14 + 0.4, S14 + 0.95, KATTER2.ku2], ku3: [S14 + 0.95, S14 + 1.05, S14 + 1.55, KATTER2.ku3] };
for (const [n, [p0, p1, p2, mal]] of Object.entries(KU_UT)) {
  const K = await inst(n + '_2', n, 2, [LMID + 0.15, LYFT_L, Z_LAD], { syns: t => t > p0, klipp: (t, x, z) => iLuckan(null, t, x, z, p1) }), x0 = LMID - K.D.hx;
  vag(K, p0, p1, [[x0 + 0.08, LYFT_L, Z_LAD], [x0, LYFT_L, Z_LAD]], 'smyg');
  vag(K, p1, p2, [[x0, LYFT_L, Z_LAD], [lerp(x0, mal[0], 0.5), LYFT_L + 0.03, lerp(Z_LAD, mal[1], 0.5)], [mal[0], 0, mal[1]]], 'hopp');
}
vag(DJ.ku1_2, S14, S14 + 0.55, [[0.84, 0.0], KATTER2.ku1]);
// rad 15: kattungen springer till leopardens svans, hukar (ansats) och hoppar upp med tassarna på svansspetsen
const SVANS2 = [L2[0] + 0.22, 0.03, L2[1] + 0.03];
vag(DJ.ku1_2, S15, S15 + 0.8, [KATTER2.ku1, [SVANS2[0] + 0.1, SVANS2[2]]], 'trav');
vag(DJ.ku1_2, S15 + 1.05, S15 + 1.45, [[SVANS2[0] + 0.1, 0, SVANS2[2]], [SVANS2[0] + 0.05, 0.07, SVANS2[2]], SVANS2], 'hopp');
vag(DJ.ku1_2, S('v2') + 0.15, S('v2') + 0.6, [SVANS2, [SVANS2[0] + 0.06, 0.05, SVANS2[2] + 0.02], [SVANS2[0] + 0.1, 0, SVANS2[2] + 0.04]], 'hopp');   // hoppar ner när leoparden går
vag(DJ.ku2_2, S15 + 0.2, S15 + 1.2, [KATTER2.ku2, [0.62, 0.15]]);
vag(DJ.ku3_2, S15 + 0.3, S15 + 1.3, [KATTER2.ku3, [0.78, 0.1]]);

// uppslag 3: hunden ur hundkojan, leken med pinnen, plasket i tråget
const H3 = await inst('hund3', 'hund', 3, [KMID + 0.2, 0, Z_KOJ], { syns: t => t > S17 + 0.35,
  klipp: (t, x, z) => z > Z_KOJ + 0.04 ? null : t < S17 + 0.8 ? [HAL_K] : [HAL_K, VANSTER_OM(HAL_K[0])] });
const HX = H3.D.hx, HMX = H3.D.mx;   // huvudets och munnens förskjutning (vänster, negativa)
const FOTTER3 = [L3[0] + 0.1, L3[1] + 0.06];   // där pinnen läggs vid leopardens fötter
const HEM3 = [FOTTER3[0] - HMX, FOTTER3[1] + 0.01];   // hunden med munnen vid fötterna (vänd åt vänster)
vag(H3, S17 + 0.35, S17 + 0.8, [[KMID - HX + 0.1, 0, Z_KOJ], [KMID - HX, 0, Z_KOJ]], 'smyg');
vag(H3, S17 + 0.8, S17 + 1.6, [[KMID - HX, 0, Z_KOJ], [KMID - HX - 0.05, 0, Z_KOJ + 0.12], [0.5, 0.06]]);
vag(H3, S('18a'), S('18a') + 0.5, [[0.5, 0.06], [0.3, 0.12]]);
vag(H3, S('18') + 0.1, S('18') + 0.7, [[0.3, 0.12], [0.14, 0.16]]);
// kasten: P1, P2 där pinnen landar (rad 22, 23), P3 i tråget (rad 24). Hunden vänd åt höger när den springer efter (klipp till 'kast'),
// tar pinnen, klipp till närbilden ('hund'), och travar tillbaka vänd åt vänster
const trag = U.UPP[3].find(k => k.h === 0.12 && k.x < 0), TRAGKANT = trag.m.position.y + trag.h * 0.78;
const P1 = [0.48, 0, 0.13], P2 = [0.74, 0, 0.02], P3 = [trag.x + 0.03, TRAGKANT - SIDA - 0.012, trag.z - 0.03];
const KASTEN = [[S22, P1], [S23 + K23, P2], [S24, P3]];
for (const [i, [a, P]] of KASTEN.entries()) {
  if (i === 2) break;
  const start = i ? HEM3 : [0.14, 0.16], hamta = [P[0] + HMX, P[2] + 0.02];   // vänd åt höger: munnen till höger om mitten (−HMX)
  hall(H3, a, -1);
  vag(H3, a + KAST.spring, a + KAST.tar - 0.1, [start, hamta], 'trav');
  hall(H3, a + KAST.tar + 0.1, 1);   // klippet till närbilden
  vag(H3, a + KAST.tillbaka[0], a + KAST.tillbaka[1], [hamta, HEM3], 'trav');
}
const TRAGPLATS = [P3[0] - HMX + 0.02, trag.z + 0.13];   // framför tråget, munnen över vattnet
const PL = RM.PLASKT, PLASK_T = S24 + PL.landa + KAST.ansats, DOPP = PLASK_T + PL.tyst, SKAK = DOPP + 0.85;
vag(H3, S24 + KAST.spring, S24 + 2.2, [HEM3, [0.05, 0.3], TRAGPLATS], 'trav');   // framför leoparden till tråget
// v3: vänd åt höger (klippet till vändningens vy), lägger pinnen vid leopardens fötter, och går ut till höger med henne
const SV3 = S('v3'), FOTTER3B = [L3[0] - 0.1, L3[1] + 0.06], VID3 = [FOTTER3B[0] + HMX, FOTTER3B[1] + 0.01];
hall(H3, SV3, -1);
vag(H3, SV3 + 0.2, SV3 + 0.9, [TRAGPLATS, VID3]);
vag(H3, SV3 + 1.4, SV3 + V0('v3') + 0.2, [VID3, [1.9, L3[1] + 0.08]]);

// uppslag 4: hunden kommer in med leoparden; hästen ur vänstra dörren, åsnan i högra; varvet runt hagen; katterna kommer
const S26 = S('26'), S28 = S('28'), S29 = S('29'), S30 = S('30'), S31 = S('31'), S32 = S('32'), S33 = S('33'), S34 = S('34');
DORRTID.vo.push([S28 + 0.1, S28 + 0.4, 0, 1]); DORRTID.vn.push([S28 + 0.9, S28 + 1.2, 0, 1]);
DORRTID.ho.push([S29 + 0.1, S29 + 0.4, 0, 0.6], [S30 + 0.9, S30 + 1.3, 0.6, 0.35], [S31 + 1.8, S31 + 2.1, 0.35, 1]); DORRTID.hn.push([S31 + 1.8, S31 + 2.1, 0, 1]);
const H4 = await inst('hund4', 'hund', 4, [-2.1, 0.27], { flip: -1 });
vag(H4, IN('v3') + 0.3, IN('v3') + RM.ING, [[-2.1, 0.27], [0.3, 0.27]]);
hall(H4, S26, 1);
vag(H4, S31 + 0.2, S31 + 0.9, [[0.3, 0.27], [-0.15, 0.16]]);
hall(H4, S32, -1);
const HV_ = DORRHAL.v, HH_ = DORRHAL.h;
const HAST = await inst('hast', 'hast', 4, [HV_[1] - 0.2, 0, Z_STALL], { flip: -1, syns: t => t > S28 + 0.25,
  klipp: (t, x, z) => z > Z_STALL + 0.03 ? null : t < S28 + 1.2 ? stallHal('v', t) : [...stallHal('v', t), HOGER_OM(HV_[1])] });
const HAST_IN = HV_[1] - 0.06 + HAST.D.hx;   // vänd åt höger: huvudet (−hx) strax innanför dörrens högra kant
vag(HAST, S28 + 0.25, S28 + 0.6, [[HAST_IN - 0.1, 0, Z_STALL], [HAST_IN, 0, Z_STALL]], 'smyg');
vag(HAST, S28 + 1.2, S28 + 2.0, [[HAST_IN, 0, Z_STALL], [HAST_IN + 0.12, 0, Z_STALL + 0.12], [0.18, 0.0]]);
const HMITT = (HH_[0] + HH_[1]) / 2, ASNA_UT = [-0.36, 0.1];
const ASNA = await inst('asna', 'asna', 4, [HMITT + 0.0, 0, Z_STALL], { flip: -1, syns: t => t > S29 + 0.15,
  klipp: (t, x, z) => z > Z_STALL + 0.03 ? null : t < S31 + 2.1 ? stallHal('h', t) : [...stallHal('h', t), HOGER_OM(HH_[1])] });
const ASNA_IN = HMITT - 0.01 + ASNA.D.hx;
ASNA.fran = [ASNA_IN - 0.04, 0, Z_STALL];
vag(ASNA, S29 + 0.15, S29 + 0.7, [[ASNA_IN - 0.04, 0, Z_STALL], [ASNA_IN, 0, Z_STALL]], 'smyg');
vag(ASNA, S30 + 0.9, S30 + 1.5, [[ASNA_IN, 0, Z_STALL], [ASNA_IN - 0.06, 0, Z_STALL]], 'smyg');   // backar in
vag(ASNA, S31 + 2.1, S31 + 2.9, [[ASNA_IN - 0.06, 0, Z_STALL], [ASNA_IN + 0.04, 0, Z_STALL + 0.14], ASNA_UT]);
// varvet (rad 33): fram åt höger, bakom höstacken (där djuret byter håll, osynligt), åt vänster mellan höstacken och staketet, fram till platsen
const HOSTACK = U.UPP[4].find(k => k.h === 0.42), BAKOM = [HOSTACK.x, 0, HOSTACK.z - 0.13];
const VARV = (start, mal) => [start, [0.55, 0, 0.12], [1.0, 0, 0.08], [1.16, 0, -0.06], [1.08, 0, -0.27], BAKOM, [0.46, 0, -0.27], [0.3, 0, -0.27], [lerp(0.3, mal[0], 0.5), 0, lerp(-0.27, mal[1], 0.6)], [mal[0], 0, mal[1]]];   // runt höstackens högra ände, inte genom den
const ALLA4 = { hast: [0.18, 0.0], asna: ASNA_UT, hund: [-0.12, 0.16] };
const VARVT = { hast: [S33 + 0.5, S33 + 4.4], asna: [S33 + 0.7, S33 + 4.9], hund: [S33 + 0.9, S33 + 5.0] };   // inom rad 33 (5,07 s)
for (const [n, I] of [['hast', HAST], ['asna', ASNA], ['hund', H4]]) {
  const start = n === 'hast' ? [0.18, 0, 0.0] : n === 'asna' ? [ASNA_UT[0], 0, ASNA_UT[1]] : [-0.15, 0, 0.16], pts = VARV(start, ALLA4[n]);
  if (n !== 'hast') pts.splice(1, 0, [0.18, 0, 0.04]);
  const [a, b] = VARVT[n]; vag(I, a, b, pts, 'trav');
  const d = langs(pts), iB = pts.indexOf(BAKOM), uB = d[iB] / d.at(-1);   // tiden då djuret är bakom höstacken (vägens e = uB)
  let tb = a; while (tb < b && (0.12 * (tb - a) / (b - a) + 0.88 * mjuk((tb - a) / (b - a))) < uB) tb += 0.01;
  hall(I, tb, 1); I.varvBakom = tb;
}
const KATTER4 = { katt: [-0.98, 0.28], ku1: [-0.8, 0.36], ku2: [-0.68, 0.3], ku3: [-0.56, 0.38] };
for (const [i, [n, p]] of Object.entries(KATTER4).entries()) {
  const I = await inst(n + '_4', n, 4, [p[0] - 0.95, p[1]], { flip: -1 });
  vag(I, S34 + 0.1 + 0.15 * i, S34 + 1.5 + 0.12 * i, [[p[0] - 0.95, p[1]], p], i ? 'trav' : 'ga');
}

// ---- djurens ställning vid t: rörelserna utöver vägen (ljud, hopp, nickar, leken) ----
const HOPP = RM.HOPP.map(o => S('39b') + o), HOPPN = ['hast', 'asna', 'hund4', 'katt_4', 'ku'];
function djurNu(I, t) {
  const D = I.D, h = D.h, n = I.n, ku = n.startsWith('ku'), l = lage_(I, t);
  let st = stall0(t, I.fas), [x, y, z] = l.p; const o = { y: 0 };
  if (l.typ && l.typ !== 'smyg' && l.u > 0 && l.u < 1) {
    if (l.typ === 'hopp') { const b = Math.sin(PI * l.e); o.y += 0.03 * b; st.sq += 0.05 * b - 0.06 * bump(l.a, l.a + 0.15, t, 0.06); st.luta += (ku ? -14 : -6) * b; }
    else { st = ga(st, l.e, l.steg, l.typ === 'trav'); o.y += st.gupp * D.s; }
  }
  // ansats: hukar lite innan den går ut eller hoppar (075 7/12)
  for (const [a, , , typ] of I.vag) { const an = bump(a - 0.35, a + 0.05, t, 0.12) * (typ === 'smyg' ? 0 : 1); st.sq -= 0.05 * an; st.hg -= 4 * an; }
  const mn = ku ? 'ku' : n; st.mu = Math.max(st.mu, munLjud(mn, t));
  const nm = I.namn;
  // uppslag 2
  if (nm === 'katt2') { st.bl = Math.min(st.bl, 1 - 0.9 * bump(S12 + 1.7, S12 + 1.9, t, 0.06)); nicka(st, t, S12 + 1.9);
    st.hg += 8 * bump(S13 + 0.1, S13 + 1.6, t, 0.3);   // tittar på luckan när det piper bakom den
    nicka(st, t, M('14b', '16') + 0.4); }
  if (nm.endsWith('_2') && ku) { const i = +n[2] - 1, tt = S14 + 2.2 + [0.05, 0.75, 1.6][i]; hoppa(st, t, tt - 0.2, h, o); }
  if (nm === 'ku1_2') { const an = bump(S15 + 0.8, S15 + 1.1, t, 0.1); st.sq -= 0.12 * an; st.hg -= 6 * an; st.svans += 14 * bump(S15 + 1.4, S15 + 3.5, t, 0.3) * Math.sin(t * 2 * PI * 2.5); }
  // uppslag 3: hunden
  if (nm === 'hund3') {
    hoppa(st, t, S17 + 1.7, h, o); st.svans += 14 * bump(S17 + 1.6, slut('18') + 2, t, 0.4) * Math.sin(t * 2 * PI * 3);
    hoppa(st, t, S('18a') + 0.3 + L_('21') + 0.3, h, o);
    st.hg += 9 * bump(S('18') + 0.7, S('18') + 1.3, t, 0.2) * Math.sin((t - S('18')) * 2 * PI * 1.4);   // tittar sig omkring
    x -= 0.025 * bump(S('18') + 0.75, S('18') + 1.1, t, 0.1);   // puttar leoparden med nosen
    for (const [i, [a]] of KASTEN.entries()) { if (i === 2) break;   // tar pinnen: huvudet ner
      const ner = bump(a + KAST.tar - 0.25, a + KAST.tar + 0.05, t, 0.1); st.ned += 30 * ner; st.hg += 6 * ner;
      st.svans += 12 * bump(a + KAST.kast, a + KAST.tillbaka[1] + 0.3, t, 0.3) * Math.sin(t * 2 * PI * 3); }
    hoppa(st, t, S23 + 0.3 + L_('27') + 0.05, h, o);
    // plasket: stannar och tittar (stilla), doppar nosen bakom trågets kant, upp med pinnen, skakar sig
    const dopp = bump(DOPP, DOPP + 0.6, t, 0.2); st.ned += 46 * dopp; st.hg += 10 * dopp;
    const sk = bump(SKAK, SKAK + 0.7, t, 0.1); st.luta += 9 * sk * Math.sin((t - SKAK) * 2 * PI * 4.5); st.sq += 0.04 * sk * Math.sin((t - SKAK) * 2 * PI * 9); st.bl = Math.min(st.bl, 1 - 0.9 * sk);
    st.svans += 10 * bump(SKAK + 0.7, SKAK + 2.5, t, 0.3) * Math.sin(t * 2 * PI * 3);
  }
  // uppslag 4
  if (nm === 'hund4') { hoppa(st, t, S31 + 0.9, h, o); hoppa(st, t, S31 + 1.5, h, o); st.svans += 14 * bump(S31 + 0.8, S31 + 2.4, t, 0.3) * Math.sin(t * 2 * PI * 3.2);
    st.svans += 14 * bump(S('41'), slut('41'), t, 0.3) * Math.sin(t * 2 * PI * 3); hoppa(st, t, S('41') + 0.3 + L_('46') - 0.1, h, o); }
  if (nm === 'hast') { nicka(st, t, S28 + 2.05); st.ben = [st.ben[0] + 0.7 * bump(S32 + 0.2, S32 + 0.45, t, 0.08) + 0.7 * bump(S32 + 0.6, S32 + 0.85, t, 0.08), st.ben[1]];   // skrapar med hoven
    nicka(st, t, S33 + 0.2); nicka(st, t, S('40') + 0.3 + 0.9); }
  if (nm === 'asna') { const sk = bump(S30 + 0.2, S30 + 0.9, t, 0.12); st.hg += 10 * sk * Math.sin((t - S30) * 2 * PI * 2.6); st.bl = Math.min(st.bl, 1 - 0.6 * sk);
    st.hg -= 6 * bump(S30 + 0.9, S31 + 1.9, t, 0.3); st.hg += 5 * bump(S31 + 1.9, S31 + 2.6, t, 0.2);   // surt ner, öronen upp när hunden skäller
    nicka(st, t, S31 + 3.0); nicka(st, t, S('40') + 0.3 + L_('45')); }
  if (nm === 'katt_4') nicka(st, t, S('42') + 0.3 + 1.1);
  if (nm.endsWith('_4') && ku) nicka(st, t, S('42') + 0.3 + L_('47') + 0.1 * (+n[2]));
  // "Titta, alla djuren!": ett i taget, ett litet glatt hopp med sitt ljud
  if (I.upp === 4) { const j = HOPPN.indexOf(nm === 'katt_4' ? 'katt_4' : ku ? 'ku' : nm); if (j >= 0) hoppa(st, t, HOPP[j] - 0.15 + (ku ? 0.08 * (+n[2] - 1) : 0), h, o); }
  st.svans += 8 * st.gl * Math.sin(t * 2 * PI * 2);
  return { x, y: y + o.y, z, st, flip: flipVid(I, t) };
}

// ---- kattluckan: locket svänger ut på gångjärnet upptill ----
const LOCK = U.LUCKOR.lock, RAM = U.LUCKOR.ram;
{ const g = LOCK.m.geometry.clone().translate(0, -LOCK.h, 0); LOCK.m.geometry = g; for (const c of LOCK.m.children) c.geometry = g; LOCK.m.scale.y = 1;
  LOCK.y = LADFOT + LUCKGANG; LOCK.z = LAD2[1] + 0.012; LOCK.hog = 0; }
const LUCKTID = [[S12 + 0.3, S12 + 0.55, S12 + 1.0, S12 + 1.2], [S13 + 1.0, S13 + 1.15, S13 + 1.9, S13 + 2.1], [S14 + 0.12, S14 + 0.25, S14 + 1.5, S14 + 1.7]];
const VICK = [S12, S13 + 0.2];   // vickar innan den öppnas (ansats) och när det piper bakom den
function luckan(t) {
  let a = 0; for (const [o0, o1, s0, s1] of LUCKTID) { if (t < o0 || t > s1 + 0.6) continue; a = 1.75 * (t < s0 ? mjuk((t - o0) / (o1 - o0)) : 1 - in2((t - s0) / (s1 - s0))) - 0.12 * dampa(t - s1, 3, 6); }
  return a + VICK.reduce((s, v) => s + 0.12 * bump(v, v + 0.3, t, 0.06) * Math.sin((t - v) * 2 * PI * 5), 0);
}

// ---- pinnen: ritas av kritan (rad 19), i tassen, i luften, i munnen, vid fötterna, i tråget ----
const PINNE = U.PINNE;
{ const g = PINNE.m.geometry.clone().translate(0, -PINNE.h / 2, 0); PINNE.m.geometry = g; for (const c of PINNE.m.children) c.geometry = g; PINNE.hog = 0; }   // vrids kring mitten
const PINNRIT = [L3[0] + 0.1, 0.27];   // kritan ritar den stående bredvid leoparden
let TASS = null;   // tassen som håller pinnen (världen), sätts i leoparden()
function pinnen(t) {
  const S19 = S('19'), S20 = S('20');
  if (t < S20 + 0.05 || t > S('v3') + V0('v3') + 0.1) return gom(PINNE);
  const kast = [...KASTEN].reverse().find(([a]) => t > a + KAST.kast - 0.02);
  let x, y, z, r = 0.35;
  const iMun = (a, b) => { const D = H3.D, l = djurNu(H3, t), w = D.varld([D.MUN[0] - 10, D.MUN[1] + 20], l.x, D.k.y + l.y, l.flip); x = w.x; y = w.y; z = w.z + 0.01; r = 0.1 * l.flip; };
  // rad 20: ur teckningen (stående på marken) till tassen
  if (t < S20 + 0.6 + L_('24') - 0.4) { const u = mjuk((t - S20 - 0.3) / 0.8), [hx, hy, hz] = TASS ? [TASS.x, TASS.y, TASS.z + 0.02] : [PINNRIT[0], SIDA + 0.1, PINNRIT[1]];
    x = lerp(PINNRIT[0], hx, u); y = lerp(SIDA + 0.025, hy, u) + 0.04 * Math.sin(PI * u); z = lerp(PINNRIT[1], hz, u); r = lerp(0, 0.35, u); }
  else if (!kast || TASS && t < kast[0] + KAST.kast) { if (!TASS) return gom(PINNE); x = TASS.x; y = TASS.y; z = TASS.z + 0.02; r = 0.35 + 0.5 * bump(t - 0.4, t, t, 0.2); }
  else {
    const [a, P] = kast, i = KASTEN.indexOf(kast), land = a + (i === 2 ? PL.landa + KAST.ansats : KAST.luft[1]), rel = a + KAST.kast, A = kast.A ??= [TASS?.x ?? L3[0] + 0.1, TASS?.y ?? SIDA + 0.15, TASS?.z ?? L3[1]];
    if (t < land) { const u = (t - rel) / (land - rel), topp = i === 2 ? 0.42 : 0.34; x = lerp(A[0], P[0], u); z = lerp(A[2], P[2], u); y = lerp(A[1], SIDA + P[1] + 0.012, u) + 4 * topp * u * (1 - u) * (1 - 0.2 * u);
      r = 0.35 + (i === 2 ? 1 : -1) * 2.6 * u * PI; }   // vänder sig i luften (en sak, ingen figur)
    else if (i < 2 && t < a + KAST.tar) { x = P[0]; y = SIDA + 0.012; z = P[2]; r = 0.08; }
    else if (i < 2 && t < a + KAST.tillbaka[1]) iMun();
    else if (i < 2) { const nasta = i === 0 ? S23 + 0.5 : S23 + K23 + 4.0, upp = mjuk((t - nasta) / 0.5);   // vid fötterna, leoparden tar upp den
      x = FOTTER3[0]; y = SIDA + 0.012; z = FOTTER3[1]; r = 0.05; if (TASS && upp > 0) { x = lerp(x, TASS.x, upp); y = lerp(y, TASS.y, upp); z = lerp(z, TASS.z + 0.02, upp); r = lerp(0.05, 0.35, upp); } }
    else if (t < DOPP + 0.8) { x = P[0]; y = SIDA + P[1]; z = P[2]; r = 0.12 + 0.05 * dampa(t - land, 2, 4); }   // i tråget, bakom framkanten, tills huvudet är uppe ur tråget
    else if (t < SV3 + 1.0) iMun();
    else { x = FOTTER3B[0]; y = SIDA + 0.012; z = FOTTER3B[1]; r = 0.05; }
  }
  PINNE.m.rotation.set(0, 0, r); placera(PINNE, 3, x, y, z, true);
  PINNE.m.rotation.z = r;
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
    { in: [a2 + 0.05, a2 + 0.45], rit: [a2 + 0.5, M('19', '23') + L_('23') - 0.1], vanta: [M('19', '23') + L_('23'), e2 - 0.05], ut: [e2 + 0.05, e2 + 0.8] }, [e2, e2 + 0.5], [200, 30], { gnista: 26 }); }

// ---- boken: korten upp när pärmen slås upp (bara uppslag 1), ner när den stängs ----
const OPPNA = S('02'), STANG = S('44'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
FALL.upp([...U.BAK, ...U.UPP[1]]);
const DJ4 = INST.filter(I => I.upp === 4).map(I => I.D.k);
FALL.ner([...U.BAK, ...U.UPP[4], U.STALLOPPEN, ...Object.values(U.DORR), ...DJ4, FIG]);
for (const I of INST) I.D.rita(stall0(0, 0));
[...[2, 3, 4].flatMap(n => U.UPP[n]), ...U.BAK, ...INST.map(I => I.D.k), RAM, LOCK, U.STALLOPPEN, ...Object.values(U.DORR)].forEach(tryckt);
[...U.UPP[1], ...BAK2, U.STALL_1].forEach(tryckt);
const UT_T = RM.UT_T, UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];
function utPos(t) {
  const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45);
  return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(Math.PI * u), UTZ];
}

// ---- leopardens väg: [start, slut, från, till] ----
const LVAG = [[S('07') + 0.2, S('07') + 0.2 + ENTRE, [-1.55, L1[1]], L1]];
const UTV = { v1: [L1, L2, 0.3], v2: [L2, L3, 1.3], v3: [L3, L4, 1.2] };
for (const [v, [fr, ti, ut0]] of Object.entries(UTV)) { LVAG.push([S(v) + ut0, S(v) + V0(v) - 0.05, fr, [1.75, fr[1] + 0.06]]); LVAG.push([IN(v), IN(v) + RM.ING, [-2.1, ti[1]], ti]); }
LVAG.push([S('37') + LAGG.ga[0], S('37') + LAGG.ga[1], L4, LAGP]);
LVAG.sort((a, b) => a[0] - b[0]);
const gaM = u => 0.15 * u + 0.85 * mjuk(u), gaN = (f, t) => 2 * Math.max(2, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.1));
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
const vinka = (f, p, tl, d) => tl < 0 || tl > d ? [f, p] : L.ARMROR.vinka(f, p, tl, L.ARMROR.inUt(tl, d), { hand: 0 });
const peka = (f, p, mal, k) => k > 0.001 ? L.ARMROR.peka(f, p, mal, k, { hand: 1 }) : [f, p];
const tillRigg = (w, pos) => [512 + (w.x - pos.x) / FIG.ENHET, FOT - (w.y - pos.y) / FIG.ENHET];
function handPos(f, p) { const h = L.ARMROR.hojd('r', (f.armar?.[1] || 0) + (p.armar?.[1] || 0)); return FIG.fig2varld(L.ARMROR.tass('r', h)); }
const REAK = [STALL_KLAR + 0.2, S12 + 1.7, M('14', '15') + L_('15') + 0.1, S17 + 1.8, S('20') + 0.4, PLASK_T + PL.tyst + 2.2, S28 + 2.0, S31 + 3.0, S('35') + 0.5];
const leoHopp = t => REAK.reduce((y, t0) => y + glad(t, t0, 0.335).y, 0) + [S33 + 1.2, S33 + 2.4, S33 + 3.6].reduce((y, t0) => y + 0.5 * glad(t, t0, 0.335).y, 0);
let LIGG = 0;   // riggens egen kroppRita vrider och sänker kroppen (p.ligg), som rigg-motorns laggaSlinga
function leoparden(t, pos, g) {
  const r = rad(t), id = r.id, tl = t - r.s, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] }; LIGG = 0;
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  TASS = null;
  f = L.blanda(f, 'jatteglad', REAK.reduce((mx, t0) => Math.max(mx, bump(t0 - 0.1, t0 + 1.7, t, 0.3)), 0));
  const n = r.st.upp;
  switch (id) {
    case '07': [f, p] = vinka(f, p, t - S('07') - ENTRE - 0.3, 2.0); f = L.blanda(f, 'jatteglad', bump(M('07') + 1.3, slut('07'), t, 0.3) * 0.7); break;
    case '08': { const k = mjuk(tl / 0.4) * (1 - mjuk((tl - 0.9) / 0.3)); blick(-10 + 22 * mjuk((tl - 0.1) / 0.8), -2, k); [f, p] = nick(f, p, t - M('08') - L_('08') - 0.3); break; }
    case '10': case '11': blick(10, 3, mjuk(tl / 0.5)); break;
    case '12': blick(10, 4); [f, p] = nick(f, p, t - M('12', '13') - L_('13') - 0.1); break;
    case '13': blick(11, 5); f = L.blanda(f, 'forvanad', 0.6 * bump(S13 + 1.3, S13 + 3.0, t, 0.3)); break;
    case '14': case '14b': blick(10, 5); break;
    case '15': { const bak = bump(S15 + 1.3, slut('15'), t, 0.3); blick(lerp(8, 12, bak), lerp(3, 9, bak)); f = L.blanda(f, 'jatteglad', bump(S15 + 1.45, slut('15'), t, 0.3)); break; }
    case 'v2': [f, p] = vinka(f, p, t - S('v2') - 0.2, 1.1); blick(10, 4, 1 - mjuk((tl - 1.2) / 0.3)); break;
    case '17': blick(10, 2, mjuk((tl - 0.2) / 0.4)); break;
    case '18a': case '18': blick(9, 3); break;
    case '19': blick(6, 6, mjuk(tl / 0.4)); f = L.blanda(f, 'nyfiken', 0.5); break;
    case '21': blick(5, 4); [f, p] = nick(f, p, t - M('21', '25') - L_('25') - 0.05); break;
    case '24': { const dr = SKAK + 0.15; f = L.blanda(f, 'forvanad', bump(dr, dr + 1.1, t, 0.15)); blick(-10, 4, bump(S24 + 1.2, slut('24'), t, 0.3));
      f = L.blanda(f, 'jatteglad', bump(PLASK_T + PL.tyst + 2.2, slut('24'), t, 0.3)); break; }
    case '26': case '27': case '28': case '29': case '30': blick(-10, 1); break;
    case '31': blick(-9, 3); break;
    case '33': if (tl > 0.9 && tl < 3.7) [f, p] = L.ROR.klappa(tl - 0.9); blick(lerp(4, -6, mjuk((tl - 1.5) / 3)), 3); f = L.blanda(f, 'jatteglad', 0.8); break;
    case '34': blick(-12, 2, mjuk(tl / 0.6)); break;
    case '36': f = L.blanda(f, 'somnig', bump(r.s + 0.1, M('36', '41') - 0.1, t, 0.3) * 0.8); [f, p] = nick(f, p, t - M('36', '41') - L_('41') - 0.1); break;
  }
  // kasten (rad 20–24): håller pinnen framför sig; ansats (armen bakåt, lutar bakåt), kastet (armen upp mot målet, lutar fram)
  if (t > S('20') + 0.6 && t < S('v3') + 0.2) {
    const hall = v3(pos.x + 0.11, SIDA + 0.17, pos.z), vid = KASTEN.find(([a]) => t > a - 0.1 && t < a + KAST.kast + 0.4), up = bump(S23 + 0.5, S23 + 0.95, t, 0.1) + bump(S23 + K23 + 4.0, S23 + K23 + 4.5, t, 0.1);
    let kh = t < S('22') ? 1 : 0;
    for (const [a, P] of KASTEN) { if (t > a - 0.6 && t < a + KAST.kast + 0.05) kh = 1; }
    if (t > S23 + 0.9 && t < S23 + K23 + 0.75 + 0.05) kh = 1; if (t > S23 + K23 + 4.4) kh = 1;
    if (up > 0.01) { p.luta = (p.luta || 0) - 6 * up; blick(4, 9, up); [f, p] = peka(f, p, tillRigg(v3(FOTTER3[0], SIDA + 0.03, FOTTER3[1]), pos), up); }   // tar upp pinnen vid fötterna
    if (vid) { const [a, P] = vid, hoger = P[0] > pos.x, an = bump(a + KAST.ansats - 0.05, a + KAST.kast, t, 0.12), ka = bump(a + KAST.kast - 0.08, a + KAST.kast + 0.4, t, 0.1);
      p.luta = (p.luta || 0) + (hoger ? 1 : -1) * (-5 * an + 7 * ka); blick(hoger ? 10 : -10, -3, Math.max(an, ka));
      [f, p] = peka(f, p, tillRigg(v3(pos.x + (hoger ? 0.04 : -0.2) * (1 - ka) + (hoger ? 0.25 : -0.25) * ka, SIDA + 0.26 + 0.08 * ka - 0.06 * an, pos.z), pos), Math.max(an, ka, 0.6)); }
    else if (kh > 0.5 || up < 0.01 && t < S('22')) [f, p] = peka(f, p, tillRigg(hall, pos), 0.6);
    if ((kh > 0.5 || vid) && !(vid && t > vid[0] + KAST.kast)) TASS = handPos(f, p);
    if (t > PLASK_T - 1.1 && t < SV3) blick(-10, 4);
  }
  // rad 37: lägger sig i höet (riggens laggaSig: sätter sig, armarna in, halvslutna ögon, blundar, på sidan, andas), rad 43 sätter sig upp och vinkar
  const l0 = S('37') + LAGG.ner;
  if (t > l0) {
    const somnig = L.blanda(B('glad'), 'somnig', 0.35), S43 = S('43');
    if (t < S43) [f, p] = L.laggaSig(somnig, p, t - l0, LAGG.d);
    else { [f, p] = L.laggaSig(L.blanda(B('glad'), 'jatteglad', 0.5), p, Math.min(t - S43, 1.89), 3.6, true); [f, p] = vink(f, p, t - S43 - 1.5, slut('43') - S43 - 1.3, true); }
    LIGG = p.ligg || 0;
  }
  if (g) { const [, ps] = L.steg(g.fas, 0.9 * g.k, g.dir * g.k); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g.k)) }; blick(6 * g.dir, 2, g.k); }
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p];
}

// ---- överlägg: ljudkrumelurer, siffrorna, stänken ----
const HORR = { '10': [() => v3(LMID, HAL_L[3] + 0.02, LAD2[1] + 0.03), RR['10']], '26': [() => v3((HV_[0] + HH_[1]) / 2, STALLFOT + DORRHAL.v[3] + 0.03, STALL4[1] + 0.03), RR['26']] };
function krumelurer(t) {   // små krumelurer i krita som stiger ur kattluckan/stallet på varje ljud (rad 10 och 26)
  let h = '';
  for (const [id, [p, r]] of Object.entries(HORR)) for (const [j, [, o]] of r.ljud.entries()) {
    const u = (t - r.s - o) / 1.4; if (u < 0 || u > 1) continue;
    const w = p(), [x0, y0] = skarm(w), sk = Math.abs(skarm(w.clone().add(v3(0, 0.05, 0)))[1] - y0) / 50;
    for (let i = 0; i < 3; i++) { const x = x0 + (i - 1) * 36 * sk + 10 * Math.sin(u * 6 + i), y = y0 - (20 + 110 * u) * sk - i * 12 * sk, op = mjuk(u / 0.15) * (1 - mjuk((u - 0.7) / 0.3)), s2 = (0.7 + 0.5 * u) * sk;
      h += `<path d="M${x - 14 * s2} ${y} q${7 * s2} ${-16 * s2} ${14 * s2} 0 t${14 * s2} 0" fill="none" stroke="#3a2a20" stroke-width="${(5 * s2).toFixed(1)}" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`; }
  }
  return h;
}
const MARKEN = [0, 1, 2].map(i => [S14 + 2.2 + [0.05, 0.75, 1.6][i], slut('14') - 0.25, i]);
function siffror(t) {
  let h = '';
  for (const [t0, t1, i] of MARKEN) { if (t < t0 - 0.4 || t > t1 + 0.05) continue;
    const k = DJ['ku' + (i + 1) + '_2'].D.k, pv = v3(k.m.position.x, SIDA + DJUR.ku1 + 0.06, k.m.position.z + 0.02), [x, y] = skarm(pv), y2 = skarm(pv.clone().add(v3(0, 0.035, 0)))[1];
    h += klistermarke(t, { x, y, d: Math.min(150, Math.max(64, Math.abs(y - y2))), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3][i] }); }
  return h;
}
function droppar(t, t0, fran, mot, n, v) {   // vattendroppar i en båge, blå krita med vit kant (i #ov)
  let h = ''; const u = t - t0; if (u < 0 || u > 1.0) return '';
  let s0 = Math.floor(t0 * 997) % 991 + 5; const r = () => (s0 = (s0 * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const vx = (mot + (r() - 0.5) * 0.25) * v, vy = (0.35 + r() * 0.3) * v, y = fran.y + vy * u - 1.6 * u * u; if (y < SIDA + 0.003) continue;
    const w = v3(fran.x + vx * u, y, fran.z + 0.04), [x, sy] = skarm(w), sy2 = skarm(w.clone().add(v3(0, 0.005, 0)))[1], rad = Math.max(3, 1.3 * Math.abs(sy - sy2)) * (0.7 + r() * 0.5), op = 1 - mjuk((u - 0.6) / 0.3);
    h += `<ellipse cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(rad * 1.2).toFixed(1)}" ry="${(rad * 1.45).toFixed(1)}" fill="#6CB4E6" stroke="#FFFFFF" stroke-width="2.2" opacity="${op.toFixed(2)}"/>`; }
  return h;
}
const GLIMTAR = [[STALL_KLAR - 0.4, () => v3(STALL1[0], SIDA + STALL1[2] * 0.62, STALL1[1] + 0.02), 120], [S('39') + 0.1, () => v3(STALL4[0], STALL4[2] * 0.82, STALL4[1] + 0.02), 110]];

// ---- en bildruta ----
async function bildruta(t) {
  FALL.parm(t);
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
    ks.forEach(k => placera(k, sida, k.x, k.y, k.z, true, sida === 1 ? FALL.e(k, t) : sida === 4 ? FALL.e(k, t, 1) : 1));
    for (const m of ks.plattor || []) placera(m.__k ??= plattKort(m), sida);
  }
  // stallet som kritan ritar, kattluckan, stallets dörrar
  placera(U.STALL_1, 1, U.STALL_1.x, U.STALL_1.y, U.STALL_1.z, t >= STALL_KLAR - 0.05);
  placera(RAM, 2); placera(LOCK, 2, LOCK.x, LOCK.y, LOCK.z); if (!F.fas && LOCK.m.visible) LOCK.m.rotation.x = -luckan(t);
  placera(U.STALLOPPEN, 4, U.STALLOPPEN.x, U.STALLOPPEN.y, U.STALLOPPEN.z, true, FALL.e(U.STALLOPPEN, t, 1));
  for (const [d, k] of Object.entries(U.DORR)) { const sx = 1 - 0.75 * dorr(d, t); k.m.scale.x = sx; placera(k, 4, k.gang + (k.x - k.gang) * sx, k.y, k.z, true, FALL.e(k, t, 1)); }
  // djuren
  for (const I of INST) {
    if (!I.syns(t)) { gom(I.D.k); continue; }
    const l = djurNu(I, t), D = I.D, fot = D.k.y + l.y, kl = I.klipp(t, l.x, l.z);
    l.st.klipp = kl ? kl.map(R => D.iRigg(R, l.x, fot, l.flip)) : null;
    // hunden doppar nosen i tråget: det som är under trågets kant och innanför trågets bredd syns inte
    if (I === H3 && t > DOPP - 0.3 && t < DOPP + 1.0) { const x0 = trag.x - trag.w / 2, x1 = trag.x + trag.w / 2;
      l.st.klipp = [[-BRED, x0, -BRED, BRED], [x1, BRED, -BRED, BRED], [-BRED, BRED, TRAGKANT, BRED]].map(R => D.iRigg(R, l.x, fot, l.flip)); }
    D.rita(l.st); D.k.m.scale.x = l.flip; D.k.luft = l.y;
    placera(D.k, I.upp, l.x, fot, l.z, true, I.upp === 4 ? FALL.e(D.k, t, 1) : 1);
  }
  // leoparden
  const [lx, lz, gk, dir, fas] = lvag(t), ute = Math.abs(lx) > 1.55 || t < S('07'), utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { leo.position.set(lx, FIG.y, lz); vik(FIG, FALL.e(FIG, t, 1)); leo.position.y += leoHopp(t); leo.visible = !ute; }
  if (leo.visible) { let [f, p] = leoparden(t, leo.position, !utanfor && gk > 0.01 ? { k: gk, dir, fas } : 0);
    if (utanfor) { LIGG = 0; [f, p] = vink(f, p, t - STANG - UT_T.vink, UT_T.vinkD, true);
      const w = bump(STANG + UT_T.vink, STANG + UT_T.vink + UT_T.vinkD, t, 0.4); p.luta = (p.luta || 0) + 3 * w * Math.sin((t - STANG - UT_T.vink) * 2 * PI * 0.9); }
    L.rita(G, f, p);
    await FIG.textur(t); }
  pinnen(t);

  if (vfas === 'vand') tryckBladet();
  U.SOLMOLN.forEach((m, i) => { const s = !vr || u < VT.ner ? 1 : u < VT.ner + VT.vand ? 1 - mjuk((uu - 0.5) / 0.3) : reser((u - VT.ner - VT.vand - 0.05 - 0.09 * i) / 0.4);
    m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.01; });
  // kameran, kritan, krumelurerna, siffrorna, dropparna, glimtarna
  DOF.fokus(KAM.aktiv(t)); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + krumelurer(t) + siffror(t);
  ov += droppar(t, PLASK_T, v3(P3[0], TRAGKANT, P3[2] + 0.06), 0.1, 16, 1.0);
  if (t > SKAK && t < SKAK + 1.6) { const l = djurNu(H3, t); ov += droppar(t, SKAK + 0.1, v3(l.x, SIDA + DJUR.hund * 0.7, l.z), 0.55, 14, 0.9) + droppar(t, SKAK + 0.4, v3(l.x, SIDA + DJUR.hund * 0.7, l.z), 0.6, 10, 0.85); }
  for (const [t0, p, rr] of GLIMTAR) ov += glimt(t, t0, p(), rr);
  HOPP.forEach((t0, i) => { const I = [HAST, ASNA, H4, DJ.katt_4, DJ.ku2_4][i]; ov += glimt(t, t0, v3(I.D.k.m.position.x, SIDA + I.D.h * 0.8, I.D.k.m.position.z), 50, 4, 26); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
U.VY.vandUt = () => [v3(0, 2.7, 3.3), v3(0, 0.45, -0.3), 34];
U.VY.halv1B = () => { const [p, m, f] = U.VY.halv1(); return [p.clone().add(v3(0.2, 0.02, -0.04)), m.clone().add(v3(0.1, 0, 0)), f]; };
U.VY.luckaNara = () => { const [p, m, f] = U.VY.lucka(); return [p.clone().lerp(m, 0.22), m.clone().add(v3(0, 0.01, 0)), f]; };
U.VY.stallNara = () => { const [p, m, f] = U.VY.stall4(); return [p.clone().lerp(m, 0.22), m.clone().add(v3(0, 0.01, 0)), f]; };
// höstacken står nära uppslagets högra kant: liggvyerna tittar lite åt vänster, så att bildens högra kant hamnar på höstacken och himlen
// och aldrig når bokens kant eller rummet bakom (granskning 6a)
U.VY.liggNara = () => [v3(HO[0] + 0.02, 0.32, HO[1] + 1.0), v3(HO[0] - 0.12, 0.16, HO[1]), 31];
U.VY.ho = () => [v3(0.74, 0.36, 1.05), v3(0.58, 0.18, -0.05), 30];
const KAM = kamera(cam, U.VY, { fovGlid: true, lyft: () => 0, blur: n => /nara|Nara/.test(n) ? 0.008 : /halv|hund|katt|lek|pinne|trag|asna|hast|leo4|ho|hej|lucka|koja|stall4/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '03': [0, 1.6], '07': [0.2, 1.2], '12': [0.1, 1.0], '13': [0.1, 1.0], '15': [0.1, 1.0], '18a': [0, 0.8], '19': [0.05, 0.8], '28': [0.3, 1.2], '31': [0.1, 1.0], '33': [0.6, 1.4], '34': [0, 1.2], '35': [0, 1.0], '36': [0, 1.0], '38': [0, 1.2], '39': [0, 1.0], '40': [0, 1.0], '41': [0, 0.9], '42': [0, 1.0] };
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
  if (namn === 'vand') { const v = r.s + r.v0; vy(r.s, 'vand', G0); glid(v - 0.3, 0.7, 'vandUt', G0); glid(v + VT.ner + VT.vand + 0.05, 0.8, 'vand', G0); forra = key; continue; }
  // kasten: klipp till 'kast' när hunden springer efter, och till närbilden när den tar pinnen (där byter hunden håll)
  if (r.id === '22') { vy(r.s, 'kast', G0); vy(r.s + KAST.tar + 0.1, 'hund', G0); forra = 'hund:3'; continue; }
  if (r.id === '23') { vy(r.s, 'kast', G0); vy(r.s + K23 + KAST.tar + 0.1, 'hund', G0); forra = 'hund:3'; continue; }
  if (r.id === '08') { vy(r.s, 'halv1', G0); glid(r.s + 0.5, r.d - 0.6, 'halv1B', G0); forra = key; continue; }
  if (r.id === '10') { vy(r.s, 'lucka', G0); glid(r.s + 0.6, RR['11'].s + RR['11'].d - r.s - 0.9, 'luckaNara', G0); forra = 'luckaNara:2'; continue; }
  if (r.id === '11') continue;
  if (r.id === '26') { vy(r.s, 'stall4', G0); glid(r.s + 0.6, RR['27'].s + RR['27'].d - r.s - 0.9, 'stallNara', G0); forra = 'stallNara:4'; continue; }
  if (r.id === '27') continue;
  if (r.id === '37') { vy(r.s, 'ho', G0); glid(r.s + LAGG.ner + 0.6, LAGG.d, 'liggNara', G0); forra = 'liggNara:4'; continue; }
  if (r.id === '43') { vy(r.s, 'liggNara', G0); forra = 'liggNara:4'; continue; }
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, G0); else vy(r.s, namn, G0);
}

// ---- ljudet ----
const VOL = f => /(glitter|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : /spinn/.test(f) ? 1.1 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
