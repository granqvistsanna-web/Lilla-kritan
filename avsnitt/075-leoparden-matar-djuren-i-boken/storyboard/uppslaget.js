// 075 Leoparden matar djuren i boken: boken och de sex uppslagen (omtag-uppslag.md, ett uppslag per djur). Storyboarden (scen.js)
// och senare scenen läser samma kort, koordinater och vyer här. Motorn ligger i produktion/three-rum/popupbok/uppslag.js.
// Sommarboken från 062/065: himlen, solen, molnen och kullarna på pärmen är gemensamma för alla uppslag; korten på sidan byts när
// sidan vänds (UPP[n] = korten på uppslag n). Djuren är de godkända trekvartsriggarna (<djur>-fyra/<djur>-rigg.json) i vila, lagda
// lager för lager, med ögonen och munnen ur riggen. Leoparden är v2 i bondgårdskläderna (klader/lova-klader.png) med ansiktet i kod.
// Korten fälls upp bara när boken öppnas (Sanna 2026-12-06 "only first time when bok open"): djuren och leoparden kliver in, och
// när sidan vänds står det nya uppslaget redan.
import * as THREE from 'three';
import { duk, tex, trim, skrivbord, skapaBok, SIDA, kritYta } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, bredare, mark, kortmotor, kontur, PARM } from '/produktion/three-rum/popupbok/uppslag.js';

export const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/';
export const BOK = 1.3, MW = 2.26 * BOK, MD = 1.5 * BOK;
// djuren: höjd i världen (kon störst, hönan minst) och platsen på sitt uppslag. Huvudet sitter till vänster (trekvart), så leoparden
// står till vänster om djuret och kärran till vänster om henne med handtagen mot henne. GOMD: där djuret är gömt under gissningen,
// bakom en sak till höger (höstacken, äppelträdet, blommorna, i hönshuset); det kliver fram åt vänster på svaret
export const DJUR = { ko: { h: 0.3, upp: 2 }, gris: { h: 0.21, upp: 3 }, lamm: { h: 0.25, upp: 4 }, hona: { h: 0.2, upp: 5 } };
// fix 7: leoparden skjuter kärran framför sig (speglad: hjulet åt höger, handtagen åt vänster); kärran parkeras på KARRPOS och hon går runt den till LEOPOS
export const DJURPOS = [0.24, 0.06], LEOPOS = [-0.2, 0.14], KARRPOS = [-0.5, 0.2], GOMD = [0.74, -0.16], LEOH = 0.34, KARRH = 0.17;
export const LEO1 = [0.08, 0.2], KARR1 = [-0.456, 0.184];   // kärran: Sannas läge i granska/ (7/12)                     // uppslag 1: leoparden framför ladugården, kärran ritas bredvid
export const LAD = [0.1, -0.42, 1.0];                                     // ladugården [x, z, höjd]: mycket större (Sanna 7/12 "lada can be much bigger")                                      // ladugården [x, z, höjd]
// fix 16 ("kon skärs av vänsterkanten och leoparden av högerkanten", "kon och grisen överlappar"): tätare och med jämna mellanrum
export const ALLA = { ko: [-0.72, 0.04], gris: [-0.36, 0.16], lamm: [0.18, 0.14], hona: [0.47, 0.04] }, LEO6 = [0.86, 0.27], KARR6 = [1.1, 0.0];   // fix 16: kärran bakom leoparden till höger   // fix 7: kärran skjuts in, leoparden ställer sig framför handtagen   // uppslag 6 (scenen speglar kärran: handtagen mot leoparden)   // uppslag 6
export const LERPOL = [0.24, 0.16, 0.9];                                   // [x, z, bredd]
// kycklingarna: tre (fix 5, 7/12 kväll: de kläcks ur hönans tre ägg på uppslag 5), lite mindre så att en kyckling ryms i sitt ägg;
// [dx, dz] från hönan på uppslag 6
export const KYCKH = 0.06, KYCK = [[0.16, 0.1], [0.27, 0.02], [0.33, 0.14]];
// djuren som vänds (Sanna 2026-12-06 "make sure some animals can turn so they dont face same way"): kortet speglas (scale.x −1), ingen
// snurr (figurer-snurrar-inte); i scenen byter djuret håll i toppen av ett litet hopp. VAND6: djuren som tittar åt höger på uppslag 6
export const VAND6 = ['ko', 'gris'];
// uppslagen ur granska/ (Sanna 2026-12-07): korten i uppslag-layout.json; grisen står mitt i lerpölen. BAKUTAN: uppslag utan de gröna
// kullarna (bara det långa fältbandet bakom ladugården, Sanna "maybe just the new piece for 1 but long")
export const LAYOUT = await fetch(new URL('./uppslag-layout.json', import.meta.url)).then(r => r.json());
export const DPOS = n => LAYOUT.figurer[n] ?? DJURPOS, BAKUTAN = [1, 6];
export const VAND_Z = -MD / 2;
// en liten grusväg i marken, där leoparden går med kärran (Sanna 2026-12-06 "add a little road in the ground"): mark(..., vagen)
export function vagen(x, W, D) {
  const px = v => (v / MW + 0.5) * W, pz = v => (v / MD + 0.5) * D, B = 0.16 / MW * W;
  const v = duk(W, D), q = v.getContext('2d'), g = duk(W, D); kritYta(g.getContext('2d'), W, D, '#D8B47C', '#E6C898', '#C49C64', 0.7);
  q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = '#000'; q.lineWidth = B;
  q.beginPath(); q.moveTo(px(-1.6), pz(0.18)); q.bezierCurveTo(px(-0.8), pz(0.04), px(-0.3), pz(0.2), px(0.2), pz(0.12)); q.bezierCurveTo(px(0.7), pz(0.04), px(1.1), pz(0.18), px(1.6), pz(0.1)); q.stroke();
  q.globalCompositeOperation = 'source-in'; q.drawImage(g, 0, 0);
  let f = 11; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;   // några småstenar
  q.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 40; i++) { q.fillStyle = r() < 0.5 ? '#B98F5C' : '#EBD3A6'; q.beginPath(); q.ellipse(r() * W, r() * D, 4 + r() * 4, 3 + r() * 3, r() * 3, 0, 7); q.fill(); }
  x.globalAlpha = 0.9; x.drawImage(v, 0, 0); x.globalAlpha = 1;
}                                             // sidvändningen: bladet vrids kring sidans bakkant

