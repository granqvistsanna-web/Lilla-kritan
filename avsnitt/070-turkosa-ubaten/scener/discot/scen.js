// 070 Turkosa sången, scen discot: storyboard-v3 bild 23–28, sångtid 83,2–100,9 (scenens t = 0 är 83,2). Orden: ../../rader.txt, ../../sang-v2/ord.json.
// Byggd på prov/discot.html (turkost disco, Sanna 2026-12-02): plattan och kulan ur ../lager/disco/, ljuset i kod, dansarna live
// ur riggarna (v2-rigg.js), dansen flytande som 006 v2 (lk-figur 3c). Bubbelflaskan och bubbelpinnen (såpbubblorna växer ur ringen), dansmärket uppe till höger (marke.js) och fasta bildelement (inga bilder byggs om per ruta).
// Nya sången (2026-12-03): 106,95 bpm, första slaget 0,525. Ordens tider (whisper) flyttade till slaget när de ligger inom 0,15 s.
const S0 = 83.2, SLUT = 100.9;
const $ = id => document.getElementById(id);
const klm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => (k = klm(k), k * k * (3 - 2 * k));
const del = (a, b, x) => ease((x - a) / (b - a)), bula = (x, a, d) => Math.sin(Math.PI * klm((x - a) / d));
const SLAG = 60 / 106.95, B0 = 0.525, takt = S => (S - B0) / SLAG, slag = n => B0 + n * SLAG;   // takt: heltal på slaget
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));                              // ±1 på slaget, mjukt emellan
const MORK = '#0E4A46';   // väggens mörker och skuggorna (turkos)

// Sång v3: koden räknar i v2-tid, VARP.discot (../varp.js) säger vilken v3-tid som spelas.
const TAB = VARP.discot, F3 = TAB[0][0], T3 = TAB[TAB.length - 1][0];
window.DURATION = T3 - F3; window.SANG = [F3, T3];
// bild 26: elefantens bubbla poppar när apan är högst upp; bild 28: de tre bubblorna poppar på "upp" (178)
const HOPP1 = 162.45, POPP2 = 178;
window.LJUD = [{ fil: 'assets/ljud/effekter/plopp/plopp-1.m4a', t: varpTill3(TAB, slag(HOPP1)) - F3, vol: 0.6, langd: 0.6 },
  ...[0, 0.07, 0.14].map(d => ({ fil: 'assets/ljud/effekter/plopp/plopp-1.m4a', t: varpTill3(TAB, slag(POPP2)) - F3 + d, vol: 0.5, langd: 0.6 }))];

// ---------- orden (slagnummer; whisper-tiden inom parentes när den inte ligger på slaget) ----------
// 151 "dansa" · 153/155 "simma"/"armarna" (155: 87,64, 0,16 s efter slaget, flyttad ändå: simtagen två slag isär som raden) ·
// 159 "bubbla" (växer) · 162,45 "upp" (91,71, mitt mellan slagen: hoppet högst upp där) · 165,69/166,71 "simma"/"armarna" (93,48/94,05) ·
// 170,43/171,38 "simma"/"armarna" (96,14/96,67, extraraden, simtagen åt andra hållet) · 175 "bubbla" (tre bubblor) · 178 "upp" (alla hoppar, bubblorna poppar)
// Bilderna (storyboard-v3 23–28), sångtid: [start, zoom, cx, cy, solo]. Kameran står still i varje bild (klipp), utom extraraden i bild 27:
// där glider kameran sakta in (PUSH) till bild 28:s halvnära (1,08, vänsterkanten kvar så att nallen och elefanten syns hela), så att det inte står still och inte blir ett hoppklipp (granskningen F1).
const Z28 = 1.08, CX28 = 889, CY28 = 600, PUSH = [95.5, 97.9];
const BILD = [[83.2, 1, 960, 540], [86.3, 1.6, 960, 700, 'alma'], [89.3, 2.3, 960, 600, 'elsa'],
  [90.8, 1.6, 960, 680, 'alfons'], [92.4, 1, 960, 540], [98.0, Z28, CX28, CY28]];
const bildNu = S => { let b = BILD[0]; for (const q of BILD) if (S >= q[0]) b = q; return b; };
const kamera = S => { if (S < PUSH[0] || S >= 98.0) return bildNu(S); const k = del(PUSH[0], PUSH[1], S);
  return [S, mix(1, Z28, k), mix(960, CX28, k), mix(540, CY28, k)]; };

// ---------- figurerna ----------
// Elefanten till vänster, alpackan i mitten, apan till höger. mun = munnen i riggen, fas = blinkfas.
// Större djur (Sanna 2026-12-02: "bigger animals in the disco scene"): SK 0,70 (förut 0,58 = 430 px kropp), raden bredare så att händerna aldrig når grannen, halvnära lite utzoomat (1,12) så att alla tre får plats.
const SK = 0.70;
const FIG = { elsa: { mapp: 'elefanten-elsa', x: 440, s: SK, mun: [584, 505], fas: 1.1 },
  alma: { mapp: 'alpackan-alma', x: 960, s: SK, mun: [511, 488], fas: 0 },
  alfons: { mapp: 'apan-alfons', x: 1480, s: SK, mun: [510, 492], fas: 2.0 } };
