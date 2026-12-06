// Ordtider inne i Shannys repliker (s från replikens start), whisper -ml 1 och silencedetect på assets/ljud/roster/grisen-matar-faglarna-en/
// (2026-12-06). Läses av rader.mjs (EN=1); tiderna hamnar som ljudens tider i scener/snogarden/rader-en.json, där scenen läser dem (lo).
export const ORD = {
  9: [0.05, 0.34, 0.61],        // "Peck, peck, peck" (picken)
  19: [0.05, 1.37, 2.55],       // "One bird… two birds… three birds!" (fåglarna flyger upp till kärven)
  30: { peck: 1.05 },           // "Shake, shake… peck!"
  31: { peck: 1.21 },
  35: { peck: 1.56 },
  41: [2.04, 2.32, 2.58],       // "Tweet, tweet, tweet!" (fåglarna pipar en i taget)
  42: [0.04, 0.84, 1.76],       // "One… two… three!" (fåglarna sätter sig på grisen)
};
