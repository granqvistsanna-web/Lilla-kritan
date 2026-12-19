# 102 Tittut i skogen i fframes (grind 6)

Animatiken (grind 5) är godkänd (Sanna 2026-12-19) och stannar i three.js (`storyboard/`). Filmen byggs här i Rust, med
`produktion/fframes-bok` (crate `kritan`) och receptet i `format/fframes.md`.

## Data
- `data/scen.glb`, `scen.json`: skogen och fågeln, exporterade ur `scener/skogen/index.html` (samma `storyboard/skog.js` som storyboarden):
  `node produktion/fframes-bok/exportera-scen.mjs avsnitt/102-tittut-i-skogen/scener/skogen avsnitt/102-tittut-i-skogen/fframes/data`
- `data/rader.json`: raderna (start, längd, Malin, ljud, `kam`, `lage` = radens `s`), skrivs av `storyboard/bygg.mjs`.

## Steg
1. ✅ Skogen som GLB, träden vajar (`skog.rs`), kameran per rad: vyerna och de åtta rörelserna (`kamera.rs`).
2. ✅ Fågeln per rad (ur GLB:n, `lage.f`).
3. ✅ Lammet: `kritan::ludde` (riggen portad med riggprov), kortet i skogen, uttryck och pose per rad, paraplyet i tassen.
4. Rörelserna mellan raderna: lammet kikar fram och gömmer sig, fågeln flyger, stammen vickar, kameran glider (som 099:s `rorelser.rs`).
5. Regnet, paraplyet, regnbågen (kritan ritar bågen), titeln, räknesiffrorna, glimtarna, kritringen i slutet.
6. Ljudet ur raderna (Malin, effekter, skogsljud), gradering passad mot storyboarden (`prov/passa.py`).
7. QA: `--kontroll`-motsvarigheten, täta bilder runt varje kontakt, molnrender.
