// 079 grind 2: provbilderna P1 (kycklingen i hatten) och P2 (grisen och lammet sover liggande) i Kritans bok, på 075:s uppslag
// (5 hönshuset, 3 grisen utan lerpölen, 4 ängen). Dagsljus: kvällsljuset är prov P3. Bygger på 080:s grind2/boken.js.
import * as THREE from 'three';
import { duk, tex, trim, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, scenen, stall, ljuset, djupskarpa } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, fotSank, byggUppslaget, DJUR } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';

const SC = scenen(), { scen, cam } = SC, U = await byggUppslaget(scen), { kort } = U;
const K = (m, h, x, z, o = {}) => kort(m, h, x, z, { ...o, y: (o.y ?? SIDA) - (o.sank ?? fotSank(m.image)) * h });
const syns = (k, v) => { k.m.visible = !!v; if (k.flik) k.flik.visible = !!v; };
U.satt(2);
for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6, U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(i => i.k)]) syns(k, 0);
for (const k of U.BAK) stall(k, 1);
const ark = i => { const c = duk(i.width, i.height); c.getContext('2d').drawImage(i, 0, 0); return c; };
const spegla = c => { const d = duk(c.width, c.height), q = d.getContext('2d'); q.translate(c.width, 0); q.scale(-1, 1); q.drawImage(c, 0, 0); return d; };

// ---- sovande djur: riggens delar, benen uppdragna under kroppen (bara klövarna syns), huvudet lutat ner, slutna ögon ----
const sovOgon = (q, oga, s = 1) => { q.strokeStyle = '#2a1d1a'; q.lineCap = 'round';
  for (const [x, y, r] of oga) { q.lineWidth = Math.max(5, r * 0.42) * s; q.beginPath(); q.arc(x, y - r * 0.25, r * 1.05, 0.15 * Math.PI, 0.85 * Math.PI); q.stroke(); } };
async function liggBild(n, { huvud = 10, ben = 0.72, under = null, vaken = false } = {}) {   // under(q, lager): ritar något mellan kroppen och vingen/huvudet
  const rig = await fetch(`${RQ}${n}-fyra/${n}-rigg.json`).then(r => r.json()), S = rig.storlek;
  const L = Object.fromEntries(await Promise.all(rig.lager.map(async d => [d, await bild(`${RQ}${n}-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`)])));
  const c = duk(S, S), q = c.getContext('2d');
  const huvudLager = new Set(['huvud', 'ora-1', 'ora-2']), hv = rig.delar.huvud.vridpunkt;
  // huvudet med ögonen på en egen duk, så att ögonen följer lutningen
  const hc = duk(S, S), hq = hc.getContext('2d');
  for (const d of rig.lager) if (huvudLager.has(d)) hq.drawImage(L[d], 0, 0);
  if (vaken) for (const [x, y, r] of rig.oga) { hq.fillStyle = '#2a1d1a'; hq.beginPath(); hq.ellipse(x, y, r, r * 1.15, 0, 0, 7); hq.fill(); hq.fillStyle = '#fff'; hq.beginPath(); hq.arc(x - r * 0.35, y - r * 0.4, r * 0.35, 0, 7); hq.fill(); }
  else sovOgon(hq, rig.oga);
  if (rig.kinder) { hq.fillStyle = rig.kind_farg || '#F29C85'; hq.globalAlpha = 0.35; for (const [x, y, r] of rig.kinder) { hq.beginPath(); hq.ellipse(x, y, r, r * 0.7, 0, 0, 7); hq.fill(); } hq.globalAlpha = 1; }
  // benen: hur långt de dras upp mäts ur bilden (benets egen höjd)
  for (const d of rig.lager) {
    if (d.startsWith('ben')) { const a = ark(L[d]).getContext('2d').getImageData(0, 0, S, S).data; let y0 = S, y1 = 0;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x += 2) if (a[(y * S + x) * 4 + 3] > 60) { y0 = Math.min(y0, y); y1 = y; break; }
      q.drawImage(L[d], 0, -(y1 - y0) * ben); continue; }
    if (huvudLager.has(d)) continue;
    if (d === 'vinge' && under) under(q);
    q.drawImage(L[d], 0, 0);
  }
  q.save(); q.translate(hv[0], hv[1]); q.rotate(-huvud * Math.PI / 180); q.translate(-hv[0], -hv[1]); q.drawImage(hc, 0, 0); q.restore();
  return trim(c);
}

