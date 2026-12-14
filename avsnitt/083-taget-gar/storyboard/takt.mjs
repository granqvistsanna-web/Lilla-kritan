// 083 Tåget går: sångens ord och takt. Allt i bilden hänger på de här tiderna (sångens tid, s in i sang.m4a). Sången är Sannas (Suno, tagning 2, 2026-12-13 23:23), oförändrad. Tagning 1 ligger i sang-forra.mp3.
// Orden (ORD) ur mlx-whisper large-v3-turbo. Första ordet på en rad hörs ca 0,4 s efter whispers tid, så radens första handling ligger på slaget (REFR).
// Slagen (SLAG) ur librosa, 102 per minut, jämn takt, de 18 sista i samma steg (kollade mot anslagen). En refrängrad är fyra slag: tuff (1), tuff-tuff (2), tåget (3), går (4).
export const FORE = 0;          // sången har 10 s musik före sången, så filmen börjar med den (Sanna 2026-12-13: "i need intro music")
export const SANG = 110;        // sista tonen klingar ut vid 109,3
export const SLAG = [0.63, 1.25, 1.81, 2.41, 3.0, 3.59, 4.15, 4.74, 5.32, 5.93, 6.5, 7.1, 7.69, 8.28, 8.86, 9.45, 10.03, 10.6, 11.21, 11.79, 12.38, 12.97, 13.55, 14.14, 14.72, 15.31, 15.9, 16.49, 17.07, 17.66, 18.25, 18.84, 19.41, 19.99, 20.58, 21.17, 21.75, 22.33, 22.92, 23.52, 24.1, 24.68, 25.26, 25.86, 26.43, 27.02, 27.61, 28.2, 28.78, 29.37, 29.95, 30.54, 31.12, 31.7, 32.29, 32.88, 33.47, 34.05, 34.64, 35.22, 35.81, 36.39, 36.93, 37.56, 38.14, 38.73, 39.32, 39.9, 40.48, 41.07, 41.66, 42.24, 42.83, 43.42, 44.0, 44.58, 45.17, 45.75, 46.34, 46.93, 47.51, 48.09, 48.66, 49.26, 49.84, 50.43, 51.01, 51.6, 52.19, 52.77, 53.35, 53.94, 54.53, 55.11, 55.7, 56.29, 56.86, 57.46, 58.04, 58.62, 59.2, 59.79, 60.37, 60.96, 61.54, 62.12, 62.71, 63.3, 63.87, 64.46, 65.04, 65.64, 66.22, 66.8, 67.37, 67.97, 68.55, 69.13, 69.7, 70.3, 70.87, 71.47, 72.05, 72.63, 73.21, 73.79, 74.38, 74.97, 75.55, 76.13, 76.71, 77.29, 77.87, 78.45, 79.03, 79.62, 80.19, 80.77, 81.35, 81.94, 82.52, 83.1, 83.68, 84.27, 84.84, 85.42, 86.01, 86.6, 87.17, 87.75, 88.33, 88.93, 89.5, 90.08, 90.66, 91.25, 91.83, 92.41, 92.99, 93.58, 94.15, 94.73, 95.32, 95.9, 96.48, 97.07, 97.65, 98.21, 98.81, 99.39, 99.96, 100.55, 101.12, 101.71, 102.28, 102.87, 103.44, 104.03, 104.61, 105.19, 105.76, 106.35, 106.92, 107.51, 108.08, 108.68, 109.26, 109.85];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
// refrängerna: varje rads första slag. Rad 4 är "tut, tut, tut", de andra "tuff, tuff, tuff"
export const REFR = [[19.99, 22.33, 24.68, 27.02], [57.46, 59.79, 62.12, 64.46], [78.45, 80.77, 83.1, 85.42]];
export const ORD = {
  hoppa: [10.6, 11.7], ga: 14.56, vinka: [15.0, 16.42], hjulen: 17.66, tvaOchTva: [18.66, 19.26],
  sakta: [29.37, 30.54], stationen: 31.82, fin: 33.28, lamm: [34.3, 35.46], fram: [36.39, 37.36, 38.14],
  paus: [38.73, 48.09],
  hoppa2: [48.09, 49.24], tva: [50.74, 52.0], vinka2: [52.77, 53.88], ga2: 56.72,
  upp: [66.8, 67.0, 67.37, 69.13, 69.4, 69.7], hejPaDig: 69.9, tupp: 70.76, ner: [71.47, 71.7, 71.95, 73.79, 74.0, 74.3], ser: 75.4,
  paus2: [76.13, 78.45],        // fyra slag utan ord före sista refrängen
  tut: [87.75, 87.9, 88.3, 90.08, 90.3, 90.6], slut: 89.3, ut: 91.74, hej: [92.41, 92.7, 93.0, 94.73, 95.0, 95.3], dig: 94.1, mig: 99.2,
  utklang: 99.6, hejSist: [105.9, 106.6], migSist: 108.5,   // instrumentalt i fyra takter, sedan "hej hej, vinka till mig" en gång till
};
