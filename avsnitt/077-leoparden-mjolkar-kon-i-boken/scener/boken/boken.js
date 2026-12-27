// 077 Leoparden mjölkar kon i boken, grind 6: hela scenen. Byggd ur 076:s boken.js (sidvändningen, korten, kattluckan, djurens riggar
// och vägar, leoparden, kameran, slutet) med rörelserna ur rorelseprov/index.html (godkänt 10/12) inflyttade i boken: kon 1,45 × med
// längre ben och knän, juvret i kod, mjölkningen (leoparden på pallen framför kon, en mjölkande tass), byxbenen som följer benen, huka och
// ställa ner hinken, bära, hälla, strålen i kattens mun, kattungarna som dricker och kon som äter hö ur tassen.
// Uppslaget (korten, platserna, vyerna) i ../../storyboard/uppslaget.js och raderna i ../../storyboard/rader.mjs, samma som storyboarden.
//   node avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/render.mjs avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/boken 3 12 40
// Hinken bärs och hälls med höger tass (rörelseprovet: vänster), så att den hamnar på kons och skålens sida i storyboardens layout.
// Figurerna speglas aldrig i bild: ett djur byter håll bara vid ett klipp. Line boil 2,5 px i bild (figurKort), som 075.
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, ruta, kontur, vik, PARM, SLUTET, fallning, figurKort, renaOgon, kritan,
  ljuset, BONDGARD, djupskarpa, kamera, starta, mark, mat, lage, fran3, paZ, skjut, markUt } from '/produktion/three-rum/popupbok/uppslag.js';
import { skal3d } from './skal3d.js';
import { RQ, MW, MD, DJUR, LAD, SKAL_L, SKAL_S, HINK1, HINKH, SKALH, SKAL_LH, PALLH, VAND_Z, LAYOUT, LUCKAX, LUCKHAL, LUCKGANG, byggUppslaget } from '../../storyboard/uppslaget.js';

const RM = await import('../../storyboard/rader.mjs');
const RD = rader(RM), { RAD, RR, S, MAL, DURATION, rad, MATTA, ROSTMAPP } = RD, N = RM.N, L_ = RM.L;
const M = (id, rid = id) => MAL(id, N(rid)), slut = id => S(id) + RR[id].d;
const lj = (id, re, i = 0) => S(id) + RR[id].ljud.filter(([f]) => re.test(f))[i][1];   // när ljud nr i som matchar re spelas på raden
const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen);
const PI = Math.PI, GR = PI / 180;
// träden och solrosorna svajar lugnt kring foten (076 fix 12)
const SVAJ = { trad1: 0.5, trad2: 0.5, trad3: 0.5, solrosor: 1.6 };
for (const [n, lista] of Object.entries(LAYOUT.uppslag)) lista.forEach((it, i) => { if (SVAJ[it.b]) U.UPP[n][i].svaj = [SVAJ[it.b] * GR, 0.22 + 0.05 * (i % 3), i * 1.9 + +n]; });

// ---- korten ----
const forbered = k => { if (k.flik) { k.fdx = k.flik.position.x - k.x; k.fdz = k.flik.position.z - k.z; } return k; };
const gom = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
// storyboardens platta figurer, kritans konturkort, den stängda luckan och de ritade strålarna ersätts här (riggarna, kritan och strålarna i kod)
for (const k of [...Object.values(U.FIG), ...Object.values(U.HINKKONT), ...Object.values(U.SKALKONT), U.LUCKOR.stangd, U.STRALE, U.BAGE]) gom(k);
const plattKort = m => ({ m, platt: true, x: m.position.x, y: m.position.y, z: m.position.z });
// kattluckan: en ram och ett lock per uppslag (ladan står på samma plats på 1 och 3)
const LADFOT = U.LADOR[1].m.position.y;
const LOCK = U.LUCKOR.lock, RAM = U.LUCKOR.ram;
{ const g = LOCK.m.geometry.clone().translate(0, -LOCK.h, 0); LOCK.m.geometry = g; for (const c of LOCK.m.children) c.geometry = g; LOCK.m.scale.y = 1;
  LOCK.y = LADFOT + LUCKGANG; LOCK.z = LAD[1] + 0.012; LOCK.hog = 0; }
const klon = k => { const m = k.m.clone(); m.customDepthMaterial = k.m.customDepthMaterial; scen.add(m); return { ...k, m, flik: null }; };
const RAM3 = klon(RAM), LOCK3 = klon(LOCK);
// fix 4 (Sanna 12/12, 3:57): skålarna i kod (skal3d.js), runda och plant på sidan; kattens lilla röda på uppslag 1 och 3, den stora blå på 3
const SKAL = (o, [x, z]) => { const k = { ...skal3d(o), x, y: SIDA + 0.0006, z }; scen.add(k.m); gom(k); return k; };
const ROD = { r: 0.056, rk: 0.064, h: 0.032, farg: '#D9534A', mork: '#C2463D', kant: '#E87A6E', inne: '#B8453C' };
// fix 5 (Sanna 13/12, 3:39): den stora blå skålen mindre (bredden 12 %, höjden 18 %)
const SL1 = SKAL(ROD, SKAL_L), SL3 = SKAL(ROD, SKAL_L), SB = SKAL({ r: 0.079, rk: 0.069, h: 0.036, farg: '#73A8D8', mork: '#5E92BC', kant: '#A9CDE9', inne: '#8DB9DF', fisk: true }, SKAL_S);
SL1.m.name = SL3.m.name = 'skal-liten'; SB.m.name = 'skal-stor';
for (const k of [...Object.values(U.SKALAR_L), ...Object.values(U.SKALAR_S)]) gom(k);
const alla = [...U.BAK, ...Object.values(U.UPP).flat(), RAM, LOCK, RAM3, LOCK3, ...U.HINKAR, U.PALL, U.HOTUSS];
alla.forEach(forbered);
// skålarna, hinken och pallen: högst 5 % av höjden under sidan (fotSank sänkte den vita kanten genom marken, --kontroll 10/12)
for (const k of [...U.HINKAR, U.PALL]) { const g = k.m.geometry; g.boundingBox || g.computeBoundingBox(); k.y = Math.max(k.y, SIDA - 0.05 * (k.h || g.boundingBox.max.y - g.boundingBox.min.y)); }

// ---- sidvändningen (076, oförändrad): bladet fälls rakt bakåt kring bakkanten, det gamla uppslagets kort trycks på bladet ----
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
    const g = k.m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, sx = k.m.scale.x || 1, i = k.d3 ? null : k.m.material.map?.image;
    if (!(i instanceof HTMLCanvasElement || i instanceof HTMLImageElement || i instanceof ImageBitmap || i instanceof OffscreenCanvas)) continue;
    const X0 = cx(kx + Math.min(b.min.x * sx, b.max.x * sx)), X1 = cx(kx + Math.max(b.min.x * sx, b.max.x * sx));
    x.save();
    if (k.platt) { x.translate(sx < 0 ? X1 : X0, cz(kz - b.max.y)); x.scale(sx < 0 ? -1 : 1, 1); x.drawImage(i, 0, 0, X1 - X0, cz(kz - b.min.y) - cz(kz - b.max.y)); }
    else { const Z0 = cz(kz + b.min.y), Z1 = cz(kz + b.max.y); x.translate(sx < 0 ? X1 : X0, Z1); x.scale(sx < 0 ? -1 : 1, -1); x.drawImage(tryck(i), 0, 0, X1 - X0, Z1 - Z0); }
    x.restore();
  }
  TRYCKT.needsUpdate = true;
}
const BAK2 = U.BAK.map(k => klon(k));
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
  if (k.d3) { k.m.position.set(x, y, z); k.m.scale.y = Math.max(0.02, e); return; }   // skålen trycks platt i stället för att fällas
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
let STANGER = false;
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
  if (STANGER && e < 1 && y > SIDA + 0.02) y = lerp(y, SIDA + lagHojd(z), k01(1 - e));
  return sida === F.visad ? sta(k, x, y, z, e) : gom(k);
}

// ---- leoparden: v2-riggen i 075:s bondgårdskläder; byxbenen följer benen när hon sitter (rörelseprovet) ----
const L = await v2rigg('leoparden-lova'), FOT = L.FOTTER || 922, TOPP = 104, G = L.figur(512, FOT, 1, $('figurer'));
{ // Kläderna: byxbenens rör (x 380–486 och 555–656 under y 814) klipps ur överdelen och följer benen (Sanna 10/12). Rören börjar redan
  // vid y 790 och ligger bakom kroppen, så att deras övre kant alltid är gömd under byxornas kant.
  const KL = '/assets/karaktarer/leoparden-lova/klader/lova-klader-lager.png', RO = { l: [380, 486], r: [555, 656] }, BX = 814;
  const hal = ['l', 'r'].map(n => `M${RO[n][0]} ${BX} H${RO[n][1]} V1024 H${RO[n][0]} Z`).join(' ');
  G.querySelector('.mage').insertAdjacentHTML('afterend', `<g class="klader"><clipPath id="kl-topp" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M0 0 H1024 V1024 H0 Z ${hal}"/></clipPath>
    <image href="${KL}" width="1024" height="1024" clip-path="url(#kl-topp)"/></g>`);
  G.querySelector('.kropp').insertAdjacentHTML('beforebegin', ['l', 'r'].map(n => `<g class="byxben-${n}"><clipPath id="bx-${n}" clipPathUnits="userSpaceOnUse">
    <rect x="${RO[n][0]}" y="790" width="${RO[n][1] - RO[n][0]}" height="234"/></clipPath><image href="${KL}" width="1024" height="1024" clip-path="url(#bx-${n})"/></g>`).join(''));
}
const FIG = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.335 }), { m: leo, BL, nick } = FIG;
leo.name = 'leoparden';
const A = L.ARMROR, B = n => L.blanda('neutral', n, 1), POSE = () => ({ ...L.POSE0, armar: [0, 0], fram: [0, 0] });
function ritaLeo(f, p) { L.rita(G, f, p); for (const n of ['l', 'r']) G.querySelector('.byxben-' + n).setAttribute('transform', G.querySelector('.leg-' + n).getAttribute('transform') || ''); }
// tassen i riggens px, mätt i den ritade riggen (alla synliga armbilder på den sidan, den yttersta; exakt: bara den klassen)
function tassPx(n, exakt) {
  const sm = $('figurer').getScreenCTM().inverse(), ut = [];
  for (const e of G.querySelectorAll('image')) {
    const c = [...e.classList][0] || ''; if (exakt ? c !== exakt : !c.startsWith('arm-' + n)) continue;
    let syns = true; for (let q = e; q && q !== G; q = q.parentNode) { const cs = getComputedStyle(q); if (cs.display === 'none' || +cs.opacity < 0.5 || q.getAttribute?.('opacity') === '0' || q.getAttribute?.('visibility') === 'hidden') syns = false; }
    if (!syns) continue;
    const h = L.HAND[c.includes('arm-r') ? 'r' : 'l'], q = new DOMPoint(h[0], h[1]).matrixTransform(sm.multiply(e.getScreenCTM())); ut.push([q.x, q.y]);
  }
  ut.sort((a, b) => n === 'l' ? a[0] - b[0] : b[0] - a[0]); return ut[0] || null;
}
const tassV = (n, pos = leo.position, exakt) => { const t = tassPx(n, exakt); return t ? FIG.fig2varld(t, pos) : null; };

// ---- leopardens poser ur rörelseprovet ----
const glad = () => L.blanda('neutral', 'glad', 0.6);
// huka (b 0–1): kroppen böjer sig fram mot hinken, sjunker, höger arm rakt ner (rörelseprovet del 2, spegelvänt till höger tass)
function huka(f, p, b) {
  if (b <= 0.001) return [f, p];
  p = { ...p, luta: (p.luta || 0) + 9 * b, boj: (p.boj || 0) + 16 * b, strack: (p.strack || 0) - 0.14 * b, bred: (p.bred || 0) + 0.07 * b, sank: (p.sank || 0) + 34 * b,
    ben: [(p.ben?.[0] || 0) + 8 * b, (p.ben?.[1] || 0) + 8 * b], oron: [(p.oron?.[0] || 0) + 6 * b, (p.oron?.[1] || 0) + 6 * b] };
  [f, p] = A.satt(f, p, 1, -82, b);
  return [{ ...f, titt: [8 * b, 12 * b] }, p];
}
// bära (höger tass i handtaget); tung: lutar sig bort från den fulla hinken
function bara(f, p, k = 1, tung = 0) {
  [f, p] = A.bara(f, p, k, { hand: 1 });
  if (tung) p = { ...p, luta: (p.luta || 0) - 4 * tung, boj: (p.boj || 0) + 3 * tung, armar: [p.armar[0] + 18 * tung, p.armar[1] - 8 * tung] };
  return [f, p];
}
// hälla (rörelseprovet del 4, spegelvänt): armen lyfts från axeln (ansats), hinken lutas runt tassen; lyft 0–1, ans 0–1, lu 0–1
function halla(f, p, lyft, ans, lu) {
  [f, p] = A.bara(f, p, 1, { hand: 1 });
  const h0 = A.geo('r').vila + L.NEUTRAL.armar[1] + (L.HAND.bara ?? 10);
  [f, p] = A.satt(f, p, 1, lerp(h0, 8, lyft) - 6 * ans, 1);
  p = { ...p, hall: [0, 1], luta: (p.luta || 0) - 2 * lyft + 2 * lu, boj: (p.boj || 0) + 3 * lu, sank: (p.sank || 0) + 6 * ans };
  return [{ ...f, titt: [11 * lyft, 8 * lyft] }, p];
}
// mjölka på pallen (rörelseprovet mjolkPose): sitter, vänd mot juvret (rikt −0,7), vänster tass drar i takt, kroppen gungar lite
const A0 = -42;
function mjolkPose(k, r) {
  let f = glad(), p = { ...L.POSE0 };
  [f, p] = L.sattaSig(f, p, 9, 1.6);
  p = L.blandaPose(p, { ...p, rikt: -0.7 }, k);
  const sv = Math.sin(2 * PI * 2.2 * r), d = 4 * k * sv;
  p = { ...p, armar: [p.armar[0] + A0 * k + 1.4 * d, p.armar[1]], luta: (p.luta || 0) - 3 * k + 1.2 * k * sv, boj: (p.boj || 0) - 5 * k,
    sank: (p.sank || 0) + 3 * k * Math.abs(sv), nick: [0.5 * k * Math.abs(sv), 0.5 * k * Math.abs(sv)] };
  return [{ ...f, titt: [-10 * k, 10 * k] }, p];
}

// ---- mått ur riggen (räknas en gång): var tassen är när hon hukar, bär och häller, och mjölkningens plats ----
const P0 = v3(0, FIG.y, 0);
const matPose = ([f, p], n, exakt) => { ritaLeo(f, p); return tassV(n, P0, exakt); };
const DXH = matPose(huka(glad(), POSE(), 1), 'r').x;              // höger tass längst ner i huket: hinken på marken där
const PALL_LYFT = 0.25 * PALLH / FIG.ENHET;                        // rörelseprovet: golvet 1/4 av pallens höjd upp
const MJT = (() => { let [f, p] = mjolkPose(1, 0); p = { ...p, golv: [PALL_LYFT, PALL_LYFT, 1] }; return matPose([f, p], 'l', 'arm-l'); })();
const HALL1 = (() => { const [f, p] = halla(glad(), POSE(), 1, 0, 0); return matPose([f, p], 'r'); })();

