// 081 Lilla morot: sångens ord och takt. Allt i bilden hänger på de här tiderna (sångens tid, s in i sang.m4a).
// NY LÅT 2026-12-13 (Sanna: "use new song"), 2:46. Orden mätta med mlx-whisper large-v3-turbo i korta fönster, takten med librosa (98,8 slag/min).
// Tempot driver lite (upp till 0,12 s från en rak linje), så takten är ankare var 16:e slag i stället för en formel. Sången är oförändrad.
export const FORE = 0.5;        // titeln ligger över sångens gitarrintro (första ordet 9,98); filmtid = sångtid + FORE. Ingen bok (Sanna 2026-12-13)
export const SANG = 166.4, TAKT = 0.607;
const ANKARE = [0.63, 10.38, 20.1, 29.83, 39.54, 49.27, 59.0, 68.73, 78.45, 88.17, 97.89, 107.61, 117.31, 127.0, 136.67, 146.34, 156.01, 165.68];   // slag 0, 16, 32 …
export const B = n => { const i = Math.min(16, Math.max(0, Math.floor(n / 16))); return ANKARE[i] + (n / 16 - i) * (ANKARE[i + 1] - ANKARE[i]); };   // slag n
export const slag = s => { let i = ANKARE.findLastIndex(a => s >= a); i = Math.min(16, Math.max(0, i)); return 16 * (i + (s - ANKARE[i]) / (ANKARE[i + 1] - ANKARE[i])); };   // vilket slag vi är på
export const narmast = s => B(Math.round(slag(s)));   // närmaste slag
export const ORD = {
  grop: [B(12), B(14)],   // spadtagen i gitarrintrot, före första ordet
  kom: 9.98, sar: 11.7, fro: 14.04, jorden: 15.72, du: 16.54, jag: 17.76, tack: B(32), klapp: [B(32), B(33), B(34)], jord: [B(33), B(34)], vattna: 22.98, dag: 27.5,
  // refrängen, varje rad: [väx, väx (rad 2: lång), sista ordet]
  vax: [[29.75, 31.0, 32.36], [34.58, 36.12, 37.16], [39.48, 40.72, 42.08], [68.63, 69.88, 71.26], [73.46, 75.04, 76.12], [78.38, 79.62, 81.0]],
  under: [43.9, 82.8], dar: [45.5, 84.42], bor: [46.96, 85.88],
  sol: 49.2, lyser: 50.58, regnet: 52.28, faller: 52.82, grona: 54.4, blad: 55.26, dagfor: [58.82, 60.3, 61.0, 62.7], vaxer: 63.55, moroten: 64.28, mer: 65.98,
  nu: 107.2, dra: [110.02, 111.5, 112.4, 113.36, 113.88], sadar: 114.6, upp: 117.3, titta: 120.32, se: 122.16, fin: 123.28,
  knapra: [127.12, 128.16, 137.0, 137.78], gott: 129.5, vilken: 132.0, mums: [138.48, 138.92, 139.28], morot: 141.8, mun: 143.95,
};
export const KLIPP1 = narmast(22.5);   // kaninen byter till vattenkannan medan kameran är helt inne på jorden (vyn jord), så bytet syns inte
// bilderna: [sångtid, vy, 'klipp' | 'glid' | 'iris', glidningens längd]. Kameran glider hela tiden vidare i samma värld (Sanna 2026-12-13:
// "more smooth transitions and variations"). Inga klipp: zoom in på jorden och ut igen till vattenkannan, och ett dyk genom jorden till fröet (Sanna 2026-12-13: "maybe zoom in and out", "more cinematic transition"). Irisen leder till och från de dansande morötterna (vyerna mor*).
const KAMERA = [
  [2.8, 'hel', 'glid', 2.7], [6.7, 'grav', 'glid', 1.8], [10.3, 'fro', 'glid', 1.3], [12.8, 'froN', 'glid', 1.2], [16.0, 'sitt', 'glid', 1.1], [18.2, 'klapp', 'glid', 1.2], [21.3, 'jord', 'glid', 1.25], [23.15, 'vatt', 'glid', 1.75],
  [27.9, 'rotN', 'glid', 1.9], [30.3, 'rot', 'glid', 1.9], [32.9, 'refr', 'glid', 1.3], [38.1, 'refrN', 'glid', 1.25], [42.95, 'rot', 'glid', 1.3],
  [47.8, 'sol', 'glid', 1.5], [51.4, 'regn', 'glid', 1.1], [54.0, 'blad', 'glid', 1.2], [57.0, 'dag', 'glid', 1.5], [62.4, 'rot', 'glid', 1.6], [67.4, 'refrV', 'glid', 1.2],
  [72.8, 'mor', 'iris'], [76.6, 'morN', 'glid', 4.4], [82.3, 'rotS', 'iris'], [83.2, 'rot', 'glid', 2.7],
  [86.7, 'dans', 'glid', 1.6], [B(148), 'morV', 'iris'], [B(150.3), 'morH', 'glid', 3.9], [B(158.2), 'morM', 'glid', 1.8], [B(168), 'dansV', 'klipp'],
  [105.9, 'dra', 'glid', 1.3], [111.9, 'draN', 'glid', 1.4], [116.95, 'visa', 'glid', 1.15], [119.8, 'nara', 'glid', 1.2], [121.9, 'luft', 'glid', 1.35], [124.54, 'mums', 'glid', 1.25],
  [130.6, 'visa', 'glid', 1.4], [135.4, 'tugg', 'glid', 1.2], [137.4, 'mun', 'glid', 1.2], [140.5, 'nara', 'glid', 1.4], [145.74, 'morB', 'iris'], [146.6, 'morB2', 'glid', 2.6], [B(245.4), 'morG', 'glid', 1.6], [B(250.5), 'morG2', 'glid', 2.4], [B(256), 'dansV', 'iris'], [157.8, 'vink', 'glid', 1.3], [159.7, 'ut', 'glid', 2.2], [162.3, 'slut', 'glid', 2.1],
];
// varje glidning landar på ett slag, och irisen är halvöppen på ett slag
export const VYER = KAMERA.map(([a, vy, hur, d]) => hur === 'glid' ? [narmast(a + d) - d, vy, hur, d] : [narmast(a), vy, hur, d]);
export const KAST = B(200), UPPE = B(202), NER = B(205), FANGA = B(206);   // moroten kastas, är uppe, faller och fångas ("Se vad fin den är!")
export const SITT = [57.6, 63.15];    // sitter och väntar ("Dag för dag")
export const DYGN = [57.3, 63.0, 2];   // [från, till, varv]: solen och månen går i en båge över himlen, mitt emot varandra, ett varv per "dag för dag" (Sanna 2026-12-13: "moon alternate and sun moving more like sun across sky")
export const DANS = [[B(144) - 0.2, 105.6], [B(240), 157.5]];   // kaninen dansar i mellanspelet och i slutet (första slaget räknas från början av varje dans)
// Omgång 9 (Sanna 2026-12-14, 1:38: "longer scene"): rosa bilden är 12,2 s i stället för 6,1 (slag 148–168): platta och dansande (148–154), blir 3D (154–160), dansar i 3D (160–166), regnet
export const BLI3D = 154, REGNA = 168;   // slag: de platta morötterna på rosa botten snurrar och blir 3D, och regnet av morötter täcker hela bilden när vi byter till kaninen (klippet i KAMERA ligger på samma slag)
export const VINK = [[9.75, 1.6], [92.0, 3.3], [157.6, 3.9], [163.0, 4.2]];   // [start, längd]: "Kom", mellanspelet, slutet
// Omgång 11 (Sanna 2026-12-15: "carrots in patterns and longer carrot scenes"): den blå bilden är ca 10 s i stället för 5,5 (slag 239–256). Efter vågen poppar två rader till upp
// bakom (slag MONSTER), ett rutnät 3 × 5 som hoppar i schackmönster, i en diagonal våg och alla tillsammans med ett varv. Kaninens dans i slutet blir kortare
export const MONSTER = 248.6;
export const SISTA = B(266);    // sista hoppet, på ett av de sista slagen
export const IRIS = 165.2;      // sången får klinga ut, kaninen vinkar i hela landskapet, sedan sluter sig kritringen (Sanna: "have longer outro, dont cut it off")
export const SLUT = 166.4;

