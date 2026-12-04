// 070 sång v4 ("Turkåas i havet", 2026-12-03, sang-v4/) på scenerna som byggdes för sång v2. (v3:s tabeller: ../sang-v3/varp-v3.js.)
// Scenernas kod räknar fortfarande i v2-tid. VARP[scen] är punkter [v4-tid, v2-tid]; mellan punkterna är det rak linje,
// och två punkter med samma v4-tid är ett hopp (läggs där scenen redan har ett klipp; i discot också bakåt, så att en dansomgång spelas två gånger).
// Scenen spelar v4-tiden från första till sista punkten. Punkterna är orden i v4 (sang-v4/ord.json) mot samma händelse i v2.
// v4 är en ny text och ett långsammare tempo (ca 86 bpm mot 107), så dansen går inte längre på slagen. Inte kontrollerat i örat.
// Namnen i v3-tabellernas kommentarer (de flesta varpTid/varpTill3-anrop heter fortfarande "3") betyder nu v4-tid.
const VARP = {
  // stranden är omskriven direkt i v4-tid (stranden/film.js, 2026-12-03), så tabellen är rak
  stranden: [[4.1, 4.1], [18.85, 18.85]],
  // refrang1 och bubblor1 räknar direkt i v4-tid (2026-12-03, polering): raka linjer, inget sträcks ut eller hoppas över. Orden står i deras film.js.
  refrang1: [[18.85, 18.85], [30.4, 30.4]],
  bubblor1: [[30.4, 30.4], [55.6, 55.6]],
  // bild 15 i takt 1 (S = v4 − 3,5, så att revet fortsätter från bubblor1) till blubb 59,94, bild 16 (bubblorna, bågen) och 17 (turkos ×2) lite långsammare.
  // Orden läggs ut i film.js med T() (2026-12-03, polering); bild 18 visas inte.
  refrang2: [[55.6, 52.1], [59.94, 56.44], [59.94, 56.5], [64.18, 60.0], [66.8, 61.38]],
  // bubblor2 räknar direkt i v4-tid (2026-12-03, "ubåten upptäcker sakerna": musslan i sanden, stenen under jättebubblan), orden i film.js
  bubblor2: [[66.8, 66.8], [88.4, 88.4]],
  // refräng 3 i v4 (finns inte i v2/v3): egna bilder i scener/refrang3/, rak tid som fortsätter bubblor2:s sista bild (S = v4 − 6,4), orden via T() i film.js
  refrang3: [[88.4, 82.0], [103.3, 96.9]],
  // 1:1: scener/discot/scen.js räknar själv i v4-tid och v4:s takt (2026-12-03)
  discot: [[103.3, 103.3], [119.45, 119.45]],
  // "Sista gången! Tre, två, ett!" (TRE_S i film.js, v4-tid) över det lugna första långa revet, "ner i havet ×2" = de fyra "ner", djupt ×3 + blubb = blubbarna,
  // bubblorna på blubb ×3 (polering 3/12), sedan hopp förbi bild 31–32 till bild 33 före "ner" 128,32 (landar på "havet" 130,46), bubblan på "ubåten", lyft/sprick på "turkos, turkos",
  // samlingen 1:1 på "Fisken! Korallen! Musslan! Stenen!" (SAML i film.js tätare för v4; märkena visar fisk, KRABBA, SNÄCKA, SJÖHÄST: fel saker), "Allt är turkos" håller raden (märkena studsar på "Allt", glittrar på "turkos") och scenen slutar strax före "Upp" 139,4
  'sista-refrangen': [[119.45, 100.05], [120.9, 101.5], [121.55, 102.1], [122.25, 102.75], [122.74, 103.25], [123.38, 103.53], [124.45, 103.81], [124.95, 104.08],
    [125.6, 105.2], [126.09, 105.75], [126.58, 106.3], [127.02, 106.85], [127.48, 107.3], [127.94, 107.75], [128.2, 107.8], [128.2, 116.7], [128.32, 116.83], [128.89, 117.1],
    [129.89, 117.38], [130.46, 117.62], [131.22, 118.5], [132.44, 120.15], [133.44, 121.3], [134.02, 122.05], [134.7, 122.73], [135.56, 123.59], [136.25, 124.28],
    [139.2, 127.23]],
  // "upp" 139,4 (ubåten stiger), bubbelväggen, upp i ytan på tredje "upp", vinkar på "Hej då", glitter på "havet", blubb ×3 143,92 · 144,23 · 144,55 (tredje bubblan poppar på ordet),
  // det instrumentala slutet; bild 40 hoppas över så att irisen stänger när musiken slutar (ca 156,0)
  hejda: [[139.2, 130.9], [139.4, 131.1], [140.4, 132.2], [141.0, 132.6], [141.6, 133.6], [143.92, 134.5], [144.25, 135.0], [144.58, 136.3],
    [152.2, 143.6], [152.2, 149.6], [156.3, 153.7]],
};
// v4 → v2 för en scen (första träffen vid hopp tar tiden efter hoppet)
const varpTid = (tab, t) => { if (t <= tab[0][0]) return tab[0][1] + (t - tab[0][0]);
  for (let i = tab.length - 1; i > 0; i--) { const [a3, a2] = tab[i - 1], [b3, b2] = tab[i];
    if (t >= a3 && t <= b3) return b3 === a3 ? b2 : a2 + (b2 - a2) * (t - a3) / (b3 - a3); }
  const [z3, z2] = tab[tab.length - 1]; return z2 + (t - z3); };