// ---- djurens riggar (076:s djurRigg): delarna i lagerordning på en duk, varje bildruta. Kon: längre ben, knän och juvret (rörelseprovet) ----
const RIGG = { katt: 'katt-fyra/katt', ku1: 'kattunge-fyra/kattunge', ku2: 'kattunge-gra-fyra/kattunge-gra', ku3: 'kattunge-svartvit-fyra/kattunge-svartvit', ko: 'ko-fyra/ko' };
const SVANS_NED = { ku1: 60, ku2: 60, ku3: 60 }, SVANS_SITT = 50;
function brun(im) {   // 076 fix 12: den första kattungen brun (bara de orange pixlarna)
  const c = duk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0);
  const D = q.getImageData(0, 0, c.width, c.height), p = D.data;
  for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue;
    const r = p[i], g = p[i + 1], b = p[i + 2], mx = Math.max(r, g, b), d = mx - Math.min(r, g, b); if (mx !== r || d < 12) continue;
    const sv = d / mx, h = 60 * (g - b) / d, k = k01((sv - 0.33) / 0.15) * k01((h - 8) / 6) * k01((50 - h) / 8); if (k <= 0) continue;
    const V = mx / 255 * 0.6, S_ = sv * 0.78, H = 24, f = x => { const kk = (x + H / 60) % 6; return V - V * S_ * Math.max(0, Math.min(kk, 4 - kk, 1)); };
    p[i] = lerp(r, 255 * f(5), k); p[i + 1] = lerp(g, 255 * f(3), k); p[i + 2] = lerp(b, 255 * f(1), k); }
  q.putImageData(D, 0, 0); return c;
}
// kons knän (rörelseprovet): magens underkant vid varje ben (ko-body.png) och ledens radie
const MAGE = { 'ben-1': 901, 'ben-2': 877, 'ben-3': 880, 'ben-4': 902 }, KNA_R = 42, JUV = [610, 893], SPENX = [-30, -10, 10, 30];
let KO_LB = null;   // kons extra benlängd i riggens px (räknas ur mjölkningen när kon skapas)
async function djurRigg(n) {
  const h = DJUR[n], mapp = RQ + RIGG[n].split('/')[0] + '/', rig = await (await fetch(RQ + RIGG[n] + '-rigg.json')).json(), fil = d => mapp + (d === 'body' ? rig.kropp : rig.delar[d].fil);
  const IM = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(fil(d))])));
  if (n === 'ku1') for (const d of rig.lager) IM[d] = brun(IM[d]);
  const c0 = duk(rig.storlek, rig.storlek), q0 = c0.getContext('2d'); for (const d of rig.lager) q0.drawImage(IM[d], 0, 0);
  const R = ruta(c0), ko = n === 'ko', s0 = h / R.h, fy0 = R.oy + R.h;
  // kon: benen får den längd som lägger spenarnas överkant i den mjölkande tassens höjd (rörelseprovet räknade samma sak i 2D)
  if (ko && KO_LB == null) KO_LB = Math.max(0, (MJT.y - (SIDA - 0.012 * h)) / s0 - (fy0 - (JUV[1] + 18)));
  const LB = ko ? KO_LB : 0;
  const katt = n === 'katt' || n.startsWith('ku'), PX = 170, PT = 240 + LB,   // fix 2 (0:19): 90 → 170, huvudet vrids ut över kanten när katten sätter sig; fix 3 (0:19, 2:11): PT 110 → 240, örat klipptes upptill när hon satt
  C = duk(R.w + 2 * PX, R.h + PT), q = C.getContext('2d'), T = tex(C);
  const hc = h * C.height / R.h, k = forbered(U.kort(T, hc, 0, 0, { y: SIDA - 0.012 * h }));
  const fx = R.ox + R.w / 2, fy = fy0, s = hc / C.height, ox = PX - R.ox, oy = PT - R.oy, P = rig.delar;
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga], HV = P.huvud.vridpunkt, MUN = rig.mun || [ogon[0][0] - 10, ogon[0][1] + 70, 30];
  const vrid = (p, g) => { q.translate(p[0], p[1]); q.rotate(g * GR); q.translate(-p[0], -p[1]); };
  function huvud(st) {
    q.save(); q.translate(-(st.fram || 0), st.ned); vrid(HV, st.hg);
    for (const d of rig.lager.filter(d => d.startsWith('ora'))) { q.save(); vrid(P[d].vridpunkt, st.oron[d === 'ora-1' ? 0 : 1]); q.drawImage(IM[d], 0, 0); q.restore(); }
    q.drawImage(IM.huvud, 0, 0);
    for (const [kx, ky, r] of rig.kinder || []) { const g = q.createRadialGradient(kx, ky, 0, kx, ky, r); g.addColorStop(0, rig.kind_farg + 'AA'); g.addColorStop(0.6, rig.kind_farg + '66'); g.addColorStop(1, rig.kind_farg + '00'); q.fillStyle = g; q.beginPath(); q.ellipse(kx, ky, r, r * 0.78, 0, 0, 7); q.fill(); }
    for (const [ex0, ey0, r] of ogon) { const ex = ex0 + (st.ox || 0) * r * 0.32, ey = ey0 + (st.oy || 0) * r * 0.28; q.fillStyle = '#2B2523'; q.beginPath(); q.ellipse(ex, ey, r, Math.max(1.5, r * 1.12 * st.bl), 0, 0, 7); q.fill();
      if (st.bl > 0.5) { q.fillStyle = 'rgba(255,255,255,0.85)'; q.beginPath(); q.arc(ex - r * 0.35, ey - r * 0.4, r * 0.32, 0, 7); q.fill(); } }
    const [mx, my, w0] = MUN;
    if (st.tu > 0.01) {   // öppen mun med tungan ute (076 fix 7)
      const w = w0 * 1.15, o = 16 * st.tu, tl = 26 * st.tu;
      q.fillStyle = '#5A2E14'; q.strokeStyle = '#5A2E14'; q.lineWidth = 5; q.lineJoin = 'round';
      q.beginPath(); q.moveTo(mx - w / 2, my); q.quadraticCurveTo(mx, my + o * 2.2, mx + w / 2, my); q.closePath(); q.fill(); q.stroke();
      q.fillStyle = '#F2788A'; q.strokeStyle = '#C24E62'; q.lineWidth = 3.5; q.beginPath(); q.ellipse(mx + 2, my + o * 0.8 + tl * 0.5, w * 0.27, tl * 0.62, 0, 0, 7); q.fill(); q.stroke();
      q.beginPath(); q.moveTo(mx + 2, my + o * 0.8 + tl * 0.1); q.lineTo(mx + 2, my + o * 0.8 + tl * 0.75); q.stroke(); }
    else { const o = st.mu * 26, le = 6 + st.gl * 10, w = w0 * (1 + 0.25 * st.mu);
      q.strokeStyle = q.fillStyle = '#5A2E14'; q.lineWidth = 5; q.lineCap = q.lineJoin = 'round'; q.beginPath();
      if (katt) {   // fix 3: originalets (Flow) kattmun, ett "w": ett streck rakt ner från nosen och två bågar under nospartiets kuddar
        const u = w0, upp = 0.06 * u + 0.12 * u * st.gl, bage = (sx) => { q.moveTo(mx, my); q.bezierCurveTo(mx + sx * 0.12 * u, my + 0.42 * u, mx + sx * 0.72 * u, my + 0.42 * u, mx + sx * 0.9 * u, my - upp); };
        if (o > 1) { q.moveTo(mx - 0.55 * u, my + 0.12 * u); q.quadraticCurveTo(mx, my + 0.12 * u + o * 1.7, mx + 0.55 * u, my + 0.12 * u); q.closePath(); q.fill(); q.stroke(); q.beginPath(); }
        q.strokeStyle = '#7A3E1A'; q.lineWidth = 4.5; q.moveTo(mx, my - 0.24 * u); q.lineTo(mx, my); bage(-1); bage(1); q.stroke(); }
      else if (o > 1) { q.moveTo(mx - w / 2, my); q.quadraticCurveTo(mx, my + o * 1.6, mx + w / 2, my); q.closePath(); q.fill(); q.stroke(); }
      else { q.moveTo(mx - w / 2 * (1 + st.gl * 0.2), my - 3); q.quadraticCurveTo(mx, my + le, mx + w / 2 * (1 + st.gl * 0.2), my - 3); q.stroke(); } }
    if (st.nos > 0.01) {   // mjölken på nosen (rörelseprovet)
      // fix 1 (3:25): en större klick med stänk runt om och en droppe som hänger ner
      const n_ = st.nos, kl = (x, y, rx, ry) => { q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); q.stroke(); };
      q.fillStyle = '#FFFBEE'; q.strokeStyle = '#B9A884'; q.lineWidth = 7;
      kl(mx - 2, my - 58, 50 * n_, 30 * n_); kl(mx + 12, my - 26, 12 * n_, 17 * n_);
      kl(mx - 78, my - 52, 11 * n_, 11 * n_); kl(mx + 80, my - 60, 9 * n_, 9 * n_); kl(mx - 66, my - 18, 7 * n_, 7 * n_); kl(mx + 66, my - 22, 6 * n_, 6 * n_); }
    q.restore();
  }
  // kons knä (rörelseprovet knan): samma benbild tre gånger, lår och underben klippta vid knät med samma runda led, mellandelen vriden halva vinkeln
  function knan(d, bx, lyft, sv, fram, sy) {
    const [vx, vy] = P[d].vridpunkt, Y = py => LB + fy + sy * (py - lyft - fy), inv = Y_ => fy + (Y_ - LB - fy) / sy;
    const pk = inv(lerp(MAGE[d], LB + fy + sy * (vy - fy), 0.45)), ph = inv(MAGE[d] - 30), H = [vx + bx, Y(ph)], Kp = [vx + bx, Y(pk)];
    const a1 = (fram ? 14 : -12) * sv, a2 = (fram ? -50 : 46) * sv;
    const tr = () => { q.translate(0, LB); q.translate(0, fy); q.scale(1, sy); q.translate(0, -fy); q.translate(bx, -lyft); };
    for (const del of ['o', 'm', 'n']) {
      q.save(); vrid(H, a1); if (del === 'm') vrid(Kp, a2 / 2); if (del === 'n') vrid(Kp, a2); tr();
      q.beginPath(); if (del === 'o') q.rect(0, 0, 1024, pk); if (del === 'n') q.rect(0, pk, 1024, 1024 - pk);
      q.ellipse(vx, pk, KNA_R, KNA_R / sy, 0, 0, 7); q.clip(); q.drawImage(IM[d], 0, 0); q.restore();
    }
  }
  // fix 2 (1:19): juvret som en rund påse som sitter in under magen (ritas före kroppen, magens kant ligger över), två runda halvor,
  // fyra avsmalnande spenar i samma silhuett, mjuk rosa skuggning och vit kant bara runt utsidan
  function juver(st) {
    const [x, y] = JUV, w = 58, top = y - 22, bot = y + 32;
    const pase = new Path2D(); pase.moveTo(x - 0.8 * w, top); pase.bezierCurveTo(x - 1.05 * w, top + 24, x - 1.02 * w, bot - 4, x - 0.55 * w, bot);
    pase.quadraticCurveTo(x - 0.25 * w, bot + 5, x, bot - 3); pase.quadraticCurveTo(x + 0.25 * w, bot + 5, x + 0.55 * w, bot);
    pase.bezierCurveTo(x + 1.02 * w, bot - 4, x + 1.05 * w, top + 24, x + 0.8 * w, top); pase.closePath();
    const spenar = SPENX.map((dx, i) => { const dy = st.spene?.[i] || 0, sx = x + dx, p = new Path2D(), y0 = bot - 8 + (i % 3 ? 3 : 0);
      p.moveTo(sx - 8.5, y0); p.lineTo(sx - 6.5, bot + 22 + dy); p.quadraticCurveTo(sx, bot + 32 + dy, sx + 6.5, bot + 22 + dy); p.lineTo(sx + 8.5, y0); p.closePath(); return p; });
    q.save(); q.lineJoin = 'round'; q.strokeStyle = '#FFFDF6'; q.lineWidth = 10; for (const p of [pase, ...spenar]) q.stroke(p);
    const gs = q.createLinearGradient(0, bot - 6, 0, bot + 28); gs.addColorStop(0, '#F2A7B6'); gs.addColorStop(1, '#E2879C'); q.fillStyle = gs; for (const p of spenar) q.fill(p);
    const g = q.createRadialGradient(x - 0.3 * w, y - 6, 4, x, y, 1.25 * w); g.addColorStop(0, '#FAC9D2'); g.addColorStop(0.65, '#F2A9B8'); g.addColorStop(1, '#E28FA2');
    q.fillStyle = g; q.fill(pase);
    q.strokeStyle = 'rgba(196,96,118,0.35)'; q.lineWidth = 3; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, bot - 6); q.quadraticCurveTo(x - 2, y + 8, x, y - 4); q.stroke();
    q.fillStyle = 'rgba(255,255,255,0.4)'; q.beginPath(); q.ellipse(x - 0.5 * w, y + 10, 11, 6, -0.5, 0, 7); q.fill(); q.restore();
  }
  let forra = '';
  function rita(st) {
    const nyckel = JSON.stringify(st); if (nyckel === forra) return; forra = nyckel;
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, C.width, C.height); q.setTransform(1, 0, 0, 1, ox, oy);
    q.save(); if (st.klipp) { q.beginPath(); for (const [a, b, c, d] of st.klipp) q.rect(a, b, c - a, d - b); q.clip(); }
    q.translate(fx, fy); q.rotate(st.luta * GR); q.scale(1 - st.sq * 0.6, 1 + st.sq + st.andas); q.translate(-fx, -fy);
    q.translate(0, -LB);   // kon: kroppen lyfts benens extra längd (benen sträcks tillbaka ner till marken)
    const si = st.sitt || 0, SP = [fx + 0.3 * R.w, fy - 0.12 * R.h], sittK = () => { if (si) { q.translate(0, 0.14 * R.h * si); vrid(SP, 32 * si); } };
    const sy = 1 + LB / 195;
    let klar = false;
    for (const d of rig.lager) {
      if (d.startsWith('ora') || d === 'huvud') { if (!klar) { q.save(); sittK(); vrid(HV, -20 * si); huvud(st); q.restore(); klar = true; } continue; }
      q.save();
      if (d.startsWith('ben')) { const nr = +d.slice(4), par = (nr === 1 || nr === 4) ? 1 : 0, vx = P[d].vridpunkt[0], bx = st.bx ? st.bx[par ? 0 : 1] : 0, b = par ? st.ben[0] : st.ben[1];
        if (ko) { knan(d, bx, 8 * b, b, vx < fx, sy); q.restore(); continue; }
        if (si && vx < fx) { q.translate(vx, fy); q.scale(1 - 0.12 * si, 1 + 0.3 * si); q.translate(-vx, -fy); q.translate(0.16 * R.w * si, 0); }
        else if (si) { sittK(); q.translate(0.05 * R.w * si, -70 * si); }
        q.translate(bx, -26 * b); }
      else if (d === 'svans') { sittK(); q.translate(0, (SVANS_NED[n] || 0) * (1 - si)); vrid(P[d].vridpunkt, st.svans - SVANS_SITT * si); }
      else sittK();
      if (d === 'body' && ko) juver(st);
      q.drawImage(IM[d], 0, 0); q.restore();
    }
    q.restore(); T.needsUpdate = true;
  }
  function mun(st, dy = 0) {   // fix 1: kattens mun där den ritas (sitter, huvudet nickar/vrids)
    const si = st.sitt || 0, SP = [fx + 0.3 * R.w, fy - 0.12 * R.h], rot = (m, p, g) => m.translate(p[0], p[1]).rotate(g).translate(-p[0], -p[1]);
    let m = new DOMMatrix().translate(fx, fy).rotate(st.luta).scale(1 - st.sq * 0.6, 1 + st.sq + st.andas).translate(-fx, -fy);
    if (si) m = rot(m.translate(0, 0.14 * R.h * si), SP, 32 * si);
    m = rot(rot(m, HV, -20 * si).translate(-(st.fram || 0), st.ned), HV, st.hg);
    const q_ = m.transformPoint(new DOMPoint(MUN[0], MUN[1] + dy)); return [q_.x, q_.y];
  }
  // världen ↔ riggens px, från kortets fot (x, fot) och hållet (flip 1 = vänster, som riggen; −1 = höger); kroppens punkter lyfts LB
  const varld = ([px, py], x = k.m.position.x, fot = k.m.position.y, flip = Math.sign(k.m.scale.x || 1)) => v3(x + flip * (px - fx) * s, fot + (fy - py + LB) * s, k.m.position.z + 0.012);
  const iRigg = ([X0, X1, Y0, Y1], x, fot, flip) => { const px = X => fx + (X - x) / (s * flip), py = Y_ => fy - (Y_ - fot) / s, a = px(X0), b = px(X1);
    return [Math.min(a, b), py(Y1), Math.max(a, b), py(Y0)]; };
  return { n, k, rita, varld, mun, iRigg, s, MUN, HV, h, fx, fy, LB, hx: (HV[0] - fx) * s, mx: (MUN[0] - fx) * s, halv: R.w * s / 2 };
}

// ---- ljuset, skärpan, kritan ---- (ljuset, skärpan på figuren, kontaktskuggan, diset och molnskuggan: uppslag.js)
ljuset(scen, BONDGARD);
const DOF = djupskarpa(SC), KR = kritan(cam), { glimt, skarm } = KR;

