// Tiderna inne i replikerna i 051 (receptändring 3, 2026-12-05), svenska och engelska, i s från replikens start.
// Läses av scenen (scener/julsovrummet/index.html) och av bygg-en.mjs. Mät om om en tagning byts.
//   pa:      strumpan landar på foten på "på!"/"on!" (51, 52), glitter och fniss följer
//   pa25:    glittret när halsduken sitter, på "på!"/"there!" (25); pa31: glittret när luvan sitter (31)
//   hurra:   skuttet på "Hurra!"/"Hooray!" (16)
//   elefant: elefanten poppar upp på "En elefant!"/"An elephant!" (37); lyft: locket börjar lyftas (37)
//   kanse:   kameran glider till krukan på "Kan du se …"/"Can you see …" (29), ca 0,5 s före frågan
//   gj:      skuttet efter "Hej då, leoparden!"/"Bye-bye, little leopard!" (41)
//   djuren:  skuttet på "alla djuren"/"all the animals" (44)
export const ORD = {
  sv: { pa: { 51: 1.65, 52: 1.75 }, pa25: 2.02, pa31: 2.1, hurra: 3.72, elefant: 2.45, lyft: 0.9, kanse: 1.2, gj: 1.34, djuren: 1.7 },
  // Shanny 2026-12-05, whisper -ml 1 (ordens början, 0,1 s tidigare eftersom whisper hamnar sent): "on" 1,56 / 1,34 s in i 51 / 52,
  // "there" 1,74 (25), "on" 1,90 (31), "Hooray" 2,30 (16), "an elephant" 1,96 och "open it" 0,63 (37), "Can you see" 1,76 (29),
  // "leopard" slutar 1,5 (41), "all the animals" 1,55 (44)
  en: { pa: { 51: 1.5, 52: 1.28 }, pa25: 1.65, pa31: 1.8, hurra: 2.2, elefant: 2.0, lyft: 0.7, kanse: 1.25, gj: 1.55, djuren: 1.5 },
};
