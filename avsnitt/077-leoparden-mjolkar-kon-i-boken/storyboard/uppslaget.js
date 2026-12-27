// 077 Leoparden mjölkar kon i boken: boken och de tre uppslagen (manus.md, Uppslagen och korten). Byggd ur 076:s uppslaget.js
// (ladan med kattluckan, solen, molnen, kullarna, leoparden) och 075:s (kon ur ko-fyra-riggen, hagen med grind och höstacken).
// Uppslag 1 och 3 är ladan (samma kort), uppslag 2 hagen. Storyboarden (scen.js) och senare scenen läser samma kort, koordinater och vyer här.
// Motorn ligger i produktion/three-rum/popupbok/uppslag.js. Figurerna är platta kort i animatiken; riggarna kommer i grind 6.
// Mått ur rörelseprovet (rorelseprov/, godkänt 10/12): kon 1,45 × 0,3, hinken 0,1, den stora skålen 0,08, pallen 0,06.
import * as THREE from 'three';
import { duk, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, bredare, mark, kortmotor, kontur, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

export const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', KORT = new URL('./kort/', import.meta.url).pathname;
export const BOK = 1.3, MW = 2.26 * BOK, MD = 1.5 * BOK;
// ladan med kattluckan [x, z, höjd], som 076:s uppslag 2, på uppslag 1 och 3
export const LAD = [0.66, -0.3, 1.0];
// djurens höjd i världen (076; kon 0,3 × 1,45 som i rörelseprovet)
// fix 1 (Sanna 10/12, 1:54 "make cat smaller"): katten 0,19 → 0,155
export const DJUR = { katt: 0.155, ku1: 0.11, ku2: 0.11, ku3: 0.11, ko: 0.435 };
const DJURBILD = { katt: 'katt', ku1: 'kattunge-orange', ku2: 'kattunge-gra', ku3: 'kattunge-svartvit' };
export const LEOH = 0.34;
// sakerna [x, z]: kattens lilla skål vid dörren, hinken (ritas framför leoparden), den stora skålen (ritas mitt framför dörren)
export const SKAL_L = [0.4, -0.04], HINK1 = [0.0, 0.3], SKAL_S = [0.62, 0.24];
export const HINKH = 0.1, SKALH = 0.08, PALLH = 0.06, SKAL_LH = 0.05;
export const LAYOUT = await fetch(new URL('./uppslag-layout.json', import.meta.url)).then(r => r.json());
export const VAND_Z = -MD / 2;
// kattluckan på ladans dörr (kattlucka.json: vänstra övre hörnet 597, 637 och bredden 230 px i ladugard-lucka.png 1124 × 901), som 076
const LUCKA = { x: 597, y: 637, b: 230, W: 1124, H: 901, bild: [524, 528], lock: [79, 80, 444, 440], gang: 90 };
export const LUCKAX = LAD[0] - LAD[2] * LUCKA.W / LUCKA.H / 2 + (LUCKA.x + LUCKA.b / 2) / LUCKA.W * LAD[2] * LUCKA.W / LUCKA.H;
// kattluckans hål [x0, x1, y0, y1] i världen (y över ladans fot) och lockets gångjärn, som 076 (kattlucka-ram.png 79–443 × 80–439 av 524 × 528)
const LBR = LAD[2] * LUCKA.W / LUCKA.H, LX0 = LAD[0] - LBR / 2 + LUCKA.x / LUCKA.W * LBR, LRH = LAD[2] * LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0] / LUCKA.H;
const LY0 = (LUCKA.H - LUCKA.y - LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0]) / LUCKA.H * LAD[2];
export const LUCKHAL = [LX0 + 79 / 524 * LUCKA.b / LUCKA.W * LBR, LX0 + 443 / 524 * LUCKA.b / LUCKA.W * LBR, LY0 + (528 - 439) / 528 * LRH, LY0 + (528 - 80) / 528 * LRH];
export const LUCKGANG = LY0 + (528 - 80) / 528 * LRH;

