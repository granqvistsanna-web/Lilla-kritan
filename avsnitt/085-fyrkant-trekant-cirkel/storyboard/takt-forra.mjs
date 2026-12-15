// 085 Fyrkant, trekant, cirkel: sångens ord och takt. Alla tider i sångens tid (s in i sang.m4a). Sången är Sannas tagning 2026-12-14 ("Rita och bygg"), oförändrad.
// Slagen (SLAG) ur bastrumman (demucs, fyra spår), ca 92,6 per minut (0,648 s), jämnt hela vägen. En sångrad är fyra slag, ettan ligger på radens första betonade stavelse.
//   librosa på hela spåret hamnade på baktakten från 20 s till 108 s (musikstoppen lurar den), så mät inte om på det sättet. 75–80 s (stoppet före mellanspelet) är räknat mellan två trumslag.
// Orden: mlx-whisper large-v3-turbo på röstspåret, starttiden rättad mot röstspårets spektrogram.
export const FORE = 0;          // sången har 10,4 s musik före sången, så filmen börjar med den
export const SANG = 122.6;      // musiken går för fullt till 121,75 och tar sedan slut, utan utklang
export const SLAG = [0.27, 0.91, 1.55, 2.19, 2.83, 3.47, 4.1, 4.74, 5.38, 6.01, 6.64, 7.29, 7.93, 8.57, 9.21, 9.85, 10.49, 11.12, 11.76, 12.39, 13.03, 13.67, 14.3, 14.95, 15.59, 16.23, 16.88, 17.52, 18.16, 18.8, 19.45, 20.09, 20.74, 21.39, 22.03, 22.68, 23.32, 23.97, 24.61, 25.25, 25.9, 26.54, 27.19, 27.84, 28.48, 29.13, 29.77, 30.42, 31.07, 31.71, 32.36, 33.0, 33.65, 34.29, 34.93, 35.58, 36.22, 36.87, 37.51, 38.15, 38.79, 39.44, 40.08, 40.72, 41.36, 42.01, 42.66, 43.3, 43.95, 44.6, 45.24, 45.89, 46.53, 47.18, 47.82, 48.47, 49.11, 49.75, 50.4, 51.05, 51.69, 52.34, 52.98, 53.63, 54.28, 54.93, 55.57, 56.22, 56.87, 57.52, 58.17, 58.83, 59.48, 60.13, 60.78, 61.44, 62.09, 62.74, 63.39, 64.03, 64.68, 65.33, 65.97, 66.62, 67.27, 67.92, 68.57, 69.22, 69.86, 70.5, 71.15, 71.8, 72.44, 73.09, 73.73, 74.38, 75.03, 75.68, 76.34, 76.99, 77.65, 78.3, 78.95, 79.61, 80.26, 80.91, 81.56, 82.2, 82.85, 83.49, 84.14, 84.78, 85.43, 86.08, 86.73, 87.38, 88.02, 88.67, 89.32, 89.97, 90.62, 91.26, 91.92, 92.58, 93.23, 93.88, 94.53, 95.18, 95.83, 96.48, 97.13, 97.78, 98.43, 99.09, 99.75, 100.41, 101.06, 101.72, 102.36, 103.02, 103.67, 104.32, 104.97, 105.62, 106.27, 106.92, 107.57, 108.22, 108.88, 109.54, 110.2, 110.87, 111.53, 112.19, 112.84, 113.49, 114.14, 114.79, 115.45, 116.1, 116.75, 117.4, 118.05, 118.7, 119.35, 120.01, 120.67, 121.37];
export const narmast = s => SLAG.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a);
// refrängerna, formradernas ord: [fyrkant, trekant, cirkel, rund]. Ett ord per slag (0,65 s), radens slag 1, 2, 3 och 4. Tiden är ordets början, ca 0,1 s före slaget: rörelsen landar på narmast()
export const REFR = [
  [[20.64, 21.34, 21.93, 22.57], [25.81, 26.50, 27.08, 27.65]],
  [[43.86, 44.54, 45.14, 45.73], [49.01, 49.71, 50.28, 50.90]],
  [[90.50, 91.22, 91.81, 92.43], [95.72, 96.43, 97.00, 97.62]],
];
// musiken tystnar och hon sjunger ensam [från, till]: en blå FYRKANT HAR VI HÄR · PÅ EN SEKUND (refräng 1) · taket SITTER HÖGST I TOPP · titta, VILKEN SOL VI GJORT · hej PÅ DIG, DU LILLA MUS · HÖGT och EN SEKUND (refräng 3) · snart VI SES OCH BYGGER FLER
export const STOPP = [[18.52, 20.3], [28.88, 30.6], [41.68, 43.48], [65.04, 66.8], [75.32, 77.2], [98.58, 99.06], [99.9, 100.7], [109.24, 111.08]];
export const ORD = {
  rita: [10.43, 11.72], rakt: [10.97, 12.2], fyra: 12.95, kanter: 13.63, takt: [14.28, 14.79],
  stampa: [15.45, 16.72], har: 16.1, dar: 17.4, bla: 18.13, fyrkant: 18.42, viHar: 19.37,
  kom: [23.3, 46.5, 93.19], bygg: [23.84, 47.06, 93.76], stund: [24.94, 48.18, 94.88],
  hoppa: [28.43, 51.64, 98.38], hogt: [28.98, 52.2, 98.95], sekund: [30.0, 53.2, 99.98],
  paus1: [31.07, 33.5],                         // fyra slag musik utan sång efter refräng 1
  ritaSnett: [33.55, 34.87], snett: [34.1, 35.27], ettTvaTre: [36.1, 36.45, 36.78], latt: 37.95,
  lyft: [38.66, 39.97], opp: [39.4, 40.65], taket: 41.35, hogst: 42.55, topp: 43.14,
  paus2: [54.28, 56.7],                         // samma fyra slag efter refräng 2
  runt: [56.79, 58.1], igen: [57.19, 58.49], cirkeln: 59.23, runda: 60.7, van: 61.2,
  rulla: [62.0, 63.2], fort: [62.5, 63.8], titta: 64.63, vilken: 65.3, sol: 65.85, gjort: 66.48,
  knacka: [67.16, 68.46], pa: [67.9, 69.05], vem: [69.5, 70.8], bor: 69.8, hus: [72.87, 74.16], litet: [72.33, 73.7],
  hej: 74.95, dig: 75.54, lilla: 76.33, mus: 76.85,
  paus: [77.65, 90.4],                          // mellanspelet, 20 slag
  hejDaSol: 101.0, solSlut: 101.52, hejDaHus: 102.17, husSlut: 102.8, hejDaGris: 103.5, gris: 104.25, hejDaMus: 104.78, musSlut: 105.4,
  vinka: [106.15, 107.45], mer: [106.7, 108.05], snart: 108.72, ses: 109.35, bygger: 110.2, fler: 110.7,
  utklang: 111.53,                              // trummorna kommer tillbaka, 16 slag dansmusik
};
