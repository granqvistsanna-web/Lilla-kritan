// 074 A till Ö: när varje bokstav sjungs, i sångtid (sang.m4a). Vers 1–2 = första varvet A–Ö.
// Prov 2026-12-05: whispers tider (rader.txt) flyttade till närmaste slag (librosa, 107,7 bpm, slag 0,557 s från 0,49). Lyssna och rätta.
const ALFABET = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','Å','Ä','Ö'];
// Mätt mot rösten 2026-12-06: Q, U och V i varv 1 sjungs inte på sitt slag (Q 18,85→18,57, U 23,87→23,62, V 25,52→25,79);
// i varv 2 sjungs S, T, U och V ca 0,28 s tidigare än varv 1 + 62,05 (83,67→83,42, 84,78→84,52, 85,92→85,66, 87,57→87,28).
const VARV1 = [1.6, 2.74, 3.85, 4.97, 6.06, 7.17, 8.29, 9.94, 11.05, 12.72, 13.86, 14.95, 16.04, 16.6, 17.16, 17.72, 18.57, 19.95, 21.62, 22.73, 23.62, 25.79, 26.63, 27.75, 28.84, 30.51, 31.63, 33.27, 34.95];
// Resten av sången, mätt 2026-12-06 (inte lyssnat på: rätta här om något landar fel).
// Varv 2 = första varvet + 62,05 s: efter refräng 1 kommer ett mellanspel på 16 slag (53–63), sedan sjungs A–Ö igen. Korskorrelation av hela
// varvet mot sången ger en tydlig topp vid 62,05–62,10 (delarna 62,10 · 62,10 · 61,79 · 62,03) och ingen vid 53,2; whispers H–Ö stämmer också.
const VARV2 = [63.65, 64.79, 65.9, 67.02, 68.11, 69.22, 70.34, 71.99, 73.1, 74.77, 75.91, 77, 78.09, 78.65, 79.21, 79.77, 80.9, 82, 83.42, 84.52, 85.66, 87.28, 88.68, 89.8, 90.89, 92.56, 93.68, 95.32, 97];
// Refräng 2 = refräng 1 + 61,98 s (nästan identisk kopia, korr 0,85). Refräng 1 och slutet: slagen (onset-toppar) tillsammans med whispers
// ordtider; SLUTET Å–ä–ö = tre slag mellan, "från A till Ö" ur ljudstyrkan i den tysta delen. Osäkrast: a1, kom, hela, alfabetet, vi, till.
const REFRANG1 = { a1: 37.66, till1: 38.22, o1: 39.33, a2: 39.89, till2: 40.44, o2: 41.56, kom: 42.1, enBokstav: 45.43, hela: 49.85, alfabetet: 50.96 };
const REFRANG2 = { a1: 99.64, till1: 100.2, o1: 101.31, a2: 101.87, till2: 102.42, o2: 103.54, kom: 104.08, enBokstav: 107.41, hela: 111.83, alfabetet: 112.94 };
const SLUTET = { a1: 116.23, ae1: 117.89, oe1: 119.55, a2: 121.21, ae2: 122.86, oe2: 124.52, nu: 125.06, har: 125.62, vi: 126.73, sjungit: 127.55, fran: 130.35, a: 131.0, till: 132.0, o: 133.2, braJobbat: 133.85 };