// ---- tiderna och platserna ----
const VT = RM.VANDT, V0 = v => RR[v].v0, IN = v => S(v) + V0(v) + RM.VANDL + 0.1;
const IN_X = RM.IN_X, GANG = RM.GANG, gangTid = RM.gangTid;
const L1 = [-0.2, 0.18], L2 = [-0.45, 0.22], L3 = [0.05, 0.2];
const KO0 = [0.25, 0], KO1 = [0, 0], KO2 = [-0.25, 0];
// spenarnas mitt (spene 3 och 4) i kons rigg och var leoparden sitter: tassen vid spenarna (rörelseprovet MJ)
const SPENE_PX = JUV[0];   // spene 2 och 3:s mitt
const KATTUT = { kik: [0.35, 0.8], blink: 1.35, ora: 1.6, ut: [1.9, 2.7], stang: [2.75, 2.95] };   // 076 KATTUT, rad 04; fix 3 (0:16): luckan stängs när katten är ute, inte över den

// ---- djuren: rörelser som vägar (076) ----
const DJ = {}, INST = [];
async function inst(namn, n, upp, fran, o = {}) { const D = await djurRigg(n); const I = { namn, n, upp, D, vag: [], hall: [[-1, o.flip ?? 1]], fran, fas: o.fas ?? INST.length * 1.3, syns: o.syns || (() => true), klipp: o.klipp || (() => null) }; D.k.m.name = namn; INST.push(I); DJ[namn] = I; return I; }
const vag = (I, a, b, pts, typ = 'ga') => I.vag.push([a, b, pts.map(p => p.length === 2 ? [p[0], 0, p[1]] : p), typ]);
const hall = (I, t, f) => I.hall.push([t, f]);
const flipVid = (I, t) => I.hall.filter(([a]) => a <= t).at(-1)[1];
function langs(pts) { const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2], pts[i][1] - pts[i - 1][1])); return d; }
function pa(pts, u) { const d = langs(pts), L0 = d.at(-1) * u; let i = 1; while (i < pts.length - 1 && d[i] < L0) i++;
  const w = d[i] === d[i - 1] ? 1 : (L0 - d[i - 1]) / (d[i] - d[i - 1]); return pts[i - 1].map((v, j) => lerp(v, pts[i][j], k01(w))); }
function lage_(I, t) {
  let cur = I.fran.length === 2 ? [I.fran[0], 0, I.fran[1]] : I.fran;
  for (const [a, b, pts, typ] of I.vag) {
    if (t < a) break;
    if (t <= b) { const u = (t - a) / (b - a), e = typ === 'hopp' ? mjuk(u) : 0.12 * u + 0.88 * mjuk(u), p = pa(pts, e), L0 = langs(pts).at(-1);
      const kliv = Math.max(0.06, (typ === 'trav' ? 1.3 : 1.0) * I.D.h);
      return { p, u, e, typ, steg: Math.max(2, 2 * Math.round(L0 / kliv)), a, b }; }
    cur = pts.at(-1);
  }
  return { p: cur, u: 0, typ: null };
}
const dampa = (t, f, d) => t < 0 ? 0 : Math.exp(-d * t) * Math.sin(2 * PI * f * t);
function gladHopp(t, t0, hh) {
  const sats = Math.sin(PI * k01((t - t0) / 0.25)), luft = Math.sin(PI * k01((t - t0 - 0.25) / 0.5)), landa = dampa(t - t0 - 0.75, 2.2, 5);
  return { y: 0.12 * hh * luft, sq: -0.05 * sats - 0.06 * landa + 0.035 * luft, gl: bump(t0 + 0.3, t0 + 2.2, t, 0.3), luft };
}
function stall0(t, fas) { return { ben: [0, 0], ned: 1.5 * Math.sin(t * 0.45 + 2 * fas), hg: 3 * Math.sin(t * 0.9 + fas) + 2 * Math.sin(t * 0.37 + 3 * fas),
  oron: [3 * Math.sin(t * 1.7 + fas) + 11 * Math.sin(PI * k01(((t + 3 * fas) % 5.3) / 0.25)), -3 * Math.sin(t * 1.3 + fas) - 9 * Math.sin(PI * k01(((t + 3 * fas + 2.4) % 6.1) / 0.25))],
  svans: 9 * Math.sin(t * 1.6 + fas) + 4 * Math.sin(t * 3.7 + 2 * fas),
  bl: [0, 1.7].reduce((m, o) => Math.min(m, 1 - 0.9 * Math.sin(PI * k01(((t + fas + o) % 4.1) / 0.16))), 1), mu: 0, tu: 0, gl: 0, sq: 0, fram: 0, luta: 0.8 * Math.sin(t * 0.7 + fas), andas: 0.014 * Math.sin(t * 2 * PI / 2.8 + fas), nos: 0, ox: 0, oy: 0 }; }
function ga(st, u, steg = 4, trav = false) {
  const fas = PI * steg * u, fart = u > 0 && u < 1 ? Math.sin(PI * u) : 0, A_ = Math.max(0, Math.sin(fas)) ** 2, B_ = Math.max(0, -Math.sin(fas)) ** 2, sv2 = 18 * Math.cos(fas) * Math.min(1, 2.5 * fart);
  return { ...st, ben: [A_, B_], bx: [sv2, -sv2], luta: -2 * fart + 1.6 * Math.sin(2 * fas) * fart, hg: st.hg + (trav ? 5 : 3.5) * Math.sin(2 * fas + 0.9) * fart, ned: st.ned + 3 * Math.cos(2 * fas) * fart,
    svans: st.svans + 9 * fart * Math.sin(fas - 0.5), oron: st.oron.map((v, i) => v + 8 * fart * Math.sin(2 * fas - 0.8 + 0.6 * i)),
    sq: st.sq - 0.016 * Math.abs(Math.cos(fas)) * fart, gupp: (trav ? 9 : 6) * (A_ + B_), andas: 0 };
}
const nicka = (st, t, t0) => { const nk = bump(t0 - 0.1, t0 + 0.7, t, 0.2); st.ned += 14 * nk; st.hg += 6 * nk; st.gl = Math.max(st.gl, nk); };
const hoppa = (st, t, t0, h, o) => { const g = gladHopp(t, t0, h); o.y += g.y; st.sq += g.sq; st.gl = Math.max(st.gl, g.gl); };

