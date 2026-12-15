// 087 Flygplanet: sångens ord och takt. Allt i bilden hänger på de här tiderna (sångens tid, s in i sang.m4a). Sången är Sannas (Suno, "Flygplan upp mot skyn", 2026-12-15), oförändrad.
// Orden (ORD) ur mlx-whisper large-v3-turbo i korta fönster (hela låten på en gång hittade på ord i vers 1). Orden hörs ca 0,15 s efter radens slag.
// Slagen (SLAG) ur librosa: 100 per minut, jämnt 0,60 s i början och slutet. En rad är fyra slag, och raderna börjar på slag 15 + 4k.
export const FORE = 0;          // sången har 9,2 s musik före första ordet, och filmen börjar med den (som 083)
export const SANG = 111.2;      // bandet spelar till 111,0 och slutar där, utan utklang. Filen är 112,0 s
export const SLAG = [0.23, 0.84, 1.44, 2.04, 2.65, 3.23, 3.85, 4.44, 5.04, 5.62, 6.22, 6.83, 7.41, 8.01, 8.61, 9.22, 9.75, 10.43, 11.03, 11.61, 12.21, 12.82, 13.44, 14.02, 14.61, 15.21, 15.81, 16.42, 17.02, 17.62, 18.2, 18.83, 19.44, 20.02, 20.62, 21.22, 21.83, 22.43, 23.01, 23.61, 24.22, 24.82, 25.43, 26.03, 26.63, 27.21, 27.82, 28.4, 29.02, 29.61, 30.21, 30.81, 31.42, 32.02, 32.62, 33.2, 33.83, 34.41, 35.02, 35.62, 36.22, 36.83, 37.43, 38.01, 38.64, 39.22, 39.82, 40.43, 41.03, 41.61, 42.21, 42.82, 43.42, 44.03, 44.63, 45.23, 45.81, 46.42, 47.02, 47.62, 48.23, 48.83, 49.44, 50.02, 50.62, 51.22, 51.8, 52.41, 53.03, 53.61, 54.22, 54.82, 55.43, 56.03, 56.63, 57.24, 57.84, 58.42, 59.03, 59.58, 60.23, 60.84, 61.44, 62.02, 62.62, 63.23, 63.83, 64.41, 65.02, 65.62, 66.22, 66.83, 67.43, 68.01, 68.61, 69.22, 69.82, 70.43, 71.03, 71.61, 72.21, 72.82, 73.42, 74.03, 74.63, 75.21, 75.81, 76.42, 77.02, 77.62, 78.23, 78.83, 79.41, 80.02, 80.6, 81.22, 81.8, 82.43, 83.03, 83.62, 84.22, 84.82, 85.43, 86.01, 86.61, 87.21, 87.82, 88.42, 89.03, 89.63, 90.23, 90.84, 91.44, 92.02, 92.62, 93.23, 93.83, 94.41, 95.02, 95.62, 96.22, 96.83, 97.43, 98.03, 98.64, 99.22, 99.82, 100.43, 101.03, 101.63, 102.24, 102.82, 103.42, 104.03, 104.63, 105.23, 105.84, 106.42, 106.93, 107.51, 108.11, 108.72, 109.32, 109.92, 110.5];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
const rad = i => [SLAG[i], SLAG[i + 4], SLAG[i + 8], SLAG[i + 12]];
// refrängerna: varje rads första slag. Flygplan, flygplan (1) · över stan (2) · vingen ner (3) · flygplan flyger (4)
export const REFR = [rad(31), rad(71), rad(127)];
export const DELAR = {
  intro: [0, 9.22], vers1: [9.22, 18.83], refr1: [18.83, 28.4], mellan1: [28.4, 33.2],   // två takter musik efter refräng 1
  vers2: [33.2, 42.82], refr2: [42.82, 52.41], brygga: [52.41, 64.41],   // bryggan sjungs lite efter slaget, "In" drar ut från 54,4
  mellanspel: [65.4, 76.42],   // 11 s utan sång efter "ner" (64,7–65,4)
  refr3: [76.42, 88.42], slut: [88.42, 101.3], utklang: [101.3, SANG],   // 10 s dansmusik efter "dag"
};
export const ORD = {
  kliv: 9.36, flygplanet: 10.18, ner: 11.44, propellern: 11.78, mer: [13.22, 13.78], rulla: [14.14, 15.14], fort: [15.44, 15.96, 16.32], hjulen: 16.68, lyfter: 17.36, upp: 17.94, bort: 18.64,
  // refrängerna: flygplan ×2, skyn, stan, byn, ner, upp, flyger, hej ×2, hopp
  refr1: { flygplan: [19.10, 19.96], skyn: 21.04, stan: 22.20, byn: 23.32, ner: 24.50, upp: 25.72, flyger: 27.04, hej: [27.86, 28.24], hopp: 28.94 },
  vem: 33.26, flyger: 34.78, fagel: 36.58, hej: [37.38, 37.68], flaxa: [38.18, 39.04], mig: 40.22, molnet: 41.40, dig: 42.66,
  refr2: { flygplan: [43.04, 43.96], skyn: 45.08, stan: 46.18, byn: 47.32, ner: 48.52, upp: 49.74, flyger: 51.04, hej: [51.82, 52.24], hopp: 52.94 },
  in: 54.38, molnetB: 55.96, mjukt: 56.98, var: 57.60, flygplanetB: 58.18, titt: 59.24, tut: 59.50, ut: 60.14, ler: 61.92, molnen: 62.92, nerB: 64.72,
  refr3: { flygplan: [76.74, 77.56], skyn: 78.66, stan: 79.76, byn: 80.92, ner: 82.10, upp: 83.32, flyger: 84.64, hej: [85.42, 86.00], hopp: 86.52 },
  sakta: [88.62, 89.62], nerC: 90.00, landar: 91.96, hem: 92.50, vinka: [93.38, 94.12], du: 94.76, jag: 95.40, vi: 95.78, dag: 100.82,
};
