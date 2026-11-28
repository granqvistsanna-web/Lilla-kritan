// 065 Våren i boken, grind 6: hela scenen i Kritans bok. Förlaga: 062 scener/boken/boken.js (kortmotorn, kontaktskuggan, figuren
// på kortet, kritan på en 3D-yta, kameran, skärpedjupet, ljudet). Uppslaget och vyerna ur storyboard/uppslaget.js (samma som storyboarden),
// rörelserna som manus.md "Så rör det sig". Scenens t = 0 är rad 01 (loggan, rad 00, läggs på i sammansättningen).
//   node avsnitt/065-varen-i-boken/scener/render.mjs avsnitt/065-varen-i-boken/scener/boken --snabb
import * as THREE from 'three';
import { duk, kritYta, tex, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, kl, k01, lerp, mjuk, bump, reser, v3, rader, scenen, dataUrl, kontur, mat, djup, vik, stall, PARM, fallning, figurKort,
  kritan, ljuset, djupskarpa, kamera, starta, SLUTET } from '/produktion/three-rum/popupbok/uppslag.js';
import { RQ, KH, BO_OFF, MH, TH, MUSPOS, LUFT, INSEKTER, byggUppslaget } from '/avsnitt/065-varen-i-boken/storyboard/uppslaget.js';

// ---- raderna ----
const RD = rader(await import('/avsnitt/065-varen-i-boken/storyboard/rader.mjs')), { RAD, RR, S, LN, MAL, SVAR, DURATION, rad, GLES } = RD;
const ORD = (id, n, s) => MAL(id, n) + s;   // ett ord i replik n, s in i röstfilen

// Orden, uppmätta 2026-11-27 (whisper-cli large-v3-turbo + ljudets energi, sekunder in i röstfilen)
const UPP = { rod: ORD('14', 22, 2.35), gul: ORD('15', 24, 2.48), lila: ORD('19', 29, 2.39) };   // "upp": blomman reser sig
const SIFFRA_T = [ORD('14b', 23, 1.64), ORD('15b', 25, 1.54), ORD('19b', 30, 1.45)];   // "En!", "Två!", "Tre!"
const RAKNA = [0.07, 1.10, 2.20].map(s => ORD('20', 31, s));   // "En, två, tre." (rad 20)
const AGG = [0.05, 0.98, 1.97].map(s => ORD('24c', 40, s));     // "Ett, två, tre små ägg."
const ORD_FJARIL = ORD('22', 34, 0.24), ORD_PIGA = ORD('22b', 35, 0.59), ORD_BO = ORD('24b', 39, 0.35);
const HEJ_BLOMMOR = ORD('26b', 45, 0.3), HEJ_FJARIL = ORD('26c', 46, 0.45), HEJ_PIGA = ORD('26c', 46, 2.8), HEJ_BO = ORD('26d', 47, 0.45);

// ---- renderaren ----
const SC = scenen(), { scen, cam } = SC;

// ---- uppslaget: boken, korten, koordinaterna och vyerna ur storyboard/uppslaget.js (samma som storyboarden) ----
const { insida, satt, kort, BAK, SOLEN, MOLNEN, SKOG, LOVTRAD, BUSKE_K, TULPAN, GUL_R, ROSA_K, GULA_K, KANNA_K, KANNA_R, BOET, VY } = await byggUppslaget(scen);
const KONTUR = Object.fromEntries(await Promise.all(['tulpan-gul', 'vattenkanna'].map(async s => [s, await kontur(`${RQ}${s}/cut/${s}-kontur.json`)])));
// den gula tulpanens detaljstreck (Sanna 28/11 0:14 "polish drawing, the lines looks odd"): konturen ger stjälken två linjer, så inget
// tredje streck i stjälken; inga mittnerver (bladen är så smala i bild att de blev dubbellinjer); bara de två korta kronbladslinjerna
// från skårorna (tulpan-gul.png px 95/172, y 56)
KONTUR['tulpan-gul'] = [KONTUR['tulpan-gul'][0], 'M95 56 Q100 96 106 128', 'M172 56 Q168 96 162 128'];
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
function nyckelpiga(steg) {   // uppifrån, huvudet uppåt; steg 0/1 växlar benen
  const c = duk(300, 340), x = c.getContext('2d'), cx = 150, cy = 195;
  const ben = [-1, 1].flatMap(s => [-50, 0, 50].map((dy, i) => { const v = (i - 1) * 0.35 + ((i + steg) % 2 ? 0.18 : -0.18) * s;
    return [[cx + s * 70, cy + dy], [cx + s * (70 + 38 * Math.cos(v)), cy + dy + 38 * Math.sin(v) * s]]; }));
  const ant = [-1, 1].map(s => [[cx + s * 18, 92], [cx + s * 34, 62], [cx + s * 48, 58]]);
  const kropp = y => blob(y, cx, cy, 92, 100), huvud = y => blob(y, cx, 104, 44, 34);
  x.save(); x.strokeStyle = '#FFF'; x.lineCap = 'round'; x.lineWidth = 12 + KANT * 2; for (const p of [...ben, ...ant]) { x.beginPath(); x.moveTo(...p[0]); p.slice(1).forEach(q => x.lineTo(...q)); x.stroke(); }
  vit(x, kropp); vit(x, huvud); x.restore();
  for (const p of [...ben, ...ant]) streck(x, p, 10, '#231A16');
  krit(x, huvud, '#231A16', '#3A302A', '#120C0A');
  krit(x, kropp, '#E8322E', '#F25A4A', '#C42420');
  streck(x, [[cx, 102], [cx, 292]], 7, '#231A16');
  for (const [dx, dy, r] of [[-48, -42, 15], [48, -42, 15], [-58, 10, 16], [58, 10, 16], [-42, 58, 14], [42, 58, 14]]) krit(x, y => blob(y, cx + dx, cy + dy, r, r, 0, 20), '#231A16', '#3A302A', '#120C0A');
  return c;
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
const insMat = map => new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide });
const plan = (c, w, h) => { const map = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), insMat(map)); m.castShadow = true; m.customDepthMaterial = djup(map); return m; };
const byt = (m, c) => { m.material.map.image = c; m.material.map.needsUpdate = true; m.customDepthMaterial.map = m.material.map; };
const NH = 0.05, FH = 0.075;
const NYCKELPIGA = plan(nyckelpiga(0), NH * 300 / 340, NH); scen.add(NYCKELPIGA);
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
// näbb och öga i kod). En liten gul fågel på boets bortre kant till höger, bakom äggen (boet täcker fötterna), näbben utåt. Piper på
// fagel-pip (rad 24 och 24d) med ett litet hopp, blinkar ibland. Följer trädet som boet.
const FB = { x: -150, y: -330, w: 1100, h: 1050 }, FE = 0.058 / 689, FAGEL_PLATS = v3(0.046, 0.048, -0.004);   // fötterna i boets ruta (boets fot = 0)
const FAGEL_URL = await dataUrl(`${RQ}smafaglar/cut/fagel-kropp-gul-kod.png`);
const FAGEL = (() => { const c = duk(440, 420), T = tex(c), g = new THREE.PlaneGeometry(FB.w * FE, FB.h * FE);
  g.translate((FB.x + FB.w / 2 - 400) * FE, (689 - (FB.y + FB.h / 2)) * FE, 0);   // origo i fötterna
  const m = new THREE.Mesh(g, mat(T, { alphaTest: 0.5, side: THREE.DoubleSide })); m.castShadow = true; m.customDepthMaterial = djup(T); scen.add(m);
  return { c, T, m, nyckel: '', img: new Image() }; })();
