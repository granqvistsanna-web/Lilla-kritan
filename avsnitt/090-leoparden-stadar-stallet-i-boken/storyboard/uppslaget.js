// 090 Leoparden städar stallet i boken: kopia av 076:s uppslaget.js (scen.js använder uppslag 4, hagen med stallet), med röd pärm och höbalen i siluett. 076: (manus.md, Uppslagen och korten). Kopia av 075:s uppslaget.js
// (gården, kullarna, himlen, solen, molnen, leoparden), med stallet, ladugården med kattluckan och hundkojan. Storyboarden (scen.js)
// och senare scenen läser samma kort, koordinater och vyer här. Motorn ligger i produktion/three-rum/popupbok/uppslag.js.
// Djuren är platta kort i animatiken (storyboard/kort/, skärmbilder av de godkända djuren i grind2/djur-kod, kort.mjs); riggen kommer i grind 6.
// Ingen line boil och inget rörligt brus i 076 (Sanna 2026-12-08).
import * as THREE from 'three';
import { duk, tex, trim, skrivbord, skapaBok, SIDA, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, bredare, mark, kortmotor, kontur, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

export const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/', KORT = new URL('./kort/', import.meta.url).pathname;
export const BOK = 1.3, MW = 2.26 * BOK, MD = 1.5 * BOK;
// husen [x, z, höjd]: stallet ritas mitt bak på gården (1) och står större till vänster i hagen (4); ladugården med kattluckan liten
// till höger på gården (1) och stor till höger vid knuten (2); hundkojan till höger på gräsplanen (3)
export const STALL1 = [-0.25, -0.42, 0.75], LAD1 = [0.66, -0.42, 0.55], LAD2 = [0.66, -0.3, 1.0], KOJA3 = [0.78, -0.2, 0.42], STALL4 = [-0.62, -0.32, 0.75];   // 0,75 (förut 0,6): hästen (0,38) ska rymmas i dörren (grind 6a)
// djurens höjd i världen (Sanna 2026-12-08: "dog should be much smaller and horse bigger"), riggarna har ingen egen höjd
export const DJUR = { katt: 0.19, ku1: 0.11, ku2: 0.11, ku3: 0.11, hund: 0.145, asna: 0.3, hast: 0.42 };   // fix 7 (Sanna 9/12 "make dog smaller or donkey + horse larger"): hunden 0,16 → 0,145, åsnan 0,27 → 0,3, hästen 0,38 → 0,42 (dörrhålet 0,43)
const DJURBILD = { katt: 'katt', ku1: 'kattunge-orange', ku2: 'kattunge-gra', ku3: 'kattunge-svartvit', hund: 'hund', asna: 'asna', hast: 'hast' };
export const LEOH = 0.34, LEO1 = [0.1, 0.2];   // fix 11: 0,12 åt höger (förut −0,02), så att hästen kan gå ut ur stallet och fram till korgen utan att backa
export const LAYOUT = await fetch(new URL('./uppslag-layout.json', import.meta.url)).then(r => r.json());
export const VAND_Z = -MD / 2;
// kattluckan på ladugårdens dörr (kattlucka.json: vänstra övre hörnet 597, 637 och bredden 230 px i ladugard-lucka.png 1124 × 901)
const LUCKA = { x: 597, y: 637, b: 230, W: 1124, H: 901, bild: [524, 528], lock: [79, 80, 444, 440], gang: 90 };
// stallets dörrar (stall-dorrar.json, px i stall.png 1123 × 765)
const DORRAR = { vo: [201, 313, 450, 520, -1], vn: [201, 520, 450, 751, -1], ho: [676, 313, 925, 520, 1], hn: [676, 520, 925, 751, 1] }, SW = 1123, SH = 765;
export const dorrX = (S, px) => S[0] - S[2] * SW / SH / 2 + px / SW * S[2] * SW / SH;   // stallets px → världens x
export const dorrY = (S, py) => (SH - py) / SH * S[2];                                    // stallets px → höjd över foten
export const LUCKAX = LAD2[0] - LAD2[2] * LUCKA.W / LUCKA.H / 2 + (LUCKA.x + LUCKA.b / 2) / LUCKA.W * LAD2[2] * LUCKA.W / LUCKA.H;
// hålen djuren kommer ut genom, [x0, x1, y0, y1] i världen (y över kortets fot): kattluckans hål (kattlucka-ram.png 79–443 × 80–439 av 524 × 528),
// hundkojans öppning (hundkoja.png 280–612 × 354–757 av 891 × 771) och stallets dörröppningar (stall-dorrar.json)
const LB = LAD2[2] * LUCKA.W / LUCKA.H, LX0 = LAD2[0] - LB / 2 + LUCKA.x / LUCKA.W * LB, LRH = LAD2[2] * LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0] / LUCKA.H;
const LY0 = (LUCKA.H - LUCKA.y - LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0]) / LUCKA.H * LAD2[2];
export const LUCKHAL = [LX0 + 79 / 524 * LUCKA.b / LUCKA.W * LB, LX0 + 443 / 524 * LUCKA.b / LUCKA.W * LB, LY0 + (528 - 439) / 528 * LRH, LY0 + (528 - 80) / 528 * LRH];
export const LUCKGANG = LY0 + (528 - 80) / 528 * LRH, LOCKH = 360 / 528 * LRH;   // lockets överkant (gångjärnet) och höjd
const KB = KOJA3[2] * 891 / 771;
export const KOJHAL = [KOJA3[0] - KB / 2 + 280 / 891 * KB, KOJA3[0] - KB / 2 + 612 / 891 * KB, (771 - 757) / 771 * KOJA3[2], (771 - 354) / 771 * KOJA3[2]];
export const DORRHAL = Object.fromEntries(['v', 'h'].map(d => [d, [dorrX(STALL4, DORRAR[d + 'o'][0]), dorrX(STALL4, DORRAR[d + 'o'][2]), dorrY(STALL4, DORRAR[d + 'n'][3]), dorrY(STALL4, DORRAR[d + 'o'][1])]]));
export const DORRMITT = dorrY(STALL4, DORRAR.vo[3]);
// fix 9 (Sanna 9/12 0:31 "draw stable and then meet horse"): stallet på uppslag 1 är lika stort som i hagen, med samma dörrar
export const DORRHAL1 = Object.fromEntries(['v', 'h'].map(d => [d, [dorrX(STALL1, DORRAR[d + 'o'][0]), dorrX(STALL1, DORRAR[d + 'o'][2]), dorrY(STALL1, DORRAR[d + 'n'][3]), dorrY(STALL1, DORRAR[d + 'o'][1])]]));   // övre och nedre halvdörrens skarv
// pinnen (kvist.png, 1168 × 295): kritans kontur och detaljstreck för hand (ingen kontur.json): stammen och de tre kvistarna
export const PINNDRAG = ['M40 128 C260 120 520 124 930 150 C1000 110 1050 70 1135 42 M930 150 C1000 190 1060 215 1122 232 M40 128 C22 150 22 188 40 205 C320 200 640 182 945 175',
  'M520 124 L585 88', 'M1000 108 L1045 30', 'M1010 200 L1030 262'];

