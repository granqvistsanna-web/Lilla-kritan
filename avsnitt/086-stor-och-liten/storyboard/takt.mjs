// 086 Stor och liten: sångens ord och takt. Allt i bilden hänger på de här tiderna (sångens tid, s in i sang.m4a).
// Sången är Sannas (Suno, filen hette "Stor och liten", 2026-12-17), oförändrad. sang.m4a är sang-original.mp3 omkodad till AAC 320k. 1:50,8.
// Orden (ORD) ur mlx-whisper large-v3-turbo, en del i taget med texten som ledtråd (2026-12-17). Första ordet i en del kan ligga upp till 0,2 s sent.
// Slagen (SLAG) ur librosa: 92 per minut, 0,65 s. Kring 20–22, 30–33 och 80–82 s glider librosas fas ett halvt slag: mät om där i grind 2.
// Delarna: 9,8 s musik före första ordet, 5 s musik efter refräng 1 (31,4–36,6), mellanspelet ca 10 s (67,9–78,6), utklangen ca 11 s (99,5–110,8).
export const FORE = 0;          // sången har eget intro (9,8 s), och filmen börjar med det (som 089)
export const SANG = 110.8;
export const SLAG = [0.28, 1.0, 1.65, 2.3, 2.97, 3.6, 4.27, 4.92, 5.57, 6.22, 6.9, 7.55, 8.2, 8.87, 9.52, 10.17, 10.82, 11.47, 12.14, 12.79, 13.4, 14.12, 14.72, 15.44, 16.09, 16.74, 17.41, 18.07, 18.69, 19.39, 20.04, 20.57, 21.08, 21.71, 22.36, 22.99, 23.66, 24.31, 24.96, 25.61, 26.28, 26.96, 27.61, 28.26, 28.91, 29.56, 30.21, 30.79, 31.42, 31.97, 32.53, 33.18, 33.83, 34.5, 35.16, 35.81, 36.46, 37.13, 37.78, 38.45, 39.1, 39.75, 40.4, 41.08, 41.73, 42.4, 43.03, 43.61, 44.35, 45.0, 45.63, 46.3, 46.97, 47.65, 48.3, 48.95, 49.62, 50.27, 50.92, 51.59, 52.24, 52.9, 53.55, 54.22, 54.87, 55.54, 56.17, 56.84, 57.49, 58.14, 58.77, 59.47, 60.14, 60.74, 61.44, 62.11, 62.76, 63.44, 64.09, 64.74, 65.39, 66.04, 66.71, 67.36, 68.01, 68.68, 69.33, 69.98, 70.64, 71.29, 71.96, 72.61, 73.26, 73.93, 74.58, 75.23, 75.88, 76.56, 77.21, 77.88, 78.53, 79.18, 79.83, 80.46, 80.99, 81.55, 82.13, 82.78, 83.43, 84.1, 84.75, 85.4, 86.05, 86.7, 87.35, 88.0, 88.58, 89.23, 89.84, 90.44, 91.05, 91.65, 92.28, 92.95, 93.62, 94.27, 94.92, 95.57, 96.25, 96.9, 97.55, 98.17, 98.8, 99.4, 100.05, 100.82, 101.49, 102.14, 102.79, 103.44, 104.12, 104.77, 105.44, 106.07, 106.74, 107.39, 107.95, 108.6, 109.25, 109.9];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
// refrängerna: stor ×3 och sträck (rad 1), liten ×2 och klappa (rad 2), stor ×3 och sträck (rad 3), liten ×2 och hopp (rad 4)
const refr = (s1, st1, l1, kl, s2, st2, l2, hopp) => ({ stor1: s1, strack1: st1, liten1: l1, klappa: kl, stor2: s2, strack2: st2, liten2: l2, hopp });
export const ORD = {
  stora: [10.6, 12.04], ben: [11.24, 12.44], kliver: 13.2, gren: 14.5, sten: 15.16, sma: [15.76, 16.32, 17.3, 17.64], tar: [16.66, 17.88], titta: 18.62, vem: 19.34, gar: 20.38,
  refr1: refr([21.0, 21.64, 21.94], 22.58, [23.88, 24.62], 25.26, [26.38, 26.9, 27.2], 27.84, [29.12, 29.94], 30.8),
  litenVan: [36.78, 38.36], bakom: 39.56, orat: 40.24, hej: 41.1, igen: 41.56, bort: 42.08, bradan: 42.78, klattra: 43.6, pa: 44.08, dar: 44.9, plats: 45.44, bada: 46.1, tva: 46.68,
  refr2: refr([47.28, 47.92, 48.22], 48.86, [50.16, 50.92], 51.52, [52.64, 53.16, 53.48], 54.12, [55.4, 56.2], 57.08),
  en: 57.78, tung: 58.72, en2: 59.44, latt: 59.84, bradan2: 60.74, tippar: 61.28, ratt: 62.52, upp: [63.42, 63.78, 64.08], vilken: 64.62, fart: 65.08, huvud: 66.6, underbart: 67.4,
  refr3: refr([78.76, 79.44, 79.74], 80.38, [81.68, 82.44], 82.96, [84.18, 84.7, 85.0], 85.64, [86.92, 87.74], 88.58),
  hejDa: [89.24, 90.9, 92.0, 93.44], hand: 90.14, ta: 91.28, stor: 92.72, smaB: 94.06, vinka: [94.9, 96.18], stort: 95.3, smatt: 96.64, tack: 97.42, fatt: 99.28,
};
export const REF = [ORD.refr1, ORD.refr2, ORD.refr3];
export const DELAR = { intro: [0, 10.4], vers1: [10.4, 20.8], refr1: [20.8, 31.4], musik1: [31.4, 36.6], vers2: [36.6, 47.1], refr2: [47.1, 57.6], brygga: [57.6, 67.9],
  mellanspel: [67.9, 78.6], refr3: [78.6, 89.1], slut: [89.1, 99.6], utklang: [99.6, SANG] };
