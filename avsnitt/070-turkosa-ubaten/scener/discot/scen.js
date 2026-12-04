// 070 Turkosa sången, scen discot: storyboard-v3 bild 23–28, sång v4 ("Turkåas i havet", sang-v4/) 103,3–119,45. Orden: ../../rader.txt, ../../sang-v4/ord.json.
// Byggd på prov/discot.html (turkost disco, Sanna 2026-12-02): plattan och kulan ur ../lager/disco/, ljuset i kod, dansarna live
// ur riggarna (v2-rigg.js), dansen flytande som 006 v2 (lk-figur 3c). Bubbelflaskan och bubbelpinnen (såpbubblorna växer ur ringen), dansmärket uppe till höger (marke.js) och fasta bildelement (inga bilder byggs om per ruta).
// v4 (2026-12-03): koden räknar i v4-tid (S = sångtid) och i v4:s slag. VARP.discot (../varp.js) är 1:1.
// Takten (librosa på sang.m4a 102–121): baskaggen var 0,6965 s (86,1 bpm), första 102,27; virveln ligger mitt emellan (0,35 s-rutnätet).
// Slaget = baskaggen: tyngden ner där. Orden ligger på halvslagen ("Hoppa" på slaget, "upp" mitt emellan).
const S0 = 103.3, SLUT = 119.45;
const $ = id => document.getElementById(id);
const klm = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = k => (k = klm(k), k * k * (3 - 2 * k));
const del = (a, b, x) => ease((x - a) / (b - a)), bula = (x, a, d) => Math.sin(Math.PI * klm((x - a) / d));
const SLAG = 0.6965, B0 = 102.27, takt = S => (S - B0) / SLAG, slag = n => B0 + n * SLAG;   // takt: heltal på slaget
const GUNG = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));                              // ±1 på slaget, mjukt emellan
const MORK = '#0E4A46';   // väggens mörker och skuggorna (turkos)

// Sången som spelas är v6 (2026-12-03 kväll; förut v5). S i koden är fortfarande v4-tid (händelserna, orden); V54.discot (../varp.js) ger S ur v6-tiden.
// Gunget, ljuset, nallen och märket går på v6:s egna slag (PULS, slaget 0,6228 s, baskaggen 91,40 i v6, uppmätt 95,76–125,02), så att dansen är i takt.
const TAB = VARP.discot, T54 = V54.discot, F3 = T54[0][0], T3 = T54[T54.length - 1][0];
const PULS = S => (tid45('discot', S) - 91.40) / 0.6228;
window.DURATION = T3 - F3; window.SANG = [F3, T3];

// ---------- orden i v4 (whisper-start → slag) ----------
// "Nu ska vi dansa!" 104,02 (2,5) · "Simma, simma! Simma, simma!" 104,71 / 105,89 (3,5 / 5,2) · "Blås en bubbla!" ×2 106,5–108,0 (bubbla 6,6, Blås 7,5, bubbla 8,2) ·
// "Hoppa upp!" ×2, upp 108,85 / 109,6 (9,5 / 10,5) · "En gång till!" 110,22 · simma 111,26 / 112,15 (12,9 / 14,2) · blås 112,66–114,06 (bubbla 15,4) ·
// "Hoppa upp!" upp 114,36 (17,4) · "Nu klappar vi!" 114,66 · "Klappa, klappa, klappa!" 115,36 / 115,77 / 116,28 · blås 116,78–118,24 (bubbla 21,3) ·
// "Hoppa upp!" ×2, upp 118,58 / 119,26 (23,5 / 24,5) · "Sista gången!" 119,5 (nästa scen).
// Bilderna (storyboard-v3 23–28), sångtid: [start, zoom, cx, cy, solo]. Kameran står still i varje bild (klipp strax före raden).
// Omgång 1: alla dansar, sedan en dansare per rörelse. Omgång 2: alla simmar (hel), blåser och hoppar (halvnära med flaskan).
// Omgång 3: alla klappar (hel, händerna fria), blåser och hoppar (halvnära med flaskan).
const Z28 = 1.08, CX28 = 889, CY28 = 600;
const BILD = [[S0, 1, 960, 540], [104.65, 1.6, 960, 700, 'alma'], [106.45, 2.3, 960, 600, 'elsa'], [108.35, 1.6, 960, 680, 'alfons'],
  [110.15, 1, 960, 540], [112.6, Z28, CX28, CY28], [114.75, 1, 960, 540], [116.7, Z28, CX28, CY28]];
