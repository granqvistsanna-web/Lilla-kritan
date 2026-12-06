# QA – avsnitt-069-en.mp4 (The Fox and the Apples, engelska)

Granskat 2026-12-05/06. Fyndet är rättat i `storyboard/rader.mjs` (bara EN, svenska oförändrad, commit a57602829), scenen är renderad om i molnet och filmen ihopsatt på nytt.

**Ladda upp på nytt: ja.** Den schemalagda videon (12 dec 09:00, https://youtu.be/AaqrZoQ-3vc) ska bytas mot nya `film/avsnitt-069-en.mp4` (4:33, förut 4:32). Uppdatera också kapitlen i beskrivningen ur `en/youtube.md`. Den här sessionen rör inte Studio.

**Klar att ladda upp: ja** (den nya filmen).

## Fynd

| Tid (ny film) | Vad | Allvarlighet |
|---|---|---|
| 0:30–0:33 (rad 07) | `rav-gullig-5` har en svag andra del, och den låg under "Hmm… where should the apples go?". **Rättat**: repliken kommer 2,5 s in i raden i stället för 1,6 s. Uppmätt i filmen: rävens ljud slutar 0:32,2 och Shanny börjar 0:32,7. | måste fixas (gjort) |
| beskrivningen | Sju kapitel är flyttade till repliken: 0:21 → 0:16 "Hello, little fox!" (repliken kommer 0:16,7, och förut stod kapitlet efter den), 0:51, 1:53, 2:06, 2:17, 2:40, 2:51. Övriga ligger före sina repliker. | bör fixas (gjort i filen) |
| 4:12–4:16 | Igelkottens snarkning (`snark-pip-3`) ligger under "Sleep tight" och "Bye, little fox!". Det är avsiktligt (igelkotten sover), samma som i svenska, och orden hörs. | notering |
| 2:06, 2:51, 3:07 | Snarkningen eller rävens ljud slutar 0,19–0,31 s före nästa replik. Det låter naturligt. | notering |
| 3:47 | "Munch, munch. Shh, quietly now." (#42) är lite stel. Att ändra den kräver en ny tagning. | notering |

## 1. qa-film.sh (ny film)

- Längd 272,9 s, I −14,4 LUFS, true peak −1,6 dBFS.
- svart: 4:26,0–4:26,3 (före prenumerera-kortet) och slutet.
- fryst, tyst, färgomfång, boil kod, krita kod, röst rader och filer, röst tvärt vid klipp (3 klipp): tomma. Boil film median 0,5 px/s.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 48 repliker i `en/rost.txt` finns, i rätt ordning.
- Den långa transkriptionen slog ihop de tre "Rake, rake… leaves!" och #40. Kortklipp bekräftar alla fyra: "Rake, rake, leaves." ×3 och "Tuck-tuck. One leaf, two leaves, three leaves."
- Inga svenska ord eller ljud. Whisper skrev "Meow" i den gamla filmen, men det var snarkpipet.

## 3. Tempo

- Shannys pauser är minst 0,8 s.
- Rävens svar kommer efter handlingen och före Shannys reaktion. Inget djurljud ligger under en replik utom den avsiktliga snarkningen i slutet.

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Bokintrot (Kritans bok, hösten) stämmer. Rösten börjar vid 0:00.
- Skottkärran, äppelträdet som skakas, äpplena som räknas, äpplet på huvudet, igelkotten i lövhögen, krattan och de tre lövhögarna: ingenting går genom något, och uppslagen vänds rent.
- Igelkotten sover liggande.
- Det engelska prenumerera-kortet kommer sist.

## 5. Ljud

- −14,4 LUFS, topp −1,6 dBFS. Inga klick.
- Musiken (E) i intro och slut som i alla böcker.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inga "babies".
- Titel och miniatyr stämmer. Kapitlen är mätta om på den nya filmen.