const GOLV = 985, L = {}, NOD = {};
const blink = (f, S, fas) => { const q = ((S + fas) % 3.1 + 3.1) % 3.1; return q > 2.96 ? { ...f, lock: [1, 1] } : f; };
const rentOga = f => { const m = Math.max(...f.glad); return m < 0.5 ? { ...f, glad: [0, 0] } : { ...f, glad: [1, 1] }; };
const ans = (n, a, b, k) => rentOga(L[n].blanda(a, b, klm(k)));

// Dansens grund (lk-figur 3c, 006 v2 / 008): tyngden åt sidan och ner på slaget, huvudet 0,22 slag senare, svans, öron och lediga armar 0,4.
function gung(x, k = 1) {
  const s = GUNG(x), e = GUNG(x - 0.22), ee = GUNG(x - 0.4), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  return { x: 34 * s * k, luta: 4 * s * k, lyft: -16 * (1 - ner) * k, strack: -0.028 * ner * k, bred: 0.018 * ner * k, rikt: 0.1 * e * k,
    upp: 0.12 * (0.5 - ner) * k, svans: -9 * ee * k, oron: [5 * e * k, 5 * e * k], armar: [7 * ee * k, -7 * ee * k],
    benY: [-26 * Math.max(0, s) * k, -26 * Math.max(0, -s) * k], ben: [5 * Math.max(0, s) * k, 5 * Math.max(0, -s) * k] };
}
const plus = (a, b) => { const u = { ...a }; for (const k in b) u[k] = Array.isArray(b[k]) ? b[k].map((v, i) => (a[k] ? a[k][i] : 0) + v) : (a[k] || 0) + b[k]; return u; };
const vagt = (a, k) => { const u = {}; for (const n in a) u[n] = Array.isArray(a[n]) ? a[n].map(v => v * k) : a[n] * k; return u; };

// Rörelserna, var och en en pose-skillnad ovanpå gunget.
// armarna uppe: elefanten och apan över gömzonen (80 + 12, som riggens hurra); alpackans korta arm försvinner bakom ullen över ca 70°, så 62° (lk-figur 3c)
const UPP = { elsa: 92, alma: 62, alfons: 92 };
// Simtagen: [första ordet, andra ordet, byt] i slag. Ett simtag per ord, en arm i taget högst upp på ordet, byt = andra armen först.
const SIM1 = [153, 155], SIM2 = [165.69, 166.71], SIM3 = [170.43, 171.38, 1];
const simVikt = (x, [a, b]) => del(a - 0.4, a, x) * (1 - del(b + 0.6, b + 1, x));
const blasVikt = x => del(158.4, 158.9, x) * (1 - del(160.5, 161, x));
const R = {
  // "Nu ska vi dansa!": armarna upp på "dansa" (151), ner igen till solot
  dansa: (x, n) => { const k = del(150.3, 151, x) * (1 - del(152.2, 152.9, x)); return { armar: [UPP[n] * k, UPP[n] * k], klapp: n === 'alma' ? -30 * k : 0, strack: 0.03 * k, oron: [-6 * k, -6 * k] }; },
  // "Simma med armarna!": crawl, en arm högst upp på varje ord, kroppen lutar mot armen
  simma: (x, sim, n) => { const [a, b, byt] = sim, w = simVikt(x, sim), c = (1 + Math.cos(Math.PI * (x - a) / (b - a))) / 2;
    const A = c ** 1.6, B = (1 - c) ** 1.6, [l, r] = byt ? [B, A] : [A, B];
    return { armar: [w * (-18 + 86 * l), w * (-18 + 86 * r)], klapp: n === 'alma' ? -34 * w : 0,   // klapp < 0: alpackans armar glider ut förbi ullen så att tassen syns
      luta: w * 5 * (r - l), x: w * 14 * (l - r), oron: [w * 6 * l, w * 6 * r], upp: 0.15 * w }; },
  // "Blås en bubbla!" (varv 1, elefanten): kroppen nästan stilla medan bubblan växer
  blasa: x => { const k = blasVikt(x); return { upp: 0.1 * k, strack: 0.01 * k }; },
};
// Ett lugnt hopp, högst upp på ordet (n), tar av d slag före och landar d slag efter. Huk före och efter (landar mjukt).
function hopp(x, n, H = 150, d = 1) {
  const u = (x - (n - d)) / (2 * d), luft = u > 0 && u < 1 ? 4 * u * (1 - u) : 0, huk = bula(x, n - d - 0.55, 0.6) + 0.8 * bula(x, n + d, 0.55);
  return { lyft: -H * luft, strack: -0.08 * huk + 0.03 * luft, bred: 0.05 * huk, armar: [-10 * huk + 18 * luft, -10 * huk + 18 * luft], benY: [-20 * luft, -20 * luft], oron: [-8 * luft + 5 * huk, -8 * luft + 5 * huk] };
}

