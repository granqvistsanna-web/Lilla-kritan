# QA – avsnitt-067-en.mp4 (The Frog and the Beach Ball, engelska)

Granskat 2026-12-05/06. Fynden är rättade i `storyboard/rader.mjs` (bara EN, de svenska tiderna är oförändrade), scenen är renderad om i molnet och filmen ihopsatt på nytt (commit ff57419f4).

**Ladda upp på nytt: ja.** Den schemalagda videon (8 dec 09:00, https://youtu.be/USQIumbWVlk) ska bytas mot nya `film/avsnitt-067-en.mp4` (4:50, förut 4:49). Uppdatera också kapitlet 3:46 → 3:47 i beskrivningen ur `en/youtube.md`. Den här sessionen rör inte Studio.

**Klar att ladda upp: ja** (den nya filmen).

## Fynd

| Tid (ny film) | Vad | Allvarlighet |
|---|---|---|
| 0:45, 1:18, 3:31 | Grodans `groda-fortjust` (ribbit) låg under början av Shannys nästa replik ("Thank you, crayon!", "And now it's big!", "Thank you, crayon!"). **Rättat**: ljudet kommer direkt efter förra repliken och Shanny väntar. Uppmätt i filmen: 0,45–0,75 s tyst före repliken. | måste fixas (gjort) |
| 1:50 | `kvack-1` låg under "Who's that in the reeds?". **Rättat**: kvacket kommer 0,5 s in, sedan repliken (0,37 s luft). | måste fixas (gjort) |
| 4:13–4:19 | `kvack-glad-1` låg under "Let's say goodbye." **Rättat**: kvacket efter "Good idea!" och repliken 0,5 s senare. | måste fixas (gjort) |
| beskrivningen | Kapitlet "One for the duckling" flyttat 3:46 → 3:47, efter "Three strawberries… plop!". Övriga kapitel ligger fortfarande före sina repliker. | bör fixas (gjort i filen) |
| flera | Grodans och ankungens svar börjar 0,01–0,26 s före slutet av Shannys replik (2:00, 2:30, 3:03, 3:52, 3:57, 4:22): de svarar på sista stavelsen. Tiderna kommer från svenska, och orden hörs. | notering |
| flera | Grodans nyfikna ljud slutar 0,31–0,37 s före nästa replik (0:20, 0:50, 1:36, 2:55, 3:14). Det är nästan 0,4 s och låter naturligt. | notering |
| – | Replik 03 ("The sun is shining on the pond.") används inte. Sanna strök den 1/12 ("Ingen replik"). | notering |

## 1. qa-film.sh (ny film)

- Längd 290,1 s, I −14,3 LUFS, true peak −1,6 dBFS.
- svart: bara slutet (4:49,3–4:50,0).
- fryst, tyst, färgomfång, boil kod, krita kod, röst rader och filer: tomma. Boil film median 0,7 px/s.
- röst tvärt vid klipp (13 klipp): tom. I den gamla filmen flaggades 3:48,2, men det var slutet av ett ribbit, inte en replik.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla använda repliker (52 av 53, inte #03) finns, i rätt ordning.
- Inga svenska ord eller ljud. Grodan och ankungen har de engelska ljuden (Ribbit, Quack, "Hi, duckling!").
- Inget är avklippt. I den gamla filmen skrev whisper "There you go, little frog!" och "Thank you." efter slutet, men det var hallucinationer.

## 3. Tempo

- Shannys pauser är minst 0,6 s, och de flesta 1,0–4,0 s.
- Djurljuden kommer efter handlingen och före Shannys reaktion, med minst 0,37 s luft, utom svaren på sista stavelsen (notering).

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Bokintrot (Kritans bok, sommaren) stämmer. Rösten börjar vid 0:00.
- Badbollen blåses upp, flyger iväg, proppen sätts i, ankungen i vassen, kastet och plasket, smultronen och strået. Ingenting går genom något, och uppslagen vänds rent.
- 4:12–4:24 (den flyttade raden): grodan och ankungen står still. Sedan klipps det till ankungen som vinkar.
- Grodan sover liggande på sidan.
- Det engelska prenumerera-kortet kommer sist.

## 5. Ljud

- −14,3 LUFS, topp −1,6 dBFS. Inga klick.
- Musiken (E) i intro och slut som i alla böcker.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inga "babies".
- Titel och miniatyr stämmer. Kapitlen är kollade mot den nya filmen.
