// 070 Turkosa sången, scenernas byggsats. Lagren ur prov/stranden.html, prov/revet.html och prov/ubat.js (godkända 2026-12-02),
// byggda en gång per sak och sedan flyttade (nod, som 008:s kit.js), så att bilder aldrig laddas om mellan bildrutorna.
// All tid i scenernas kod är sångtid S i sång v2 (sang-v2/); varp.js översätter till sång v4 (2026-12-03; v3 i ../sang-v3/), som nu är ../sang.m4a. Laddas efter verktyg/blinka.js, godnatt/v2-rigg.js, godnatt/nalle-v2.js,
// verktyg/kritan-ritar.js och verktyg/klistermarke.js. Scenens film.js sätter BILDER och anropar kor().
const NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id);
const klm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => (k = klm(k), k * k * (3 - 2 * k));
const del = (a, b, t) => ease((t - a) / (b - a)), bula = (t, t0, d) => Math.sin(Math.PI * klm((t - t0) / d));
const pop = k => { k = klm(k); return k === 0 ? 0 : 1 + 1.9 * (k - 1) ** 3 + 0.9 * (k - 1) ** 2; };     // växer fram med en liten översläng
// Spänningen före en upptäckt (Sanna 2026-12-03 "more drama, like anticipation"): i den tysta takten [a, b] darrar gömstället
// allt mer (grader, tvärt slut på ordet) och kameran trycker sakta in (z gånger 1–1,08). Lugnt: ingen större studs.
const darr = (S, a, b, amp = 4) => S < a || S > b ? 0 : amp * del(a, b, S) * Math.sin(S * 38);
const tryck = (S, a, b, mer = 0.08) => 1 + mer * del(a, b, S);
const damp = (t, t0, w = 16, b = 6) => t < t0 ? 0 : Math.exp(-b * (t - t0)) * Math.sin(w * (t - t0));
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const f1 = x => (+x).toFixed(1);
// Takten i sång v2 (sang-v2.mp3, 2026-12-03): 106,95 bpm, första slaget 0,525 (basdrummen, ±0,1 s; 3-2-1 ligger två slag isär på slag 30, 32, 34).
// Sång v1 var 117,5 bpm, 0,51. takt(S) är ett heltal på slaget.
const SLAG = 60 / 106.95, B0 = 0.525, takt = S => (S - B0) / SLAG, slag = n => B0 + n * SLAG, slagFas = S => ((takt(S) % 1) + 1) % 1;
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));      // ±1 på slaget, mjukt emellan (lk-figur 3c)
// Kort gupp på slaget, stilla däremellan (brandbilen i Röda, 27/11): 0 → 1 → 0 på 0,3 s efter slaget.
const gupp = S => { const f = slagFas(S) * SLAG; return f < 0.3 ? Math.sin(Math.PI * f / 0.3) : 0; };
let NU = 0, L = {}, HJ = new Map(), RAK, SIST, KAM = { z: 1, cx: 960, cy: 540 };
const P = () => $('plats'), F = () => $('fig'), R = () => $('fram'), O = () => $('over');
const LAG = '/avsnitt/070-turkosa-ubaten/scener/lager/', E = 'assets/ljud/effekter/';

// --- noder (008): samma nyckel i samma ordning ger samma element. Oanvända göms efter bildrutan. ---
function nod(p, typ, bygg) {
  const k = typ + '#' + (RAK[typ] = (RAK[typ] || 0) + 1); let e = HJ.get(k);
  if (!e) { const g = document.createElementNS(NS, 'g'); e = { g }; bygg(g, e); HJ.set(k, e); }
  const efter = SIST.get(p), plats = efter ? efter.nextSibling : p.firstChild;
  if (plats !== e.g) p.insertBefore(e.g, plats);
  SIST.set(p, e.g); e.g.style.display = ''; e.anv = true; return e;
}
const borja = () => { RAK = {}; SIST = new Map(); for (const e of HJ.values()) e.anv = false; TURKV = null; LYKTA = null; DJUP_NU = 0; LYKT_U = null; };
const sluta = () => { for (const e of HJ.values()) if (!e.anv) e.g.style.display = 'none'; };
const satt = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); return e; };
const tr = (e, s) => e.g.setAttribute('transform', s);
const bild = (href, w, h, extra = '') => `<image href="${href}" width="${w}" height="${h}" ${extra}/>`;
const stilla = (p, typ, html, trf = '', op = 1) => { const e = nod(p, typ, g => g.innerHTML = html); tr(e, trf); e.g.setAttribute('opacity', op); return e; };
// kod utan bilder som ritas om varje bildruta
const ra = (p, typ, html, trf = '') => { const e = nod(p, typ, () => {}); if (e.h !== html) { e.g.innerHTML = html; e.h = html; } tr(e, trf); return e; };

// --- kameran: zoom z kring (cx, cy) i världen, hålls inom plattan. fri: utan gräns (pappret, glid). Boilen 2,5 px i bild. ---
const boil = z => $('flytt').setAttribute('scale', (2.5 / z).toFixed(3));
const fri = (z, cx, cy) => { KAM = { z, cx, cy }; $('kamera').setAttribute('transform', `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`); boil(z); };
const kam = (z, cx, cy) => fri(z, klm(cx, 960 / z, 1920 - 960 / z), klm(cy, 540 / z, 1080 - 540 / z));
const skarm = (x, y) => [960 + (x - KAM.cx) * KAM.z, 540 + (y - KAM.cy) * KAM.z];
const glid = (t, t0, d, a, b) => { const k = ease((t - t0) / d); return a.map((v, i) => mix(v, b[i], k)); };   // kameran glider mellan två lägen

// ============ STRANDEN (prov/stranden.html, ljusblå himmel med varmt dis, Sanna 2026-12-02) ============
// Plattan ligger skalad 1,1 kring nederkanten som i provet, så världens koordinater är bildens vid kam(1, 960, 540).
const SB = 'translate(960 1080) scale(1.1) translate(-960 -1080)', HORISONT = 486, YTA = 733, SANDG = 1030;   // ytan där ubåten flyter, fötterna på sanden
const HAV = ['#3FA9B8', '#165E78'];   // turkost hav (feedback 1:38; var '#4C7FD6', '#1F3F93')
const vagLinje = (x0, x1, y, a, w, f = 0) => { let d = ''; for (let x = x0; x <= x1; x += 12) d += `${d ? 'L' : 'M'}${x.toFixed(0)} ${(y + Math.sin(x / w * 2 * Math.PI + f) * a).toFixed(1)} `; return d; };
const SKB = { grastuva: [274, 300], klippa: [300, 212], mussla: [240, 237], sandhog: [420, 178], snacka: [240, 196], sten: [240, 170] };
const strandSak = (p, n, x, y, k, rot = 0, dis = false, svaj = 0) => { const [w, h] = SKB[n];
  return stilla(p, 'ss-' + n, `<g ${dis ? 'filter="url(#dis-strand)"' : ''}>${bild(LAG + 'strand/' + n + '.png', w, h, `x="${-w / 2}" y="${-h + 6}"`)}</g>`, `${SB} translate(${x} ${y}) rotate(${f1(rot + svaj)}) scale(${k})`); };
const moln = (x, y, k) => `<g transform="translate(${f1(x)} ${y}) scale(${k})" fill="#FFF4E6" opacity=".92"><ellipse cx="0" cy="0" rx="120" ry="34"/><circle cx="-50" cy="-22" r="40"/><circle cx="12" cy="-38" r="52"/><circle cx="70" cy="-16" r="36"/></g>`;
// Allt bakom figurerna. o.kvall: varmare ljus (slutet).
function strandBak(t, o = {}) {
  stilla(P(), 'strandplatta', bild(LAG + 'stranden-tomt.jpg', 1920, 1080, 'preserveAspectRatio="xMidYMid slice"'), SB);
  const [sx, sy, sr] = [1640, 150, 64], HO = 540, SA = 958, g = 1 + .05 * Math.sin(t * .7);
  let s = `<rect x="-100" y="-100" width="2120" height="${HO + 101}" fill="url(#himmel)"/><rect x="-100" y="-100" width="2120" height="${HO + 101}" fill="#fff" filter="url(#korn)" opacity=".12"/>
    <circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FFF0B0"/><circle cx="${sx}" cy="${sy}" r="${f1(sr * 3.2 * g)}" fill="url(#gloria)"/>
    <circle cx="${sx}" cy="${sy}" r="${sr + 10}" fill="#FFF3C4" opacity="${(.35 + .1 * Math.sin(t * .7)).toFixed(3)}" filter="url(#mjuk)"/>`;
  s += `<rect x="-100" y="${HO - 20}" width="2120" height="${SA - HO + 40}" fill="#13B5A8" opacity=".62" style="mix-blend-mode:color" clip-path="url(#havet)"/>`;
  // vågor (Sanna 2026-12-02 "make water look better, waves"; 2026-12-03 "a bit too busy": 6 glesa, svagare rader i stället för 11): rader av små kritvågor, mindre och tätare mot horisonten, som glider sakta och gungar
  s += `<g clip-path="url(#havet)" fill="none" stroke-linecap="round">` + Array.from({ length: 6 }, (_, r) => { const q = (r + .5) / 6, y = HO + 14 + q ** 1.5 * (SA - HO - 50), a = 14 + 60 * q, sp = a * 7.5, dr = (t * (5 + 16 * q) + r * 97) % sp;
    let d1 = '', d2 = ''; for (let x = -220 + (r % 2) * sp / 2 - dr; x < 2140; x += sp) { const j = (hash(r * 31 + Math.round(x / sp)) - .5) * sp * .35, X = x + j, Y = y + Math.sin(t * 1.4 + X * .013 + r) * (1 + 3 * q);
      d1 += `M${f1(X - a)} ${f1(Y + a * .05)} Q${f1(X - a * .15)} ${f1(Y - a * .42)} ${f1(X + a * .55)} ${f1(Y - a * .12)} `;
      d2 += `M${f1(X - a * .9)} ${f1(Y + a * .3)} Q${f1(X)} ${f1(Y + a * .52)} ${f1(X + a * .9)} ${f1(Y + a * .3)} `; }
    return `<path d="${d2}" stroke="#0B5F6A" stroke-width="${f1(2 + 5 * q)}" opacity="${f1(.07 + .08 * q)}"/><path d="${d1}" stroke="#fff" stroke-width="${f1(2 + 5 * q)}" opacity="${(.2 + .25 * q).toFixed(2)}"/>`; }).join('') + `</g>`;
  s += moln(((1450 - t * 9) % 2300 + 2300) % 2300 - 200, 150, .9) + moln(((1950 - t * 6) % 2300 + 2300) % 2300 - 200, 330, .6);
  s += `<g clip-path="url(#havet)"><g fill="none" stroke="#fff" stroke-linecap="round">` + Array.from({ length: 7 }, (_, i) => {
    const q = ((t / 9 + i / 7) % 1), y = HO + 20 + q * q * (SA - HO - 60), x = hash(i + 20) * 1500 + 100 + Math.sin(t * .2 + i) * 30, b = 60 + q * 180;
    return `<path d="M${f1(x - b)} ${f1(y)} Q${f1(x)} ${f1(y - 6 - q * 10)} ${f1(x + b)} ${f1(y)}" stroke-width="${f1(2.5 + q * 4)}" opacity="${(Math.sin(q * Math.PI) * .55).toFixed(3)}"/>`; }).join('') + `</g><g fill="#FFF8E2">` +
    Array.from({ length: 34 }, (_, i) => { const n = i < 20, x = n ? sx + (hash(i) - .5) * 520 : hash(i) * 1920, y = HO + 12 + (n ? hash(i + 40) * 170 : hash(i + 40) * 340);
      const op = Math.max(0, Math.sin(t * (1.1 + hash(i + 60)) + hash(i + 80) * 6.3)) ** 3 * .9; return op > .02 ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(10 + hash(i + 9) * 18)}" ry="2.6" opacity="${op.toFixed(3)}"/>` : ''; }).join('') + `</g></g>`;
  const ut = Math.sin(t * 2 * Math.PI / 7), fy = SA + 6 + ut * 9;
  s += `<path d="${vagLinje(-120, 2040, fy + 12, 4, 480, t * .3)}" fill="none" stroke="#D9AE72" stroke-width="10" opacity="${(.25 - ut * .15).toFixed(3)}" stroke-linecap="round"/>
    <path d="${vagLinje(-120, 2040, fy, 5, 480, t * .3)}" fill="none" stroke="#fff" stroke-width="7" opacity=".9" stroke-linecap="round"/>
    <path d="${vagLinje(-120, 2040, fy - 9, 3, 300, -t * .4)}" fill="none" stroke="#fff" stroke-width="3" opacity=".5" stroke-dasharray="40 26" stroke-linecap="round"/>
    <rect x="-100" y="${SA - 150}" width="2120" height="160" fill="url(#grund)"/>`;
  ra(P(), 'strandljus', s, SB);
  strandSak(P(), 'klippa', 1780, 600, .2, 0, true); strandSak(P(), 'sten', 905, 985, .3, -4, true); strandSak(P(), 'mussla', 1010, 990, .24, 8, true);
  strandSak(P(), 'snacka', 1660, 985, .26, -6, true); strandSak(P(), 'grastuva', 820, 1000, .5, 6, false, Math.sin(t * 1.1 + .7) * 2.5);
  if (o.kvall) ra(P(), 'kvall', `<rect x="-100" y="-100" width="2120" height="1300" fill="#FF9A6B" opacity="${(.1 * o.kvall).toFixed(3)}"/>`);
}
// Sakerna längst fram, stora och avskurna vid kanterna.
function strandFram(t) {
  strandSak(R(), 'sandhog', -60, 1140, 1.3); strandSak(R(), 'sandhog', 1820, 1115, 1.4);
  strandSak(R(), 'grastuva', 1880, 1105, 1.1, 5, false, Math.sin(t * 1.1 + 1.3) * 2.5); strandSak(R(), 'mussla', 1600, 1090, .62, 12);
}

// ============ REVET (prov/revet.html) ============
const SAND = 959, KB = { 'hjarnkorall': [350, 244], 'korall-orange': [291, 323], 'korall-rosa': [264, 348], 'sjogras-1': [149, 352], 'sjogras-2': [151, 310], 'solfjader': [288, 321] };
const svajK = n => n.startsWith('sjogras') ? 5 : n === 'solfjader' ? 1.5 : 0.6;
const korall = (p, t, n, x, y, k, fas, dis = false, rot = 0) => { const [w, h] = KB[n];
  // sandfot (Sanna 2026-12-03, "the edge … where they should attach"): en mjuk sandkulle över foten, så att den vita kanten nertill inte syns och saken står i sanden
  const trf = `translate(${x} ${y}) rotate(${(rot + Math.sin(t * 1.1 + fas) * svajK(n)).toFixed(2)}) scale(${k})`, img = bild(LAG + 'korall/' + n + '.png', w, h, `x="${-w / 2}" y="${-h + 6}"`);
  const e = stilla(p, 'k-' + n + (dis ? 'd' : ''), `<g ${dis ? 'filter="url(#dis-rev)"' : ''}>${img}<ellipse cx="0" cy="4" rx="${f1(w * .4)}" ry="15" fill="#CCD7DB" filter="url(#mjuk)"/><ellipse cx="0" cy="8" rx="${f1(w * .34)}" ry="10" fill="#CCD7DB"/></g>`, trf);
  // "Allt är turkos" (drama 2 #1): TURKV(x, y) 0–1 lägger en turkos kopia av korallen över den (vågen som går över revet)
  const tv = TURKV ? TURKV(x, y) : 0; if (tv > 0.01) stilla(p, 'kt-' + n + (dis ? 'd' : ''), `<g ${dis ? 'filter="url(#dis-rev)"' : ''}><g filter="url(#turkfarg)">${img}</g></g>`, trf, f1(tv));
  return e; };
// Turkos färg för vågen i "Allt är turkos": ljushet → turkos (#4FD3C5 i mellantonerna, ljust turkos i högdagrarna)
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<filter id="turkfarg" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".08 .16 .03 0 .03  .3 .58 .11 0 .22  .27 .53 .1 0 .2  0 0 0 1 0"/></filter>`);
let TURKV = null;
// Mittens koraller stora och varma bakom ubåten (granskning-visuellt 1, 2026-12-02: var ×0,59 av detta, bara spetsar i nederkanten).
// Färre koraller (Sanna 2026-12-03, andra omgången: "lite färre koraller, de ser lite plottriga ut"): 5 bak (förut 9) och 3 fram (förut 6), med luft emellan.
const REV_BAK = [['korall-orange', 160, 992, 1.0, 6], ['hjarnkorall', 560, 990, .85, 1], ['sjogras-2', 900, 988, 1.02, 2], ['korall-rosa', 1250, 985, 1.05, 0], ['solfjader', 1640, 990, .94, 5]];
const REV_FRAM = [['solfjader', 180, 1095, 1.35, .5], ['sjogras-2', 1380, 1095, 1.0, 3.5], ['korall-orange', 1720, 1100, 1.3, 4.5]];
// ============ HAVET, PUTS (2026-12-03, "polish ocean") ============
// Djup i vattnet utan nya bilder: ett avlägset rev i blå dis bakom korallerna (parallax 0,55, suddigt = långt bort), ett ljusnät som
// glider under ytan och tonar bort nedåt, och en mjuk mörkblå kant runt bilden (0,12, under taket 0,14 i premium-finputs).
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<linearGradient id="ytljusfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#777"/><stop offset="1" stop-color="#000"/></linearGradient>`
  + `<mask id="ytljus" maskUnits="userSpaceOnUse" x="-400" y="-300" width="2720" height="980"><rect x="-400" y="-300" width="2720" height="980" fill="url(#ytljusfade)"/></mask>`
  + `<radialGradient id="havkant" cx=".5" cy=".46" r=".74"><stop offset=".55" stop-color="#0B2E6E" stop-opacity="0"/><stop offset="1" stop-color="#0B2E6E" stop-opacity="1"/></radialGradient>`);