// foten (Sanna 7/12 "make items such as trees stand better on ground and not be clipped or float above"): hur stor del av bildens höjd
// som ligger under den lägsta målade (inte vita) raden, alltså den vita kanten och luften under foten. Kortet sänks precis så mycket
// (+ 0,3 % in i marken), i stället för samma 1,2 % för alla bilder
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

// djurets vila: riggens delar i lagerordning (alla i samma 1024-ruta), ögonen (två) och munnen ur riggen
async function djurBild(n) {
  const rig = await fetch(`${RQ}${n}-fyra/${n}-rigg.json`).then(r => r.json());
  const lager = await Promise.all(rig.lager.map(d => bild(`${RQ}${n}-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`)));
  const c = duk(rig.storlek, rig.storlek), q = c.getContext('2d'), s = 1; for (const i of lager) q.drawImage(i, 0, 0);
  for (const [x, y, r] of rig.oga) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x * s, y * s, r * s, r * 1.15 * s, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc((x - r * 0.35) * s, (y - r * 0.4) * s, r * 0.35 * s, 0, 7); q.fill(); }
  if (rig.mun) { const [x, y, w] = rig.mun; q.strokeStyle = '#4A2A1E'; q.lineWidth = 6 * s; q.lineCap = 'round';
    q.beginPath(); q.moveTo((x - w / 2) * s, y * s); q.quadraticCurveTo(x * s, (y + w * 0.35) * s, (x + w / 2) * s, y * s); q.stroke(); }
  return tex(trim(c));
}
// leoparden v2 i kläderna med ansiktet: ögonen och kinderna ur uttryck.html (OGON, KINDER i faceless-rutan) flyttade till
// klädbilden (−165, −103: nosen ligger på samma ställe), och munnen under nosen (Sanna 2026-12-06 "polish leo mouth placement")
async function leoBild() {
  const i = await bild('/assets/karaktarer/leoparden-lova/klader/lova-klader.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  q.fillStyle = 'rgba(246,128,160,0.62)'; for (const [x, y] of [[218, 349], [472, 349]]) { q.beginPath(); q.ellipse(x, y, 30, 15, 0, 0, 7); q.fill(); }
  for (const [x, y] of [[255, 299], [436, 298]]) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, 17, 21, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 6, y - 10, 5.5, 0, 7); q.fill(); }
  q.strokeStyle = '#4A2A1E'; q.lineWidth = 6; q.lineCap = 'round';
  // munnen under nosen (nosen 310–378 × 335–366 px, mitt x 344): en kort stjälk ner från nosen och två små bågar (ω)
  q.beginPath(); q.moveTo(344, 364); q.lineTo(344, 377); q.stroke();
  for (const x of [332, 356]) { q.beginPath(); q.arc(x, 377, 12, 0.05 * Math.PI, 0.95 * Math.PI); q.stroke(); }
  return tex(trim(c));
}
// solens glada ansikte (kopia av 065 storyboard/uppslaget.js solAnsikte; skivan i sol-bok.png kring (512, 512), k 1,37)
function solAnsikte(i, cx, cy, k, { glad = 0 } = {}) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.translate(cx, cy); x.scale(k, k); x.translate(-433, -434); cx = 433; cy = 434; x.lineCap = x.lineJoin = 'round';
  x.fillStyle = `rgba(236,92,96,${0.5 + 0.2 * glad})`; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 128, cy + 50 - 8 * glad, 42 + 6 * glad, 28 + 4 * glad, 0, 0, 7); x.fill(); }
  for (const s of [-1, 1]) { const ex = cx + s * 78, ey = cy - 30; x.fillStyle = '#3A2414'; x.beginPath(); x.ellipse(ex, ey, 24 + 3 * glad, 32 + 3 * glad, 0, 0, 7); x.fill();
    x.fillStyle = '#FFF'; x.beginPath(); x.arc(ex + 8, ey - 12, 9 + 2 * glad, 0, 7); x.fill(); }
  const mr = 62 + 16 * glad, v0 = 0.22 - 0.07 * glad; x.strokeStyle = '#3A2414'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy + 22, mr, v0 * Math.PI, (1 - v0) * Math.PI); x.stroke();
  return c;
}
// kycklingen: Flow-tagning 3 (Sanna 2026-12-06 "Chick 3", rekvisita/kyckling-tre.md) med ögonen i kod; gulare och med vit kant 17 px
// (Sanna 2026-12-07 "make chicks more yellow and white outline", förra i cut/v1/)
async function kycklingBild(blunda = false) {   // ögonen +24 px: bilden fick marginal för kanten (7/12); blunda: stängda ögon (fix 5, blinkar i ägget)
  const i = await bild(RQ + 'kyckling-tre/cut/kyckling-tre.png'), c = duk(i.width, i.height), q = c.getContext('2d'); q.drawImage(i, 0, 0);
  for (const [x, y] of [[116, 200], [200, 194]]) { q.fillStyle = q.strokeStyle = '#2a1d1a';
    if (blunda) { q.lineWidth = 5; q.lineCap = 'round'; q.beginPath(); q.arc(x, y - 4, 11, 0.15 * Math.PI, 0.85 * Math.PI); q.stroke(); continue; }
    q.beginPath(); q.ellipse(x, y, 12, 14, 0, 0, 7); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 4, y - 6, 4, 0, 7); q.fill(); }
  return tex(trim(c));
}
// kritans teckning: konturen och detaljstrecken ur kontur.json, i bildens egna mått
export async function teckning(fil, farg = '#3a2a20') {
  const drag = await kontur(fil + '-kontur.json'), i = await bild(fil + '.png'), c = duk(i.width, i.height), q = c.getContext('2d');
  q.strokeStyle = farg; q.lineWidth = i.height / 70; q.lineCap = q.lineJoin = 'round';
  for (const d of drag) q.stroke(new Path2D(d));
  return tex(trim(c));
}

