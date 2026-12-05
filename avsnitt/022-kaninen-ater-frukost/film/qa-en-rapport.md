# QA – avsnitt-022-en.mp4 (Breakfast Time with the Bunny, engelska)

Granskat 2026-12-05. Videon är redan offentlig: https://youtu.be/YrDqpV1DOPs. Inget ändrat, renderat eller committat utom den här rapporten.

**Klar att ladda upp: ja** (den ligger redan uppe). **Ladda upp på nytt: nej.** Inget måste fixas. De tre noteringarna nedan är för små för att ersätta en offentlig video. Om 022 renderas om av något annat skäl ska de rättas då.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:38,95–1:39,89 | Kaninens `kanin-gullig-2b` slutar 0,14 s in i "Wow! So much yummy food!" (#15, rad 9). Samma tider finns i den svenska versionen. Orden hörs. Vid omrendering: flytta repliken till 1,6 s in i rad 9 (bara EN). | notering |
| scenkoden | qa-scen flaggar gammal scenkod: line boil 5/zoom (regeln säger 2,5) och en egen krita i stället för `verktyg/kritan-ritar.js`. Regeln är att äldre avsnitt rättas när de renderas om. I filmen ser boilen lugn ut och ritintrot ser bra ut. | notering (rättas vid omrendering) |
| 1:46,8–1:51 | Bilden står stilla när kaninen gömmer sig bakom bordet (bara öronen syns) i tittut-leken. Det är avsiktligt. | notering |

## 1. qa-film.sh

- Längd 210,8 s, I −14,3 LUFS, true peak −1,5 dBFS.
- svart: 3:23,2–3:24,2 (kritirisen före prenumerera-kortet) och 3:30,0–3:30,7 (slutet). Båda är avsiktliga.
- fryst >3s: 1:46,8 i 4,2 s, tittut (se tabellen).
- tyst, färgomfång, röst tvärt vid klipp (8 klipp) och boil film (median 0,0 px/s): alla tomma.
- boil kod och krita kod: flaggade, se tabellen (gammal scen).

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 29 repliker finns, i rätt ordning, med `gamla/15–18` (tittut-delen, "Wow! So much yummy food!" till "Ready for breakfast?").
- Inga svenska ord. Kaninens "Bye-bye" (3:13) är den engelska filen `kanin-gullig-en/kanin-hejda-2`.
- Inget är avklippt. Whisper skrev "Peek-a-boo" sju gånger, "And the crayon!" och "About your piece of cake", men det var hallucinationer. Kortklipp bekräftar manuset.

## 3. Tempo

- Kortaste pausen mellan Shannys repliker är 1,0 s (#06 → #07). Alla andra är 2,6–7,6 s.
- 0,6 s EN-paus och reaktionsslag efter varje rad med replik. Shanny pratar efter handlingen.
- Enda krocken mellan djurljud och replik är 1:39 (notering).

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* stämmer: bokomslaget med kaninen, turkos titel, kritan rör sig och boken öppnas.
- Ritintrot: kritan ritar kaninen i ett drag, sedan detaljerna.
- Köket: banan, smörgås, mjölkglas, tittut bakom bordet, glaset som försvinner och hittas, mjölkmustaschen. Ingenting går genom bordet eller kaninen.
- Kritirisen och sist det engelska prenumerera-kortet (Subscribe, klockan, fjärilen).

## 5. Ljud

- −14,3 LUFS, topp −1,5 dBFS, samma som de andra EN-bilderböckerna. Inga klick eller avklippta röstfiler.
- `puff-1` ligger kvar, och krediten (Cotton Thud, CC BY 4.0) står i beskrivningen.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inga "babies".
- Titeln, längden (3:30 ≈ "4 min" på miniatyren) och kapitlen stämmer mot whisper och tidslinjen. Alla kapitel ligger inom 1 s före repliken.
