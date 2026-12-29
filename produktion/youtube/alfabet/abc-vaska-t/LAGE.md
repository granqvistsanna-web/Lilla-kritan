# Läge: ABC väska T

Uppdaterat 2026-12-26 kl. 04.45. **Förhandsvisningen ligger under Att granska som `ABC-t4`** (4:40, textremsa i stället för röst).

## Klart
- **Texten:** manus 3 med charmpasset, `rost.txt` (64 repliker, 1 726 tecken), `att-lasa.md`, `inspelning.md`.
- **Bilderna:** sju Flow-bilder valda (`bilder.md`), urklippta, med rekvisitafiler och rader i README.
- **Ljuden:** nio nya filer (`gor-ljud.py`), med rader i README.
- **Scenen:** `../abc-vaska/t/` på motorn. `qa-film.sh` hittar inget. En oberoende granskning är gjord, och felen är rättade: tutan (egen arm, rund mun, runda kinder, sänks så att ansiktet syns), nysningen, närbild på T:et, sakerna syns i väskan från sidan, bladen följer med ut.

- **T, tröjan (Sannas *"polish tröja animation and improve"* vid 1:12), 27/12:** rörelsen omgjord i `../abc-vaska/t/src/film.rs`: ärmar och mage böjs som tyg, älgen kastar av sig tröjan (6,42 s in i 2x), fångar den på hoven (7,06 s) och kastar den i väskan. Ny film `../abc-vaska/t/film/abc-vaska-t-snabb-2.mp4`, uppladdad som `ABC-t4`, punkten avbockad, `qa-film.sh` utan anmärkning. Före/efter: `../abc-vaska/t/troja-fore-efter.jpg`. Repliker och tider är orörda. Fallet uppifrån i väskbilden (2h) ritas av motorn och är som förut. Inte committat.

## Inte gjort eller inte kontrollerat
- Rösten är inte inspelad. Pauserna får mätas om när Malins tider finns.
- Ingen har lyssnat på ljuden, varken effekterna eller mixen.
- Sanna har inte sett bilderna eller filmen.
- Inget är committat.
- Skuggan ligger över orden under sakerna i väskan uppifrån (tröja, tåg, tuta). Det görs av motorn, så det är inte rört här.

## Nästa steg
1. Sannas synpunkter på `ABC-t4`.
2. Malin, med klartecken: `inspelning.md`.
3. Tiderna in i `src/film.rs`, slutrendering.


## Malins röst inlagd 2026-12-28

- Sex tagningar inspelade (`produktion/ljud-original/roster/alfabet/abc-vaska-t/`), delade till `assets/ljud/roster/alfabet/abc-vaska-t/`, varje fil −3 dBFS. Whisper hör manuset i alla filer; ingen har lyssnat.
- Rösten ligger i filmen genom motorns nya krok `rost` (`../abc-vaska/MOTORN-KLAR.md`), textremsan är borta och ljudet dubblas inte längre. Tider flyttade och slag förlängda där rösten inte fick plats (`python3 motor/rost-tider.py t` från `../abc-vaska/` visar läget).
- Ny förhandsvisning `../abc-vaska/t/film/abc-vaska-t-rost-snabb.mp4` (4:43), `qa-film.sh` utan anmärkning, upplagd som `ABC-t4` under Att granska. Den förra ligger i `film/aldre/`.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan framme) kommer med 0,1–0,5 s paus, under 0,6 s. De följer motorns takt (1,2 s mellan sakerna), som inte får ändras utan att säga till. Ljudet ligger på ca −20 LUFS. Slutrendering i full upplösning är inte gjord. Inte committat.

- 29/12: älgens stämningsljud inlagda (motorns krok `algljud`), ny förhandsvisning `abc-vaska-t-rost-snabb-2.mp4`, samma längd, `qa-film.sh` utan anmärkning, upplagd som `ABC-t4`. Den förra (bara röst) ligger i `film/aldre/`. Ingen människa har lyssnat på Malins röst. Inte committat.