const FJ_N = 16, FJ_W = 1920 / FJ_N;   // kullar per skärm
const fjarranRev = off => { let d = ''; const o = ((off % 1920) + 1920) % 1920;
  for (let j = -1; j <= 1; j++) { const x0 = j * 1920 - o; d += `M${f1(x0)} ${SAND + 80}L${f1(x0)} ${SAND - 20}`;
    for (let i = 0; i < FJ_N; i++) { const x = x0 + i * FJ_W, h = 130 + 170 * hash(i + 211) ** 1.3, sk = (hash(i + 37) - .5) * 30;
      d += `Q${f1(x + FJ_W * .5 + sk)} ${f1(SAND - 20 - 2 * h)} ${f1(x + FJ_W)} ${SAND - 20 - 14 * hash(i + 5)}`; }
    d += `L${f1(x0 + 1920)} ${SAND + 80}Z`; }
  return `<path d="${d}" fill="#7DB3EA" opacity=".55" filter="url(#mjuk)"/>`; };
const ytljus = (t, off = 0) => `<g mask="url(#ytljus)" style="mix-blend-mode:screen" opacity=".16">`
  + `<g transform="translate(${f1(((-t * 14 - off) % 700 + 700) % 700 - 700)} 0)"><rect x="-200" y="-300" width="2900" height="980" filter="url(#kaustik)"/></g>`
  + `<g transform="translate(${f1(((t * 9 - off) % 700 + 700) % 700 - 700)} 40) scale(1 .8)" opacity=".6"><rect x="-200" y="-300" width="2900" height="1100" filter="url(#kaustik)"/></g></g>`;
const havkant = () => ra(O(), 'havkant', `<rect x="0" y="0" width="1920" height="1080" fill="url(#havkant)" opacity=".07"/>`);
// djup 0–1: ljuset blir blåare (refräng 2). o.stjarna: sjöstjärnan på botten.
// Djupet syns bara i vattnet bakom (Sanna 2026-12-03: "avoid the ocean overlay to make things darker"): vattenplattan blir djupare blå
// och strålarna svagare med djup 0–1. Ubåten, figurerna, korallerna och sakerna får inget mörkt lager över sig (förut multiply
// #1C3F9E 0,38→0,2 · djup över hela bilden och en mörk havkant i bildens kanter, båda borta).
// Djupt (Sanna 2026-12-03, "the surroundings change"): efter stupet syns ingen vattenyta. Från djup 0,25 täcks ytan och den ljusa överkanten
// av plattan med vattnets egen blå (djuptak), helt från 0,45, så att bilderna efter stupet ser ut att ligga långt ner.
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<linearGradient id="djuptak" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="620"><stop offset="0" stop-color="#3C7FCD"/><stop offset=".6" stop-color="#3F86D2"/><stop offset="1" stop-color="#4189D3" stop-opacity="0"/></linearGradient>`);
const djupVatten = d => (DJUP_NU = d || 0, ra(P(), 'djupvatten', d > 0 ? (d > .25 ? `<rect x="-300" y="-300" width="2520" height="920" fill="url(#djuptak)" opacity="${del(.25, .45, d).toFixed(3)}"/>` : '')
  + `<rect x="-300" y="-300" width="2520" height="1700" fill="#173E99" opacity="${(.5 * Math.min(1.2, d)).toFixed(3)}" style="mix-blend-mode:multiply"/>` : ''));
// ============ LYKTAN OCH LJUSNÄTET (drama 2 #4 och #9) ============
// DJUP_NU sätts av djupVatten (eller av stupets bilder). Lyktan: en varm, gräddvit ljuskägla ur nosen som tänds efter stupet
// (DJUP_NU över ca 0,35) och slocknar på grunt vatten. LYKTA (0–1) kan sättas av bilden (stupet), annars räknas den ur djupet.
// Ritas i bild (#over) med screen, så att den lyser på allt framför nosen, gömställena också; inget blir mörkare.
let LYKTA = null, DJUP_NU = 0, LYKT_U = null;
const lyktaNu = () => LYKTA ?? del(.3, .42, DJUP_NU);
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<filter id="lyktmjuk" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>`
  + `<radialGradient id="lyktglod"><stop offset="0" stop-color="#FFF8E4" stop-opacity="1"/><stop offset=".5" stop-color="#FFEFC8" stop-opacity=".5"/><stop offset="1" stop-color="#FFEFC8" stop-opacity="0"/></radialGradient>`);
function lyktaSvg() {
  const k = lyktaNu(), u = LYKT_U; if (!u || k < 0.01) return '';
  const [nx, ny] = skarm(...ubPunkt(u.x, u.y, u.k, u.rot, [462, 92])), s = u.k * UF.k * KAM.z, a = (u.rot + 30) * Math.PI / 180, L = 1500 * s, b = 0.3;
  const p = (l, v) => `${f1(nx + l * Math.cos(a + v))} ${f1(ny + l * Math.sin(a + v))}`;
  return `<defs><linearGradient id="lyktkagla" gradientUnits="userSpaceOnUse" x1="${f1(nx)}" y1="${f1(ny)}" x2="${f1(nx + L * Math.cos(a))}" y2="${f1(ny + L * Math.sin(a))}">`
    + `<stop offset="0" stop-color="#FFF4D8" stop-opacity=".9"/><stop offset=".55" stop-color="#FFEFC8" stop-opacity=".35"/><stop offset="1" stop-color="#FFEFC8" stop-opacity="0"/></linearGradient></defs>`
    + `<g style="mix-blend-mode:screen" opacity="${(.4 * k).toFixed(3)}"><path d="M${p(20 * s, -1.2)} L${p(L, -b)} L${p(L, b)} L${p(20 * s, 1.2)}Z" fill="url(#lyktkagla)" filter="url(#lyktmjuk)"/></g>`
    + `<circle cx="${f1(nx)}" cy="${f1(ny)}" r="${f1(60 * s)}" fill="url(#lyktglod)" opacity="${f1(k)}"/>`;
}
// Ljusnätet på skrovet i grunt vatten: samma kaustik som på sanden, maskat med ubåtens siluett och tonat nedåt, borta från djup 0,4.
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<linearGradient id="kausfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".55"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></linearGradient>`
  + `<mask id="kausfadem" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#kausfade)"/></mask>`);
// ============ HÅLLA ANDAN (drama 2 #7) ============
// I den tysta takten före ordet stannar havet: tA(S) är tiden för det som svajar och stiger (sjögräs, ljus, partiklar, bubblor).
// HALLA = [[a, b], …]: tiden bromsas in på 0,15 s från a och står still till b, där allt släpper på en gång. Scenen sätter HALLA.
let HALLA = [];
const tA = S => HALLA.reduce((s, [a, b]) => { const r = 0.15; if (S <= a) return s; const q = Math.min(S, b) - a;
  return s - (q < r ? q * q / (2 * r) : r / 2 + (q - r)); }, S);
// ============ EKOT (drama 2 #3) ============
// På "vad är där?" går en tunn turkos ring ut från ubåtens nos och glider fram till gömstället på d sekunder; svar() är ryckningen där när den når fram.
const ekoring = (S, t0, [x0, y0], [x1, y1], d = 0.45) => { return '';   // ringarna borttagna (Sanna 2026-12-03: "remove effect of eyes sending circles on objects")
  const u = (S - t0) / d; if (u < 0 || u > 1.3) return '';
  const k = ease(Math.min(1, u)), x = mix(x0, x1, k), y = mix(y0, y1, k), r = 16 + 46 * k + (u > 1 ? 90 * (u - 1) : 0), op = Math.min(1, u * 6) * (u > 1 ? 1 - (u - 1) / .3 : 1);
  return `<g opacity="${(op * .9).toFixed(3)}" fill="none"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * .82)}" stroke="#fff" stroke-width="9"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * .82)}" stroke="#4FD3C5" stroke-width="5"/>`
    + (u > .25 ? `<ellipse cx="${f1(mix(x0, x1, ease(Math.min(1, u - .25))))}" cy="${f1(mix(y0, y1, ease(Math.min(1, u - .25))))}" rx="${f1(r * .6)}" ry="${f1(r * .5)}" stroke="#9FF0E6" stroke-width="4" opacity=".7"/>` : '') + `</g>`; };
