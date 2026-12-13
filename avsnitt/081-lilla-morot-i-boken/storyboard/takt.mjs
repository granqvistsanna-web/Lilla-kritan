// 081 Lilla morot: sångens ord och takt. Allt i bilden hänger på de här tiderna (sångens tid, s in i sang.m4a).
// Orden mätta med mlx-whisper large-v3-turbo, takten med librosa (98,7 slag/min), 2026-12-13. Sången är oförändrad.
export const FORE = 2;          // kameran åker in i landskapet innan sången börjar (Sanna 2026-12-13: "no need for normal book intro", "the style of kritans bok but no book"); filmtid = sångtid + FORE
export const SANG = 72.36, TAKT0 = 0.48, TAKT = 0.6138;
export const ORD = {
  grav: [2.2, 3.74], grop: [3.14, 4.24], lagg: 4.96, fro: 6.1, tack: [7.02, 8.72], jord: [7.94, 9.16], vattna: 9.8, vattnatSlut: 11.6,
  // refrängen, varje rad: [väx, väx, sista ordet]
  vax: [[12.14, 13.06, 14.0], [14.98, 15.5, 16.46], [17.44, 17.98, 18.92], [32.8, 34.02, 35.04], [36.0, 36.46, 37.54], [38.08, 38.94, 39.98]],
  under: [19.6, 40.6], vaxerDu: [20.32, 41.38], du: [20.98, 42.06],
  sol: [23.28, 24.82], lyser: [24.1, 25.26], regnet: 26.08, vanta: [28.96, 30.18], moroten: 31.0, stor: 32.06,
  dra: [44.04, 45.28, 45.9, 46.3], upp: 46.6, titta: [48.68, 50.84], har: [50.02, 51.22], morot: 52.04, fin: 54.22,
  mums: [56.56, 57.7], knaster: [59.24, 60.06], knak: 60.66,
};
// bilderna: [sångtid, vy, 'klipp' | 'glid' | 'iris', glidningens längd]. Kameran glider hela tiden vidare i samma värld (Sanna 2026-12-13:
// "more smooth transitions and variations"): ner i jorden, upp till solen, ner till kaninen. Två klipp ligger på en radstart, irisen leder
// till och från de dansande morötterna (vyerna mor*).
export const VYER = [
  [0.95, 'grav', 'glid', 1.25], [4.4, 'fro', 'glid', 1.0], [6.35, 'klapp', 'glid', 0.95], [9.55, 'vatt', 'klipp'],
  [11.65, 'rot', 'glid', 1.35], [14.3, 'refr', 'glid', 1.15], [16.75, 'refrN', 'glid', 1.15], [19.25, 'rot', 'glid', 1.25],
  [22.3, 'sol', 'glid', 1.5], [25.5, 'regn', 'glid', 1.1], [27.7, 'sitt', 'glid', 1.15], [30.6, 'rot', 'glid', 1.15], [32.5, 'refrV', 'glid', 1.15],
  [35.6, 'mor', 'iris'], [37.6, 'morN', 'glid', 1.3], [40.35, 'rot', 'iris'],
  [43.0, 'dra', 'glid', 1.05], [46.55, 'visa', 'glid', 1.1], [50.6, 'nara', 'glid', 1.5], [55.3, 'mums', 'glid', 1.2], [58.5, 'tugg', 'glid', 1.1],
  [61.5, 'morV', 'iris'], [62.6, 'morH', 'glid', 1.5], [64.6, 'dans', 'iris'], [66.2, 'vink', 'glid', 1.4],
];
export const DANS = 64.2;       // kaninen tar över efter morötterna (under irisen)
export const IRIS = 70.9;       // kritringen sluter sig runt kaninen när sången tonar ut, svart efter 0,95 s
