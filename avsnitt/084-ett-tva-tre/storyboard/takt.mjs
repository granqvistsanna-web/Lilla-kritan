// 084 Ett, två, tre: sångens ord och takt. Alla tider i sångens tid (s in i sang.m4a). Sången är Sannas tagning 2026-12-14, oförändrad.
// Slagen (SLAG) ur librosa på spåret utan röst (demucs), 69,4 per minut (0,865 s), jämnt hela vägen. En sångrad är fyra slag.
// Räkneorden (REFR) ur röstspårets ansatser, de andra orden ur mlx-whisper large-v3-turbo på röstspåret (första ordet på en rad kan ligga upp till 0,3 s tidigt).
export const FORE = 0;          // sången har 13,9 s musik före sången, så filmen börjar med den
export const SANG = 133.2;      // musiken går för fullt till ca 132,8 och tar sedan slut, utan utklang
export const SLAG = [0.52, 1.39, 2.25, 3.11, 3.98, 4.86, 5.75, 6.62, 7.49, 8.36, 9.22, 10.09, 10.96, 11.83, 12.69, 13.55, 14.42, 15.3, 16.17, 17.03, 17.9, 18.77, 19.64, 20.5, 21.37, 22.24, 23.1, 23.97, 24.85, 25.72, 26.59, 27.46, 28.32, 29.18, 30.05, 30.92, 31.79, 32.65, 33.52, 34.38, 35.25, 36.11, 36.98, 37.84, 38.71, 39.57, 40.44, 41.31, 42.17, 43.03, 43.9, 44.76, 45.63, 46.49, 47.36, 48.22, 49.09, 49.96, 50.83, 51.69, 52.55, 53.42, 54.29, 55.14, 56.01, 56.87, 57.74, 58.6, 59.47, 60.33, 61.2, 62.06, 62.91, 63.79, 64.64, 65.52, 66.37, 67.23, 68.1, 68.97, 69.82, 70.69, 71.55, 72.42, 73.28, 74.15, 75.01, 75.87, 76.73, 77.6, 78.46, 79.32, 80.19, 81.05, 81.92, 82.78, 83.63, 84.5, 85.36, 86.23, 87.09, 87.95, 88.82, 89.68, 90.53, 91.41, 92.26, 93.12, 93.99, 94.87, 95.74, 96.61, 97.48, 98.34, 99.21, 100.08, 100.94, 101.81, 102.67, 103.54, 104.4, 105.27, 106.14, 107.0, 107.86, 108.72, 109.59, 110.46, 111.32, 112.18, 113.03, 113.89, 114.76, 115.62, 116.48, 117.35, 118.21, 119.08, 119.94, 120.8, 121.65, 122.54, 123.44, 124.31, 125.17, 126.04, 126.91, 127.79, 128.65, 129.53, 130.44, 131.33, 132.19];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
// refrängerna, en rad i taget: [ett, två, tre]. Ca 0,6 s mellan orden (synkoperat). "Ett" ligger på radens första slag, skuttet på "tre" landar på radens tredje slag
export const REFR = [
  [[27.46, 28.07, 28.67], [30.91, 31.5, 32.11], [34.37, 35.03, 35.55], [37.8, 38.6, 39.02]],
  [[55.09, 55.79, 56.31], [58.51, 59.14, 59.77], [62.06, 62.68, 63.23], [65.43, 66.14, 66.69]],
  [[96.69, 97.34, 97.81], [99.96, 100.66, 101.27], [103.49, 104.22, 104.72], [106.9, 107.62, 108.2]],
];
export const ORD = {
  ta: [14.5, 16.12], fram: 17.2, ga: 19.68, titta: [20.86, 22.46], har: [21.32, 23.06], sma: [24.28, 24.76], agg: 25.2, dar: 26.46,
  se: [30.08, 36.98, 57.76, 64.68, 99.24, 106.14], le: [33.74, 61.4, 102.87], allaTre: [40.0, 67.55, 109.2],
  sitta: [41.55, 43.3], still: [42.1, 43.8], vanta: 45.1, liteTill: 46.76,
  vicka: [48.26, 49.12, 49.52, 50.32, 51.08],   // sjungs fem gånger, inte fyra som i texten
  spricka: 54.38,
  paus: [68.75, 83.1],                          // mellanspelet, 14,4 s
  utEtt: 83.16, hejPaDig: 84.76, utTva: 86.4, vinka: 88.22, utTre: 89.7, fest: 92.24, dansar: 94.1, bast: 95.96,
  slutEtt: [110.39, 111.13, 111.62], ben: 113.2, hem: 113.96, boet: 114.9, enOchEn: [115.96, 116.58],
  slutTva: [117.3, 118.05, 118.54], vinkaNu: 119.3, jag: 121.84, du: 123.6,
  utklang: 124.3,
};