const svar = (S, t0, amp = 4) => amp * Math.sin((S - t0) * 16) * bula(S, t0, 0.5);
const NOS = [462, 92];   // nosen i ubåtens bild (mitten 0, 0)
function revBak(t, o = {}) {
  stilla(P(), 'revplatta', bild(LAG + 'revet-tomt.jpg', 1920, 1080, 'preserveAspectRatio="xMidYMid slice"'));
  // djupare vatten bakom ubåten, ytan och strålarna överst ljusa (granskning-visuellt 1)
  stilla(P(), 'djupt', `<rect x="-300" y="-300" width="2520" height="1258" fill="url(#djupt)" style="mix-blend-mode:multiply"/>`);
  djupVatten(o.djup);
  ra(P(), 'fjarran', fjarranRev(0));
  let s = ytljus(t) + `<g style="mix-blend-mode:screen">` + [[260, 90, .2], [760, 60, 1.9], [1180, 110, 3.1], [1650, 70, 4.4]].map(([x, w, f]) => { const dx = Math.sin(t * .27 + f) * 28, op = (.14 + .1 * (.5 + .5 * Math.sin(t * .45 + f * 1.7))) * (1 - .7 * (o.djup || 0));
    return `<path d="M${f1(x + dx)} -20 L${f1(x + w + dx)} -20 L${f1(x + w * 2.6 + dx * 2)} ${SAND} L${f1(x + w * 1.1 + dx * 2)} ${SAND} Z" fill="url(#stral)" opacity="${op.toFixed(3)}" filter="url(#mjukstral)"/>`; }).join('') + `</g>`;
  s += `<g clip-path="url(#sanden)" opacity=".6"><g transform="translate(${f1((-t * 9) % 600)} 0)"><rect x="-200" y="${SAND - 10}" width="2800" height="140" filter="url(#kaustik)"/></g>
    <g transform="translate(${f1((t * 6) % 600 - 600)} 0)" opacity=".7"><rect x="-200" y="${SAND - 10}" width="2800" height="140" filter="url(#kaustik)" transform="scale(1 -1) translate(0 ${-2 * SAND - 120})"/></g></g>`;
  ra(P(), 'revljus', s);
  REV_BAK.forEach(([n, x, y, k, f]) => korall(P(), t, n, x, y, k, f, true));
  if (o.stjarna !== false) sjostjarna(P(), t);
  ra(P(), 'partiklar', `<g fill="#fff">` + Array.from({ length: 36 }, (_, i) => { const sp = 8 + hash(i) * 14, y = ((hash(i + 50) * 1000 - t * sp) % 1000 + 1000) % 1000 - 20, x = hash(i + 99) * 1920 + Math.sin(t * .4 + i) * 18;
    return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.8 + hash(i + 7) * 2.6)}" opacity="${(.2 + hash(i + 3) * .35).toFixed(2)}"/>`; }).join('') + `</g>`);
}
function revFram(t, o = {}) {
  REV_FRAM.forEach(([n, x, y, k, f]) => korall(R(), t, n, x, y, k, f));
}

// ============ LÅNGA REVET (Sanna 2026-12-03: "long background so boat can travel from left to right") ============
// Samma lager som revet, men utan slut åt höger. pan = hur långt ubåten har åkt (världens px). Lagren glider åt vänster med parallax:
// vattenplattan och strålarna 0,3 (långt bort), sanden och korallerna bakom 1, korallerna framför 1,3. pan = 0 ser ut som revBak/revFram.
// Plattan läggs sida vid sida, varannan spegelvänd, så att skarvarna inte syns. Korallerna följer REV_BAK/REV_FRAM, varannan skärm
// spegelvänd och lite förskjuten, så att mönstret inte upprepas tydligt. Sjöstjärnan ligger var 3:e skärm (o.stjarna: false = ingen).
const LANG_PX = { platta: .3, bak: 1, fram: 1.3 };
const langSynlig = x => x > -500 && x < 2420;
const langKoraller = (lista, j) => lista.map(([n, x, y, k, f], i) => { const ny = j % 2 ? lista[((i + j) % lista.length + lista.length) % lista.length][0] : n, jit = (hash(j * 13 + i) - .5) * 120;
  return [ny, (j % 2 ? 1920 - x : x) + jit + j * 1920, y + (hash(j * 7 + i) - .5) * 6, KS * k * (.92 + .16 * hash(j * 5 + i)), f + j]; });
const KS = 0.82;   // korallerna lite mindre (Sanna 2026-12-03)
function revLangBak(t, pan, o = {}) {
  const ox = pan * LANG_PX.platta, j0 = Math.floor(ox / 1920);
  for (let j = j0 - 1; j <= j0 + 2; j++) stilla(P(), 'revplatta', bild(LAG + 'revet-tomt.jpg', 1920, 1080, 'preserveAspectRatio="xMidYMid slice"'),
    `translate(${f1(j * 1920 - ox + (j % 2 ? 1920 : 0))} 0) scale(${j % 2 ? -1 : 1} 1)`);
  stilla(P(), 'djupt', `<rect x="-300" y="-300" width="2520" height="1258" fill="url(#djupt)" style="mix-blend-mode:multiply"/>`);
  djupVatten(o.djup);
  ra(P(), 'fjarran', fjarranRev(pan * .55)); if (o.bakom) o.bakom();   // o.bakom: något långt bak, framför det avlägsna revet (valen, drama 2 #14)
  const sx = pan * LANG_PX.platta, b0 = Math.floor((sx - 400) / 460);
  let s = ytljus(t, sx) + `<g style="mix-blend-mode:screen">` + Array.from({ length: 7 }, (_, i) => { const b = b0 + i, x = b * 460 + 120 * hash(b) - sx, w = 60 + 50 * hash(b + 9), f = hash(b + 3) * 6;
    const dx = Math.sin(t * .27 + f) * 28, op = (.14 + .1 * (.5 + .5 * Math.sin(t * .45 + f * 1.7))) * (1 - .7 * (o.djup || 0));
    return `<path d="M${f1(x + dx)} -20 L${f1(x + w + dx)} -20 L${f1(x + w * 2.6 + dx * 2)} ${SAND} L${f1(x + w * 1.1 + dx * 2)} ${SAND} Z" fill="url(#stral)" opacity="${op.toFixed(3)}" filter="url(#mjukstral)"/>`; }).join('') + `</g>`;
  const kx = pan * LANG_PX.bak;
  s += `<g clip-path="url(#sanden)" opacity=".6"><g transform="translate(${f1(((-t * 9 - kx) % 600 + 600) % 600 - 600)} 0)"><rect x="-200" y="${SAND - 10}" width="2800" height="140" filter="url(#kaustik)"/></g>
    <g transform="translate(${f1(((t * 6 - kx) % 600 + 600) % 600 - 600)} 0)" opacity=".7"><rect x="-200" y="${SAND - 10}" width="2800" height="140" filter="url(#kaustik)" transform="scale(1 -1) translate(0 ${-2 * SAND - 120})"/></g></g>`;
  ra(P(), 'revljus', s);
  const j1 = Math.floor(kx / 1920);
  const fri = (x, [a, b] = [0, 0]) => x < a || x > b;   // o.glest: inga koraller där (världens x), runt ett gömställe
  for (let j = j1 - 1; j <= j1 + 2; j++) langKoraller(REV_BAK, j).forEach(([n, x, y, k, f]) => { if (langSynlig(x - kx) && fri(x, o.glest?.bak)) korall(P(), t, n, x - kx, y, k, f, true); });
  if (o.stjarna === true) for (let j = j1 - 1; j <= j1 + 2; j++) if (((j % 3) + 3) % 3 === 0 && langSynlig(1080 + j * 1920 - kx)) sjostjarna(P(), t, 1080 + j * 1920 - kx);
  ra(P(), 'partiklar', `<g fill="#fff">` + Array.from({ length: 36 }, (_, i) => { const sp = 8 + hash(i) * 14, y = ((hash(i + 50) * 1000 - t * sp) % 1000 + 1000) % 1000 - 20, x = ((hash(i + 99) * 1920 + Math.sin(t * .4 + i) * 18 - pan * .6) % 1920 + 1920) % 1920;
    return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.8 + hash(i + 7) * 2.6)}" opacity="${(.2 + hash(i + 3) * .35).toFixed(2)}"/>`; }).join('') + `</g>`);
}
function revLangFram(t, pan, o = {}) {
  const fx = pan * LANG_PX.fram, j1 = Math.floor(fx / 1920);
  for (let j = j1 - 1; j <= j1 + 2; j++) langKoraller(REV_FRAM, j).forEach(([n, x, y, k, f]) => { if (langSynlig(x - fx) && (x < (o.glest?.fram[0] ?? 0) || x > (o.glest?.fram[1] ?? 0))) korall(R(), t, n, x - fx, y, k, f); });
}

// ============ STUPET (Sanna 2026-12-03, andra omgången: "ett stup där båten kan åka ner ... djupare och djupare", "more intentional and real like
// under water deep end", "consider making bg flow") ============
// En hög Flow-platta (lager/stup/stupet.jpg, 9:16 uppskalad, 1920 × 3440 i världen): revets hylla uppe till vänster med koraller, kanten vid
// x ca 1056 / y ca 930, en vägg av rundade klippblock rakt ner på vänster sida och öppet vatten till höger som blir mörkt marinblått nedåt.
// Kameran sätts med fri() och klämmes inom plattan (stupKam).
const STUP_W = 1920, STUP_H = 3440, STUP_KANT = [1056, 930];
// Samma blå toning som revets platta får (#djupt, multiply), utsträckt över stupets höjd, så att färgerna möts i klippen till och från revet.
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<linearGradient id="stupton" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3440"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".07" stop-color="#D3E2F5"/><stop offset=".17" stop-color="#9DBBE2"/><stop offset=".27" stop-color="#86A8DA"/><stop offset=".55" stop-color="#A2B9E0"/><stop offset="1" stop-color="#C2D1EC"/></linearGradient>`);
// Djuphålan (Sanna 2026-12-03 kväll: "build a bigger 2d bg with a big dip that ubåt can travel through", vänster till höger): stupet blir dubbelt
// så brett (3840). Till höger samma Flow-platta spegelvänd som motsatt klippvägg, STUP_DY lägre (så att det inte ser ut som en spegel och
// andra sidan ligger djupare), tonad in över vattnet vid x 1920 och upptill. Under ligger vattnets egen blå (uppmätt i plattans högerkant).
// Nere i hålan en sandbotten i kod mellan väggarna (utan #vaxi: filtrets ruta klipper bort så stora former) (en skål: lägst i mitten, y 2920, upp mot väggarna, ändarna rundade mot klipporna) med några koraller (stupBotten). Vänstra halvan är oförändrad,
// så bilderna vid kanten (bubblor1 15, sista-refrangen 29) ser likadana ut; de klämmer kameran inom 1920 (stupKam:s w).
const DIP_W = 3840, STUP_DY = 300, DIP_BOTTEN = 2920;
document.getElementById('defs')?.insertAdjacentHTML('beforeend', `<linearGradient id="stupbas" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3440"><stop offset="0" stop-color="#51BCF0"/><stop offset=".2" stop-color="#50BBF1"/><stop offset=".3" stop-color="#4BB0E6"/><stop offset=".4" stop-color="#3B9AD2"/><stop offset=".5" stop-color="#3383C0"/><stop offset=".6" stop-color="#286DA6"/><stop offset=".7" stop-color="#215587"/><stop offset=".8" stop-color="#193E6A"/><stop offset=".9" stop-color="#173058"/><stop offset="1" stop-color="#152B50"/></linearGradient>
<linearGradient id="dipgH" gradientUnits="userSpaceOnUse" x1="1920" y1="0" x2="2500" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="dipgV" gradientUnits="userSpaceOnUse" x1="0" y1="${STUP_DY}" x2="0" y2="${STUP_DY + 420}"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<mask id="dipmaskV" maskUnits="userSpaceOnUse" x="0" y="0" width="${DIP_W}" height="${STUP_H + STUP_DY}"><rect width="${DIP_W}" height="${STUP_H + STUP_DY}" fill="url(#dipgV)"/></mask>
<mask id="dipmask" maskUnits="userSpaceOnUse" x="0" y="0" width="${DIP_W}" height="${STUP_H + STUP_DY}"><g mask="url(#dipmaskV)"><rect width="${DIP_W}" height="${STUP_H + STUP_DY}" fill="url(#dipgH)"/></g></mask>
<linearGradient id="dipsand" gradientUnits="userSpaceOnUse" x1="0" y1="2860" x2="0" y2="3440"><stop offset="0" stop-color="#B9B7C8"/><stop offset=".25" stop-color="#9FA3BE"/><stop offset="1" stop-color="#6F7FA8"/></linearGradient>`);
const dipSand = () => { const top = `M860 3440 Q 890 3100 840 2900 Q 800 2760 850 2690 C 1000 2770 1400 ${DIP_BOTTEN} 1920 ${DIP_BOTTEN} C 2440 ${DIP_BOTTEN} 2860 2770 3040 2680 Q 3100 2760 3060 2900 Q 3010 3100 3040 3440 Z`;
  return `<path d="${top}" fill="#DCE0EE" transform="translate(0 -9)" opacity=".55" filter="url(#mjuk)"/><path d="${top}" fill="url(#dipsand)"/>`   // mjukare ljus kant överst (förut en skarp vit linje)
    + Array.from({ length: 26 }, (_, i) => `<ellipse cx="${f1(900 + 2040 * hash(i + 300))}" cy="${f1(2960 + 360 * hash(i + 330))}" rx="${f1(10 + 18 * hash(i + 360))}" ry="${f1(4 + 5 * hash(i + 390))}" fill="#8790AE" opacity=".55"/>`).join(''); };
const stupPlatta = (bred = false) => stilla(P(), bred ? 'dipplatta' : 'stupplatta', (bred ? `<rect x="1880" y="0" width="${DIP_W - 1880}" height="${STUP_H}" fill="url(#stupbas)"/>` : '')
  + bild(LAG + 'stup/stupet.jpg', STUP_W, STUP_H)
  + (bred ? `<g mask="url(#dipmask)"><g transform="translate(${DIP_W} ${STUP_DY}) scale(-1 1)">${bild(LAG + 'stup/stupet.jpg', STUP_W, STUP_H)}</g></g>` + dipSand() : '')
  + `<rect width="${bred ? DIP_W : STUP_W}" height="${STUP_H}" fill="url(#stupton)" style="mix-blend-mode:multiply"/>`);
// Klippväggarna framför (Sanna 2026-12-03 kväll, 1:09: "can the ubåt go behind wall here? also polish edge of ground"): samma Flow-platta igen,
// klippt längs klippornas kant (uppmätt ur stupet.jpg: där vattnet börjar, rad för rad, R/B < 0,43), ritad framför ubåten och sandbotten. Ubåten kan
// åka in bakom högra väggen, och sandens ändar gömmer sig bakom klipporna i stället för att sluta i en rak kant framför dem. Bara under hyllan (y > 960).
const STUP_KANTER = '1045,960 1017,1000 974,1040 911,1080 875,1120 859,1160 837,1200 708,1240 703,1280 667,1320 666,1360 644,1400 673,1440 685,1480 806,1520 791,1560 790,1600 812,1640 813,1680 747,1720 749,1760 760,1800 765,1840 769,1880 767,1920 765,1960 769,2000 774,2040 775,2080 776,2120 760,2160 718,2200 752,2240 768,2280 773,2320 775,2360 784,2400 792,2440 804,2480 803,2520 794,2560 970,2600 968,2640 996,2680 975,2720 886,2760 905,2800 914,2840 917,2880 918,2920 1002,2960 1007,3000 991,3040 976,3080 1002,3120 1013,3160 1077,3200 1083,3240 1041,3280 1049,3320 1059,3360 1066,3400';
const stupVagg = (p, bred = true) => { const kl = STUP_KANTER.split(' ').map(q => q.split(',').map(Number));
  const vanster = `M-10 960 ` + kl.map(([x, y]) => `L${x - 10} ${y}`).join(' ') + ` L${kl.at(-1)[0] - 10} ${STUP_H + 10} L-10 ${STUP_H + 10}Z`;
  const hoger = `M${DIP_W + 10} ${960 + STUP_DY} ` + kl.map(([x, y]) => `L${DIP_W - x + 10} ${y + STUP_DY}`).join(' ') + ` L${DIP_W - kl.at(-1)[0] + 10} ${STUP_H + STUP_DY + 10} L${DIP_W + 10} ${STUP_H + STUP_DY + 10}Z`;
  return stilla(p, 'stupvagg', `<clipPath id="stupvk"><path d="${vanster}${bred ? ' ' + hoger : ''}"/></clipPath><g clip-path="url(#stupvk)">${bild(LAG + 'stup/stupet.jpg', STUP_W, STUP_H)}`
    + (bred ? `<g transform="translate(${DIP_W} ${STUP_DY}) scale(-1 1)">${bild(LAG + 'stup/stupet.jpg', STUP_W, STUP_H)}</g>` : '')
    + `<rect width="${bred ? DIP_W : STUP_W}" height="${STUP_H + STUP_DY}" fill="url(#stupton)" style="mix-blend-mode:multiply"/></g>`); };
const stupKam = (z, cx, cy, w = STUP_W) => fri(z, klm(cx, 960 / z, w - 960 / z), klm(cy, 540 / z, STUP_H - 540 / z));
// Koraller och sjögräs på hålans botten (svajar), bara till vänster, så att ubåtens väg längs botten är fri, i plattans lager efter stupPlatta(true). y = sandens yta där de står.
const dipY = x => DIP_BOTTEN - 0.000165 * (x - 1920) ** 2;   // ungefär skålens kant
const stupBotten = S => [['korall-rosa', 1120, .85, 1], ['sjogras-1', 1280, .8, 2], ['hjarnkorall', 1500, .7, 3], ['solfjader', 1720, .7, 4]]
  .forEach(([n, x, k, fas]) => korall(P(), S, n, x, dipY(x) + 18, k, fas));

// Mjuk bana genom punkter P = [[S, x, y], …] (Hermite), värde j (1 = x, 2 = y). Stilla i första punkten. Ubåten genom djuphålan (refrang2 15, sista-refrangen 29).
const kurva = (P, S, j) => { const n = P.length; if (S <= P[0][0]) return P[0][j]; if (S >= P[n - 1][0]) return P[n - 1][j];
  let i = 0; while (S > P[i + 1][0]) i++;
  const lut = m => { const a = P[Math.max(0, m - 1)], b = P[Math.min(n - 1, m + 1)]; return m === 0 ? 0 : (b[j] - a[j]) / (b[0] - a[0]); };   // stilla i början
  const [t0] = P[i], [t1] = P[i + 1], y0 = P[i][j], y1 = P[i + 1][j], h = t1 - t0, q = (S - t0) / h, q2 = q * q, q3 = q2 * q;
  return (2 * q3 - 3 * q2 + 1) * y0 + (q3 - 2 * q2 + q) * h * lut(i) + (-2 * q3 + 3 * q2) * y1 + (q3 - q2) * h * lut(i + 1); };

// ============ UBÅTEN (Sannas Flow-ubåt, prov/ubat.js ubatFlow) ============
// Mitten av bilden i (x, y), k = 1 är 650 px hög. Alpackan (riggen, godkänd 2026-12-02) i stora fönstret, nallen v2 i det lilla, plommon inuti.
// Den målade propellern klipps bort och ritas i kod (snurrar på "åker"); luckan i tornet ritas i kod (missödet).
const UF = { w: 949, h: 743, k: 650 / 743, stor: [216.5, 79.5, 117], liten: [-143.5, 83.5, 60], peri: [137.5, -329.5], prop: [-434, 83], lucka: [10, -246], skrov: [0, 80, 440, 290] };
const INNE = '#B5EAE2', GUL = '#F1E6D2', GUL_M = '#D6C7AC';   // GUL: ubåtens detaljer i krämvitt (Sanna 2026-12-03: "cream keeps a little contrast"; förut gult #FFCF3A, bilden i lager/ubat/original/ubat-gul.png)   // ljust turkos inne i ubåten (Sanna 2026-12-02, prov/revet.html 959f672f; förut plommon)
// Besättningen (Sanna 2026-12-02, 250f662a): apan kör i stora fönstret, gosedjursleoparden åker i lilla. Alpackan står på sanden.
const FON = 'alfons';
let UBN = 0;
const ubPunkt = (x, y, k, rot, [px, py]) => { const a = rot * Math.PI / 180, s = k * UF.k; return [x + s * (px * Math.cos(a) - py * Math.sin(a)), y + s * (px * Math.sin(a) + py * Math.cos(a))]; };
const nalleSvg = (kl = '') => `<g class="${kl}">${bild('/assets/rekvisita/nalle/cut/nalle-v2-ljus-tunn.png', 848, 856)}<g class="ans"></g></g>`;
// Gosedjursleoparden (676 × 867) med nallens kodansikte flyttat translate(-75 40), ansiktets mitt (350, 340), som leo() i prov/revet.html
const leoSvg = (kl = '') => `<g class="${kl}">${bild('/assets/rekvisita/gosedjur-leopard/cut/gosedjur-leopard.png', 676, 867)}<g transform="translate(-75 40)"><g class="ans"></g></g></g>`;
// Leoparden blinkar med ena ögat (drama 2 #12): nallens ansikte med vänstra ögat som en sluten båge
const leoVink = (mun = 0) => nalleAnsikte(0, mun).replace(/<g transform="translate\(352 246\)[^>]*>.*?<\/g>/, `<path d="M333 246 Q352 261 371 246" fill="none" stroke="#f3e6d6" stroke-width="12" stroke-linecap="round"/><path d="M333 246 Q352 261 371 246" fill="none" stroke="#140c08" stroke-width="7" stroke-linecap="round"/>`);
// o: rot, under (blått i glaset), alma { f, p } (ansikte och pose), nalle { blink, mun, titt, ute } (ute: nallen är inte i fönstret),
//    prop (propellerns vinkel i grader, undefined = stilla), lucka 0–1 (öppen), kik { y, rot, fram } (nallen i luckan: y uppåt i px, fram = framför tornet)
function ubat(p, x, y, k, o = {}) {
  const e = nod(p, 'ubat', (g, e) => { const n = ++UBN, [sx, sy, sr] = UF.stor, [lx, ly, lr] = UF.liten; e.id = 'ub' + n; g.id = e.id;
    const hl = (cx, cy, r, b) => `<path d="M${cx - r * .62} ${cy - r * .3} Q${cx - r * .4} ${cy - r * .7} ${cx} ${cy - r * .8}" fill="none" stroke="#fff" stroke-width="${b}" stroke-linecap="round" opacity=".7"/>`;
    g.innerHTML = `<defs><clipPath id="ufl${n}"><circle cx="${lx}" cy="${ly}" r="${lr + 4}"/></clipPath><clipPath id="ufs${n}"><circle cx="${sx}" cy="${sy}" r="${sr + 4}"/></clipPath>
      <clipPath id="ufu${n}"><rect x="-384.5" y="-400" width="900" height="800"/><circle cx="-326.5" cy="83.5" r="90"/></clipPath><clipPath id="ufk${n}"><rect x="-300" y="-900" width="600" height="${900 - 238}"/></clipPath></defs>
      <g class="kikbak" clip-path="url(#ufk${n})"><g class="kik"></g></g>
      <circle cx="${lx}" cy="${ly}" r="${lr + 6}" fill="${INNE}"/><g clip-path="url(#ufl${n})"><g class="nal"><g transform="translate(${lx} ${ly + 23}) scale(${(.21 * .78).toFixed(4)}) translate(-350 -340)">${leoSvg('nf')}</g></g>
        <circle class="tint" cx="${lx}" cy="${ly}" r="${lr + 4}" fill="#DDF6FF" opacity="0" style="mix-blend-mode:screen"/>${hl(lx, ly, lr, 8)}</g>
      <circle cx="${sx}" cy="${sy}" r="${sr + 6}" fill="${INNE}"/><g clip-path="url(#ufs${n})"><g transform="translate(${sx} ${sy}) scale(${sr / 152}) translate(${-sx} ${-sy})"><g class="alma" transform="translate(${sx - 215} ${sy - 182}) scale(.42) translate(512 ${L[FON].FOTTER}) translate(-512 ${-L[FON].FOTTER})"></g></g>
        <circle class="tint" cx="${sx}" cy="${sy}" r="${sr + 4}" fill="#DDF6FF" opacity="0" style="mix-blend-mode:screen"/>${hl(sx, sy, sr, 13)}</g>
      <g clip-path="url(#ufu${n})">${bild(LAG + 'ubat/ubat-tunn.png', UF.w, UF.h, `x="${-UF.w / 2}" y="${-UF.h / 2}"`)}</g>
      <mask id="ufm${n}" maskUnits="userSpaceOnUse" x="-600" y="-500" width="1200" height="1000"><g clip-path="url(#ufu${n})"><g mask="url(#kausfadem)">${bild(LAG + 'ubat/ubat-tunn.png', UF.w, UF.h, `x="${-UF.w / 2}" y="${-UF.h / 2}" filter="url(#vit)"`)}</g></g></mask>
      <g class="kaus" mask="url(#ufm${n})" style="mix-blend-mode:screen"><rect class="kausr" x="-700" y="-420" width="1400" height="760" filter="url(#kaustik)"/></g>
      <g class="prop"></g><g class="lucka"></g><g class="kikfram"></g>`;
    e.q = c => g.querySelector('.' + c);
    e.alma = L[FON].figur(0, 0, 1, e.q('alma')); e.alma.removeAttribute('transform'); const sk = e.alma.querySelector('.skugga'); if (sk) sk.style.display = 'none';
    e.kik = document.createElementNS(NS, 'g'); e.kik.innerHTML = leoSvg('kn'); });
  const rot = o.rot ?? -2; tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(k * UF.k).toFixed(4)})`);
  // Glaset under vattnet: ingen hinna över apan och leoparden, bara glansen (Sanna 2026-12-03: först "för mörka" med #6FA6E8 0,18, sedan "bleka" med ljust screen-sken)
  // o.sken 0–1: ett svagt turkost sken på apan i stora fönstret (stenen glimmar, drama 2 #10)
  const tn = e.g.querySelectorAll('.tint'); tn[0].setAttribute('opacity', 0); tn[1].setAttribute('fill', '#6FF2DF'); tn[1].setAttribute('opacity', f1(.32 * (o.sken || 0)));
  // ljusnätet på skrovet i grunt vatten (drama 2 #9) och lyktans läge (drama 2 #4)
  const grunt = o.under ? 1 - del(.12, .4, DJUP_NU) : 0; e.q('kaus').style.display = grunt > .02 ? '' : 'none';
  if (grunt > .02) { e.q('kaus').setAttribute('opacity', f1(.18 * grunt))   /* svagare ljusnät på skrovet (Sanna 2026-12-03 kväll 0:38: "reduce sun shadows on the top of ubåt"; förut .5) */; e.q('kausr').setAttribute('transform', `translate(${f1(((-NU * 40) % 700 + 700) % 700 - 350)} 0)`); }
  if (o.under && !LYKT_U) LYKT_U = { x, y, k, rot };
  if (!e.kant) { e.kant = 1; window.kant?.lagg(e.g); }   // vita kanten: 7 px inbakad (ubat-tunn.png, 1 %; förut 12 px i ubat.png) + 3 px handklippt kant i kod (skillen vita-kanter, Sanna 2026-12-03 "polish white rim")
  // alpackan
  const a = o.alma || {}; L[FON].rita(e.alma, a.f || L[FON].param('glad'), { ...L[FON].POSE0, ...(a.p || {}) });   // o.alma = figuren i stora fönstret (apan)
  // nallen i lilla fönstret
  const nl = o.nalle || {}; e.q('nal').style.display = nl.ute ? 'none' : '';
  e.q('nf').querySelector('.ans').innerHTML = nl.vink ? leoVink(nl.mun || 0) : nalleAnsikte(nl.blink || 0, nl.mun || 0);
  e.q('nf').setAttribute('transform', nl.titt ? `translate(${nl.titt[0] * 18} ${nl.titt[1] * 18})` : '');
  // propellern: två blad som ses från sidan, vinkeln a (grader)
  const [qx, qy] = UF.prop, v = (o.prop || 0) * Math.PI / 180, bl = [0, Math.PI].map(b => Math.cos(v + b)), surr = o.surr || 0;
  e.q('prop').innerHTML = (surr > .05 ? `<ellipse cx="${qx}" cy="${qy}" rx="20" ry="92" fill="${GUL}" opacity="${(.35 * surr).toFixed(2)}"/>` : '') + (() => { const blad = bl.map(c => `<ellipse cx="${qx}" cy="${f1(qy - 47 * c)}" rx="19" ry="${f1(Math.max(4, 45 * Math.abs(c)))}"/>`).join(''), nav = `<circle cx="${qx + 10}" cy="${qy}" r="18"/>`;
    // vit kant runt hela propellern i ett lager under, så att kanterna inte skär genom bladen och navet (feedback 0:32)
    return `<path d="M-358.6 -4.9 A94 94 0 0 0 -358.6 171.8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><g fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round">${blad}${nav}</g><g fill="${GUL}">${blad}</g><g fill="${GUL_M}">${nav}</g>`; })();
  // luckan: gångjärnet till vänster, öppnas uppåt
  const [hx, hy] = UF.lucka, lu = o.lucka || 0;
  e.q('lucka').innerHTML = `<ellipse cx="${hx}" cy="${hy + 4}" rx="44" ry="11" fill="#1D7F77" opacity="${f1(lu)}"/><g transform="rotate(${f1(-100 * lu)} ${hx - 44} ${hy})"><ellipse cx="${hx}" cy="${hy}" rx="46" ry="12" fill="${GUL}" stroke="#fff" stroke-width="6" paint-order="stroke"/><circle cx="${hx}" cy="${hy - 10}" r="7" fill="${GUL_M}"/></g>`;
  // nallen kikar upp ur luckan (bakom tornet), eller står framför det när den kommit upp
  const kk = o.kik; e.q('kik').innerHTML = ''; e.q('kikfram').innerHTML = '';
  if (kk) { const pl = kk.fram ? e.q('kikfram') : e.q('kik'); pl.appendChild(e.kik); e.kik.querySelector('.ans').innerHTML = nalleAnsikte(kk.blink || 0, kk.mun || 0);
    e.kik.firstChild.setAttribute('transform', `translate(${hx} ${hy + 330 - kk.y}) rotate(${f1(kk.rot || 0)} 0 0) scale(${(.34 * .78).toFixed(4)}) translate(-338 -845)`); }
  return e;
}
// Var en punkt på ubåten (i bildens koordinater, mitten 0, 0) ligger i världen
const ubSak = (u, pt) => ubPunkt(u.x, u.y, u.k, u.rot ?? -2, pt);
// Vattnet framför skrovet i ytan: havsblått, genomskinligt, bara över ubåten (maskat med ubåtens egen siluett), skum där skrovet möter ytan.
function vatten(t, e, u, yta = YTA) {
  const [cx, cy, a, b] = UF.skrov, s = u.k * UF.k, X = u.x + cx * s, Y = u.y + cy * s, A = a * s, B = b * s, dy = (yta - Y) / B;
  const halv = Math.abs(dy) < 1 ? A * Math.sqrt(1 - dy * dy) : 0, d = vagLinje(X - A - 300, X + A + 300, yta, 5, 260, t * 1.6);
  let h = `<mask id="m${e.id}" maskUnits="userSpaceOnUse" x="-600" y="-600" width="3200" height="2400"><use href="#${e.id}" filter="url(#vit)"/></mask>
    <g mask="url(#m${e.id})"><path d="${d} L${X + A + 300} 1400 L${X - A - 300} 1400 Z" fill="${HAV[1]}" opacity=".42"/><path d="${d} L${X + A + 300} 1400 L${X - A - 300} 1400 Z" fill="${HAV[0]}" opacity=".18"/></g>`;
  if (halv > 20) h += `<path d="${vagLinje(X - halv - 20, X + halv + 20, yta, 5, 260, t * 1.6)}" fill="none" stroke="#fff" stroke-width="${f1(9 * Math.sqrt(s / .6))}" stroke-linecap="round" opacity=".9"/>` +
    `<g fill="#fff" opacity=".85">${[[-1, 0, 14], [-1.08, 6, 9], [1, -2, 13], [1.07, 5, 8]].map(([q, dd, r], i) => `<circle cx="${f1(X + q * (halv + 25) + Math.sin(t * 1.3 + i) * 4)}" cy="${f1(yta + dd + Math.sin(t * 1.6 + i) * 3)}" r="${r}"/>`).join('')}</g>`;
  ra(R(), 'vatten', h);
}

// ============ SAKERNA (scener/lager/saker, ansikten i kod som i revet.html) ============
const blinkS = (t, fas) => { const q = ((t + fas) % 3.1 + 3.1) % 3.1; return q < .16 ? Math.max(.08, Math.abs(q - .08) / .08) : 1; };
const ansikte = (ogon, kinder, [mx, my, mb], r, b, glad = 0) =>
  kinder.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.1}" ry="${r * .65}" fill="#ec8f96" opacity=".8"/>`).join('')
  + ogon.map(([x, y]) => glad > .5 ? `<path d="M${x - r * .7} ${y + r * .2} Q${x} ${y - r * .8} ${x + r * .7} ${y + r * .2}" fill="none" stroke="#140c08" stroke-width="${r * .3}" stroke-linecap="round"/>`
    : `<g transform="translate(${x} ${y}) scale(1 ${b.toFixed(3)})"><ellipse rx="${r * .73}" ry="${r}" fill="#140c08" stroke="#f3e6d6" stroke-width="${r * .12}"/>${b > .5 ? `<circle cx="${-r * .23}" cy="${-r * .38}" r="${r * .27}" fill="#fff"/>` : ''}</g>`).join('')
  + (glad > .5 ? `<path d="M${mx - mb * .55} ${my - mb * .2} Q${mx} ${my + mb * .9} ${mx + mb * .55} ${my - mb * .2}Z" fill="#5a2a22"/>` : `<path d="M${mx - mb / 2} ${my - mb * .12} Q${mx} ${my + mb * .45} ${mx + mb / 2} ${my - mb * .12}" fill="none" stroke="#3a2a22" stroke-width="${r * .22}" stroke-linecap="round"/>`);
// Papegojfisken (803 × 615, nosen åt vänster), simmar alltid åt vänster. (x, y) mitten, h höjden i px.
function fisk(p, x, y, h, t, o = {}) {
  const e = nod(p, 'fisk', g => { const b = bild(LAG + 'saker/fisk.png', 803, 615);
    g.innerHTML = `<g class="sv"><g clip-path="url(#fsvans)">${b}</g></g><g clip-path="url(#fkropp)">${b}</g><g class="ans"></g>`; });
  // o.sx: 1 = nosen åt vänster, -1 = åt höger, däremellan vänder den (Sanna 2026-12-03: "maybe it can turn too"); o.svans: stjärtens utslag (grader)
  const sx = o.sx ?? 1, sv = o.svans ?? 9, k = h / 615;
  tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1((o.rot || 0) + Math.cos(t * 1.3) * 2.2)}) scale(${(k * sx).toFixed(4)} ${k.toFixed(4)}) skewY(${f1(-Math.sin(t * 6 - .9) * sv * .18)}) translate(-400 -310)`);
  e.g.querySelector('.sv').setAttribute('transform', `translate(572 0) skewY(${f1(Math.sin(t * 6) * sv)}) translate(-572 0)`);
  e.g.querySelector('.ans').innerHTML = ansikte([[150, 235]], [[175, 335]], [72, 330, 46], 40, o.b ?? blinkS(t, .6), o.glad); return e;
}
// Turkosa krabban (rekvisita/krabba-turkos, 954 × 754) ersätter maneten i sång v3 (Sanna 2026-12-03). Ansiktet i kod, som snäckan.
// Den guppar lätt och vickar från sida till sida som om den trippar; klorna följer kroppen. h = höjden, gp = guppets fas (radianer).
const KRABBA = '/assets/rekvisita/krabba-turkos/cut/krabba-turkos.png';
function krabba(p, x, y, h, t, o = {}) {
  const gp = o.fas ?? t / 2.8 * 2 * Math.PI, ner = -Math.sin(gp);
  const e = nod(p, 'krabba', g => g.innerHTML = bild(KRABBA, 954, 754) + '<g class="ans"></g>');
  const k = h / 754; tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(gp * .5) * 5)}) scale(${(k * (1 + .04 * ner)).toFixed(4)} ${(k * (1 - .04 * ner)).toFixed(4)}) translate(-477 -470)`);
  e.g.querySelector('.ans').innerHTML = ansikte([[405, 400], [550, 400]], [[350, 465], [605, 465]], [477, 465, 60], 42, blinkS(t, 1.7), o.glad); return e;
}
const sjostjarna = (p, t, x = 1080, y = 1000, h = 150) => { const e = nod(p, 'stjarna', g => g.innerHTML = bild(LAG + 'saker/sjostjarna.png', 795, 769) + '<g class="ans"></g>');
  tr(e, `translate(${x} ${y}) rotate(-9) scale(${(h / 795).toFixed(4)}) translate(-397 -400)`);
  e.g.querySelector('.ans').innerHTML = ansikte([[345, 365], [450, 365]], [[300, 425], [495, 425]], [397, 430, 60], 44, blinkS(t, 2.4)); };