// Vem gör vad (slagnummer). Varv 1 en dansare per rörelse (bild 24–26), varv 2 alla (bild 27–28).
function dansare(n, S) {
  const x = takt(S), F0 = FIG[n];
  let p = gung(x, 1), f = L[n].param('glad');
  p = plus(p, R.dansa(x, n));
  if (n === 'alma') p = plus(vagt(p, 1 - 0.5 * simVikt(x, SIM1)), R.simma(x, SIM1, n));
  if (n === 'elsa') p = plus(vagt(p, 1 - 0.7 * blasVikt(x)), R.blasa(x));
  if (n === 'alfons') p = plus(p, hopp(x, HOPP1, 120, 0.65));   // landar 163,1, före klippet
  // varv 2
  for (const sim of [SIM2, SIM3]) p = plus(vagt(p, 1 - 0.5 * simVikt(x, sim)), R.simma(x, sim, n));
  p = plus(p, hopp(x, POPP2, 130, 0.7));   // landar 178,7 (100,77), före scenens slut
  // tittar upp på bubblan (apan, bild 26) och på de tre bubblorna (bild 28)
  const titt = (n === 'alfons' ? 0.6 * del(161.3, 161.8, x) * (1 - del(162.5, 163, x)) : 0) + 0.8 * del(175.3, 176, x) * (1 - del(178.2, 178.8, x));
  p = { ...p, upp: (p.upp || 0) + 0.8 * titt };
  // ansiktet: glad; jätteglad på "dansa" och på hoppen
  if (x > 150.4 && x < 152.4 || x > 176.6 && x < 179.5) f = ans(n, 'glad', 'jatteglad', 1);
  if (n === 'alfons' && x > 161 && x < 163.6) f = ans(n, 'glad', 'jatteglad', 1);
  // munnen öppen bara på slaget och liten (fargsang-v2: 0,72)
  const ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  if (f.mun && f.mun[0] > 0) f = { ...f, mun: [f.mun[0] * 0.72 * ner, f.mun[1] * 0.72 * ner, f.mun[2], f.mun[3]], streck: ner < 0.3 ? 1 : 0 };
  // blåsa: o-mun (elefanten varv 1 med kawaiiögon, alla varv 2)
  const blas = n === 'elsa' ? del(158.6, 159, x) * (1 - del(160.4, 160.8, x)) : 0, blas2 = del(174.5, 174.9, x) * (1 - del(176.4, 176.9, x));
  const o = Math.max(blas, blas2);
  if (o > 0) f = { ...(blas > 0.5 ? L[n].param('kawaii') : f), streck: o > 0.5 ? 0 : 1, mun: [10 * o, 12 * o, 0, 468] };
  if (titt > 0.3) f = { ...f, titt: [0, -6 * titt] };
  f = { ...f, armar: L[n].NEUTRAL.armar };   // ansiktets armar neutrala, posen styr
  if (harSaker(n, S)) p = { ...p, fram: [1, 1], klapp: 0, hand: 0, armar: [0, 0] };   // håller flaskan och pinnen framför magen
  return { f: blink(f, S, F0.fas), p, x: F0.x, y: GOLV, s: F0.s };
}

function ritaFigur(n, d, X, Y, skala) {
  const e = NOD[n];
  e.style.display = '';
  e.setAttribute('transform', `translate(${X} ${Y}) scale(${skala}) translate(-512 ${-L[n].FOTTER})`);
  L[n].rita(e.fig, d.f, { ...L[n].POSE0, ...d.p });
}
// Var munnen är i bilden (för bubblan), räknat ur posen (x, lyft, sträckning; lutningen är liten när de blåser)
const munPunkt = (n, d, X, Y, s) => { const [mx, my] = FIG[n].mun, FT = L[n].FOTTER, st = 1 + (d.p.strack || 0);
  return [X + (mx - 512 + (d.p.x || 0)) * s, Y + ((my - FT) * st + (d.p.lyft || 0)) * s]; };

