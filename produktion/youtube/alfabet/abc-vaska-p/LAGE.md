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


## Malins röst inlagd 2026-12-28

- Sex tagningar inspelade (`produktion/ljud-original/roster/alfabet/abc-vaska-p/`), delade till `assets/ljud/roster/alfabet/abc-vaska-p/`, varje fil −3 dBFS. Whisper hör manuset i alla filer; ingen har lyssnat. Snittet mellan replik 05 och 06 i tagning 1 hamnade fel (*Bokstaven* | *Pe*) och är omklippt för hand vid tystnaden.
- Rösten ligger i filmen genom motorns nya krok `rost` (`../abc-vaska/MOTORN-KLAR.md`), textremsan är borta och ljudet dubblas inte längre. Tider flyttade och slag förlängda där rösten inte fick plats (`python3 motor/rost-tider.py p` från `../abc-vaska/` visar läget).
- Ny förhandsvisning `../abc-vaska/p/film/abc-vaska-p-rost-snabb.mp4` (4:39), `qa-film.sh` utan anmärkning, upplagd som `ABC-p4` under Att granska. Den förra ligger i `film/aldre/`.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan framme) kommer med 0,1–0,5 s paus, under 0,6 s. De följer motorns takt (1,2 s mellan sakerna), som inte får ändras utan att säga till. Ljudet ligger på ca −20 LUFS. Slutrendering i full upplösning är inte gjord. Inte committat.

- 29/12: älgens stämningsljud inlagda (motorns krok `algljud`), ny förhandsvisning `abc-vaska-p-rost-snabb-2.mp4`, samma längd, `qa-film.sh` utan anmärkning, upplagd som `ABC-p4`. Den förra (bara röst) ligger i `film/aldre/`. Ingen människa har lyssnat på Malins röst. Inte committat.
- 29/12, senare: **snabbare version med mer att gissa**, `abc-vaska-p-rost-snabb-3.mp4` (4:16, förr 4:38), upplagd som `ABC-p4` under Att granska. Vad som ändrats står sist i `manus.md`. Provet för de andra bokstäverna (`../abc-vaska-genomgang-2026-12-29.md`). Motorn: slag får strykas och siluetterna kan döljas (`../abc-vaska/MOTORN-KLAR.md`), B är lika 18 av 18. Inget nytt inspelat. Ingen har lyssnat på ljudet. Inte committat.
