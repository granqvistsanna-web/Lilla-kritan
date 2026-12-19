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
4. ✅ Rörelserna mellan raderna (`rorelser.rs`): lammet glider, skuttar, går och smyger från förra radens slut, fågeln flyger och hoppar,
   träden vickar på pop och pip, ljuden styr fniss och nickar, rad 01 åker ner i rad 02:s kranåkning utan att stanna.
   Himlen har en svag lodrät övergång (Sanna 19/12), skog.js HIMMEL_GRAD och `ram` i video.rs.
5. ✅ Regnet, paraplyet, regnbågen, titeln, siffrorna, glimtarna och kritringen (`ovan.rs`): regnet faller och är torrt under
   paraplyets duk (`ludde::sak_punkt`), droppen landar på nosen i rad 14, kritan ritar konturen med spetsen i linjens ände (rad 16),
   paraplyet fylls inifrån (`Sak::fyll`, rad 17), kritan ritar regnbågen band för band (under 3D-bilden, så den syns bara i himlen),
   siffrorna 1–3 som klistermärken och glimtar på de räknade träden (rad 09), titeln (exporterad med skogen, bokstäverna växer fram),
   kritringen runt lammets ansikte (rad 31, `bild::kritiris`).
6. ✅ Ljudet (`ljud_lista` i video.rs) som i den godkända animatiken: Malin 1,0, effekterna jämnade till topp −6 dBFS gånger radens
   volym (`data/nivaer.json`, mäts en gång), skogen i slinga från 2 s. Scenfilmen ligger på ca −18 LUFS; den färdiga filmen
   lyfts till −14,4 med `verktyg/jamna-ljud.sh` (som 099). Graderingen passades i steg 1 (`passa.py`).
7. QA: `--kontroll`-motsvarigheten, täta bilder runt varje kontakt, molnrender.
