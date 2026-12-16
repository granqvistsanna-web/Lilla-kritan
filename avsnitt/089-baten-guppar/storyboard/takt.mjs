// 089 Båten guppar: sångens ord och takt. Allt i bilden hänger på de här tiderna (sångens tid, s in i sang.m4a). Sången är Sannas (Suno, filen hette "Väx", 2026-12-16), oförändrad. sang.m4a är sang-original.mp3 omkodad till AAC 320k.
// Orden (ORD) ur mlx-whisper large-v3-turbo i fönster på 8 s var 4:e s (hela låten på en gång hoppade över vers 1). Orden hörs 0–0,3 s efter radens slag.
// Slagen (SLAG) ur librosa: 89 per minut, jämnt 0,65–0,70 s hela låten. En rad är fyra slag.
// Raderna börjar på slag 16 (vers 1), 32 (refräng 1), 55 (vers 2), 71 (refräng 2), 89 (bryggan), 121 (refräng 3) och 137 (slutet), var 4:e slag.
export const FORE = 0;          // sången har 11,3 s musik före första ordet, och filmen börjar med den (som 083 och 087)
export const SANG = 117.6;      // bandet klingar ut till 117,5. Filen är 117,6 s
export const SLAG = [0.67, 1.35, 2.0, 2.65, 3.32, 3.97, 4.64, 5.29, 5.97, 6.62, 7.29, 7.94, 8.61, 9.29, 9.96, 10.63, 11.31, 11.98, 12.65, 13.33, 14.0, 14.68, 15.33, 15.98, 16.65, 17.32, 18.0, 18.67, 19.32, 19.99, 20.69, 21.39, 22.06, 22.71, 23.38, 24.06, 24.73, 25.4, 26.08, 26.75, 27.42, 28.1, 28.77, 29.44, 30.12, 30.79, 31.44, 32.14, 32.81, 33.48, 34.16, 34.83, 35.5, 36.15, 36.83, 37.5, 38.17, 38.85, 39.52, 40.19, 40.87, 41.52, 42.19, 42.86, 43.54, 44.21, 44.86, 45.53, 46.21, 46.88, 47.55, 48.23, 48.9, 49.57, 50.25, 50.92, 51.59, 52.27, 52.94, 53.61, 54.29, 54.96, 55.64, 56.31, 56.96, 57.63, 58.31, 58.98, 59.65, 60.33, 61.0, 61.7, 62.37, 63.04, 63.72, 64.39, 65.06, 65.74, 66.41, 67.08, 67.76, 68.43, 69.13, 69.8, 70.47, 71.15, 71.82, 72.49, 73.17, 73.84, 74.51, 75.16, 75.84, 76.51, 77.18, 77.86, 78.53, 79.2, 79.88, 80.55, 81.22, 81.9, 82.55, 83.22, 83.89, 84.57, 85.24, 85.91, 86.59, 87.26, 87.93, 88.58, 89.26, 89.93, 90.63, 91.3, 91.97, 92.65, 93.32, 94.02, 94.69, 95.36, 96.01, 96.69, 97.38, 98.06, 98.73, 99.38, 100.08, 100.75, 101.4, 102.1, 102.79, 103.49, 104.16, 104.86, 105.53, 106.21, 106.88, 107.55, 108.23, 108.9, 109.57, 110.25, 110.92, 111.6, 112.27, 112.97, 113.64, 114.31, 115.01, 115.68];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
const rad = i => [SLAG[i], SLAG[i + 4], SLAG[i + 8], SLAG[i + 12]];
// refrängerna: varje rads första slag. Guppa, guppa (1) · vågor, vågor (2) · blåsa, blåsa (3) · båten seglar fort (4)
export const REFR = [rad(32), rad(71), rad(121)];
export const DELAR = {
  intro: [0, SLAG[16]], vers1: [SLAG[16], SLAG[32]], refr1: [SLAG[32], SLAG[48]], mellan1: [SLAG[48], SLAG[55]],   // sju slag musik efter refräng 1
  vers2: [SLAG[55], SLAG[71]], refr2: [SLAG[71], SLAG[87]], brygga: [SLAG[87], SLAG[105]],   // två slag musik före "Upp kom valen" (60,3)
  mellanspel: [SLAG[105], SLAG[121]],   // 16 slag, ca 10,8 s, utan sång efter "bra" (70,4)
  refr3: [SLAG[121], SLAG[137]], slut: [SLAG[137], SLAG[155]], utklang: [SLAG[155], SANG],   // "Alla nu" drar ut till 104,9, sedan ca 12 s dansmusik
};
export const ORD = {
  hoppa: 11.28, ner: 12.16, baten: 12.8, hopp: 13.4, hissa: 14.3, seglet: 14.83, topp: 16.12, knyt: 16.77, repet: 17.55, ettTvaTre: [18.18, 18.52, 18.78], havet: 20.12, se: 21.37,
  // refrängerna: guppa ×2, upp, ner, vågor ×2, fler (det andra), blåsa ×2, stort, fort ×3
  refr1: { guppa: [22.32, 23.04], upp: 23.74, ner: 24.14, vagor: [24.88, 25.7], fler: 26.82, blasa: [27.46, 28.34], stort: 29.42, fort: [31.6, 32.08, 32.42] },
  sma: [37.56, 38.06], fiskar: 38.33, en: 39.19, tva: 39.47, hoppar: 40.36, vagen: 41.54, bla: 42.18, plotsligt: 43.0, plask: 43.66, dar: 44.85, stortB: 46.25, blatt: 46.95, har: 47.7,
  refr2: { guppa: [48.44, 49.22], upp: 49.96, ner: 50.3, vagor: [51.12, 51.95], fler: 53.04, blasa: [53.68, 54.5], stort: 55.58, fort: [57.77, 58.25, 58.55] },
  uppB: 60.3, valen: 61.2, hej: 61.9, van: 62.36, dyker: 63.21, nerB: 63.9, uppC: 64.57, igen: 64.87, vattnet: 65.9, sprutar: 66.52, hogt: 67.13, hurra: 67.74, blot: 68.54, nosen: 69.3, bra: 70.44,
  refr3: { guppa: [82.08, 82.84], upp: 83.54, ner: 83.9, vagor: [84.67, 85.53], fler: 86.68, blasa: [87.35, 88.14], stort: 89.26, fort: [91.43, 91.92, 92.22] },
  hem: 92.66, bryggan: 93.39, segla: 94.32, in: 94.82, batenB: 95.45, guppar: 96.2, gul: 97.02, fin: 97.48, valenB: 98.29, vinkar: 98.92, hejDa: [99.69, 99.9], du: 100.04, vinka: 100.84, oss: 101.93, alla: 103.84, nu: 104.88,
};