// Små gula fiskar (fisk-gul.png 839 × 651, nosen åt vänster). pts: [[x, y, skala]]; v = fart åt vänster (simmar alltid åt vänster).
function smafisk(p, x, y, sk, t, i, rot = null, vand = false) {
  const e = nod(p, 'gul', g => { const b = bild(LAG + 'saker/fisk-gul.png', 839, 651); g.innerHTML = `<g class="sv"><g clip-path="url(#gsvans)">${b}</g></g><g clip-path="url(#gkropp)">${b}</g><g class="ans"></g>`; });
  tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot ?? Math.cos(t * 1.5 + i * 1.3) * 2)}) scale(${((vand ? -95 : 95) / 839 * sk).toFixed(4)} ${(95 / 839 * sk).toFixed(4)}) translate(-418 -328)`);
  e.g.querySelector('.sv').setAttribute('transform', `translate(590 0) skewY(${f1(Math.sin(t * 4.2 + i * 1.7) * 9)}) translate(-590 0)`);
  e.g.querySelector('.ans').innerHTML = ansikte([[168, 253]], [[193, 353]], [90, 348, 46], 40, blinkS(t, i * .37));
}
// Stimmet som en lös grupp (Sanna 2026-12-03, andra omgången: "de gula fiskarna i stimmet ska komma med som en grupp och inte som en linje
// eller formation"): 13 fiskar utspridda i en oval (inte ett mönster), var och en med egen takt och egen liten slinga, så att gruppen
// lever men håller ihop. (Förut: nio fiskar i en romb som simmade i samma våg, och i refräng 1 en båge.) t i scenens tid.
const STIM = Array.from({ length: 13 }, (_, i) => { const a = hash(i + 300) * 2 * Math.PI, r = .25 + .75 * Math.sqrt(hash(i + 330));
  return [Math.cos(a) * r * 240, Math.sin(a) * r * 115, .72 + .32 * hash(i + 360)]; }).sort((a, b) => a[2] - b[2]);   // de mindre (längre bort) först
// Naturligare (Sanna 2026-12-03 kväll, 0:41: "make fishes swim a bit naturally"): varje fisk har två överlagrade slingor (inte en ren sinus),
// korta ryck framåt då och då, nosen följer sin egen fart upp och ner, egen stjärttakt, och vid in- och utsimning (dx, dy) kommer de var för sig:
// fiskarna längst fram först, de bakre släpar efter (lag 0,7–1,35), så att gruppen inte glider in som en stel platta.
const stimXY = (t, i, dx, dy, w) => { const lag = .7 + .65 * hash(i + 420), ryck = 26 * Math.max(0, Math.sin(t * .9 * w + i * 2.9)) ** 6;
  return [dx * lag + 18 * Math.sin(t * .4 * w + i * 2.3) + 9 * Math.sin(t * 1.1 * w + i * .7) + ryck, dy * lag + 12 * Math.sin(t * .75 * w + i * 1.9) + 5 * Math.sin(t * 1.6 * w + i * 3.1)]; };
const stim = (p, t, X, Y, sk = 1, vand = false, dx = 0, dy = 0) => STIM.forEach(([ox, oy, s], i) => {
  const w = 1 + .35 * hash(i + 390), [ax, ay] = stimXY(t, i, dx, dy, w), [bx, by] = stimXY(t + .05, i, dx, dy, w);
  const lut = klm(Math.atan2(by - ay, Math.abs(bx - ax) + 2) * 180 / Math.PI * .6, -14, 14);   // nosen upp eller ner med farten
  smafisk(p, X + (ox + ax) * sk, Y + (oy + ay) * sk, s * sk, t * (.85 + .3 * hash(i + 450)) + i * .17, i, (vand ? 1 : -1) * lut, vand); });
// Stimmet simmar MED ubåten (Sanna 2026-12-03, "items snap in and out"): fast plats framför och ovanför ubåten i världen, nosen åt samma håll
// som ubåten (åt höger), så att det står på samma ställe i helbild och närbild och aldrig poppar in eller ut i ett klipp. dx: extra förskjutning
// (in bakifrån: negativ, iväg framåt: positiv). Ritas i figurlagret före ubåten.
const STIM_REL = [430, -360];
const foljStim = (t, u, dx = 0, dy = 0) => { const s = u.k / UR.k; stim(F(), t, u.x + STIM_REL[0] * s, u.y + STIM_REL[1] * s, s, true, dx, dy); };

// ============ FIGURERNA (v2-riggarna, som 008 och prov/discot.html) ============
const FAS = { alma: 0, elsa: 1.1, alfons: 2.0 };
const blinkF = (f, t, n) => { const q = ((t + (FAS[n] || 0)) % 3.1 + 3.1) % 3.1; return q > 2.96 ? { ...f, lock: [1, 1] } : f; };
const rentOga = f => { if (!f.glad) return f; const m = Math.max(...f.glad); return m < 0.5 ? { ...f, glad: [0, 0] } : { ...f, glad: [1, 1] }; };
// mimik: [[tid, uttryck], …] byts mjukt på 0,25 s, blinkar
const mim = (n, t, lista) => { let i = 0; while (i + 1 < lista.length && t >= lista[i + 1][0]) i++;
  const u = x => typeof x === 'string' ? L[n].param(L[n].UTTRYCK[x] ? x : 'jatteglad') : x, f = i ? rentOga(L[n].blanda(u(lista[i - 1][1]), u(lista[i][1]), del(lista[i][0], lista[i][0] + 0.25, t))) : u(lista[0][1]);
  return blinkF(f, NU, n); };
// o-mun (blubb, blåsa): munnen ett litet o
const oMun = (f, k = 1) => k <= 0 ? f : { ...f, streck: k > .5 ? 0 : 1, mun: [10 * k, 12 * k, 0, 468], glad: [0, 0] };
// Armarna i höjd (008:s armHojd), vinkningen vinkV (006 v2 / 008).
const VILA = { elsa: -44, alfons: -44, alma: -44 }, UTARM = { elsa: 20, alfons: 20, alma: 12 };
function armHojd(l, fig, f, p, { h = [0, 0], k = [0, 0] }) {
  const kr = fig.querySelector('.kropp').getAttribute('transform') || '', sy = +(kr.match(/scale\([-\d.e]+[ ,]+([-\d.e]+)/) || [0, 1])[1], sank = +(kr.match(/translate\(0[ ,]+([-\d.e]+)/) || [0, 0])[1], FT = L[l].FOTTER;
  ['l', 'r'].forEach((n, i) => { const kk = klm(k[i]); if (kk < 0.004) return; const [x, y] = L[l].RIGG['arm-' + n], s = i ? -1 : 1, A0 = (f.armar || [0, 0])[i] + (p.armar || [0, 0])[i], A = mix(A0, h[i] - VILA[l], k[i]), H = (A + VILA[l]) * Math.PI / 180, u = UTARM[l] * kk;
    const e = fig.querySelector('.arm-' + n); e.setAttribute('opacity', 1); e.setAttribute('transform', `translate(${-s * u * Math.cos(H)} ${(FT - y) * (1 - sy) + sank - u * Math.sin(H)}) rotate(${s * A} ${x} ${y})`); });
}
const svingV = u => { const x = Math.sin(2 * Math.PI * 1.25 * u); return Math.sign(x) * Math.abs(x) ** 0.8; };
function vinkV(u, W, { bas = 24, amp = 20, arm = 0 } = {}) {
  const upp = pop(klm((u - 0.1) / 0.6)) * (1 - del(W - 0.6, W, u)), env = del(0.4, 0.8, u) * (1 - del(W - 0.8, W - 0.35, u)), v = svingV(Math.max(0, u - 0.5)) * env, e = svingV(Math.max(0, u - 0.58)) * env, d = arm ? 1 : -1, par = x => arm ? [0, x] : [x, 0];
  return { hoj: { h: par(bas + amp * v), k: par(upp) }, luta: -d * (1.5 * upp + 1.8 * v), x: -d * 5 * v, rikt: d * 0.1 * upp, strack: 0.012 * upp * (1 - 0.5 * Math.abs(v)), oron: [3 * e, 3 * e], svans: 8 * e };
}
// figuren: (x, y) fötterna, s skala (0,58 = 430 px kropp), f ansikte, o pose (+ hoj: armHojd)
function djur(p, n, x, y, s, f, o = {}) {
  const e = nod(p, 'djur-' + n, (g, e) => { e.fig = L[n].figur(0, 0, 1, g); });
  tr(e, `translate(${f1(x)} ${f1(y)}) scale(${s}) translate(-512 ${-L[n].FOTTER})`); e.fig.removeAttribute('transform');
  const { hoj, ...po } = o, pp = { ...L[n].POSE0, ...po }; L[n].rita(e.fig, f, pp); if (hoj) armHojd(n, e.fig, f, pp, hoj); return e;
}
// Dansens gung (prov/discot.html gung, lk-figur 3c): tyngden åt sidan och ner på slaget, huvudet 0,22 slag senare.
function gung(x, k = 1) {
  const s = GUNG(x), e = GUNG(x - 0.22), ee = GUNG(x - 0.4), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  return { x: 34 * s * k, luta: 4 * s * k, lyft: -16 * (1 - ner) * k, strack: -0.028 * ner * k, bred: 0.018 * ner * k, rikt: 0.1 * e * k,
    upp: 0.12 * (0.5 - ner) * k, svans: -9 * ee * k, oron: [5 * e * k, 5 * e * k], armar: [7 * ee * k, -7 * ee * k],
    benY: [-26 * Math.max(0, s) * k, -26 * Math.max(0, -s) * k], ben: [5 * Math.max(0, s) * k, 5 * Math.max(0, -s) * k] };
}
// Nallen utanför ubåten (missödet): (x, y) mitten av kroppen, h höjden, rot grader.
function nalleUte(p, x, y, h, rot, t, o = {}) {
  const e = nod(p, 'nalleute', g => g.innerHTML = leoSvg('nu'));
  tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(h / 867).toFixed(4)}) translate(-338 -434)`);
  e.g.querySelector('.ans').innerHTML = nalleAnsikte(o.blink ?? ((t % 3.3) > 3.16 ? 1 : 0), o.mun || 0); return e;
}

