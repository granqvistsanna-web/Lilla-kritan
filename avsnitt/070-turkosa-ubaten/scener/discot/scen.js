// 070 Turkosa sången, scen discot: storyboard-v2 bild 28–36, sångtid 96,2–125,5 (scenens t = 0 är 96,2). Orden: ../../rader.txt.
// Byggd på prov/discot.html (turkost disco, Sanna 2026-12-02): plattan och kulan ur ../lager/disco/, ljuset i kod, dansarna live
// ur riggarna (v2-rigg.js), dansen flytande som 006 v2 (lk-figur 3c). Nytt mot provet: bubbelflaskan och bubbelpinnen (såpbubblorna växer ur ringen), dansmärket uppe till höger (marke.js, bild 30) och fasta bildelement (inga bilder byggs om per ruta).
// Takten: slag n = 0,51 + n · 60/117,5 (kontrollerat mot ljudet 2026-12-02, orden sjungs på slagen).
const S0 = 96.2, SLUT = 125.5;
const $ = id => document.getElementById(id);
const klm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => (k = klm(k), k * k * (3 - 2 * k));
const del = (a, b, x) => ease((x - a) / (b - a)), bula = (x, a, d) => Math.sin(Math.PI * klm((x - a) / d));
const SLAG = 60 / 117.5, B0 = 0.51, takt = S => (S - B0) / SLAG, slag = n => B0 + n * SLAG;   // takt: heltal på slaget
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));                              // ±1 på slaget, mjukt emellan
const MORK = '#0E4A46';   // väggens mörker och skuggorna (turkos)

window.DURATION = SLUT - S0; window.SANG = [S0, SLUT];
// bild 34: bubblan poppar på slag 224 (plopp)
window.LJUD = [{ fil: 'assets/ljud/effekter/plopp/plopp-1.m4a', t: slag(224) - S0, vol: 0.6, langd: 0.6 }];

// ---------- orden (slagnummer, kontrollerade mot sången) ----------
// 188 svepet öppnar · 200 "dansa" · 201/203 "simma"/"armarna" · 205/207 "huka"/"ner" · 209 "upp" · 211 "bubbla" (växer), 215 lossnar,
// 224 poppar · 227–233 "snurra runt" (ett hopp per slag, ett varv) · 235 "rumpan" · 239 "upp" · 243 "bubbla" (tre bubblor)
// Bilderna (storyboard-v2 28–36), sångtid: [start, zoom, cx, cy, solo]. Kameran står still i varje bild (klipp).
// Inga hoppklipp (granskningen F1, 2026-12-02): klippen 1 ↔ 1,12 (101,3, 116,2, 121,4) är borttagna, helbilden står kvar till nästa riktiga bildbyte.
const BILD = [[96.2, 1, 960, 540], [102.9, 1.6, 960, 700, 'alma'], [104.9, 1.6, 960, 700, 'elsa'],
  [106.8, 1.6, 960, 680, 'alfons'], [107.7, 2.3, 960, 610, 'alma'], [112.6, 1.12, 960, 600]];