// munnen följer ljudets styrka (munljud.json). Varje djurljud har en ägare: kon, katten eller en av kattungarna
const MUNL = await (await fetch(new URL('./munljud.json', import.meta.url))).json();
const KU_AGARE = { '33': ['ku3'], '28': ['ku1', 'ku1'], '30': ['ku1'], '31': ['ku2', 'ku3'], '32': ['ku2'], '38': ['ku3', 'ku2', 'ku1'], '41': ['ku3'], '47': ['ku1'] };
const MUNT = { ko: [], katt: [], ku1: [], ku2: [], ku3: [] };
for (const r of RAD) { let j = 0;
  for (const [f, o] of r.ljud || []) { if (!MUNL.env[f]) continue; const e = [r.s + o, MUNL.env[f]];
    if (/^mu\//.test(f)) MUNT.ko.push(e);
    else if (/^kattunge-mjau\//.test(f)) MUNT[KU_AGARE[r.id]?.[j++] || 'ku1'].push(e);
    else if (/^mjau-puttar\//.test(f)) MUNT.ku3.push(e);
    else if (/^mjau/.test(f)) MUNT.katt.push(e); } }
function munLjud(n, t) {
  let m = 0;
  for (const [a, e] of MUNT[n]) { const i = (t - a) * MUNL.hz; if (i < -1 || i > e.length) continue;
    const j = Math.floor(i), v = k => e[Math.max(0, Math.min(e.length - 1, k))] ?? 0; m = Math.max(m, (v(j - 1) + 2 * v(j) + v(j + 1)) / 4 * (i < 0 || i >= e.length ? 0.5 : 1)); }
  return m;
}

// ---- kattluckans hål (y över sidan) ----
const HAL_L = [LUCKHAL[0], LUCKHAL[1], LADFOT + LUCKHAL[2], LADFOT + LUCKHAL[3]], LYFT_L = LADFOT + LUCKHAL[2] - SIDA;
const Z_LAD = LAD[1] + 0.008, LMID = (LUCKHAL[0] + LUCKHAL[1]) / 2, BRED = 9;
const VANSTER_OM = x => [-BRED, x, -BRED, BRED];
const iLuckan = (t, z, ut0) => z > Z_LAD + 0.025 ? null : t < ut0 ? [HAL_L] : [HAL_L, VANSTER_OM(HAL_L[0])];

// ---- leopardens mått mot kon: kon skapas efter MJT (benens längd), pallen och leoparden läggs vid spenarna ----
const KO2_ = await inst('ko2', 'ko', 2, KO0, { fas: 0.4 });
const KD = KO2_.D, spenX = kx => kx + (SPENE_PX - KD.fx) * KD.s;
const JUVX = spenX(KO2[0]), JUVX1 = spenX(KO1[0]), JUVX0 = spenX(KO0[0]);
const MJ = { x: JUVX - (MJT.x - 0), z: 0.13 };   // leoparden på pallen: vänster tass vid spenarna (MJT mätt med leoparden i x 0)
const PALLP = [MJ.x + 0.01, MJ.z - 0.012];
// hinkens platser [x, z] på marken: där hon ställer den (z: hennes z + 0,015, hinken hänger i tassen framför henne)
const HZ = z => z + 0.015, STA = B => [B[0] - DXH, B[1] - 0.015];   // där hon står när hon ställer ner eller tar upp hinken B
const SP23 = 0;
// fix 2 (1:29): hinken närmare kon, in under magen (0,12 → 0,06); hon kliver ett steg tillbaka efteråt (BAK), så att juvret och hinken syns
const B16 = [JUVX0, HZ(0.06)], B17 = [JUVX1, HZ(0.06)], B20 = [JUVX - SP23, HZ(0.12)];
const BAK = B => [STA(B)[0] - 0.15, STA(B)[1] + 0.06];
const B28 = [L3[0] + DXH, HZ(L3[1])];
// hällningen: höger tass lyft, hinken lutad 72° medsols runt tassen; pipen (hinkens högra övre kant) över den stora skålens mitt
const HW = HINKH * 1213 / 1668, LUT = -72 * GR;
const rotP = (p, c, a) => v3(c.x + (p.x - c.x) * Math.cos(a) - (p.y - c.y) * Math.sin(a), c.y + (p.x - c.x) * Math.sin(a) + (p.y - c.y) * Math.cos(a), p.z);
const PIP1 = (() => { const c = HALL1, fot = v3(c.x, c.y - 0.93 * HINKH, c.z); return rotP(v3(fot.x + 0.36 * HW, fot.y + 0.6 * HINKH, fot.z), c, LUT); })();
const P37 = [SKAL_S[0] - PIP1.x - 0.005, SKAL_S[1] - 0.005];   // där hon står när hon häller
const P38 = [0.12, 0.3], B38 = [P38[0] + DXH, HZ(P38[1])];
const B11 = HINK1, P11 = STA(B11);

// ---- de övriga djuren ----
const S04 = S('04'), S05 = S('05'), S06 = S('06'), S12 = S('12'), S13 = S('13'), S16 = S('16'), S17 = S('17'), S18 = S('18'), S19 = S('19'), S20 = S('20');
const S21 = S('21'), S22 = S('22'), S23 = S('23'), S24 = S('24'), S25 = S('25'), S26 = S('26'), S27 = S('27'), S28 = S('28'), S30 = S('30'), S31 = S('31');
const S32 = S('32'), S33 = S('33'), S37 = S('37'), S38 = S('38'), S41 = S('41'), S42 = S('42');
// uppslag 1: katten ut genom kattluckan (076 KATTUT), till sin lilla skål, och efter leoparden ut till höger (vänder vid klippet till rad 12)
const KATT_UT = [0.78, 0.06], KATT_SKAL = [0.56, 0.0];
const K1 = await inst('katt1', 'katt', 1, [LMID + 0.2, LYFT_L, Z_LAD], { syns: t => t > S04 + KATTUT.kik[0], klipp: (t, x, z) => iLuckan(t, z, S04 + KATTUT.ut[0]) });
{ const x0 = LMID - K1.D.hx;
  vag(K1, S04 + KATTUT.kik[0], S04 + KATTUT.kik[1], [[x0 + 0.12, LYFT_L - 0.03, Z_LAD], [x0, LYFT_L - 0.03, Z_LAD]], 'smyg');
  vag(K1, S04 + KATTUT.ut[0], S04 + KATTUT.ut[1], [[x0, LYFT_L - 0.03, Z_LAD], [x0 - 0.06, LYFT_L * 0.6, Z_LAD + 0.08], [KATT_UT[0], 0, KATT_UT[1]]], 'hopp');
  vag(K1, S05 + 0.45, S05 + 1.45, [KATT_UT, KATT_SKAL]);
  hall(K1, S12, -1); vag(K1, S12 + 1.6, S12 + V0('12') - 0.05, [KATT_SKAL, [KATT_SKAL[0] + 0.1, 0.2], [2.2, 0.24]], 'trav'); }
// uppslag 2: katten in efter leoparden (vänd åt höger), åt sidan när leoparden går till höet, under kons hals vid tredje strålen
const KATT2 = [-0.72, 0.26], KATT18 = [-1.0, 0.3], KATT20 = [-0.56, 0.24], KATT23 = [JUVX - 0.24, 0.15];
const K2 = await inst('katt2', 'katt', 2, [IN_X - 0.3, KATT2[1]], { flip: -1 });
vag(K2, IN('12') + 0.6, IN('12') + 0.6 + gangTid([IN_X - 0.3, 0], [KATT2[0], 0]), [[IN_X - 0.3, KATT2[1]], KATT2]);
hall(K2, S18, 1); vag(K2, S18 + 0.1, S18 + 1.0, [KATT2, KATT18]);
hall(K2, S20, -1); vag(K2, S20 + 0.2, S20 + 1.2, [KATT18, KATT20]);
vag(K2, S22 + 1.0, S22 + 2.4, [KATT20, KATT23]);
vag(K2, S27 + 1.8, S27 + V0('27') - 0.05, [KATT23, [KATT23[0] + 0.1, 0.24], [2.2, 0.26]], 'trav');
// kon på uppslag 2: betar vid KO0, två steg till KO1 (rad 16), två till KO2 (rad 17)
// fix 2 (1:29): kon går först när leoparden ställt ner hinken och nickat
const KO_GA16 = [S16 + 3.0, S16 + 3.9], KO_GA17 = [S17 + 3.5, S17 + 4.4];
const NICK16 = [S16 + 2.6, S17 + 3.1], CHOCK = [S16 + 3.4, S17 + 3.9];   // leoparden nickar nöjt, sedan förvånad när kon går
vag(KO2_, ...KO_GA16, [KO0, KO1]); vag(KO2_, ...KO_GA17, [KO1, KO2]);
// uppslag 3: katten in efter leoparden; kattungarna ur luckan (rad 30–31); alla till den lilla skålen (rad 33); på sina tal till skålarna (rad 38)
const ING3 = RM.ING3;
const K3 = await inst('katt3', 'katt', 3, [IN_X - 0.3, 0.08], { flip: -1 });
const SATT3 = [0.31, 0.06], KIN3 = S28 + 0.5 + gangTid([IN_X - 0.3, 0], [SATT3[0], 0]);   // fix 4 (2:58): kattmamman går fram och sätter sig
vag(K3, S28 + 0.5, KIN3, [[IN_X - 0.3, SATT3[1]], SATT3]);
const LUT_T = { ku1: [S30 + 0.15, S30 + 0.35, S30 + 0.9, [0.84, 0.08]], ku2: [S31 + 0.25, S31 + 0.4, S31 + 0.8, [0.98, 0.07]], ku3: [S31 + 1.25, S31 + 1.4, S31 + 1.8, [0.82, 0.13]] };
for (const [n, [p0, p1, p2, mal]] of Object.entries(LUT_T)) {
  const K = await inst(n + '_3', n, 3, [LMID + 0.15, LYFT_L, Z_LAD], { syns: t => t > p0, klipp: (t, x, z) => iLuckan(t, z, p1) }), x0 = LMID - K.D.hx;
  vag(K, p0, p1, [[x0 + 0.08, LYFT_L, Z_LAD], [x0, LYFT_L, Z_LAD]], 'smyg');
  vag(K, p1, p2, [[x0, LYFT_L, Z_LAD], [lerp(x0, mal[0], 0.5), LYFT_L + 0.03, lerp(Z_LAD, mal[1], 0.5)], [mal[0], 0, mal[1]]], 'hopp');
}
vag(DJ.ku1_3, S31 - 0.1, S31 + 0.75, [[0.84, 0.08], [0.64, 0.1]]);
// fix 4 (Sanna 12/12, 3:05–3:18): rad 32: de går i lugn takt fram mot hinken och ställer sig på rad med luft emellan, den närmaste först.
// Rad 33 (klipp): de kommer in från höger och går framåt till den lilla skålen (förut gick de baklänges): kattmamman till vänster om skålen,
// den bruna till höger, den grå kikar fram bakom, den svarta får inte plats och skuttar undan.
const R31 = { ku1: [0.64, 0.1], ku2: [0.98, 0.07], ku3: [0.82, 0.13] }, R32 = { ku1: [0.36, 0.29], ku2: [0.66, 0.22], ku3: [0.51, 0.27] }, ORD32 = { ku1: 0, ku3: 0.25, ku2: 0.5 };
for (const n of ['ku1', 'ku2', 'ku3']) vag(DJ[n + '_3'], S32 + 0.05 + ORD32[n], S32 + 1.45 + ORD32[n], [R31[n], R32[n]]);
hall(K3, S33, -1);
const FLIP38 = { ku2: -1, katt: -1, ku3: 1, ku1: 1 }, DJ3N = n => n === 'katt' ? K3 : DJ[n + '_3'];
// framåtsträckt huvud (st.fram, riggens px) när katten når ner i en skål; platsen räknas från huvudets mitt
const FRAM = Object.fromEntries(['katt', 'ku1', 'ku2', 'ku3'].map(n => [n, 0.15 * DJ3N(n).D.h / DJ3N(n).D.s]));
const vidSkal = (n, hx, z) => [hx - FLIP38[n] * (DJ3N(n).D.hx - FRAM[n] * DJ3N(n).D.s), z];
const R33 = { katt: vidSkal('katt', SKAL_L[0] - 0.042, SKAL_L[1] - 0.026), ku1: vidSkal('ku1', SKAL_L[0] + 0.036, SKAL_L[1] - 0.02), ku2: [SKAL_L[0] + 0.21, SKAL_L[1] - 0.07], ku3: [SKAL_L[0] + 0.2, SKAL_L[1] + 0.06] };
vag(K3, S33, S33 + 0.9, [[R33.katt[0] - 0.1, R33.katt[1]], R33.katt]);   // börjar på klippet: med S33 + 0.1 stod katten i tre rutor på sin gamla plats och hoppade sedan bakåt (2026-12-27)
const IN33 = { ku1: [0.72, 0.0], ku2: [0.88, -0.11], ku3: [1.0, 0.05] };
for (const [n, d] of [['ku1', 0], ['ku2', 0.15], ['ku3', 0.3]]) vag(DJ[n + '_3'], S33, S33 + 0.001, [IN33[n], IN33[n]], 'smyg'), vag(DJ[n + '_3'], S33 + d, S33 + d + 1.25, [IN33[n], R33[n]]);
const PUTT = [S33 + 1.9, S33 + 2.35], PUTTAD = [0.8, 0.1];
vag(DJ.ku3_3, ...PUTT, [R33.ku3, PUTTAD], 'hopp');
// rad 38: på sina tal (pop-ljuden), högst två vid varje skål: den grå och den svarta vid den stora, katten och den bruna vid den lilla.
// fix 5 (Sanna 13/12, 3:25: den grå hoppade till en ny plats vid klippet): inget klipp och inga flyttar. Den grå smyger fram och vänder sig
// bakom leoparden medan hon häller, katten och den bruna står kvar vid sin skål, och kameran glider från hällningen till räkningen
const RAKNA = ['ku3', 'ku2', 'katt', 'ku1'], ORD = RR['38'].ljud.filter(([f]) => /^pop\//.test(f)).map(([, o]) => S38 + o - 0.05);
// den bruna står bakom den lilla skålen med huvudet över den, så att den inte hamnar bakom den grå (siffrorna klumpade sig)
// huvudet framför skålens kant (rörelseprovet): kroppen bredvid, huvudet över kanten, djuret lite framför skålen
// fix 1 (3:18): katterna står bakom skålen, så att huvudet doppas ner i skålen och kanten går framför munnen
// fix 2 (3:36): katterna står strax framför skålen i djup, men allt bakom skålens framvägg klipps bort (skalKlipp), så att kroppen står
// bakom skålen och huvudet syns nere i mjölken
// fix 3 (3:33): enklare. Huvudet mitt över var sin halva av skålen (två per skål, från var sin sida), kroppen utåt; platsen räknas från huvudet
// fix 4 (3:57): skålarna är runda och huvudet står inne i dem på riktigt: kroppen utanför, huvudet sträckt fram över kanten, nosen i mjölken
const VANTA38 = { ku2: [0.54, 0.09], ku3: PUTTAD };
const DRICK = { ku2: vidSkal('ku2', SKAL_S[0] - 0.033, SKAL_S[1] - 0.018), ku3: vidSkal('ku3', SKAL_S[0] + 0.033, SKAL_S[1] - 0.014), katt: R33.katt, ku1: R33.ku1 };
// rad 41 (fix 1): den svarta kattungen kliver ett steg bakåt och fram ur skålen, så att mjölken på nosen syns ovanför kanten
const NOS41 = [SKAL_S[0] + 0.21, SKAL_S[1] + 0.05];
vag(DJ.ku2_3, S37 + 2.3, S37 + 3.6, [R33.ku2, VANTA38.ku2]); hall(DJ.ku2_3, S37 + 3.75, FLIP38.ku2);
RAKNA.forEach((n, i) => { if (VANTA38[n]) vag(DJ3N(n), ORD[i] - 0.2, ORD[i] + 0.5, [VANTA38[n], DRICK[n]]); });
vag(DJ.ku3_3, S41, S41 + 0.001, [NOS41, NOS41], 'smyg');   // fix 4: vid klippet, så att den inte går genom skålkanten
// kon på uppslag 3: in från vänster bakom staketet (rad 42)
const KO3 = await inst('ko3', 'ko', 3, [IN_X, -0.44], { fas: 1.1, flip: -1, syns: t => t > S42 });   // fix 4: syns först på sin rad (2:46: hon stod halv i kanten), huvudet mot ladan (4:09)
vag(KO3, S42 + 0.3, S42 + 2.5, [[IN_X, -0.44], [-0.78, -0.44]]);

// ---- hinken: på marken eller i höger tass. HUK: [start, slut, 'upp' | 'ner', plats] (hon hukar, tar eller ställer ner hinken mitt i) ----
const KRITAN_HINK = S('10') + 0.6;   // kritan har fyllt i hinken
const HUK = [[S('11') + 0.9, S('11') + 1.9, 'upp', B11], [S16 + 1.0, S16 + 2.1, 'ner', B16], [S17 + 0.5, S17 + 1.1, 'upp', B16], [S17 + 1.6, S17 + 2.6, 'ner', B17],
  [S20 + 1.4, S20 + 2.0, 'upp', B17], [S20 + 2.6, S20 + 3.1, 'ner', B20], [S26 + 1.6, S26 + 2.4, 'upp', B20], [S28 + 0.1 + ING3 + 0.1, S28 + 0.1 + ING3 + 0.7, 'ner', B28],
  [S37 + 0.1, S37 + 0.8, 'upp', B28], [S38 + 0.0, S38 + 0.6, 'ner', B38]];
const hukB = t => HUK.reduce((m, [a, b]) => Math.max(m, bump(a, b, t, (b - a) * 0.42)), 0);
function hinkLage(t) {   // { mark: [x, z] } eller { tass: true }
  let e = null; for (const h of HUK) if (h[0] <= t) e = h;
  if (!e) return { mark: B11 };
  const mitt = (e[0] + e[1]) / 2, [, , typ, Bp] = e;
  return (typ === 'upp') === (t >= mitt) ? { tass: true } : { mark: Bp };
}
// mjölken: nivå 0–3. Två strålar per rad 21 och 22, full i närbilden (rad 24); hällningen tömmer den (rad 37)
const MJOLKA = [S21 + 0.2, S24 - 0.1];   // tassen drar
function niva(t) {
  if (t < S21 + 1.4) return 0; if (t < S22 + 1.4) return 1; if (t < S24) return 2;
  if (t < S37 + 3.0) return 3; if (t < S37 + 3.9) return 2; return 1;
}
// hällningen (rad 37): lyft, ansats, lutning
const H37 = { lyft: [S37 + 1.5, S37 + 2.1], ans: [S37 + 1.65, S37 + 1.95], luta: [S37 + 2.1, S37 + 2.6], tillbaka: [S37 + 4.6, S37 + 5.1], ner: [S37 + 5.0, S37 + 5.4], strale: [S37 + 2.3, S37 + 4.6] };
const hallaNu = t => { if (t < H37.lyft[0] - 0.1 || t > H37.ner[1] + 0.05) return null;
  return { lyft: 0.65 + 0.35 * mjuk((t - H37.lyft[0]) / 0.5) * (1 - mjuk((t - H37.ner[0]) / 0.4)) - 0.65 * (1 - mjuk((t - H37.lyft[0] + 0.1) / 0.3)) * 0,
    ans: bump(H37.ans[0], H37.ans[1], t, 0.12), lu: mjuk((t - H37.luta[0]) / 0.5) * (1 - mjuk((t - H37.tillbaka[0]) / 0.5)) }; };

// ---- leopardens väg: [start, slut, från, till] ----
const ENTRE = gangTid([IN_X, L1[1]], L1);
const SIT = [S20 + 3.8, S20 + 5.4], RES = [S26 + 0.0, S26 + 1.0];   // sätter sig på pallen, reser sig
const REDO = S20 + RM.R20.nu + L_('51') - 0.3;   // fix 1 (1:47): vänder sig mot juvret och sträcker fram tassen efter repliken
const LVAG = [[S('03') + 0.2, S('03') + 0.2 + ENTRE, [IN_X, L1[1]], L1],
  [S('11') + 0.0, S('11') + 0.8, L1, P11], [S12 + 1.0, S12 + V0('12') - 0.05, P11, [1.75, P11[1] + 0.04]],
  [IN('12'), IN('12') + gangTid([IN_X, L2[1]], L2), [IN_X, L2[1]], L2],
  [S('15') + 0.0, S('15') + 0.75, L2, [-0.15, 0.2]], [S16 + 0.0, S16 + 1.0, [-0.15, 0.2], STA(B16)], [S16 + 2.1, S16 + 2.6, STA(B16), BAK(B16)],
  [S17 + 0.0, S17 + 0.5, BAK(B16), STA(B16)], [S17 + 1.1, S17 + 1.6, STA(B16), STA(B17)], [S17 + 2.6, S17 + 3.1, STA(B17), BAK(B17)], [S18 + 0.1, S18 + 1.5, BAK(B17), [-0.62, 0.15]],
  [S20 + 0.0, S20 + 1.4, [-0.62, 0.15], STA(B17)], [S20 + 2.0, S20 + 2.6, STA(B17), STA(B20)], [S20 + 3.1, SIT[0], STA(B20), [MJ.x, MJ.z]],
  [RES[1], S26 + 1.6, [MJ.x, MJ.z], STA(B20)], [S27 + 1.0, S27 + V0('27') - 0.05, STA(B20), [1.75, 0.18]],
  [IN('27'), IN('27') + ING3, [IN_X, L3[1]], L3],
  [S37 + 0.8, S37 + 1.45, L3, P37], [S37 + 5.4, S37 + 6.0, P37, [P38[0] + 0.05, P38[1]]], [S38 + 0.0, S38 + 0.4, [P38[0] + 0.05, P38[1]], P38]];
LVAG.sort((a, b) => a[0] - b[0]);
const gaM = u => 0.6 * u + 0.4 * mjuk(u), gaN = (f, t) => 2 * Math.max(2, Math.round(Math.hypot(t[0] - f[0], t[1] - f[1]) / 0.26));
function lvag(t) {   // [x, z, gång 0–1, riktning, stegfas]
  let cur = LVAG[0][2];
  for (const [a, b, f, ti] of LVAG) {
    if (t < a) break;
    if (t <= b) { const u = k01((t - a) / (b - a)), e = gaM(u); return [lerp(f[0], ti[0], e), lerp(f[1], ti[1], e), bump(a, b, t, 0.25) * (Math.hypot(ti[0] - f[0], ti[1] - f[1]) > 0.03 ? 1 : 0), Math.sign(ti[0] - f[0]) || 1, gaN(f, ti) * e / 2.4]; }
    cur = ti;
  }
  return [cur[0], cur[1], 0, 0, 0];
}
// hötussen: tas ur höstacken med vänster tass, går över till höger och hålls fram till kon (rad 18–19)
const HOSTACK = U.UPP[2].find(k => k.h === 0.42);
const HO = { ta: [S18 + 1.5, S18 + 2.3], over: [S18 + 2.3, S18 + 2.8], fram: [S18 + 2.6, S19 + 3.2], bett: [0.3, 0.9, 1.5].map(o => S19 + o) };
const KO_ATER = [S18 + 2.7, S19 + 2.6];   // kon sänker huvudet till tassen

const KOBET = [120, 90];   // QA 26/12: kons huvud ner och fram till tassen (riggens px)
// ---- djurens ställning vid t ----
function titta(I, t) {   // vart djuret tittar (världens x), eller null = barnet
  const r = rad(t), id = r.id, nm = I.namn;
  if (['43', '44', '45', '46', '47', '48', '49', '38', '38a'].includes(id)) return null;
  if (nm === 'katt1' && id === '05' && t > S05 + 2.2) return lvag(t)[0];
  if (nm === 'katt3' && id === '32') return B28[0];
  if (nm.endsWith('_3') && id === '32') return B28[0];
  const lx = lvag(t)[0]; return r.st.upp === I.upp && Math.abs(lx) < 1.5 && t > S('03') + 3 ? lx : null;
}
const MUNNAMN = I => I.n === 'ko' ? 'ko' : I.n;
function djurNu(I, t) {
  const D = I.D, h = D.h, n = I.n, ku = n.startsWith('ku'), l = lage_(I, t), nm = I.namn;
  let st = stall0(t, I.fas), [x, y, z] = l.p; const o = { y: 0 };
  if (l.typ && l.typ !== 'smyg' && l.u > 0 && l.u < 1) {
    if (l.typ === 'hopp') { const b = Math.sin(PI * l.e); o.y += 0.03 * b; st.sq += 0.05 * b - 0.06 * bump(l.a, l.a + 0.15, t, 0.06); st.luta += (ku ? -14 : -6) * b; }
    else { st = ga(st, l.e, l.steg, l.typ === 'trav'); o.y += st.gupp * D.s; }
  }
  for (const [a, , , typ] of I.vag) { const an = bump(a - 0.35, a + 0.05, t, 0.12) * (typ === 'smyg' ? 0 : 1); st.sq -= 0.05 * an; st.hg -= 4 * an; }
  st.mu = Math.max(st.mu, munLjud(MUNNAMN(I), t));
  // uppslag 1: katten
  if (nm === 'katt1') {
    st.bl = Math.min(st.bl, 1 - 0.95 * bump(S04 + KATTUT.blink, S04 + KATTUT.blink + 0.18, t, 0.06)); st.oron[0] += 24 * Math.sin(PI * k01((t - S04 - KATTUT.ora) / 0.3));
    nicka(st, t, lj('04', /mjau-gullig/) - 0.15);
    st.sitt = mjuk((t - S04 - KATTUT.ut[1] - 0.2) / 0.45) * (1 - mjuk((t - S05 + 0.15) / 0.45));   // fix 1 (0:18): sätter sig när hon landat
    const nos = bump(S05 + 1.5, S05 + 2.35, t, 0.25); st.ned += 34 * nos; st.hg -= 8 * nos;   // nosar ner i den tomma skålen
    st.hg += 6 * bump(lj('05', /mjau-gullig/) - 0.3, lj('05', /mjau-gullig/) + 0.8, t, 0.2);   // tittar upp på leoparden
    nicka(st, t, lj('06', /mjau-gullig/) - 0.2); }
  // uppslag 2: kon
  if (nm === 'ko2') {
    const bet = 1 - mjuk((t - S('14') - 0.0) / 0.35);   // betar tills hon lyfter huvudet på rad 14
    st.ned += 45 * bet; st.hg -= 6 * bet; st.mu = Math.max(st.mu, 0.3 * bet * Math.max(0, Math.sin(t * 2 * PI * 1.1)));
    nicka(st, t, lj('15', /^mu/) - 0.2);
    const nosa = bump(S17 + 4.5, S18 + 0.6, t, 0.3); st.ned += 22 * nosa; st.hg -= 5 * nosa;   // nosar mot höstacken
    // äter hö ur tassen (rörelseprovet del 7): huvudet ner till tassen, tuggar efter varje bett, svansen viftar
    const ner = bump(KO_ATER[0], KO_ATER[1], t, 0.4); st.ned += KOBET[0] * ner; st.fram += KOBET[1] * ner; st.hg -= 6 * ner;   // QA 26/12: mulen når fram till tassen
    for (const b of HO.bett) st.mu = Math.max(st.mu, 0.5 * bump(b, b + 0.5, t, 0.05) * Math.abs(Math.sin((t - b) * 2 * PI * 2.6)));
    st.svans += 14 * bump(S19, S20, t, 0.3) * Math.sin(t * 5);
    // mjölkningen: spenarna följer tassen, öronen lyssnar när det börjar
    const r = t - MJOLKA[0], fas = Math.sin(2 * PI * 2.2 * r), k = bump(MJOLKA[0], MJOLKA[1], t, 0.3);
    st.spene = [0, 0, 5 * k * Math.max(0, fas), 5 * k * Math.max(0, -fas)];
    st.oron = st.oron.map(v => v - 10 * bump(S21 + 0.2, S21 + 1.2, t, 0.2));
    st.mu = Math.max(st.mu, 0.25 * Math.max(0, Math.sin(t * 2 * PI * 0.9)) * bump(S20, S25, t, 0.4));   // tuggar lugnt
    const tack = bump(M('25', '24'), slut('25'), t, 0.3); st.ox += 0.9 * tack; st.hg -= 6 * tack;   // tittar mot leoparden: "Tack, kon!"
    nicka(st, t, lj('25', /^mu/) - 0.2); }
  if (nm === 'ko3') { st.hg -= 5 * bump(S42 + 2.5, S42 + 3.1, t, 0.2); nicka(st, t, lj('46', /^mu/) - 0.2); }
  if (nm === 'katt2') {
    // under kons hals vid tredje strålen: sitter, öppen mun mot juvret, blinkar när den träffar, slickar sig och fnissar
    const sit = mjuk((t - S22 - 2.4) / 0.5) * (1 - mjuk((t - S27 - 1.2) / 0.4)); st.sitt = sit;
    const T23 = t - S23; st.mu = Math.max(st.mu, sit * (T23 < 1.0 ? 0.9 * mjuk((T23 + 0.3) / 0.4) : 0));
    st.tu = Math.max(st.tu, 0.9 * bump(S23 + 1.2, S23 + 2.0, t, 0.15) * (0.6 + 0.4 * Math.sin(T23 * 18)));
    if (T23 > 0.95 && T23 < 1.15) st.bl = 0.1; st.gl = Math.max(st.gl, bump(S23 + 1.9, S23 + 3.2, t, 0.3)); }
  // uppslag 3: kattmamman sitter från att hon gått in tills de går till skålen (fix 4)
  if (nm === 'katt3' && t < S33) { st.sitt = mjuk((t - KIN3 - 0.15) / 0.45); st.oron = st.oron.map((v, i) => v + (i ? 14 : -14) * VICK3.reduce((m, v0) => Math.max(m, bump(v0, v0 + 0.5, t, 0.1)), 0));
    for (const v of [S30 + 1.0, S31 + 1.0]) nicka(st, t, v); }
  if (nm.endsWith('_3') && ku) { const i = +n[2] - 1;
    if (t < S('32')) st.hg += 4 * Math.sin((t - S30) * 2 * PI * 0.8);
    const nosa = bump(S32 + 1.0, S32 + 2.4, t, 0.3); st.hg -= 6 * nosa; st.ned += 8 * nosa; }
  if (nm === 'ku3_3') {
    const ut = bump(PUTT[0], S('34') + 0.4, t, 0.3); st.oron = st.oron.map((v, i) => v + (i ? -1 : 1) * 18 * ut); st.oy = -1.2 * ut; st.hg += 6 * ut;   // öronen ner, tittar upp
    const spets = bump(S('35') + 0.4, S('35') + 1.6, t, 0.2); st.oron = st.oron.map((v, i) => v - (i ? -1 : 1) * 14 * spets);   // spetsar öronen när skålen fylls
    // rad 41: mjölk på nosen, tittar upp, blinkar, slickar sig, fnissar
    st.nos = Math.max(st.nos, mjuk((t - S('40') - 0.6) / 0.3));
    const upp = bump(S41 - 0.1, slut('41'), t, 0.3); st.oy = Math.min(st.oy, -1.5 * upp);
    if (t > S41 + 1.15 && t < S41 + 1.3) st.bl = 0.1;
    st.tu = Math.max(st.tu, 0.8 * bump(S41 + 1.3, S41 + 1.9, t, 0.1)); st.gl = Math.max(st.gl, bump(S41 + 1.9, slut('41'), t, 0.3)); }
  if (I.upp === 3 && (ku || n === 'katt')) {   // dricker (rörelseprovet del 6): huvudet ner till mjölken, lappar i egen takt, blundar en stund
    // fix 4 (3:57): huvudet sträcks fram över kanten och stannar nere, tungan lappar i lugn takt, fyra lapp och en liten paus; öronen faller bak,
    // svansen svajar mjukt och kroppen hukar lite. Rad 33: samma sträckning ner i den tomma skålen, huvudet högre
    const i = RAKNA.indexOf(n), a = S('39') + LAPP[i][0], b = n === 'ku3' ? S41 - 0.35 : slut('41') - 0.2;
    const ner = mjuk((t - a + 0.5) / 0.6) * (1 - mjuk((t - b) / 0.4));
    const nosa = n === 'katt' || n === 'ku1' ? bump(S33 + 1.2, S37 + 0.2, t, 0.35) : 0, fr = Math.max(mjuk((t - ORD[i] + 0.1) / 0.5) * (1 - mjuk((t - (n === 'ku3' ? b : 1e9)) / 0.4)), nosa);
    st.fram += FRAM[n] * fr; st.ned += 8 * fr; if (nosa) { const tom = bump(S33 + 1.3, S33 + 2.5, t, 0.3); st.ned += (NEDDRICK[n] ?? 40) * 0.8 * tom; st.hg -= 8 * tom; }
    if (ner > 0.001) { const { l, d } = lapp(i, t);
      st.hg = lerp(st.hg, -7 - 2.5 * l, ner); st.ned += ((NEDDRICK[n] ?? 40) - 8 + 4 * l) * ner; st.tu = Math.max(st.tu, 0.8 * l * ner); st.mu *= 1 - ner;
      st.ox = -0.5 * flipVid(I, t) * ner; st.oy = 1.2 * ner; st.oron = st.oron.map((v, j) => lerp(v, (j ? 9 : -9) + (j ? 2 : -2) * l, ner)); st.sq -= (0.03 + 0.008 * l) * ner; st.svans += 7 * ner * Math.sin((t - a) * 2 * PI * 0.4);
      if (d > 0.5 && ner > 0.9) st.bl = 0.05; } }   // blundar medan de lappar, tittar i pausen
  if (I.upp === 3 && (ku || n === 'katt')) { nicka(st, t, M('47', '44') + 0.4 + 0.15 * RAKNA.indexOf(n)); const j = RAKNA.indexOf(n); if (j >= 0) hoppa(st, t, ORD[j] + 0.4, h, o); }
  // när djuret kommit fram gungar det till, tittar upp och rycker på svansen och ett öra (076 fix 12)
  for (const [, b, , typ] of I.vag) { if (typ === 'smyg' || t < b || t > b + 1.3) continue; const u = t - b;
    st.sq -= 0.035 * dampa(u, 1.6, 3.5); st.hg += 7 * Math.sin(PI * k01(u / 1.1)); st.svans -= 14 * Math.sin(PI * k01(u / 0.7)); st.oron[0] -= 12 * Math.sin(PI * k01((u - 0.3) / 0.35)); }
  { const mx = titta(I, t); if (mx != null) { st.ox = Math.max(-1, Math.min(1, Math.tanh((mx - x) * 7) * flipVid(I, t))); st.oy = Math.min(st.oy || 0, -0.35); } }
  st.svans += 8 * st.gl * Math.sin(t * 2 * PI * 2);
  { const m = 12 * Math.min(1, 2 * st.mu); st.oron = st.oron.map((v, i) => v + (i ? -m : m)); }
  return { x, y: y + o.y, z, st, flip: flipVid(I, t) };
}
// hur långt katterna sänker huvudet för att nå mjölken i skålen (riggens px, räknas en gång per djur)
const NEDDRICK = {};
const LAPP = [[0.15, 1.75], [0.5, 1.95], [0.3, 1.6], [0.7, 1.85]];   // [start, lapp per s], i RAKNA:s ordning
function lapp(i, t) {   // l: tungan 0–1, d: 1 när katten lappar (0 i pausen), nr och ald: senaste lappen (till ringarna)
  const [o, hz] = LAPP[i], x = (t - S('39') - o) * hz; if (x < 0) return { l: 0, d: 0, ald: 9 };
  const P_ = 4 + 1.4, n = Math.floor(x / P_), y = x - n * P_, pa_ = y < 4; return { l: pa_ ? Math.sin(PI * (y % 1)) ** 2 : 0, d: +pa_, ald: (pa_ ? (y % 1 < 0.5 ? (y >= 1 ? y % 1 + 0.5 : 9) : y % 1 - 0.5) : y - 3.5) / hz };
}
// ---- kattluckan: locket svänger ut på gångjärnet upptill (076) ----
const LUCKTID1 = [[S04 + 0.3, S04 + 0.55, S04 + KATTUT.stang[0], S04 + KATTUT.stang[1]]];
const LUCKTID3 = [[S30 + 0.1, S30 + 0.3, S31 + 2.0, S31 + 2.2]];
const VICK1 = [lj('04', /tra-knarr/)], VICK3 = RR['28'].ljud.map(([, o]) => S28 + o + 0.05).concat([S('29') + 1.0, S('29') + 2.2]);
const LUCK_A = 1.9;   // fix 1 (0:16): 1,75 → 1,9 och katten tittar ut lägre i hålet, så att locket inte ligger över huvudet
function luckan(t, LT, VI) {
  let a = 0; for (const [o0, o1, s0, s1] of LT) { if (t < o0 || t > s1 + 0.6) continue; a = LUCK_A * (t < s0 ? mjuk((t - o0) / (o1 - o0)) : 1 - k01((t - s0) / (s1 - s0)) ** 2) - 0.12 * dampa(t - s1, 3, 6); }
  return Math.abs(a + VI.reduce((s, v) => s + 0.12 * bump(v, v + 0.3, t, 0.06) * Math.sin((t - v) * 2 * PI * 5), 0));
}

// ---- kritan: hinken (rad 08–10) och den stora skålen (rad 34–35) ----
{ const hh = RQ + 'mjolkhink/cut/mjolkhink.png', hi = await bild(hh);
  const hel = i => ({ ox: 0, oy: 0, w: i.width, h: i.height, W: i.width, H: i.height });   // korten är inte beskurna: konturen ligger i bildens egna px
  const S08 = S('08'), S09 = S('09'), S10 = S('10');
  KR.teckning('hink', hh, await kontur(RQ + 'mjolkhink/cut/mjolkhink-kontur.json'), hel(hi), U.HINKAR[0].m,
    { in: [S08 + 0.05, S08 + 0.45], rit: [S08 + 0.5, M('09') + L_('09') + 0.2], vanta: [M('09') + L_('09') + 0.3, S10 - 0.05], ut: [S10 + 0.7, S10 + 1.4] }, [S10, KRITAN_HINK], [200, 40]);
  // fix 4: teckningen och bilden som fylls i är den nya skålen själv, fotad och avritad ur rad 34:s kamera
  const S34 = S('34'), S35 = S('35'), [kp, km, kf] = U.VY.skal3(), dolda = scen.children.filter(o => o.visible && !o.isLight);
  for (const o of dolda) o.visible = false; scen.updateMatrixWorld(true);
  cam.position.copy(kp); cam.fov = kf; cam.updateProjectionMatrix(); cam.lookAt(km); cam.updateMatrixWorld(true);
  SB.m.visible = true; SB.m.position.set(SB.x, SB.y, SB.z); SB.m.scale.y = 1;
  const drag = SB.kontur(skarm), tal = drag[0].match(/[-\d.]+/g).map(Number), xs = tal.filter((_, i) => i % 2 === 0), ys = tal.filter((_, i) => i % 2), MG = 8;
  const X0 = Math.min(...xs) - MG, Y0 = Math.min(...ys) - MG, BW_ = Math.max(...xs) + MG - X0, BH_ = Math.max(...ys) + MG - Y0, SK = 3;   // bilden i 3 × skärmens px
  const flytta = d => { let i = 0; return d.replace(/[-\d.]+/g, v => (((i++ % 2 ? +v - Y0 : +v - X0)) * SK).toFixed(1)); };
  SC.R.setRenderTarget(null); SC.R.render(scen, cam);
  const fc = duk(Math.round(BW_ * SK), Math.round(BH_ * SK)), fq = fc.getContext('2d'), ks = SC.R.domElement.width / 1920, P2 = new Path2D(flytta(drag[0]));
  fq.save(); fq.lineWidth = 8; fq.lineJoin = 'round'; fq.clip(P2); fq.drawImage(SC.R.domElement, X0 * ks, Y0 * ks, BW_ * ks, BH_ * ks, 0, 0, fc.width, fc.height); fq.restore();
  // en osynlig yta på skålens plats med bildens bredd, så att kritans linje följer kameran
  const zf = SB.z + SB.r, pv = skarm(v3(SB.x, SIDA, zf)), pxv = Math.abs(skarm(v3(SB.x + 0.1, SIDA, zf))[0] - pv[0]) * 10, yta = new THREE.Mesh(new THREE.PlaneGeometry(BW_ / pxv, BH_ / pxv).translate(0, BH_ / pxv / 2, 0), new THREE.MeshBasicMaterial({ map: tex(fc) }));
  { const mitt = v3(SB.x, SIDA, zf), mal = [X0 + BW_ / 2, Y0 + BH_]; mitt.x += (mal[0] - pv[0]) / pxv; mitt.y -= (mal[1] - pv[1]) / pxv; yta.position.copy(mitt); }
  for (const o of dolda) o.visible = true; gom(SB);
  KR.teckning('skal', fc.toDataURL(), drag.map(flytta), hel(fc), yta,
    { in: [S34 + 0.05, S34 + 0.45], rit: [S34 + 0.5, M('34', '33') + L_('33') + 0.8], vanta: [M('34', '33') + L_('33') + 0.9, S35 - 0.05], ut: [S35 + 0.7, S35 + 1.4] }, [S35, S35 + 0.6], [220, 30]); KR.RIT.at(-1).farg = '#33587C'; }
const SKAL_KLAR = S('35') + 0.6;

// ---- boken: korten upp när pärmen slås upp (uppslag 1), ner när den stängs (uppslag 3) ----
const OPPNA = S('02'), STANG = S('49'), FALL = fallning(U.satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });
FALL.upp([...U.BAK, ...U.UPP[1], RAM, LOCK, SL1]);
const DJ3 = INST.filter(I => I.upp === 3).map(I => I.D.k);
FALL.ner([...U.BAK, ...U.UPP[3], RAM3, LOCK3, SL3, ...U.HINKAR, SB, ...DJ3, FIG]);
for (const I of INST) I.D.rita(stall0(0, 0));
let KOBILD = null;
{ const c = KO2_.D.k.m.material.map.image, r = ruta(c); const d = duk(r.w, r.h); d.getContext('2d').drawImage(c, r.ox, r.oy, r.w, r.h, 0, 0, r.w, r.h);
  KOBILD = { url: d.toDataURL(), w: r.w, h: r.h }; }   // kon i tankebubblan (beskuren kopia av riggens duk)
[...[2, 3].flatMap(n => U.UPP[n]), ...U.BAK, ...INST.map(I => I.D.k), RAM, LOCK, RAM3, LOCK3, ...U.HINKAR, U.PALL, U.HOTUSS].forEach(tryckt);
[...U.UPP[1], ...BAK2].forEach(tryckt);
const UT_T = RM.UT_T, UTZ = 1.1, UTX = [1.7, 1.1, 0.5, 0];
function utPos(t) {
  const e = t - STANG, i = UT_T.hopp.findLastIndex(a => e >= a), u = i < 0 ? 0 : k01((e - UT_T.hopp[i]) / 0.45);
  return [i < 0 ? UTX[0] : lerp(UTX[i], UTX[i + 1], mjuk(u)), i < 0 ? 0 : 0.06 * Math.sin(Math.PI * u), UTZ];
}

// ---- leoparden per rad ----
const ARMVILA = 22;
const MOT = { '04': 0.6, '05': 0.6, '06': 0.6, '07': -0.8, '08': 0.5, '09': 0.5, '10': 0.5, '14': 1, '15': 1, '16': 1, '28': 1, '29': 1, '30': 1, '31': 1, '32': 0.6, '33': 1, '34': 0.8, '35': 0.8, '42': -1 };
const motV = t => MOT[rad(t).id] ?? 0;
function vinkHejda(f, p, tl, d) {   // 076 fix 8
  if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.6, (d - tl) / 0.6)), s = Math.sin(2 * PI * 1.4 * Math.max(0, tl - 0.3));
  return [L.blanda(f, 'jatteglad', mjuk(Math.min(tl, d - tl) / 0.15)), { ...p, armar: [p.armar[0] + upp * (62 + ARMVILA + 16 * s), p.armar[1]], fram: [0, p.fram?.[1] || 0], luta: (p.luta || 0) + upp * (2 + 2.2 * s) }];
}
const vinka = (f, p, tl, d) => tl < 0 || tl > d ? [f, p] : A.vinka(f, p, tl, A.inUt(tl, d), { hand: 0 });
const tillRigg = (w, pos) => [512 + (w.x - pos.x) / FIG.ENHET, FOT - (w.y - pos.y) / FIG.ENHET];
// glada reaktioner (ett litet skutt): hinken är klar, kon nickar, mjölken i kattens mun, kattungarna ute, skålen klar, alla dricker
const REAK = [KRITAN_HINK + 0.3, lj('15', /^mu/) + 0.3, S23 + 1.95, S31 + 1.9, SKAL_KLAR + 0.2, S('39') + 0.6];
const PIP28 = [lj('28', /mjau/, 0) + 0.1, S('29') + 0.15];   // fix 4 (2:58): leoparden blir förvånad av pipet bakom luckan
const leoHopp = t => (REAK.reduce((y, t0) => y + gladHopp(t, t0, 0.335).y, 0) + [...CHOCK, ...PIP28].reduce((y, t0) => y + 0.6 * gladHopp(t, t0, 0.335).y, 0)) * (sitter(t) > 0.01 || hinkLage(t).tass ? 0 : 1);
const sitter = t => t < SIT[0] || t > RES[1] ? 0 : t < SIT[1] ? (t - SIT[0]) / 1.6 : t < RES[0] ? 1 : 1 - (t - RES[0]) / (RES[1] - RES[0]);
let HOTASS = null;   // tassen med hötussen
let HINKBOT = null;   // hinkens botten när hon häller (vänster tass håller under den, fix 1)
function leoparden(t, pos, g) {
  const r = rad(t), id = r.id, tl = t - r.s;
  let f = B('glad'), p = POSE();
  [f, p] = L.vila(f, p, t); p = { ...p, armar: (p.armar || [0, 0]).map(v => v - ARMVILA), fram: p.fram || [0, 0] };
  { const m = (motV(t) + motV(t - 0.2) + motV(t - 0.4) + motV(t - 0.6)) / 4; if (m) p = { ...p, rikt: (p.rikt || 0) + 0.28 * m, luta: (p.luta || 0) + 1.2 * m }; }
  const blick = (x, y, k = 1) => { f = { ...f, titt: [lerp(f.titt?.[0] || 0, x, k), lerp(f.titt?.[1] || 0, y, k)] }; };
  const lyssna = (dir, id0) => { const R0 = S(id0), k = mjuk((t - R0) / 0.6), l_ = RR[id0].ljud.reduce((m, [, o]) => Math.max(m, bump(R0 + o, R0 + o + 0.8, t, 0.12)), 0), sv = Math.sin((t - R0) * 2 * PI / 3.1);
    p = { ...p, rikt: (p.rikt || 0) + 0.55 * dir * k, luta: (p.luta || 0) + dir * (4 * k + 3 * l_ + 1.2 * sv * k),
      oron: [(p.oron?.[0] || 0) - (dir < 0 ? 12 : 5) * k - 16 * l_, (p.oron?.[1] || 0) - (dir > 0 ? 12 : 5) * k - 16 * l_] };
    f = L.blanda(f, 'nyfiken', 0.45 * k + 0.35 * l_); blick(10 * dir, 1 - 2 * l_); };
  f = L.blanda(f, 'jatteglad', REAK.reduce((mx, t0) => Math.max(mx, bump(t0 - 0.1, t0 + 1.7, t, 0.15)), 0));   // glada stängda ögon helt in (0,15 s)
  HOTASS = null;
  switch (id) {
    case '03': [f, p] = vinka(f, p, t - S('03') - 0.2 - ENTRE - 0.1, 2.2); break;
    case '04': lyssna(1, '04'); break;
    case '05': blick(9, 5); break;
    case '06': { const k = bump(S06 + 0.1, M('06') + 0.4, t, 0.3); p = { ...p, luta: (p.luta || 0) + 6 * k }; f = L.blanda(f, 'nyfiken', 0.6 * k); blick(9, 4); [f, p] = nick(f, p, t - M('06') - L_('06') - 0.2); break; }
    case '07': { blick(-12, -1, mjuk(tl / 0.5)); const tb = bump(r.s + RM.T07.bubbla - 0.2, r.s + RM.T07.ut + 0.2, t, 0.3);
      f = L.blanda(f, 'nyfiken', 0.3 * (1 - tb)); f = L.blanda(f, 'tanker', tb); blick(-6, -10, tb); break; }
    case '08': case '09': { const k = mjuk(tl / 0.5); blick(6, 7, k); f = L.blanda(f, 'nyfiken', 0.5 * k); p = { ...p, luta: (p.luta || 0) + 3 * k }; break; }
    case '10': blick(5, 7); break;
    case '11': [f, p] = nick(f, p, t - M('11') - L_('11') - 0.05); break;
    case '13': blick(10, 0, mjuk((tl - 2) / 0.5)); break;
    case '14': blick(12, -2); f = L.blanda(f, 'nyfiken', 0.4); break;
    case '15': blick(12, 0); break;
    case '16': case '17': {   // fix 2 (1:29): tittar på hinken när hon ställer den, nickar nöjt mot kon, blir förvånad när kon går och följer henne med blicken
      const i = id === '16' ? 0 : 1, t0 = CHOCK[i], ch = bump(t0, slut(id) - 0.3, t, 0.12), stor = bump(t0, t0 + 1.4, t, 0.1);
      blick(lerp(8, -12, mjuk((t - t0 + 0.2) / 0.5)), lerp(6, 0, ch));
      [f, p] = nick(f, p, t - NICK16[i]); f = L.blanda(f, 'forvanad', Math.max(0.6 * ch, stor));
      p = { ...p, luta: (p.luta || 0) + 4 * stor, strack: (p.strack || 0) + 0.07 * stor, oron: [(p.oron?.[0] || 0) - 14 * stor, (p.oron?.[1] || 0) - 14 * stor] }; break; }
    case '18': case '19': blick(10, 2); f = L.blanda(f, 'jatteglad', bump(S19 + 1.6, slut('19'), t, 0.15)); break;
    case '24': blick(-6, 8); f = L.blanda(f, 'jatteglad', mjuk(tl / 0.15)); break;
    case '25': [f, p] = nick(f, p, t - lj('25', /^mu/) - 0.1); break;
    case '28': case '29': if (t > S28 + 0.1 + ING3 + 0.6) lyssna(1, '28');
      { const ch = Math.max(bump(PIP28[0], PIP28[0] + 0.9, t, 0.12), bump(PIP28[1], PIP28[1] + 3.2, t, 0.15)); f = L.blanda(f, 'forvanad', ch); p = { ...p, strack: (p.strack || 0) + 0.05 * ch, oron: p.oron.map(v => v - 8 * ch) }; } break;
    case '30': case '31': blick(10, 3); f = L.blanda(f, 'jatteglad', bump(S30 + 0.9, S30 + 2.2, t, 0.15)); break;
    case '32': case '33': blick(8, 6); break;
    case '34': { const k = mjuk(tl / 0.5); blick(7, 6, k); f = L.blanda(f, 'nyfiken', 0.5 * k); break; }
    case '36': [f, p] = nick(f, p, t - M('36', '11') - L_('11') - 0.05); break;
    case '41': blick(10, 5); f = L.blanda(f, 'jatteglad', bump(S41 + 1.9, slut('41'), t, 0.15)); break;
    case '42': blick(-12, 1); if (RM.EN) [f, p] = nick(f, p, t - M('42', '39') - 1.2); break;   // EN: Shannys längre replik, en nick så att hon inte står still 2 s (--kontroll)
    case '48': { const S48 = S('48'); [f, p] = vinkHejda(f, p, t - S48 - 0.3, slut('48') - S48 - 0.5); break; }
  }
  if (['07', '17', '18', '19'].includes(id) && !g) p = { ...p, luta: (p.luta || 0) + 2.5 * Math.sin(t * 2 * PI / 2.2), nick: [0.3 * Math.max(0, Math.sin(t * 2 * PI / 2.2)), 0.3 * Math.max(0, Math.sin(t * 2 * PI / 2.2))] };   // aldrig helt still (--kontroll)
  if (g) { const [, ps] = L.steg(g.fas, 1.1 * g.k, g.dir * g.k); p = { ...p, ...ps, armar: p.armar.map((v, i) => lerp(v, ps.armar?.[i] ?? v, g.k)) }; blick(6 * g.dir, 2, g.k); }
  // hinken i höger tass (efter gången, så att armen står still när hon går), huket när hon tar och ställer ner den
  const hl = hinkLage(t), b = hukB(t), hn = hallaNu(t), tung = niva(t) >= 3 ? 1 : 0;
  if (hn) { [f, p] = halla(f, p, hn.lyft, hn.ans, hn.lu);
    if (HINKBOT) { const k = bump(H37.lyft[0], H37.ner[0] + 0.1, t, 0.35); [f, p] = A.peka(f, p, tillRigg(HINKBOT, pos), k, { hand: 0 }); } }
  else if (hl.tass || b > 0.001) { if (hl.tass) [f, p] = bara(f, p, 1, tung * (1 - b)); [f, p] = huka(f, p, b); }
  if (id === '26') { const k = bump(S26 + 1.75, M('26', '25') + L_('25') + 0.1, t, 0.15); f = L.blanda(f, 'kisar', k);   // fix 1 (2:11)
    p = { ...p, sank: (p.sank || 0) + 7 * k, luta: (p.luta || 0) - 3 * k + 1.2 * k * Math.sin(t * 2 * PI * 3.4) }; }
  if (id === '15' && hl.tass) { const k = bump(S('15') + 0.9, slut('15') - 0.2, t, 0.4); [f, p] = A.satt(f, p, 1, -8, k); }   // håller fram hinken mot kon
  // hötussen (rad 18–19): vänster tass in i höstacken, över till höger tass, fram till kons mun
  if (t > HO.ta[0] - 0.4 && t < HO.fram[1] + 0.5) {
    const ho = v3(HOSTACK.x + 0.12, SIDA + 0.2, HOSTACK.z + 0.05), kl = bump(HO.ta[0] - 0.4, HO.over[1], t, 0.35);
    if (kl > 0.001) [f, p] = A.peka(f, p, tillRigg(ho, pos), kl, { hand: 0 });
    const kr = bump(HO.over[0], HO.fram[1], t, 0.4);
    if (kr > 0.001) { const l = djurNu(KO2_, t), mun = KD.varld(KD.mun(l.st, 10), l.x, KD.k.y + l.y, l.flip), mal = v3(pos.x + 0.12, SIDA + 0.16, pos.z).lerp(mun, mjuk((t - HO.over[1]) / 0.6));
      [f, p] = A.peka(f, p, tillRigg(mal, pos), kr, { hand: 1 }); blick(9, 3, kr); }
    HOTASS = t < HO.over[0] ? (t > HO.ta[1] - 0.3 ? 'l' : null) : t < HO.over[1] ? 'over' : 'r';
  }
  // pallen: sätter sig (sattaSig 1,6 s), mjölkar, reser sig
  const si = sitter(t);
  if (si > 0.001) {
    let fs, ps;
    const mk = mjuk((t - REDO) / 0.8) * (1 - mjuk((t - RES[0] + 0.4) / 0.4)), rr = t - MJOLKA[0], mjk = mk * bump(MJOLKA[0] - 0.2, MJOLKA[1], t, 0.3);
    if (t < SIT[1]) [fs, ps] = L.sattaSig(glad(), { ...L.POSE0 }, t - SIT[0], 1.6);
    else if (t > RES[0]) [fs, ps] = L.sattaSig(glad(), { ...L.POSE0 }, 1.6 * (1 - k01((t - RES[0]) / (RES[1] - RES[0]))), 1.6);
    else [fs, ps] = mjolkPose(mk, mjk > 0 ? rr : 0);
    if (t > SIT[1] - 0.2 && t < RES[0]) { const [fm, pm] = mjolkPose(mk, mjk > 0.01 ? rr : 0); fs = fm; ps = pm; if (mjk < 0.01) ps = { ...ps, armar: [ps.armar[0], ps.armar[1]] }; }
    ps = { ...ps, golv: [PALL_LYFT * si, PALL_LYFT * si, 1] };
    // tredje strålen (rad 23): tassarna lyfts lite (siktar), förvånad, blinkar, fnissar (rörelseprovet del 5)
    const kast = bump(S23 + 0.0, S23 + 0.9, t, 0.12), chock = bump(S23 + 0.9, S23 + 1.9, t, 0.15), fniss = bump(S23 + 1.9, S23 + 2.9, t, 0.15);
    ps = { ...ps, armar: [ps.armar[0] + 8 * kast, ps.armar[1] + 8 * kast] };
    fs = L.blanda(fs, 'forvanad', chock); fs = L.blanda(fs, 'jatteglad', Math.max(fniss, bump(S24, slut('24'), t, 0.15)));
    if (id === '25') [fs, ps] = nick(fs, ps, t - lj('25', /^mu/) - 0.1);
    if (RM.EN && id === '25') [fs, ps] = nick(fs, ps, t - M('25', '24') - 0.3);   // EN: nickar på "Thank you, cow!" också (hon sitter, så här och inte i switchen)
    if (RM.EN && id === '20') [fs, ps] = nick(fs, ps, t - M('20', '51') - 1.0);   // EN: "Okay, leopard …" är 3 s, hon nickar mitt i
    f = fs; p = ps;
  }
  const sk = v => +(v > 0.5); if (f.glad != null) f = { ...f, glad: Array.isArray(f.glad) ? f.glad.map(sk) : sk(f.glad) };
  return [renaOgon(BL, f, t), p];
}

// ---- strålar, ringar, siffror, krumelurer (i #ov) ----
const vit = (pts, w, op = 0.95) => `<path d="M${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')}" fill="none" stroke="#E6E0D2" stroke-width="${(w + 4).toFixed(1)}" stroke-linecap="round" opacity="${op}"/>` +
  `<path d="M${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')}" fill="none" stroke="#FFFDF6" stroke-width="${w.toFixed(1)}" stroke-linecap="round" opacity="${op}"/>`;
function straleSvg(a, b, k, tjock, bage = 0) {   // rörelseprovets stråle(): a, b i världen, k hur långt den nått, tjock i världen, bage i bild (px)
  if (k <= 0.01) return '';
  const A_ = skarm(a), B_ = Array.isArray(b) ? b : skarm(b), mx = (A_[0] + B_[0]) / 2, my = (A_[1] + B_[1]) / 2 - bage, n = 24, pts = [];
  for (let i = 0; i <= n * k; i++) { const u = i / n; pts.push([(1 - u) ** 2 * A_[0] + 2 * u * (1 - u) * mx + u * u * B_[0], (1 - u) ** 2 * A_[1] + 2 * u * (1 - u) * my + u * u * B_[1]]); }
  const w = Math.max(2, Math.abs(skarm(a.clone().add(v3(tjock, 0, 0)))[0] - A_[0]));
  return vit(pts, w);
}
// en bit [u0, u1] av strålen från a till b (bild-px), bågen uppåt med bage px; tjock i px
function straleBit(A_, B_, u0, u1, w, bage = 0) {
  if (u1 - u0 < 0.01) return '';
  const mx = (A_[0] + B_[0]) / 2, my = (A_[1] + B_[1]) / 2 - bage, pts = [], q = u => [(1 - u) ** 2 * A_[0] + 2 * u * (1 - u) * mx + u * u * B_[0], (1 - u) ** 2 * A_[1] + 2 * u * (1 - u) * my + u * u * B_[1]];
  for (let i = 0; i <= 16; i++) pts.push(q(lerp(u0, u1, i / 16)));
  return vit(pts, w);
}
const droppe = (x, y, r, op = 0.95) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 1.5).toFixed(1)}" fill="#E6E0D2" opacity="${op.toFixed(2)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#FFFDF6" opacity="${op.toFixed(2)}"/>`;
// stänk: n droppar som hoppar upp ur punkten [x, y] och faller, u 0–1 (0,45 s), skala sk px
function stank(x, y, u, sk, n = 5, fro = 0) {
  if (u <= 0 || u >= 1) return ''; let h = '';
  for (let i = 0; i < n; i++) { const v = (i + 0.5) / n - 0.5, a = v * 2.4 + 0.25 * Math.sin(fro + i * 2.3), fart = (0.75 + 0.35 * Math.abs(Math.sin(fro * 1.7 + i))) * sk;
    h += droppe(x + Math.sin(a) * fart * 1.6 * u, y - fart * Math.cos(a) * (2.2 * u - 2.6 * u * u), Math.max(1.5, sk * 0.11 * (1 - 0.5 * u)), 0.95 * (1 - mjuk((u - 0.6) / 0.4))); }
  return h;
}
// strålen ner i hinken: rund upptill, och rakt avskuren vid hinkens överkant yK (där går den in bakom kanten). y0–y1 är det som syns av den just nu
const HINKKANT = 0.0046;   // från HINKTOPP upp till linjen på hinkens överkant (bildens rad 590 av 1668)
function straleIn(x, y0, y1, w, yK) {
  if (y1 - y0 < 2) return '';
  const inne = y1 > yK - w / 2, bit = (b, f) => { const u = Math.min(y0 + w / 2, yK), n = inne ? yK : y1 - w / 2; if (n <= u) return '';
    return `<path d="M${(x - b).toFixed(1)} ${n.toFixed(1)} V${u.toFixed(1)} A${b.toFixed(1)} ${b.toFixed(1)} 0 0 1 ${(x + b).toFixed(1)} ${u.toFixed(1)} V${n.toFixed(1)} ${inne ? 'Z' : `A${b.toFixed(1)} ${b.toFixed(1)} 0 0 1 ${(x - b).toFixed(1)} ${n.toFixed(1)} Z`}" fill="${f}" opacity="0.95"/>`; };
  return bit(w / 2 + 2, '#E6E0D2') + bit(w / 2, '#FFFDF6');
}
let SPENAR = null, HINKTOPP = null, KATTMUN = null;   // sätts i bildrutan
const PULS = 2.2;   // tassen drar 2,2 gånger per s, spenarna om vartannat
function stralar(t) {
  let h = '';
  if (F.fas || F.visad !== 2 || !SPENAR || !HINKTOPP) return '';
  const k = bump(MJOLKA[0], MJOLKA[1], t, 0.3), px = Math.abs(skarm(SPENAR[1].clone().add(v3(0.01, 0, 0)))[0] - skarm(SPENAR[1])[0]);   // px per 0,01 i världen
  if (k > 0.5 && t > S21 && t < S23 - 0.05) {
    const yH = skarm(HINKTOPP.clone().add(v3(0, HINKKANT, 0)))[1];   // rakt ner i bild från spenen till hinkens överkant, där strålen försvinner in (Sanna 2026-12-27: man ser inte ner i hinken)
    for (const [i, fo] of [[1, 0], [2, 0.5]]) {
      const fi = ((t - MJOLKA[0]) * PULS + fo) % 1, A_ = skarm(SPENAR[i]), w = Math.max(4, 0.42 * px);   // smal: vägen till kanten är kort i närbilden
      const hu = k01(fi / 0.22), sv = k01((fi - 0.32) / 0.28);   // huvudet når mjölken på 0,1 s, svansen släpper spenen efter
      const y0 = A_[1] - 0.35 * px;   // börjar i spenens vita kant, utan glipa
      h += straleIn(A_[0], lerp(y0, yH, sv), lerp(y0, yH, hu), w, yH); } }
  // tredje strålen: i en båge rakt i kattens öppna mun, stänk runt munnen när den träffar
  if (KATTMUN && t > S23 + 0.05 && t < S23 + 1.6) {
    const A_ = skarm(SPENAR[1]), B_ = skarm(KATTMUN), w = Math.max(4.5, 0.8 * px), u = t - S23 - 0.1;
    h += straleBit(A_, B_, k01((u - 0.75) / 0.35), k01(u / 0.3), w, 55);
    h += stank(B_[0], B_[1], (u - 0.28) / 0.5, 1.1 * px, 6, 1.3); }
  return h;
}
let PIP = null;
function hallStrale(t) {
  if (F.fas || F.visad !== 3 || !PIP) return '';
  const fl = k01((t - H37.strale[0]) / 0.25) * (1 - k01((t - H37.strale[1]) / 0.25)); if (fl <= 0) return '';
  const mal = v3(SKAL_S[0] + 0.005, SB.y + SB.yMjolk, SKAL_S[1] + 0.01);
  // fix 1 (3:09): strålen pulserar med gluggandet (tjockare och smalare), svänger lite, och mjölken stänker i skålen där den landar
  const A_ = skarm(PIP), B0 = skarm(mal), px = Math.abs(skarm(mal.clone().add(v3(0.01, 0, 0)))[0] - B0[0]), glugg = 0.5 + 0.5 * Math.sin((t - H37.strale[0]) * 2 * PI * 3.2);
  const B_ = [B0[0] + 0.4 * px * Math.sin((t - H37.strale[0]) * 2 * PI * 1.3), B0[1]], w = (0.55 + 0.35 * glugg) * fl * px;
  const hu = k01((t - H37.strale[0]) / 0.3), sv = k01((t - H37.strale[1] + 0.05) / 0.3);
  let h = straleBit(A_, B_, sv, hu, Math.max(3, w), 0);
  if (hu > 0.95 && sv < 0.5) for (let j = 0; j < 3; j++) { const u = ((t - H37.strale[0]) * 2.4 + j / 3) % 1; h += stank(B_[0], B_[1], u, 1.3 * px, 3, j * 2.1 + Math.floor((t - H37.strale[0]) * 2.4)); }
  return h;
}
// ringarna i mjölken där tungan lappar (fix 4: på själva mjölkytan, skal3d.js, så att huvudena ligger framför dem)
function ringar(sk, vilka, t) {
  const ut = []; if (t < S('39') || t > S('42')) return ut;
  for (const n of vilka) { if (n === 'ku3' && t > S41 - 0.2) continue; const I = DJ3N(n), { ald } = lapp(RAKNA.indexOf(n), t); if (!I.munV || ald > 0.8) continue;
    ut.push([I.munV.x - sk.x, I.munV.z - sk.z + 0.012, ald / 0.8]); }
  return ut;
}
// siffrorna 1–4 på rad 38: ett klistermärke vid varje katts huvud, när den kommer fram
function siffror(t) {
  let h = ''; const lagda = [];
  const t1 = slut('38') - 0.2;
  RAKNA.forEach((n, i) => { const t0 = ORD[i]; if (t < t0 - 0.4 || t > t1 + 0.05) return;
    const I = n === 'katt' ? K3 : DJ[n + '_3'], l = djurNu(I, t), D = I.D, hv = D.varld([D.HV[0] - (l.st.fram || 0), D.HV[1] - 150], l.x, D.k.y + l.y, l.flip);
    const pv = v3(hv.x, hv.y + 0.06, l.z + 0.02); let [x, y] = skarm(pv); const y2 = skarm(pv.clone().add(v3(0, 0.035, 0)))[1], d = Math.min(150, Math.max(90, 1.5 * Math.abs(y - y2)));
    for (const [x0, y0] of lagda) if (Math.hypot(x - x0, y - y0) < 1.1 * d) y = Math.min(y, y0 - 1.1 * d);   // aldrig på varandra
    lagda.push([x, y]); h += klistermarke(t, { x, y, d, t0, t1, siffra: String(i + 1), tilt: [-5, 4, -3, 5][i] }); });
  return h;
}
// krumelurer i krita ur kattluckan på varje pip bakom den (rad 28, 076)
function krumelurer(t) {
  let h = ''; const r = RR['28'];
  for (const [, o] of r.ljud) { const u = (t - r.s - o) / 1.4; if (u < 0 || u > 1 || F.visad !== 3 || F.fas) continue;
    const w = v3(LMID, (HAL_L[2] + HAL_L[3]) / 2 + 0.01, LAD[1] + 0.03), [x0, y0] = skarm(w), sk = Math.abs(skarm(w.clone().add(v3(0, 0.05, 0)))[1] - y0) / 50, sy = Math.min(sk, 1.2);
    for (let i = 0; i < 3; i++) { const x = x0 + (i - 1) * 50 * sk + 12 * Math.sin(u * 6 + i), y = y0 - (10 + 150 * u) * sy - (i === 1 ? 20 : 0) * sk, op = mjuk(u / 0.15) * (1 - mjuk((u - 0.7) / 0.3)), s2 = (1.3 + 0.6 * u) * sk;
      const d = `d="M${x - 14 * s2} ${y} q${7 * s2} ${-16 * s2} ${14 * s2} 0 t${14 * s2} 0" fill="none" stroke-linecap="round" transform="rotate(${(i - 1) * 28} ${x} ${y})" opacity="${op.toFixed(2)}"`;
      h += `<path ${d} stroke="rgba(74,46,28,0.45)" stroke-width="${(7.5 * s2).toFixed(1)}"/><path ${d} stroke="#FFF2D2" stroke-width="${(4.8 * s2).toFixed(1)}"/>`; } }
  return h;
}
// glittret i den fulla hinken (rad 24) och på handtaget (rad 45)
const GLIMTAR = [[KRITAN_HINK - 0.3, () => v3(HINK1[0], SIDA + 0.09, HINK1[1] + 0.02), 70], [S24 + 0.2, () => HINKTOPP || v3(B20[0], SIDA + 0.06, B20[1]), 60],
  [SKAL_KLAR - 0.3, () => v3(SKAL_S[0], SIDA + 0.05, SKAL_S[1] + 0.02), 80], [S('45') + 0.1, () => v3(B38[0], SIDA + 0.1, B38[1] + 0.02), 60]];