// ---------- bubbelflaskan och bubbelpinnen ----------
// Sanna 2026-12-02: "såpbubbla needs såpbubble wand and case not just blow with mouth from nothing". Den som blåser håller en
// bubbelflaska i ena handen (vänster i bild) och bubbelpinnen i den andra. Pinnen står i flaskan; på "Blås" lyfts den upp till munnen
// och såpbubblan växer ur ringen, efteråt ner i flaskan igen. Armarna framför magen (fram 1), högra armen glider i ett stycke
// (som riggens sakMun) tills ringen är där den ska. Sakerna ritas i kod i figurens 1024-ruta, mellan kroppen och händerna, så att
// tassarna ligger på flaskan och pinnen, och får figurens vita kant.
// Vem som håller sakerna (sångtid) och hur högt pinnen är lyft (0 i flaskan, 1 vid munnen), i slag.
const SAKER = { alma: [[98.0, 999]], elsa: [[89.3, 90.8], [98.0, 999]], alfons: [[98.0, 999]] };
const harSaker = (n, S) => SAKER[n].some(([a, b]) => S >= a && S < b);
const lyftPinne = (n, x) => x < 165 ? del(158.3, 158.85, x) : del(173.7, 174.4, x) * (1 - del(176.3, 177, x));   // ner i flaskan igen före hoppet
// handens mitt i armbilderna framför kroppen (arm-*-fram, 1024-rutan), mätt ur bilderna
const HANDF = { alma: { l: [266, 505], r: [752, 505] }, elsa: { l: [178, 658], r: [842, 658] }, alfons: { l: [172, 656], r: [843, 656] } };
const PINNE = 190, RING = 30, FLASKA = 150, PV = -12, GREPP = { alma: 70, elsa: 30, alfons: 30 };   // GREPP: flaskan hänger så långt under handen (alpackans tassar sitter högt)   // pinnens längd, ringens radie, flaskans höjd (riggens px), pinnens lutning
const pinneSvg = `<g><path d="M0 0V${-PINNE + RING}" stroke="#E8689A" stroke-width="11" stroke-linecap="round"/>
  <circle cy="${-PINNE}" r="${RING}" fill="none" stroke="#E8689A" stroke-width="10"/><path d="M${-RING * 0.55} ${-PINNE - RING * 0.45}A${RING * 0.7} ${RING * 0.7} 0 0 1 ${RING * 0.1} ${-PINNE - RING * 0.72}" fill="none" stroke="#FFC4DA" stroke-width="4" stroke-linecap="round"/></g>`;
// flaskan: greppet (handen) mitt på, öppningen överst; turkos såpa i en klar flaska med rosa kork-ring
const flaskaSvg = `<g><path d="M-44 ${-FLASKA * 0.62}Q-48 ${FLASKA * 0.38} -30 ${FLASKA * 0.4}H30Q48 ${FLASKA * 0.38} 44 ${-FLASKA * 0.62}Q30 ${-FLASKA * 0.72} 22 ${-FLASKA * 0.8}H-22Q-30 ${-FLASKA * 0.72} -44 ${-FLASKA * 0.62}Z" fill="#DDF7F3"/>
  <path d="M-42 ${-FLASKA * 0.25}Q0 ${-FLASKA * 0.32} 42 ${-FLASKA * 0.25}Q46 ${FLASKA * 0.36} 30 ${FLASKA * 0.38}H-30Q-46 ${FLASKA * 0.36} -42 ${-FLASKA * 0.25}Z" fill="#4FD4C4"/>
  <rect x="-26" y="${-FLASKA * 0.8 - 16}" width="52" height="20" rx="7" fill="#E8689A"/>
  <path d="M-30 ${-FLASKA * 0.5}Q-34 ${-FLASKA * 0.1} -28 ${FLASKA * 0.15}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.8"/></g>`;
