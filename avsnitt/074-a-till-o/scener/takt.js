// 074 A till Ö: när varje bokstav sjungs, i sångtid (sang.m4a). Vers 1–2 = första varvet A–Ö.
// Prov 2026-12-05: whispers tider (rader.txt) flyttade till närmaste slag (librosa, 107,7 bpm, slag 0,557 s från 0,49). Lyssna och rätta.
const ALFABET = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','Å','Ä','Ö'];
// Mätt mot rösten 2026-12-06: Q, U och V i varv 1 sjungs inte på sitt slag (Q 18,85→18,57, U 23,87→23,62, V 25,52→25,79);
// i varv 2 sjungs S, T, U och V ca 0,28 s tidigare än varv 1 + 62,05 (83,67→83,42, 84,78→84,52, 85,92→85,66, 87,57→87,28).
// Mätt i rösten 2026-12-06 kväll (Sanna: "bokstäverna kommer före sången"): rösten skild från musiken (Demucs htdemucs) och varje
// bokstavs början avläst i spektrogrammet mot texten. Sanna sjunger fritt, inte på slagen: H, K, L, Q, U, V, Å, Ä, Ö kommer före
// sitt gamla slag (Ö 1,2 s), I, R och Y ca 0,4 s efter. Vé och Å sjungs på två toner, tiden är den första. A hörs knappt (gissad kvar).
// Sanna 2026-12-06 natt ("när H sjungs lyser I"): rösten börjar först 2,69, A på 1,6 var en gissning, så A–Q satt en bokstav för tidigt.
// Ny avläsning i rösten (Demucs, ljudstyrkans början): A–Q flyttade ett steg, Q är den nya stavelsen 18,8; R–Ö var rätt. Samma i varv 2 (A 64,79).
const VARV1 = [2.69, 3.81, 4.73, 6.03, 7.14, 8.24, 9.14, 11.47, 12.69, 13.63, 14.8, 16.01, 16.55, 17.11, 17.67, 18.15, 18.8, 20.38, 21.57, 22.69, 23.5, 24.93, 26.95, 27.6, 29.36, 30.48, 31.35, 32.68, 33.78];
// Resten av sången, mätt 2026-12-06 (inte lyssnat på: rätta här om något landar fel).
// Varv 2 = första varvet + 62,05 s: efter refräng 1 kommer ett mellanspel på 16 slag (53–63), sedan sjungs A–Ö igen. Korskorrelation av hela
// varvet mot sången ger en tydlig topp vid 62,05–62,10 (delarna 62,10 · 62,10 · 61,79 · 62,03) och ingen vid 53,2; whispers H–Ö stämmer också.
const VARV2 = [64.79, 65.85, 66.77, 67.75, 69.23, 70.33, 71.26, 73.59, 74.77, 75.69, 76.63, 78.09, 78.65, 79.2, 79.76, 80.23, 80.9, 82.4, 83.4, 84.5, 85.5, 86.72, 88.35, 88.9, 91.38, 92.5, 93.4, 94.72, 95.85];
// Refräng 2 = refräng 1 + 61,98 s (nästan identisk kopia, korr 0,85). Refräng 1 och slutet: slagen (onset-toppar) tillsammans med whispers
// ordtider; SLUTET Å–ä–ö = tre slag mellan, "från A till Ö" ur ljudstyrkan i den tysta delen. Osäkrast: a1, kom, hela, alfabetet, vi, till.
const REFRANG1 = { a1: 37.66, till1: 38.22, o1: 39.33, a2: 39.89, till2: 40.44, o2: 41.56, kom: 42.1, enBokstav: 45.43, hela: 49.85, alfabetet: 50.96 };
const REFRANG2 = { a1: 99.64, till1: 100.2, o1: 101.31, a2: 101.87, till2: 102.42, o2: 103.54, kom: 104.08, enBokstav: 107.41, hela: 111.83, alfabetet: 112.94 };
const SLUTET = { a1: 116.23, ae1: 117.89, oe1: 119.55, a2: 121.21, ae2: 122.86, oe2: 124.52, nu: 125.06, har: 125.62, vi: 126.73, sjungit: 127.55, fran: 130.35, a: 131.0, till: 132.0, o: 133.2, braJobbat: 133.85 };
