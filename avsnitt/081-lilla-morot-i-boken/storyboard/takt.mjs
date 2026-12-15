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
  [86.7, 'dans', 'glid', 1.6], [B(148), 'morV', 'iris'], [B(151.5), 'morH', 'glid', 3.9], [B(158.2), 'morM', 'glid', 1.8], [B(168), 'dansV', 'klipp'],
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