// foten (kopia av 075): hur stor del av bildens höjd som ligger under den lägsta målade raden; kortet sänks så mycket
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
// leoparden v2 i kläderna med ansiktet (kopia av 075)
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
// solens glada ansikte (kopia av 075)
function solAnsikte(i, cx, cy, k, { glad = 0 } = {}) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434; x.lineCap = x.lineJoin = 'round';
  x.fillStyle = `rgba(236,92,96,${0.5 + 0.2 * glad})`; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50 - 8 * glad, 42 + 6 * glad, 28 + 4 * glad, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { const ex = cx + s * 78, ey = cy - 30; x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey, 24 + 3 * glad, 32 + 3 * glad, 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; x.beginPath(); x.arc(ex + 8, ey - 12, 9 + 2 * glad, 0, 7); x.fill(); }
  const mr = 62 + 16 * glad, v0 = 0.22 - 0.07 * glad; x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, mr, v0 * Math.PI, (1 - v0) * Math.PI); x.stroke();
  return c;
}
// kritans teckning: konturen och detaljstrecken (n = hur många drag, 1 = bara konturen), i bildens egna mått
export async function teckning(fil, { farg = '#3a2a20', n = Infinity, drag } = {}) {
  drag = (drag || await kontur(fil + '-kontur.json')).slice(0, n); const i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
  q.strokeStyle = farg; q.lineWidth = Math.max(i.height / 70, 9); q.lineCap = q.lineJoin = 'round';
  for (const d of drag) q.stroke(new Path2D(d));
  return tex(c);
}
// en grästuva i krita (kopia av 075)
function grasTuva(fro) {
  const c = duk(260, 150), q = c.getContext('2d'); let f = fro * 97 + 13; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  const n = 7 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { const x0 = 40 + 180 * i / (n - 1) + (r() - 0.5) * 14, h = 70 + r() * 70, lut = (x0 - 130) * 0.45 + (r() - 0.5) * 30, w = 9 + r() * 5;
    q.fillStyle = ['#4FA236', '#5DB040', '#68BC48'][i % 3]; q.beginPath(); q.moveTo(x0 - w, 150); q.quadraticCurveTo(x0 + lut * 0.3, 150 - h * 0.6, x0 + lut, 150 - h);
    q.quadraticCurveTo(x0 + lut * 0.3 + w * 0.6, 150 - h * 0.55, x0 + w, 150); q.closePath(); q.fill(); }
  return tex(c);
}
const GRAS = [1, 2, 3].map(grasTuva);
// åsnans huvud (öronen och ansiktet) ur kortet: syns i stallets dörrhål bakom den nedre halvdörren
function asnaHuvud(map) { const i = map.image, c = duk(Math.round(i.width * 0.52), Math.round(i.height * 0.58)); c.getContext('2d').drawImage(i, 0, 0); return tex(c); }
// vattnet i tråget och stänket: blå krita i kod
function vatten() { const c = duk(512, 128), q = c.getContext('2d'); q.fillStyle = '#5DA8E0'; q.beginPath(); q.ellipse(256, 64, 250, 56, 0, 0, 7); q.fill();
  q.fillStyle = '#9FD0F2'; q.beginPath(); q.ellipse(200, 50, 120, 18, 0, 0, 7); q.fill(); return tex(c); }