// ============ BUBBLOR, GLITTER ============
// Bubblorna (Sanna 2026-12-03 "polish the underwater bubbles"): genomskinliga såpbubblor, inte fyllda bollar. Tunn vit kant,
// svag ton inuti (turkos för de turkosa, ljusblå annars), en färgad ring innanför kanten, en glansbåge och en liten glansprick.
const bubbla = (x, y, r, turkos = false, op = 1) => { if (r < 1) return ''; const X = f1(x), Y = f1(y), k = Math.max(2.5, 1.5 + r * .06);
  return `<g opacity="${(op * (turkos ? 1 : .9)).toFixed(3)}"><circle cx="${X}" cy="${Y}" r="${f1(r)}" fill="${turkos ? '#7FE6D9' : '#DFF3FF'}" fill-opacity="${turkos ? .28 : .14}"/>`
    + `<circle cx="${X}" cy="${Y}" r="${f1(r - k * 1.2)}" fill="none" stroke="${turkos ? '#4FD4C4' : '#BFE6FF'}" stroke-width="${f1(k * 1.4)}" opacity="${turkos ? .6 : .35}"/>`
    + `<circle cx="${X}" cy="${Y}" r="${f1(r)}" fill="none" stroke="#fff" stroke-width="${f1(k)}" opacity=".95"/>`
    + `<path d="M${f1(x - r * .62)} ${f1(y - r * .1)}A${f1(r * .64)} ${f1(r * .64)} 0 0 1 ${f1(x - r * .1)} ${f1(y - r * .62)}" fill="none" stroke="#fff" stroke-width="${f1(Math.max(2, r * .11))}" stroke-linecap="round" opacity=".9"/>`
    + `<circle cx="${f1(x + r * .38)}" cy="${f1(y - r * .38)}" r="${f1(Math.max(1.5, r * .08))}" fill="#fff" opacity=".85"/></g>`; };
