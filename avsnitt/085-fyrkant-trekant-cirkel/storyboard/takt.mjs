// 085 Fyrkant, trekant, cirkel: den nya tagningen (Sanna 2026-12-15, "Fyrkant"), oförändrad. Alla tider i sångens tid (s in i sang.m4a). Förra tagningens tider: takt-forra.mjs.
// Slagen: librosa på trumspåret (demucs htdemucs), 92,3 per minut (0,65 s), jämnt. Orden: mlx-whisper large-v3-turbo på röstspåret (sang-ord-ny.json), ordets början.
// Varje form har sin vers och sin refräng: fyrkanten 10–32, trekanten 36–58, cirkeln 60–83, sedan bryggan 85–96, mellanspelet 96–106, slutrefrängen 106–127, hej då 130–140 och utklangen.
export const FORE = 0;
export const SANG = 153.3;      // utklangen med "ju-u" tar slut ca 153,0
export const SLAG = [0.28, 0.93, 1.58, 2.23, 2.9, 3.55, 4.23, 4.76, 5.32, 5.87, 6.52, 7.17, 7.85, 8.38, 9.01, 9.61, 10.22, 10.82, 11.47, 12.12, 12.79, 13.44, 14.09, 14.77, 15.42, 16.07, 16.72, 17.37, 18.04, 18.69, 19.37, 20.02, 20.67, 21.32, 21.99, 22.64, 23.29, 23.94, 24.59, 25.26, 25.91, 26.56, 27.21, 27.89, 28.54, 29.19, 29.84, 30.51, 31.16, 31.81, 32.46, 33.13, 33.79, 34.44, 35.09, 35.74, 36.41, 37.06, 37.71, 38.38, 39.03, 39.68, 40.33, 40.98, 41.63, 42.28, 42.93, 43.58, 44.23, 44.91, 45.56, 46.21, 46.86, 47.53, 48.18, 48.83, 49.46, 50.13, 50.78, 51.43, 52.08, 52.73, 53.38, 54.06, 54.71, 55.36, 56.01, 56.68, 57.33, 57.98, 58.63, 59.28, 59.95, 60.6, 61.25, 61.9, 62.55, 63.23, 63.88, 64.55, 65.18, 65.83, 66.5, 67.15, 67.8, 68.45, 69.13, 69.78, 70.43, 71.1, 71.75, 72.4, 73.05, 73.7, 74.35, 75.02, 75.67, 76.32, 76.97, 77.62, 78.27, 78.92, 79.57, 80.25, 80.9, 81.55, 82.2, 82.85, 83.5, 84.15, 84.8, 85.47, 86.12, 86.8, 87.42, 88.07, 88.72, 89.4, 90.05, 90.7, 91.35, 92.0, 92.65, 93.3, 93.95, 94.6, 95.25, 95.92, 96.57, 97.22, 97.87, 98.52, 99.17, 99.82, 100.47, 101.15, 101.8, 102.45, 103.1, 103.75, 104.4, 105.07, 105.72, 106.39, 107.02, 107.67, 108.32, 108.97, 109.62, 110.29, 110.94, 111.6, 112.25, 112.9, 113.55, 114.22, 114.87, 115.52, 116.17, 116.82, 117.47, 118.12, 118.77, 119.42, 120.09, 120.74, 121.39, 122.04, 122.69, 123.34, 123.99, 124.67, 125.32, 125.97, 126.62, 127.29, 127.94, 128.59, 129.24, 129.89, 130.54, 131.19, 131.84, 132.49, 133.14, 133.82, 134.47, 135.12, 135.77, 136.42, 137.07, 137.74, 138.39, 139.04, 139.69, 140.36, 141.04, 141.69, 142.34, 142.99, 143.64, 144.31, 144.96, 145.61, 146.26, 146.94, 147.59, 148.24, 148.91, 149.58, 150.23, 150.88, 151.51, 152.14, 152.76];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
// refrängernas formord och koreografin: ut = fyrkant (armarna rakt ut), upp = trekant (upp som ett tak), ring = cirkel (en ring med kroppen)
export const KOR = [
  [21.12, 'ut'], [21.96, 'ut'], [26.0, 'ut'], [27.22, 'ut'],          // fyrkantens refräng
  [46.88, 'upp'], [48.14, 'upp'], [52.12, 'upp'], [53.34, 'upp'],     // trekantens
  [72.08, 'ring'], [73.02, 'ring'], [77.44, 'ring'], [78.24, 'ring'], // cirkelns
  [105.84, 'ut'], [106.5, 'upp'], [107.64, 'ring'], [116.64, 'ut'], [117.3, 'upp'], [118.0, 'ring'],   // slutrefrängen, rad 1 och 3
];
// det som är byggt skuttar på sitt ord
export const SKUTT = {
  fyrkant: [21.12, 21.96, 26.0, 27.22, 105.84, 111.44, 116.64, 125.1, 131.52],
  trekant: [46.88, 48.14, 52.12, 53.34, 106.5, 113.1, 117.3, 125.1, 131.52],
  cirkel: [72.08, 73.02, 77.44, 78.24, 107.64, 114.58, 118.0, 126.52],
};
export const ORD = {
  rita1: [10.32, 12.02, 13.18, 13.86],          // rita ett streck, rita två, tre och fyra
  titta1: [15.82, 17.26], bla: 18.52, fyrkant: 18.86, fin: 19.88,
  fyraHorn: 23.9, vaggar: 30.32, dar1: 31.5,
  ritaSnett: [36.6, 38.14], treStreck: 39.2, latt: 41.42, lyft: [41.82, 42.76], tittaPa: 43.5, tak: 46.04,
  ettTvaTre: [48.8, 49.24, 49.42], treHorn: 50.54, spets: 55.08, dar2: 57.56,
  ritaRunt: [60.12, 61.88], helaVagen: 63.26, malaGult: 65.78, titta3: 67.1, sol: 69.5,
  rulla: [74.98, 76.6], ingaHorn: [80.22, 82.52],
  knacka: [85.02, 85.78, 86.1, 86.58], vem: 87.94, huset: 89.24, gris: 91.06, mus: 92.42, hus: 93.46,
  slut1: [105.84, 106.5, 107.64, 108.14],       // fyrkant, trekant, cirkel, rund i slutrefrängens första rad
  tittaAllt: 121.46, husStor: 125.1, solStor: 126.52, stor: 127.04,
  hejDaSol: 129.66, solSlut: 130.46, hejDaHus: 131.18, husSlut: 131.52, hejDaGris: 132.44, gris2: 133.04, hejDaMus: 133.6, musSlut: 134.22,
  vinka: [134.86, 136.3], snart: 137.52, jagOchDu: 139.3,
  utklang: 140.5, ju: [144.3, 146.9, 148.6, 151.9],
};