function stank() { const c = duk(400, 300), q = c.getContext('2d'); let f = 5; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 16; i++) { const a = Math.PI * (0.1 + 0.8 * r()), d = 60 + r() * 120, x = 200 + Math.cos(a) * d * 1.2, y = 280 - Math.sin(a) * d;
    q.fillStyle = '#FFF'; q.beginPath(); q.ellipse(x, y, 17, 21, 0, 0, 7); q.fill(); q.fillStyle = r() < 0.5 ? '#5DA8E0' : '#8CC6EE'; q.beginPath(); q.ellipse(x, y, 12, 16, 0, 0, 7); q.fill(); }
  return tex(c); }

export async function byggUppslaget(scen) {
  const [HIMMEL, KBAK, KFRAM, MOLN1, MOLN2, MOLN3, , TV1, TV2, TV3, STAKET, HOSTACK, TRAG] =
    await Promise.all(['himmel', 'kulle-bak-075', 'kulle-fram-075', 'moln-stor', 'moln-mellan', 'moln-liten', 'sol-bok', 'trad-var-1', 'trad-var-2', 'trad-var-3',
      'staket', 'hostack', 'trag'].map(n => lad(P + n + '.png')));
  const [BUSKE, HINK, STUBBE, HALMBAL, GRIND, SOLROSOR] = await Promise.all([RQ + 'blabarsbuske/cut/blabarsbuske.png', RQ + 'hink-bla/cut/hink-bla.png',
    RQ + 'stubbe/cut/stubbe.png', P + 'halmbal.png', P + 'grind.png', P + 'solrosor.png'].map(lad));
  const [STALL_B, STALLOPPEN_B, LADL_B, KOJA_B, LUCKA_B, RAM_B, LOCK_B, PINNE_B] = await Promise.all(['stall/cut/stall.png', 'stall/cut/stall-oppen.png',
    'ladugard-lucka/cut/ladugard-lucka.png', 'hundkoja/cut/hundkoja.png', 'kattlucka/cut/kattlucka.png', 'kattlucka/cut/kattlucka-ram.png', 'kattlucka/cut/kattlucka-lock.png',
    'kvist/cut/kvist.png'].map(f => lad(RQ + f)));
  const DORR_B = Object.fromEntries(await Promise.all(Object.keys(DORRAR).map(async d => [d, await lad(RQ + `stall/cut/stall-dorr-${d[0]}-${d[1] === 'o' ? 'ovre' : 'nedre'}.png`)])));
  const FALTLANG = bredare(await lad(P + 'faltkullar-lang.png'), 5.2);
  const LEO_B = await leoBild(), SOL_I = await bild(P + 'sol-bok.png');
  const DB = Object.fromEntries(await Promise.all(Object.entries(DJURBILD).map(async ([n, f]) => [n, await lad(KORT + f + '.png')])));
  skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
  const { insida, satt } = await skapaBok(scen, { farg: '#C8553D', figur: HALMBAL.image, doodles: true, oppna: PARM, storlek: BOK });   // 090: röd pärm, höbalen
  const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });
  const BAK = [kort(bredare(KBAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KFRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of BAK) k.m.receiveShadow = false;
  pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  const SOLMOLN = [[MOLN1, 0.22, -0.7, 1.0], [MOLN2, 0.16, -0.3, 1.22], [MOLN3, 0.13, 0.15, 1.12]].map(([m, h, x, y], i) => pa(m, h, x, y, 0.024 + 0.001 * i));
  SOLMOLN.push(pa(tex(trim(solAnsikte(SOL_I, 512, 512, 1.37, { glad: 1 }))), 0.5, 0.62, 1.05));
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040')), MW, 0, 0, MD, SIDA + 0.0004);

  const K = (m, h, x, z, o = {}) => kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o });
  const fram = () => [[-0.86, 0.42, 0.045, 1], [0.64, 0.4, 0.04, 2], [0.95, 0.6, 0.05, 3]].map(([x, z, h, f]) => K(GRAS[f - 1], h, x, z, { flik: false, sank: 0 }));
  const BILD = { staket: STAKET, grind: GRIND, hostack: HOSTACK, trag: TRAG, halmbal: HALMBAL, solrosor: SOLROSOR, trad1: TV1, trad2: TV2, trad3: TV3,
    buske: BUSKE, hink: HINK, stubbe: STUBBE, faltlang: FALTLANG };
  const UPP = Object.fromEntries(Object.entries(LAYOUT.uppslag).map(([n, lista]) =>
    [n, [...lista.map(it => K(BILD[it.b], it.h, it.x, it.z, { ...(it.sank != null && { sank: it.sank }), ...(/^falt/.test(it.b) && { flik: false }) })), ...fram()]]));
  for (const k of UPP[1].filter(k => k.h > 0.4 && k.w > 2)) k.m.receiveShadow = false;
  // husen
  const STALL_1 = K(STALL_B, STALL1[2], STALL1[0], STALL1[1]);
  const tk = async (n) => { const t = await teckning(RQ + 'stall/cut/stall', { n }); return K(t, STALL1[2], STALL1[0], STALL1[1] + 0.002, { flik: false, sank: fotSank(STALL_B.image) }); };
  const STALLKONT = { kontur: await tk(1), detalj: await tk(Infinity) };
  const LAD_1 = K(LADL_B, LAD1[2], LAD1[0], LAD1[1]); UPP[1].push(LAD_1);
  const LAD_2 = K(LADL_B, LAD2[2], LAD2[0], LAD2[1]); UPP[2].push(LAD_2);
  const KOJA = K(KOJA_B, KOJA3[2], KOJA3[0], KOJA3[1]); UPP[3].push(KOJA);
  // kattluckan: stängd (kattlucka.png) eller öppen (ramen med det mörka hålet, locket uppsvängt utåt på gångjärnet)
  const LH = LAD2[2] * (LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0]) / LUCKA.H, LY = LAD_2.m.position.y + (LUCKA.H - LUCKA.y - LUCKA.b * LUCKA.bild[1] / LUCKA.bild[0]) / LUCKA.H * LAD2[2];
  const LUCKOR = { stangd: K(LUCKA_B, LH, LUCKAX, LAD2[1] + 0.006, { y: LY, flik: false }), ram: K(RAM_B, LH, LUCKAX, LAD2[1] + 0.006, { y: LY, flik: false }),
    lock: K(LOCK_B, LH * (LUCKA.lock[3] - LUCKA.lock[1]) / LUCKA.bild[1], LUCKAX, LAD2[1] + 0.02, { y: LY + LH * (1 - LUCKA.gang / LUCKA.bild[1]), flik: false }) };
  LUCKOR.lock.m.scale.y = 0.32;   // uppsvängt utåt: syns förkortat ovanför gångjärnet
  // stallet i hagen: stängt (stall.png) eller med öppna hål (stall-oppen.png) och de fyra dörrbladen ovanpå
  const STALL_4 = K(STALL_B, STALL4[2], STALL4[0], STALL4[1]);
  const stallDorr = S => { const OPP = K(STALLOPPEN_B, S[2], S[0], S[1], { flik: false });
    return [OPP, Object.fromEntries(Object.entries(DORRAR).map(([d, [x0, y0, x1, y1, sida]]) => {
      const k = K(DORR_B[d], dorrY(S, y0) - dorrY(S, y1), dorrX(S, (x0 + x1) / 2), S[1] + 0.006, { y: OPP.m.position.y + dorrY(S, y1), flik: false });
      k.gang = dorrX(S, sida < 0 ? x0 : x1); return [d, k]; }))]; };
  const [STALLOPPEN, DORR] = stallDorr(STALL4), [STALLOPPEN1, DORR1] = stallDorr(STALL1);
  const ASNAHUVUD = K(asnaHuvud(DB.asna), DJUR.asna * 0.58, dorrX(STALL4, 800), STALL4[1] + 0.003, { flik: false });
  // figurerna: ett kort var, flyttas mellan uppslagen
  const FIG = Object.fromEntries(Object.entries(DJUR).map(([n, h]) => [n, K(DB[n], h, 0, 0)]));
  FIG.leo = K(LEO_B, LEOH, ...LEO1);
  // pinnen: kritans teckning, pinnen i tassen/luften/tråget; vattnet och stänket
  const PINNKONTUR = K(await teckning(RQ + 'kvist/cut/kvist', { drag: PINNDRAG }), 0.05, 0, 0, { flik: false, sank: 0 });
  const PINNE = K(PINNE_B, 0.05, 0, 0, { flik: false, sank: 0 });
  const trag = UPP[3].find(k => k.h === 0.12 && k.x < 0);
  const VATTEN = platt(vatten(), trag.w * 0.86, trag.x, trag.z - 0.03, undefined, SIDA + trag.h * 0.8); VATTEN.material.transparent = true;
  UPP[3].plattor = [VATTEN];
  const STANK = K(stank(), 0.16, trag.x, trag.z + 0.03, { flik: false, sank: 0 });

  // ---- vyerna: [kamerans plats, målet, fov] ----
  const [sx, sz, sh] = STALL4, LX = LUCKAX;
  const VY = {
    in: () => [v3(0, 0.66, 1.85), v3(0, 0.3, -0.2), 32],
    uppslag: () => [v3(0.05, 0.62, 2.45), v3(0.05, 0.35, -0.3), 30],
    alla: () => [v3(0.0, 0.5, 2.3), v3(0.0, 0.3, -0.05), 28.5],
    vand: () => [v3(0, 0.8, 2.1), v3(0, 0.4, -0.35), 32],
    tom: () => [v3(STALL1[0], 0.55, 1.6), v3(STALL1[0], 0.34, STALL1[1]), 32],
    stall1: () => [v3(STALL1[0], 0.5, 1.3), v3(STALL1[0], 0.3, STALL1[1]), 32],
    gard: () => [v3(0.15, 0.46, 1.6), v3(0.15, 0.27, -0.12), 32],
    halv1: () => [v3(LEO1[0], 0.3, LEO1[1] + 0.85), v3(LEO1[0], 0.22, LEO1[1]), 30],
    lucka: () => [v3(LX - 0.1, 0.3, 0.75), v3(LX - 0.1, 0.2, -0.3), 30],
    katt: () => [v3(LX - 0.2, 0.3, 0.95), v3(LX - 0.2, 0.18, -0.05), 30],
    kattungar: () => [v3(LX - 0.12, 0.32, 1.05), v3(LX - 0.12, 0.17, 0.0), 30],
    lek: () => [v3(0.05, 0.32, 1.05), v3(0.05, 0.19, 0.08), 30],
    gard2: () => [v3(0.1, 0.48, 1.65), v3(0.1, 0.3, -0.12), 32],
    koja: () => [v3(0.52, 0.33, 1.15), v3(0.52, 0.2, -0.05), 30],   // fix 11: inte leopardens svans i kanten
    hund: () => [v3(0.12, 0.3, 1.0), v3(0.12, 0.19, 0.1), 30],
    pinne: () => [v3(-0.06, 0.3, 0.95), v3(-0.06, 0.19, 0.15), 30],
    nara3: () => [v3(-0.1, 0.33, 0.75), v3(-0.1, 0.27, 0.2), 28],
    kast: () => [v3(0.1, 0.4, 1.4), v3(0.1, 0.24, -0.02), 30],
    trag: () => [v3(-0.33, 0.34, 1.05), v3(-0.33, 0.18, 0.0), 32],   // fix 11: leoparden och kastet i bild   // fix 8: dammen 0,1 åt vänster
    stall4: () => [v3(sx, 0.42, 1.0), v3(sx, 0.28, sz), 30],
    hast: () => [v3(-0.2, 0.36, 1.25), v3(-0.2, 0.22, -0.05), 30],
    asna: () => [v3(dorrX(STALL4, 800) + 0.05, 0.3, 0.7), v3(dorrX(STALL4, 800) + 0.05, 0.2, -0.2), 30],
    hage: () => [v3(0.0, 0.55, 2.0), v3(0.0, 0.27, -0.1), 30],
    leo4: () => [v3(0.6, 0.32, 1.0), v3(0.6, 0.2, 0.1), 30],
    ho: () => [v3(0.72, 0.36, 1.05), v3(0.72, 0.18, -0.05), 30],
    'hej-stall': () => [v3(sx, 0.48, 1.3), v3(sx, 0.3, sz), 30],
    'hej-hast-asna': () => [v3(0.6, 0.36, 1.35), v3(0.6, 0.21, 0.0), 30],   // fix 8: åsnan vid korgen, hästen vid höet
    'hej-hund': () => [v3(-0.2, 0.29, 0.85), v3(-0.2, 0.19, 0.15), 30],
    // fix 8: hästen och åsnan (rader.mjs P4)
    mata: () => [v3(0.3, 0.34, 1.2), v3(0.3, 0.21, 0.1), 30],
    asnaUt: () => [v3(-0.5, 0.34, 1.15), v3(-0.5, 0.2, -0.05), 30],
    hastHo: () => [v3(0.85, 0.36, 1.25), v3(0.85, 0.22, -0.03), 30],
    hastSpring: () => [v3(0.85, 0.42, 1.55), v3(0.85, 0.23, -0.05), 30],
    'hej-katter': () => [v3(-0.75, 0.3, 1.0), v3(-0.75, 0.15, 0.25), 30],
  };
  return { HIMMELTEX: bredare(HIMMEL, 1.5), SOLMOLN, insida, satt, kort, platt, pa, BAK, UPP, STALL_1, STALLKONT, LAD_1, LAD_2, KOJA, LUCKOR, STALL_4, STALLOPPEN, DORR, STALLOPPEN1, DORR1, ASNAHUVUD, FIG, PINNKONTUR, PINNE, STANK, VY };
}