const flaskaTopp = -FLASKA * 0.8 - 16;
function sakerNod(n) {
  const e = NOD[n]; if (e.saker) return e.saker;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('filter', 'url(#sakkant)');
  g.innerHTML = `<g class="pinne">${pinneSvg}</g><g class="flaska">${flaskaSvg}</g>`; return e.saker = g;
}
// Efter L.rita: placerar flaskan och pinnen och glider högra armen. Ger ringens mitt i kamerans ruta (för bubblan) eller null.
function saker(n, S) {
  const e = NOD[n], fig = e.fig, inre = fig.querySelector(':scope > g'), g = sakerNod(n);
  if (!harSaker(n, S)) { g.remove(); return null; }
  const arm = s => [...fig.querySelectorAll(':scope > g > .arm-' + s)], vis = s => arm(s).find(a => a.getAttribute('opacity') !== '0') || arm(s)[0];
  const hand = s => { const t = vis(s).transform.baseVal.consolidate(), m = t ? t.matrix : new DOMMatrix(); return new DOMPoint(...HANDF[n][s]).matrixTransform(m); };
  const munn = inre.querySelector('.munnen') || inre.querySelector('.drag') || inre;
  const M = new DOMPoint(...FIG[n].mun).matrixTransform(inre.getCTM().inverse().multiply(munn.getCTM()));
  const hl = hand('l'), b = PV * Math.PI / 180, ux = Math.sin(b) * PINNE, uy = -Math.cos(b) * PINNE;
  const ned = [hl.x, hl.y + GREPP[n] + flaskaTopp + 40], upp = [M.x, M.y + 8], k = lyftPinne(n, takt(S));   // ringen i flaskan → vid munnen
  const mal = [mix(ned[0], upp[0], k), mix(ned[1], upp[1], k) - 26 * Math.sin(Math.PI * k)];   // en liten båge upp ur flaskan
  const hr0 = hand('r'), dx = mal[0] - ux - hr0.x, dy = mal[1] - uy - hr0.y;
  arm('r').forEach(a => a.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) ${a.getAttribute('transform')}`));
  const hr = hand('r');
  g.querySelector('.pinne').setAttribute('transform', `translate(${hr.x.toFixed(1)} ${hr.y.toFixed(1)}) rotate(${PV})`);
  g.querySelector('.flaska').setAttribute('transform', `translate(${hl.x.toFixed(1)} ${(hl.y + GREPP[n]).toFixed(1)})`);
  vis('l').before(g);   // mellan kroppen och tassarna (båda armarna är framför kroppen)
  if (vis('r').compareDocumentPosition(g) & Node.DOCUMENT_POSITION_FOLLOWING) vis('r').before(g);
  const ring = new DOMPoint(hr.x + ux, hr.y + uy).matrixTransform($('kamera').getCTM().inverse().multiply(inre.getCTM()));
  return [ring.x, ring.y];
}

// ---------- gosedjursleoparden (förut nallen) ----------
// Gosedjursleoparden ersätter nallen i 070 (nya rollistan, 2026-12-02): rekvisita/gosedjur-leopard.md, 676 × 867, nallens kodansikte
// flyttat translate(-75 40) som leo() i prov/revet.html och leoSvg i ../kit.js. Sitter vid kanten (vänster fram), gungar i takt och
// blinkar, öppnar munnen på "dansa". Bara i helbilderna. (Elementens id heter fortfarande nalle*.)
function nallen(S, syns) {
  $('nalle').style.display = syns ? '' : 'none'; if (!syns) return;
  const x = takt(S), s = GUNG(x - 0.15), k = 225 / 867, b = ((S + 0.7) % 3.3) > 3.16 ? 1 : 0, mun = 0.5 * bula(x, 150.6, 0.8);
  $('nalleT').setAttribute('transform', `translate(92 1010) rotate(${(4 * s).toFixed(2)}) translate(0 ${(-6 * (1 + Math.cos(2 * Math.PI * x)) / 2).toFixed(1)}) scale(${k}) translate(-338 -862)`);
  $('nalleAns').innerHTML = nalleAnsikte(b, mun);
}

// ---------- discoljuset ----------
// Mindre färgat ljus (Sanna 2026-12-02: "less colored lights in disco scene"): som Röda (013) bara varmvitt och svagt gult, färre och
// svagare fläckar och käglor, så att det turkosa discot och dansarna bär bilden. Lite varmt ljus på slaget (golvrutor, glimt på kulan).
const DL = ['#FFF2C4', '#FFE9A8', '#FFF6E6'];
const DFL = [[420, 900, 210, 60, 320, 30, 13, 0], [1300, 960, 240, 66, 380, 30, 16, 2.1], [1580, 350, 105, 105, 220, 120, 12, 3.2]];   // tre fläckar (förut sex)
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const NL = DL.length, ton = (j, ov) => { const a = hex(DL[(j % NL + NL) % NL]), b = hex(DL[((j + 1) % NL + NL) % NL]); return 'rgb(' + a.map((v, q) => Math.round(mix(v, b[q], ov))) + ')'; };
// golvrutorna i plattan (006:s RUTOR): perspektiv mot en punkt långt över bilden
const RUTOR = (() => { const W = 1920, H = 1080, GY = 0.64 * H, VP = [W / 2, -1.4 * H];
  const rader = Array.from({ length: 6 }, (_, i) => GY + (H + 60 - GY) * ((1.55 ** i - 1) / (1.55 ** 5 - 1)));
  const xs = Array.from({ length: 16 }, (_, i) => W / 2 + (i - 7.5) * 190), at = (xb, y) => VP[0] + (xb - VP[0]) * (y - VP[1]) / (H - VP[1]); const u = [];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 15; i++) { const [y0, y1] = [rader[j], rader[j + 1]];
    u.push({ i, j, d: `M${at(xs[i], y0).toFixed(1)} ${y0.toFixed(1)}L${at(xs[i + 1], y0).toFixed(1)} ${y0.toFixed(1)}L${at(xs[i + 1], y1).toFixed(1)} ${y1.toFixed(1)}L${at(xs[i], y1).toFixed(1)} ${y1.toFixed(1)}Z` }); }
  return u; })();
const KULA_IN = [82.2, 83.0];   // kulan hänger redan där när svepet öppnar
function ljus(S) {
  const x = takt(S), sl = Math.exp(-3 * ((x % 1 + 1) % 1)), on = del(KULA_IN[0], KULA_IN[1], S), n = Math.floor(x / 4), ov = klm((x / 4 - n) * 4 / 1.1);
  let s = `<rect width="1920" height="691" fill="${MORK}" opacity="${(0.08 * on).toFixed(3)}"/>`;   // väggen mörknar bara lite (Sanna 2026-12-02)
  // golvrutorna: en ny uppsättning tänds på varje slag i nästa färg och slocknar mjukt till nästa slag
  const nb = Math.floor(x), fb = x - nb, glod = Math.exp(-2.6 * fb) * (1 - Math.exp(-fb * 30));
  s += `<g filter="url(#rutsken)" style="mix-blend-mode:screen">` + RUTOR.filter(r => (r.i * 3 + r.j * 5 + nb * 4) % 6 === 0)
    .map(r => `<path d="${r.d}" fill="${ton(nb + r.i, 0)}" opacity="${(0.2 * glod * on).toFixed(3)}"/>`).join('') + `</g>`;
  // käglor från kulan, svajar sakta (8 slag per sväng), lite ljusare på slaget
  const apex = -20 + 150 * on;
  s += `<g filter="url(#kaglaoskarpa)" clip-path="url(#vaggen)" style="mix-blend-mode:screen">` + [-48, 0, 48].map((v, i) => `<path d="M-20 0L20 0L210 1250L-210 1250Z" fill="url(#kagla)" style="color:${ton(n + i, ov)}" opacity="${(on * (0.12 + 0.05 * sl)).toFixed(3)}" transform="translate(960 ${apex.toFixed(1)}) rotate(${(v + 14 * Math.sin(Math.PI * x / 8 + i * 1.7)).toFixed(2)})"/>`).join('') + `</g>`;
  // färgfläckar som glider över vägg och golv och byter ton var fjärde slag
  s += `<g filter="url(#ljusoskarpa)" opacity="${(on * (0.26 + 0.08 * sl)).toFixed(3)}">` + DFL.map(([X, Y, rx, ry, ax, ay, p, f], i) => { const v = 2 * Math.PI * S / p + f;
    return `<ellipse cx="${(X + ax * Math.sin(v)).toFixed(1)}" cy="${(Y + ay * Math.sin(2 * v + 1)).toFixed(1)}" rx="${rx}" ry="${ry}" fill="${ton(n + i, ov)}"/>`; }).join('') + `</g>`;
  // kulans prickar som vandrar över vägg och golv
  s += `<g filter="url(#prickoskarpa)" opacity="${(on * (0.35 + 0.2 * sl)).toFixed(3)}">` + Array.from({ length: 22 }, (_, i) => { const r = i % 5, golv = r > 2;
    const X = ((i * 251 + (r % 2 ? -1 : 1) * 46 * S) % 2080 + 2080) % 2080 - 80, Y = golv ? 770 + (r - 3) * 170 + 30 * Math.sin(i * 2.3) : 110 + r * 190 + 46 * Math.sin(i * 1.7);
    return `<ellipse cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" rx="${golv ? 30 : 17}" ry="${golv ? 10 : 17}" fill="${i % 3 ? '#fff' : '#FFE27A'}" opacity="${golv ? 0.7 : 0.8}"/>`; }).join('') + `</g>`;
  $('ljusA').innerHTML = s;
  // kulan (013:s, omfärgad), kommer ner i början och gungar lite i takt
  const b = 210, ky = mix(-330, -40, ease((S - KULA_IN[0]) / (KULA_IN[1] - KULA_IN[0])));
  $('kula').setAttribute('transform', `translate(960 ${ky.toFixed(1)}) rotate(${(2.2 * Math.sin(Math.PI * x / 2) * on).toFixed(2)}) scale(${b / 632}) translate(-316 0)`);
  // glimtar på kulan: två lyser upp på slaget, två mellan slagen
  const gl = Math.max(0, 1 - ((x % 1 + 1) % 1) / 0.6), kc = ky + 0.68 * 824 * b / 632;
  let g = [[-38, -40, 24, gl], [44, 10, 15, 0.6 * gl], [-62, 30, 12, 1 - gl], [58, -50, 13, 1 - gl]].map(([dx, dy, r, o]) =>
    `<path d="M0 ${-r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 ${-r} 0Q0 0 0 ${-r}Z" fill="#fff" opacity="${(o * on).toFixed(3)}" transform="translate(${960 + dx} ${(kc + dy).toFixed(1)}) scale(${(0.6 + 0.5 * o).toFixed(3)})"/>`).join('');
  // några små glitterstjärnor på väggen som tänds och släcks långsamt, en i taget
  g += [[300, 210], [1640, 250], [560, 520], [1380, 470], [1820, 600]].map(([X, Y], i) => { const v = Math.max(0, Math.sin(2 * Math.PI * (S / 4.1 + i / 5)));
    return v > 0.02 ? `<path d="M0 -16Q0 0 16 0Q0 0 0 16Q0 0 -16 0Q0 0 0 -16Z" fill="#fff" opacity="${(0.85 * v * on).toFixed(3)}" transform="translate(${X} ${Y}) rotate(${20 * v}) scale(${v.toFixed(3)})"/>` : ''; }).join('');
  $('ljusB').innerHTML = g;
}

