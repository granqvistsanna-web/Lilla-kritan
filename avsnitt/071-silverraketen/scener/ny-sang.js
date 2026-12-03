// 071: tagningen "Supersnabba Silver Raket" (2026-12-03, 174,0 s, ../rader.txt). Scenerna är skrivna i Silverracets sångtid (187,4 s,
// ../aldre/rader-silversangen.txt). Den här filen läses sist i index.html och gör om scenen till den nya sångtiden utan att röra scenkoden:
// KARTA[scen] är par [ny sångtid, Silverracets sångtid], styckvis linjärt; två par med samma nya tid är ett klipp (hopp framåt i den gamla klockan).
// window.SANG blir den nya sångbiten, seek(t) räknar fram den gamla klockan, och effekterna (window.LJUD) flyttas till sina nya tider
// (effekter i en överhoppad bit faller bort). Ordtiderna: ../rader.txt, ca ±0,3 s, inte kontrollerade i örat.
(() => {
  const KARTA = {
    // refräng 2 (ärevarvet): Supersnabba 65,3 · Upp 69,8 · hej 74,8 · Till en silver planet 76,5 · (Silver planet) till 80,7
    'refrang2': [[65.3, 56.0], [69.8, 58.85], [74.8, 63.44], [76.5, 64.85], [80.7, 67.4]],
    // vers 2 (racet-manen DEL 1) är omskriven i den nya sångtiden (38,7–65,3) och har ingen karta här
    // mellanspelet (racet-manen/mellan) är också omskrivet i den nya sångtiden (80,7–89,6), ingen karta
    // discot: Danspaus 89,6 → klappa 94,0; varv 1 i takt (1×) och vidare genom klapp-pausen (kattens solo) till båda klappar 107,4 och vinkar 109,4,
    // sedan klipp tillbaka till varv 1 för den sista raden ("Klappa" 111,4, "Vinka en gång till" 113,9) och mellanspelet till sista refrängen 120,2
    'discot': [[89.6, 86.0], [94.0, 89.3], [110.7, 106.0], [110.7, 88.6], [120.2, 98.1]],
    // sista refrängen (ca 1,6× fortare, den nya refrängen är kortare), samlingen ett märke per ord (raket · smycken · aliens · raketen),
    // klipp förbi tagningens extra slinga (finns inte i den nya sången) till "Hej då" 149,6, andra "Hej då!" 154,1, nedfärden hem till 158,8
    'slutet': [[120.2, 106.0], [124.6, 113.0], [128.4, 119.0], [131.4, 124.0], [135.4, 126.6], [135.8, 127.21], [138.0, 129.45], [140.9, 131.69],
      [143.9, 133.92], [149.6, 137.2], [149.6, 152.94], [154.1, 158.0], [158.8, 161.0]],
    // slutet (feedback 2:48 och 2:54, Sanna 2026-12-03 12:28): landningen 7,1 s på "Nu åker vi hem igen!" (landar 1,2 s in, 0,6 s helbild med hunden
    // och ugglan, kattens fönster, sedan gruppbilden där alla vinkar hej då, 1:1), kritirisen 2 s runt dem, prenumerera-kortet 167,9–174,0 sist, inget outro
    'racet-start/landning': [[158.8, 161.0], [160.0, 163.2], [160.6, 163.85], [161.8, 165.0], [165.9, 169.1]],
    'kritiris': [[165.9, 169.1], [167.9, 171.1]],
  };
  const vag = location.pathname.split('/scener/')[1].replace(/\/index\.html$|\/$/, ''), K = KARTA[vag];
  if (!K || !window.ready) return;
  const tillGammal = n => { for (let i = 0; i < K.length - 1; i++) { const [p, q] = [K[i], K[i + 1]]; if (q[0] > p[0] && (n < q[0] || i === K.length - 2)) return p[1] + (n - p[0]) * (q[1] - p[1]) / (q[0] - p[0]); } return K[0][1]; };
  const tillNy = g => { for (let i = 0; i < K.length - 1; i++) { const [p, q] = [K[i], K[i + 1]]; if (q[0] > p[0] && g >= p[1] - 1e-6 && g <= q[1] + 1e-6) return p[0] + (g - p[1]) * (q[0] - p[0]) / (q[1] - p[1]); } return null; };
  window.ready = window.ready.then(ok => {
    const [g0, g1] = window.SANG, n0 = K[0][0], n1 = K.at(-1)[0], seekGammal = window.seek;
    window.SANG = [n0, n1]; window.DURATION = n1 - n0;
    window.seek = t => { window.NYT = n0 + t; seekGammal(Math.max(0, Math.min(tillGammal(n0 + t) - g0, g1 - g0 - 0.001))); };   // NYT: den nya sångtiden, för takten (planeten dansar i slutet)
    window.LJUD = (window.LJUD || []).map(l => { const n = tillNy(g0 + l.t); return n == null ? null : { ...l, t: n - n0 }; }).filter(l => l && l.t >= -0.05 && l.t < n1 - n0);
    window.seek(0); return ok;
  });
})();