// ---- kycklingen ur 075 (U.KB: öppna ögon, U.KBLUND: slutna) ----
const KY = U.KB.image, KYB = U.KBLUND.image;

// hönan sitter (benen helt in) med två kycklingar som tittar fram under vingen
const HONA = await liggBild('hona', { huvud: 0, ben: 1, vaken: true, under: q => { for (const [x, sp] of [[470, 0], [610, 1]]) { const h = 250, w = h * KY.width / KY.height, i = sp ? spegla(ark(KY)) : KY; q.drawImage(i, x - w / 2, 880 - h, w, h); } } });

// ---- leoparden i bondgårdskläderna med ansiktet (som 075:s leoBild) och en kyckling i halmhatten ----
async function leoMedKyckling(med = true) {
  const i = await bild('/assets/karaktarer/leoparden-lova/klader/lova-klader.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  q.fillStyle = 'rgba(246,128,160,0.62)'; for (const [x, y] of [[218, 349], [472, 349]]) { q.beginPath(); q.ellipse(x, y, 30, 15, 0, 0, 7); q.fill(); }
  for (const [x, y] of [[255, 299], [436, 298]]) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, 17, 21, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 6, y - 10, 5.5, 0, 7); q.fill(); }
  q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); q.moveTo(344, 364); q.lineTo(344, 377); q.stroke();
  for (const x of [332, 356]) { q.beginPath(); q.arc(x, 377, 12, 0.05 * Math.PI, 0.95 * Math.PI); q.stroke(); }
  if (!med) return trim(c);
  // kycklingen sitter i hattens kulle: underdelen bakom bandet och brättet (hattens rader från y 86 ritas om över den)
  const h = 124, w = h * KY.width / KY.height, kx = 352, botten = 116;
  const ut = duk(i.width, i.height + 60), u = ut.getContext('2d'), Y = 60;   // 60 px luft ovanför, så att kycklingen inte klipps
  u.drawImage(c, 0, Y); u.drawImage(KY, kx - w / 2, Y + botten - h, w, h);
  const hatt = duk(i.width, i.height), hq = hatt.getContext('2d'); hq.drawImage(i, 0, 0);
  const d = hq.getImageData(0, 0, i.width, 150); for (let y = 0; y < 150; y++) for (let x = 0; x < i.width; x++) { const j = (y * i.width + x) * 4, [r, g, b] = d.data.slice(j, j + 3);
    const strå = r > 190 && g > 140 && b < 160, rott = r > 160 && g < 100; if (y < 86 || x < 195 || x > 485 || !(strå || rott)) d.data[j + 3] = 0; }
  hq.putImageData(d, 0, 0); u.drawImage(hatt, 0, 0, i.width, 150, 0, Y, i.width, 150);
  // två små fjun bredvid
  u.fillStyle = '#FFE680'; for (const [x, y, r] of [[300, Y + 70, 7], [410, Y + 58, 6]]) { u.beginPath(); u.arc(x, y, r, 0, 7); u.fill(); }
  return trim(ut);
}