const bildNu = S => { let b = BILD[0]; for (const q of BILD) if (S >= q[0]) b = q; return b; };
// Helbilderna stod stilla ca 20 s (QA 4/12, 1:55–2:15): nu glider kameran sakta in i dem, och på de tre "Klappa!" klipps det
// till en närbild per dansare (elefanten, alpackan, apan), på slaget strax före ordet. Halvnära 28 glider bara lite, så att leoparden i hörnet och apan syns hela.
const KLNAR = [[115.31, 440], [115.72, 960], [116.23, 1480]];
const kamera = S => { const b = bildNu(S), t0 = b[0];
  if (t0 === 110.15) { const k = del(110.6, 112.6, S); return [t0, mix(1, 1.1, k), mix(960, 873, k), mix(540, 620, k)]; }
  if (t0 === 112.6 || t0 === 116.7) { const k = del(t0, t0 + 2.4, S); return [t0, mix(Z28, 1.09, k), mix(CX28, 880, k), mix(CY28, 612, k)]; }
  if (t0 === 114.75) { const c = KLNAR.findLast(([t]) => S >= t); if (c) return [t0, 1.85, c[1], 650]; }
  return b; };

// Hoppen: [högst upp (slag), halva tiden i luften (slag)]; högst upp på "upp". Bubblorna poppar när de som hoppar är högst upp.
const HOPP1 = [[9.5, 0.45], [10.5, 0.45]], HOPP2 = [[17.4, 0.45]], HOPP3 = [[23.5, 0.45], [24.38, 0.3]];   // sista landar vid scenens slut
// Andra "Hoppa upp!" (Sanna 2026-12-03 kväll, 2:05: "more normal hopp upp"): v6 har ca 3 s mellan "Hoppa upp" och "Nu klappar vi" där v4 hade 0,6 s,
// så hoppet i v4-slag drogs ut ca 5 gånger (ett långsamt svävande hopp). Det hoppet räknas nu i v6:s egna slag (PULS): högst upp på "upp",
// halvslag 34,5 (v6 112,89; whisper-cli: "Hop" ca 112,0–112,75, "upp" 113,24, ca 0,5 s sent som "Nu" 114,0 mot raderna 113,5), lika snabbt som de andra.
// POPP2 = samma ögonblick i v4-slag (bubblorna poppar när de är högst upp).
// Sista "Hoppa upp!" ×2 (Sanna 4/12 2:15: "more normal jump up"): samma sak som HOPP2, v4-slagen drogs ut ca 3,4 gånger i v6 (de svävade ca 2 s).
// Nu i v6:s slag (PULS), högst upp där v4-hoppen hamnade i v6 (121,73 och 123,52), lika snabbt som de andra; sista landar vid scenens slut.
const HOPP3_P = [[48.7, 0.45], [51.57, 0.3]];
const HOPP2_P = 34.5, POPP1 = 10.5, POPP2 = 17.61, POPP3 = 23.5;
// Klappen: händerna möts på "Klappa" (orden + 0,1 s, a-et), riggens klapp (ROR.klappa: möts vid T 1, 1,5, 2) med tiden omräknad
const KLAPP = [115.46, 115.87, 116.38];
const KLTID = [[114.8, 0], [KLAPP[0], 1], [KLAPP[1], 1.5], [KLAPP[2], 2], [KLAPP[2] + 0.5, 3]];
const klappT = S => { if (S <= KLTID[0][0] || S >= KLTID[4][0]) return -1;
  const i = KLTID.findLastIndex(q => q[0] <= S), [a, A] = KLTID[i], [b, B] = KLTID[i + 1]; return mix(A, B, (S - a) / (b - a)); };
