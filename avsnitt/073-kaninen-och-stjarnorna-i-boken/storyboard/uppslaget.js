// 073 Kaninen och stjärnorna i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (../scener/boken/boken.js) läser samma bok,
// kort, koordinater och vyer här. Motorn ligger i produktion/three-rum/popupbok/uppslag.js.
// Vinteruppslaget från 064 på kvällen: mörkblå himmel i kod (aldrig svart), snöiga kullar (064:s kulleSno), det kala snöiga trädet
// till höger (064:s kaltTrad), en sten till vänster och stubben i mitten. Månen, stjärnorna och täcket är kritans tre teckningar.
// Spåren i snön ritas i kod på tre egna ark ovanpå marken.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, ruta, bredareC, mark, kortmotor, PARM, urklipp, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { kulleSno } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

export const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
export const BOK = 1.3;
// Fix 6 (2026-12-05): kvällen mysig och mättad, inte platt grå: himlen ljusare mot horisonten, ett varmt sken runt månen, månljusa kanter på
// kullarna, en månljuspöl på snön, blåare kullar och snö med synliga kritstreck, blå kontaktskuggor, månen 1,3 × större. Det gamla utseendet
// ligger bakom ?prov=gammal (format/kritans-bok.md). ?parm=guld: månen som gul siluett på pärmen i stället för färgbilden (prov).
const Q = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
export const NY = (Q.get('prov') || '') !== 'gammal', PARM_GULD = Q.get('parm') === 'guld';
// kritans tre teckningar: urklipp (.png) med kontur (-kontur.json)
// månen med ansikte (Sanna 2026-12-04 "moon have face too", kod/ansikten.py)
export const MANE = RQ + 'manen/cut/manen-ansikte', STJARNA = RQ + 'stjarna-gul/cut/stjarna-gul', TACKE = RQ + 'tacket/cut/tacket';
// kritans teckning 4 (Sanna 2026-12-05): fågelboet uppe i trädet på den högra grenen ("fågelbo should be up in tree", Fix 2), och hålet i
// stammen där ekorren sover (syns hela tiden, ekorrens ansikte tittar ut när den kröp in). BOTRAD: boets fot i trädkortets ram (x, y), på
// snön ovanpå grenen vid u 0,6 (064:s trad.js sittplats(1, 1): px 588, 428 i 800 × 1000 → kortet 0,592 × 0,74). BOPOS: [x, z] i världen.
export const BO = RQ + 'fagelbo/cut/fagelbo', BOH = 0.07, BOTRAD = [0.139, 0.415], HAL = { dx: 0.0, upp: 0.15, w: 0.085, h: 0.105 };
export const MAN = { x: -0.46, upp: 0.96, h: NY ? 0.44 : 0.34 };                      // månen på himlen, högt upp till vänster (Fix 6: 1,3 × större)
export const STJ = [[-0.04, 1.1], [0.26, 0.97], [0.52, 1.12]], STJH = 0.13;             // stjärnorna (den första ritar kritan)
export const FALLBANA = [[0.52, 1.12], [1.0, 0.68]];                                     // stjärnfallet: den tredje stjärnan lossnar och faller snett ner till höger, bakom kullen (Sanna 2026-12-05 "make it one of the three")
export const STUBBE = [0.0, 0.0, 0.2], STEN = [-0.56, -0.02, 0.11], TRAD = [0.62, -0.2, 0.74];   // [x, z, höjd]. Stubben 0,15 → 0,2 (Fix 8, Sanna 2026-12-06 "make stubbe larger")
export const BOPOS = [TRAD[0] + BOTRAD[0], TRAD[1]], BOUPP = BOTRAD[1];   // boet i världen: [x, z] och höjden över sidan
// täcket: ritas stående bredvid kaninen, glider sedan över den. Fix 6: längre fram på fri snö mellan fågelns och kaninens spår, och vyn
// 'tacke' högre, så att stubben står ovanför konturen i bild (regel 8: förut gick konturen över stubben)
export const TACKPOS = [-0.095, 0.42], TACKH = 0.1;
export const KANTACKE = '/assets/karaktarer/kaninen-kanel/tacke/kanin-tacke.png', KANLIGG = '/assets/karaktarer/kaninen-kanel/tacke/kanin-ligger.png', TACKEH = 0.2;
// Sanna 2026-12-04 "match bunny laying down before and after cover, same position": kanin-ligger.png är samma Flow-bild utan täcket,
// urklippt i samma ruta, så att bilderna byts utan hopp (samma höjd TACKEH, samma plats PLATS.ligg)   // liggande kaninen, och under täcket (Flow, Sanna 2026-12-04)
export const FH = 0.34, PLATS = { bakom: [0.0, -0.07], stubbe: [0.2, 0.1], ligg: [0.22, 0.12] };   // figuren: höjden (topp till fot) och platserna
export const FAGEL = { gomd: [-0.6, -0.05], fram: [-0.42, 0.05] }, EKORRE = { gomd: [0.63, -0.27], fram: [0.5, -0.1] };   // Fix 4: helt gömda bakom stenens och stammens mitt
// spåren: [från, till] på sidan (x, z), främre kanten mot stenen, trädet och stubben
export const SPAR = { fagel: [[-0.2, 0.56], [-0.45, 0.07]], ekorre: [[0.38, 0.56], [0.52, -0.06]], kanin: [[0.06, 0.6], [0.12, 0.13]] };
export const MW = 2.26 * BOK, MD = 1.5 * BOK;   // markarket i världen