// ---- korten ----
const LEOH = 0.34, LEOK = K(tex(await leoMedKyckling()), LEOH * 891 / 831, -0.18, 0.2), LEO0 = K(tex(await leoMedKyckling(false)), LEOH, -0.3, 0.2);
const HONK = K(tex(HONA), 0.2 * 0.78, 0.36, 0.02);
const HALMBAL = K(await lad(P + 'halmbal.png'), 0.13, 0.08, -0.04);
const GRIS = await liggBild('gris', { huvud: 8 }), LAMM = await liggBild('lamm', { huvud: 12 });
const [HOSTACK, HOTUSS, KVIST, GOSE] = await Promise.all([lad(P + 'hostack.png'), lad(RQ + 'hotuss/cut/hotuss.png'), lad(RQ + 'kvist/cut/kvist.png'), null]);
async function gosedjur(sover = true) { const i = await bild(RQ + 'gosedjur-leopard/cut/gosedjur-leopard.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  q.translate(-75, 40); const el = (x, y, a, b, f, o = 1) => { q.globalAlpha = o; q.fillStyle = f; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, 7); q.fill(); q.globalAlpha = 1; };
  el(425, 314, 70, 52, '#F1DFC1'); el(425, 300, 20, 14, '#3a1d12'); for (const x of [306, 544]) el(x, 304, 28, 17, '#ec8f96', 0.8);
  q.lineCap = 'round'; q.strokeStyle = '#3a2a22'; q.lineWidth = 5; q.beginPath(); q.moveTo(425, 312); q.lineTo(425, 326); q.stroke();
  q.beginPath(); q.moveTo(403, 332); q.quadraticCurveTo(414, 344, 425, 334); q.quadraticCurveTo(436, 344, 447, 332); q.stroke();
  for (const x of [352, 498]) { if (sover) { q.strokeStyle = '#140c08'; q.lineWidth = 7; q.beginPath(); q.moveTo(x - 19, 246); q.quadraticCurveTo(x, 261, x + 19, 246); q.stroke(); }
    else { el(x, 246, 19, 26, '#140c08'); el(x - 6, 236, 7, 7, '#fff'); } }
  return tex(c); }
const GX = 0.24, GZ = 0.12;
const BADD = [K(HOSTACK, 0.12, GX + 0.16, GZ - 0.07)], BADDP = U.platt(HOTUSS, 0.46, GX, GZ + 0.01, 0.2, SIDA + 0.0016);
const GRISK = K(tex(GRIS), DJUR.gris.h * 0.82, GX, GZ), PINNE = K(KVIST, 0.03, -0.02, 0.26, { flik: false });
const LX = 0.1, LZ = 0.12, LAMMK = K(tex(spegla(LAMM)), DJUR.lamm.h * 0.76, LX + 0.04, LZ), GOSEK = K(await gosedjur(), 0.085, LX + 0.15, LZ + 0.035);
const ALLA = [LEOK, LEO0, HONK, HALMBAL, ...BADD, GRISK, PINNE, LAMMK, GOSEK];

ljuset(scen); const DOF = djupskarpa(SC);
const BILDER = {
  'p1-kycklingen-i-hatten': { upp: 5, kort: [LEOK, HONK, HALMBAL], vy: [v3(0.1, 0.36, 1.25), v3(0.1, 0.24, 0.08), 30] },
  'p1-narbild-hatten': { upp: 5, kort: [LEOK, HONK, HALMBAL], vy: [v3(-0.18, 0.42, 0.72), v3(-0.18, 0.39, 0.2), 28] },
  'p2-grisen-sover': { upp: 3, kort: [LEO0, ...BADD, GRISK, PINNE], vy: [v3(0.0, 0.34, 1.25), v3(0.0, 0.2, 0.08), 30] },
  'p2-narbild-grisen': { upp: 3, kort: [...BADD, GRISK], vy: [v3(GX, 0.24, GZ + 0.6), v3(GX, 0.17, GZ), 28] },
  'p2-lammet-sover': { upp: 4, kort: [LAMMK, GOSEK], vy: [v3(LX, 0.32, 1.15), v3(LX, 0.2, 0.05), 30] },
  'p2-narbild-lammet': { upp: 4, kort: [LAMMK, GOSEK], vy: [v3(LX - 0.02, 0.22, LZ + 0.55), v3(LX - 0.02, 0.15, LZ), 28] },
};
window.NAMN = Object.keys(BILDER);
window.visa = n => { const s = BILDER[n];
  for (const [u, ks] of Object.entries(U.UPP)) { for (const k of ks) +u === s.upp ? (syns(k, 1), stall(k, 1)) : syns(k, 0); for (const m of ks.plattor || []) m.visible = false; }
  for (const k of ALLA) syns(k, s.kort.includes(k)); BADDP.visible = s.upp === 3;
  const [pos, mal, fov] = s.vy; cam.position.copy(pos); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(mal); scen.updateMatrixWorld(true); DOF.fokus({ mal, blur: 0.003 }); DOF.komp.render(); };
window.klar = true;