// en grästuva i krita: några strån i sidans gröna, ingen vit kant, så att den inte drar blicken
function grasTuva(fro) {
  const c = duk(260, 150), q = c.getContext('2d'); let f = fro * 97 + 13; const r = () => (f = (f * 9301 + 49297) % 233280) / 233280;
  const n = 7 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { const x0 = 40 + 180 * i / (n - 1) + (r() - 0.5) * 14, h = 70 + r() * 70, lut = (x0 - 130) * 0.45 + (r() - 0.5) * 30, w = 9 + r() * 5;
    q.fillStyle = ['#4FA236', '#5DB040', '#68BC48'][i % 3]; q.beginPath(); q.moveTo(x0 - w, 150); q.quadraticCurveTo(x0 + lut * 0.3, 150 - h * 0.6, x0 + lut, 150 - h);
    q.quadraticCurveTo(x0 + lut * 0.3 + w * 0.6, 150 - h * 0.55, x0 + w, 150); q.closePath(); q.fill(); }
  return tex(c);
}
const GRAS = [1, 2, 3].map(grasTuva);

export async function byggUppslaget(scen) {
  const ladN = async f => { const t = await lad(f); t.name = f.split('/').pop().replace(/\.png$/, ''); return t; };   // namnet syns i 3D-kontrollen (render.mjs --kontroll)
  const [HIMMEL, KBAK, KFRAM, MOLN1, MOLN2, MOLN3, , TV1, TV2, TV3, STAKET, HOSTACK, TRAG, BLOMMOR, LERPOL_B, HONSHUS, LAD_B, KARRA_B, HO_B, APPLE_B, MOROT_B] =
    await Promise.all([...['himmel', 'kulle-bak-075', 'kulle-fram-075', 'moln-stor', 'moln-mellan', 'moln-liten', 'sol-bok', 'trad-var-1', 'trad-var-2', 'trad-var-3',
      'staket', 'hostack', 'trag-kant', 'blommor', 'lerpol', 'honshus'].map(n => P + n + '.png'),
      RQ + 'ladugard/cut/ladugard.png', RQ + 'skottkarra/cut/skottkarra.png', RQ + 'hotuss/cut/hotuss.png', RQ + 'applet-rott/cut/applet-rott-v3.png', RQ + 'morot/cut/morot.png'].map(ladN));
  // fler kort ur förrådet (7/12 "work more on each scene"): buskar bakom, en hink, halmbalar, hagen med grind,
  // en stubbe och äppelskrutt vid leran, ett bo med halm vid hönshuset
  const [BUSKE, HINK, STUBBE, SVAMP, BO, HALMBAL, SKRUTT, GRIND, KANNA, SOLROSOR] = await Promise.all([RQ + 'blabarsbuske/cut/blabarsbuske.png', RQ + 'hink-bla/cut/hink-bla.png',
    RQ + 'stubbe/cut/stubbe.png', P + 'svamp.png',
    RQ + 'fagelbo/cut/fagelbo-fram.png', P + 'halmbal.png', RQ + 'appelskrutt/cut/appelskrutt.png', P + 'grind.png', P + 'mjolkkanna-kant.png', P + 'solrosor.png'].map(ladN));   // mjölkkannan (tagning 2) och solrosorna (tagning 1): Sanna 7/12   // halmbalen, skrutten och grinden: Flow 7/12, tagning 1   // halmbalen: Flow 7/12, tagning 1
  // nya 7/12 (Flow, granska/): tråget med höet i, äppelskruttet som ligger ner, fältkullarna (och det långa bandet), traktorn v2 m.fl.
  const [TRAGHO, SKRUTTLIGG, FALT, SVAMPKLASE, HINKGUL, TRAKTOR, KRATTA, KORG] = await Promise.all([P + 'tragho.png', P + 'skruttligg.png', P + 'faltkullar.png', P + 'svampklase.png',
    RQ + 'hink-gul/cut/hink-gul.png', RQ + 'traktor-gron-v2/cut/traktor-gron-v2.png', RQ + 'kratta/cut/kratta.png', P + 'korg-agg.png'].map(ladN));   // korgen med ägg i halm (Flow 7/12 tagning 2, Sanna "basket needs some polish")
  const FALTLANG = bredare(await lad(P + 'faltkullar-lang.png'), 5.2);   // B4 (Sanna 7/12, enklare fält; den detaljerade i original/075), mitten lite utdragen så att bandet räcker över hela sidan
  const LEO_B = await leoBild(), SOL_I = await bild(P + 'sol-bok.png');
  const DB = Object.fromEntries(await Promise.all(Object.keys(DJUR).map(async n => [n, await djurBild(n)])));
  skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
  const { insida, satt } = await skapaBok(scen, { farg: '#5DA34E', figur: LAD_B.image, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });
  // pärmen: himlen, solen, molnen; kullarna längst bak (gemensamma)
  const BAK = [kort(bredare(KBAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KFRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of BAK) k.m.receiveShadow = false; BAK[0].m.name = 'kullar-bak'; BAK[1].m.name = 'kullar-fram';
  pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  // SOLMOLN (fix 11): molnen och solen, så att de kan poppa in efter sidvändningen
  const SOLMOLN = [[MOLN1, 0.22, -0.7, 1.0], [MOLN2, 0.16, -0.3, 1.22], [MOLN3, 0.13, 0.15, 1.12]].map(([m, h, x, y], i) => pa(m, h, x, y, 0.024 + 0.001 * i));
  SOLMOLN.push(pa(tex(trim(solAnsikte(SOL_I, 512, 512, 1.37, { glad: 1 }))), 0.5, 0.62, 1.05));   // glad sol (Sanna 2026-12-06 "happy face to sun")
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040', vagen)), MW, 0, 0, MD, SIDA + 0.0004).name = 'sidan';

  // korten per uppslag ur uppslag-layout.json (Sanna 7/12, granska/): det första kortet är ladugården (1, 6) eller saken djuret gömmer
  // sig bakom (2–5, vickar på gissljudet); äppelträdet får sina tre äpplen direkt efter (index 1–3, följer trädet när sidan vänds).
  // Varje stående kort sänks med sin vita nederkant (ca 1 % av höjden), o.sank ändrar. Grästuvorna vid framkanten som förut.
  const K = (m, h, x, z, o = {}) => { const k = kort(m, h, x, z, { y: SIDA - (o.sank ?? fotSank(m.image)) * h, ...o }); if (m.name) k.m.name = m.name; return k; };
  const fram = () => [[-0.86, 0.42, 0.045, 1], [0.64, 0.4, 0.04, 2], [0.95, 0.6, 0.05, 3]].map(([x, z, h, f]) => K(GRAS[f - 1], h, x, z, { flik: false, sank: 0 }));
  const BILD = { lada: LAD_B, staket: STAKET, grind: GRIND, hostack: HOSTACK, trag: TRAG, tragho: TRAGHO, honshus: HONSHUS, halmbal: HALMBAL, kanna: KANNA, solrosor: SOLROSOR,
    svamp: SVAMP, svampklase: SVAMPKLASE, trad1: TV1, trad2: TV2, trad3: TV3, appeltrad: TV1, buske: BUSKE, hink: HINK, hinkgul: HINKGUL, stubbe: STUBBE, bo: BO, skrutt: SKRUTT,
    skruttligg: SKRUTTLIGG, traktor: TRAKTOR, kratta: KRATTA, korg: KORG, faltkullar: FALT, faltlang: FALTLANG };
  const kortet = it => K(BILD[it.b], it.h, it.x, it.z, { ...(it.sank != null && { sank: it.sank }), ...(/^falt/.test(it.b) && { flik: false }) });
  let LERPOLEN;
  const UPP = Object.fromEntries(Object.entries(LAYOUT.uppslag).map(([n, lista]) => {
    const ks = [];
    for (const it of lista) {
      if (it.platt) { LERPOLEN = platt(LERPOL_B, it.platt, it.x, it.z, undefined, SIDA + 0.0012); continue; }
      const k = kortet(it); ks.push(k);
      if (it.b === 'appeltrad') { const s = it.h / 0.6; for (const [x, y] of [[-0.07, 0.37], [0.04, 0.43], [0.13, 0.35]]) ks.push(K(APPLE_B, 0.05 * s, it.x + x * s, it.z + 0.01, { y: SIDA + y * s, flik: false })); }
    }
    return [n, [...ks, ...fram()]];
  }));
  for (const k of UPP[1].concat(UPP[6]).filter(k => k.h > 0.4 && k.w > 2)) k.m.receiveShadow = false;   // fältbandet: ingen skugga från ladugården
  const LADUGARD = UPP[1][0], LADKONTUR = K(await teckning(RQ + 'ladugard/cut/ladugard'), LAD[2], LAD[0], LAD[1], { flik: false });
  UPP[3].plattor = [LERPOLEN];
  // djuren: ett kort på sitt uppslag och ett på uppslag 6 (alla fyra)
  const DJUREN = Object.fromEntries(Object.entries(DJUR).map(([n, { h }]) => [n, K(DB[n], h, ...DJURPOS)]));
  const ALLADJUR = Object.fromEntries(Object.entries(DJUR).map(([n, { h }]) => [n, K(DB[n], h, ...ALLA[n])]));
  for (const n of VAND6) ALLADJUR[n].m.scale.x = -1;
  const KB = await kycklingBild(), KBLUND = await kycklingBild(true), KYCKLINGAR = KYCK.map(([dx, dz]) => K(KB, KYCKH, DJURPOS[0] + dx, DJURPOS[1] + dz)),
    KYCK6 = [[-0.12, 0.16], [-0.02, 0.2], [0.07, 0.15]].map(([dx, dz]) => K(KB, KYCKH, ALLA.hona[0] + dx, ALLA.hona[1] + dz));   // fix 16: framför hönan (förut bort mot leoparden)
  for (const [i, k] of [...KYCKLINGAR, ...KYCK6].entries()) if (i % 3 === 1) k.m.scale.x = -1;   // några kycklingar åt andra hållet
  const LEO = K(LEO_B, LEOH, ...LEOPOS), KARRA = K(KARRA_B, KARRH, ...KARRPOS), KARRKONTUR = K(await teckning(RQ + 'skottkarra/cut/skottkarra'), KARRH, ...KARRPOS, { flik: false });
  // maten I kärran (Sanna 2026-12-06 "make sure food sit INSIDE wheel barrel"): urklippen står strax bakom kärrans kort, med foten under
  // lådans kant, så att lådans framsida skymmer underdelen och bara toppen sticker upp. Lådan i skottkarra.png (beskuren 939 × 408):
  // x 125–610 px, kanten y 20–60 px → i kortet x −0,14…+0,06 från mitten, kanten 0,145–0,16 över foten (KARRH 0,17).
  // [bild, höjd, dx, foten över sidan]: höet i mitten, morötterna och äpplena runt
  const MAT = { ho: HO_B, apple: APPLE_B, morot: MOROT_B };
  // fix 7: åtta saker (tre äpplen till grisen, ett till leoparden, ett hö till som lammet inte vill ha); dz: egen djup för varje sak, annars flimrade de mot varandra (0:50)
  const ILADAN = [[HO_B, 0.07, -0.05, 0.128, -0.02], [MOROT_B, 0.03, -0.085, 0.142, -0.009], [MOROT_B, 0.03, 0.0, 0.14, -0.0075], [APPLE_B, 0.045, -0.105, 0.138, -0.005],
    [APPLE_B, 0.045, 0.02, 0.137, -0.0035], [APPLE_B, 0.043, -0.035, 0.15, -0.011], [APPLE_B, 0.043, 0.045, 0.148, -0.0125], [HO_B, 0.055, -0.115, 0.13, -0.017]]
    .map(([m, h, dx, dy, dz]) => ({ k: K(m, h, 0, 0, { flik: false }), dx, dy, dz, m }));

  // ---- vyerna: [kamerans plats, målet, fov]. d = djurets plats, l = leopardens ----
  const VY = {
    in: () => [v3(0, 0.66, 1.85), v3(0, 0.3, -0.2), 32],
    uppslag: () => [v3(0.12, 0.62, 2.45), v3(0.12, 0.35, -0.3), 30],
    vand: () => [v3(0, 0.8, 2.1), v3(0, 0.4, -0.35), 32],   // närmare (7/12): bara boken i bild, bladet stort
    tom: () => [v3(LAD[0], 0.6, 1.75), v3(LAD[0], 0.5, LAD[1]), 32],   // den större ladugården (7/12): hela i bild                  // den tomma platsen mellan staketen
    lad: () => [v3(LAD[0], 0.64, 1.85), v3(LAD[0], 0.55, LAD[1]), 32],
    gard: () => [v3(0.02, 0.42, 1.45), v3(0.02, 0.26, -0.1), 32],                      // ladugården och leoparden
    halv1: () => [v3(LEO1[0], 0.3, LEO1[1] + 0.85), v3(LEO1[0], 0.22, LEO1[1]), 30],
    karra1: () => [v3((LEO1[0] + KARR1[0]) / 2 - 0.05, 0.31, 1.03), v3((LEO1[0] + KARR1[0]) / 2 - 0.05, 0.16, KARR1[1]), 32],   // hela kärrans kontur i bild (7/12)
    nara1: () => [v3(LEO1[0], 0.33, LEO1[1] + 0.55), v3(LEO1[0], 0.29, LEO1[1]), 28],
    gom: () => [v3((DJURPOS[0] + GOMD[0]) / 2, 0.32, 1.05), v3((DJURPOS[0] + GOMD[0]) / 2, 0.16, GOMD[1] + 0.05), 30],   // gömstället och den tomma platsen där djuret kliver fram
    djur: () => [v3(DJURPOS[0] + 0.09, 0.29, DJURPOS[1] + 0.76), v3(DJURPOS[0] + 0.09, 0.2, DJURPOS[1]), 30],   // leoparden utanför bild (7/12)
    halv: () => [v3(-0.12, 0.36, 1.35), v3(-0.12, 0.2, 0.08), 30],                       // leoparden, kärran och djuret
    mata: () => [v3(0.03, 0.3, 1.0), v3(0.03, 0.2, 0.08), 30],                          // leoparden och djuret, maten mellan dem
    nara: () => [v3(DJURPOS[0] + 0.01, 0.27, DJURPOS[1] + 0.6), v3(DJURPOS[0] + 0.01, 0.2, DJURPOS[1]), 28],   // leoparden har gått tillbaka (7/12)
    alla: () => [v3(0.19, 0.54, 2.55), v3(0.19, 0.33, -0.05), 28.5],   // fix 16: alla fem och kärran hela, bokens framkant utanför   // QA 8/12: 28,5 (förut 30), bokens övre kant syntes som en vit rand   // bokens framkant utanför bild
    raknaV: () => [v3(-0.56, 0.34, 0.97), v3(-0.56, 0.22, 0.06), 30],   // fix 16: kon och grisen hela, lammet utanför   // räkningen (7/12): kon och grisen
    raknaH: () => [v3(0.31, 0.34, 0.97), v3(0.31, 0.22, 0.06), 30],   // fix 16: lammet, hönan och kycklingarna hela, leoparden utanför      // lammet och hönan
    'leo6': () => [v3(LEO6[0] + 0.14, 0.32, LEO6[1] + 0.8), v3(LEO6[0] - 0.02, 0.22, LEO6[1]), 30],   // snett från höger: mindre vägg bakom   // leoparden och kärran (sista äpplet), skrivbordet så lite som möjligt
    // fix 5 (7/12 kväll): grisens äpplen, äppelträdets krona, grisen, leoparden och marken i en bild; hönans tre ägg i detaljbild
    trad: () => [v3(0.7, 0.58, 1.45), v3(0.36, 0.43, -0.142), 32],   // lite från höger: himlen räcker inte till trädets högra kant rakt framifrån
    agg: () => [v3(0.19, 0.2, 0.6), v3(0.19, 0.125, 0.12), 28],   // QA 8/12: följer äggen (EX 0,08–0,28)   // sidan ligger på y 0,075 (SIDA)
    'hej-ko-gris': () => [v3(-0.57, 0.32, 0.95), v3(-0.57, 0.18, 0.08), 30],   // fix 16: efter de nya platserna
    'hej-lamm-hona': () => [v3(0.3, 0.32, 0.95), v3(0.3, 0.16, 0.08), 30],   // fix 16: lammet, hönan och kycklingarna hela, leoparden utanför
  };
  return { HIMMELTEX: bredare(HIMMEL, 1.5), SOLMOLN, insida, satt, kort, platt, pa, BAK, UPP, LADUGARD, LADKONTUR, LERPOLEN, DJUREN, ALLADJUR, LEO, KARRA, KARRKONTUR, ILADAN, MAT, KYCKLINGAR, KYCK6, KB, KBLUND, SKRUTTLIGG, VY };
}