// ---------- bubblorna ----------
// Såpbubblan (Sanna 2026-12-02): genomskinlig, svag turkos ton mot kanten, en tunn vit kant, regnbågsskimmer i kanten som vandrar
// sakta runt (vr = vridning i grader) och vita glansfläckar uppe till vänster. Det bakom syns igenom (munnen i närbilden).
const f1 = v => v.toFixed(1);
const bubbla = (X, Y, r, o = 1, vr = 0) => r < 1 ? '' : `<g opacity="${o.toFixed(3)}">
  <circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(r)}" fill="url(#sapa)"/>
  <circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(r * 0.93)}" fill="none" stroke="url(#regnbage)" stroke-width="${f1(Math.max(2, r * 0.1))}" opacity="0.55" transform="rotate(${f1(vr)} ${f1(X)} ${f1(Y)})"/>
  <circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(r)}" fill="none" stroke="#fff" stroke-width="${f1(Math.max(1.8, 2 + r * 0.025))}" opacity="0.9"/>
  <path d="M${f1(X - r * 0.62)} ${f1(Y - r * 0.12)}A${f1(r * 0.66)} ${f1(r * 0.66)} 0 0 1 ${f1(X - r * 0.12)} ${f1(Y - r * 0.64)}" fill="none" stroke="#fff" stroke-width="${f1(Math.max(1.5, r * 0.09))}" stroke-linecap="round" opacity="0.95"/>
  <ellipse cx="${f1(X + r * 0.36)}" cy="${f1(Y - r * 0.42)}" rx="${f1(r * 0.11)}" ry="${f1(r * 0.07)}" fill="#fff" opacity="0.85" transform="rotate(35 ${f1(X + r * 0.36)} ${f1(Y - r * 0.42)})"/>
  <path d="M${f1(X + r * 0.55)} ${f1(Y + r * 0.35)}A${f1(r * 0.66)} ${f1(r * 0.66)} 0 0 1 ${f1(X + r * 0.2)} ${f1(Y + r * 0.62)}" fill="none" stroke="#fff" stroke-width="${f1(Math.max(1, r * 0.05))}" stroke-linecap="round" opacity="0.5"/></g>`;
