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
