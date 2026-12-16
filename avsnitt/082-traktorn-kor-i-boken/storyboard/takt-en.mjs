// 082 på engelska (Tractor Song): Sannas engelska Suno-tagning (en/sang.m4a, 2026-12-15, 1:33, oförändrad) styr bilden.
// Den svenska scenen (takt.mjs, landet.js) är godkänd: med ?en räknas varje engelsk bildruta om till en svensk tid.
// Omgång 2 (Sanna 2026-12-16: "polish motion and match better to song, review pacing"):
// - Bilden går ALLTID i vanlig fart, ett svenskt slag per engelskt slag, med en hel slagförskjutning (D), så att gungningen,
//   dansen och hjulen ligger på den engelska sångens slag. Inga slowmotion- eller 1,6x-bitar längre.
// - Den svenska filmen hoppas framåt bara vid ett klipp (en ny kameravy på båda sidor om hoppet), aldrig mitt i en bild.
// - Det som sjungs flyttas till de engelska orden (EN_SV nedan, i svensk tid): kör-lutningarna och avgaspuffarna på
//   Go, go / vroom, vroom, morötterna på Load it up … big … small, backarna på Up and down, stora ögon på look, stopp på stop,
//   hurra på home och tre skutt på hop, hop, hop. Mellanspelet: hästen äter en tugga, sedan dansen (8 slag), sedan refräng 3.
// Båda tagningarna går i 95,7–95,8 slag per minut.
import { FORE, SLAG, SANG } from './takt.mjs';
export const SANG_EN = 92.8;
// slagen i den engelska tagningen (librosa, 95,7 per minut)
export const SLAG_EN = [0.3, 0.93, 1.58, 2.21, 2.83, 3.46, 4.11, 4.74, 5.36, 5.99, 6.62, 7.24, 7.89, 8.52, 9.15, 9.78, 10.43, 11.05, 11.68, 12.31, 12.93, 13.58, 14.21, 14.84, 15.44, 16.09, 16.72, 17.37, 18.0, 18.65, 19.27, 19.9, 20.5, 21.13, 21.78, 22.41, 23.03, 23.66, 24.31, 24.94, 25.57, 26.19, 26.82, 27.47, 28.1, 28.72, 29.35, 29.98, 30.63, 31.25, 31.88, 32.51, 33.16, 33.79, 34.41, 35.04, 35.67, 36.29, 36.94, 37.57, 38.2, 38.8, 39.45, 40.1, 40.7, 41.33, 41.98, 42.61, 43.24, 43.89, 44.51, 45.14, 45.77, 46.39, 47.02, 47.67, 48.3, 48.92, 49.53, 50.18, 50.78, 51.46, 52.08, 52.71, 53.36, 53.99, 54.61, 55.24, 55.87, 56.49, 57.12, 57.77, 58.4, 59.03, 59.65, 60.28, 60.91, 61.53, 62.18, 62.79, 63.44, 64.06, 64.69, 65.32, 65.97, 66.57, 67.22, 67.85, 68.48, 69.1, 69.75, 70.36, 70.98, 71.61, 72.26, 72.89, 73.51, 74.16, 74.79, 75.42, 76.02, 76.67, 77.3, 77.93, 78.55, 79.18, 79.81, 80.43, 81.06, 81.73, 82.41, 83.01, 83.66, 84.29, 84.92, 85.54, 86.19, 86.84, 87.47, 88.1, 88.72, 89.33, 89.93, 90.53, 91.07, 91.6];
// Orden i den engelska tagningen (s, whisper i korta fönster med texten som ledtråd, stämda mot sångens ansatser 2026-12-16)
export const ORD_EN = {
  kor: [[20.55, 21.15], [25.2, 26.2], [40.7, 41.35], [45.42, 46.4], [70.6, 71.62], [75.72, 76.66]],   // Go, go (tractor go)
  brum: [[23.0, 23.69], [27.9, 28.68], [43.0, 43.9], [48.1, 48.95], [73.35, 74.17], [78.4, 79.12]],   // vroom, vroom
  load: 9.86, big: 13.44, small: 14.66, hop: 14.98, ready: 17.5, upp: 30.52, krön: [30.9, 32.15], look: 32.69, see: 34.08, puddle: 35.94, splash: 37.24,
  watch: 37.54, hello: 50.5, carrot: 54.28, munch: [55.82, 56.42], yum: 57.1, lookAll: 58.14, got: 59.6, slowing: 81.38, stop: 84.44, now: 86.14, home: 87.22, hopp: [88.72, 89.33, 89.93],
};
const P = 0.627, tid = (B, b) => b <= 0 ? B[0] + b * P : b >= B.length - 1 ? B.at(-1) + (b - B.length + 1) * P : B[Math.floor(b)] + (b % 1) * (B[Math.floor(b) + 1] - B[Math.floor(b)]);
const slagNr = (B, s) => { if (s <= B[0]) return (s - B[0]) / P; const i = B.findLastIndex(a => a <= s); return i >= B.length - 1 ? i + (s - B.at(-1)) / P : i + (s - B[i]) / (B[i + 1] - B[i]); };
const en = t => slagNr(SLAG_EN, t), sv = s => slagNr(SLAG, s);   // sångtid → slag
// Delarna: [engelskt slag där delen börjar, D = svenskt slag − engelskt slag]. Varje gräns är ett klipp i den svenska filmen.
// (svenska kameravyer i landet.js: hoppa 10,85 · kor 16,1 · backe 32,9 · forare 37,5 · ser 40,1 · pol 44,6 · hel 48,3 · refrängen · hej 62,3 · mycket 71,05 · dans · hel3 · hoppa 109,4 · slut 119,4)
const DELAR = [
  [-2, -14],                                            // himlen, titeln, Fia och ner till släpet; Load it up = svenska "lasta" (slag 1)
  [23.0, sv(12.0) - en(ORD_EN.hop) - 0.6],              // klipp till 'hoppa' efter "small": hoppet upp i sätet på "Hop up high"
  [26.0, 0],                                            // klipp till 'kor': traktorn rullar på "Ready, steady", refräng 1 slag för slag som på svenska
  [47.5, 5],                                            // klipp till backen på "Up and down"
  [51.2, 8],                                            // klipp till föraren (stora ögon på "look")
  [53.4, 11],                                           // klipp till 'ser' på "see": pölen kommer in i bild
  [sv(44.6) - 14 + 0.03, 14],                           // klipp till pölen på "puddle", plask på "splash"
  [60.45, 16],                                          // klipp till 'hel' på "the tractor dash": fort
  [en(ORD_EN.kor[2][0] - 0.2) + 0.05, 20],              // refräng 2, klipp till 'kor' på "Go"
  [sv(62.3) - 20 - 0.01, 21],                           // klipp till 'hej' (hästen kikar fram), Hello horsey på vinken
  [sv(71.05) - 21 - 0.01, 22],                          // klipp till 'mycket' på "Look at all you've got"; skutten, hästen äter en tugga, kritringen in i dansen
];
// dansen i mellanspelet: kritringen in när första tuggan är klar, fyra slag armarna i tur och ordning, klipp på slaget till närbilden
// (+16 slag i den svenska dansen, så att mönstret fortsätter), fyra slag båda armarna uppe, kritringen ut strax före "Go"
export const SK0 = 77.75;                               // kritringen in (svensk tid), efter första tuggan (TAG 76,29 + tre tuggor)
const D0 = Math.ceil(sv(SK0 + 0.1)), DN = D0 - 22 + 4;  // dansens första slag; klippet till närbilden (engelskt slag)
DELAR.push([DN, 38]);                                    // refräng 3 och slutet, slag för slag
const SLUT_EN = en(ORD_EN.hopp[2]) + 0.55;               // efter tredje skuttet: klipp till vinken och slutringen
DELAR.push([SLUT_EN, sv(SANG + 0.9) - en(SANG_EN + 0.9)]);   // filmens slut = den svenska filmens slut (sången + 0,9 s), så att slutringen hinner sluta sig som på svenska
export const KNUTAR = [];
DELAR.forEach(([e, d], i) => { KNUTAR.push([e, e + d]); const n = DELAR[i + 1]?.[0] ?? e + 200; KNUTAR.push([n, n + d]); });
// engelsk filmtid → svensk filmtid
export function svTid(t) {
  const b = slagNr(SLAG_EN, t), i = Math.max(0, KNUTAR.findLastIndex(k => k[0] <= b)), [a, x] = KNUTAR[i], [c, y] = KNUTAR[Math.min(i + 1, KNUTAR.length - 1)];
  return tid(SLAG, c > a ? x + (y - x) * (b - a) / (c - a) : x + (b - a)) + FORE;
}
// svensk filmtid → engelsk filmtid, null om den delen hoppas över (för ljuden)
export function enTid(t) {
  const b = slagNr(SLAG, t - FORE);
  for (let i = 0; i < KNUTAR.length - 1; i++) { const [a, x] = KNUTAR[i], [c, y] = KNUTAR[i + 1]; if (c > a && b >= x && b < y) return tid(SLAG_EN, a + (c - a) * (b - x) / (y - x)); }
  return null;
}
const S = t => svTid(t) - FORE, Sb = b => S(tid(SLAG_EN, b));   // engelsk sångtid / engelskt slag → svensk sångtid
// Det som flyttas till de engelska orden, i svensk sångtid (landet.js byter ut de svenska värdena med ?en)
export const EN_SV = {
  kor: ORD_EN.kor.map(p => p.map(S)), brum: ORD_EN.brum.map(p => p.map(S)), titta: S(ORD_EN.look), stopp: S(ORD_EN.stop),
  // morötterna landar (index som LAST i landet.js: 3 = den stora på "big", 5 = den minsta på "small")
  LAST: [15.2, 18.0, 16.6, 20.8, 19.4, 22.4].map(Sb),
  KRON: ORD_EN.krön.map(S),                                                  // backarnas krön under traktorn
  SK0, SK1: Sb(109.6), DANSN: Sb(DN) - 0.02, DANS0: SK0 + 0.1,              // kritringen ut på slag 109,6, strax före "Go"
  KOR3: S(ORD_EN.kor[4][0]) + 0.9,                                           // traktorn har full fart en bit in i refräng 3
  SAKTA: S(ORD_EN.slowing - 0.15),
  HURRA: [S(ORD_EN.now - 0.1), S(ORD_EN.hopp[0] - 0.85)], HOPP3: [S(ORD_EN.hopp[0] - 0.78), S(ORD_EN.hopp[0])], JUBEL: [S(ORD_EN.hopp[0]), S(ORD_EN.hopp[2])],
};
