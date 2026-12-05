# QA – avsnitt-068-en.mp4 (The Little Mouse and the Carrot, engelska)

Granskat 2026-12-05 (schemalagd 10 dec, https://youtu.be/KR0m8wkqMRg). Filmen är oförändrad. Bara `en/youtube.md` har rättats.

**Klar att ladda upp: ja.** Filmen behöver inte laddas upp på nytt. **Beskrivningen i Studio behöver uppdateras** med de två rättningarna i `en/youtube.md` (kapitlet 1:43 och "Count the holes"). Det gör Sanna eller huvudsessionen. Den här sessionen rör inte Studio.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| beskrivningen | Kapitlet "1:38 The seeds are thirsty" låg 5 s för tidigt: repliken kommer 1:43. **Rättat** i `en/youtube.md`, men Studio måste uppdateras. | bör fixas (gjort i filen) |
| beskrivningen | "Count the seeds": i filmen räknas hålen ("One hole, two holes, three"). Fröna räknas inte. **Rättat** till "Count the holes". | bör fixas (gjort i filen) |
| 4:35,3–4:36,5 | Nosljudet `nos-1` (sniffet) ligger under början av "Thank you, mole!…" (#39). Det finns redan i den godkända svenska versionen, är mjukt och orden hörs. | notering |

## 1. qa-film.sh

- Längd 328,5 s, I −14,4 LUFS, true peak −1,6 dBFS.
- svart: bara slutet (5:27,7–5:28,4).
- fryst, tyst, färgomfång, boil kod, krita kod, röst rader och filer, boil film (median 0,0 px/s) och röst tvärt vid klipp (17 klipp): alla tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 53 repliker i `en/rost.txt` finns i filmen, i rätt ordning: spade och grävning före fröna, som kapitlen säger.
- Inga svenska ord eller ljud. Musens pip är de engelska ljuden.
- Inget är avklippt. Whisper skrev "One seed, plop" sex gånger, "drying" och "Bye, boss", men det var loopfel. Kortklipp bekräftar att varje replik bara finns en gång.

## 3. Tempo

- Kortaste pausen mellan Shannys repliker är 1,4 s. Alla har minst 0,6 s.
- Reaktionsslagen efter frågorna finns kvar, och Shanny pratar efter handlingen.
- Enda krocken mellan djurljud och replik är sniffet vid 4:35 (notering).

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Bokintrot (Kritans bok, boken öppnas) stämmer. Rösten börjar vid 0:00, som i formatet.
- Spaden, hålen, fröna, molnet, regnet, roten, natten, blasten, dragandet, mullvaden och den stora moroten: ingenting går genom något, och uppslagen vänds rent.
- Musen sover liggande.
- Det engelska prenumerera-kortet kommer sist.

## 5. Ljud

- Nivån är −14,4 LUFS med topp −1,6 dBFS, samma som de andra EN-böckerna.
- Inga klick eller avklippta röster.
- Musiken (E, Storybook Lullaby) ligger i intro och slut som i alla böcker.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn och korta repliker. Inga djurnamn, inget "What can it be?", inga "babies".
- Titel, längd och miniatyr stämmer. Kapitlen stämmer efter rättningen av 1:43.
