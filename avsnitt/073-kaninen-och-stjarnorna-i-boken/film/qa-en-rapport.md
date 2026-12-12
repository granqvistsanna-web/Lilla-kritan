# QA – avsnitt-073-en.mp4 (The Stars in the Book, engelska)

Granskat 2026-12-12. Scenen är slutrenderad i molnet (20 bitar, run 48976052711) och ihopsatt med `film/satt-ihop.sh --en` (boken + engelska prenumerera-kortet). Den svenska filmen och de svenska raderna är orörda (`RADER` jämförda före och efter: identiska).

**Klar för granskning: ja.** Svenska 073 är själv i granskning: får den en fix ska den engelska få samma fix (rader.mjs/boken.js är gemensamma, så de flesta fixar följer med när scenen renderas om med `--en`).

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 3:32 (rad 28d) | Fågelns pip (`fagel-pip-1`) slutar 0,15 s in i "A nest!". Samma som i svenska (pipet 1,5 s in, repliken 1,7 s in). | notering |
| 4:41 (rad 36) | Fågelns pip ligger på "little bird". Avsiktligt, som i svenska ("fågeln"). | notering |
| 3:47 (rad 29) | Kaninens brr slutar 0,53 s före "Oh! The snow is too cold…" (filen har 0,27 s tystnad i slutet, så pausen är 0,8 s som i svenska). | notering |

## 1. qa-film.sh

- Längd 300,4 s (5:00), I −14,1 LUFS, topp −0,6 dBFS.
- svart: 4:53,4–4:53,8 (före prenumerera-kortet) och slutet.
- fryst, tyst, färgomfång, boil kod, krita kod, röst rader och filer, röst tvärt vid klipp (21 klipp): tomma. Boil film median 0,4 px/s.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 46 repliker i `en/rost.txt` finns i filmen, i rätt ordning. Dubbletterna i den långa transkriptionen ("little bunny, if you hop", "a bird", "a squirrel") är whisper-fel: kortklipp hör varje replik en gång.
- Djurljuden är engelska: kaninens `kanin-hej-4`, ekorrens `kanin-ny-hej-2` ("Hi!") och `kanin-hejda-2` ("bye-bye") ur `-en`-mapparna (uppslag.js `LJUD_EN`). Övriga ljud är ordlösa (mm-hmm, fniss, brr, yippee).
- Shanny: eleven_v4, en fil per replik (`verktyg/eleven-repliker.py`), whisper hör manus i alla 46.

## 3. Tempo och ordtider

- 0,6 s extra paus efter varje replik (`PAUS_EN`), gisspauserna oförändrade (3,0 s, spåren 3,6 s).
- Ordtiderna mätta om på Shannys filer (`ORD` med EN i `storyboard/rader.mjs`): stjärna 2 och 3 tänds på "twinkle" (kontrollerat i bild: 3,0 s in i rad 16), hoppen på "hop", räkningen på "one, two, three", kritan ritar klart före "What's it going to be?" och "Can you guess?", fågeln och ekorren blundar på "Good night". Tindra-, knarr- och glimtljuden följer samma tider.
- Inget djurljud ligger under en replik utom de två ovan.

## 4. Bild

- Kontaktark och täta bilder (6/s) runt stjärnans teckning, täcket, boet och ekorren i hålet: inget går genom något, kritan väntar och svajar efter teckningen, fågeln och ekorren sover.
- Boken är introt, rösten börjar vid 0:00. Engelska prenumerera-kortet sist.

## 5. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska, korta utrop, inga djurnamn ("little bunny", "little bird", "squirrel"), inget "What can it be?", inga "babies", ingen [excited]/[softly]/[gently].
- Kapitlen i `en/youtube.md` är radernas starttider i den engelska scenen och stämmer med whisper på filmen.
- Miniatyr saknas än.
