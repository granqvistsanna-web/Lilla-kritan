# QA – avsnitt-028-en.mp4 (Sandcastles with the Leopard, engelska)

**Ladda upp på nytt: ja.** Filmen är uppladdad och schemalagd till 13 dec 2026 17:00 (https://youtu.be/OOo5K9QkOvQ). I Studio: byt filmen mot den här, byt miniatyren mot `thumbnail/miniatyr-strimma-en.png` (visar nu "4 min") och flytta två kapitel i beskrivningen (3:27 → 3:30, 3:57 → 4:01, se `en/youtube.md`).

Granskat 2026-12-05/06. Filmen är molnrenderingen från 5 dec med ny ljudmix (bilden oförändrad, kopierad rakt av). Den gamla filmen ligger i `film/aldre/avsnitt-028-en-fore-qa.mp4`.

**Klar att ladda upp: ja.**

## Fixat i QA

| Vad | Fix |
|---|---|
| `24-kan-du-hoppa` ("Ooh, here comes another wave… ready?") var avklippt i slutet. | Ny Shanny-tagning (ElevenLabs v4). Pausen efter är fortfarande ≥ 0,6 s. |
| Små klick efter sista ordet i `27-hej-ses-snart` och `28-plask-plask-badar`. | Klicken tystade, längderna oförändrade. |
| Ljudmixen | Ny mix med `render.mjs --en --bara-ljud` och `satt-ihop.sh --en`. Whisper på korta klipp hör alla tre replikerna hela. |
| Miniatyren visade fel längd. | `verktyg/miniatyr.html` har nu `tid:'4:26'` för 028 en (filmen är 4:25,9), och `miniatyr-strimma-en.png` är omgjord: "4 min". Den svenska miniatyren är orörd. |
| Två kapitel låg 4 s för tidigt. | *A floatie!* 3:27 → 3:30 (före det är det gisspausen, flytringen fylls i 3:30,7). *Bye-bye, little leopard!* 3:57 → 4:01 (repliken börjar 4:01,4, före det badar leoparden). |

## Fynd kvar

| Tid | Vad | Allvarlighet |
|---|---|---|
| 4:15 | Whisper hör "Bye-bye."/"Thank you." i vågorna efter leopardens spinn. Det sägs inget där: ett kort klipp ger bara spinnet och vågorna. | info |

## 1. qa-film.sh

- Längd 265,9 s (4:26), I −14,8 LUFS, true peak −2,3 dBFS.
- svart: 4:18,1–4:19,3 (kritirisen före prenumerera-kortet) och 4:25,2–4:25,8 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, boil film (median 0,1 px/s), röst tvärt vid klipp: tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 34 repliker som scenen använder finns, i rätt ordning och med rätt text.
- Inga svenska ord. Leoparden spinner ("Prrrr") och säger inget.
- `qa-scen.py --rost` på `leoparden-bygger-i-sanden-en/` är ren.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är 1,0 s.
- Shanny kommer efter handlingen: hinken landar på huvudet före "Whoa! A bucket on your head!", vågen kommer före "Jump!", flytringen fylls i före "A floatie!".

## 4. Bild (6 bilder/s runt rörelser och klipp)

- Introt *Little Animal Stories!* är rätt och slutar 5,2 s. Kritan ritar leoparden.
- Hinken flyger upp och landar ovanpå huvudet (1:27–1:28), inte genom det.
- Spaden bakom hinken, de tre sandslotten och vågorna: inget går genom något.
- Leoparden kliver i flytringen (3:39–3:43): benen går bakom ringens framkant och den flyter ut på vattnet.
- Kritirisen, sedan det engelska prenumerera-kortet sist.

## 5. Ljud

- Loudness −14,8 LUFS, true peak −2,3 dBFS. OK.
- Vågorna, sanden och plasken dränker inte rösten.

## 6. Språk och YouTube-texten

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inget "babies".
- Kapitlen (14 st) börjar på eller strax före sina repliker eller händelser i slutfilmen.
- Längden 4:26 stämmer med miniatyren ("4 min").