// En bubbla som föds på ordet t0 vid (x, y), stiger och poppar efter liv sekunder (ett litet poff).
function stigBubbla(S, t0, x, y, r, { liv = 1.4, upp = 260, turkos = false, sv = 0, fas = 0 } = {}) {
  const u = S - t0; if (u < 0 || u > liv + 0.25) return '';
  if (u > liv) { const k = (u - liv) / 0.25; return Array.from({ length: 6 }, (_, i) => { const v = i * Math.PI / 3, rr = r * (1 + .9 * k);
    return `<circle cx="${f1(x + rr * Math.cos(v) + sv)}" cy="${f1(y - upp + rr * Math.sin(v))}" r="${f1(r * .16 * (1 - k))}" fill="#fff"/>`; }).join(''); }
  const g = pop(u / 0.22), q = u / liv; return bubbla(x + 14 * Math.sin(u * (5 - fas * .25) + t0 + fas) + sv * q, y - upp * (q * q * .3 + q * .7), r * g, turkos);
}
// En puff: n bubblor i en lös klunga, aldrig i rad (Sanna 2026-12-03, "make sure bubbles dont move in rows"): egen plats, storlek,
// start, fart, sidodrift och svaj per bubbla. (x, y) klungans mitt, r medelradien, o: liv, upp, sv (drift åt sidan), sprid (x-bredd i r).
const puff = (S, t0, x, y, n, r, o = {}) => Array.from({ length: n }, (_, j) => { const h = i => hash(t0 * 31.7 + j * 7.3 + i * 1.9);
  return stigBubbla(S, t0 + 0.25 * h(1), x + (h(2) - .5) * r * (o.sprid ?? 4), y + (h(3) - .5) * r * 2, r * (.55 + .9 * h(4)),
    { liv: (o.liv ?? 1.6) * (.8 + .45 * h(5)), upp: (o.upp ?? 420) * (.7 + .6 * h(6)), sv: (o.sv ?? 0) + (h(7) - .5) * 90, fas: h(8) * 6.28, turkos: o.turkos }); }).join('');
const gnista = (x, y, r, farg = '#FFE27A') => `<path d="M${f1(x)} ${f1(y - r)}Q${f1(x + r * .16)} ${f1(y - r * .16)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * .16)} ${f1(y + r * .16)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * .16)} ${f1(y + r * .16)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * .16)} ${f1(y - r * .16)} ${f1(x)} ${f1(y - r)}Z" fill="${farg}" stroke="#fff" stroke-width="${f1(r * .14)}" paint-order="stroke"/>`;
// Glittret i en ring runt sakens egen form (ellips rx, ry kring (x, y)), tänds på ordet t0 och tonar bort på 0,9 s.
// Glittret är mildare (Sanna 2026-12-03, "sparkles more subtle"): högst 5 gnistor, mindre, 75 % täckning; förut 7–10 och 12–22 px.
function glans(S, t0, x, y, rx, ry, n = 7, d = 0.9) {
  const u = (S - t0) / d; if (u < 0 || u > 1) return ''; n = Math.min(n, 5);
  return '<g opacity=".75">' + Array.from({ length: n }, (_, i) => { const v = i * 2 * Math.PI / n + t0, k = klm((u - i * 0.04) / 0.5), sk = pop(k) * (1 - del(.6, 1, u)), r = (8 + 5 * (i % 2)) * sk * (rx > 300 ? 1.4 : 1);
    return r > .5 ? gnista(x + rx * (1 + .08 * u) * Math.cos(v), y + ry * (1 + .08 * u) * Math.sin(v), r, i % 3 ? '#FFE27A' : '#fff') : ''; }).join('') + '</g>';
}

// "Där solen glittrar! (Glittrar!)" i alla tre refrängerna (sång v3, Sanna 2026-12-03, i stället för bubbelringen).
// Ritas i bild (#over) över allt, så den håller över klippet i sista refrängen. Tiderna i v2-tid: t = [sol, glittrar, ekot, slut].
// Varma solstrålar faller in snett uppifrån höger och tonar upp på "solen"; glitter tänds i vattnet i två vågor, en per "glittrar".
const SOL = [1620, -120];
const GL = Array.from({ length: 16 }, (_, i) => [140 + 1640 * hash(i + 11), 110 + 620 * hash(i + 41), i % 2, hash(i + 71)]);   // x, y, våg, fördröjning
function solGlitter(S, [tSol, tG1, tG2, tSlut]) {
  if (S < tSol - 0.05 || S > tSlut + 0.5) return '';
  const in_ = del(tSol - 0.05, tSol + 0.35, S), ut = 1 - del(tSlut - 0.15, tSlut + 0.45, S), a = in_ * ut; if (a <= 0) return '';
  const fl = .85 + .15 * Math.sin(S * 6);   // strålarna andas lite
  const stralar = [[-.62, 120], [-.44, 85], [-.27, 140], [-.1, 95], [.06, 70]].map(([v, w], i) => {
    const vv = v + .03 * Math.sin(S * .9 + i), L = 1700, cx = SOL[0] + L * Math.sin(vv - .5), cy = SOL[1] + L * Math.cos(vv - .5), nx = Math.cos(vv - .5) * w, ny = -Math.sin(vv - .5) * w;
    return `<path d="M${f1(SOL[0])} ${f1(SOL[1])} L${f1(cx - nx)} ${f1(cy - ny)} L${f1(cx + nx)} ${f1(cy + ny)} Z" fill="url(#solstral)" opacity="${f1(.95 * fl * (i % 2 ? .8 : 1))}"/>`; }).join('');
  const glitter = GL.map(([x, y, vag, d], i) => { const t0 = (vag ? tG2 : tG1) - 0.05 + d * 0.35, u = (S - t0) / 1.1; if (u < 0 || u > 1) return '';
    const r = (14 + 12 * (i % 3)) * pop(u / 0.25) * (1 - del(.55, 1, u)) * (1 + .15 * Math.sin(S * 14 + i));
    return r > .5 ? `<g transform="rotate(${f1(25 * u)} ${f1(x)} ${f1(y)})">${gnista(x, y, r, i % 3 ? '#FFE27A' : '#fff')}</g>` : ''; }).join('');
  return `<g opacity="${a.toFixed(3)}"><defs><radialGradient id="solstral" cx="${SOL[0]}" cy="${SOL[1]}" r="1500" gradientUnits="userSpaceOnUse">`
    + `<stop offset="0" stop-color="#FFF0A0" stop-opacity="1"/><stop offset=".6" stop-color="#FFEFA6" stop-opacity=".55"/><stop offset="1" stop-color="#FFF1B0" stop-opacity="0"/></radialGradient>`
    + `<filter id="solmjuk" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter></defs>`
    + `<g style="mix-blend-mode:screen" filter="url(#solmjuk)">${stralar}</g>`
    + `<circle cx="${SOL[0]}" cy="${SOL[1] + 60}" r="300" fill="#FFE27A" opacity=".7" filter="url(#solmjuk)" style="mix-blend-mode:screen"/></g>`
    + (glitter ? `<g opacity="${f1(ut)}">${glitter}</g>` : '');
}

// ============ SÅNG V2: RESAN, BUBBLORNA MED NÅGOT I, SNÄCKAN OCH SJÖHÄSTEN (storyboard-v3, 2026-12-03) ============
// Resan över långa revet. Utsnitt B (Sanna 2026-12-03: "B close on window, but a bit higher"): z 2,4 på stora fönstret, kameran lite högre
// så att tornet syns och korallerna glider förbi nertill. C (z 3,2, närbild apan) för reaktioner. pan följer sångtiden, så revet står rätt över klippen.
// Resan går i verklig tid (v4), inte i scenens v2-tid: varp-tabellernas olika lutning (0,5–1,7) gav ryck i revets fart.
// t4(S) = v4-tiden för v2-tiden S (i ett hopp: hoppets v4-tid). FART i px per v4-sekund, 180 (förut 260 per v2-s, "åker för fort", Sanna 2026-12-03).
let PTAB = null;
// v5, nu v6 (2026-12-03): verklig tid är tiden i sången som spelas (P54 = V54[scen] i varp.js), så farten följer sången som spelas.
let P54 = null;
const t4 = S => { const T = PTAB; if (!T) return S; let r; if (S <= T[0][1]) r = T[0][0] + S - T[0][1];
  else { for (let i = 1; i < T.length && r === undefined; i++) { const [a3, a2] = T[i - 1], [b3, b2] = T[i]; if (S >= a2 && S <= b2) r = b2 === a2 ? a3 : a3 + (b3 - a3) * (S - a2) / (b2 - a2); }
    if (r === undefined) { const [z3, z2] = T[T.length - 1]; r = z3 + S - z2; } }
  return P54 ? lin(P54, r, 1, 0) : r; };
const FART = 180, RESA_Z = 2.05, NARA_Z = 3.2, panS = S => FART * t4(S);
const resaLage = (S, o = {}) => ({ ...urLage(S, o), x: UR.x + 40, y: (o.y ?? UR.y + 60) + 8 * Math.sin(t4(S) * 1.1), rot: (o.rot ?? -2) + 1.2 * Math.sin(t4(S) * 1.1 + 1) });   // guppet i verklig tid, jämnt
const resaKam = (u, z = RESA_Z, dy = -30) => { const [fx, fy] = fonsterMitt(u); kam(z, fx + 60 / z, fy + dy / z); };
// Fartbubblor i bild (i #over): glider åt vänster, så att farten syns även nära. styrka 0–1.
// Fartbubblorna: små bubblor som glider förbi med resan. De stiger jämnt (förut hoppade de 120 px var några sekunder när höjden
// slog runt), tonar in nedtill och ut upptill, och vickar mjukt. Allt i verklig tid (t4), så att farten är jämn.
const fartbubblor = (S, z = RESA_Z, styrka = 1) => { if (styrka <= 0) return ''; const t = t4(S);
  return `<g opacity="${f1(styrka)}">` + Array.from({ length: 10 }, (_, i) => {
    const v = FART * z * 1.1 * (.7 + .5 * hash(i + 4)), x = ((hash(i) * 2400 - t * v + 6 * Math.sin(t * 1.3 + i)) % 2400 + 2400) % 2400 - 240,
      sp = 40 + 30 * hash(i + 6), q = ((hash(i + 9) * 1100 + t * sp) % 1100) / 1100, y = 1060 - 1120 * q, r = (6 + 12 * hash(i + 2)) * Math.sqrt(z / 1.8);
    return bubbla(x, y, r, false, del(0, .12, q) * (1 - del(.8, 1, q))); }).join('') + '</g>'; };