const PLOPP = 'assets/ljud/effekter/plopp/plopp-1.m4a';
window.LJUD = [{ fil: PLOPP, t: tid45('discot', slag(POPP1)) - F3, vol: 0.6, langd: 0.6 }, { fil: 'assets/ljud/effekter/pop/pop-1.m4a', t: tid45('discot', slag(POPP2 + 0.04)) - F3, vol: 0.4, langd: 0.6 },
  ...[POPP2, POPP3].flatMap(p => [0, 0.07, 0.14].map(d => ({ fil: PLOPP, t: tid45('discot', slag(p)) - F3 + d, vol: 0.5, langd: 0.6 })))];

// ---------- figurerna ----------
// Elefanten till vänster, alpackan i mitten, apan till höger. mun = munnen i riggen, fas = blinkfas.
// Större djur (Sanna 2026-12-02: "bigger animals in the disco scene"): SK 0,70 (förut 0,58 = 430 px kropp), raden bredare så att händerna aldrig når grannen, halvnära lite utzoomat (1,08) så att alla tre får plats.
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
// Simtagen: [första "Simma", andra "Simma"] i slag. Ett simtag per "Simma, simma!" (lugnt, som v2:s två slag isär), en arm i taget högst upp på ordet.
const SIM1 = [3.57, 5.27], SIM2 = [12.97, 14.12];
const simVikt = (x, [a, b]) => del(a - 0.4, a, x) * (1 - del(b + 0.6, b + 1, x));
// Blås: pinnen upp till munnen och o-mun. [upp, ner] i slag (ner före hoppet).
const BLAS = [[6.0, 8.4], [14.75, 16.6], [20.8, 22.6]];
const blasK = x => Math.max(...BLAS.map(([a, b]) => del(a, a + 0.4, x) * (1 - del(b, b + 0.4, x))));
const blasVikt = x => del(5.9, 6.3, x) * (1 - del(8.2, 8.6, x));
const R = {
  // "Nu ska vi dansa!": armarna upp på "dansa" (2,5), ner igen till solot
  dansa: (x, n) => { const k = del(1.9, 2.5, x) * (1 - del(2.95, 3.4, x)); return { armar: [UPP[n] * k, UPP[n] * k], klapp: n === 'alma' ? -30 * k : 0, strack: 0.03 * k, oron: [-6 * k, -6 * k] }; },
  // "Simma, simma!": crawl, en arm högst upp på varje "Simma", kroppen lutar mot armen
  simma: (x, sim, n) => { const [a, b] = sim, w = simVikt(x, sim), c = (1 + Math.cos(Math.PI * klm((x - a) / (b - a)))) / 2;
    const l = c ** 1.6, r = (1 - c) ** 1.6;
    return { armar: [w * (-18 + 86 * l), w * (-18 + 86 * r)], klapp: n === 'alma' ? -34 * w : 0,   // klapp < 0: alpackans armar glider ut förbi ullen så att tassen syns
      luta: w * 5 * (r - l), x: w * 14 * (l - r), oron: [w * 6 * l, w * 6 * r], upp: 0.15 * w }; },
  // "Blås en bubbla!" (omgång 1, elefanten): kroppen nästan stilla medan bubblan växer
  blasa: x => { const k = blasVikt(x); return { upp: 0.1 * k, strack: 0.01 * k }; },
};
// Ett lugnt hopp, högst upp på ordet (n), tar av d slag före och landar d slag efter. Huk före och efter (landar mjukt).
function hopp(x, n, H = 150, d = 1) {
  const u = (x - (n - d)) / (2 * d), luft = u > 0 && u < 1 ? 4 * u * (1 - u) : 0, huk = bula(x, n - d - 0.55, 0.6) + 0.8 * bula(x, n + d, 0.55);
  return { lyft: -H * luft, strack: -0.08 * huk + 0.03 * luft, bred: 0.05 * huk, armar: [-10 * huk + 18 * luft, -10 * huk + 18 * luft], benY: [-20 * luft, -20 * luft], oron: [-8 * luft + 5 * huk, -8 * luft + 5 * huk] };
}
const hoppen = (x, lista, H) => lista.reduce((p, [n, d]) => plus(p, hopp(x, n, H, d)), {});
const iLuften = (x, lista) => lista.some(([n, d]) => x > n - d - 0.3 && x < n + d + 0.3);
// Klappen ovanpå gunget (som 012): riggens armar, hand och gnista, gunget svagare medan händerna är framme
function klappa(n, S, p) {
  const T = klappT(S); if (T < 0) return p;
  const kp = L[n].ROR.klappa(Math.min(2.999, T))[1], in_ = kp.fram[0];
  // Alpackans klapp i riggen (🧪, inte godkänd) når inte ihop: ullen är bredare än klappen är mätt för, tassarna stannade vid sidorna
  // (Sanna 2026-12-03 kväll "polish lama claps"). Här skjuts de 1,65 gånger längre in och lite ner, så att de möts framför bröstet under hakan.
  const KIN = n === 'alma' ? 1.65 : 1, KUPP = n === 'alma' ? 25 * in_ : 0;
  return { ...vagt(p, 1 - 0.5 * in_), fram: kp.fram, hand: kp.hand, klapp: kp.klapp * KIN, armY: kp.armY + KUPP, gnista: kp.gnista,
    armar: kp.armar.map((v, j) => v + (p.armar ? p.armar[j] : 0) * (1 - in_)), strack: (p.strack || 0) * (1 - 0.5 * in_) + kp.strack, bred: (p.bred || 0) * (1 - 0.5 * in_) + kp.bred, lyft: (p.lyft || 0) * (1 - 0.5 * in_) + kp.lyft };
}