// beskär en bild med en annan bilds synliga ruta (framkanten får samma storlek och plats som hela boet)
function trimSom(i, som) { const r = ruta(som), c = duk(r.w, r.h); c.getContext('2d').drawImage(i, -r.ox, -r.oy); return c; }
// kvällshimlen: Flow-himlen färgad mörkblå uppifrån och ljusare mot horisonten (mysig, inte läskig)
function kvallHimmel(i) {
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  const g = x.createLinearGradient(0, 0, 0, i.height);
  if (NY) { g.addColorStop(0, '#1C2E6E'); g.addColorStop(0.35, '#26408A'); g.addColorStop(0.58, '#3A5FB0'); g.addColorStop(0.76, '#6E90D4'); g.addColorStop(1, '#9DB6E6'); }   // Fix 6: mättad blå, ljusare mot horisonten
  else { g.addColorStop(0, '#24386E'); g.addColorStop(0.6, '#3A5795'); g.addColorStop(1, '#6A84BC'); }
  x.globalCompositeOperation = 'color'; x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = NY ? 0.75 : 0.55; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(i, 0, 0);   // inom bildens alfa (Bokkollen 8)
  return c;
}
// kvällston på ett urklipp: blåare och mörkare (k 0 dag, 1 kväll), alltid klippt till urklippets alfa
export function kvall(i, k = 1, farg = NY ? '#4D6BC6' : '#5D73A8') {   // Fix 6: mättad blå i stället för gråviolett
  const c = duk(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.5 * k; x.fillStyle = farg; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(i, 0, 0);
  return c;
}
// Fix 6: månljus kant på kullarna: ett ljust band längs bildens överkant (alfan minus samma alfa flyttad d px ner), mjukt, inom urklippets alfa
function maneKant(i, d = 26, farg = '#E4EDFF', a = 0.85) {
  const c = duk(i.width, i.height), x = c.getContext('2d'), b = duk(i.width, i.height), y = b.getContext('2d');
  y.drawImage(i, 0, 0); y.globalCompositeOperation = 'destination-out'; y.drawImage(i, 0, d);
  y.globalCompositeOperation = 'source-in'; y.fillStyle = farg; y.fillRect(0, 0, b.width, b.height);
  x.drawImage(i, 0, 0); x.globalAlpha = a; x.filter = `blur(${Math.round(d / 3)}px)`; x.globalCompositeOperation = 'screen'; x.drawImage(b, 0, d * 0.25);
  x.filter = 'none'; x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0);   // inom bildens alfa (Bokkollen 8)
  return c;
}
// spåren: ett ark lika stort som marken per spår, fotavtrycken i snön (ljusblå med vit vall, som 064:s fotspår)
const PX = 900 / MW;   // px per världsenhet
const SK = 3;   // Fix 6 (A1): spårens dukar ritas 3× tätare och avtryckens kant är skarp (vallen runt är kvar mjuk), så att de syns tydligt i närbilderna (koordinaterna är kvar i PX)
const tillPx = ([x, z]) => [(x + MW / 2) * PX, (z + MD / 2) * PX];
function avtryck(q, cx, cy, rx, ry, rot, vall = true) {   // vall: bara den vita vallen (ritas först för alla avtryck, så att grannens vall inte täcker tårna, Fix 6)
  q.save(); q.translate(cx, cy); q.rotate(rot);
  if (vall) { q.filter = `blur(${1.5 * SK}px)`; q.fillStyle = 'rgba(255,255,255,0.9)'; q.beginPath(); q.ellipse(0, 0, rx + 2.2, ry + 2.2, 0, 0, 7); q.fill(); q.restore(); return; }
  q.filter = 'blur(0.8px)'; q.fillStyle = '#6E8CC4'; q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 7); q.fill();
  q.filter = `blur(${0.5 * SK}px)`; q.fillStyle = '#A7BEE2'; q.beginPath(); q.ellipse(0.6, 0.6, rx * 0.6, ry * 0.6, 0, 0, 7); q.fill(); q.restore();
}
// spårens avtryck i px på markarket: grupper (ett steg/ett hopp) med [cx, cy, rx, ry, rot] per avtryck, lang: kaninens bakfötter
export function sparTryck(typ) {
  const [a, b] = SPAR[typ].map(tillPx), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  const rot = Math.atan2(uy, ux) + Math.PI / 2, punkt = (s, n) => [a[0] + ux * s + nx * n, a[1] + uy * s + ny * n], G = [];
  if (typ === 'fagel') for (let s = 4, i = 0; s < len - 4; s += 11, i++) {   // små pilar: tre tår framåt, varannan åt sidan
    const [cx, cy] = punkt(s, i % 2 ? 3.2 : -3.2);
    G.push({ p: [-0.55, 0, 0.55].map(v => { const r2 = rot + v; return [cx - Math.sin(r2) * 2.6, cy + Math.cos(r2) * 2.6, 0.9, 3.0, r2]; }) });
  }
  if (typ === 'ekorre') for (let s = 6; s < len - 6; s += 30) {   // hopp-par: två små fram, två längre bak
    const p = []; for (const n of [-3, 3]) { const [fx, fy] = punkt(s + 7, n * 0.8); p.push([fx, fy, 1.6, 1.9, rot]); const [bx, by] = punkt(s, n * 1.4); p.push([bx, by, 2.0, 3.6, rot]); }
    G.push({ p });
  }
  if (typ === 'kanin') for (let s = 6; s < len - 8; s += 36) {     // kaninen: två långa bak, två små fram
    G.push({ lang: true, p: [-3.6, 3.6].map(n => { const [bx, by] = punkt(s, n); return [bx, by, 2.4, 6.2, rot]; }) });
    const [f1x, f1y] = punkt(s + 13, 0.6), [f2x, f2y] = punkt(s + 18, -0.6); G.push({ lang: false, p: [[f1x, f1y, 1.9, 2.3, rot], [f2x, f2y, 1.9, 2.3, rot]] });
  }
  return G;
}
export function sparDuk(typ) {
  const c = duk(Math.round(MW * PX * SK), Math.round(MD * PX * SK)), q = c.getContext('2d'); q.scale(SK, SK);
  const G = sparTryck(typ); for (const v of [true, false]) for (const g of G) for (const a of g.p) avtryck(q, ...a, v);
  return c;
}
// spårens ljus (Fix 4, Sanna 2026-12-05 "highlight more what spår look like"): ett ark ovanpå spåren där avtrycken lyser upp ett steg i taget.
// rita(styrka per spår och grupp): varm gloria runt steget och avtrycket i en mörkare blå, så att formen syns
export function sparLjus() {
  const c = duk(Math.round(MW * PX * SK), Math.round(MD * PX * SK)), q = c.getContext('2d'), T = tex(c), G = Object.fromEntries(Object.keys(SPAR).map(n => [n, sparTryck(n)]));
  let forra = '';
  function rita(f) {   // f(typ, i, grupp) → 0..1
    const v = []; for (const [n, gs] of Object.entries(G)) gs.forEach((g, i) => { const k = Math.round(20 * f(n, i, g)) / 20; if (k > 0) v.push([g, k]); });
    const nyckel = v.map(([g, k]) => g.p[0][0].toFixed(0) + k).join(); if (nyckel === forra) return; forra = nyckel;
    q.setTransform(SK, 0, 0, SK, 0, 0); q.clearRect(0, 0, c.width, c.height);
    for (const [g, k] of v) {
      const xs = g.p.map(p => p[0]), ys = g.p.map(p => p[1]), cx = xs.reduce((a, b) => a + b) / xs.length, cy = ys.reduce((a, b) => a + b) / ys.length;
      const r = 6 + Math.max(...g.p.map(p => Math.hypot(p[0] - cx, p[1] - cy) + p[3])), h = q.createRadialGradient(cx, cy, 0, cx, cy, r * 1.5);
      h.addColorStop(0, `rgba(255,232,160,${0.75 * k})`); h.addColorStop(0.6, `rgba(255,232,160,${0.35 * k})`); h.addColorStop(1, 'rgba(255,232,160,0)');
      q.fillStyle = h; q.beginPath(); q.arc(cx, cy, r * 1.5, 0, 7); q.fill();
      q.globalAlpha = k; for (const [x, y, rx, ry, rot] of g.p) { q.save(); q.translate(x, y); q.rotate(rot); q.filter = 'blur(0.8px)'; q.fillStyle = '#4F6FAE';
        q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 7); q.fill(); q.restore(); } q.globalAlpha = 1;
    }
    T.needsUpdate = true;
  }
  return { T, rita, G };
}