const gnistor = (X, Y, R0, k) => k <= 0 || k >= 1 ? '' : Array.from({ length: 8 }, (_, i) => { const v = i * Math.PI / 4 + 0.3, r = R0 + 90 * ease(k);
  return `<path d="M0 -14Q0 0 14 0Q0 0 0 14Q0 0 -14 0Q0 0 0 -14Z" fill="${i % 2 ? '#FFE27A' : '#fff'}" opacity="${(1 - k).toFixed(3)}" transform="translate(${(X + r * Math.cos(v)).toFixed(1)} ${(Y + r * Math.sin(v)).toFixed(1)}) scale(${(1.3 - 0.6 * k).toFixed(3)})"/>`; }).join('');
// Varv 1: elefantens bubbla växer ett puff per slag 159–160 (r upp till 80) ur ringen, lossnar på 160,4 och stiger (bild 25),
// svävar över apan i bild 26 och poppar när apan är högst upp i hoppet (HOPP1).
function stora(S, ringXY) {
  const x = takt(S); if (x < 158.8 || x > HOPP1 + 1.4) return '';
  const puff = klm(x - 158.8, 0, 2), steg = Math.floor(puff) + ease(klm((puff % 1) / 0.45)), r = 22 + 58 * klm(steg / 2) + 3 * Math.sin(Math.PI * 2 * x) * (x < 160.4 ? 1 : 0);
  if (S < 90.8) { const [mx, my] = ringXY || [960, 560], u = Math.max(0, (S - slag(160.4)) / 2.3);
    return bubbla(mx + 60 * Math.sin(u * 2.4) + Math.max(0, r - 22) * 0.6, my - Math.max(0, r - 22) * 0.15 - 560 * ease(u) - 120 * u, r, 1, 40 * S); }
  // bild 26: svävar sakta in uppe till vänster om apan
  const u = (S - 90.8) / (slag(HOPP1) - 90.8), X = mix(560, 600, klm(u)) + 14 * Math.sin(S * 2), Y = mix(450, 430, klm(u)) + 8 * Math.sin(S * 2.2);
  if (x >= HOPP1) return gnistor(X, Y, 60, (x - HOPP1) / 1.4);
  return bubbla(X, Y, 80 * (1 + 0.08 * bula(x, HOPP1 - 0.6, 0.6)), 1, 40 * S);
}
// Varv 2 (175): en såpbubbla per dansare växer på "bubbla" och stiger mjukt, tre små följer efter; alla poppar med gnistor på "upp" (178).
// Bubblorna utgår från ringens läge när de lossnar (ANKARE, räknas en gång), så att de inte följer med pinnen ner eller hoppet.
const ANKARE = {}, LOSS2 = 175.6;
function tre(S, punkter) {
  const x = takt(S); if (x < 174.6 || x > POPP2 + 1.4) return '';
  return punkter.map(([mx, my], i) => {
    const pop = POPP2 + 0.12 * i, xp = Math.min(x, pop), g = ease((xp - 174.6) / 0.5), r = 46 * g, u = klm((xp - LOSS2) / 4), ux = Math.max(0, xp - LOSS2);
    const X = mx + 24 * Math.sin(ux * 2 + i) * klm(ux), Y = my - Math.max(0, r - 22) * 0.35 - 380 * ease(u) - 50 * ux;
    if (x >= pop) return gnistor(X, Y, r, (x - pop) / 1.4);
    let s = bubbla(X, Y, r, 1, 40 * S + 90 * i);
    [[175.4, 24, -1], [175.8, 18, 1], [176.2, 21, -0.5]].forEach(([t0, rs, sida], j) => { const q = x - t0; if (q < 0 || x >= POPP2) return;
      const rr = rs * ease(q / 0.3), up = 170 * q + 40 * q * q;
      s += bubbla(mx + sida * (30 + 28 * q) + 10 * Math.sin(q * 3 + i + j), my + 8 - up, rr, 1, 40 * S + 60 * j); });
    return s; }).join('');
}

