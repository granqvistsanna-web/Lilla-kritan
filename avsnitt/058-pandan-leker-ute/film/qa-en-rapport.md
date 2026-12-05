# QA – avsnitt-058-en.mp4 (Play Outside, engelska)

Granskat 2026-12-05/06. Filmen är molnrenderingen från 5 dec med ny ljudmix (bilden oförändrad, kopierad rakt av). Den gamla filmen ligger i `film/aldre/avsnitt-058-en-fore-qa.mp4`.

**Klar att ladda upp: ja.** Inte uppladdad än, så ingen omladdning behövs. En sak väntar på Sanna (lyssna på pandans hej då, se nedan), men den stoppar inte uppladdningen.

## Fixat i QA

| Vad | Fix |
|---|---|
| `17-ska-bollen-rulla` ("Ready to roll the ball?") och `42-puffa-en-gang-till` ("One more push!") var avklippta i slutet. | Nya Shanny-tagningar (ElevenLabs v4). 42 med punkt i stället för utropstecken, annars klipptes den igen. Pauserna efter är fortfarande ≥ 0,6 s. |
| Ljudmixen | Ny mix med `render.mjs --en --bara-ljud` och `satt-ihop.sh --en`. |
| Fyra kapitel låg fel (mätta på förhandsvisningen). | 0:56 → 0:59 (pandans ledsna ljud och ansikte, före det är den glad), 3:16 → 3:18 (bollen rullar iväg), 4:52 → 4:51 (repliken börjar 4:51,98), 5:55 → 5:59 (hej då-delen börjar). `en/youtube.md` är inte längre ett utkast. |

## Fynd kvar

| Tid | Vad | Allvarlighet |
|---|---|---|
| 6:14,2 och 6:18,6 | Pandans hej då är `brum-gullig-8` och `-8b`, som låter "Brum brum" (whisper hör det så både på engelska och svenska). Det är inget svenskt ord, mer ett mullrande, och `plan-alla-avsnitt.md` har dem redan på listan att lyssna på. **Sanna: lyssna och säg om de duger på engelska.** | väntar på Sanna |
| 0:22,9 | `03b-vilken-farg-gunganden` ("…duck?") flaggas av `qa-scen.py --rost` som "slutar tvärt". Det är k-ljudets släpp, inget avklipp. | notering |
| 5:26,8 | `qa-film.sh` flaggar "röst tvärt vid klipp". Det är ett uppehåll mellan pandans småsteg vid klippet till närbild, ingen replik där (kollat 5 dec). | notering |
| – | `30-puffar-pa-tradet` och `38-rullar-ocksa-ivag` finns i `en/rost.txt` men används inte i scenen, precis som i den svenska. | info |

## 1. qa-film.sh

- Längd 389,7 s (6:30), I −14,6 LUFS, true peak −2,5 dBFS.
- svart: 6:22,2–6:23,1 (kritirisen före prenumerera-kortet) och 6:29,0–6:29,7 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer, boil film (median 2,0 px/s): tomma. röst tvärt vid klipp: 5:26,8, se ovan.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 66 repliker som scenen använder finns, i rätt ordning och med rätt text.
- Första körningen fastnade i en loop och gav fel tider. Omkörd med `-mc 0` på nya filmen, och då hörs allt rätt.
- Inga svenska ord. Pandans hej (`brum-gullig-1`) hörs som "Hello."

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är 0,9 s.
- Shanny kommer efter handlingen: bollen rullar före "Off it goes!", äpplet faller före "An apple fell down!", bollen landar i hinken före "…right into the bucket!".

## 4. Bild (6 bilder/s runt rörelser och klipp)

- Introt *Little Animal Stories!* med pandan är rätt och slutar 5,2 s.
- Gunganden, bollen på gunganden, sandlådan, bollen bakom gunganden, bollen i trädet, äpplet, hinken och bollen ner i hinken: inget går genom något.
- Kritirisen, sedan det engelska prenumerera-kortet sist.

## 5. Ljud

- Loudness −14,6 LUFS, true peak −2,5 dBFS. OK.
- Fågelpipet (fagel-pip 1–4) är CC0, så ingen kredit behövs.

## 6. Språk och YouTube-texten

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inget "babies".
- Kapitlen (17 st) börjar på eller strax före sina repliker eller händelser i slutfilmen.
- Längden 6:29,7 stämmer med `youtube.md` och miniatyren ("6 min").
