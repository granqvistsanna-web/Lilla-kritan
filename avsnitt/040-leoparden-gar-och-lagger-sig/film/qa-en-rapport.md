# QA – avsnitt-040-en.mp4 (Christmas Bedtime with the Leopard, engelska)

**Ladda upp på nytt: ja.** Filmen är uppladdad och schemalagd (7 dec 09:00, https://youtu.be/fZjfybrk-eo) och har ändrats efter granskningen: byt videofilen i YouTube Studio före premiären. Titel, beskrivning, kapitel och miniatyr gäller oförändrat.

Granskat 2026-12-05/06, molnrenderingen från 5 dec. Fixen är gjord och inlagd i filmen 2026-12-05 23:31 (gamla filmen i `film/aldre/avsnitt-040-en-fore-stjarnor.mp4`).

**Klar att ladda upp: ja.** Det enda som behövde fixas (gnistorna vid räkningen av stjärnorna) är fixat. Resten är noteringar.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:22–1:27 | "Look, stars! One, two, three!": gnistorna vid varje räkneord var små (skala 0,5) och låg bredvid stjärnorna på pyjamasen, så det syntes inte vad som räknades. **Fixat:** gnistorna sitter nu på de tre stjärnorna, en per räkneord, och är större (skala 1,2), `scener/kvall/index.html` rad 11. Biten 76,9–82,6 s i scenen renderades om lokalt i full kvalitet och lades in i filmen (82,1 s i filmen). Inga skarvar syns. | bör fixas → fixat |
| hela | Ljudnivån är −15,2 LUFS, lite under målet −14 (039: −14,7, 057: −14,3). True peak −1,9 dBFS. Hörs inte som fel, men filmen är något tystare än grannarna. | notering |
| 3:16–3:24 | Längsta pausen mellan två repliker, 8,1 s: kritan ritar stjärnan efter "Look! The crayon is drawing something!". Avsiktlig ritpaus, kritljud och gnistor hela vägen. | notering |
| 4:08–4:15 | 6,9 s mellan "Night-night, little leopard! …" och "Sweet dreams! See you soon!": leoparden somnar. Lugnt och avsiktligt. | notering |

## 1. qa-film.sh

- Längd 270,0 s (4:30), I −15,2 LUFS, true peak −1,9 dBFS.
- svart: 4:22,0–4:23,4 (kritirisen + svart före prenumerera-kortet) och 4:29,3–4:30,0 (slutet). Båda avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod (2 filer), krita kod, röst rader, röst filer, boil film (median 2,3 px/s), röst tvärt vid klipp (19 klipp): alla tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 48 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text. Inga saknas, inga är extra.
- Inga svenska ord eller ljud. Whisper hör "pause in the water" för "paws in the water" (homofon, rätt tagning) och skriver inte ut blåset "Whoo!" (det är ett andetag, inget ord).
- Inget är avklippt i början eller slutet av en replik.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är över 0,6 s överallt (mätt ur `scener/kvall/rader-en.json` och röstfilernas längd).
- Pauser över 4 s finns vid ritintrot, "Pajamas … Where's the leopard?", "Do you like stars?" (barnets svarspaus), sänggåendet, stjärnritningen och slutet. Alla har en handling eller reaktion i bild.

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* med leoparden är rätt och slutar 5,2 s.
- Ritintrot (julstjärnan), kritsvepen och badrummet ser bra ut.
- Tassarna i vattnet, pyjamasen (armarna, tittut), tandborstningen och vattenglaset: inget går genom något.
- Stjärnorna på pyjamasen: efter fixen syns gnistorna på varje stjärna när den räknas (kollat bildruta för bildruta 1:22–1:28).
- Sänggåendet, nallen med tomteluvan, snön i fönstret och julljusen ser bra ut. Leoparden hoppar upp bakom sängkanten, inte genom den.
- Kritan ritar stjärnan och flyger ut uppe till höger. Ljusen blåses ut och stjärnan lyser.
- Det engelska prenumerera-kortet är sist, efter kritirisen och svart.
- Inga tjocka vita kanter, ingen fryst bild, ingen figur som snurrar.

## 5. Ljud

- Shanny ligger tydligt över julmusiken och effekterna i hela filmen.
- Inga klick eller avklippta effekter. CC BY-krediten för `puff` står i beskrivningen före subscribe-raden.
- Nivån är lite låg, se tabellen.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn, korta meningar. Inga djurnamn sägs (bara "the leopard", "the teddy"), inget "What can it be?", inget "babies".
- Titel, beskrivning och kapitel stämmer med filmen (längden 4:30 är oförändrad, kapitlen gäller). Titeln matchar miniatyren ("Christmas Bedtime!", "5 min").
