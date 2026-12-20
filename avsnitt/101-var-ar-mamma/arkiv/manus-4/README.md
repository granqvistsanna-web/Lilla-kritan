# Manus 4 – arkiverat (Sanna 2026-12-20: "archive the old manus 4")

Avsnitt 101 byggs nu på [manus 5](../../manus-5.md) (`utkast-5/manus5.mjs`, filmen i `film/manus5-utkast-1*.mp4`).

Här ligger manus 4 och dess filmer:
- `manus-4.md`, `rost-4.txt`: manuset och Brages text.
- `film/utkast-5*.mp4`: utkast 5-filmerna (manus 3 och 4). `utkast-5-trekvart.mp4` är den sista, med ansiktena i trekvart mot kameran.
- `film/utkast-4*.mp4`: utkast 4.

Koden ligger kvar där den låg. Manus 5-filmen hämtar sina rörelser ur utkast 5:s tidslinje (manus 4), så `storyboard/rader-4.mjs`, `utkast-5/src/rader.rs` och Brages repliker i `assets/ljud/roster/var-ar-mamma-4/` behövs fortfarande.
`utkast-5/bygg-utkast5.sh` och `ljud.mjs` skriver till `film/` om de körs. Kör dem bara för att göra om manus 4-filmen.