// v2 → v4 (första v4-tid som når v2-tiden; null om v2-tiden ligger i ett hopp)
const varpTill3 = (tab, t2) => { for (let i = 1; i < tab.length; i++) { const [a3, a2] = tab[i - 1], [b3, b2] = tab[i];
    if (t2 >= a2 && t2 <= b2) return b3 === a3 ? null : a3 + (b3 - a3) * (t2 - a2) / (b2 - a2); }
  return t2 < tab[0][1] ? null : null; };

// ============ SÅNGEN SOM SPELAS: V6 (2026-12-03 kväll, "Turkåas i havet", ../sang-v6/, nu ../sang.m4a, 2:37,6, ca 96 bpm, slaget 0,623 s) ============
// v5 (3:21,2, långa instrumentala bitar) bytt mot v6 (Sanna 2026-12-03: "use this new song"). v5:s tabell ligger kvar i git (104e6991).
// v6 har samma ordning och nästan samma längd som v4, men refrängerna går fortare och dansen är längre (ca 28 s mot 16 s i v4).
// Namnen V5/V54/tid54/tid45 är kvar (används i kit.js, discot, hejda) men betyder nu v6: [v6-tid, v4-tid], ord för ord.
// Whisper large-v3-turbo (../sang-v6/rader-v6.txt). Introt, refräng 1 och dansens mittrader är osäkrast. Inte kontrollerat i örat.
// Inne i en scen sträcks tiden mellan orden. Discot dansar på v6:s slag (PULS i discot/scen.js).
const V5 = [
  // introt (Titta, titta, en ubåt ×2, Vilken färg? Turkos! ×2, Den kan åka under vattnet, Ner ×3, Är ni redo?, Tre, två, ett)
  [2.6, 2.9], [4.26, 4.55], [4.96, 5.0], [6.95, 6.9], [7.6, 7.3], [8.74, 8.7], [10.4, 10.0], [11.28, 11.6], [12.9, 13.0], [13.88, 14.31], [14.53, 15.08], [15.44, 16.22],
  [16.3, 17.25], [17.45, 18.5],
  // refräng 1 (Ner, djupt, blubb, ner, ubåten, turkos, turkos)
  [18.5, 19.06], [21.7, 21.96], [23.3, 23.38], [23.88, 23.91], [24.3, 24.66],   // djupt 21,7 och blubb 23,3 · 23,88 uppmätta i v6 (whisper + ansatser, Sanna 4/12 0:37: munnen följde inte "blubb"; förut 20,9 och 22,6 gissat); v6 sjunger två blubb [26.5, 27.62], [27.65, 28.88], [28.5, 29.64],
  // bubbla 1 och 2 (Bubblor, Bubblor, En fisk, Fisken, turkos, turkos), Håll i er, Tre, ett
  [30.16, 30.75], [32.73, 33.36], [34.88, 35.92], [36.14, 37.45], [37.2, 38.68], [38.9, 39.81],
  [40.06, 41.11], [42.52, 44.5], [44.72, 47.04], [46.08, 48.77], [47.24, 49.94], [49.52, 51.06], [50.4, 52.38], [51.33, 53.84], [52.09, 55.13],
  // refräng 2
  [52.36, 55.64], [55.04, 58.54], [56.74, 59.94], [57.62, 61.26], [60.1, 64.18], [61.25, 65.4], [62.18, 66.44],
  // bubbla 3 och 4 (mussla, stor bubbla, sten), Håll i er, Tre, ett
  [63.44, 67.08], [66.08, 70.02], [68.64, 72.4], [69.98, 73.8], [70.96, 75.1], [72.94, 76.24],
  [73.56, 77.0], [76.0, 80.05], [78.62, 83.5], [79.82, 85.0], [80.98, 86.1], [83.28, 87.4], [84.16, 88.8], [84.91, 90.09], [85.77, 91.54],
  // refräng 3
  [86.08, 92.02], [88.84, 95.07], [90.36, 96.32], [90.98, 97.66], [93.64, 100.56], [94.65, 101.78], [95.38, 102.75],
  // dansen (Nu, dansa, simma, blås, hoppa, En gång till, simma, blås, hoppa, Nu klappar, klappa, blås, hoppa ×2, Sista gången)
  // mittraderna i varje omgång hörde whisper olika i två körningar (upp till 1 s isär)
  [96.48, 103.42], [97.43, 104.02], [98.14, 104.71], [99.32, 106.5], [100.6, 108.5], [103.0, 110.22],
  [105.55, 111.26], [108.08, 112.66], [110.6, 114.06], [113.5, 114.66],
  [115.7, 115.36], [118.0, 116.78], [120.56, 118.24], [122.9, 118.92], [123.95, 119.5],
  // refräng 4 (Tre, ett, Ner, ner, djupt, blubb, ner, ner, ubåten, turkos, turkos)
  [125.92, 120.9], [126.84, 122.25], [127.18, 122.74], [128.7, 124.45], [129.83, 125.6], [131.38, 127.02], [132.2, 128.32], [133.6, 129.89],
  [134.75, 131.22], [135.71, 132.44], [136.44, 133.44],
  // slutet: Fisken, korallen, musslan, stenen, Allt, turkos, turkos, Upp ×3, Hej då havet, Hej då, blubb ×3 (v6 sjunger ett fjärde)
  [137.3, 134.02], [138.28, 134.7], [139.11, 135.56], [140.6, 136.25], [141.68, 137.21], [143.7, 138.11], [146.32, 139.04],
  [147.36, 139.4], [147.7, 139.9], [148.05, 140.4], [148.24, 140.91], [149.12, 141.46], [149.78, 142.42], [151.5, 143.92], [152.51, 144.23], [153.45, 144.55],
  // efter tredje blubb: rakt till hoppet i VARP.hejda (152,2) och irisen, som stänger när musiken slutar
  [153.53, 144.61], [153.53, 152.2], [157.6, 156.3],   // samma v6-tid: ett rent klipp (förut 0,06 s ramp som blinkade förbi b38–b40 i hejda, QA 2026-12-03)
];
const DELA = { discot: 1 };   // discot får hela pausen före "Nu ska vi dansa!" (de dansar redan till musiken)
const lin = (tab, t, a = 0, b = 1) => { if (t <= tab[0][a]) return tab[0][b] + t - tab[0][a];
  for (let i = 1; i < tab.length; i++) if (t <= tab[i][a]) { const p = tab[i - 1], q = tab[i];
    return q[a] === p[a] ? q[b] : p[b] + (q[b] - p[b]) * (t - p[a]) / (q[a] - p[a]); }
  const z = tab[tab.length - 1]; return z[b] + t - z[a]; };