// fågeln flyger (Sanna 28/11 "bird flying around in spring"): på rad 20b, under solen, lyfter ur boet, ut framför trädet och i en mjuk
// båge över himlen ut till höger (näbben åt höger, vänds aldrig). Utanför bild till rad 22, då sitter den i boet igen (trädet syns inte där emellan).
// Lyfter först (y) och går sedan fram (z +0,1, framför alla träd, moln och solen), så att den aldrig går genom boet, trädet eller himlen.
const FAGEL_FLYG = [S('20b') + 1.3, S('20b') + 5.6], FAGEL_HEM = S('22');
const fagelBana = (P0, u) => v3(P0.x + 1.6 * (0.35 * u * u + 0.65 * u), P0.y + 0.2 * Math.sin(Math.PI / 2 * Math.min(1, u / 0.45)) + 0.02 * Math.sin(2 * Math.PI * 1.6 * u) * k01(u / 0.3),
  P0.z + 0.35 * mjuk((u - 0.06) / 0.4));   // närmare kameran: större i bild
async function ritaFagel(o) {   // ritar om bara när läget ändras (064)
  const F = FAGEL, q = { flax: +(o.flax || 0).toFixed(2), oppen: +o.oppen.toFixed(2), blink: +o.blink.toFixed(1), t: o.flax > 0.01 ? +o.t.toFixed(3) : 0 }, n = JSON.stringify(q);
  if (n === F.nyckel) return; F.nyckel = n;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="440" height="420">${window.fagelSvg('gul', { ...q, href: FAGEL_URL })}</svg>`;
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
const MUSKORT = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: MH, blink: 31, hog: 0.008 }), { m: mus, ENHET, fig2varld, BL, nick } = MUSKORT;
G.insertAdjacentHTML('beforeend', '<g id="dropparG"></g>');
L.rita(G, L.NEUTRAL, L.POSE0);
// baksidan grön medan kortet ligger nedfällt i gräset (före rad 06), och en kontaktskugga under fötterna som under de andra korten
const MUSBAK = mus.children[0].material;
const MUSFLIK = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.07), ROSA_K.flik.material); MUSFLIK.rotation.x = -Math.PI / 2; MUSFLIK.renderOrder = 1; scen.add(MUSFLIK);

// ---- ljuset och skärpedjupet ----
ljuset(scen);
const DOF = djupskarpa(SC);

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
// den gula: knoppen fälls ner när kritan kommer (rad 04), teckningen ligger på sidan, fylls i och fälls upp (rad 05)
const GUL_NER = S('04') + 0.05, GUL_KLAR = S('05') + 0.7, GUL_UPP = S('05') + 0.95;
// knopparna slår ut (rad 05b), blommorna hänger (rad 07b), reser sig på "upp"
const SLAR_UT = { rod: S('05b') + 0.3, lila: S('05b') + 1.3 }, HANGER = { rod: S('07b') + 1.1, gul: S('07b') + 2.1, lila: S('07b') + 3.1 };   // efter kamerans glidning
// kannan: ritas (09), fylls och fälls upp (10), glider till handen (12), ställs tillbaka i gräset (20)
const KANNA_KLAR = S('10') + 0.55, KANNA_UPP = S('10') + 0.75, GLIDA = [S('12') + 0.1, S('12') + 0.9], SATT_NER = [S('19b') + 2.5, S('19b') + 3.3];   // efter "Tre!", inte under rad 20:s glidning
const SIDAN = S('13');   // kannan byter hand vid klippet till rad 13
const FOTLUT = [S('12') + 0.9, S('12') + 1.55];   // lutar kannan för tidigt (först när den är i handen)
const FOTDROPPAR = [1.0, 1.15, 1.3].map(s => S('12') + s);   // ur pipen när kannan är i handen (GLIDA[1]), landar 0,35 s senare med droppljuden
// vattna: kannan lutas, dropparna faller i en båge på blomman, den reser sig på "upp"
const VATTNA = { rod: [S('14') + 0.1, UPP.rod], gul: [S('15') + 1.0, UPP.gul], lila: [S('19') + 1.0, UPP.lila] };
// musens platser och promenader (storyboardens MUSPOS): till vänster om blomman den vattnar, kannan i höger hand
const GA = [[S('13') + 3.0, S('14') - 0.05, 'start', 'rod'], [S('15') - 0.7, S('15') + 0.9, 'rod', 'gul'], [S('19') - 0.7, S('19') + 0.9, 'gul', 'lila'],
  [S('21') + 0.1, S('21') + 1.9, 'lila', 'blommor'], ...(INSEKTER === 'tulpan' ? [] : [[S('26b') + 1.5, S('26b') + 3.0, 'blommor', 'start']])];   // tulpan: musen stannar till höger om den lila (hemma skymde den djuren)   // 21: kameran följer med, pausen stilla; 26b: hem efter "Hej då, blommorna!"
const SKUTT = [{ t0: S('12b') + 0.15, d: 0.38, h: 0.03 }, { t0: S('12b') + 0.6, d: 0.34, h: 0.022 }];   // två små glädjeskutt
function musPos(t) {
  let [x, z] = t < IN.t1 ? [lerp(IN.fran[0], IN.till[0], gaM(IN, t)), lerp(IN.fran[1], IN.till[1], gaM(IN, t))] : MUSPOS.start, y = 0;
  for (const [a, b, f, g] of GA) { if (t >= b) [x, z] = MUSPOS[g]; else if (t >= a) { const u = (t - a) / (b - a), m = 0.12 * u + 0.88 * mjuk(u);
    x = lerp(MUSPOS[f][0], MUSPOS[g][0], m); z = lerp(MUSPOS[f][1], MUSPOS[g][1], m); } }
  for (const K of SKUTT) { const u = (t - K.t0) / K.d; if (u > 0 && u < 1) y += K.h * Math.sin(Math.PI * u); }
  return [x, y, z];
}
const gar = t => { for (const [a, b, f, g] of GA) if (t > a - 0.25 && t < b + 0.25) return { k: bump(a, b, t, 0.25), dir: Math.sign(MUSPOS[g][0] - MUSPOS[f][0]) }; return null; };
// fjärilen: flyger till huvudet (rad 23) och tillbaka (rad 23b)
const INFLYG = [S('21') + 0.6, S('21') + 2.4], KRYP_IN = [S('21') + 1.2, S('21') + 3.2];   // tulpan: djuren kommer till de vattnade tulpanerna
const FLYG = [[S('23') + 0.2, S('23') + 1.4], [S('23b') + 2.4, S('23b') + 3.4]];
const SKIM0 = S('17') + 0.2 + LN(27) + 2.0;   // den lila börjar skimra
const HUVUD = [512, 212];   // mellan öronen, huvudets topp
const KLAPP = S('20') + 0.3 + LN(31) + 0.1 - 1.0;   // riggens klapp möts vid 1, 1,5 och 2 s
const HEJ = [[MAL('06', 8) + 0.3, S('06b') - 0.4, 1, false],   // efter "Hej, musen!", på den fria sidan (höger)
 [S('26') + 0.3, S('26b') - 0.1, 0, true], [S('27') + 0.2, STANG + 0.25, 0, true]];

// ---- kritan ritar ----
const KR = kritan(cam), { skarm } = KR;
{ const a = S('04'), b = S('05'), c = S('09'), d = S('10');
  KR.teckning('tulpan-gul', RQ + 'tulpan-gul/cut/tulpan-gul.png', KONTUR['tulpan-gul'], GUL_R, TULPAN.gul.uppe.m,
    { in: [a + 0.5, a + 0.9], rit: [a + 1.0, a + 4.3], vanta: [a + 4.4, a + 5.1], ut: [b + 0.1, b + 0.9] }, [b + 0.1, b + 0.7], [330, -60]);
  KR.teckning('vattenkanna', RQ + 'vattenkanna/cut/vattenkanna.png', KONTUR.vattenkanna, KANNA_R, KANNA_K.m,
    { in: [c + 0.1, c + 0.5], rit: [c + 0.6, c + 3.2], vanta: [c + 3.3, c + 4.0], ut: [d + 0.1, d + 0.9] }, [d + 0.05, d + 0.55], [300, 20]); }
// siffrorna 1, 2, 3 (Sanna 28/11 1:46 "thicker number with white circle number"): det delade klistermärket (skillen klistermarken,
// verktyg/klistermarke.js, som 063): vit kant, gyllene platta, tjock kritsiffra, slås upp på ordet snett ovanför kronan till höger (rakt ovanför hamnade i bildkanten i halvbilderna), aldrig över blomman eller musen
function siffror(t) {
  let h = '';
  const visa = (i, t0, t1) => { if (t < t0 - 0.2 || t > t1) return; const T = TULPAN[['rod', 'gul', 'lila'][i]];
    const p = v3(T.x + 0.13, SIDA + TH * 0.86, T.z + 0.03), [x, y] = skarm(p), [, y2] = skarm(p.clone().add(v3(0, 0.075, 0)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0, t1, siffra: String(i + 1), tilt: [-5, 4, -4][i] }); };
  visa(0, SIFFRA_T[0], S('15') + 0.3); visa(1, SIFFRA_T[1], S('16') + 0.3); visa(2, SIFFRA_T[2], S('20'));
  const slut = S('20') + RR['20'].d - 0.7; RAKNA.forEach((a, i) => visa(i, a, slut));
  return h;
}

// ---- musens rörelser per rad ----
const BU = n => L.blanda('neutral', n, 1);
const OPPEN = { ...L.param('jatteglad'), glad: [0, 0] };   // glad med öppna ögon och munnen synlig (Sannas regel)
// vinkar: armen bakom kroppen, snett upp och ut förbi kanten (som 034:s mus, 86° ± 12°); hej då lite högre och tydligare
function vink(f, p, tl, d, i, stor) {   // armens hela vinkel (uttrycket + posen) blir 70° ± 14°: snett upp och ut förbi kroppens kant
  if (tl < 0 || tl > d) return [f, p];
  const upp = mjuk(Math.min(tl / 0.4, (d - tl) / 0.4)), s = Math.sin(2 * Math.PI * 1.2 * tl), [a, b] = stor ? [76, 16] : [70, 14];
  const f2 = L.blanda(f, OPPEN, upp * 0.8); f2.armar = f.armar.map(v => lerp(v, 8, upp));   // den andra armen vilar
  const armar = [...p.armar], fram = [...(p.fram || [0, 0])]; armar[i] = lerp(armar[i], a + b * s - f2.armar[i], upp); armar[1 - i] *= 1 - upp; fram[i] = 0;
  return [f2, { ...p, armar, fram, luta: (p.luta || 0) + (i ? -1 : 1) * upp * (1.5 + 1.0 * s) }];
}
// reaktionsslaget i radens slut: aldrig samma uttryck som raden före (Sanna 28/11, alla bokavsnitten: "lots of expressions")
const REAKTION = { '06': 'skrattar', '06b': 'kawaii', '07': 'nyfiken', '07b': 'forvanad', '08': 'ledsen', '08b': 'tanker', '09': 'nyfiken', '10': 'kawaii', '11': OPPEN, '12': 'forvanad',
  '12b': 'skrattar', '13': 'stolt', '14': OPPEN, '14b': 'kawaii', '15': OPPEN, '15b': 'skrattar', '16': 'nyfiken', '17': 'tanker', '18': 'kawaii', '19': OPPEN,
  '19b': 'stolt', '20': 'skrattar', '20b': 'kawaii', '21': 'nyfiken', '22': 'kawaii', '22b': 'nyfiken', '23': 'forvanad', '23b': 'fnissig', '24': 'nyfiken',
  '24b': 'kawaii', '24c': 'forvanad', '24d': OPPEN, '25': 'kawaii' };
let fotDroppar = '', handIDetta = false;
function musen(t) {
  const r = rad(t), tl = t - r.s, id = r.id;
  let f = BU('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  handIDetta = t >= GLIDA[1] && t < SATT_NER[0];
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
    case '10': f = L.blanda(BU('nyfiken'), 'kawaii', mjuk((tl - 0.7) / 0.4)); f.titt = [8, 6]; p.rikt = 0.35 * (1 - mjuk((tl - 2.5) / 0.6)); break;
    case '11': f = OPPEN; [f, p] = nick(f, p, tl - 1.3); break;
    case '12': { const ner = mjuk((t - FOTLUT[0] - 0.35) / 0.3); f = L.blanda({ ...BU('glad'), titt: [8, 6] }, { ...BU('forvanad'), titt: [2, 14] }, ner); p.upp = -0.5 * ner; break; }
    case '12b': { f = L.blanda(BU('forvanad'), OPPEN, mjuk(tl / 0.4)); f.titt = [0, 8]; const sk = bump(1.0, 2.2, tl, 0.2);   // skakar foten lite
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
    case '20b': f = { ...f, titt: [7, -10] }; break;
    case '21': f = L.blanda({ ...f, titt: [9, 2] }, { ...BU('nyfiken'), titt: [10, -4] }, mjuk((t - GA[3][1]) / 0.4)); break;   // framme: tittar efter djuren
    case '22': f = L.blanda(BU('nyfiken'), 'kawaii', mjuk((t - ORD_FJARIL) / 0.4)); f.titt = [12, -4]; p.rikt = 0.5; break;
    case '22b': f = BU('nyfiken'); f.titt = [10, 8]; p.rikt = 0.4; break;
    case '23': { const land = FLYG[0][1]; f = { ...BU('glad'), titt: [10, -6] }; p.rikt = 0.4 * (1 - mjuk((t - land + 0.4) / 0.5));
      const up = mjuk((t - land + 0.1) / 0.4); f = L.blanda(f, { ...BU('forvanad'), titt: [0, -15], ogonS: [1.05, 1.1] }, up); p.upp = 0.35 * up; break; }
    case '23b': { f = L.blanda({ ...BU('forvanad'), titt: [0, -15] }, OPPEN, mjuk(tl / 0.4)); const w = bump(0, 1.4, tl, 0.2) * Math.sin(2 * Math.PI * 3 * tl);   // öronen vickar
      p.oron = [12 * w, -12 * w]; const ut = mjuk((t - FLYG[1][0]) / 0.5); f.titt = [12 * ut, -15 * (1 - ut)]; p.rikt = 0.4 * ut; break; }
    case '24': f = BU('nyfiken'); f.titt = [-12, -12]; p.rikt = -0.5 * mjuk(tl / 0.6); break;   // upp mot trädet
    case '24b': case '24c': case '24d': f = L.blanda(BU('glad'), 'kawaii', id === '24d' ? 0.4 : 0.9); f.titt = [-12, -10]; p.rikt = -0.5; break;
    case '25': { const sv = SVAR('25', 42) - r.s; [f, p] = nick(f, p, tl - sv); f = L.blanda(f, OPPEN, bump(sv, sv + 1.4, tl)); break; }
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
  const fk = t < GLIDA[0] ? 0 : t < GLIDA[1] ? mjuk((t - GLIDA[0]) / (GLIDA[1] - GLIDA[0])) : t < SATT_NER[0] ? 1 : 1 - mjuk((t - SATT_NER[0]) / (SATT_NER[1] - SATT_NER[0]));
  // från rad 13 (klipp) håller musen kannan i höger hand ut åt sidan mot tulpanen (Sanna 28/11 "maybe change hand to get better aim"):
  // armen lyfts när den vattnar, så att pipen står över bladen och vattnet faller rakt ner i plantan; rad 12 (fötterna) framför magen
  const lyft = Math.max(0, ...Object.values(VATTNA).map(([a, b]) => bump(a - 0.15, b + 0.5, t, 0.4)));
  window.HAND.bara = 14 + 64 * lyft;
  if (fk > 0) [f, p] = t < SIDAN ? L.ARMROR.bara(f, p, fk, { fram: true, hand: 0 }) : L.ARMROR.bara(f, p, fk, { hand: 1 });
  p.sakV = 34 * lut;
  // reaktionsslaget i radens slut (GLES)
  const RE = REAKTION[id];
  if (RE) { const k = bump(r.d - GLES - 0.15, r.d, tl, 0.3); f = L.blanda(f, RE, 0.85 * k); p.luta = (p.luta || 0) + (RAD.indexOf(r) % 2 ? 2.5 : -2.5) * k; }   // klart till radens slut, inget hopp i nästa rad
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas

  return [BL(f, t), p];
}

// ---- en bildruta ----
let PIPV = null;
const FOTMAL = [[575, 884], [628, 888], [600, 880]];   // dropparna landar på högra foten, under pipen   // pipens spets i världen (räknas efter att riggen ritats)
const sakPunkt = pt => { const ting = G.querySelector('.sak-plats[display="inline"] .sak-ting'); if (!ting) return null;
  const M = DOMMatrix.fromMatrix($('figurer').getCTM()).inverse().multiply(DOMMatrix.fromMatrix(ting.getCTM())); const q = M.transformPoint(new DOMPoint(...pt)); return [q.x, q.y]; };
const pipPunkt = () => sakPunkt(PIP);
let KFOT = null;   // kannans fot i riggen (i världen), dit 3D-kannan glider
async function ritaMus(t) {
  const [x, y, z] = musPos(t); mus.position.set(x, MUSKORT.y + y, z);
  const [f, p] = musen(t);
  L.rita(G, f, p); L.sakRita(G, p);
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
for (let i = 0; i < 12; i++) DROPPAR.add(new THREE.Mesh(new THREE.SphereGeometry(0.0072, 12, 10), mat(null, { color: '#BFE6FF', emissive: '#3f86c0', emissiveIntensity: 0.35 })));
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
    d.position.set(lerp(PIPV.x, mal.x, u), PIPV.y + (mal.y - PIPV.y) * u * u, lerp(PIPV.z, mal.z, u));   // faller med tyngden ur pipen (Sanna 28/11 "looks like water flying to flower")
    d.scale.set(r * (1 + 0.5 * plask), r * (1.25 - 0.25 * u - 0.6 * plask), r);   // lite avlång i fallet, trycks platt när den landar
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
    let lage = 'knopp';
    if (fl === 'gul') lage = t < GUL_NER ? 'knopp' : t < HANGER.gul ? 'uppe' : t < UPP.gul ? 'hanger' : 'uppe';
    else lage = t < SLAR_UT[fl] ? 'knopp' : t < HANGER[fl] ? 'uppe' : t < UPP[fl] ? 'hanger' : 'uppe';
    for (const l of ['knopp', 'uppe', 'hanger']) { const k = T[l]; k.m.visible = l === lage; vik(k, e); k.m.rotation.z = 0; k.m.scale.setScalar(1); k.m.material.emissive.setScalar(0); }
    if (fl === 'gul') {   // knoppen fälls ner, teckningen ligger platt bakåt, fylls i och fälls upp
      const kn = T.knopp; if (t >= GUL_NER && t < GUL_NER + 0.4) { const u = mjuk((t - GUL_NER) / 0.4); kn.m.visible = true; kn.m.rotation.x = -Math.PI / 2 * u; kn.m.scale.setScalar(1 - 0.9 * u); }   // bakåt (mot teckningen) och krymper: ingen krämvit baksida
      if (t >= GUL_NER && t < GUL_UPP + 0.5) { const u = T.uppe.m, up = LUFT ? 1 : reser((t - GUL_UPP) / 0.45);
        u.visible = t >= GUL_KLAR - 0.05; u.rotation.x = -Math.PI / 2 * (1 - up); u.position.y = SIDA + 0.0025 * (1 - up);
        // ?prov=l: kritan ritar stående (uppslag.js staende()), så kortet står redan där teckningen fylldes; ett litet pop på pop-ljudet
        if (LUFT) u.scale.setScalar(1 + 0.06 * bump(GUL_UPP - 0.1, GUL_UPP + 0.35, t, 0.15)); }
      if (T.knopp.flik) T.knopp.flik.visible = t < GUL_NER || t > GUL_UPP + 0.25 ? T.knopp.flik.visible : false;
    }
    const k = T[lage].m;
    // pop när knoppen slår ut (0,9 → 1,0), långsam vickning när den hänger, liten vickning när den reser sig
    if (SLAR_UT[fl] && t >= SLAR_UT[fl] && t < SLAR_UT[fl] + 0.6) k.scale.setScalar(0.9 + 0.1 * reser((t - SLAR_UT[fl]) / 0.45));
    if (lage === 'hanger') { const u = t - HANGER[fl]; k.rotation.z = -0.07 * Math.exp(-u * 2.5) * Math.sin(u * 7) ; }
    if (lage === 'uppe' && t >= UPP[fl]) { const u = t - UPP[fl]; k.rotation.z += 0.06 * Math.exp(-u * 3) * Math.sin(u * 9); k.scale.setScalar(1 + 0.06 * bump(UPP[fl], UPP[fl] + 0.6, t, 0.2)); }
    if (svaj && lage === 'uppe') k.rotation.z += 0.03 * Math.sin(t * 1.6 + i * 2.1);
    if (t >= HEJ_BLOMMOR - 0.2 && t < HEJ_BLOMMOR + 1.2) k.scale.setScalar(1 + 0.07 * glimt(t, HEJ_BLOMMOR + i * 0.12));
  });
  // den lila skimrar (rad 17 svagt efter 2 s, rad 18 tydligt)
  const sk0 = SKIM0, skim = t < S('18') ? 0.35 * k01((t - sk0) / 0.6) * (0.6 + 0.4 * Math.sin((t - sk0) * 5)) : t < S('19') ? 0.7 + 0.3 * Math.sin((t - S('18')) * 5) : 0;
  TULPAN.lila.hanger.m.material.emissive.setScalar(0.12 * skim);
  // musens kort: fälls upp sist (rad 06) med en efterstudsning, ner först när boken stängs
  vik(MUSKORT, 1 - mjuk((t - MUS_NER) / 0.35)); mus.visible = t >= IN.t0 - 0.01;   // står redan, osynlig tills musen går in (rad 06)
  MUSBAK.emissive.set('#F4ECDD');
  { const e = mus.rotation.x < 0.3 && mus.visible, [x, y, z] = musPos(t); MUSFLIK.visible = e; MUSFLIK.position.set(x, SIDA + 0.0009, z + 0.012); MUSFLIK.scale.setScalar(1 - 4 * y); }
  // solen glimtar (rad 07, 20b)
  SOLEN.scale.setScalar(1 + 0.1 * Math.max(glimt(t, S('07') + 0.3, 0.8), glimt(t, S('20b') + 0.2, 0.8)));
  SOLEN.rotation.z = 0.04 * Math.sin(t * 1.1);   // vajar lugnt fram och tillbaka (±2°), snurrar aldrig
  for (const k of MOLNEN) k.m.position.x = k.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * k.i) + 2 * k.i);
  // kannan: ligger platt där kritan ritade den, reser sig, glider till handen; ställs tillbaka i gräset (rad 20)
  const K = KANNA_K, ke = fallE(K);
  K.m.scale.setScalar(1); K.m.position.set(K.x, K.y, K.z); K.m.visible = t >= KANNA_KLAR - 0.05 && (t < GLIDA[1] || t >= SATT_NER[1] - 0.02);
  if (t < GLIDA[1]) { K.m.rotation.x = -Math.PI / 2 * (1 - reser((t - KANNA_UPP) / 0.45)); K.m.position.y = SIDA + 0.0025 * (t < KANNA_UPP ? 1 : 0); }
  else vik(K, t >= K.ner ? 1 - mjuk((t - K.ner) / 0.35) : 1);   // fälls som de andra korten (fallE ger 0 utan upp)
  K.flik.visible = K.m.visible && (t > KANNA_UPP + 0.3 && t < GLIDA[0] || t >= SATT_NER[1]) && t < K.ner + 0.1;
  // boet i lövträdets grenklyka, fälls med trädet; glimtar på "fågelbo" och "Hej då, fågelboet!"
  LOVTRAD.m.updateMatrixWorld(true);
  { const p = LOVTRAD.m.localToWorld(BO_OFF.clone()); BOET.m.position.copy(p); BOET.m.rotation.x = LOVTRAD.m.rotation.x; BOET.m.rotation.z = 0;
    BOET.m.scale.setScalar(1 + 0.12 * Math.max(glimt(t, ORD_BO, 0.7), glimt(t, HEJ_BO, 0.7))); BOET.m.visible = LOVTRAD.m.rotation.x < 1.5;
    for (const a of PIP_T) if (t > a && t < a + 1.6) BOET.m.rotation.z = 0.06 * Math.exp(-(t - a) * 2.5) * Math.sin((t - a) * 11);   // äggen gungar när fågeln piper
    // fågeln: piper (näbben öppnas två gånger) och hoppar lite på varje pip
    const pip = Math.max(0, ...PIP_T.map(a => Math.max(bump(a, a + 0.22, t, 0.07), bump(a + 0.32, a + 0.54, t, 0.07)))), hopp = Math.max(0, ...PIP_T.map(a => bump(a - 0.05, a + 0.35, t, 0.12)));
    const P0 = LOVTRAD.m.localToWorld(BO_OFF.clone().add(FAGEL_PLATS)), fl = t >= FAGEL_FLYG[0] && t < FAGEL_FLYG[1];
    FAGEL.m.position.copy(fl ? fagelBana(P0, (t - FAGEL_FLYG[0]) / (FAGEL_FLYG[1] - FAGEL_FLYG[0])) : P0.add(v3(0, 0.008 * hopp, 0))); FAGEL.m.rotation.x = fl ? 0 : LOVTRAD.m.rotation.x;
    FAGEL.m.scale.set(1, 1 + 0.05 * hopp, 1); FAGEL.m.visible = BOET.m.visible && !(t >= FAGEL_FLYG[1] && t < FAGEL_HEM);
    const fk = fl ? mjuk((t - FAGEL_FLYG[0]) / 0.3) : 0;   // vingarna kommer igång mjukt, 2,4 slag/s (fagel.js slår 4/s, tiden × 0,6)
    await ritaFagel({ oppen: pip, blink: (t % 3.7) < 0.12 ? 1 : 0, flax: 0.5 * fk, t: t * 0.6 }); }
  // fjärilen: på den rosa blomman (fälls med den), vingarna fälls sakta; flyger till huvudet och tillbaka
  // ?insekter=tulpan: fjärilen på den lila tulpanens krona och nyckelpigan på den gulas vänstra blad (de vattnade), småblommorna borta
  const TUL = INSEKTER === 'tulpan', FK = TUL ? TULPAN.lila.uppe : ROSA_K, NK = TUL ? TULPAN.gul.uppe : GULA_K;
  if (TUL) for (const K of [ROSA_K, GULA_K]) { K.m.visible = false; if (K.flik) K.flik.visible = false; }
  FK.m.updateMatrixWorld(true); NK.m.updateMatrixWorld(true);
  const paRosa = TUL ? FK.m.localToWorld(v3(0.004, TH * 0.9, 0.022)) : ROSA_K.m.localToWorld(v3(0, 0.12, 0.022)), paHuvud = fig2varld(HUVUD).add(v3(0, FH * 0.32, 0.022));   // 2 cm framför kortet: lutningen och vingarna går aldrig in i det
  const flyger = FLYG.find(([a, b]) => t >= a && t < b), paHuvudet = t >= FLYG[0][1] && t < FLYG[1][0];
  let fp = paHuvudet ? paHuvud : paRosa, flaxa = 0.12 + 0.32 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 0.35 * t));
  // tulpan: djuren kommer som tack för vattnet (rad 21): fjärilen flyger in uppifrån höger i en mjuk båge och landar på den lila
  const inflyg = TUL && t >= INFLYG[0] && t < INFLYG[1];
  if (inflyg) { const u = (t - INFLYG[0]) / (INFLYG[1] - INFLYG[0]), p0 = paRosa.clone().add(v3(0.55, 0.28, 0.12));
    fp = p0.lerp(paRosa, mjuk(u)); fp.y += 0.06 * Math.sin(Math.PI * u); flaxa = 0.25 + 0.55 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * (t - INFLYG[0]))); }
  if (flyger) { const [a, b] = flyger, u = (t - a) / (b - a), [p0, p1] = flyger === FLYG[0] ? [paRosa, paHuvud] : [paHuvud, paRosa];
    fp = p0.clone().lerp(p1, mjuk(u)); fp.y += 0.12 * Math.sin(Math.PI * u); flaxa = 0.25 + 0.55 * (0.5 - 0.5 * Math.cos(2 * Math.PI * 3 * (t - a))); }
  FJARIL.position.copy(fp); FJARIL.rotation.set(paHuvudet || flyger || inflyg ? -0.25 : FK.m.rotation.x - 0.25, 0, flyger || inflyg ? 0.15 * Math.sin(t * 4) : 0);
  VL.rotation.y = flaxa; VR.rotation.y = -flaxa;   // vingarna fälls fram mot kameran, inte bakåt in i blomkortet (Sanna 28/11 2:42 "butterfly looks clipped": blomman skar av dem)
  FJARIL.scale.setScalar(1 + 0.15 * Math.max(glimt(t, ORD_FJARIL), glimt(t, HEJ_FJARIL)));
  FJARIL.visible = (FK.m.visible && FK.m.rotation.x < 1.5 && (!TUL || t >= INFLYG[1])) || paHuvudet || !!flyger || inflyg;
  // nyckelpigan på de gula blommorna: kryper lite (benen växlar 4 gånger/s) på rad 22b och 26c
  const kryp = Math.max(bump(S('22b') + 0.2, S('22b') + 2.6, t, 0.3), bump(S('26c') + 0.2, S('26c') + 2.0, t, 0.3), TUL ? bump(KRYP_IN[0], KRYP_IN[1], t, 0.15) : 0);
  const ki = TUL ? mjuk((t - KRYP_IN[0]) / (KRYP_IN[1] - KRYP_IN[0])) : 1;   // tulpan: kryper upp ur gräset på bladet
  const kx = 0.014 * Math.sin(Math.min(t - S('22b'), 9) * 0.9) * (t > S('22b') ? 1 : 0);
  NYCKELPIGA.position.copy(TUL ? NK.m.localToWorld(v3(lerp(-0.02, -0.05, ki) + kx * 0.5, lerp(0.008, TH * 0.22, ki), 0.02)) : GULA_K.m.localToWorld(v3(kx, 0.1, 0.02))); NYCKELPIGA.rotation.set(NK.m.rotation.x - 0.5, 0, 0);
  NYCKELPIGA.scale.setScalar(1 + 0.15 * Math.max(glimt(t, ORD_PIGA), glimt(t, HEJ_PIGA))); NYCKELPIGA.visible = NK.m.visible && NK.m.rotation.x < 1.5 && (!TUL || t >= KRYP_IN[0]);
  ritaInsekter(t, kryp > 0.1 ? Math.floor(t * 4) % 2 : 0);
  await ritaMus(t);
  // kannan glider till handen och tillbaka: målet är kannans fot i riggen just nu (KFOT, räknad i ritaMus), lite framför kortet
  const kannaGlid = (a, b, fr, mot, h) => { if (t < a || t >= b || !KFOT) return; const u = mjuk((t - a) / (b - a)), [p0, p1] = fr ? [KFOT, v3(K.x, K.y, K.z)] : [v3(K.x, K.y, K.z), KFOT.clone().add(v3(0, 0, 0.004))];
    K.m.visible = true; K.m.rotation.x = 0; K.m.position.set(lerp(p0.x, p1.x, u), lerp(p0.y, p1.y, u) + h * Math.sin(Math.PI * u), lerp(p0.z, p1.z, u)); };
  kannaGlid(GLIDA[0], GLIDA[1], false, null, 0.08); kannaGlid(SATT_NER[0], SATT_NER[1], true, null, 0.06);
  vattna(t);
  DOF.fokus(KAM.aktiv(t));   // i en glidning tonas fokus och oskärpa från förra vyn (uppslag.js)
  scen.updateMatrixWorld(true);
  // kritan, siffrorna och glimtarnas gnistor i #ov
  let ov = KR.rita(t) + siffror(t);
  const gn = (t0, p, R = 90, n = 4) => KR.glimt(t, t0, p, R, n);
  ov += gn(SLAR_UT.rod, TULPAN.rod.krona) + gn(SLAR_UT.lila, TULPAN.lila.krona);
  for (const fl of ['rod', 'gul', 'lila']) ov += gn(UPP[fl], TULPAN[fl].krona, 110, 5);
  SOLEN.updateMatrixWorld(true); const solp = SOLEN.getWorldPosition(v3());
  ov += gn(S('07') + 0.3, solp, 130, 5) + gn(S('20b') + 0.2, solp, 130, 5);
  if (t > sk0 && t < S('19')) { const [x, y] = skarm(TULPAN.lila.kronaH); ov += gnistor(x, y, 110, (t - sk0) % 1.2, 4); }
  ov += ['rod', 'gul', 'lila'].map((fl, i) => gn(S('20b') + 1.1 + i * 0.15, TULPAN[fl].krona) + gn(HEJ_BLOMMOR + i * 0.12, TULPAN[fl].krona)).join('');
  ov += gn(ORD_FJARIL, FJARIL.position, 70) + gn(HEJ_FJARIL, FJARIL.position, 70) + gn(ORD_PIGA, NYCKELPIGA.position, 60) + gn(HEJ_PIGA, NYCKELPIGA.position, 60);
  const bop = BOET.m.localToWorld(v3(0, 0.045, 0.005)); ov += gn(ORD_BO, bop, 110, 5) + gn(HEJ_BO, bop, 110, 5);
  // äggen glimtar ett i taget (rad 24c): ett mjukt ljus och små gnistor på varje ägg
  AGG.forEach((a, i) => { if (t < a || t > a + 1.0) return; const p = BOET.m.localToWorld(v3((-0.25 + 0.25 * i) * 0.085 * 404 / 293, 0.085 * 0.72, 0.006)), [x, y] = skarm(p), k = bump(a, a + 0.9, t, 0.25);
    ov += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(40 * k).toFixed(1)}" fill="#FFF" opacity="${(0.35 * k).toFixed(2)}"/>` + gnistor(x, y, 60, t - a, 3); });
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: storyboardens vyer, glid mellan närliggande vyer, klipp när platsen byts ----
satt(PARM[1]); scen.updateMatrixWorld(true);
// halvbilden vid blommorna (musen till höger, x 0,64): vyns vanliga förskjutning åt höger visade bokens kant, pärmen och bordet i bildens
// högra kant (Bokkollen: boken fyller bilden). Där står kameran i stället lite till vänster om musen, med den lila tulpanen i bild.
{ const halv = VY.halv; VY.halv = g => g.x > 0.5 ? [g.clone().add(v3(-0.06, 0.24, 0.84)), g.clone().add(v3(-0.05, 0.14, -0.05)), 30] : halv(g); }
// samma för vinkningen där (hejda visade bokens hörn och bordet uppe till höger), och närbilden (rad 25) lite längre bort, så att den lila
// med fjärilen står hel bredvid musen (förut avskuren uppe i hörnet). Fjärilens närbild (rad 22) var musen halvt i kanten: nu något bredare med den lila, fjärilen
// och hela musen, som ser den (kawaii på "fjäril").
{ const hejda = VY.hejda, nara = VY.nara, B = g => g.x > 0.5;
  VY.hejda = g => B(g) ? [g.clone().add(v3(-0.24, 0.28, 0.8)), g.clone().add(v3(-0.2, 0.15, -0.1)), 32] : hejda(g);
  VY.nara = g => B(g) ? [g.clone().add(v3(0, 0.22, 0.62)), g.clone().add(v3(-0.02, 0.17, 0)), 30] : nara(g);
  if (INSEKTER === 'tulpan') VY.fjaril = () => [v3(0.52, 0.4, 0.88), v3(0.52, 0.21, 0.06), 26]; }
