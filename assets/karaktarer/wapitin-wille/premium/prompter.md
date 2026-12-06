# Wapitin v2 – prompter (ABC W, 2026-12-06)

Google Flow, Nano Banana, 0 krediter. Tagningarna i `premium/original/`.

1. **Första bilden, ansiktslös** (projekt `lk-abc-uvw`, Sanna valde tagning 3): prompten står i `produktion/youtube/alfabet/abc-w-recept-3/manus.md`. Kopia: `original/wille-faceless.jpg` → `wille-faceless.png`.
2. **Bara kroppen** (projekt `lk-abc-uvw-rigg`, bild 1 = wille-faceless.jpg; tagning 1 vald, `-b` är tagning 2):

```prompt
Edit Image 1. Keep the deer's round brown egg-shaped body EXACTLY the same: same shape, position and size in the frame, same cream muzzle oval, same cream tummy, same two tan antlers on top of the head, same flat brown crayon texture, same thick clean white sticker border, same pure white background. ONLY change: remove both ears, both arms, both legs with their hooves and the small tail. Close the outline with the same smooth egg curve and continue the same brown crayon texture and white sticker border seamlessly where they were. KEEP the antlers, the muzzle and the tummy. No other changes, no shadow, no text.
```

**Delar:** `delar.py --egen-kant --oron-svans` (öron, armar, ben, svans), `langre_rot.py` på öron, svans och ben (80 px), armarna ritade korta stumpar (`../valen-vilma/premium/skript/armar_uvw.py wille 300,420 24 28 62 50`), mulen och magen lyfta med `flackar.py`, kanten 10 px i `cut/` och 6,5 px i `cut-tunn/`, `-klapp` med `klapparm.py`. Hornen sitter på kroppen. Ingen sovbild: i testfilmen lägger sig wapitin på sidan (`ROR.lagga`).