// foten (kopia av 076): hur stor del av bildens höjd som ligger under den lägsta målade raden; kortet sänks så mycket
const SANK = new WeakMap();
export function fotSank(i) {
  if (SANK.has(i)) return SANK.get(i);
  const c = i.getContext ? i : (() => { const d = duk(i.width, i.height); d.getContext('2d').drawImage(i, 0, 0); return d; })();
  const n = Math.max(4, Math.round(i.height * 0.2)), a = c.getContext('2d').getImageData(0, i.height - n, i.width, n).data, W = i.width;
  let rad = -1;
  for (let y = n - 1; y >= 0 && rad < 0; y--) { let k = 0;
    for (let x = 0; x < W; x++) { const j = (y * W + x) * 4, mn = Math.min(a[j], a[j + 1], a[j + 2]), mx = Math.max(a[j], a[j + 1], a[j + 2]);
      if (a[j + 3] > 128 && !(mn > 228 && mx - mn < 22) && ++k >= Math.max(3, W * 0.004)) { rad = y; break; } } }
  const v = rad < 0 ? 0.012 : (n - 1 - rad) / i.height + 0.003;
  SANK.set(i, v); return v;
}
// leoparden v2 i kläderna med ansiktet (kopia av 076)
async function leoBild() {
  const i = await bild('/assets/karaktarer/leoparden-lova/klader/lova-klader.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  q.fillStyle = 'rgba(246,128,160,0.62)'; for (const [x, y] of [[218, 349], [472, 349]]) { q.beginPath(); q.ellipse(x, y, 30, 15, 0, 0, 7); q.fill(); }
  for (const [x, y] of [[255, 299], [436, 298]]) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, 17, 21, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 6, y - 10, 5.5, 0, 7); q.fill(); }
  q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round';
  q.beginPath(); q.moveTo(344, 364); q.lineTo(344, 377); q.stroke();
  for (const x of [332, 356]) { q.beginPath(); q.arc(x, 377, 12, 0.05 * Math.PI, 0.95 * Math.PI); q.stroke(); }
  return tex(trim(c));
}
// kon ur ko-fyra-riggen (kopia av 075:s djurBild), med juvret i kod (rosa, fyra spenar) under magen
async function koBild() {
  const rig = await fetch(`${RQ}ko-fyra/ko-rigg.json`).then(r => r.json());
  const lager = await Promise.all(rig.lager.map(d => bild(`${RQ}ko-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`)));
  const c = duk(rig.storlek, rig.storlek), q = c.getContext('2d'); for (const i of lager) q.drawImage(i, 0, 0);
  for (const [x, y, r] of rig.oga) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, r, r * 1.15, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(x - r * 0.35, y - r * 0.4, r * 0.35, 0, 7); q.fill(); }
  if (rig.mun) { const [x, y, w] = rig.mun; q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round';
    q.beginPath(); q.moveTo(x - w / 2, y); q.quadraticCurveTo(x, y + w * 0.35, x + w / 2, y); q.stroke(); }
  return tex(trim(c));
}
// solens glada ansikte (kopia av 076)
function solAnsikte(i, cx, cy, k, { glad = 0 } = {}) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434; x.lineCap = x.lineJoin = 'round';
  x.fillStyle = `rgba(236,92,96,${0.5 + 0.2 * glad})`; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50 - 8 * glad, 42 + 6 * glad, 28 + 4 * glad, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { const ex = cx + s * 78, ey = cy - 30; x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey, 24 + 3 * glad, 32 + 3 * glad, 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; x.beginPath(); x.arc(ex + 8, ey - 12, 9 + 2 * glad, 0, 7); x.fill(); }
  const mr = 62 + 16 * glad, v0 = 0.22 - 0.07 * glad; x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, mr, v0 * Math.PI, (1 - v0) * Math.PI); x.stroke();
  return c;
}
// kritans teckning: konturen och detaljstrecken (n = hur många drag, 1 = bara konturen), i bildens egna mått (bilden beskärs inte,
// så att konturen ligger rätt; kortet får samma höjd som den riktiga saken)
export async function teckning(fil, { farg = '#3a2a20', n = Infinity } = {}) {
  const drag = (await kontur(fil + '-kontur.json')).slice(0, n), i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
  q.strokeStyle = farg; q.lineWidth = Math.max(i.height / 70, 9); q.lineCap = q.lineJoin = 'round';
  for (const d of drag) q.stroke(new Path2D(d));
  return tex(c);
}
// en grästuva i krita (kopia av 076)
function grasTuva(fro) {
  const c = duk(260, 150), q = c.getContext('2d'); let f = fro * 97 + 13; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  const n = 7 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { const x0 = 40 + 180 * i / (n - 1) + (r() - 0.5) * 14, h = 70 + r() * 70, lut = (x0 - 130) * 0.45 + (r() - 0.5) * 30, w = 9 + r() * 5;
    q.fillStyle = ['#4FA236', '#5DB040', '#68BC48'][i % 3]; q.beginPath(); q.moveTo(x0 - w, 150); q.quadraticCurveTo(x0 + lut * 0.3, 150 - h * 0.6, x0 + lut, 150 - h);
    q.quadraticCurveTo(x0 + lut * 0.3 + w * 0.6, 150 - h * 0.55, x0 + w, 150); q.closePath(); q.fill(); }
  return tex(c);
}
const GRAS = [1, 2, 3].map(grasTuva);
// kattens lilla skål (076:s skalBild, röd med vit kant): tom (rosa botten) eller med mjölk
function skalBild(mjolk) {
  const c = duk(400, 172), q = c.getContext('2d');
  q.fillStyle = '#FFFFFF'; q.beginPath(); q.ellipse(200, 52, 188, 42, 0, 0, 7); q.fill();
  q.beginPath(); q.moveTo(12, 52); q.lineTo(50, 160); q.quadraticCurveTo(200, 178, 350, 160); q.lineTo(388, 52); q.fill();
  q.fillStyle = '#D9534A'; q.beginPath(); q.moveTo(24, 58); q.lineTo(58, 150); q.quadraticCurveTo(200, 166, 342, 150); q.lineTo(376, 58); q.quadraticCurveTo(200, 92, 24, 58); q.fill();
  q.fillStyle = '#E87A6E'; q.beginPath(); q.ellipse(200, 54, 176, 32, 0, 0, 7); q.fill();
  q.fillStyle = mjolk ? '#FFFDF6' : '#B8453C'; q.beginPath(); q.ellipse(200, 56, 150, 22, 0, 0, 7); q.fill();
  if (mjolk) { q.fillStyle = '#FFFFFF'; q.beginPath(); q.ellipse(168, 51, 60, 7, 0, 0, 7); q.fill(); }
  return tex(c);
}
// mjölken i en bild: en vit oval i öppningen (andel av bildens bredd och höjd), som rörelseprovets hinkMjolk
function medMjolk(i, [cx, cy, rx, ry]) {
  const c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  q.fillStyle = '#FFFDF6'; q.strokeStyle = '#E6E0D2'; q.lineWidth = i.height * 0.006;
  q.beginPath(); q.ellipse(cx * i.width, cy * i.height, rx * i.width, ry * i.height, 0, 0, 7); q.fill(); q.stroke();
  return tex(c);
}
// mjölkstrålen i kod: rak (ner i hinken) eller i en båge (in i kattens mun), vit med ljus kant
function strale(bage) {
  const c = duk(300, 600), q = c.getContext('2d'); q.lineCap = 'round';
  const d = bage ? 'M260 20 Q140 60 40 580' : 'M150 20 L150 580';
  q.strokeStyle = '#E6E0D2'; q.lineWidth = 30; q.stroke(new Path2D(d)); q.strokeStyle = '#FFFDF6'; q.lineWidth = 22; q.stroke(new Path2D(d));
  return tex(c);
}