const bildNu = S => { let b = BILD[0]; for (const q of BILD) if (S >= q[0]) b = q; return b; };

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
const R = {
  // "Nu ska vi dansa!": armarna upp på "dansa" (200), ner igen till solot
  dansa: (x, n) => { const k = del(199.3, 200, x) * (1 - del(201.2, 201.9, x)); return { armar: [UPP[n] * k, UPP[n] * k], klapp: n === 'alma' ? -30 * k : 0, strack: 0.03 * k, oron: [-6 * k, -6 * k] }; },
  // "Simma med armarna!": crawl, en arm i taget högst upp på varje slag (vänster på 201 och 203), kroppen lutar mot armen
  simma: x => { const w = del(200.6, 201, x) * (1 - del(204.6, 205, x)), c = (1 + Math.cos(Math.PI * (x - 201))) / 2, a = c ** 1.6, b = (1 - c) ** 1.6;
    return { armar: [w * (-18 + 86 * a), w * (-18 + 86 * b)], klapp: -34 * w,   // klapp < 0: armarna glider ut förbi ullen så att tassen syns
      luta: w * 5 * (b - a), x: w * 14 * (a - b), oron: [w * 6 * a, w * 6 * b], upp: 0.15 * w }; },
  // "Huka dig ner!": en liten dipp på "huka" (205), djupt ner på "ner" (207), upp igen mjukt
  huka: x => { const k = del(206, 207, x) * (1 - del(207.7, 208.6, x)) + 0.35 * bula(x, 204.6, 0.8);
    return { strack: -0.15 * k, bred: 0.09 * k, armar: [-12 * k, -12 * k], ben: [7 * k, 7 * k], oron: [8 * k, 8 * k] }; },
  // "Blås en bubbla!" (varv 1, alpackan): o-mun från 210,7, kroppen nästan stilla medan bubblan växer
  blasa: x => { const k = del(210.4, 211, x) * (1 - del(215.2, 215.8, x)); return { upp: 0.1 * k, strack: 0.01 * k }; },
  // "Vicka på rumpan!": höfterna och svansen åt sidan, huvudet emot, extra på "rumpan" (235)
  vicka: x => { const w = del(232.6, 233.2, x) * (1 - del(237.3, 237.9, x)), s = GUNG(x - 0.5), st = 1 + 0.5 * bula(x, 234.2, 1.6);
    return { x: 30 * s * w * st, luta: -6 * s * w * st, svans: 22 * s * w * st, benY: [-14 * Math.max(0, -s) * w, -14 * Math.max(0, s) * w] }; },
};
// Ett lugnt hopp som tar av på slaget före och landar på slaget efter, högst upp på ordet (n). Huk före och efter.
function hopp(x, n, H = 150) {
  const u = (x - (n - 1)) / 2, luft = u > 0 && u < 1 ? 4 * u * (1 - u) : 0, huk = bula(x, n - 1.55, 0.6) + 0.8 * bula(x, n + 1, 0.55);
  return { lyft: -H * luft, strack: -0.08 * huk + 0.03 * luft, bred: 0.05 * huk, armar: [-10 * huk + 18 * luft, -10 * huk + 18 * luft], benY: [-20 * luft, -20 * luft], oron: [-8 * luft + 5 * huk, -8 * luft + 5 * huk] };
}
// "Snurra runt!": ett litet hopp per slag (landar på slaget) runt en liten ring på stället, 227–233, ansiktet framåt hela tiden.
function snurra(x) {
  const u = klm(x - 226.5, 0, 6.5), i = Math.floor(u), f = u - i, steg = i + ease(klm((f - 0.15) / 0.7)), v = 2 * Math.PI * klm((steg - 0.5) / 6);
  const luft = x > 226.5 && x < 233 ? Math.sin(Math.PI * f) * klm((x - 226.5) * 4) : 0;
  return { dx: 100 * Math.sin(v), dy: -26 * (1 - Math.cos(v)), sk: 1 - 0.03 * (1 - Math.cos(v)) / 2, p: { lyft: -34 * luft, strack: 0.02 * luft - 0.03 * bula(f, 0.85, 0.3) } };
}

