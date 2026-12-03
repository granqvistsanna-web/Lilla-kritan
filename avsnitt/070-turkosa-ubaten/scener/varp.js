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

// ============ SÅNG V5 (2026-12-03, "Turkåas i havet", ../sang-v5/, nu ../sang.m4a, 3:21,2, 96 bpm) ============
// Samma text som v4 men långsammare och med långa instrumentala bitar (efter varje "turkos, turkos!", före dansen).
// Scenerna räknar fortfarande i v4-tid (och genom VARP vidare i v2-tid). V5 är orden ord för ord, [v5-tid, v4-tid]
// (whisper, sang-v5/rader-v5.txt; inte kontrollerat i örat). Mellan orden rak linje; i en lång instrumental bit som
// innehåller en scengräns går båda scenerna i verklig takt (lutning 1) och klippet läggs mitt i (DELA: hur stor del som går till scenen efter).
// Inne i en scen sträcks tiden mellan orden (långsammare rörelse där v5 har längre paus). Discot dansar på v5:s slag (PULS i discot/scen.js).
const V5 = [
  // introt
  [0.15, 2.9], [2.24, 3.6], [3.34, 4.55], [4.0, 5.0], [6.6, 6.9], [7.3, 7.3], [9.3, 8.7], [10.0, 10.0], [11.3, 11.6], [12.6, 13.0], [14.1, 14.31], [15.0, 15.08], [16.4, 16.22],
  // refräng 1 (Ner, djupt, blubb, ner, ubåten, turkos, turkos)
  [19.84, 19.06], [23.08, 21.96], [24.66, 23.38], [25.58, 24.66], [28.08, 27.62], [29.58, 28.88], [31.08, 29.64],
  // bubbla 1 och 2 (Bubblor, Bubblor, En fisk, Fisken, turkos, turkos)
  [39.4, 30.75], [42.64, 33.36], [44.82, 35.92], [46.34, 37.45], [47.5, 38.68], [49.41, 39.81],
  [50.12, 41.11], [52.62, 44.5], [54.62, 47.04], [56.26, 48.77], [57.67, 49.94], [59.16, 51.06], [60.44, 52.38],
  // refräng 2
  [64.28, 55.64], [67.52, 58.54], [69.1, 59.94], [70.02, 61.26], [72.52, 64.18], [74.02, 65.4], [75.52, 66.44],
  // bubbla 3 och 4 (mussla, stor bubbla, sten), Håll i er
  [84.2, 67.08], [87.58, 70.02], [89.82, 72.4], [91.18, 73.8], [92.44, 75.1], [94.28, 76.24],
  [94.78, 77.0], [97.3, 80.05], [99.76, 83.5], [101.32, 85.0], [102.48, 86.1], [103.99, 87.4], [105.59, 88.8],
  // refräng 3
  [109.26, 92.02], [112.5, 95.07], [114.08, 96.32], [115.0, 97.66], [117.5, 100.56], [119.0, 101.78], [120.5, 102.75],
  // dansen (Nu, dansa, simma ×2, blås ×2, hoppa ×2, En gång till, simma ×2, blås ×2, hoppa, Nu klappar, klappa ×3, blås ×2, hoppa ×2, Sista gången)
  [125.5, 103.42], [128.05, 103.57], [128.5, 104.02], [129.1, 104.62], [130.89, 104.625], [130.98, 104.71],
  // ↑ "Nu ska vi dansa" sjungs utdraget i v5: händelserna står nästan still (de dansar på PULS), armarna upp på "dansa" och ner i vanlig fart
  [132.3, 105.89], [133.66, 106.5], [134.8, 107.5], [136.14, 108.5], [137.18, 109.15],
  [138.4, 110.22], [139.7, 111.26], [141.12, 112.15], [142.34, 112.66], [143.64, 113.4], [144.78, 114.06], [147.1, 114.66],
  [149.0, 115.36], [150.24, 115.77], [151.14, 116.28], [152.2, 116.78], [153.56, 117.64], [154.8, 118.24], [156.06, 118.92], [157.08, 119.5],
  // refräng 4 (Tre, Ner, …)
  [158.26, 120.9], [159.9, 122.74], [162.6, 125.6], [164.1, 127.02], [165.0, 128.32], [167.4, 131.22], [168.9, 132.44], [170.2, 133.44], [170.51, 133.75], [175.05, 133.77],
  // ↑ långa "turkos": bubblan spricker i vanlig fart, klipp till revet (panoreringen går i verklig tid), fiskmärket poppar på "Fisken"
  // slutet: Fisken, korallen, musslan, stenen, Allt, turkos, turkos (v5 sjunger ett tredje), Upp, upp, hej, Hej, blubb ×3 (v5 har fem)
  [175.3, 134.02], [179.5, 134.7], [181.7, 135.56], [183.2, 136.25], [184.2, 137.21], [186.1, 138.11], [187.8, 139.04],
  [190.12, 139.4], [190.82, 140.4], [191.23, 140.91], [192.32, 142.42], [194.68, 143.92], [195.52, 144.23], [196.36, 144.55],
  // efter tredje blubb: rakt till hoppet i VARP.hejda (152,2) och irisen, som stänger när musiken tonat ut (ca 200,6)
  [196.42, 144.61], [196.48, 152.2], [200.6, 156.3],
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
    V54[k] = [[F5, F5 === lin(V5, f4, 1, 0) || k === 'stranden' ? lin(V5, F5) : a4], ...inne, [T5, T5 === lin(V5, t4, 1, 0) ? t4 : b4]]; } }
const tid54 = (k, t5) => lin(V54[k], t5);        // v5 → v4 i scenen k
const tid45 = (k, t4) => lin(V54[k], t4, 1, 0);  // v4 → v5 i scenen k
if (typeof window !== 'undefined') window.V54 = V54;