// ---------- bilden ----------
function scen(S) {
  const [, z, cx, cy, solo] = kamera(S);
  $('kamera').setAttribute('transform', `translate(${klm(960 - cx * z, 1920 - 1920 * z, 0)} ${klm(540 - cy * z, 1080 - 1080 * z, 0)}) scale(${z})`);
  $('flytt').setAttribute('scale', (2.5 / z).toFixed(3)); $('brus').setAttribute('seed', Math.floor(S * 6) % 50 + 1);   // boil 2,5 px i bild, 6 brusbilder/s
  ljus(S);
  // solot: ett mjukt ljus bakom den som dansar (kompisarna blir aldrig mörka)
  $('solo').innerHTML = solo ? `<ellipse cx="960" cy="760" rx="430" ry="430" fill="url(#solljus)" opacity="0.5"/>` : '';
  const vis = solo ? [solo] : ['elsa', 'alma', 'alfons'], mun = {}, dd = {};
  for (const n of Object.keys(FIG)) NOD[n].style.display = 'none';
  // bild 28: var ringarna är när de tre bubblorna lossnar (en gång; bilden ritas om nedan)
  if (!solo && takt(S) >= LOSS2 && !ANKARE.alma) for (const n of vis) { const S1 = slag(LOSS2), d = dansare(n, S1); ritaFigur(n, d, d.x, d.y, d.s); ANKARE[n] = saker(n, S1) || munPunkt(n, d, d.x, d.y, d.s); }
  let sk = '';
  vis.forEach(n => { const d = dansare(n, S), X = solo ? 960 : d.x; dd[n] = [d, X];
    sk += `<ellipse cx="${(X + (d.p.x || 0) * d.s).toFixed(1)}" cy="${d.y + 4}" rx="${(190 * (1 + 0.0012 * (d.p.lyft || 0))).toFixed(1)}" ry="17" fill="${MORK}" opacity="0.22"/>`; });
  $('skugga').innerHTML = sk;
  vis.forEach(n => { const [d, X] = dd[n]; ritaFigur(n, d, X, d.y, d.s); mun[n] = saker(n, S) || munPunkt(n, d, X, d.y, d.s); });
  let o = stora(S, mun.elsa);
  if (!solo) o += tre(S, ['elsa', 'alma', 'alfons'].map(n => takt(S) >= LOSS2 ? ANKARE[n] : mun[n]));
  $('bubblor').innerHTML = o;
  nallen(S, !solo);   // nallen sitter längst fram vid kanten; syns hela även i bild 28
  $('marke').innerHTML = dansmarke(S);
}

// ---------- start ----------
window.ready = (async () => {
  for (const [n, F] of Object.entries(FIG)) { L[n] = await v2rigg(F.mapp); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); $('fig').appendChild(g);
    g.fig = L[n].figur(0, 0, 1, g); g.fig.removeAttribute('transform'); NOD[n] = g; }
  // vänta tills alla bilder är avkodade, så att första bildrutan i varje bit är hel
  await Promise.all([...document.querySelectorAll('image')].map(i => { const im = new Image(); im.src = i.getAttribute('href'); return im.decode().catch(() => {}); }));
  window.seek = t => scen(varpTid(TAB, F3 + t));
  scen(varpTid(TAB, F3));
  return true;
})();
// I webbläsaren: spelar i loop (klick spelar sången från början). Renderingen sätter window.stilla via seek och styr själv.
if (!navigator.webdriver) window.ready.then(() => {
  const ljud = new Audio('../../sang.m4a'); let t0 = performance.now();
  document.addEventListener('click', () => { if (ljud.paused) { ljud.currentTime = F3; ljud.play(); } else ljud.pause(); });
  (function loop() { let S = ljud.paused ? F3 + ((performance.now() - t0) / 1000) % (T3 - F3) : ljud.currentTime;
    if (!ljud.paused && S >= T3) ljud.currentTime = F3; scen(varpTid(TAB, S)); requestAnimationFrame(loop); })();
});
