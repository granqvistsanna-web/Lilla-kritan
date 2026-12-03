// 070 sång v3 ("Turrkåås i havet", 2026-12-03, sang-v3/) på scenerna som byggdes för sång v2.
// Scenernas kod räknar fortfarande i v2-tid. VARP[scen] är punkter [v3-tid, v2-tid]; mellan punkterna är det rak linje,
// och två punkter med samma v3-tid är ett hopp (läggs där scenen redan har ett klipp). Scenen spelar v3-tiden från första
// till sista punkten. Punkterna är orden i v3 (whisper, sang-v3/ord.json) mot samma ord i v2, i dansen satta på slagen
// (librosa: v3 slag − 0,08 mot v2 slag(n)). Båda sångerna går i ca 107 bpm. Inte kontrollerat i örat.
const VARP = {
  stranden: [[4.1, 4.1], [10.54, 9.7], [14.2, 12.2], [16.32, 14.0], [17.44, 14.8], [18.58, 16.0],
    [20.55, 17.36], [21.1, 18.2], [21.7, 19.04], [21.85, 19.6]],
  // "Djupt, djupt, ner" = "Ner, ner, ner"; två blubb; "Där solen glittrar" får ringen (RUNT); "Turkos, turkos ubåt"
  refrang1: [[21.85, 19.6], [22.1, 20.16], [22.85, 20.44], [23.44, 20.72], [23.84, 21.0], [24.54, 21.84], [24.99, 22.4],
    [25.3, 22.75], [25.3, 24.0], [27.4, 25.2], [27.76, 25.5], [28.04, 25.82], [29.02, 26.87], [29.47, 27.37], [30.0, 28.5], [31.7, 29.13], [32.6, 30.1]],
  // ekona ("En fisk! En fisk!") gör raderna längre; "Håll i er! Tre, två, ett!" 54,3–57,6 är nytt (märkena 3-2-1 i film.js)
  bubblor1: [[32.6, 30.1], [33.3, 30.85], [39.2, 37.24], [40.33, 38.57], [45.95, 43.08], [47.9, 45.44], [49.32, 47.39], [53.45, 49.01], [57.9, 52.1]],
  // bild 18 (det instrumentala ledet) finns inte i v3: refrängen går rakt in i "En stor, stor bubbla!"
  refrang2: [[57.9, 52.1], [57.98, 52.18], [58.73, 52.52], [59.22, 52.86], [60.53, 53.2], [60.92, 53.7], [61.2, 54.0], [61.2, 55.3], [61.4, 55.4],
    [63.1, 56.5], [63.18, 56.64], [63.63, 56.98], [63.92, 57.32], [64.79, 58.3], [65.26, 58.73], [65.5, 59.2], [65.5, 60.0], [65.91, 60.14],
    [66.73, 60.68], [68.0, 61.35]],
  bubblor2: [[68.0, 65.72], [68.46, 66.02], [69.78, 66.6], [74.41, 68.4], [76.21, 69.82], [80.1, 71.6], [80.6, 72.1], [80.6, 74.1],
    [81.13, 74.85], [83.71, 77.0], [85.56, 78.36], [89.4, 80.6], [90.4, 81.6]],
  // dansen på slagen: dansa · simma · armarna · bubbla · upp · (En gång till) simma · armarna · bubbla · upp
  discot: [[90.4, 83.86], [91.78, 85.24], [93.45, 86.36], [94.57, 87.48], [96.24, 89.73], [98.63, 91.66], [101.79, 96.14], [102.9, 96.67],
    [105.13, 98.7], [107.89, 100.39], [108.4, 100.9]],
  // "Sista gången! Tre, två, ett!" över det lugna första långa revet (som börjar tidigare i v2-tid), sedan bild 29, 30,
  // glittret i 31 på "glittrar", 33 (landar på "havet"), 34 (bubblan på "turkos"), samlingen; "Allt är turkos!" håller raden.
  'sista-refrangen': [[108.4, 96.31], [115.34, 103.25], [116.36, 103.53], [117.07, 103.81], [117.65, 104.08], [118.51, 105.2], [118.91, 105.75],
    [119.1, 106.0], [119.1, 107.15], [119.24, 107.3], [119.74, 107.8], [119.74, 110.8], [120.5, 111.2], [121.0, 111.7], [121.0, 116.6],
    [121.14, 116.83], [121.63, 117.1], [121.98, 117.38], [122.26, 117.62], [123.48, 118.5], [125.13, 120.15], [125.5, 121.3],
    [125.69, 122.05], [126.25, 123.45], [127.36, 125.7], [128.48, 127.9], [133.4, 129.9]],
  // bild 40 hoppas över så att irisen stänger när v3 tar slut (152,8)
  hejda: [[133.4, 129.9], [135.6, 131.1], [137.05, 132.6], [137.84, 133.6], [138.7, 134.5], [139.18, 135.0], [139.72, 136.3],
    [148.9, 145.48], [148.9, 149.6], [153.0, 153.7]],
};
// v3 → v2 för en scen (första träffen vid hopp tar tiden efter hoppet)
const varpTid = (tab, t) => { if (t <= tab[0][0]) return tab[0][1] + (t - tab[0][0]);
  for (let i = tab.length - 1; i > 0; i--) { const [a3, a2] = tab[i - 1], [b3, b2] = tab[i];
    if (t >= a3 && t <= b3) return b3 === a3 ? b2 : a2 + (b2 - a2) * (t - a3) / (b3 - a3); }
  const [z3, z2] = tab[tab.length - 1]; return z2 + (t - z3); };
// v2 → v3 (första v3-tid som når v2-tiden; null om v2-tiden ligger i ett hopp)
const varpTill3 = (tab, t2) => { for (let i = 1; i < tab.length; i++) { const [a3, a2] = tab[i - 1], [b3, b2] = tab[i];
    if (t2 >= a2 && t2 <= b2) return b3 === a3 ? null : a3 + (b3 - a3) * (t2 - a2) / (b2 - a2); }
  return t2 < tab[0][1] ? null : null; };