// ekorren (Fix 4, Sanna 2026-12-05 "polish ekorre rig"): den riggade ekorren från sidan (karaktarer/ekorren/premium, ABC E) i stället för
// den platta orange. Delarna ritas på en duk varje bildruta: svans, bortre fot och tass bakom kroppen, närmaste fot och arm framför, ögat
// och munnen i kod (mått från abc-e-recept-3). Lederna i 1024-rutan (ekorre-rigg.json). Tittar åt vänster: huvudet kommer först bakom stammen.
const EK = '/assets/karaktarer/ekorren/premium/cut/ekorre-', EKX = 50, EKY = 50, EKW = 930, EKH = 925;   // dukens ruta i 1024-rutan
const EKLED = { tail: [690, 740], 'fot-bak': [302, 879], 'tass-bak': [210, 588], fot: [470, 880], arm: [380, 600] };
export const EKORRE_H = 0.138, EKORRE_FOT = 0.003;   // kortets höjd (figuren 871 px ≈ den gamla 0,13) och dukens marginal under fötterna
function ekogat(q, x, y, sover) {
  if (sover) { q.strokeStyle = '#3B2A22'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); q.moveTo(x - 15, y - 2); q.quadraticCurveTo(x, y + 12, x + 15, y - 2); q.stroke(); return; }
  q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, 15, 18, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 5, y - 7, 5, 0, 7); q.fill();
}
export async function ekorreRigg() {
  const N = ['body', 'tail', 'fot-bak', 'tass-bak', 'fot', 'arm'], I = Object.fromEntries(N.map((n, i) => [n, null]));
  await Promise.all(N.map(async n => I[n] = await bild(EK + n + '.png')));
  const c = duk(EKW, EKH), q = c.getContext('2d'), T = tex(c); let forra = '';
  const del = (n, v) => { const [px, py] = EKLED[n]; q.save(); q.translate(px, py); q.rotate(v * Math.PI / 180); q.translate(-px, -py); q.drawImage(I[n], 0, 0); q.restore(); };
  function rita({ svans = 0, tass = 0, fot = 0, blink = false, glad = 0 } = {}) {
    const k = [svans, tass, fot].map(v => v.toFixed(1)).join() + blink + glad.toFixed(1); if (k === forra) return; forra = k;
    q.setTransform(1, 0, 0, 1, -EKX, -EKY); q.clearRect(EKX, EKY, EKW, EKH);
    del('tail', svans); del('fot-bak', fot); del('tass-bak', tass); q.drawImage(I.body, 0, 0); del('fot', fot); del('arm', tass);
    if (blink) { q.strokeStyle = '#3B2A22'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); q.moveTo(224, 386); q.quadraticCurveTo(239, 396, 254, 386); q.stroke(); }
    else ekogat(q, 239, 384, false);
    q.strokeStyle = '#5A2E14'; q.lineWidth = 6 + 2 * glad; q.lineCap = 'round'; q.beginPath(); q.moveTo(106, 447); q.quadraticCurveTo(110, 458 + 4 * glad, 119, 461 + 3 * glad); q.quadraticCurveTo(135, 466 + 4 * glad, 151, 455); q.stroke();
    T.needsUpdate = true;
  }
  // huvudet som tittar ut ur hålet: ekorrens eget huvud ur kroppen (öronen till hakan), vaket och sovande
  const huvud = sover => { const h = duk(300, 330), x = h.getContext('2d'); x.drawImage(I.body, -88, -172); x.translate(-88, -172); ekogat(x, 239, 384, sover); return h; };
  rita(); return { T, rita, huvud };
}