// En hel resbild: revet, ubåten, korallerna framför och fartbubblorna. o: z, djup, alma, nalle, u (ubåtens läge), mitt (html mellan ubåten och korallerna framför).
function resa(S, o = {}) {
  const u = o.u || resaLage(S), z = o.z ?? RESA_Z, pan = o.pan ?? panS(S); resaKam(u, z, o.dy); revLangBak(tA(S), pan, { djup: o.djup, stjarna: o.stjarna, glest: o.glest });   // tA: havet håller andan   // o.pan: när ubåten stannar
  if (o.mittFore) o.mittFore();   // bakom ubåten (t.ex. stimmet som simmar med)
  const e = ubat(F(), u.x, u.y, u.k, { rot: u.rot, under: true, prop: 360 * S, surr: 1, alma: o.alma || ALMA(S, [[0, 'glad']]), nalle: o.nalle || NALLE(S), sken: o.sken });
  if (o.mitt) ra(F(), 'resamitt', o.mitt);
  revLangFram(tA(S), pan, { djup: o.djup, glest: o.glest }); ra(O(), 'fartbubblor', fartbubblor(S, z, o.fart ?? 1)); return u;
}
// Bubblan med något i (storyboard-v3 "Vad finns i bubblan?"): klar bubbla med en suddig turkos skugga av saken inuti.
// form: 'fisk' | 'manet' | 'snacka' | 'sjohast' | 'sten' | 'korall'. vick 0–1 rör skuggan. Ritas i världen. Spricker med sprickBubbla på ordet.
const SKUGGA = {
  fisk: r => `<ellipse cx="${f1(r * .06)}" cy="0" rx="${f1(r * .42)}" ry="${f1(r * .3)}"/><path d="M${f1(r * .4)} 0 L${f1(r * .68)} ${f1(-r * .22)} L${f1(r * .68)} ${f1(r * .22)}Z"/>`,
  krabba: r => `<ellipse cx="0" cy="${f1(r * .1)}" rx="${f1(r * .42)}" ry="${f1(r * .3)}"/><circle cx="${f1(-r * .45)}" cy="${f1(-r * .3)}" r="${f1(r * .16)}"/><circle cx="${f1(r * .45)}" cy="${f1(-r * .3)}" r="${f1(r * .16)}"/>` + [-1, 1].map(sd => [.3, .42, .54].map(v => `<rect x="${f1(sd > 0 ? r * .3 : -r * .5)}" y="${f1(r * (v - .02))}" width="${f1(r * .2)}" height="${f1(r * .07)}" rx="${f1(r * .035)}"/>`).join('')).join(''),
  manet: r => `<path d="M${f1(-r * .4)} ${f1(-r * .02)} A${f1(r * .4)} ${f1(r * .4)} 0 0 1 ${f1(r * .4)} ${f1(-r * .02)}Z"/>` + [-.27, -.09, .09, .27].map(d => `<rect x="${f1(r * d - r * .05)}" y="${f1(-r * .04)}" width="${f1(r * .1)}" height="${f1(r * .5)}" rx="${f1(r * .05)}"/>`).join(''),
  snacka: r => `<path d="M0 ${f1(r * .42)} L${f1(-r * .5)} ${f1(-r * .08)} Q${f1(-r * .45)} ${f1(-r * .5)} 0 ${f1(-r * .5)} Q${f1(r * .45)} ${f1(-r * .5)} ${f1(r * .5)} ${f1(-r * .08)}Z"/>`,
  korall: r => `<rect x="${f1(-r * .1)}" y="${f1(-r * .05)}" width="${f1(r * .2)}" height="${f1(r * .5)}" rx="${f1(r * .1)}"/>` + [[-.35, -.45, -.25], [0, -.55, 0], [.35, -.45, .25]].map(([dx, dy]) => `<path d="M0 ${f1(r * .05)} Q${f1(r * dx * .3)} ${f1(-r * .2)} ${f1(r * dx)} ${f1(r * dy)}" fill="none" stroke="#1D9A8E" stroke-width="${f1(r * .14)}" stroke-linecap="round"/>`).join(''),
  sten: r => `<path d="M${f1(-r * .22)} ${f1(-r * .4)} H${f1(r * .22)} L${f1(r * .5)} ${f1(-r * .12)} L0 ${f1(r * .45)} L${f1(-r * .5)} ${f1(-r * .12)}Z"/>`,
  sjohast: r => `<circle cx="${f1(-r * .05)}" cy="${f1(-r * .35)}" r="${f1(r * .2)}"/><ellipse cx="${f1(-r * .3)}" cy="${f1(-r * .32)}" rx="${f1(r * .16)}" ry="${f1(r * .07)}"/><ellipse cx="${f1(r * .02)}" cy="${f1(r * .05)}" rx="${f1(r * .2)}" ry="${f1(r * .3)}"/><path d="M${f1(r * .12)} ${f1(r * .3)} Q${f1(r * .2)} ${f1(r * .62)} ${f1(-r * .1)} ${f1(r * .55)}" fill="none" stroke="#1D9A8E" stroke-width="${f1(r * .1)}" stroke-linecap="round"/>`,
};
const fragaBubbla = (x, y, r, form, vick = 0, op = 1) => r < 1 ? '' : `<g opacity="${f1(op)}"><g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(8 * Math.sin(vick * 9))}) scale(${f1(1 + .05 * Math.sin(vick * 13))})" fill="#1D9A8E" opacity=".55" filter="url(#mjuk)">${SKUGGA[form](r)}</g>`
  + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#E8F6FF" fill-opacity=".22" stroke="#fff" stroke-width="${f1(Math.max(5, r / 11))}"/><circle cx="${f1(x - r * .38)}" cy="${f1(y - r * .38)}" r="${f1(r * .2)}" fill="#fff" opacity=".9"/>`
  + `<path d="M${f1(x + r * .5)} ${f1(y + r * .45)} A${f1(r * .7)} ${f1(r * .7)} 0 0 0 ${f1(x + r * .72)} ${f1(y + r * .05)}" fill="none" stroke="#fff" stroke-width="${f1(r * .06)}" stroke-linecap="round" opacity=".7"/></g>`;
// Bubblan spricker på ordet t0: ringen av droppar flyger ut på 0,4 s, glitter (glans) läggs till av scenen.
const sprickBubbla = (S, t0, x, y, r) => { const u = (S - t0) / 0.4; if (u < 0 || u > 1) return '';
  return Array.from({ length: 10 }, (_, i) => { const v = i * Math.PI / 5 + .2, d = r * (1 + .8 * ease(u)); return `<circle cx="${f1(x + d * Math.cos(v))}" cy="${f1(y + d * Math.sin(v))}" r="${f1(r * .07 * (1 - u))}" fill="#fff"/>`; }).join('')
    + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * (1 + .3 * u))}" fill="none" stroke="#fff" stroke-width="${f1(r * .05 * (1 - u))}" opacity="${f1(1 - u)}"/>`; };
// Turkosa snäckan (rekvisita/snacka-turkos, 997 × 903) med ansikte i kod, som fisken och sjöstjärnan. (x, y) mitten, h höjden.
function snacka(p, x, y, h, t, o = {}) {
  const e = nod(p, 'snacka', g => g.innerHTML = bild('/assets/rekvisita/snacka-turkos/cut/snacka-turkos.png', 997, 903) + '<g class="ans"></g>');
  tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1((o.rot || 0) + Math.sin(t * 1.1) * 1.5)}) scale(${(h / 903).toFixed(4)}) translate(-498 -451)`);
  e.g.querySelector('.ans').innerHTML = ansikte([[425, 470], [570, 470]], [[375, 545], [620, 545]], [498, 545, 64], 42, o.b ?? blinkS(t, 2.0), o.glad); return e;
}
// Turkosa sjöhästen (rekvisita/sjohast-turkos, 612 × 1146, nosen åt vänster) simmar upprätt med små gupp och vänds aldrig. Ögat och leendet i kod.
function sjohast(p, x, y, h, t, o = {}) {
  const e = nod(p, 'sjohast', g => g.innerHTML = bild('/assets/rekvisita/sjohast-turkos/cut/sjohast-turkos.png', 612, 1146) + '<g class="ans"></g>');
  tr(e, `translate(${f1(x)} ${f1(y + 14 * Math.sin(t * 2.2))}) rotate(${f1(Math.sin(t * 2.2 + .8) * 3)}) scale(${(h / 1146).toFixed(4)}) translate(-306 -573)`);
  e.g.querySelector('.ans').innerHTML = ansikte([[272, 205]], [[305, 282]], [178, 300, 44], 40, blinkS(t, 1.1), o.glad); return e;
}

// Turkosa stenen (lager/saker/sten.png, 600 × 520 ur sten.svg i dubbel storlek, en ädelsten), "En sten! Stenen är turkos" i v4 (Sanna 2026-12-03: "should be a gem";
// förut sjöhästen). Guppar lugnt och vänds aldrig. Ögonen och leendet i kod, på den nedre delen. (x, y) mitten, h höjden.
// o.strimma 0–1: en ljusstrimma far över stenen (maskad med stenens form), o.stralar 0–1: fyra korta strålar står ut ur den (drama 2 #10)
let STN = 0;
function sten(p, x, y, h, t, o = {}) {
  const e = nod(p, 'sten', g => { const n = ++STN; g.innerHTML = bild(LAG + 'saker/sten.png', 600, 520)
    + `<mask id="stm${n}" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="520">${bild(LAG + 'saker/sten.png', 600, 520, 'filter="url(#vit)"')}</mask>`
    + `<g mask="url(#stm${n})"><path class="strimma" d="M-70 0H40L-60 520H-170Z" fill="#fff" opacity="0"/></g><g class="stralar"></g><g class="ans"></g>`; });
  const sm = o.strimma ?? -1; e.g.querySelector('.strimma').setAttribute('opacity', sm > 0 && sm < 1 ? f1(.75 * Math.sin(Math.PI * sm)) : 0);
  e.g.querySelector('.strimma').setAttribute('transform', `translate(${f1(mix(0, 860, klm(sm)))} 0)`);
  const st = o.stralar || 0; e.g.querySelector('.stralar').innerHTML = st > .02 ? [-60, 30, 125, 210].map(v => { const a = v * Math.PI / 180, r0 = 300, r1 = 300 + 130 * st;
    return `<path d="M${f1(300 + r0 * Math.cos(a))} ${f1(260 + r0 * .87 * Math.sin(a))}L${f1(300 + r1 * Math.cos(a))} ${f1(260 + r1 * .87 * Math.sin(a))}" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity="${f1(.9 * st)}"/>`
      + `<path d="M${f1(300 + r0 * Math.cos(a))} ${f1(260 + r0 * .87 * Math.sin(a))}L${f1(300 + r1 * Math.cos(a))} ${f1(260 + r1 * .87 * Math.sin(a))}" stroke="#9FF5EA" stroke-width="14" stroke-linecap="round" opacity="${f1(st)}"/>`; }).join('') : '';
  tr(e, `translate(${f1(x)} ${f1(y + (o.stilla ? 0 : 12 * Math.sin(t * 2.2)))}) rotate(${f1((o.rot || 0) + (o.stilla ? 0 : Math.sin(t * 2.2 + .8) * 3))}) scale(${(h / 520).toFixed(4)}) translate(-300 -260)`);   // o.stilla: ligger på sanden
  e.g.querySelector('.ans').innerHTML = ansikte([[250, 250], [350, 250]], [[208, 300], [392, 300]], [300, 305, 48], 26, o.b ?? blinkS(t, 1.1), o.glad); return e;
}

// Turkosa korallen (lager/saker/korall-turkos.png, 291 × 323: revets orange korall omfärgad till turkos), "En korall! Korallen är
// turkos" i v4 (Sanna 2026-12-03: krabban visades på "korall"). Guppar lugnt, vänds aldrig. Ansiktet i kod på stammen. (x, y) mitten, h höjden.
function turkorall(p, x, y, h, t, o = {}) {
  const e = nod(p, 'turkorall', g => g.innerHTML = bild(LAG + 'saker/korall-turkos.png', 291, 323) + '<g class="ans"></g>');
  // o.botten: står i sanden, (x, y) = foten, sy sträcker den på höjden (kryper ihop / sträcker på sig), svajar kring foten
  if (o.botten) tr(e, `translate(${f1(x)} ${f1(y)}) rotate(${f1((o.rot || 0) + Math.sin(t * 1.7 + .5) * 2)}) scale(${(h / 323).toFixed(4)} ${(h / 323 * (o.sy ?? 1)).toFixed(4)}) translate(-146 -317)`);
  else tr(e, `translate(${f1(x)} ${f1(y + 8 * Math.sin(t * 2))}) rotate(${f1((o.rot || 0) + Math.sin(t * 1.7 + .5) * 3)}) scale(${(h / 323).toFixed(4)}) translate(-146 -162)`);
  e.g.querySelector('.ans').innerHTML = o.ansikte === false ? '' : ansikte([[105, 252], [133, 252]], [[94, 268], [144, 268]], [119, 268, 17], 9, blinkS(t, 0.6), o.glad); return e;   // o.ansikte false: utan ansikte (korallen i revet, Sanna 2026-12-03)
}

// ============ UPPTÄCKTEN (2026-12-03, "ubåten upptäcker sakerna") ============
// Ubåten åker, revet saktar in vid ett gömställe och ubåten glider fram och nosar mot det; på "lyft" (ordet då saken kommer fram)
// lyfter den nosen. o: fran (panoreringen räknas härifrån), in [a, b] revet saktar in, ut [c, d] åker igen, vid [S, x]: gömstället
// står vid x i bild när S, narma och nos: när ubåten glider fram och nosar ner. Ger stopp (revets fart 0–1), pan, gom (x i bild) och U (ubåten).
function upptackt({ fran, in: [a, b], ut = [1e9, 1e9 + 1], vid = [b + 1, 1330], narma = [a + .2, b + .4], nos = [a + .4, b - .2], lyft }) {
  const stopp = S => 1 - del(a, b, S) * (1 - del(ut[0], ut[1], S));
  const pan = S => { let s = 0; for (let x = fran; x < S; x += 0.02) s += stopp(Math.min(S, x + 0.01)) * Math.min(0.02, S - x); return panS(fran) + FART * s; };
  // MX räknas först när scenen spelas: panS beror på sångens tidtabell (PTAB), som kor() sätter efter att scenen laddats. Räknat vid
  // laddningen hamnade gömstället ca 650 px till höger, utanför bild, med bubblorna (v6, Sanna 2026-12-03: "the bubbles on finding things are gone").
  const MX = () => pan(vid[0]) + vid[1], gom = S => MX() - pan(S);
  // glest(w): revets koraller tas bort w px runt gömstället (världens x i båda lagren), så att det syns (Sanna 2026-12-03, "less other corals around it")
  const glest = w => ({ bak: [MX() - w, MX() + w], fram: [vid[1] - w + LANG_PX.fram * pan(vid[0]), vid[1] + w + LANG_PX.fram * pan(vid[0])] });
  const U = S => { const u = resaLage(S), k = del(...narma, S) * (1 - del(...ut, S)), n = del(...nos, S) * (1 - del(lyft - .15, lyft + .4, S));
    return { ...u, x: u.x + 60 * k, y: u.y + 35 * k - 12 * bula(S, lyft - .1, 0.6), rot: u.rot + 6 * n - 4 * bula(S, lyft - .1, 0.7) }; };
  return { stopp, pan, gom, U, glest };
}
// Sandhög i kod (gömmer en sak i sanden), samma sand som revets platta. (x, y) mitten nertill.
const sandhog = (x, y, rx, ry, farg = '#CFD9DC') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx * 1.15)}" ry="${f1(ry * 1.1)}" fill="${farg}" filter="url(#mjuk)"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${farg}"/>`
  + Array.from({ length: 9 }, (_, i) => `<circle cx="${f1(x + (hash(i) - .5) * rx * 1.5)}" cy="${f1(y - ry * .6 * hash(i + 5))}" r="${f1(2 + 2 * hash(i + 2))}" fill="#B7C4C9" opacity=".7"/>`).join('');