// Vem gör vad. Omgång 1 en dansare per rörelse (bild 24–26), omgång 2 och 3 alla.
function dansare(n, S) {
  const x = takt(S), F0 = FIG[n];
  let p = gung(PULS(S), 1), f = L[n].param('glad');
  p = plus(p, R.dansa(x, n));
  if (n === 'alma') p = plus(vagt(p, 1 - 0.5 * simVikt(x, SIM1)), R.simma(x, SIM1, n));
  if (n === 'elsa') p = plus(vagt(p, 1 - 0.7 * blasVikt(x)), R.blasa(x));
  if (n === 'alfons') p = plus(p, hoppen(x, HOPP1, 120));
  p = plus(vagt(p, 1 - 0.5 * simVikt(x, SIM2)), R.simma(x, SIM2, n));
  p = plus(p, hopp(PULS(S), HOPP2_P, 130, 0.45));
  if (!harSaker(n, S)) p = klappa(n, S, p);   // elefanten håller bubblorna och klappar inte: inga klappstreck (gnistan) för den (Sanna 2026-12-03 kväll)
  p = plus(p, hoppen(PULS(S), HOPP3_P, 120));
  // tittar upp på bubblan (apan, bild 26) och på de tre bubblorna (omgång 2 och 3)
  const titt = (n === 'alfons' ? 0.6 * del(9.0, 9.4, x) * (1 - del(10.6, 11, x)) : 0)
    + 0.8 * Math.max(del(16.1, 16.6, x) * (1 - del(17.5, 17.9, x)), del(22.2, 22.7, x) * (1 - del(23.6, 24, x)));
  p = { ...p, upp: (p.upp || 0) + 0.8 * titt };
  // ansiktet: glad; jätteglad på "dansa", på hoppen och i klappen
  if (x > 1.9 && x < 3.5 || iLuften(PULS(S), [[HOPP2_P, 0.45]]) || iLuften(PULS(S), HOPP3_P) || klappT(S) > 0.3) f = ans(n, 'glad', 'jatteglad', 1);
  if (n === 'alfons' && iLuften(x, HOPP1)) f = ans(n, 'glad', 'jatteglad', 1);
  // munnen öppen bara på slaget och liten (fargsang-v2: 0,72)
  const ner = (1 + Math.cos(2 * Math.PI * PULS(S))) / 2;
  if (f.mun && f.mun[0] > 0) f = { ...f, mun: [f.mun[0] * 0.72 * ner, f.mun[1] * 0.72 * ner, f.mun[2], f.mun[3]], streck: ner < 0.3 ? 1 : 0 };
  // blåsa: o-mun (bara elefanten; omgång 1 med kawaiiögon)
  const blas = n === 'elsa' ? del(6.3, 6.6, x) * (1 - del(8.2, 8.5, x)) : 0, blas2 = n === 'elsa' ? Math.max(del(15.0, 15.35, x) * (1 - del(16.3, 16.7, x)), del(21.0, 21.3, x) * (1 - del(22.3, 22.7, x))) : 0;
  const o = Math.max(blas, blas2);
  if (o > 0) f = { ...(blas > 0.5 ? L[n].param('kawaii') : f), streck: o > 0.5 ? 0 : 1, mun: [10 * o, 12 * o, 0, 468] };
  if (titt > 0.3) f = { ...f, titt: [0, -6 * titt] };
  f = { ...f, armar: L[n].NEUTRAL.armar };   // ansiktets armar neutrala, posen styr
  // i klappen: ansiktets armvinkel som riggens klapp är uppmätt med (alpackan 40°, apan 20°), annars missar tassarna varandra
  // (alpackans tassar stannade vid sidorna med neutrala 8°: Sanna 2026-12-03 kväll "polish lama claps")
  const KT = klappT(S); if (KT >= 0 && !harSaker(n, S)) { const ka = L[n].ROR.klappa(Math.min(2.999, KT))[0].armar, nu = L[n].NEUTRAL.armar, k = L[n].ROR.klappa(Math.min(2.999, KT))[1].fram[0];
    f = { ...f, armar: nu.map((v, j) => mix(v, ka[j], k)) }; }
  if (harSaker(n, S)) p = { ...p, fram: [1, 1], klapp: 0, hand: 0, armar: [0, 50 * blasK(x)] };   // högra armen lyfts 50° när den blåser, så att tassen med pinnen kommer upp bredvid ansiktet (Sanna 4/12 1:52: "polish elephant arm position"; förut pekade armen ner och ut)   // håller flaskan och pinnen framför magen
  return { f: blink(f, tid45('discot', S), F0.fas), p, x: F0.x, y: GOLV, s: F0.s };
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
// Bara elefanten blåser (Sanna 2026-12-03 "make only elephant blow bubbles"); alpackan och apan dansar och tittar upp på bubblorna.
const SAKER = { alma: [], elsa: [[0, 999]], alfons: [] };   // elefanten håller bubblorna hela tiden och klappar inte (Sanna 2026-12-03 15:57: "elephant always have bubbles in hand"); förut släppte den dem i klappen   // inte i klappen: händerna fria
const harSaker = (n, S) => SAKER[n].some(([a, b]) => S >= a && S < b);
const lyftPinne = (n, x) => blasK(x);   // upp till munnen på "Blås", ner i flaskan igen före hoppet (BLAS)
// handens mitt i armbilderna framför kroppen (arm-*-fram, 1024-rutan), mätt ur bilderna
const HANDF = { alma: { l: [266, 505], r: [752, 505] }, elsa: { l: [178, 658], r: [842, 658] }, alfons: { l: [172, 656], r: [843, 656] } };
const PINNE = 190, RING = 30, FLASKA = 150, PV = -12, GREPP = { alma: 70, elsa: 30, alfons: 30 };   // GREPP: flaskan hänger så långt under handen (alpackans tassar sitter högt)   // pinnens längd, ringens radie, flaskans höjd (riggens px), pinnens lutning
const pinneSvg = (L = PINNE) => `<g><path d="M0 0V${f1(-L + RING)}" stroke="#E8689A" stroke-width="11" stroke-linecap="round"/>
  <circle cy="${f1(-L)}" r="${RING}" fill="none" stroke="#E8689A" stroke-width="10"/><path d="M${-RING * 0.55} ${f1(-L - RING * 0.45)}A${RING * 0.7} ${RING * 0.7} 0 0 1 ${RING * 0.1} ${f1(-L - RING * 0.72)}" fill="none" stroke="#FFC4DA" stroke-width="4" stroke-linecap="round"/></g>`;
// Ringen vid snabelns spets (Sanna 2026-12-03, "elefantens armar behöver lite jobb när den blåser bubblor"): i elefantens 1024-ruta, i ansiktets grupp
// (.drag, där snabeln sitter), precis till höger om spetsen (640, 567), så att snabeln blåser i ringen.
const RINGMAL = [676, 552];
// flaskan: greppet (handen) mitt på, öppningen överst; turkos såpa i en klar flaska med rosa kork-ring
const flaskaSvg = `<g><path d="M-44 ${-FLASKA * 0.62}Q-48 ${FLASKA * 0.38} -30 ${FLASKA * 0.4}H30Q48 ${FLASKA * 0.38} 44 ${-FLASKA * 0.62}Q30 ${-FLASKA * 0.72} 22 ${-FLASKA * 0.8}H-22Q-30 ${-FLASKA * 0.72} -44 ${-FLASKA * 0.62}Z" fill="#DDF7F3"/>
  <path d="M-42 ${-FLASKA * 0.25}Q0 ${-FLASKA * 0.32} 42 ${-FLASKA * 0.25}Q46 ${FLASKA * 0.36} 30 ${FLASKA * 0.38}H-30Q-46 ${FLASKA * 0.36} -42 ${-FLASKA * 0.25}Z" fill="#4FD4C4"/>
  <rect x="-26" y="${-FLASKA * 0.8 - 16}" width="52" height="20" rx="7" fill="#E8689A"/>
  <path d="M-30 ${-FLASKA * 0.5}Q-34 ${-FLASKA * 0.1} -28 ${FLASKA * 0.15}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.8"/></g>`;
const flaskaTopp = -FLASKA * 0.8 - 16;
function sakerNod(n) {
  const e = NOD[n]; if (e.saker) return e.saker;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('filter', 'url(#sakkant)');
  g.innerHTML = `<g class="pinne">${pinneSvg()}</g><g class="flaska">${flaskaSvg}</g>`; return e.saker = g;
}
// Efter L.rita: placerar flaskan och pinnen och glider högra armen. Ger ringens mitt i kamerans ruta (för bubblan) eller null.
function saker(n, S) {
  const e = NOD[n], fig = e.fig, inre = fig.querySelector(':scope > g'), g = sakerNod(n);
  if (!harSaker(n, S)) { g.remove(); return null; }
  const arm = s => [...fig.querySelectorAll(':scope > g > .arm-' + s)], vis = s => arm(s).find(a => a.getAttribute('opacity') !== '0') || arm(s)[0];
  const hand = s => { const t = vis(s).transform.baseVal.consolidate(), m = t ? t.matrix : new DOMMatrix(); return new DOMPoint(...HANDF[n][s]).matrixTransform(m); };
  // Förut gled högra armen i ett stycke över magen till munnen och pinnen stod i flaskan: armen såg lös ut (Sanna 2026-12-03).
  // Nu stannar högra handen där armen sitter (bara en liten lyftning), och pinnen vrids från rakt upp i handen till snett in mot snabelns spets.
  const k = lyftPinne(n, takt(S));
  // armen lyfts nu med posen (R.blasa), ingen extra förskjutning
  const hr = hand('r'), hl = hand('l'), drag = inre.querySelector('.drag') || inre;
  const M = new DOMPoint(...RINGMAL).matrixTransform(inre.getCTM().inverse().multiply(drag.getCTM()));
  const v1 = Math.atan2(M.x - hr.x, hr.y - M.y) * 180 / Math.PI, L1 = Math.hypot(M.x - hr.x, M.y - hr.y);
  const v = mix(PV, v1, k), Lp = mix(PINNE, L1, k), b = v * Math.PI / 180, ux = Math.sin(b) * Lp, uy = -Math.cos(b) * Lp;
  const pg = g.querySelector('.pinne'), Lr = Math.round(Lp);
  if (pg.dataset.l != Lr) { pg.innerHTML = pinneSvg(Lr); pg.dataset.l = Lr; }
  pg.setAttribute('transform', `translate(${f1(hr.x)} ${f1(hr.y)}) rotate(${f1(v)})`);
  g.querySelector('.flaska').setAttribute('transform', `translate(${f1(hl.x)} ${f1(hl.y + GREPP[n])})`);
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
  const x = takt(S), xp = PULS(S), s = GUNG(xp - 0.15), k = 225 / 867, b = ((S + 0.7) % 3.3) > 3.16 || (x > NOS_B[1] && x < NOS_B[1] + 0.9) ? 1 : 0, mun = 0.5 * bula(x, 2.1, 0.8);   // blinkar och ler när bubblan poppar på nosen
  $('nalleT').setAttribute('transform', `translate(92 1010) rotate(${(4 * s).toFixed(2)}) translate(0 ${(-6 * (1 + Math.cos(2 * Math.PI * xp)) / 2).toFixed(1)}) scale(${k}) translate(-338 -862)`);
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
const KULA_IN = [98.0, 98.8];   // kulan hänger redan där när svepet öppnar (v6: scenen börjar vid v4 102,9)
function ljus(S) {
  const x = PULS(S), sl = Math.exp(-3 * ((x % 1 + 1) % 1)), on = del(KULA_IN[0], KULA_IN[1], S), n = Math.floor(x / 4), ov = klm((x / 4 - n) * 4 / 1.1);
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
// Omgång 1: elefantens bubbla växer ett puff per ord ("bubbla", "Blås", "bubbla": PUFF, r upp till 80) ur ringen, lossnar (LOSS1) och stiger (bild 25),
// svävar över apan i bild 26 och poppar när apan är högst upp i andra hoppet (POPP1).
const PUFF = [6.6, 7.5, 8.2], LOSS1 = 8.3, BILD26 = 108.35;
function stora(S, ringXY) {
  const x = takt(S); if (x < 6.4 || x > POPP1 + 1.4) return '';
  const steg = PUFF.reduce((v, p) => v + ease(klm((x - p) / 0.3)), 0), r = 22 + 58 * klm(steg / 3) + 3 * Math.sin(Math.PI * 2 * x) * (x < LOSS1 ? 1 : 0);
  if (S < BILD26) { const [mx, my] = ringXY || [960, 560], u = Math.max(0, (S - slag(LOSS1)) / 2.3);
    return bubbla(mx + 60 * Math.sin(u * 2.4) + Math.max(0, r - 22) * 0.6, my - Math.max(0, r - 22) * 0.15 - 560 * ease(u) - 120 * u, r, 1, 40 * S); }
  // bild 26: svävar sakta in uppe till vänster om apan
  const u = (S - BILD26) / (slag(POPP1) - BILD26), X = mix(560, 600, klm(u)) + 14 * Math.sin(S * 2), Y = mix(450, 430, klm(u)) + 8 * Math.sin(S * 2.2);
  if (x >= POPP1) return gnistor(X, Y, 60, (x - POPP1) / 1.4);
  return bubbla(X, Y, 80 * (1 + 0.08 * bula(x, POPP1 - 0.6, 0.6)), 1, 40 * S);
}
// Omgång 2 och 3: elefantens såpbubbla växer på "bubbla" och stiger mjukt, tre små följer efter; alla poppar med gnistor på "upp".
// Bubblorna utgår från ringens läge när de lossnar (ANKARE, räknas en gång per omgång), så att de inte följer med pinnen ner eller hoppet.
// [växer, lossnar, poppar] i slag
const TRE = [[15.35, 15.9, POPP2], [21.3, 21.85, POPP3]];
const treNu = x => TRE.find(([g, , p]) => x >= g - 0.1 && x <= p + 1.4);
const ANKARE = [{}, {}];
function tre(S, punkter, [G, LOSS, POPP]) {
  const x = takt(S);
  return punkter.map(([mx, my], i) => {
    const pop = POPP + 0.12 * i, xp = Math.min(x, pop), g = ease((xp - G) / 0.5), r = 46 * g, u = klm((xp - LOSS) / 3), ux = Math.max(0, xp - LOSS);
    const X = mx + 24 * Math.sin(ux * 2 + i) * klm(ux), Y = my - Math.max(0, r - 22) * 0.35 - 380 * ease(u) - 50 * ux;
    if (x >= pop) return gnistor(X, Y, r, (x - pop) / 1.4);
    let s = bubbla(X, Y, r, 1, 40 * S + 90 * i);
    [[0.75, 24, -1], [1.1, 18, 1], [1.45, 21, -0.5]].forEach(([d0, rs, sida], j) => { const q = x - (G + d0); if (q < 0 || x >= POPP) return;
      const rr = rs * ease(q / 0.3), up = 170 * q + 40 * q * q;
      s += bubbla(mx + sida * (30 + 28 * q) + 10 * Math.sin(q * 3 + i + j), my + 8 - up, rr, 1, 40 * S + 60 * j); });
    return s; }).join('');
}

// Drama 2 #13: i omgång 2 svävar en av elefantens bubblor i en båge över elefantens huvud och ner till gosedjursleoparden i hörnet
// och poppar på nosen; leoparden blinkar till och ler. Slag: lossnar NOS_B[0], poppar NOS_B[1]. NOSEN = nosen i bild (nalleT: 92, 1010, skala 225/867).
const NOS_B = [15.45, 17.65], NOSEN = [92 + (350 - 338) * 225 / 867, 1010 + (340 - 862) * 225 / 867];
// Banan: upp ur ringen, över elefantens huvud, vänster förbi örat och rakt ner till nosen (kubisk båge; går aldrig över ansiktet).
function nosBubbla(S, start) {
  const x = takt(S); if (x < NOS_B[0] || x > NOS_B[1] + 1.4 || !start) return '';
  if (x >= NOS_B[1]) return gnistor(NOSEN[0] + 10, NOSEN[1] - 40, 60, (x - NOS_B[1]) / 1.4);   // gnistorna runt huvudet (leoparden ritas framför bubblorna)
  const q = ease((x - NOS_B[0]) / (NOS_B[1] - NOS_B[0])), P = [start, [start[0] - 60, 150], [0, 260], [NOSEN[0] + 6, NOSEN[1] - 32]];
  const b = k => (1 - q) ** 3 * P[0][k] + 3 * (1 - q) ** 2 * q * P[1][k] + 3 * (1 - q) * q * q * P[2][k] + q ** 3 * P[3][k];
  return bubbla(b(0) + 10 * Math.sin(x * 3) * (1 - q), b(1), 30 * ease((x - NOS_B[0]) / 0.3), 1, 40 * S);
}
const NOSANKARE = {};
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
  const x = takt(S), om = treNu(x), oi = TRE.indexOf(om), ank = ANKARE[oi];
  if (!solo && om && x >= om[1] && !ank.elsa) for (const n of vis) { const S1 = slag(om[1]), d = dansare(n, S1); ritaFigur(n, d, d.x, d.y, d.s); ank[n] = saker(n, S1) || munPunkt(n, d, d.x, d.y, d.s); }
  let sk = '';
  vis.forEach(n => { const d = dansare(n, S), X = solo ? 960 : d.x; dd[n] = [d, X];
    sk += `<ellipse cx="${(X + (d.p.x || 0) * d.s).toFixed(1)}" cy="${d.y + 4}" rx="${(190 * (1 + 0.0012 * (d.p.lyft || 0))).toFixed(1)}" ry="17" fill="${MORK}" opacity="0.22"/>`; });
  $('skugga').innerHTML = sk;
  vis.forEach(n => { const [d, X] = dd[n]; ritaFigur(n, d, X, d.y, d.s); mun[n] = saker(n, S) || munPunkt(n, d, X, d.y, d.s); });
  if (!solo && x >= NOS_B[0] && !NOSANKARE.p && mun.elsa) NOSANKARE.p = mun.elsa.slice();   // ringens läge när bubblan lossnar
  let o = stora(S, mun.elsa) + (!solo ? nosBubbla(S, x >= NOS_B[0] ? (NOSANKARE.p || mun.elsa) : null) : '');
  if (!solo && om) o += tre(S, [x >= om[1] ? ank.elsa : mun.elsa], om);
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
  window.seek = t => scen(varpTid(TAB, tid54('discot', F3 + t)));
  scen(varpTid(TAB, tid54('discot', F3)));
  return true;
})();
// I webbläsaren: spelar i loop (klick spelar sången från början). Renderingen sätter window.stilla via seek och styr själv.
if (!navigator.webdriver) window.ready.then(() => {
  const ljud = new Audio('../../sang.m4a'); let t0 = performance.now();
  document.addEventListener('click', () => { if (ljud.paused) { ljud.currentTime = F3; ljud.play(); } else ljud.pause(); });
  (function loop() { let S = ljud.paused ? F3 + ((performance.now() - t0) / 1000) % (T3 - F3) : ljud.currentTime;
    if (!ljud.paused && S >= T3) ljud.currentTime = F3; scen(varpTid(TAB, tid54('discot', S))); requestAnimationFrame(loop); })();
});