// en tid per sångrad (stillbilderna i grind 1): mitt i raden, där handlingen syns
export const RADER = [
  ['intro', 3.0, 'Titeln i himlen'], ['intro', 7.6, 'Fia leder ner till lekplatsen'],
  ['vers1', 11.4, 'Stora ben, stora ben'], ['vers1', 14.6, 'kliver över gren och sten!'], ['vers1', 16.8, 'Små, små tår, små, små tår'], ['vers1', 19.6, 'titta, vem är det som går?'],
  ['refr1', 21.7, 'Stor, stor, stor, sträck din hand'], ['refr1', 24.7, 'liten, liten, klappa sand'], ['refr1', 27.3, 'Stor, stor, stor, sträck dig opp'], ['refr1', 30.85, 'liten, liten, sedan hopp'],
  ['musik1', 33.8, 'musik: de dansar'],
  ['vers2', 37.9, 'Liten vän, liten vän'], ['vers2', 41.2, 'bakom örat, hej igen!'], ['vers2', 43.7, 'Bort till brädan, klättra på'], ['vers2', 46.3, 'där finns plats för båda två!'],
  ['refr2', 48.0, 'Stor, stor, stor, sträck din hand'], ['refr2', 51.0, 'liten, liten, klappa sand'], ['refr2', 53.6, 'Stor, stor, stor, sträck dig opp'], ['refr2', 57.1, 'liten, liten, sedan hopp'],
  ['brygga', 58.8, 'En är tung'], ['brygga', 59.9, 'en är lätt'], ['brygga', 61.8, 'brädan tippar, det är rätt!'], ['brygga', 64.8, 'Upp, upp, upp, vilken fart'], ['brygga', 66.8, 'på ett huvud, underbart!'],
  ['mellanspel', 70.5, 'musik: stor och liten boll dansar'], ['mellanspel', 76.0, 'musik: de två dansar'],
  ['refr3', 79.5, 'Stor, stor, stor, sträck din hand'], ['refr3', 82.5, 'liten, liten, klappa sand'], ['refr3', 85.1, 'Stor, stor, stor, sträck dig opp'], ['refr3', 88.65, 'liten, liten, sedan hopp'],
  ['slut', 90.3, 'Hej då hand'], ['slut', 91.5, 'hej då tå'], ['slut', 93.0, 'hej då stor'], ['slut', 94.2, 'och hej då små!'], ['slut', 95.5, 'Vinka stort'], ['slut', 96.8, 'vinka smått'], ['slut', 98.4, 'tack för allt det kul vi fått!'],
  ['utklang', 104.0, 'musik: dans och vink'], ['utklang', 110.3, 'kritringen'],
];