const KAM = kamera(cam, VY, { lyft: () => 0.06, blur: n => /nara|rita|nyckelpiga|fjaril/.test(n) ? 0.008 : /halv|kanna|bo|hejda|insekter/.test(n) ? 0.006 : 0.003 }), { vy, glid } = KAM;
// 05 klipps när den gula reser sig (se slingan). 21 glider med musen till blommorna (GA[3]), som rad 13.
const GLID = { '03': 1.4, '05b': 1.0, '06': 1.0, '07': 1.1, '07b': 1.0, '08': 0.9, '08b': 0.9, '09': 0.9, '11': 0.8, '12': 0.8, '14': 0.8, '16': 0.9, '17': 1.0,
  '20': 1.0, '20b': 1.1, '21': 1.8, '24b': 0.8, '26': 0.8 };
const gPos = n => v3(MUSPOS[n][0], SIDA, MUSPOS[n][1]);
// zoomen (Sanna 28/11, alla bokavsnitten: "some zoom effects"): en lugn push in mot vyns mål på de viktiga reaktionerna, 2,5 s med mjuk
// start och slut, sedan en svag drift. Läggs in i slingan, så att nästa glidning startar där pushen slutade (förut ändrades 20b efteråt
// och glidningen till rad 21 startade från det gamla läget: ett hopp). [tid, avståndet ×]
// ("Tack, kritan!", rad 11, är redan en närbild där musen fyller 85 % av höjden: en push skar av öronen, så den lugna drift den har räcker)
const ZOOM = { '18': [S('18') + 0.3, 0.9],                  // "Ja, den lila!" (den törstiga hittad)
  '12': [FOTDROPPAR[2] + 0.35, 0.88],                         // "Oj! Vatten på fötterna!"
  '20b': [S('20b') + GLID['20b'], 0.86],                     // solen (Sanna 28/11 2:32 "slight zoom effect camera")
  '23': [FLYG[0][1], 0.88],                                  // fjärilen landar på huvudet
  '24c': [S('24c'), 0.94] };   // boet är redan nära: mer skar av fågelns huvud                                 // de tre små äggen
