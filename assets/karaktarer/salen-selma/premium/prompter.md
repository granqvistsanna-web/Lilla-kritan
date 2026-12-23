# Sälen v2 – prompter och metod (ABC S, 2026-12-22)

1. **Bilden, ansiktslös** (Google Flow, Nano Banana, 0 krediter, projekt `lk-abc-rst`, Sanna valde säl 3 den 2026-12-06): prompten står i `produktion/youtube/alfabet/abc-s-recept-3/manus.md`. Kopia: `original/selma-faceless.jpg`.
2. **Bara kroppen:** ingen ny Flow-bild behövdes. Framfenorna är bortklippta längs kroppens egen kontur i `skript/delar_selma.py` (resten högst 1,2 px), och bakfenorna sitter kvar på kroppen som fötter.

**Delar:** `skript/delar_selma.py` (skala 1,17, topp 185, fötter 932, mitten 512). Framfenorna är ritade med valens `skript/armar_uvw.py` (`selma 400,250 40 28 84 44`: rot r 40, spets r 28, 84 px, 44° under vågrätt), magen och nosfläcken lyfta från kroppen, kanten 10 px i `cut/` och 6,5 px i `cut-tunn/`, `-klapp` med `klapparm.py`. Konturen för kritan: `cut-tunn/selma-faceless-kontur.json`.

Det äldre urklippet `salen-faceless.png` har vita hål i magen och används inte.
