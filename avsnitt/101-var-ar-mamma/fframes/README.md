# 101 Var är mamma? – utkast 4 i 3D (fframes)

Påbörjad 2026-12-20 (Sanna: *"recreate 101 with 3d characters"*, *"we need 3d tree and 3d stone, and more clean bg and less grass fg"*).
Utgår från familjens videoprov (`produktion/meshy-prov/da1-syskon-bla/fframes`, kopierad 20/12 kl. 08: 3D-konturen med konturdjup).
Fixar som görs där senare måste föras över hit för hand.

- **Figurerna:** hjälten, mamman, det gula och det blå syskonet och triceratopsen ur sina godkända riggar (stegosaurusen och den gröna långhalsen är inte med i 101).
- **Trädet:** rund lövkrona av klungor (mörkast nederst) på en stam, Sculta `produktion/sculta/da1-trad/` (`python3 bygg.py`, sedan `npx -y sculta-3d eval --strict --scene --out trad.glb trad.sculta`). 6,5 m högt, kronan från ca 3,6 m, så att mamman (2,57) når den.
- **Stenarna:** liten (0,36 m hög) och stor (0,74 m, 2,2 m bred), lila-grå som i Mat i trädet, `produktion/sculta/da1-sten/`.
- **2D-utseende på sakerna** (Sanna 20/12: *"more 2d look for tree"*, *"texture?"*): färgen olyst × kritkornet (`modeller/kritkorn.png`, sömlöst, `produktion/sculta/da1-krita/korn.py`, ljust 0,86–1, fina kritdrag och papperstand som i dinornas målade textur), ljuset ur en egen sakmask (sol uppe till vänster bakom) genom samma `#toon` som figurerna, så att det blir platta ljusband. Tjockare konturskal (3 cm) i sakens ton, mjuk skuggpöl, svarta i ID-bilden så att de skymmer ansikten bakom sig. Modellerna har UV (`unwrap()`).
- **Bakgrunden:** `media/ang.jpg` = Flow-förslag 1 (Nano Banana 2.1, 0 krediter, gamla ängen och den enkla ängen som referens): öppen äng utan gräs i förgrunden, Vattenfallsberget med bäcken kvar. Förslagen: `bakgrund-forslag-1..3.jpg`.
- Provbild: `varlden-prov.jpg` (familjens provkoreografi, inte 101:s scener än).

```bash
cargo build --release
../../../target-rust/release/var-ar-mamma101 frame 16s -o stills
```

Nästa steg: manus 2 (46 rader, `../manus-2.md`, tiderna i `../storyboard/rader-2.mjs`, rösten i `assets/ljud/roster/var-ar-mamma-2/`) scen för scen, med kameran som rör sig.
Öppen fråga: handlingen behöver högt gräs (rad 15–16, 23, 32–33: dinon ser inte över gräset, stenen så att den ser). Förslag: ett band med höga ormbunkar i 3D *bakom* dinon, inget i förgrunden.
