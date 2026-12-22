// 105 Blunda, blunda: sångens ord och takt, i sångens tid (s in i sang.m4a). Sannas nya Suno-tagning ("Blunda, lilla vän", 2026-12-22), oförändrad.
// sang.m4a är sang-original.m4a omkodad till AAC 320k. Den förra tagningen ligger i sang/tagning-1-original.m4a.
// Orden (ORD) ur mlx-whisper large-v3-turbo i korta fönster; radernas första ord ur Sunos texttider, för whisper drar dem till förra radens slut.
// Slagen (SLAG): librosas slag, vartannat, i fas med basen (kontrollerat mot 17 basanslag från 13 till 169 s). Ca 78 per minut, 0,77 s.
// Delarna: intro 0–13, vers 1 13–37, refräng 1 38–60, vers 2 63–86, refräng 2 87–109, mellanspel 109–124, vers 3 124–135, refräng 3 137–160, utklang 160–172,8.
export const FORE = 0;
export const SANG = 172.8;
export const SLAG = [0.17, 1.08, 1.79, 2.55, 3.31, 4.06, 4.79, 5.54, 6.3, 7.06, 7.8, 8.56, 9.33, 10.11, 10.88, 11.68, 12.47, 13.26, 14.05, 14.85, 15.6, 16.42, 17.18, 17.98, 18.74, 19.52, 20.27, 21.06, 21.83, 22.6, 23.37, 24.15, 24.9, 25.69, 26.46, 27.19, 28.0, 28.79, 29.54, 30.34, 31.08, 31.89, 32.66, 33.45, 34.21, 34.99, 35.75, 36.52, 37.29, 38.02, 38.85, 39.65, 40.4, 41.18, 41.92, 42.7, 43.46, 44.25, 44.99, 45.78, 46.53, 47.32, 48.07, 48.84, 49.59, 50.33, 51.13, 51.92, 52.67, 53.44, 54.2, 54.97, 55.73, 56.51, 57.28, 58.08, 58.9, 59.66, 60.43, 61.22, 61.97, 62.75, 63.52, 64.31, 65.05, 65.84, 66.59, 67.37, 68.12, 68.89, 69.66, 70.44, 71.2, 71.98, 72.74, 73.5, 74.26, 75.04, 75.79, 76.58, 77.33, 78.11, 78.87, 79.64, 80.39, 81.1, 81.93, 82.71, 83.46, 84.24, 85.07, 85.84, 86.61, 87.34, 88.17, 88.96, 89.72, 90.49, 91.24, 92.01, 92.76, 93.54, 94.3, 95.07, 95.85, 96.62, 97.38, 98.15, 98.91, 99.66, 100.44, 101.23, 101.98, 102.76, 103.51, 104.28, 105.05, 105.84, 106.61, 107.4, 108.2, 109.01, 109.78, 110.57, 111.34, 112.12, 112.9, 113.67, 114.44, 115.23, 115.98, 116.76, 117.52, 118.29, 119.06, 119.83, 120.6, 121.38, 122.15, 122.93, 123.7, 124.46, 125.16, 125.96, 126.82, 127.58, 128.35, 129.13, 129.89, 130.66, 131.44, 132.23, 133.0, 133.8, 134.63, 135.43, 136.25, 137.11, 137.94, 138.74, 139.51, 140.27, 141.03, 141.8, 142.57, 143.35, 144.1, 144.89, 145.66, 146.43, 147.19, 147.97, 148.74, 149.49, 150.29, 151.1, 151.92, 152.69, 153.48, 154.31, 155.17, 156.1, 157.01, 157.93, 158.8, 159.65, 160.42, 161.2, 161.97, 162.74, 163.53, 164.3, 165.12, 165.94, 166.81, 167.65, 168.41, 169.18, 169.92, 170.6, 171.26, 172.06];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
// refrängen: blunda (1), blunda (2), vän, god natt, igen | blunda (3), blunda (4), vän, god natt, igen. Andra halvan börjar 12,3 s efter den första
const refr = b => ({ blunda: [b, b + 1.2, b + 12.3, b + 13.45], van: [b + 2.85, b + 15.1], godnatt: [b + 5.8, b + 18.0], igen: [b + 9.95, b + 21.25] });
export const ORD = {
  solen: 13.15, ner: 15.78, stjarnorna: 19.5, fler: [20.77, 21.98], manen: 25.7, lyser: 26.2, hus: 28.24, nu: 31.45, slacker: 31.6, lampans: 32.82, ljus: 34.38,
  refr1: refr(38.05),
  lammet: 63.5, lagger: 64.1, angen: 65.62, kaninen: 69.3, kryper: 70.14, nerB: 70.9, sangen: 71.72, nallen: 75.8, ligger: 76.26, mjuk: 76.78, varm: 78.05, tatt: 81.15, intill: 81.66, kaninens: 83.62, arm: 85.37,
  refr2: refr(87.35),
  en: 124.45, tva: 125.22, tre: 125.97, stjarnorB: 127.49, till: 128.5, alla: 131.0, djuren: 131.85, liggerB: 132.54, still: 133.28,
  refr3: { blunda: [137.1, 138.32, 149.5, 150.7], van: [139.95, 152.42], godnatt: [142.85, 155.6], igen: [147.18, 159.6] },   // sista raden saktar in
};
export const REFR = [ORD.refr1, ORD.refr2, ORD.refr3];
export const MELLAN = [109.78, 124.0];   // mellanspelet utan sång