// Vem gör vad (slagnummer). Varv 1 en dansare per rörelse, varv 2 alla.
function dansare(n, S) {
  const x = takt(S), F0 = FIG[n];
  let p = gung(x, 1), f = L[n].param('glad'), dx = 0, dy = 0, sk = 1;
  // in i bild (bild 28): alpackan står där, elefanten hoppar in från vänster till 190, apan från höger till 192, ett hopp per slag
  const inn = n === 'elsa' ? klm((x - 187) / 3) : n === 'alfons' ? klm((x - 189) / 3) : 1;
  if (inn < 1) { dx = (n === 'elsa' ? -1 : 1) * 760 * (1 - ease(inn)); p = { ...p, lyft: p.lyft - 40 * Math.abs(Math.sin(Math.PI * x)) * (1 - del(0.8, 1, inn)), rikt: (n === 'elsa' ? 0.4 : -0.4) * (1 - del(0.6, 1, inn)) }; }
  p = plus(p, R.dansa(x, n));
  if (n === 'alma') { p = plus(vagt(p, 1 - 0.5 * del(200.6, 201, x) * (1 - del(204.6, 205, x))), R.simma(x)); p = plus(vagt(p, 1 - 0.7 * del(210.4, 211, x) * (1 - del(215.2, 215.8, x))), R.blasa(x)); }
  if (n === 'elsa') p = plus(vagt(p, 1 - 0.6 * del(204.6, 205, x) * (1 - del(207.8, 208.6, x))), R.huka(x));
  if (n === 'alfons') p = plus(p, hopp(x, 209, 120));   // lägre hopp, huvudet når inte bildkanten (F8)
  // varv 2
  const sn = snurra(x); dx += sn.dx; dy += sn.dy; sk *= sn.sk; p = plus(p, sn.p);
  p = plus(p, R.vicka(x)); p = plus(p, hopp(x, 239, 130));
  // tittar upp på bubblan (bild 34, 220–224), och i varv 2 på de tre bubblorna (243–)
  const titt = del(219.6, 220.3, x) * (1 - del(224.6, 225.4, x)) + 0.8 * del(243.3, 244, x);
  p = { ...p, upp: (p.upp || 0) + 0.8 * titt };
  // ansiktet: glad; jätteglad på "dansa", på hoppet och snurret; kawaii när bubblan växer (alpackan); förvånad när den poppar
  if (x > 199.4 && x < 201.4 || x > 226.6 && x < 233.2 || x > 237.6 && x < 240.6) f = ans(n, 'glad', 'jatteglad', 1);
  if (n === 'alfons' && x > 207.6 && x < 210.6) f = ans(n, 'glad', 'jatteglad', 1);
  if (x > 224 && x < 225.6) f = ans(n, 'glad', 'forvanad', 1);
  // munnen öppen bara på slaget och liten (fargsang-v2: 0,72)
  const ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  if (f.mun && f.mun[0] > 0) f = { ...f, mun: [f.mun[0] * 0.72 * ner, f.mun[1] * 0.72 * ner, f.mun[2], f.mun[3]], streck: ner < 0.3 ? 1 : 0 };
  // blåsa: o-mun (alpackan varv 1, alla varv 2)
  const blas = n === 'alma' ? del(210.6, 211, x) * (1 - del(215, 215.4, x)) : 0, blas2 = del(242.5, 242.9, x) * (1 - del(244.4, 244.9, x));
  const o = Math.max(blas, blas2);
  if (o > 0) f = { ...(n === 'alma' && blas > 0.5 ? L[n].param('kawaii') : f), streck: o > 0.5 ? 0 : 1, mun: [10 * o, 12 * o, 0, 468] };
  if (titt > 0.3) f = { ...f, titt: [0, -6 * titt] };
  f = { ...f, armar: L[n].NEUTRAL.armar };   // ansiktets armar neutrala, posen styr
  if (harSaker(n, S)) p = { ...p, fram: [1, 1], klapp: 0, hand: 0, armar: [0, 0] };   // håller flaskan och pinnen framför magen
  return { f: blink(f, S, F0.fas), p, x: F0.x + dx, y: GOLV + dy, s: F0.s * sk };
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
const SAKER = { alma: [[107.7, 116.2], [121.4, 999]], elsa: [[121.4, 999]], alfons: [[121.4, 999]] };
const harSaker = (n, S) => SAKER[n].some(([a, b]) => S >= a && S < b);
const lyftPinne = (n, x) => n === 'alma' && x < 225 ? del(210.0, 210.6, x) * (1 - del(215.2, 215.8, x)) : del(241.6, 242.4, x);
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
  const x = takt(S), s = GUNG(x - 0.15), k = 225 / 867, b = ((S + 0.7) % 3.3) > 3.16 ? 1 : 0, mun = 0.5 * bula(x, 199.6, 0.8);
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
const KULA_IN = [96.6, 97.6];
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
// Varv 1: alpackans bubbla växer ett puff per slag 211–215 (r upp till 80), lossnar på 215 och stiger, svävar över dem i bild 34 och poppar på 224.
function stora(S, munXY) {
  const x = takt(S); if (x < 210.8 || x > 225.2) return '';
  const puff = klm(x - 210.8, 0, 4.2), steg = Math.floor(puff) + ease(klm((puff % 1) / 0.45)), r = 22 + 58 * klm(steg / 4) + 3 * Math.sin(Math.PI * 2 * x) * (x < 215 ? 1 : 0);
  if (x < 215) { const [mx, my] = munXY; return bubbla(mx, my - Math.max(0, r - 22) * 0.35, r, 1, 40 * S); }
  if (x >= 224) return gnistor(960, 330, 60, (x - 224) / 1.4);
  // efter 215: stiger ur närbilden, sedan (bild 34, 112,6–) svävar den långsamt över de tre
  if (S < 112.6) { const [mx, my] = munXY, u = (S - slag(215)) / 2.3; return bubbla(mx + 60 * Math.sin(u * 2.4), my - 20 - 560 * ease(u) - 120 * u, r, 1, 40 * S); }
  const u = (S - 112.6) / (slag(224) - 112.6);
  return bubbla(mix(1080, 900, u) + 30 * Math.sin(u * 6), mix(344, 334, u) + 10 * Math.sin(S * 2.2), 80 * (1 + 0.08 * bula(x, 223.4, 0.6)), 1, 40 * S);
}
// Varv 2 (243): en såpbubbla per dansare, växer på slaget och stiger mjukt, och tre små följer efter ur munnen (243,4–244,6).
function tre(S, punkter) {
  const x = takt(S); if (x < 242.6) return '';
  return punkter.map(([mx, my], i) => {
    const g = ease((x - 242.6) / 0.5), r = 46 * g, u = klm((x - 243.6) / 4), ux = Math.max(0, x - 243.6);
    let s = bubbla(mx + 24 * Math.sin(ux * 2 + i) * klm(ux), my - Math.max(0, r - 22) * 0.35 - 520 * ease(u) - 60 * ux, r, 1, 40 * S + 90 * i);
    [[243.4, 24, -1], [243.8, 18, 1], [244.2, 21, -0.5]].forEach(([t0, rs, sida], j) => { const q = x - t0; if (q < 0) return;
      const rr = rs * ease(q / 0.3), up = 170 * q + 40 * q * q;
      s += bubbla(mx + sida * (30 + 28 * q) + 10 * Math.sin(q * 3 + i + j), my + 8 - up, rr, 1, 40 * S + 60 * j); });
    return s; }).join('');
}

// ---------- bilden ----------
function scen(S) {
  const [, z, cx, cy, solo] = bildNu(S);
  $('kamera').setAttribute('transform', `translate(${klm(960 - cx * z, 1920 - 1920 * z, 0)} ${klm(540 - cy * z, 1080 - 1080 * z, 0)}) scale(${z})`);
  $('flytt').setAttribute('scale', (2.5 / z).toFixed(3)); $('brus').setAttribute('seed', Math.floor(S * 6) % 50 + 1);   // boil 2,5 px i bild, 6 brusbilder/s
  ljus(S);
  // solot: ett mjukt ljus bakom den som dansar (kompisarna blir aldrig mörka)
  $('solo').innerHTML = solo ? `<ellipse cx="960" cy="760" rx="430" ry="430" fill="url(#solljus)" opacity="0.5"/>` : '';
  const vis = solo ? [solo] : ['elsa', 'alma', 'alfons'], mun = {}, dd = {};
  for (const n of Object.keys(FIG)) NOD[n].style.display = 'none';
  let sk = '';
  vis.forEach(n => { const d = dansare(n, S), X = solo ? 960 : d.x; dd[n] = [d, X];
    sk += `<ellipse cx="${(X + (d.p.x || 0) * d.s).toFixed(1)}" cy="${d.y + 4}" rx="${(190 * (1 + 0.0012 * (d.p.lyft || 0))).toFixed(1)}" ry="17" fill="${MORK}" opacity="0.22"/>`; });
  $('skugga').innerHTML = sk;
  vis.forEach(n => { const [d, X] = dd[n]; ritaFigur(n, d, X, d.y, d.s); mun[n] = saker(n, S) || munPunkt(n, d, X, d.y, d.s); });
  let o = stora(S, mun.alma || [960, 600]);
  if (!solo) o += tre(S, ['elsa', 'alma', 'alfons'].map(n => mun[n]));
  $('bubblor').innerHTML = o;
  nallen(S, z === 1);   // nallen sitter längst fram, så den som hoppar in går bakom den
  $('marke').innerHTML = dansmarke(S);
}

// ---------- start ----------
window.ready = (async () => {
  for (const [n, F] of Object.entries(FIG)) { L[n] = await v2rigg(F.mapp); const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); $('fig').appendChild(g);
    g.fig = L[n].figur(0, 0, 1, g); g.fig.removeAttribute('transform'); NOD[n] = g; }
  // vänta tills alla bilder är avkodade, så att första bildrutan i varje bit är hel
  await Promise.all([...document.querySelectorAll('image')].map(i => { const im = new Image(); im.src = i.getAttribute('href'); return im.decode().catch(() => {}); }));
  window.seek = t => scen(S0 + t);
  scen(S0);
  return true;
})();
// I webbläsaren: spelar i loop (klick spelar sången från början). Renderingen sätter window.stilla via seek och styr själv.
if (!navigator.webdriver) window.ready.then(() => {
  const ljud = new Audio('../../sang.m4a'); let t0 = performance.now();
  document.addEventListener('click', () => { if (ljud.paused) { ljud.currentTime = S0; ljud.play(); } else ljud.pause(); });
  (function loop() { let S = ljud.paused ? S0 + ((performance.now() - t0) / 1000) % (SLUT - S0) : ljud.currentTime;
    if (!ljud.paused && S >= SLUT) ljud.currentTime = S0; scen(S); requestAnimationFrame(loop); })();
});