// ============ ÖVERGÅNGAR ============
// Bubbelövergången (ny, storyboarden): ett band av bubblor stiger genom bilden på 1,2 s och täcker den helt kring k = 0,5,
// då platsen byts. Bandets kanter är runda bubblor med vit kant. k 0–1. Skärmens koordinater (#over).
function bubbelvagg(k) {
  if (k <= 0 || k >= 1) return '';
  const c = mix(2050, -970, ease(k)), H = 800, kant = (y0, sgn) => Array.from({ length: 17 }, (_, i) => { const x = i * 125 - 40 + 40 * hash(i + (sgn > 0 ? 3 : 9)), r = 95 + 55 * hash(i * 3 + sgn), y = y0 + sgn * (r * .35 + 30 * hash(i + 5));
    return [x, y, r]; });
  const top = kant(c - H, -1), bot = kant(c + H, 1), all = [...top, ...bot];
  let s = `<rect x="-50" y="${f1(c - H)}" width="2020" height="${2 * H}" fill="#7FD9CC"/>`;
  s += all.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + 9)}" fill="#fff"/>`).join('') + all.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#7FD9CC"/>`).join('');
  s += all.map(([x, y, r]) => `<circle cx="${f1(x - r * .35)}" cy="${f1(y - r * .35)}" r="${f1(r * .18)}" fill="#fff" opacity=".9"/>`).join('');
  s += Array.from({ length: 22 }, (_, i) => { const x = hash(i + 40) * 1920, y = c - H + 80 + hash(i + 60) * (2 * H - 160), r = 22 + 50 * hash(i + 70);
    return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#bubbelglans)" stroke="#fff" stroke-width="7"/><circle cx="${f1(x - r * .35)}" cy="${f1(y - r * .35)}" r="${f1(r * .22)}" fill="#fff"/>`; }).join('');
  return `<g filter="url(#vaxi)">${s}</g>`;
}
// Glitter över hela revet i bild (drama 2 #1, andra "turkos" i "Allt är turkos, turkos!"), i sista refrängen och hejda.
const revGlitter = (S, t0) => [[190, 930], [560, 890], [920, 950], [1260, 905], [1650, 935], [380, 740], [1460, 770], [1080, 700]].map(([x, y], i) => glans(S, t0 + 0.05 * i, x, y, 120, 80, 5, 1.0)).join('');
// Kritirisen (008): mörkt utanför en cirkel runt (x, y) i bild.
const iris = (x, y, r) => form(O(), 'iris', { d: `M-20 -20H1940V1100H-20Z M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, 'fill-rule': 'evenodd', fill: '#0E3A37', filter: 'url(#vaxi)' });
const form = (p, typ, attr) => { const e = nod(p, typ, (g, e) => { e.f = document.createElementNS(NS, 'path'); g.appendChild(e.f); }); satt(e.f, attr); return e; };
// Klistermärken (skillen klistermarken), i bild. Siffrorna 3-2-1 på orden.
// Stora och mitt i bild (granskning-drama-flyt D1): märket landar 0,15 s före ordet och siffran ritas på 0,25 s, så att ettan hinner synas.
// t1 = tal eller [t1, t2, t3]: märket poppar som en bubbla då (på varsitt "Blubb").
const poff = (S, t0, x, y, r) => { const u = (S - t0) / 0.35; if (u < 0 || u > 1) return '';
  return Array.from({ length: 8 }, (_, i) => { const v = i * Math.PI / 4 + .3, d = r * (.8 + .7 * u); return `<circle cx="${f1(x + d * Math.cos(v))}" cy="${f1(y + d * Math.sin(v))}" r="${f1(14 * (1 - u))}" fill="#E8F7FF" stroke="#fff" stroke-width="4"/>`; }).join(''); };
// Borttagna (Sanna 2026-12-03 kväll: "remove the numbers counting"): tre21 ritar inget, så att nedräkningen inte har siffermärken i någon
// scen. Ubåtens sjunk per siffra och plasken är kvar. Ta bort raden nedan för att få tillbaka märkena.
const TRE21_AV = true;
const tre21 = (S, tider, x0 = 690, y = 230, dx = 270, d = 250, t1 = Infinity) => TRE21_AV ? '' : ['3', '2', '1'].map((n, i) => { const x = x0 + i * dx, t = Array.isArray(t1) ? t1[i] + 0.1 : t1;
  return klistermarke(S, { x, y, d, t0: tider[i] - 0.15, t1: t, siffra: n, tilt: [-5, 4, -4][i], ritSek: 0.25, skiva: '#4FD3C5', linje: '#0E4A45' }) + (Array.isArray(t1) ? poff(S, t1[i] - 0.05, x, y, d / 2) : ''); }).join('');


// ============ DELAT MELLAN SCENERNA ============
// Stranden: ubåten i ytan till höger, elefanten och apan på sanden till vänster (samma läge i alla strandbilder).
// Ubåten större i ytan (Sanna 2026-12-02: "bigger ubåt in water"): k 0,85 (förut 0,7), halvnära 1,5 = skrovet ca 60 % av höjden.
const UB = { x: 1290, y: YTA - 136, k: 0.85 }, ELSA = 330, ALF = 650, FS = 0.58, Z0 = 0.85 / (UF.k * UB.k);   // ubåten i ytan, figurerna på sanden
const HALV_U = (z = 1.5) => kam(z, UB.x, UB.y - 20), HEL = () => kam(1, 960, 540);
// Ubåten guppar kort på slaget och ligger stilla däremellan; sjunk = px nedåt (3-2-1)
const ubLage = (S, sjunk = 0) => ({ ...UB, y: UB.y + 6 * gupp(S) + sjunk, rot: -2 + 0.8 * Math.sin(S * .8) });
const ALMA = (S, lista, p = {}) => ({ f: mim(FON, S, lista), p });   // figuren i stora fönstret
const NALLE = (S, o = {}) => ({ blink: ((S + 1.3) % 3.3) > 3.16 ? 1 : 0, ...o });
// Leoparden reagerar som apan, 0,2 s efter (drama 2 #8): titt = dit apan tittade 0,2 s förut (−1–1), o-mun i den tysta takten paus [a, b],
// glad (sluter ögonen i bågar) en halv sekund efter ordet ord.
const leo = (S, titt, paus = [], ord = []) => { const d = 0.2, m = paus.reduce((a, [x, y]) => Math.max(a, del(x + d, x + d + .25, S) * (1 - del(y + d, y + d + .12, S))), 0);
  return NALLE(S, { titt: [klm(titt[0], -1, 1), klm(titt[1], -1, 1)], mun: .8 * m, ...(ord.some(t0 => S > t0 + d && S < t0 + d + .6) ? { blink: 1 } : {}) }); };
function strandFig(S, o = {}) {
  const e = o.elsa || {}, a = o.alma || {};   // alpackan bredvid elefanten (apan kör ubåten)
  const el = djur(F(), 'elsa', ELSA, SANDG, FS, e.f || mim('elsa', S, [[0, 'glad']]), { ...gung(takt(S), 0.25), ...(e.p || {}) });
  const al = djur(F(), 'alma', ALF, SANDG, FS, a.f || mim('alma', S, [[0, 'glad']]), { ...gung(takt(S) - 0.5, 0.25), ...(a.p || {}) });
  return { elsa: el, alma: al };
}
function strandUb(S, u, uo = {}) { const e = ubat(F(), u.x, u.y, u.k, { rot: u.rot, ...uo }); return e; }
// vinkningen: vänster arm, bort från svansen (Lila), u sekunder in, W lång
const vink = (u, W) => { const v = vinkV(u, W, { bas: 26, amp: 18 }); return { hoj: v.hoj, luta: v.luta, x: v.x, rikt: v.rikt, strack: v.strack, oron: v.oron, svans: v.svans }; };

// ett litet plask: droppar som far upp och faller (vit kant)
function stank(S, t0, x, y, n = 7, H = 90) { const u = S - t0; if (u < 0 || u > 0.7) return '';
  return Array.from({ length: n }, (_, i) => { const v = (i / (n - 1) - .5) * 2.2, vx = 260 * Math.sin(v), vy = H * 4 * (1 - Math.abs(v) / 2.4), X = x + (i - n / 2) * 60 + vx * u, Y = y - vy * u + 520 * u * u;
    return `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(11 * (1 - u))}" fill="#DDF1FF" stroke="#fff" stroke-width="4"/>`; }).join(''); }
const propV = S => { const u = Math.max(0, S - 17.68); return 900 * (u - 0.6 * (1 - Math.exp(-u / 0.6))) ; };
// Revet: ubåten mitt i bild (helbild 40 %), halvnära 1,45, närbild på stora fönstret 3 (ögonen på övre tredjedelen), lilla fönstret 4,4.
const UR = { x: 760, y: 500, k: 0.7 };   // vänstra tredjedelen, närmare revet (granskning-visuellt 1; var 900, 440)
const urLage = (S, o = {}) => ({ ...UR, ...o, y: (o.y ?? UR.y) + 6 * gupp(S), rot: (o.rot ?? -2) + 0.8 * Math.sin(S * .8) });
const halvR = (u = UR) => kam(1.45, u.x, u.y + 30);
const narStor = (u, z = 3) => { const [x, y] = ubSak(u, [216.5, 79.5]); kam(z, x, y + 18); };
const narLiten = (u, z = 4.4) => { const [x, y] = ubSak(u, [-143.5, 83.5]); kam(z, x, y + 6); };
const fonsterMitt = u => ubSak(u, [216.5, 79.5]), fonsterR = u => 117 * UF.k * u.k;

// ============ KÖRNINGEN ============
// BILDER: [[sångtid, funktion(S)], …]. VANT = scenens 0 i sångtid. Mellan bilderna är det hårt klipp.
let BILDER = [], VANT = 0, OVER = () => '';
const papperTextur = `<image href="/verktyg/papper-textur.png" width="1920" height="1080" preserveAspectRatio="xMidYMid slice" opacity=".08" style="mix-blend-mode:multiply"/>`;
function kor({ bilder, fran, till, ljud = [], over = () => '' }) {
  // Sång v4 (förut v3): scenens tider är v2-tid, VARP (varp.js) säger vilken v4-tid som spelas ("3" i namnen = sångtiden) (scenens mapp = nyckeln).
  // Sången som spelas (v6 sedan 2026-12-03 kväll, förut v5); V54[scen] (varp.js) ger v4-tiden, VARP[scen] sedan scenens v2-tid. F3/T3 och VANT är i den tiden.
  const NAMN = location.pathname.split('/').slice(-2)[0], TAB = VARP[NAMN] ?? [[fran, fran], [till, till]], T54 = V54[NAMN] ?? [[TAB[0][0], TAB[0][0]], [TAB.at(-1)[0], TAB.at(-1)[0]]];
  const F3 = T54[0][0], T3 = T54[T54.length - 1][0], v2 = t5 => varpTid(TAB, lin(T54, t5)), till5 = t2 => { const t = varpTill3(TAB, t2); return t == null ? null : lin(T54, t, 1, 0); };
  BILDER = bilder; VANT = F3; OVER = over; PTAB = TAB; P54 = T54;
  window.DURATION = T3 - F3; window.SANG = [F3, T3];
  window.LJUD = ljud.map(c => ({ ...c, t: till5(c.t) })).filter(c => c.t != null).map(c => ({ ...c, t: c.t - F3 }));
  window.seek = s => { NU = v2(s + VANT); let i = 0; while (i + 1 < BILDER.length && NU >= BILDER[i + 1][0]) i++;
    borja(); BILDER[i][1](NU); ra(O(), 'lykta', lyktaSvg()); ra(O(), 'overlager', OVER(NU) + papperTextur); sluta(); window.kant?.uppdatera(); $('brus').setAttribute('seed', Math.floor(s * 6) % 50 + 1); };
  window.ready = (async () => {
    for (const [k, m] of [['alma', 'alpackan-alma'], ['elsa', 'elefanten-elsa'], ['alfons', 'apan-alfons']]) L[k] = await v2rigg(m);
    for (const [t0] of BILDER) { const t3 = till5(t0 + 0.05); if (t3 != null) window.seek(Math.max(0, t3 - VANT)); }   // bygger varje bild en gång
    for (let s = 0; s < T3 - F3; s += 0.5) window.seek(s);
    await Promise.all([...new Set([...document.querySelectorAll('image')].map(i => i.href.baseVal))].map(h => { const i = new Image(); i.src = h; return i.decode().catch(() => console.error('bild saknas', h)); }));
    window.seek(0); return true; })();
  if (!navigator.webdriver) window.ready.then(() => { const q = new URLSearchParams(location.search).get('t'); if (q) window.seek(+q - VANT); });   // ?t= i sångtid (v6)
}
const ef = (S, n, vol = 1, o = {}) => ({ t: S, fil: E + n + '.m4a', vol, ...o });
