// Ordtider inne i Shannys repliker (s från replikens start), whisper -ml 1 på assets/ljud/roster/hunden-gar-pa-pottan-en/ (2026-12-06).
// Läses av rader.mjs (EN=1) och följer med i scener/rader-en.json, där scenen läser 21, 39 och 42.
export const ORD = {
  9: [1.8, 2.35],          // "…water. Gulp, gulp… all gone!" (klunkarna)
  13: [0.08, 0.62],        // "Gulp, gulp… all gone!"
  16: [0.1, 0.92],
  21: { oj: 2.6 },         // "There's no potty!" (förvånat ansikte, kameran in)
  39: { plopp: 1.75 },     // "…plop!" (lappen släpps)
  42: { kran: 1.62 },      // "Water on!" (kranen)
  45: { plask: 2.95 },     // första "Scrub" efter "nose" (plasket)
};
