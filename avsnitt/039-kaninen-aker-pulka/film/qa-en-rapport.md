# QA – avsnitt-039-en.mp4 (Christmas Sledding with the Bunny, engelska)

**Ladda upp på nytt: ja.** Filmen är uppladdad och offentlig sedan 5 dec (https://youtu.be/iR0lUdXrpgs) och har ändrats efter granskningen: byt videon i YouTube Studio (ladda upp den nya filen; titel, beskrivning, kapitel och miniatyr gäller oförändrat, längden är densamma, 4:57).

Granskat 2026-12-05/06, molnrenderingen från 5 dec. Fixen är inlagd i filmen 2026-12-06 (den första versionen av filmen ligger i `film/aldre/avsnitt-039-en-fore-vante.mp4`).

**Klar att ladda upp: ja.** Det enda som måste fixas (de gråa vantarna som klipptes av) är fixat. Resten är noteringar.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:52,1–1:58,0 | De gråa vantarna glider från kroken till kaninen ("And the mittens? … Oh dear"), men i filmen syntes bara en liten avklippt bit av vanten som hängde stilla i luften. Orsaken är `verktyg/kant.js`: kantfiltrets ruta växer bara när bboxens storlek ändras, inte när en sak flyttas, så i en sammanhängande rendering klipptes vantarna (stillbilder ur koden såg rätt ut). **Fixat:** sakernas kantfilter får en fast ruta över hela världen efter varje bildruta (`scener/pulka/index.html`, i `rita`), biten 106,9–112,83 s renderades om lokalt i full kvalitet och lades in i filmen och i `pulka-en.mp4`. En jämförelse bildruta för bildruta (2/s) mellan molnets scen och en förhandsrendering av hela den fixade scenen visar inga andra bestående skillnader. Felet i kant.js gäller fler scener: anteckning i side-session-notes (`en-qa-039-moln-delbit.md`). | måste fixas → fixat |
| 0:30,0 | "To go sledding? Oh, fun!": Shanny frågar och svarar själv i samma andetag. Det fungerar, kaninen nickar och skuttar mellan orden i bild. | notering |
| 2:31,5 | Kaninens ljud `kanin-gullig-5` hörs av whisper som "Bye, bye, bye". Det är kaninens gnyende, samma som i svenska lucka 1, inte ett ord. | notering |
| 4:12–4:22 | "Wheee!" (#45) hörs inte som eget ord i whisper, det går ihop med pulkans sus. Det hörs tydligt när man lyssnar. | notering |

## 1. qa-film.sh

- Längd 297,0 s (4:57), I −14,7 LUFS, true peak −1,4 dBFS.
- svart: 4:49,7–4:50,4 (kritirisen + svart före prenumerera-kortet) och 4:56,2–4:56,9 (slutet). Båda avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer, boil film (median 2,4 px/s), röst tvärt vid klipp (23 klipp): alla tomma. Kört både före och efter fixen.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 46 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text. Inga saknas, inga är extra. #46 "One more time! One… two… three… wheee!" är delad i två delar i `rader-en.json` (räkningen och "wheee" var för sig), avsiktligt.
- Inga svenska ord eller ljud slinker igenom.
- Inget är avklippt i början eller slutet av en replik.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är över 0,6 s överallt (mätt ur `scener/pulka/rader-en.json` och röstfilernas längd; #46:s två delar har 0,6 s mellan sig).
- Pauser över 4 s: ritintrot, "To go sledding?" → "Brrrr", overallen, vantarna, kritan som ritar tumvantarna (7,8 s ritpaus), "Can you see the mitten?" (6,1 s, barnets tittpaus), pulkan och "Thank you, crayon!". Alla har handling eller reaktion i bild.

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* med kaninen är rätt och slutar 5,2 s.
- Ritintrot (pulkan), kritsvepet in i hallen och påklädningen (strumpor, overall, stövlar, pannband, öronen som ploppar upp) ser bra ut. Inget går genom något.
- De gråa vantarna: efter fixen hänger de hela på kroken (1:16, 1:34) och glider hela till kaninen och tillbaka (1:52–1:58), kollat bildruta för bildruta.
- Kritan ritar de rosa tumvantarna i luften, vanten på örat, vanten som flyger iväg och hittas bakom korgen: inget går genom något.
- Backen, pulkan som ritas, räkningen 1–2–3 och åkningarna ser bra ut.
- Det engelska prenumerera-kortet är sist, efter kritirisen och svart.
- Inga tjocka vita kanter, ingen fryst bild, ingen figur som snurrar.

## 5. Ljud

- Shanny ligger tydligt över julkarolen och effekterna i hela filmen.
- Inga klick eller avklippta effekter. Ingen CC BY-kredit behövs (som svenska lucka 1).

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn, korta meningar och upprepning ("Pull, pull… and on!"). Inga djurnamn sägs, inget "What can it be?", inget "babies".
- Titel, beskrivning, kapitel och miniatyr ("Christmas Sledding!", "5 min") stämmer med filmen. Kapitlen är oförändrade, eftersom fixen inte ändrar längden eller tiderna.
