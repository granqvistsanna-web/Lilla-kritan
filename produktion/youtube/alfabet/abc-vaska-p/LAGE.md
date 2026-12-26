# ABC väska P – läget

Uppdaterat 2026-12-26 ca 04.10. **Förhandsvisningen är klar och ligger under *Att granska* som `ABC-p4`** (4:37, textremsa, ingen röst). Inget är committat.

## Klart

- Manus 2, `rost.txt` (60 repliker, 1 714 tecken), `att-lasa.md`. Inget inspelat, inget i kön. Sanna har inte läst dem.
- Bilderna valda och urklippta (`bilder.md`), rekvisitatexter, rader i `rekvisita/README.md` och planen.
- Scenen i `../abc-vaska/p/`: `src/film.rs`, `bilder.py`, film i `film/abc-vaska-p-snabb.mp4`. Avvikelserna från manuset står sist i `manus.md`.
- `qa-film.sh` på första filmen: raderna tomma. En oberoende granskning, 12 fynd, 11 rättade och kollade i täta bilder. På den rättade filmen är bara svart, fryst och tyst mätt om.

## Kvar

1. Sannas synpunkter på `ABC-p4`, om hon har några. Rösten: **Sanna godkände inspelningen 26/12 (*"Ja, spela in"*):** ligger i `alla.py`, spelas in 28/12 av kl. 16.30-körningen (den kör hela kön), en gång var, omtagningar kräver ett nytt ja.
2. Ingen har lyssnat på ljudet, inte heller på de två nya: `popcorn-1` och `ugnslucka-1`.
3. Pulkan är liten i helbilden (`h1`). Storleken sätts i motorn (`kortet` i `scen.rs`, högst 300 px bred), så den är inte ändrad här.
4. `klonk` är CC BY (jorickhoofd): ska med i YouTube-texten.

## Bygga om

I `../abc-vaska/p/`: `cargo build --release`, sedan `bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-p-snabb.mp4`. `CARGO_INCREMENTAL=0`, en rendering åt gången.