// ---- Engelska (Little Carrot, en/sang.m4a, Sannas Suno-tagning 2026-12-15, 2:01, 94,5 slag/min): samma bild, omtajmad efter den engelska tagningen ----
// Omgång 2 (Sanna 2026-12-16, 0:40: "some motion is too fast and some too slow"): förut drogs bilden ord för ord, så farten hoppade mellan 0,5 och 5 gånger.
// Nu går kartan slag mot slag (EN_KARTA, i slag, mjukt mellan ankarna): introt och vers 1 är lika långa på båda språken (1:1), vers 2 nästan, och de engelska
// refrängerna och tredje versen sjungs dubbelt så tätt, så där går bilden jämnt ca 1,9 gånger fortare. Det som har takt (gungningen, dansen, refrängens koreografi,
// morotens växtsteg, skutten och kamerans glidningar) går i stället på de engelska slagen och orden, se boken.js (ENG).
// Takten med librosa, orden med mlx-whisper large-v3-turbo; ord som whisper smetat ihop med förra ordet ligger på sitt slag.
const EN_ANK = [0.302, 10.472, 20.643, 30.813, 41.03, 51.2, 61.394, 71.541, 81.711, 91.858, 101.982, 112.106];   // engelska slag 0, 16, 32 … 176 (sista perioden 0,6347 vidare)
export const ENB = n => { const i = Math.min(10, Math.max(0, Math.floor(n / 16))); return EN_ANK[i] + (n / 16 - i) * (EN_ANK[i + 1] - EN_ANK[i]); };
export const enSlag = e => { let i = EN_ANK.findLastIndex(a => e >= a); i = Math.min(10, Math.max(0, i)); return 16 * (i + (e - EN_ANK[i]) / (EN_ANK[i + 1] - EN_ANK[i])); };
export const EN_SANG = 121.08;
// [engelskt slag, svenskt slag], tre delar med ett hopp emellan. Ankarna är ord: Grow/väx, Down/under, Sunshine/sol, Bigger/växer, Now/nu, pull/dra, there/så där,
// Up/upp, look/titta, See/se (kastet), fångar före Crunchy/knapra, munch/mums, lunch/mun. Mellanspelet: kaninen dansar (1:1), hoppet förbi den rosa dansen ligger på
// klippet till regnet (slag 168), sedan som på svenska. Slutet: hoppet in i den blå bilden strax före det stora hoppet, sedan 1:1 till slutet
const DELAR = [
  [[0, 0], [40, 40], [48, 48], [60.3, 71.2], [70, 80], [95.7, 103.5], [104, 112], [116.3, 135.2], [120, 140], [124, 144], [128, 148]],
  [[128, 168], [136.3, 175.3], [138.7, 180], [142.5, 187.5], [146.7, 197], [148.1, 200], [151.4, 206], [152.4, 208.2], [160.4, 224.3], [162.9, 227], [168.5, 236], [170, 237.5]],
  [[170, 254], [194, 278]],
];
// monoton kubisk kurva (Fritsch–Carlson) genom ankarna: farten ändras mjukt, aldrig i ett ryck
const pchip = K => { const n = K.length, h = [], m = [], d = []; for (let i = 0; i < n - 1; i++) { h[i] = K[i + 1][0] - K[i][0]; m[i] = (K[i + 1][1] - K[i][1]) / h[i]; }
  d[0] = m[0]; d[n - 1] = m[n - 2]; for (let i = 1; i < n - 1; i++) d[i] = m[i - 1] * m[i] <= 0 ? 0 : (h[i - 1] * 2 + h[i] + h[i - 1] + h[i] * 2) / ((h[i - 1] * 2 + h[i]) / m[i - 1] + (h[i - 1] + h[i] * 2) / m[i]);
  return x => { const i = Math.max(0, Math.min(n - 2, K.findLastIndex(k => x >= k[0]))), t = (x - K[i][0]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * K[i][1] + (t3 - 2 * t2 + t) * h[i] * d[i] + (-2 * t3 + 3 * t2) * K[i + 1][1] + (t3 - t2) * h[i] * d[i + 1]; }; };
const KURVA = DELAR.map(pchip), del = n => n < DELAR[1][0][0] ? 0 : n < DELAR[2][0][0] ? 1 : 2;
export const EN_KARTA = DELAR;
export const svSlag = n => KURVA[del(n)](n);   // engelskt slag → svenskt slag
export const tillSv = e => B(svSlag(enSlag(e)));   // engelsk sångtid → svensk sångtid
// svensk sångtid → engelsk (för ljuden och tabellerna); null: den svenska tiden hoppas över
const VAND = DELAR.map((K, j) => { const a = K[0][0], b = K.at(-1)[0], L = []; for (let n = a; n <= b + 1e-9; n += 0.02) L.push([B(KURVA[j](n)), ENB(n)]); return L; });
export const tillEn = s => { for (const L of VAND) { if (s < L[0][0] || s > L.at(-1)[0]) continue; const i = Math.max(0, L.findLastIndex(q => q[0] <= s)), [a, b] = [L[i], L[Math.min(L.length - 1, i + 1)]]; return b[0] > a[0] ? a[1] + (s - a[0]) * (b[1] - a[1]) / (b[0] - a[0]) : a[1]; } return null; };
// som tillEn, men en tid i det överhoppade blir tiden för hoppet (där bilden tar vid igen)
export const tillEnH = s => tillEn(s) ?? ENB(VAND.find(L => s < L[0][0]) ? DELAR[VAND.findIndex(L => s < L[0][0])][0][0] : 194);
export const narmastEn = e => ENB(Math.round(enSlag(e)));
// kameran på engelska: samma vyer, på de engelska slagen. En glidning tar ungefär lika lång tid som på svenska (högst 30 % kortare), så att den inte rycker
// där bilden går fortare, och landar på ett slag. Vyerna i det överhoppade faller bort; vid hoppet in i den blå bilden klipper vi till den vy kameran har där
export const VYER_EN = (() => { const L = []; let forra = -1;
  for (const [a, vy, hur, d] of VYER) { const n = slag(a); if (n >= 147.9 && n < 167.9 || n >= 237.6 && n < 253.9) continue;
    if (hur !== 'glid') { const e = narmastEn(tillEn(a)); L.push([e, vy, hur, d]); forra = e; continue; }
    const fram = narmastEn(tillEn(a + d)), dur = Math.min(1.25 * d, Math.max(fram - tillEn(a), 0.7 * d)), start = Math.max(fram - dur, forra + 0.15); L.push([start, vy, hur, fram - start]); forra = fram; }
  L.push([ENB(170), 'morG2', 'klipp']); return L.sort((x, y) => x[0] - y[0]); })();
// takten för det som gungar: de engelska slagen, med ett heltal svenska slag lagt till, så att den går som den svenska på 1:1-ställena (dansen, de blå morötterna)
// och i de täta delarna fortsätter i engelsk takt. Bytena är 8 eller 12 slag (gungningen går på 2 och 4 slag) och ligger under jorden eller på ett klipp
const LAGG = [[-1e9, 0], [60, 8], [116, 20], [128, 40], [170, 84]];
export const gungSlag = e => { const n = enSlag(e); return n + LAGG.findLast(q => n >= q[0])[1]; };
// refrängernas ord på engelska, i slag: [Grow, grow, carrot] [Grow, long, strong] [Grow, grow, carrot], Down, where, belong. Refräng 2 ligger 56 slag senare
const REFR_EN = [[[48, 50, 51.5], [52, 53.5, 54.5], [56, 58, 59.5]], 60.3, 62, 63.7];
const ENORD = new Map(); [0, 56].forEach((o, r) => { REFR_EN[0].forEach((rad, i) => rad.forEach((n, j) => ENORD.set(ORD.vax[3 * r + i][j], ENB(n + o))));
  ENORD.set(ORD.under[r], ENB(REFR_EN[1] + o)); ENORD.set(ORD.dar[r], ENB(REFR_EN[2] + o)); ENORD.set(ORD.bor[r], ENB(REFR_EN[3] + o)); });
const ordEn = s => { for (const [k, v] of ENORD) if (Math.abs(k - s) < 1e-6) return v; };
export const enOrd = s => ordEn(s) ?? tillEnH(s);   // ett svenskt ord → när det engelska ordet sjungs
export const enLjud = s => ordEn(s) ?? tillEn(s);   // samma för ljuden: null = ljudet hoppas över
// refrängens koreografi på engelska: [tid, nivå, hur länge]. −1 hukar, 0,5 en arm upp, 1 sträcker sig med båda. Två rader blir en svensk rad:
// hukar på Grow, växer på grow, en arm på carrot, båda armarna på strong; hukar igen på tredje radens Grow, sträcker sig på carrot, sedan Down (under jorden)
export const EN_HOJ = [0, 56].flatMap(o => { const t = n => ENB(n + o);
  return [[t(48) - 0.42, -1, 0.32], [t(48), -0.2, 0.45], [t(50) - 0.06, 0.25, 0.4], [t(51.5) - 0.08, 0.5, 0.38], [t(52) - 0.06, 0.6, 0.35], [t(53.5) - 0.06, 0.78, 0.35], [t(54.5) - 0.1, 1, 0.4],
    [t(55.2), 0, 0.42], [t(56) - 0.38, -1, 0.3], [t(56), -0.2, 0.45], [t(58) - 0.06, 0.5, 0.45], [t(59.5) - 0.1, 1, 0.4], [t(60.3) - 0.1, 0, 0.5]]; });
export const enHoj = e => { let v = 0; for (const [a, h, d] of EN_HOJ) { if (e < a) break; v = v + (h - v) * Math.min(1, Math.max(0, (e - a) / d)) ** 2 * (3 - 2 * Math.min(1, Math.max(0, (e - a) / d))); } return v; };
