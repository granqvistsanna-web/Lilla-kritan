// 080: uppslaget, byggt en gång för storyboarden (grind 5) och scenen (grind 6). Bondgårdens uppslag ur 075 med ladugården till vänster, odlingen i mitten
// och trädet till höger (ur grind2/boken.js, stillbilderna Sanna godkände 2026-12-13). byggOdlingen(SC) → korten och vyerna.
import * as THREE from 'three';
import { duk, tex, trim, SIDA, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, mark, stall, kontur } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, P, MW, MD, KARRH, fotSank, byggUppslaget } from '/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js';
export const X0 = 0.24, MX = [-0.26, -0.13, 0, 0.13, 0.26].map(d => X0 + d), MZ = 0.12;   // raden: mitten, plantorna, djupet
export const SH = 0.39, SZ = MZ - 0.1, TX = 0.98, TZ = -0.06, KX = -0.7, KZ = 0.2;         // fågelskrämman, trädet, kärran
export const GREN = [TX - 0.18, TZ + 0.03, 0.318], PASPOS = [TX - 0.222, TZ + 0.02, 0.205];  // fågeln på grenen, påsen [x, z, y]
export const PARMFARG = '#3FA7A0';

export async function byggOdlingen(SC) {
const { scen } = SC; SC.R.localClippingEnabled = true;
const U = await byggUppslaget(scen, { farg: PARMFARG, figur: RQ + 'fagelskramma/cut/fagelskramma.png' }), { kort, platt } = U;
const K = (m, h, x, z, o = {}) => kort(m, h, x, z, { ...o, y: (o.y ?? SIDA) - (o.sank ?? fotSank(m.image)) * h });
const av = k => { k.m.visible = false; if (k.flik) k.flik.visible = false; };
const flytta = (k, x, z) => { const d = x - k.x; k.m.position.x = x; k.m.position.z = z; if (k.flik) { k.flik.position.x += d; k.flik.position.z = z + 0.004; } k.x = x; k.z = z; };
U.satt(2);
for (const k of [...Object.values(U.DJUREN), ...Object.values(U.ALLADJUR), ...U.KYCKLINGAR, ...U.KYCK6, U.LEO, U.KARRA, U.KARRKONTUR, U.LADKONTUR, ...U.ILADAN.map(i => i.k)]) av(k);
for (const [n, ks] of Object.entries(U.UPP)) { for (const k of ks) +n === 1 ? stall(k, 1) : av(k); for (const m of ks.plattor || []) m.visible = false; }
for (const k of U.BAK) stall(k, 1);
const [LADA, , ST1, ST2, , TRAD2, TRAKTOR, HALMBAL, HINK] = U.UPP[1];
flytta(LADA, -0.62, -0.42); for (const k of [TRAD2, TRAKTOR, HALMBAL, HINK]) av(k); for (const k of [ST1, ST2, U.UPP[1][9]]) av(k);   // staketet och busken stod bakom fågelskrämman och kärran
U.UPP[1].slice(-3).forEach(av);

// vägen slutar före odlingen
scen.getObjectByName('sidan').material.map = tex(mark('#7CCB4E', '#A2DE72', '#5DB040', (x, W, D) => {
  const px = v => (v / MW + 0.5) * W, pz = v => (v / MD + 0.5) * D, v = duk(W, D), q = v.getContext('2d'), g = duk(W, D); kritYta(g.getContext('2d'), W, D, '#D8B47C', '#E6C898', '#C49C64', 0.7);
  q.lineCap = 'round'; q.lineWidth = 0.17 / MW * W; q.beginPath(); q.moveTo(px(-1.6), pz(0.26)); q.bezierCurveTo(px(-1.1), pz(0.12), px(-0.7), pz(0.26), px(-0.3), pz(0.2)); q.stroke();
  q.globalCompositeOperation = 'source-in'; q.drawImage(g, 0, 0); x.globalAlpha = 0.9; x.drawImage(v, 0, 0); x.globalAlpha = 1; }));

// ---- odlingen: en platt jordbit på sidan och en låg jordkant framför morötterna, så att de kommer upp ur jorden ----
const JORD = { torr: ['#8A5A36', '#A0704A', '#70472B'], blot: ['#63402A', '#76503A', '#4E301D'] };
function form(q, w, h, vit) { q.lineJoin = 'round'; if (vit) { q.strokeStyle = q.fillStyle = '#FFFDF6'; q.lineWidth = 18; q.stroke(); q.fill(); } }
function jordplatta(f) { const w = 1500, h = 460, c = duk(w, h), q = c.getContext('2d'), t = duk(w, h); kritYta(t.getContext('2d'), w, h, ...f, 0.8);
  const bana = () => { q.beginPath(); q.moveTo(60, 120); q.bezierCurveTo(90, 20, 300, 44, 520, 34); q.bezierCurveTo(800, 22, 1200, 50, 1380, 40); q.bezierCurveTo(1480, 60, 1470, 250, 1440, 370); q.bezierCurveTo(1380, 440, 1100, 418, 760, 428); q.bezierCurveTo(400, 440, 120, 440, 60, 370); q.closePath(); };
  bana(); form(q, w, h, true); q.save(); bana(); q.clip(); q.drawImage(t, 0, 0); q.strokeStyle = f[2]; q.lineWidth = 12; q.lineCap = 'round'; q.globalAlpha = 0.7;
  for (const y of [110, 350]) { q.beginPath(); q.moveTo(130, y); q.bezierCurveTo(500, y - 16, 1000, y + 14, 1370, y - 4); q.stroke(); } q.restore(); return tex(c); }
function jordkant(f) { const w = 1500, h = 130, c = duk(w, h), q = c.getContext('2d'), t = duk(w, h); kritYta(t.getContext('2d'), w, h, f[0], f[1], f[2], 0.8);
  const bana = () => { q.beginPath(); q.moveTo(24, 130); q.quadraticCurveTo(30, 70, 90, 62); for (let i = 0; i < 5; i++) { const x = 750 + (i - 2) * 271; q.quadraticCurveTo(x - 70, 22, x, 22); q.quadraticCurveTo(x + 70, 22, i < 4 ? x + 135 : 1410, 62); } q.quadraticCurveTo(1470, 70, 1476, 130); q.closePath(); };
  bana(); form(q, w, h, true); q.save(); bana(); q.clip(); q.drawImage(t, 0, 0); q.restore(); return tex(c); }
const BED = Object.fromEntries(Object.entries(JORD).map(([n, f]) => [n, [platt(jordplatta(f), 0.86, X0, MZ, 0.27, SIDA + 0.0012), K(jordkant(f), 0.72 * 130 / 1500, X0, MZ + 0.014, { sank: 0.02, flik: false }).m]]));

// ---- morötterna: hel bild, kroppens nedre del under sidan ----
const MB = await Promise.all([1, 2, 3].map(n => lad(`${RQ}morot/cut/morot-staende-${n}.png`))), KFR = [0.63, 0.607, 0.607];
const plantor = (h, upp) => MX.map((x, i) => { const n = [0, 1, 2, 1, 0][i], k = kort(MB[n], h, x, MZ - 0.002 * (i % 2), { flik: false, y: SIDA + 0.022 - h * KFR[n] * (1 - upp) }); k.m.material.clippingPlanes = [new THREE.Plane(v3(0, 1, 0), -SIDA)]; return k; });
const SMA = plantor(0.13, 0.04), STORA = plantor(0.25, 0.42);

// ---- skylten, fågelskrämman, trädet, påsen, kärran med sakerna ----
async function skylt() { const c = duk(420, 620), q = c.getContext('2d'), tr = duk(420, 620), m = await bild(`${RQ}morot/cut/morot-staende-1.png`); kritYta(tr.getContext('2d'), 420, 620, '#E9C48B', '#F3D8A8', '#CFA163', 0.7);
  const st = () => { q.beginPath(); q.roundRect(186, 250, 48, 370, 10); }, ta = () => { q.beginPath(); q.moveTo(26, 34); q.quadraticCurveTo(210, 14, 396, 30); q.quadraticCurveTo(410, 180, 392, 326); q.quadraticCurveTo(210, 342, 24, 322); q.quadraticCurveTo(10, 180, 26, 34); q.closePath(); };
  for (const b of [st, ta]) { b(); form(q, 0, 0, true); } st(); q.fillStyle = '#9A6236'; q.fill(); q.save(); ta(); q.clip(); q.drawImage(tr, 0, 0); q.restore();
  q.save(); q.translate(210, 180); q.rotate(0.35); const h = 270, w = h * m.width / m.height; q.drawImage(m, -w / 2, -h / 2, w, h); q.restore(); return tex(c); }
async function skramma() { const i = await bild(RQ + 'fagelskramma/cut/fagelskramma.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  const el = (x, y, a, b, f, o = 1) => { q.globalAlpha = o; q.fillStyle = f; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, 7); q.fill(); q.globalAlpha = 1; };
  for (const x of [598, 794]) { el(x, 488, 27, 34, '#3B2A22'); el(x - 9, 475, 9, 9, '#fff'); } el(530, 566, 42, 30, '#F29C85', 0.6); el(862, 566, 42, 30, '#F29C85', 0.6);
  q.lineJoin = q.lineCap = 'round'; q.fillStyle = q.strokeStyle = '#F2994A'; q.lineWidth = 12; q.beginPath(); q.moveTo(676, 540); q.lineTo(718, 540); q.lineTo(697, 572); q.closePath(); q.fill(); q.stroke();
  q.strokeStyle = '#5A2E14'; q.lineWidth = 14; q.beginPath(); q.moveTo(618, 604); q.quadraticCurveTo(696, 676, 774, 604); q.stroke(); return tex(trim(c)); }
async function teckning(fil) { const d = await kontur(fil + '-kontur.json'), i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.strokeStyle = '#3a2a20'; q.lineWidth = i.height / 62; q.lineCap = q.lineJoin = 'round'; for (const s of d) q.stroke(new Path2D(s)); return tex(c); }
async function pase() { const i = await bild(RQ + 'fropase/cut/fropase-bok.png'), c = duk(i.width, i.height + 150), q = c.getContext('2d'); q.lineCap = 'round';
  for (const [f, b] of [['#FFFDF6', 44], ['#A9743F', 22]]) { q.strokeStyle = f; q.lineWidth = b; q.beginPath(); q.moveTo(130, 230); q.quadraticCurveTo(i.width / 2, -170, i.width - 130, 230); q.stroke(); } q.drawImage(i, 0, 150); return tex(c); }
const spegla = t => { const i = t.image, c = duk(i.width, i.height), q = c.getContext('2d'); q.translate(i.width, 0); q.scale(-1, 1); q.drawImage(i, 0, 0); return tex(c); };
const SKYLT = K(await skylt(), 0.2, X0 + 0.42, MZ + 0.05, { sank: 0.04 }), SKR = K(await skramma(), SH, X0, SZ, { sank: 0.03 });
const SKRK = kort(await teckning(RQ + 'fagelskramma/cut/fagelskramma'), SH * 1674 / 1629, X0, SZ, { flik: false, y: SIDA - 0.012 });
const TRAD = K(spegla(await lad(P + 'trad-gren.png')), 0.74, TX, TZ);
const PASE = kort(await pase(), 0.125, TX - 0.222, TZ + 0.02, { flik: false, y: SIDA + 0.205 });
const KARRA = K(await lad(RQ + 'skottkarra/cut/skottkarra.png'), KARRH, KX, KZ);
const VERKTYG = [['spade/cut/spade', 0.17, -0.09, 0.11, 0.2], ['kratta/cut/kratta', 0.2, 0.0, 0.1, -0.16], ['vattenkanna/cut/vattenkanna', 0.095, -0.035, 0.125, 0]];
const SAKER = []; for (const [i, [n, h, dx, dy, r]] of VERKTYG.entries()) { const k = kort(await lad(`${RQ}${n}.png`), h, KX + dx, KZ - 0.008 - 0.004 * (2 - i), { flik: false, y: SIDA + dy }); k.m.rotation.z = r; SAKER.push(k); }


// blasten med små hack (fågeln har nafsat)
const nafs = t => { const i = t.image, c = duk(i.width, i.height), q = c.getContext('2d'), W = i.width, H = i.height; q.drawImage(i, 0, 0);
  for (const [op, r] of [['source-atop', 0.125], ['destination-out', 0.1]]) { q.globalCompositeOperation = op; q.fillStyle = '#FFFDF6'; for (const [x, y] of [[0.08, 0.07], [0.5, -0.015], [0.9, 0.09]]) { q.beginPath(); q.arc(x * W, y * H, r * W, 0, 7); q.fill(); } } return tex(c); };
const HEL_T = SMA.map(k => k.m.material.map), NAF_T = HEL_T.map(nafs);
const nafsad = (i, ja) => { const m = SMA[i].m; m.material.map = ja ? NAF_T[i] : HEL_T[i]; m.customDepthMaterial.map = m.customDepthMaterial.alphaMap = null; m.customDepthMaterial.map = m.material.map; };
const PASEK = kort(await teckning(RQ + 'fropase/cut/fropase-bok'), 0.125 * 0.84, PASPOS[0], PASPOS[1], { flik: false, y: SIDA + PASPOS[2] });
// morötterna i kärran: bakom kärrans kort, blasten över kanten
const LASSDX = i => -0.043 + (i - 2) * 0.037;
const LASS = MX.map((_, i) => { const n = [0, 1, 2, 1, 0][i], k = kort(MB[n], 0.15, KX + LASSDX(i), KZ - 0.006 - 0.002 * (i % 2), { flik: false, y: SIDA + 0.09 }); k.m.rotation.z = -(i - 2) * 0.1; k.dx = LASSDX(i); k.m.material.clippingPlanes = [new THREE.Plane(v3(0, 1, 0), -SIDA - 0.135)]; return k; });
// månen (natten)
const MANEN = U.pa(await lad(RQ + 'manen/cut/manen-ansikte.png'), 0.36, 0.62, 0.98);
const SOLEN = U.SOLMOLN.at(-1);
const karran = x => { const d = x - KX; KARRA.m.position.x = x; if (KARRA.flik) { KARRA.flik.position.x += x - KARRA.x; KARRA.x = x; } VERKTYG.forEach((v, i) => { SAKER[i].m.position.x = x + v[2]; }); LASS.forEach(k => { k.m.position.x = x + k.dx; }); return d; };
// vyerna [plats, mål, fov]. g = leopardens x
const VY = {
  hel: () => [v3(0.08, 0.5, 2.0), v3(0.08, 0.4, 0), 33],
  karra: () => [v3(KX + 0.02, 0.34, 0.98), v3(KX + 0.02, 0.2, KZ), 28],
  skylt: () => [v3(X0 + 0.42, 0.3, 0.75), v3(X0 + 0.42, 0.16, MZ), 26],
  rad: () => [v3(X0 + 0.04, 0.36, 1.05), v3(X0 + 0.04, 0.15, MZ), 34],
  raden: () => [v3(MX[2], 0.26, 0.72), v3(MX[2], 0.115, MZ), 27],
  halv: g => [v3(g + 0.04, 0.4, 1.35), v3(g + 0.04, 0.28, 0.1), 27],
  nara: g => [v3(g, 0.34, 1.0), v3(g, 0.27, 0.15), 25],
  leorad: () => [v3(0.0, 0.38, 1.35), v3(0.0, 0.27, 0.1), 32],
  jaga: () => [v3(0.26, 0.44, 1.6), v3(0.26, 0.33, 0.05), 33],
  nafs: () => [v3(MX[2], 0.26, 0.8), v3(MX[2], 0.15, MZ), 28],
  vand: () => [v3(-0.06, 0.42, 1.55), v3(-0.06, 0.3, 0.1), 34],
  ritar: () => [v3(X0, 0.42, 1.2), v3(X0, 0.31, SZ), 28],
  skramma: () => [v3(X0, 0.4, 1.0), v3(X0, 0.3, SZ), 28],
  gren: () => [v3(TX - 0.2, 0.42, 0.85), v3(TX - 0.2, 0.36, TZ), 26],
  pase: () => [v3(TX - 0.2, 0.42, 0.85), v3(TX - 0.2, 0.345, TZ), 26],
  tva: () => [v3(0.48, 0.42, 1.5), v3(0.48, 0.3, 0.05), 32],
  skord: () => [v3(-0.06, 0.42, 1.65), v3(-0.06, 0.25, 0.15), 33],
  lass: () => [v3(LASSX + 0.02, 0.36, 0.95), v3(LASSX + 0.02, 0.22, KZ), 28],
  ut: () => [v3(0.06, 0.58, 2.2), v3(0.06, 0.4, 0), 33],
};
return { ...U, BED, SMA, STORA, nafsad, SKYLT, SKR, SKRK, TRAD, PASE, PASEK, KARRA, karran, SAKER, LASS, MANEN, SOLEN, ODL: U.UPP[1].slice(0, 9).filter(k => ![TRAD2, TRAKTOR, HALMBAL, HINK, ST1, ST2].includes(k)), VY };
}
export const LASSX = -0.56;   // kärran vid skörden, närmare odlingen