const narmare = (l, k) => [l[0], l[1] * k, l[4] + (l[2] - l[4]) * k, l[3], l[4]];
function tryck(t, k, r) {   // pushen hinner klart före nästa rad (nästa vy kan börja där)
  const V = KAM.VYER, f = V.at(-1), d = Math.min(2.5, r.s + r.d - t - 0.05);
  if (t - f.t < 0.05) { f.till = narmare(f.fran, k); f.rorelse = 'glid'; }   // vyn börjar med pushen
  else { f.till = f.fran; V.push({ ...f, t, till: narmare(f.fran, k), rorelse: 'glid', fovTill: undefined }); }   // står still till ögonblicket
  const z = V.at(-1); V.push({ ...z, t: t + d, fran: z.till, till: [z.till[0] + 0.4, z.till[1] * 0.985, z.till[2], z.till[3], z.till[4]], rorelse: 'push' });
}
let forra = '';
for (const r of RAD) {
  // nyckeln: bara vyer som följer musen (halv, nara, hejda) byts när musen flyttar; annars startade samma vy om (ryck i pushen)
  const namn = r.st.vy === 'in' ? 'bred' : r.st.vy, g = gPos(INSEKTER === 'tulpan' && r.s >= S('26b') && r.st.pos === 'start' ? 'blommor' : r.st.pos), key = namn + (KAM.VY[namn].length ? r.st.pos : '');
  if (r.id === '01') { KAM.oppning(r.s, S('02') + 0.9, 'bred'); forra = 'bred'; continue; }
  if (r.id === '02') continue;
  if (r.id === '05') { vy(GUL_UPP - 0.05, 'gul-nara', g); forra = key; continue; }   // fyllningen ses uppifrån, klipp när kortet reser sig
  if (r.id === '24') { vy(r.s + 1.9, 'trad', g); forra = 'trad'; continue; }   // halvbilden från 23b står kvar: musen tittar upp på "Titta upp i trädet", klipp till trädet före "Vad finns där?"
  if (r.id === '24b') { glid(r.s, GLID[r.id], namn, g); vy(r.s + 1.6, 'nara', g); forra = 'nara-bo'; continue; }   // musens kawaii-reaktion på boet
  if (r.id === '28') { KAM.slutet(r.s, insida); continue; }   // ut ur boken, pärmen slår igen, kameran åker upp mot medaljongen, kritirisen sluter sig (Sanna 28/11)
  if (r.id === '13') { vy(r.s, 'halv', gPos('start')); glid(GA[0][0], GA[0][1] - GA[0][0], 'halv', gPos('rod')); forra = 'halvrod'; continue; }   // följer musen till den röda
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
const musVol = f => { const L = MUS_LUFS[f.split('/').pop()]; return L == null ? 1.5 : 2.5 * 10 ** ((-18.4 - 3 - L) / 20); };
const VOL = f => /mus-|oj-oj|ooh/.test(f) ? musVol(f) : /regn-droppar-1-stark/.test(f) ? 2.0 : /(glitter|glimt)/.test(f) ? 0.85 : /tindra/.test(f) ? 0.6 : /prassel-tyg/.test(f) ? 0.9
  : /(pop|swoosh|hopp-mjuk|landa-mjuk)/.test(f) ? 0.7 : /regn-droppar|fagel-pip/.test(f) ? 0.5 : /droppar/.test(f) ? 0.8 : 1.0;
// mattan: kopian +22,8 dB (−26,8 LUFS som 062:s skogsljud), vol 0,4 ger pauser runt −42 LUFS
starta(RD, planK, bildruta, { rost: 'varen-i-boken', vol: VOL, matta: ['fagelkvitter/fagelkvitter-1-stark', 0.4], RIT: KR.RIT,
  extra: [...VATTENLJUD, ...STEGLJUD, ...[0.5, 1.0].map((k, i) => ({ t: KLAPP + 1.0 + k, fil: `assets/ljud/effekter/klapp/klapp-${2 - i}.m4a`, vol: 1.0 }))] });   // riggens andra och tredje klapp
