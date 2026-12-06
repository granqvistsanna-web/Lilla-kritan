# QA – avsnitt-053-en.mp4 (Tidy Up with the Leopard, engelska) + svenska 053:s ljud

Granskat 2026-12-05/06. Fynden är rättade, scenen är renderad om i molnet (sv + en) och båda filmerna är ihopsatta på nytt.

**Ladda upp på nytt: ja, både engelska och svenska.**
- **Engelska:** schemalagd 7 dec 17:00, https://youtu.be/F8rCyimMsyY. Byt filen mot nya `film/avsnitt-053-en.mp4` (4:17,7) och uppdatera kapitlen i beskrivningen ur `en/youtube.md`, där åtta kapitel har flyttats och en mening skrivits om.
- **Svenska:** redan publicerad. Den nya `film/avsnitt-053.mp4` (3:40) har hörbara mjau, "Ja, cirkeln passade!" ligger inte längre under mjauet och "Hej då, leoparden!" inte längre under spinn-mjauet. Den behöver laddas upp på nytt eller ersätta den publicerade. Kapitlen i `youtube.md` stämmer fortfarande.
- Den här sessionen rör inte Studio.

**Klar att ladda upp: ja** (de nya filmerna).

## Fynd

| Tid (ny EN-film) | Vad | Allvarlighet |
|---|---|---|
| 1:10, 1:28 (rad 6 och 9) | Leopardens frågande mjau (`mjau-fraga-1..4`) var tysta filer i biblioteket, så det hördes ingenting. Huvudsessionen har kodat om alla 16 mjau-ny-ljud ur originalen (commit a8af4bcc7). **Rättat**: nu hörs de, med topp −5 dB, i nivå med rösten (topp −2,6 till −5 dB). | måste fixas (gjort) |
| 1:35 (rad 10b) | Gisspausen efter "Look! The crayon is drawing something for the blocks!" blev 4,1 s helt tyst. **Rättat**: rad 10b är fast 1,7 s i EN (`FASTD` i `storyboard/bygg-en.mjs`). Nu finns ingen tystnad över 3 s där. | bör fixas (gjort) |
| 2:42 (rad 20b) | När mjau-aah-2 började höras låg det rakt under "Yay! It fits!" (EN #32) och "Ja, cirkeln passade!" (sv). **Rättat** i `rader.json` (sv) och därmed `rader-en.json`: rad 20b är nu 3,8 s och repliken kommer 1,3 s in, efter mjauet (sv 0,42 s längre). | måste fixas (gjort) |
| beskrivningen | "learn the circle, the square and the triangle while we tidy up" lät stelt. **Ändrat** till "name the shapes (circle, square, triangle) as we clean up." Åtta kapitel är mätta om (0:11, 0:23, 0:35, 1:50, 2:02, 2:24, 3:20, 3:58). | bör fixas (gjort) |
| 0:31, 0:51, 1:18, 1:53 | Spinnets svans (`spinn-gullig-*`) ligger svagt under början av #06, #12, #16 och #22. Det finns redan i den godkända svenska versionen, och orden hörs. | notering |
| flera | Fniss och spinn slutar 0,05–0,37 s före nästa replik (t.ex. 3:50,9 före "Did you have fun cleaning up?"). Mätt till där ljudet är 30 dB under toppen, så det är bara svansen. Ärvt från svenska. | notering |
| 3:57,4–3:59,2 | `mjau-spinn-1` går 0,07 s in i "Bye-bye, little leopard!". | notering |
| 0:43–0:48 | Uppräkningen "A circle. a square, and a triangle!" har 0,45 s mellan orden, som en lista. Det är avsiktligt. | notering |
| 3:15–3:19 | Letpausen efter "Can you see the triangle?" är 3,3 s, barnets tittpaus. Det är avsiktligt. | notering |
| hela | Scenen har ingen rumsbädd, så det är digital tystnad mellan ljuden. Det är samma i svenska. | notering |

## 1. qa-film.sh (ny EN-film)

- Längd 257,7 s (förut 258,4), I −14,4 LUFS, true peak −1,6 dBFS.
- svart: 4:10,0–4:11,1 (kritirisen före prenumerera-kortet) och 4:16,9–4:17,6 (slutet).
- tyst >3s: 3:15,1 (3,3 s, letpausen) och 4:07,0 (4,3 s, kritirisen och prenumerera-kortet). Gisspausen 1:35 (4,1 s) är borta.
- fryst, färgomfång, boil kod, krita kod, röst filer: tomma. Boil film median 1,4 px/s.
- röst rader: bara info om att #37 går över rad 25a (svenska rader.json, ingen krock).
- röst tvärt vid klipp: 3:31,7. Det är trillens början efter digital tystnad, inte en avklippt replik (kollat i vågformen).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 46 repliker i `en/rost.txt` finns, i rätt ordning (#23 används inte, som i svenska).
- Den långa transkriptionen loopade vid 1:56–2:03 och tappade #24, #34, #35, #37 och #44. Kortklipp på 3–5 s bekräftar att alla finns: "Thank you, crayon.", "Square in the square hole. Plop!", "And now the triangle. Oh, where's the triangle?", "Can you help the leopard? Can you see the triangle?", "Mm-hmm. Me too."
- Inga svenska ord eller ljud, och inget är avklippt.

## 3. Tempo

- Shannys pauser är minst 0,95 s, utom uppräkningen 0:43–0:48 (0,45 s, avsiktlig lista).
- Inget mjau ligger under eller tätt före en replik. Tätast är `mjau-aah-2` 2:42,5–2:43,3 och sedan "Yay! It fits!" 2:43,67 (0,4 s).
- Det som ligger tätt är spinn och fniss, se tabellen.

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* (bokomslaget med leoparden, kritan och boken öppnas) är 5,2 s.
- Ritintrot (trekanten) och sovrummet: klossarna faller ur korgen, lådan ritas, hatten och de tre ploppen ner i hålen. Ingenting går genom korgen, lådkanten eller leoparden.
- Den förkortade gisspausen (1:26–1:36): kritan ritar lådan och hålen utan hopp. Kritan väntar en stund över kaktusen (notering, som förut).
- Rad 20b (2:40–2:47): cirkeln åker ner, mjauet och sedan repliken. Bilden är densamma, bara längre.
- Kritirisen och sist det engelska prenumerera-kortet.

## 5. Ljud

- −14,4 LUFS, topp −1,6 dBFS. Inga klick.
- Mjauen: topp −5 dB, RMS ca −14,5 dB över ljudets längd. De är tydliga men inte starkare än rösten.
- `klonk` ligger kvar, och krediten står i beskrivningen.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inga "babies".
- Titel och miniatyr ("Tidy Up!", "4 min") stämmer. Kapitlen är mätta om på den nya filmen och ligger före sina repliker.

## Svenska 053 (`film/avsnitt-053.mp4`)

Byggd ur scenen som renderats om i molnet (sovrummet.mp4 210,0 s) och `satt-ihop.sh`.

- Längd 220,0 s (publicerade versionen ca 218,5 s), I −14,2 LUFS, true peak −1,9 dBFS. svart bara kritiris och slut. Tyst över 3 s bara vid 3:30 (kritiris och prenumerera-kortet).
- Boil kod och krita kod: tomma. Röst tvärt vid klipp 3:00,6 är trillens början, som i EN.
- Mjauen hörs (de omkodade filerna). `mjau-aah-2` slutar 0,41 s före "Ja, cirkeln passade!" (rad 20b, 1,3 s in).
- **Rättat också i svenska:** `mjau-spinn-1` låg 0,67 s, i full styrka, under "Hej då, leoparden!". Rad 31 är nu 5,46 s och repliken kommer 1,5 s in, efter mjauet (0,43 s luft). Leoparden vinkar först och sedan säger Malin hej då. EN påverkas inte (`SV_BARA` i `storyboard/bygg-en.mjs`, `rader-en.json` är byte-identisk).
- Whisper (`-l sv`) på slutet: "Hej då, leoparden. Hej då, klossarna." utan spinn under, och leopardens "Hej då!" efteråt.
- Spinnets och fnissets svansar under Malins nästa replik (0:23, 0:39, 1:02, 1:30, 1:45, 1:53, 2:32, 3:01, 3:12) har funnits i den godkända svenska filmen från början. Notering.
- Kapitlen i `youtube.md` gäller fortfarande. Filmen blev 0,42 s längre efter 2:10 och 1,1 s längre efter 3:18, så alla kapitel ligger fortfarande före sina repliker.
