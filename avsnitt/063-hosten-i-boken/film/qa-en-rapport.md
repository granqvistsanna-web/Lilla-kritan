# QA – avsnitt-063-en.mp4 (Fall, engelska)

Granskat 2026-12-05/06. Filmen är molnrenderingen från 5 dec med ny ljudmix (bilden oförändrad, kopierad rakt av). Den gamla filmen ligger i `film/aldre/avsnitt-063-en-fore-qa.mp4`.

**Klar att ladda upp: ja.** Inte uppladdad än, så ingen omladdning behövs.

## Fixat i QA

| Vad | Fix |
|---|---|
| Rävens fniss `rav-fniss-2` (4:52, efter första plasket i pölen) och `rav-fniss-3` (5:04, efter "What a big splash!") hördes som "bye-bye" och "hej hej" i whisper. | Engelska tar `rav-fniss-4` och `rav-fniss-1` i rad r8 och r8c (`storyboard/rader.mjs`), med nivån för fniss-4 i `boken.js`. Svenska är orörd. Tidslinjen är densamma (367,17 s). I nya filmen hörs de, och fnisset vid 2:16, som skratt. |
| `16-vad-blir-det-2` ("Can you guess?") var avklippt i slutet. | Ny Shanny-tagning (ElevenLabs v4). Pausen efter är fortfarande ≥ 0,6 s. |
| Små klick efter sista ordet i `20-mjuk-och-varm`, `23-hoppa-i-loven`, `35-vad-fina-ekollon`, `65-sova-i-lovhogen` och `52-tycker-du-om-regn`. | Klicken tystade, längderna oförändrade. |
| Ljudmixen | Ny mix med `render.mjs --en --bara-ljud` och `satt-ihop.sh --en`. |
| Kapitlen i `en/youtube.md` | Mätta på slutfilmen. Alla 15 stämmer, anteckningen om förhandsvisningen är ersatt. |

## Fynd kvar

| Tid | Vad | Allvarlighet |
|---|---|---|
| 1:38,3 och 5:23,8 | Rävens glada ljud (`rav-gullig-4`, `-7`) går 0,5–1 s in i Shannys nästa replik. Samma som i svenska 063. Orden hörs tydligt. | notering |
| 2:03,7 | `25-hopp` ("Jump!") flaggas av `qa-scen.py --rost` som "slutar tvärt". Det är p-ljudets släpp, inget avklipp. | notering |
| flera | Sex pauser är exakt 0,6 s (0:05, 0:10, 0:26, 1:12, 2:35, 3:39). De är inom regeln. | notering |

## 1. qa-film.sh

- Längd 373,9 s (6:14), I −14,3 LUFS, true peak −1,6 dBFS.
- svart: 6:07,0–6:07,3 (kritirisen före prenumerera-kortet) och 6:13,2–6:13,8 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer, boil film (median 0,6 px/s), röst tvärt vid klipp: tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 67 repliker som scenen använder finns, i rätt ordning och med rätt text. Whisper hittar inga segment utan replik utom rävens "Oh!" (2 st, 4:05) och "Bye-bye!" (5:58).
- Rävens hej och hej då är de engelska filerna i `rav-gullig-en/`. Hej då (`rav-gullig-en/rav-gullig-8c`) hörs som "Bye-bye!" både med `-l en` och `-l sv`.
- Inga svenska ord.

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är 0,6 s. Ingen är under.
- Shanny kommer efter handlingen: räven hoppar i lövhögen före "Leaves on your head!", droppen landar före "A drop on your nose!", plasket kommer före "What a big splash!".

## 4. Bild (6 bilder/s runt rörelser och klipp)

- Boken är introt och öppnas rätt. Kritan ritar lövet, halsduken och stövlarna.
- Hoppet i lövhögen, pölen och plasket, stövlarna på tassarna: inget går genom något.
- Räven lägger sig på sidan och blundar i lövhögen när den ska sova.
- Boken stängs, kritirisen, sedan det engelska prenumerera-kortet sist.

## 5. Ljud

- Loudness −14,3 LUFS, true peak −1,6 dBFS. OK.
- Regnet, lövprasslet och plasken finns på sina ställen och dränker inte rösten.

## 6. Språk och YouTube-texten

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inget "babies". "It's poisonous. Not for eating!" om flugsvampen är tydligt och inte läskigt.
- Kapitlen (15 st) börjar på eller strax före sina repliker i slutfilmen.
- Längden 6:13,9 stämmer med `youtube.md` (6:13). Miniatyren `thumbnail/miniatyr-bok-en.png` finns (Kritans bok-stilen, ingen längd).