export async function byggUppslaget(scen) {
  const [HIMMEL, KBAK, KFRAM, MOLN1, MOLN2, MOLN3, TV1, TV2, TV3, STAKET, HOSTACK] =
    await Promise.all(['himmel', 'kulle-bak-075', 'kulle-fram-075', 'moln-stor', 'moln-mellan', 'moln-liten', 'trad-var-1', 'trad-var-2', 'trad-var-3',
      'staket', 'hostack'].map(n => lad(P + n + '.png')));
  const [HALMBAL, GRIND, SOLROSOR, LADL_B, LUCKA_B, RAM_B, LOCK_B, PALL_B, HOTUSS_B] = await Promise.all([P + 'halmbal.png', P + 'grind.png', P + 'solrosor.png',
    RQ + 'ladugard-lucka/cut/ladugard-lucka.png', RQ + 'kattlucka/cut/kattlucka.png', RQ + 'kattlucka/cut/kattlucka-ram.png', RQ + 'kattlucka/cut/kattlucka-lock.png',
    RQ + 'mjolkpall/cut/mjolkpall.png', RQ + 'hotuss/cut/hotuss.png'].map(lad));
  // hinken och den stora skålen beskärs inte (konturen ligger i bildens egna mått)
  const [HINK_I, SKAL_I] = await Promise.all([bild(RQ + 'mjolkhink/cut/mjolkhink.png'), bild(RQ + 'skal-stor/cut/skal-stor.png')]);
  const LEO_B = await leoBild(), SOL_I = await bild(P + 'sol-bok.png'), KO_B = await koBild();
  const DB = Object.fromEntries(await Promise.all(Object.entries(DJURBILD).map(async ([n, f]) => [n, await lad(KORT + f + '.png')])));
  DB.ko = KO_B;
  skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
  // röd pärm med mjölkhinken i siluett (manus.md, Kort)
  const { insida, satt } = await skapaBok(scen, { farg: '#D9604F', figur: HINK_I, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });
  const BAK = [kort(bredare(KBAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KFRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of BAK) k.m.receiveShadow = false;
  pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  const SOLMOLN = [[MOLN1, 0.22, -0.7, 1.0], [MOLN2, 0.16, -0.3, 1.22], [MOLN3, 0.13, 0.15, 1.12]].map(([m, h, x, y], i) => pa(m, h, x, y, 0.024 + 0.001 * i));
  SOLMOLN.push(pa(tex(trim(solAnsikte(SOL_I, 512, 512, 1.37, { glad: 1 }))), 0.5, 0.62, 1.05));
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), MW, 0, 0, MD, SIDA + 0.0004);

  const K = (m, h, x, z, o = {}) => kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o });
  const fram = n => [[-0.86, 0.42, 0.045, 1], [+n === 3 ? -0.34 : 0.64, +n === 3 ? 0.44 : 0.4, 0.04, 2], [0.95, 0.6, 0.05, 3]].map(([x, z, h, f]) => K(GRAS[f - 1], h, x, z, { flik: false, sank: 0 }));
  const BILD = { staket: STAKET, grind: GRIND, hostack: HOSTACK, halmbal: HALMBAL, solrosor: SOLROSOR, trad1: TV1, trad2: TV2, trad3: TV3 };
  const UPP = Object.fromEntries(Object.entries(LAYOUT.uppslag).map(([n, lista]) =>
    [n, [...lista.map(it => K(BILD[it.b], it.h, it.x, it.z, { ...(it.sank != null && { sank: it.sank }) })), ...fram(n)]]));
  // ladan med kattluckan och kattens lilla skål på uppslag 1 och 3 (samma plats)
  const LADOR = {}; for (const n of [1, 3]) UPP[n].push(LADOR[n] = K(LADL_B, LAD[2], LAD[0], LAD[1]));
  const LH = LAD[2] * (LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0]) / LUCKA.H, LY = UPP[1].at(-1).m.position.y + (LUCKA.H - LUCKA.y - LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0]) / LUCKA.H * LAD[2];
  const LUCKOR = { stangd: K(LUCKA_B, LH, LUCKAX, LAD[1] + 0.006, { y: LY, flik: false }), ram: K(RAM_B, LH, LUCKAX, LAD[1] + 0.006, { y: LY, flik: false }),
    lock: K(LOCK_B, LH * (LUCKA.lock[3] - LUCKA.lock[1]) / LUCKA.bild[1], LUCKAX, LAD[1] + 0.02, { y: LY + LH * (1 - LUCKA.gang / LUCKA.bild[1]), flik: false }) };
  LUCKOR.lock.m.scale.y = 0.32;   // uppsvängt utåt: syns förkortat ovanför gångjärnet
  const SKALAR_L = { tom: K(skalBild(false), SKAL_LH, ...SKAL_L, { flik: false }), mjolk: K(skalBild(true), SKAL_LH, ...SKAL_L, { flik: false }) };
  // hinken: fyra nivåer (0–3), men ingen mjölk syns i någon: hinken är ritad rakt från sidan, man ser aldrig ner i den
  // (Sanna 2026-12-27: "milk looks misplaced in bucket. we cant see inside the bucket"). Kritans kontur och detaljer
  const HINKAR = [0, 1, 2, 3].map(() => K(tex(HINK_I), HINKH, ...HINK1, { flik: false }));
  const HINKKONT = { kontur: K(await teckning(RQ + 'mjolkhink/cut/mjolkhink', { n: 1 }), HINKH, ...HINK1, { flik: false, sank: fotSank(HINK_I) }),
    detalj: K(await teckning(RQ + 'mjolkhink/cut/mjolkhink'), HINKH, ...HINK1, { flik: false, sank: fotSank(HINK_I) }) };
  // den stora skålen: tom och med mjölk, kritans kontur och detaljer
  const SKALAR_S = { tom: K(tex(SKAL_I), SKALH, ...SKAL_S, { flik: false }), mjolk: K(medMjolk(SKAL_I, [0.5, 0.2, 0.4, 0.09]), SKALH, ...SKAL_S, { flik: false }) };
  const SKALKONT = { kontur: K(await teckning(RQ + 'skal-stor/cut/skal-stor', { n: 1 }), SKALH, ...SKAL_S, { flik: false, sank: fotSank(SKAL_I) }),
    detalj: K(await teckning(RQ + 'skal-stor/cut/skal-stor'), SKALH, ...SKAL_S, { flik: false, sank: fotSank(SKAL_I) }) };
  const PALL = K(PALL_B, PALLH, 0, 0, { flik: false }), HOTUSS = K(HOTUSS_B, 0.06, 0, 0, { flik: false, sank: 0 });
  const STRALE = K(strale(false), 0.11, 0, 0, { flik: false, sank: 0 }), BAGE = K(strale(true), 0.11, 0, 0, { flik: false, sank: 0 });
  // figurerna: ett kort var, flyttas mellan uppslagen
  const FIG = Object.fromEntries(Object.entries(DJUR).map(([n, h]) => [n, K(DB[n], h, 0, 0)]));
  FIG.leo = K(LEO_B, LEOH, 0, 0);

  // ---- vyerna: [kamerans plats, målet, fov] ----
  const LX = LUCKAX, ko = KO => [v3(KO, 0.36, 1.2), v3(KO, 0.24, -0.02), 30];
  const VY = {
    in: () => [v3(0, 0.66, 1.85), v3(0, 0.3, -0.2), 32],
    uppslag: () => [v3(0.05, 0.62, 2.45), v3(0.05, 0.35, -0.3), 30],
    vand: () => [v3(0, 0.8, 2.1), v3(0, 0.4, -0.35), 32],
    lada: () => [v3(0.15, 0.46, 1.6), v3(0.15, 0.27, -0.12), 32],                 // ladan och gården (som 076:s gard2)
    lucka: () => [v3(LX - 0.1, 0.3, 0.75), v3(LX - 0.1, 0.2, -0.3), 30],          // kattluckan, halvbild
    katt: () => [v3(LX - 0.2, 0.3, 0.95), v3(LX - 0.2, 0.18, -0.05), 30],         // katten vid luckan
    skal1: () => [v3(0.5, 0.27, 0.85), v3(0.5, 0.14, -0.05), 30],                 // katten vid sin lilla skål
    halv1: () => [v3(0.12, 0.32, 1.15), v3(0.12, 0.19, 0.05), 30],                // leoparden och katten
    utsikt: () => [v3(-0.05, 0.36, 1.15), v3(-0.35, 0.26, 0.0), 30],             // leoparden tittar ut över gården mot hagen
    hink: () => [v3(HINK1[0], 0.27, HINK1[1] + 0.62), v3(HINK1[0], 0.15, HINK1[1]), 30],   // kritan ritar hinken
    nara1: () => [v3(-0.08, 0.27, 0.95), v3(-0.08, 0.21, 0.24), 26],              // leoparden med hinken, närbild
    hage: () => [v3(0.0, 0.55, 2.0), v3(0.0, 0.27, -0.1), 30],
    ko1: () => ko(0.1), ko2: () => ko(-0.05), ko3: () => ko(-0.3),
    koHalv: () => [v3(0.05, 0.4, 1.0), v3(0.05, 0.29, 0.06), 30],                 // fix 1: höjd (1:14)
    hoet: () => [v3(-0.48, 0.32, 1.0), v3(-0.48, 0.2, 0.0), 30],
    koNara: () => [v3(-0.42, 0.28, 0.75), v3(-0.42, 0.25, 0.05), 28],
    mjolka: () => [v3(-0.1, 0.3, 0.95), v3(-0.1, 0.17, 0.06), 30],
    hinkNara: () => [v3(-0.18, 0.24, 0.42), v3(-0.18, 0.07, 0.05), 30],
    lucka3: () => [v3(0.45, 0.3, 0.8), v3(0.45, 0.18, -0.2), 30],                 // fix 1: leoparden, katten och luckan (2:30)
    katter: () => [v3(0.45, 0.32, 1.05), v3(0.45, 0.16, 0.0), 30],
    ungar3: () => [v3(0.63, 0.28, 1.06), v3(0.63, 0.16, 0.0), 30], skal1b: () => [v3(0.56, 0.26, 0.84), v3(0.56, 0.11, -0.03), 30],   // 077 fix 4
    lada3: () => [v3(0.08, 0.5, 1.95), v3(0.08, 0.27, -0.12), 32],
    skal3: () => [v3(SKAL_S[0] - 0.05, 0.29, SKAL_S[1] + 0.72), v3(SKAL_S[0] - 0.05, 0.13, SKAL_S[1] - 0.05), 30],
    nara3: () => [v3(0.05, 0.27, 0.9), v3(0.05, 0.21, 0.2), 26],
    dricka: () => [v3(0.52, 0.28, 0.95), v3(0.52, 0.12, 0.05), 30],
    dricka2: () => [v3(0.55, 0.24, 0.72), v3(0.55, 0.1, 0.1), 30],
    nos: () => [v3(0.49, 0.16, 0.7), v3(0.49, 0.08, 0.27), 28],
    kon3: () => [v3(-0.3, 0.42, 1.4), v3(-0.3, 0.22, -0.2), 30],
    'hej-hink': () => [v3(0.32, 0.22, 0.85), v3(0.32, 0.09, 0.37), 30],
    'hej-kon': () => [v3(-0.78, 0.38, 1.05), v3(-0.78, 0.26, -0.4), 30],
    'hej-katter': () => [v3(0.52, 0.28, 0.95), v3(0.52, 0.13, 0.05), 30],
    'hej-leo': () => [v3(0.12, 0.3, 1.05), v3(0.12, 0.22, 0.3), 30],
  };
  return { HIMMELTEX: bredare(HIMMEL, 1.5), LADOR, SOLMOLN, insida, satt, kort, platt, pa, BAK, UPP, LUCKOR, SKALAR_L, HINKAR, HINKKONT, SKALAR_S, SKALKONT, PALL, HOTUSS, STRALE, BAGE, FIG, VY };
}