export async function byggUppslaget(scen) {
  const [HIMMEL_I, KBAK_I, KFRAM_I, STEN_I, STUBBE_I] = await Promise.all([P + 'himmel.png', P + 'kulle-bak.png', P + 'kulle-fram.png',
    B + 'skogen-saker/sten.png', RQ + 'stubbe/cut/stubbe.png'].map(bild));
  const [MANE_I, STJ_I, TACKE_I, FAGEL_I] = await Promise.all([MANE + '.png', STJARNA + '.png', TACKE + '.png',
    RQ + 'smafaglar/cut/fagel-rod-hel-oga.png'].map(bild));
  const EKRIG = await ekorreRigg(), HUVUD_V = EKRIG.huvud(false), HUVUD_S = EKRIG.huvud(true);   // huvudet i hålet: kod/ansikten.py   // med ögon (Sanna 2026-12-04 "animals need eyes")
  // skrivbordet och boken: mörkblå kvällspärm med månen i siluett
  skrivbord(scen);
  // Fix 6: månen i färg på pärmen (klistermärke), förut en mörkblå siluett som såg ut som ett svart hål i medaljongen; ?parm=guld: gul siluett
  const PARMBILD = !NY ? MANE_I : PARM_GULD ? (() => { const t = trim(MANE_I), c = duk(t.width, t.height), q = c.getContext('2d');
    kritYta(q, c.width, c.height, '#F0C24A', '#F9DC80', '#D8A535', 0.6); q.globalCompositeOperation = 'destination-in'; q.drawImage(t, 0, 0); return c; })() : MANE_I;
  const { insida, satt } = await skapaBok(scen, { farg: '#2E4A86', figur: PARMBILD, fargbild: NY, doodles: true, oppna: PARM, storlek: BOK });
  const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: NY ? ['40,64,140', 0.42, 0.18] : ['30,40,70', 0.36, 0.14], mjuk: true });   // Fix 6: blå kontaktskuggor
  // längst bak: de snöiga kullarna i kvällston. På pärmens insida: kvällshimlen, månen och stjärnorna
  const kulle = (i, k) => { const c = kvall(i, k); return NY ? maneKant(c) : c; };   // Fix 6: månljusa kanter
  const BAK = [kort(tex(kulle(bredareC(kulleSno(KBAK_I, 1), 5.2 * BOK), 0.9)), 2.15 / 5.2, 0, -0.6), kort(tex(kulle(bredareC(kulleSno(KFRAM_I, 1), 6.2 * BOK), 0.7)), 1.95 / 6.2, 0.05, -0.47)];
  BAK.forEach(k => k.m.receiveShadow = false);
  pa(tex(bredareC(kvallHimmel(HIMMEL_I), 1.5)), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK);
  const MANEN = pa(tex(trim(MANE_I)), MAN.h, MAN.x, MAN.upp, 0.012), MANE_R = ruta(MANE_I);
  // Fix 6: ett mjukt varmt sken runt månen (scenen tänder det med månen). Ingen djupyta (alfan under 0,5), så skärpedjupet ritar ingen ruta
  const HALO = NY ? (() => { const c = duk(512, 512), q = c.getContext('2d'), g = q.createRadialGradient(256, 256, 0, 256, 256, 256);
    for (let i = 0; i <= 20; i++) g.addColorStop(i / 20, `rgba(250,218,145,${(0.9 * (1 - i / 20) ** 2.6).toFixed(4)})`);   // Fix 11: tonar ut mjukt, förut syntes skenets kant som en ring
    q.fillStyle = g; q.fillRect(0, 0, 512, 512); const T = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(MAN.h * 2.7, MAN.h * 2.7),
      new THREE.MeshBasicMaterial({ map: T, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.customDepthMaterial = djup(T); m.rotation.x = Math.PI / 2; m.position.set(MAN.x, -0.008, MAN.upp); insida.add(m); return m; })() : null;
  const STJT = tex(trim(STJ_I)), STJARNOR = STJ.map(([x, y], i) => pa(STJT, STJH, x, y, 0.014 + 0.002 * i)), STJ_R = ruta(STJ_I);
  const FALLSTJ = pa(STJT, STJH, ...FALLBANA[0], 0.016);   // stjärnan som faller (scenen flyttar den)
  // marken: snö i månljus (ljus 0: blå kväll, 1: månsken). Scenen tonar mellan dem
  // Fix 6: blåare snö med synliga kritstreck, och i månskenet en ljus pöl runt stubben och kaninen
  const pol = (x, Wc, D) => { const cx = (0.05 + MW / 2) / MW * Wc, cy = (0.12 + MD / 2) / MD * D; x.save(); x.translate(cx, cy); x.scale(1.7, 1);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 300); g.addColorStop(0, 'rgba(255,250,232,0.55)'); g.addColorStop(0.55, 'rgba(250,248,236,0.25)'); g.addColorStop(1, 'rgba(245,245,240,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, 300, 0, 7); x.fill(); x.restore(); };
  const MARK = (NY ? [mark('#8EA7DC', '#A8BEEB', '#7089C8'), mark('#CBDAF5', '#EEF4FE', '#9DB4E3', pol)] : [mark('#9FB2D4', '#B4C4E0', '#8799C0'), mark('#E4ECF8', '#F7FAFF', '#C6D4EC')]).map(tex);
  const MARKEN = platt(MARK[0], MW, 0, 0.0, MD, SIDA + 0.0004);
  const SPAREN = Object.fromEntries(Object.keys(SPAR).map(n => [n, platt(tex(sparDuk(n)), MW, 0, 0.0, MD, SIDA + 0.0008)]));
  Object.values(SPAREN).forEach(m => { m.material.transparent = true; m.material.alphaTest = 0.02; m.material.depthWrite = false; m.renderOrder = 1; });
  const SPARLJUS = sparLjus(), LJUSARK = platt(SPARLJUS.T, MW, 0, 0.0, MD, SIDA + 0.0011);
  Object.assign(LJUSARK.material, { transparent: true, alphaTest: 0.01, depthWrite: false }); LJUSARK.renderOrder = 2; LJUSARK.receiveShadow = false;
  // korten: trädet (snöigt, kväll), stenen, stubben, och statisterna gömda bakom stenen och stammen
  const TRADET = kort(tex(kvall(kaltTrad({ sno: 1 }), 0.6)), TRAD[2], TRAD[0], TRAD[1]);
  const STENEN = kort(tex(kvall(trim(STEN_I), 0.5)), STEN[2], STEN[0], STEN[1]);
  const STUBBEN = kort(tex(kvall(trim(STUBBE_I), 0.4)), STUBBE[2], STUBBE[0], STUBBE[1]);
  const FAGELN = kort(tex(trim(FAGEL_I)), 0.075, ...FAGEL.gomd, { flik: false });
  const EKORREN = kort(EKRIG.T, EKORRE_H, ...EKORRE.gomd, { flik: false, y: SIDA - EKORRE_FOT });
  EKORREN.m.castShadow = false;   // skuggan blev en mörk fläck på stammen bakom ekorren
  const TACKET = kort(tex(trim(TACKE_I)), TACKH, ...TACKPOS, { flik: false }), TACKE_R = ruta(TACKE_I);
  // boet i två plan på trädkortet (följer det när det fälls upp och ner): hela boet bakom fågeln, framkanten (fagelbo-fram.png, samma ruta)
  // framför, så att fågeln sitter I boet. Fågeln (ett eget kort) läggs mellan dem, 0,0045 framför trädet
  const [BO_I, BOF_I] = await Promise.all([BO + '.png', BO + '-fram.png'].map(bild)), BO_R = ruta(BO_I);
  const paTrad = (T, h, z) => { const w = h * T.image.width / T.image.height, g = new THREE.PlaneGeometry(w, h); g.translate(0, h / 2, 0);
    const m = new THREE.Mesh(g, urklipp(T)); m.position.set(BOTRAD[0], BOTRAD[1], z); TRADET.m.add(m); return m; };
  const BOET = paTrad(tex(trim(BO_I)), BOH, 0.003), BOFRAM = paTrad(tex(trimSom(BOF_I, BO_I)), BOH, 0.006);
  // hålet i stammen: ett mörkt ovalt hål med ljusare kant, på trädkortet. huvud: ekorrens huvud tittar upp över hålets nederkant, två tassar på kanten
  // Fix 6: ekorren sitter I hålet: huvudet klipps till hålets öppning, hålets mörker faller över öronen, hålets nedre kant (läppen) ligger
  // framför halsen och de två tassarna vilar på läppen. Ansiktet (öga, nos, mun) ovanför läppen (förut satt den framför stammen)
  // huvudet utan den vita klistermärkeskanten (Fix 6): ljusa pixlar inom 30 px (källbildens skala) från det genomskinliga tas bort, så att kanten inte syns
  // som en vit båge inne i det mörka hålet (ögats glans ligger längre in och blir kvar)
  const utanKant = h => { const c = duk(h.width, h.height), q = c.getContext('2d'); q.drawImage(h, 0, 0); const W = c.width, H = c.height, d = q.getImageData(0, 0, W, H), a = d.data;
    let m = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) m[i] = a[i * 4 + 3] < 40 ? 1 : 0;
    for (let k = 0; k < 30; k++) { const n = m.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (m[i]) continue;
      if ((x && m[i - 1]) || (x < W - 1 && m[i + 1]) || (y && m[i - W]) || (y < H - 1 && m[i + W])) n[i] = 2; } m = n; }
    for (let i = 0; i < W * H; i++) if (m[i] === 2) { const r = a[i * 4], g = a[i * 4 + 1], b = a[i * 4 + 2], lo = Math.min(r, g, b); if (lo > 190 && Math.max(r, g, b) - lo < 22) a[i * 4 + 3] = 0; }   // bara neutral vit/grå (kanten), inte den krämfärgade nosen
    q.putImageData(d, 0, 0); return c; };
  const halDuk = huvud => { const c = duk(128, 160), q = c.getContext('2d'), E = (x, y, rx, ry) => { q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); };
    q.fillStyle = '#6B4A2E'; E(64, 70, 54, 66); q.fill();
    q.fillStyle = '#2B1D14'; E(64, 72, 44, 56); q.fill();
    if (huvud) { const s = 0.3; q.save(); E(64, 72, 44, 56); q.clip();
      q.drawImage(utanKant(huvud), 33, 6, huvud.width * s, huvud.height * s);   // ögat på (78, 70), nosen på (44, 94) ovanför läppen
      const g = q.createLinearGradient(0, 14, 0, 62); g.addColorStop(0, 'rgba(24,14,8,0.8)'); g.addColorStop(1, 'rgba(24,14,8,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 160);
      q.restore();
      q.save(); E(64, 70, 54, 66); q.clip(); q.beginPath(); q.ellipse(64, 70, 54, 66, 0, 0, 7); q.ellipse(64, 62, 44, 54, 0, 0, 7); q.fillStyle = '#6B4A2E'; q.fill('evenodd');
      q.strokeStyle = 'rgba(40,26,16,0.6)'; q.lineWidth = 2.5; q.beginPath(); q.ellipse(64, 62, 44, 54, 0, 0.15 * Math.PI, 0.85 * Math.PI); q.stroke(); q.restore();
      for (const x of [49, 77]) { q.fillStyle = '#FFFFFF'; E(x, 111, 10.5, 7.5); q.fill(); q.fillStyle = '#E3913F'; E(x, 111, 8, 5.5); q.fill(); } }   // tassarna på hålets kant (läppen 113), under hakan
    return tex(c); };
  const HALT = [halDuk(), halDuk(HUVUD_V), halDuk(HUVUD_S)];   // tomt, vaken, sover
  const HALET = new THREE.Mesh(new THREE.PlaneGeometry(HAL.w, HAL.h), new THREE.MeshLambertMaterial({ map: HALT[0], transparent: true, alphaTest: 0.05 }));
  HALET.position.set(HAL.dx, HAL.upp, 0.002); TRADET.m.add(HALET);

  // ---- vyerna: [kamerans plats, målet, fov], g = figurens plats. bord (den stängda boken) och slut finns i modulen ----
  const pv = m => { scen.updateMatrixWorld(true); return m.getWorldPosition(v3()); };
  const VY = {
    in: () => [v3(0, 0.62, 1.75), v3(0, 0.3, -0.2), 32],
    himmel: () => [v3(0.06, 0.85, 1.3), v3(0.06, 0.8, -0.6), 30],              // hela kvällshimlen, kullarna nedtill (Fix 6: kameran högre, så att kaninens öron är helt under bilden, månen har kvar luften över)
    mane: () => { const s = pv(MANEN); return [v3(s.x + 0.05, s.y - 0.12, s.z + 1.25), s, 30]; },
    kvall: () => [v3(-0.02, 0.7, 1.58), v3(-0.02, 0.63, -0.4), 32],           // månen och snön (Fix 6: luft över den större månen)
    stubbe: () => [v3(0.04, 0.24, 0.86), v3(0.02, 0.13, -0.02), 30],
    halv: g => [g.clone().add(v3(0.06, 0.26, 0.86)), g.clone().add(v3(0, 0.15, 0)), 30],
    'halv-mane': g => [g.clone().add(v3(-0.2, 0.2, 1.4)), v3(0.0, 0.5, -0.5), 32],   // kaninen nere till höger, hela månen uppe till vänster (Fix 6: månen klipptes av överkanten)
    'halv-himmel': g => [g.clone().add(v3(-0.2, 0.2, 1.4)), v3(0.0, 0.5, -0.5), 32],   // Fix 6: månen, första stjärnan och kaninen med fötterna hela
    stjarna: () => { const s = pv(STJARNOR[0]), m = pv(MANEN), x = (m.x + s.x) / 2; return [v3(x, s.y - 0.1, s.z + 1.1), v3(x, m.y, m.z), 30]; },   // Fix 6: hela den större månen till vänster, stjärnan till höger
    nara: g => [g.clone().add(v3(0.04, 0.27, 0.62)), g.clone().add(v3(0.02, 0.22, 0)), 30],   // grind 6: hela huvudet och öronen med
    ansats: g => [g.clone().add(v3(-0.02, 0.18, 1.05)), g.clone().add(v3(-0.04, 0.13, 0)), 30],   // Fix 6: månens kant och klistermärkena precis ovanför bilden   // Fix 6: halvbild under laddningen före hoppen, kaninen tittar upp
    hopp: g => [g.clone().add(v3(-0.2, 0.2, 1.6)), v3(0.0, 0.5, -0.5), 30],   // Fix 6: smalare (fov 30) och lite åt vänster, så att pärmens kant inte syns till höger        // kaninen nere med fötterna, stjärnorna uppe med luft över (Sanna 2026-12-05 "stjärnor behöver synas och inte clipped")
    rakna: () => { const s = pv(STJARNOR[1]); return [v3(-0.06, s.y - 0.1, s.z + 1.7), v3(-0.06, s.y + 0.02, s.z), 30]; },   // månen och de tre stjärnorna (rad 17b, räkna igen)
    sno: () => [v3(0.02, 0.62, 1.4), v3(0.02, 0.06, 0.15), 32],
    spar: () => [v3(0.03, 0.64, 1.34), v3(0.03, 0.1, 0.2), 32],   // Fix 6: hela kaninens huvud i bild (förut avklippt vid ögonen)
    'spar-fagel': () => [v3(-0.37, 0.36, 0.72), v3(-0.41, 0.03, 0.28), 30],   // grind 6: kaninens fot utanför bild
    sten: () => [v3(-0.46, 0.2, 0.62), v3(-0.5, 0.07, 0.0), 30],
    'spar-fagel-gom': () => [v3(-0.36, 0.3, 0.82), v3(-0.5, 0.05, 0.1), 30],   // Fix 4: spåren leder till stenen, gissningen med stenen i bild
    'spar-ekorre-gom': () => [v3(0.52, 0.3, 0.8), v3(0.6, 0.07, -0.05), 30],  // spåren leder till trädet
    bo: () => [v3(BOPOS[0] - 0.09, SIDA + BOUPP + 0.06, BOPOS[1] + 0.62), v3(BOPOS[0] - 0.07, SIDA + BOUPP + 0.035, BOPOS[1]), 30],   // boet på grenen, fågeln flyger in från vänster
    'spar-ekorre': () => [v3(0.57, 0.36, 0.72), v3(0.53, 0.03, 0.25), 30],   // grind 6: kaninens fötter utanför bild
    trad: () => [v3(0.6, 0.24, 0.66), v3(0.64, 0.12, -0.12), 27],   // Fix 6: smalare (fov 27), så att varken pärmens kant (höger) eller kaninens tass (vänster) syns
    'spar-kanin': g => [v3(0.14, 0.4, 1.05), v3(0.14, 0.13, 0.2), 30],
    'spar-kanin-nara': () => [v3(0.09, 0.4, 0.88), v3(0.09, 0.0, 0.42), 28],   // Fix 6: lite längre bort, så att avtrycken är skarpa (snön och spåren tål inte närmare)
    ligg: g => [g.clone().add(v3(-0.04, 0.2, 0.62)), g.clone().add(v3(0, 0.07, 0)), 30],
    tacke: g => [v3((TACKPOS[0] + g.x) / 2, 0.44, 1.2), v3((TACKPOS[0] + g.x) / 2, 0.08, 0.16), 30],   // Fix 6: högre, så att stubben står ovanför teckningen   // teckningen på fri snö till vänster om stubben, kaninen till höger
    'nara-ligg': g => [g.clone().add(v3(0.0, 0.14, 0.42)), g.clone().add(v3(0.0, 0.07, 0)), 30],
    uppslag: () => [v3(0.02, 0.6, 2.4), v3(0.02, 0.55, -0.3), 26],   // Fix 6: kaninen under täcket hel i bild, månen hel
    'mane-hej': () => { const s = pv(MANEN), x = s.x + 0.16; return [v3(x, s.y - 0.2, s.z + 1.5), v3(x, s.y, s.z), 30]; },   // Fix 6: månen och de två stjärnorna hela (stjärna 2 klipptes av högerkanten)
    statister: () => [v3(0.7, SIDA + 0.65, TRAD[1] + 1.3), v3(0.66, SIDA + 0.275, TRAD[1]), 23],   // Fix 6: högre och mer nedåt, så att bildens högra kant landar på sidan och inte bortom pärmen (ingen kant, inget bord)   // trädet: ekorren i hålet och fågeln i boet (Fix 2: de sover där)
    hejda: g => [g.clone().add(v3(-0.04, 0.2, 0.66)), g.clone().add(v3(0, 0.08, -0.05)), 32],
  };
  return { insida, satt, kort, platt, pa, BAK, MANEN, MANE_R, MANE_I, STJARNOR, STJ_R, STJ_I, FALLSTJ, MARK, MARKEN, SPAREN, TRADET, STENEN, STUBBEN,
    FAGELN, EKORREN, EKRIG, TACKET, TACKE_R, TACKE_I, SPARLJUS, BOET, BOFRAM, BO_R, HALET, HALT, HALO, VY };
}