// v5-tiden där scenen som börjar vid v4-tiden g ska börja (ritintrot är fast: sången börjar 4,5 s in, så stranden alltid vid 4,1)
const grans5 = (g, scen) => { if (scen === 'stranden') return 4.1;
  const i = V5.findIndex(p => p[1] > g), p = V5[i - 1], n = V5[i];
  if (!p || !n || (n[0] - p[0]) / (n[1] - p[1]) < 1.3) return lin(V5, g, 1, 0);
  const tidig = p[0] + g - p[1], sen = n[0] - (n[1] - g), d = DELA[scen] ?? 0.5;
  return sen + (tidig - sen) * d; };
// V54[scen]: [v5, v4] för scenen, från scenens start till slut (v4-gränserna ur VARP), lutning 1 där scenen går förbi sin v4-gräns
const V54 = {};
{ const namn = Object.keys(VARP);
  for (const k of namn) { const f4 = VARP[k][0][0], t4 = VARP[k][VARP[k].length - 1][0], nasta = namn.find(m => VARP[m][0][0] === t4);
    const F5 = grans5(f4, k), T5 = nasta ? grans5(t4, nasta) : lin(V5, t4, 1, 0);
    const inne = V5.filter(p => p[0] > F5 + 0.01 && p[0] < T5 - 0.01 && p[1] >= f4 - 1e-6 && p[1] <= t4 + 1e-6);
    const forst = inne[0] ?? [T5, t4], sist = inne[inne.length - 1] ?? [F5, f4];
    const a4 = Math.min(f4, forst[1] - (forst[0] - F5)), b4 = Math.max(t4, sist[1] + (T5 - sist[0]));
    // Hårda klipp (Sanna 2026-12-03 kväll, 0:43: "a jagged cut here"): när v6 har längre tid mellan två scener än v4 gick båda scenerna förbi
    // gränsen med lutning 1, så att scenen efter började upp till 0,68 s före där scenen före slutade (revet, fiskarna och ubåten hoppade tillbaka).
    // Nu möts båda i v4-gränsen och mellanrummet sträcks ut på var sida. Inte vid discot (kritsvepen täcker klippen där, satt-ihop.sh UT_IN).
    const SVEP = ['discot'], pinS = !SVEP.includes(k) && !SVEP.includes(namn.find(m => VARP[m].at(-1)[0] === f4)), pinT = !SVEP.includes(k) && !SVEP.includes(nasta);
    V54[k] = [[F5, F5 === lin(V5, f4, 1, 0) || k === 'stranden' ? lin(V5, F5) : pinS ? f4 : a4], ...inne, [T5, T5 === lin(V5, t4, 1, 0) || pinT ? t4 : b4]]; } }
const tid54 = (k, t5) => lin(V54[k], t5);        // v5 → v4 i scenen k
const tid45 = (k, t4) => lin(V54[k], t4, 1, 0);  // v4 → v5 i scenen k
if (typeof window !== 'undefined') window.V54 = V54;
