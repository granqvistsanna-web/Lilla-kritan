# Läge: ABC väska T

Uppdaterat 2026-12-29. **Förhandsvisningen `abc-vaska-t-rost-snabb-4.mp4` ligger under Att granska som `ABC-t4`** (4:46 med prenumerera-kortet). Sannas sex anteckningar från 29/12 är åtgärdade, se sist i filen. Det som står direkt här under är läget före dem.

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

## Sannas sex anteckningar, 29/12

- **Tulpanen (0:45):** greppet flyttat från bladen till stjälkens bas, både i höjd hand (`1c`–`1g`) och framför magen (`1x`). Handläget mätt om med `motor/mat-hand.py`. Granskat i täta bilder, 6 per sekund.
- **Älgen hälsar:** stor vink, litet skutt och `alg-hej-1` efter *"Hej, älgen!"*, stolt blick mot hatten och `alg-hihi-1` efter *"Vart ska älgen?"*, hej-ljudet igen i `h2`. Också ljud i `a4`, `4q` och `f1`. Inget ligger över Malins röst (mätt på tiderna).
- **Gissningar (2:10):** fyra på fyra sätt: ärmen i kanten (`2y`, nytt slag), ljudet och röken (`4q`, `4b`), siluetten (`5q`) och ärmen ur väskan (`f1`). Struket: tre bokstavsfrågor eller påståenden och uppräkningen i `f1`, så längden är 4:39 utan kortet mot 4:42 förut. `4r` är borta.
- **"Bak och fram" (3:00):** ändrat i `rost.txt`, `manus.md`, `att-lasa.md`, `inspelning.md` och scenen. Repliken är inspelad 29/12 kl. 14.19 (Sannas *"Ja, spela in"*): `tagning-7.mp3`, 90 tecken med grannreplikerna 31 och 33 som sammanhang, bara rad 32 används. Whisper hör *"Men den är ju bak och fram!"*, inga grannar och inget avklippt ord. Den gamla `32-men-den-ar-ju-bakfram.m4a` ligger kvar i röstmappen men används inte.
- **Övergången (3:35):** regnbågsövergången in i kalaset, och den tomma stunden före kortad.
- **Slutet (4:42):** kritiris och prenumerera-kortet. Kommandot, från `../abc-vaska/`: `bash ../../../../verktyg/rendera-plats.sh bash avslut.sh t <film.mp4> --mitt 660,610`.
- **Motorn (delad):** `f1` får vara något annat än uppräkningen (`raknar()`). `jamfor.py`: 18 av 18 lika.

**Inte gjort eller kontrollerat:** ingen människa har lyssnat, varken på rösten, älgljuden, tuffandet i gissningen eller mixen. Slutrendering i full upplösning är inte gjord. Inte committat.

- 29/12 eftermiddag: hela filmen omrenderad med den nya repliken, `abc-vaska-t-rost-snabb-4.mp4` (4:46), `qa-film.sh` utan anmärkning, upplagd som `ABC-t4`. Inga tider ändrade. Den förra (textremsa) ligger i `film/aldre/`.
