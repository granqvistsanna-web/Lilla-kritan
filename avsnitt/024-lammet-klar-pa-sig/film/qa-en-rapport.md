# QA – avsnitt-024-en.mp4 (Boots On!, engelska)

Granskat 2026-12-05, filmen från 2026-12-05 13:15 (193,6 s, slutrenderad i molnet, schemalagd 12 dec 17:00). Inget ändrat eller renderat om.

**Klar att ladda upp: ja.** Ingenting måste fixas och ingenting bör fixas.

**Ladda upp på nytt: nej.** Filmen är oförändrad.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| – | `qa-film.sh` flaggar *krita kod* i `intro/index.html` och `scener/hallen/index.html`: scenerna ritar kritan med egen kod i stället för `verktyg/kritan-ritar.js`. Regeln gäller från avsnitt 052, och äldre avsnitt rättas när de renderas om. I filmen ser kritan ut som i de andra bilderböckerna. | notering |
| 1:19–1:24 | Kapitlet "Where's the lamb? Peekaboo!" står på 1:23, medan "Oh! Where's the lamb?" börjar ca 1:20. Det ligger inom avrundningen och stör inte. | notering |
| – | Beskrivningen börjar "The crayon draws, and who is it?". Det är begripligt men lite stelt. "The crayon is drawing… who could it be?" vore mer naturligt. Beskrivningen kan ändras i YouTube Studio utan ny uppladdning. | notering |

## 1. qa-film.sh

- Längd 193,6 s, I −14,3 LUFS, true peak −1,5 dBFS.
- Svart: 3:06,0–3:07,0 (kritirisen och svart före prenumerera-kortet) och 3:12,8–3:13,5 (slutet). Båda är avsiktliga.
- Tomma: fryst >3 s, tyst >3 s, färgomfång, boil kod, boil film och röst tvärt vid klipp (filmen har zoomar, inga hårda klipp).
- *krita kod*: se tabellen.
- `SPRAK=en qa-scen.py --rost assets/ljud/roster/lammet-klar-pa-sig-en avsnitt/024-lammet-klar-pa-sig/en`: tom.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 28 repliker i `en/rost.txt` finns, i rätt ordning och med rätt text.
- Whisper hörde "Thank you, crayon!" två gånger (1:05 och 1:09) och "Where's the lamb?" en extra gång (1:24). Kortklipp av 1:03–1:15 och 1:17–1:29 ger varje replik en gång.
- Inga svenska ord slinker igenom: lammets "Hi!" är `ba-gullig-en`, inte "hej".
- Inga ord är avklippta. Två filer har lite ljud i kanten (`03-lamm` slutar på −40 dB, `26-stamp-stamp-stamp` börjar på −42 dB). Det hörs inte, och röstkollen är tom.

## 3. Tempo

- Alla pauser mellan separata repliker är minst ca 1 s (EN-pauserna på 0,6 s plus reaktionsslagen, commit e632caa19).
- Tittut-delen (1:19–1:41) har frågan, en paus för barnet och "Peekaboo!" efter att lammet visat sig.
- Replikerna kommer efter handlingen: mössan ritas före "A hat!", strumporna dras på före "and on!", stövlarna syns bakom pallen före "There they are!".

## 4. Bild (6 bilder/s runt alla rörelser och klipp)

- Introt *Little Animal Stories!* (bokomslaget med lammet) är rätt och slutar 5,2 s.
- Ritintrot (lammet), mössan som ritas och sätts på, tittut med mössan, strumporna, stövlarna bakom pallen och stampandet ser bra ut. Inget går genom något: stövlarna står bakom pallen, inte i den.
- Hej då, kritirisen och det engelska prenumerera-kortet (sist) ser bra ut.
- Inga tjocka vita kanter, ingen fryst eller svart bild utöver iris och slut, ingen figur som snurrar.

## 5. Ljud

- Effekterna (kritan, glitter, strumpor, stamp) finns med på sina ställen.
- Musiken dränker inte rösten: whisper får ut varje replik ur hela mixen.
- Loudness I −14,3 LUFS, true peak −1,5 dBFS. OK.

## 6. Språk (`en/rost.txt`, `en/youtube.md`)

- Manuset är naturlig amerikansk engelska för små barn ("Pull, pull… and on!", "Ready to stomp in your boots?").
- Inga djurnamn sägs ("little lamb"), inget "What can it be?", inget "babies".
- Titeln (*Boots On with the Lamb*), miniatyren ("Boots On!") och kapitlen matchar filmen. Kapitlen mättes 5 dec på den slutrenderade filmen, som har samma längd (193,6 s). Stickprov: 0:19 "Oh, a lamb!" (0:19), 0:52 "Look! The crayon is drawing something!" (0:52), 2:06 "Uh-oh, and the boots?" (2:06,3), 2:49 "Bye-bye, little lamb!" (2:50,9).
- Inga CC BY-krediter behövs.
