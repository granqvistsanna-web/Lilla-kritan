# Valen v2 – prompter (ABC V, 2026-12-06)

Google Flow, Nano Banana, 0 krediter. Tagningarna i `premium/original/`.

1. **Första bilden, ansiktslös** (projekt `lk-abc-uvw`, Sanna valde tagning 3): prompten står i `produktion/youtube/alfabet/abc-v-recept-3/manus.md`. Kopia: `original/vilma-faceless.jpg` → `vilma-faceless.png`.
2. **Bara kroppen** (projekt `lk-abc-uvw-rigg`, bild 1 = vilma-faceless.jpg; tagning 1 vald, `-b` är tagning 2), 1 % skiljer mot faceless:

```prompt
Edit Image 1. Keep the whale's round blue egg-shaped body EXACTLY the same: same shape, position and size in the frame, same small blowhole on top, same pale blue striped tummy, same tail fluke at the bottom that it stands on, same flat blue crayon texture, same thick clean white sticker border, same pure white background. ONLY change: remove both side fins. Close the outline with the same smooth egg curve and continue the same blue crayon texture and white sticker border seamlessly where the fins were. KEEP the tail fluke. No other changes, no shadow, no text.
```

**Delar:** `delar.py --egen-kant --oron-svans` gav bara fenorna. Fenorna är ritade om (`skript/armar_uvw.py vilma 330,330 38 26 85 32`: rot r 38, spets r 26, 85 px, 32° under vågrätt), magen lyft med `flackar.py` (följer ansiktet 40 %), kanten 10 px i `cut/` och 6,5 px i `cut-tunn/`, `-klapp` med `klapparm.py`. Ingen sovbild: i testfilmen lägger sig valen på sidan (`ROR.lagga`).
