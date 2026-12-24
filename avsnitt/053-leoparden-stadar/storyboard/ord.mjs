// Tiderna inne i replikerna i 053 (receptändring 3, 2026-12-04), svenska och engelska. Läses av scenen (scener/sovrummet/index.html)
// och av bygg-en.mjs. Mät om med whisper om en tagning byts.
//   plopp: s före replikens slut (LN, med den engelska pausen) där "plopp!"/"plop!" sägs i 31, 34, 39: klossen sjunker ner, plopp + klonk + glitter
//   oj:    s in i 35 där "Oj!"/"Oh!" sägs: närbild, tassen till huvudet
//   glimt: s in i rad 29 (41 börjar 0,3 s in) där hålen glimtar på "Cirkeln, fyrkanten, trekanten"/"Circle, square, triangle"
export const ORD = {
  sv: { plopp: { 31: 0.45, 34: 0.45, 39: 0.45 }, oj: 2.99, glimt: [0.6, 1.5, 2.4] },   // 2,99 = halva 35 (5,98 s), som scenen räknade förut
  // Shanny 2026-12-04, ordens början ur energin per 25 ms (whisper -ml 1 hamnade 0,1–0,3 s för sent): plop 2,43 / 2,33 / 2,25 s in i
  // 31 / 34 / 39 (längd 2,93 / 2,84 / 2,72 + pausen 0,6), "Oh!" 1,88 s in i 35, circle / square / triangle 0,08 / 0,78 / 1,55 s in i 41
  // (glimten 0,15 s efter ordets början, som på svenska)
  en: { plopp: { 31: 1.10, 34: 1.11, 39: 1.07 }, oj: 1.88, glimt: [0.53, 1.23, 2.0] },
  // polska (Julia, 2026-12-24): pyk (31/34/39, Pyk 1,88 / 1,62 / 2,03 s in), "Och," 1,41 s in i 35, Kółko / kwadrat / trójkąt
  // 0,07 / 0,72 / 1,97 s in i 41 (glimten 0,15 s efter ordets början + radens 0,3)
  pl: { plopp: { 31: 1.03, 34: 1.04, 39: 1.04 }, oj: 1.41, glimt: [0.52, 1.17, 2.42] },
  // tyska: inte mätt än. Byt gettern mot { plopp, oj, glimt } när rösten finns (whisper -ml 1 + silencedetect)
  get de() { throw new Error('053: tyska ordtider saknas i storyboard/ord.mjs (ORD.de)'); },
};