// tankebubblan (rad 07, fix 1): tre små bubblor från leopardens huvud upp till en stor moln-bubbla med kon i
function tankebubbla(t) {
  const r0 = S('07'), a = r0 + RM.T07.bubbla, b = r0 + RM.T07.ut; if (t < a || t > b + 0.4 || F.fas || F.visad !== 1 || !KOBILD) return '';
  const inn = reser((t - a) / 0.45), ut = 1 - mjuk((t - b) / 0.35), k = Math.min(inn, ut); if (k <= 0.01) return '';
  // fix 2 (0:38): större (0,068 → 0,085) och bredvid huvudet, så att den inte klipps upptill; fix 3 (0:39): till vänster, dit hon tittar
  const lp = leo.position, huv = skarm(v3(lp.x - 0.08, lp.y + 0.3, lp.z)), c0 = skarm(v3(lp.x - 0.18, lp.y + 0.31, lp.z)), sk = Math.abs(skarm(v3(lp.x - 0.18, lp.y + 0.41, lp.z))[1] - c0[1]) / 0.1;
  const R = 0.085 * sk * k, gu = 3 * Math.sin((t - a) * 2 * PI * 0.7), cx = c0[0], cy = c0[1] + gu, ring = (x, y, r) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`;
  const MOLN = [[0, 0, 1], [-0.72, 0.18, 0.62], [0.72, 0.16, 0.64], [-0.42, -0.55, 0.6], [0.4, -0.58, 0.62], [0, 0.62, 0.58], [-0.62, 0.62 * 0.7, 0.45], [0.6, 0.6 * 0.7, 0.45]];
  const sma = [0.25, 0.5, 0.75].map((u, i) => [lerp(huv[0], cx, u), lerp(huv[1], cy + R * 0.9, u), (0.11 + 0.07 * i) * R * Math.min(1, k * 1.5 - i * 0.15)]).filter(([, , r]) => r > 0.5);
  const alla = [...sma.map(([x, y, r]) => [x, y, r]), ...MOLN.map(([x, y, r]) => [cx + x * R * 1.05, cy + y * R * 0.82, r * R * 0.78])];
  const bh = 1.55 * R, bw = bh * KOBILD.w / KOBILD.h;   // kon helt inne i molnet
  return `<g stroke-linejoin="round"><g fill="#6B4A2E" stroke="#6B4A2E" stroke-width="${(0.045 * R + 5).toFixed(1)}" opacity="0.55">${alla.map(c => ring(...c)).join('')}</g>
    <g fill="#FFFDF6">${alla.map(c => ring(...c)).join('')}</g>
    <image href="${KOBILD.url}" x="${(cx - bw / 2).toFixed(1)}" y="${(cy - bh * 0.5).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" opacity="${mjuk((t - a - 0.15) / 0.25).toFixed(2)}"/></g>`;
}

// skärpan (fix 4: kattungarna och kon ska vara skarpa, inte leoparden): rad → punkten [x, z] som är i fokus, med större skärpedjup
const FOKUS = { '28': [0.35, 0.1], '29': [0.35, 0.1], '30': [0.75, 0.1], '31': [0.75, 0.1], '32': [0.5, 0.24], '33': [0.5, 0.0], '34': [0.65, 0.2], '35': [0.65, 0.2], '37': [0.6, 0.22], '38a': [0.55, 0.15], '38': [0.55, 0.15], '39': [0.55, 0.15],
  '40': [0.55, 0.18], '41': [0.78, 0.28], '42': [-0.78, -0.44], '46': [-0.78, -0.44], '47': [0.55, 0.15] };
const BOKEH = DOF.komp.passes.find(p => p.uniforms?.focus).uniforms;
function fokusera(t) {
  const r = rad(t), f = FOKUS[r.id]; if (!f) return; const k = r.id === '28' ? mjuk((t - S28 - ING3 - 0.3) / 1.6) : 1; if (k <= 0) return;
  cam.updateMatrixWorld(); const d = v3(f[0], SIDA + 0.08, f[1]).sub(cam.position).dot(cam.getWorldDirection(v3()));
  BOKEH.focus.value = lerp(BOKEH.focus.value, d, k); BOKEH.aperture.value = lerp(BOKEH.aperture.value, 0.007, k);
}

// QA 26/12: ramen och locket följer ladans vinkel när den reser sig och fälls (förut stod locket kvar i luften och stack upp genom pärmen)
function paLadan(k, sida, e) {
  const o = sida === 3 ? (k === RAM3 ? RAM : LOCK) : k;
  if (F.fas || Math.abs(e - 1) < 1e-4) return placera(k, sida, o.x, o.y, o.z, true, 1);
  if (sida !== F.visad) return gom(k);
  const v = PI / 2 * (1 - e), h = o.y - LADFOT, d = o.z - LAD[1];
  sta(k, o.x, LADFOT + h * Math.cos(v) - d * Math.sin(v), LAD[1] + h * Math.sin(v) + d * Math.cos(v), e);
}

// ---- en bildruta ----
const hinkKort = n => U.HINKAR[n];
async function bildruta(t) {
  FALL.parm(t);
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
  const eS = (k, sida) => sida === 1 ? FALL.e(k, t) : sida === 3 ? FALL.e(k, t, 1) : 1;
  for (const [u_, ks] of Object.entries(U.UPP)) {
    const sida = +u_;
    ks.forEach(k => placera(k, sida, k.x, k.y, k.z, true, eS(k, sida)));
    if (!F.fas) for (const k of ks) if (k.svaj) k.m.rotation.z = k.svaj[0] * (Math.sin(t * 2 * PI * k.svaj[1] + k.svaj[2]) + 0.3 * Math.sin(t * 2 * PI * 0.53 + 2 * k.svaj[2]));
  }
  // kattluckan och kattens lilla skål (uppslag 1 och 3), pallen (uppslag 2), den stora skålen (uppslag 3)
  paLadan(RAM, 1, eS(U.LADOR[1], 1)); paLadan(LOCK, 1, eS(U.LADOR[1], 1)); if (eS(U.LADOR[1], 1) === 1 && !F.fas && LOCK.m.visible) LOCK.m.rotation.x = -luckan(t, LUCKTID1, VICK1);
  paLadan(RAM3, 3, eS(U.LADOR[3], 3)); paLadan(LOCK3, 3, eS(U.LADOR[3], 3)); if (eS(U.LADOR[3], 3) === 1 && !F.fas && LOCK3.m.visible) LOCK3.m.rotation.x = -luckan(t, LUCKTID3, VICK3);
  placera(SL1, 1, SL1.x, SL1.y, SL1.z, true, eS(SL1, 1)); placera(SL3, 3, SL3.x, SL3.y, SL3.z, true, eS(SL3, 3));
  SL3.mjolk(0.9 * mjuk((t - S37 - 3) / 1.5), ringar(SL3, ['katt', 'ku1'], t));   // fylls medan leoparden står framför den (fix 5)
  placera(U.PALL, 2, PALLP[0], U.PALL.y, PALLP[1], true);
  // fix 1 (3:09): mjölken stiger medan strålen rinner (mjölkskålen tonas in över den tomma), sedan bara mjölkskålen
  const fyll = mjuk((t - H37.strale[0] - 0.25) / (H37.strale[1] - H37.strale[0]));
  placera(SB, 3, SB.x, SB.y, SB.z, t >= SKAL_KLAR - 0.05, eS(SB, 3)); SB.mjolk(fyll, ringar(SB, ['ku2', 'ku3'], t));
  // djuren
  for (const I of INST) {
    if (!I.syns(t)) { gom(I.D.k); continue; }
    const l = djurNu(I, t), D = I.D, fot = D.k.y + l.y; const kl = I.klipp(t, l.x, l.z);
    if (Math.abs(l.x) - D.halv > MW / 2) { gom(I.D.k); continue; }
    let kl2 = kl; if (Math.abs(l.x) + D.halv > MW / 2 - 0.01) kl2 = (kl || [[-BRED, BRED, -BRED, BRED]]).map(([a, b, c, d]) => [Math.max(a, -MW / 2 + 0.004), Math.min(b, MW / 2 - 0.004), c, d]).filter(([a, b]) => b > a);
    // katterna som dricker: huvudet ner till mjölken (mäts första gången)
    if (I.upp === 3 && NEDDRICK[I.n] == null && (I.n === 'katt' || I.n.startsWith('ku'))) { const sk = I.n === 'ku2' || I.n === 'ku3' ? SB : SL3;
      const my = sk.y + 0.78 * sk.h + 0.07 * D.h, m0 = D.varld([D.MUN[0], D.MUN[1]], 0, D.k.y, 1); NEDDRICK[I.n] = Math.max(0, (m0.y - my) / D.s); }
    l.st.klipp = kl2 ? kl2.map(R => D.iRigg(R, l.x, fot, l.flip)) : null;
    D.rita(l.st); D.k.m.scale.x = l.flip; D.k.luft = l.y;
    placera(D.k, I.upp, l.x, fot, l.z, true, I.upp === 3 ? FALL.e(D.k, t, 1) : 1);
    if (I === KO2_) { SPENAR = SPENX.map((dx, i) => D.varld([JUV[0] + dx, JUV[1] + 62 + (l.st.spene?.[i] || 0)], l.x, fot, l.flip)); }
    I.munV = I.upp === 3 && (I.n === 'katt' || I.n.startsWith('ku')) ? D.varld(D.mun(l.st, 4), l.x, fot, l.flip) : null;
    if (I === K2) { KATTMUN = D.varld(D.mun(l.st, 6 + 18 * l.st.mu), l.x, fot, l.flip); }   // fix 1: mitt i den öppna munnen
  }
  // leoparden
  const [lx, lz, gk, dir, fas] = lvag(t), ute = Math.abs(lx) > 1.55 || t < S('03'), utanfor = t >= STANG + UT_T.hopp[0] - 0.02;
  if (utanfor) { const [x, y, z] = utPos(t); vik(FIG, 1); leo.position.set(x, 0.002 + y, z); leo.visible = true; }
  else { leo.position.set(lx, FIG.y, lz); vik(FIG, FALL.e(FIG, t, 1)); leo.position.y += leoHopp(t); leo.visible = !ute; }
  let RT = null, LT = null;
  if (leo.visible) { let [f, p] = leoparden(t, leo.position, !utanfor && gk > 0.01 ? { k: gk, dir, fas } : 0);
    if (utanfor) { [f, p] = vinkHejda(f, p, t - STANG - UT_T.vink, UT_T.vinkD);
      const w = bump(STANG + UT_T.vink, STANG + UT_T.vink + UT_T.vinkD, t, 0.4); p.luta = (p.luta || 0) + 3 * w * Math.sin((t - STANG - UT_T.vink) * 2 * PI * 0.9); }
    ritaLeo(f, p); RT = tassV('r'); LT = tassV('l');
    await FIG.textur(t); }
  // hinken
  const hl = hinkLage(t), nv = niva(t), hn = hallaNu(t);
  U.HINKAR.forEach((k, i) => { if (i !== nv) gom(k); });
  const HK = hinkKort(nv), synsHink = t >= KRITAN_HINK - 0.05;
  HK.m.rotation.z = 0; PIP = null;
  if (hl.mark) { const [hx, hz] = hl.mark, sida = hx === B11[0] && hz === B11[1] ? 1 : t < S27 ? 2 : 3;
    placera(HK, sida, hx, HK.y, hz, synsHink && !(sida === 1 && t > S12 + 0.5), sida === 3 ? eS(HK, 3) : 1); HINKTOPP = v3(hx, SIDA + 0.058, hz); }
  else if (RT && leo.visible && !F.fas) {
    const gl = hn ? 0.05 * Math.sin((t - H37.strale[0]) * 2 * PI * 3.2) * bump(H37.strale[0], H37.strale[1], t, 0.2) : 0;
    const fot = v3(RT.x, Math.max(HK.y, RT.y - 0.93 * HINKH), leo.position.z + 0.015), rot = hn ? LUT * hn.lu + gl : 0.03 * Math.sin(t * 2.4 * PI) * gk;
    const c = v3(RT.x, RT.y, fot.z), pos = rot ? rotP(fot, c, rot) : fot;
    HK.m.rotation.z = rot; HK.luft = fot.y - HK.y; placera(HK, F.visad, pos.x, pos.y, pos.z, true, 1);
    if (hn) { PIP = rotP(v3(fot.x + 0.36 * HW, fot.y + 0.6 * HINKH, fot.z), c, rot); HINKBOT = rotP(v3(fot.x - 0.1 * HW, fot.y + 0.2 * HINKH, fot.z), c, rot); }
    HINKTOPP = v3(pos.x, pos.y + 0.058, pos.z); }
  else gom(HK);
  // hötussen
  if (HOTASS && (LT || RT)) { const w = HOTASS === 'l' ? LT : HOTASS === 'r' ? RT : LT && RT ? LT.clone().lerp(RT, mjuk((t - HO.over[0]) / (HO.over[1] - HO.over[0]))) : null;
    const kvar = k01((t - HO.ta[1] + 0.3) / 0.2) * (1 - HO.bett.reduce((s, b) => s + mjuk((t - b - 0.1) / 0.2), 0) / HO.bett.length);   // växer fram i höstacken, slut efter sista bettet
    if (w && kvar > 0.02) { U.HOTUSS.m.scale.setScalar(kvar); placera(U.HOTUSS, 2, w.x, w.y - 0.02, leo.position.z + 0.014, true); } else gom(U.HOTUSS); }
  else gom(U.HOTUSS);

  if (vfas === 'vand') tryckBladet();
  U.SOLMOLN.forEach((m, i) => { if (i < 3) { m.userData.x0 ??= m.position.x; m.position.x = m.userData.x0 + 0.07 * Math.sin(2 * PI * t / 150 + 1.7 * i) + 0.03 * Math.sin(2 * PI * t / 61 + i); }
    const s = !vr || u < VT.ner ? 1 : u < VT.ner + VT.vand ? 1 - mjuk((uu - 0.5) / 0.3) : reser((u - VT.ner - VT.vand - 0.05 - 0.09 * i) / 0.4);
    m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.01; });
  DOF.fokus(KAM.aktiv(t)); fokusera(t); scen.updateMatrixWorld(true);
  let ov = KR.rita(t) + krumelurer(t) + stralar(t) + hallStrale(t) + siffror(t) + tankebubbla(t);
  for (const [t0, p, rr] of GLIMTAR) ov += glimt(t, t0, p(), rr);
  ORD.forEach((t0, i) => { const n = RAKNA[i], I = n === 'katt' ? K3 : DJ[n + '_3']; ov += glimt(t, t0 + 0.4, v3(I.D.k.m.position.x, SIDA + I.D.h * 0.8, I.D.k.m.position.z), 40, 4, 22); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
U.satt(PARM[1]); scen.updateMatrixWorld(true);
U.VY.vandUt = () => [v3(0, 2.7, 3.3), v3(0, 0.45, -0.3), 34];
U.VY.mjolka = () => [v3(JUVX - 0.17, 0.4, 1.08), v3(JUVX - 0.09, 0.24, 0.06), 34];   // fix 1 (1:55): åt vänster och högre; fix 2 (2:00): längre ut (fov 30 → 34, bakåt), kons huvud och katten i bild
U.VY.hoet = () => [v3(-0.48, 0.39, 1.0), v3(-0.48, 0.27, 0.0), 30];   // fix 2 (1:38): kameran upp 0,07, kons horn i bild
U.VY.hinkNara = () => [v3(B20[0], 0.24, 0.5), v3(B20[0], 0.07, B20[1] - 0.05), 30];
// fix 4: leoparden, kattmamman och luckan i samma bild (2:58); närmare på luckan och kattungarna (3:05); alla fyra vid den lilla skålen (3:18)
U.VY.lucka3 = () => [v3(0.43, 0.37, 1.22), v3(0.43, 0.2, -0.05), 32];
U.VY.ungar3 = () => [v3(0.63, 0.28, 1.06), v3(0.63, 0.16, 0.0), 30];
U.VY.katter = () => [v3(0.4, 0.32, 1.12), v3(0.4, 0.17, 0.1), 30];
U.VY.skal1b = () => [v3(0.56, 0.26, 0.84), v3(0.56, 0.11, -0.03), 30];
U.VY.lada3 = () => [v3(0.08, 0.5, 1.95), v3(0.08, 0.27, -0.12), 32];
// QA 26/12: bordet och bokens kant ur bild (0:36, 4:02), alla fyra katterna hela (4:04), hatten i bild (0:58, 3:17), kons ögon i bild (1:45)
U.VY.utsikt = () => [v3(0.02, 0.36, 1.12), v3(-0.16, 0.26, 0.0), 30];
U.VY['hej-kon'] = () => [v3(-0.47, 0.38, 0.93), v3(-0.6, 0.27, -0.4), 30];
U.VY['hej-katter'] = () => [v3(0.6, 0.29, 1.02), v3(0.6, 0.13, 0.05), 30];
U.VY.nara1 = () => [v3(-0.08, 0.3, 1.04), v3(-0.08, 0.238, 0.24), 28];
U.VY.nara3 = () => [v3(0.05, 0.3, 1.0), v3(0.05, 0.236, 0.2), 28];
U.VY.koNara = () => [v3(-0.46, 0.33, 0.95), v3(-0.46, 0.27, 0.05), 30];
// QA 26/12, förslag att välja mellan: av från början, ?forslag=mjolk,hinken slår på dem
// Sanna 2026-12-26 "Add both": närbilden på mjölkningen och hela leoparden vid "Hej då, hinken!" är med från början (?forslag= tom: av)
const FORSLAG = (new URLSearchParams(location.search).get('forslag') ?? 'mjolk,hinken').split(',');
U.VY.spenar = () => [v3(JUVX, 0.18, 0.6), v3(JUVX, 0.135, 0.06), 19];
U.VY.nos = () => [v3(NOS41[0] - 0.03, 0.16, NOS41[1] + 0.45), v3(NOS41[0] - 0.03, 0.08, NOS41[1]), 28];
U.VY['hej-hink'] = () => [v3(B38[0], 0.22, B38[1] + 0.55), v3(B38[0], 0.09, B38[1]), 30];
U.VY['hej-leo'] = () => [v3(P38[0], 0.3, P38[1] + 0.75), v3(P38[0], 0.22, P38[1]), 30];
if (FORSLAG.includes('hinken')) U.VY['hej-hink'] = () => { const x = P38[0] - 0.012; return [v3(x, 0.31, 1.2), v3(x, 0.235, 0.3), 23.6]; /* kon till vänster och den grå kattungen till höger utanför bild */ };
// shortsen i helskärm (bara ?short): vad som står mitt i den stående bilden, se sikte i uppslag.js. Klippen: avsnitt/gor-shorts-ur-srt.py
markUt(scen, MW, MD, ['#7CCB4E', '#A2DE72', '#5DB040']);   // gräset över bokens kant, bara i ?short
const SIKTE = [[23.9,0.5,1.45], [28,0.5,1.45], [28.6,0.2,1.4], [34.4,0.22,1.4], [35.2,0.32,1.4], [36.3,0.57,1.55,0.04], [36.9,0.545,1.65,0.04], [41.9,0.545,1.65,0.04], [42.8,0.58,1.45,0.04], [45.2,0.58,1.45,0.04], [46,0.335,2.3], [57.8,0.335,2.3], [58.4,0.47,2.2], [60,0.43,2.3], [73.2,0.63,1.8], [76.1,0.63,1.8], [76.5,0.515,3.15], [81,0.515,3.15], [81.3,0.53,2.5], [82.9,0.59,1.95], [84.3,0.5,2.1,0.03], [88.9,0.47,2.15,0.03], [89.4,0.62,2.05,0.03], [90.3,0.61,2.05,0.03], [92.3,0.525,1.95,0.03], [93.3,0.43,2,0.03], [96.3,0.375,2.1,0.03], [98.8,0.33,2.05,0.03], [99.3,0.55,2.7,0.04], [104.3,0.55,2.7,0.04], [105,0.4,3.1,0.03]];
const KAM = kamera(cam, U.VY, { fovGlid: true, sikte: SIKTE, lyft: () => 0, blur: n => /nara|Nara|nos/.test(n) ? 0.008 : /halv|katt|ungar|hink|lucka|ko|skal|hej|dricka|mjolka/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
const GLID = { '03': [0.2, 1.2], '07': [0.2, 1.6], '13': [1.0, 2.0], '28': [ING3 + 0.3, 1.6], '38a': [-0.8, 1.6], '43': [0, 1.0], '44': [0, 1.2] };   // 28: glid in mot luckan när hon gått in (fix 1)
let forra = '';
const G0 = v3(0, SIDA, 0);
for (const r of RAD) {
  const namn = r.st.vy, key = namn + ':' + r.st.upp;
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.6, 'in'); forra = 'in:1'; continue; }
  if (r.id === '02') continue;
  if (r.id === '49') {   // 076:s slut: pärmen slår igen, kameran sänks till bordet framför boken, leoparden skuttar in och vinkar, kritirisen
    KAM.stangning(r.s); const V = KAM.VYER, f = V.at(-1), P = [0, 0, UTZ], mal = v3(0, 0.19, UTZ), L1_ = lage(v3(0, 0.245, UTZ + 0.95), mal, P), [p0, m0] = fran3(f.till, KAM.platser[f.mot]);
    V.push({ ...f, t: r.s + SLUTET.ut, fran: f.till, till: f.till, rorelse: 'hold' }); KAM.platser.pUt = P;
    V.push({ t: r.s + UT_T.ner, mot: 'pUt', fran: lage(p0, paZ(p0, m0, UTZ), P), till: L1_, fov: f.fov, mal, blur: 0.006, rorelse: 'glid' });
    V.push({ t: r.s + UT_T.landa, mot: 'pUt', fran: L1_, till: skjut(L1_), fov: f.fov, mal, blur: 0.006, rorelse: 'push' });
    KAM.irisVid(r.s + UT_T.iris, mal); continue; }
  if (namn === 'vand') { const v = r.s + r.v0;
    glid(r.s, 1.5, 'vand', G0); glid(v - 0.3, 0.7, 'vandUt', G0); glid(v + VT.ner + VT.vand + 0.05, 0.8, 'vand', G0); forra = key; continue; }
  if (FORSLAG.includes('mjolk') && r.id === '21') vy(r.s + 0.9, 'spenar', G0);
  if (FORSLAG.includes('mjolk') && r.id === '22') vy(r.s + 0.9, 'mjolka', G0);
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, G0); else vy(r.s, namn, G0);
}

// ---- ljudet ----
const VOL = f => /(glitter|glimt|tindra)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|landa-mjuk)/.test(f) ? 0.7 : /spinn/.test(f) ? 1.1 : 1.0;
starta(RD, KAM.plan(DURATION), bildruta, { rost: ROSTMAPP, vol: VOL, matta: MATTA, RIT: KR.RIT });
