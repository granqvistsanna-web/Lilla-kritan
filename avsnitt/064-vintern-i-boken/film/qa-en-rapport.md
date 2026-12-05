# QA – avsnitt-064-en.mp4 (Winter, engelska)

Granskat 2026-12-05/06. Filmen är molnrenderingen från 5 dec med ny ljudmix (bilden oförändrad, kopierad rakt av). Den gamla filmen ligger i `film/aldre/avsnitt-064-en-fore-qa.mp4`.

**Klar att ladda upp: ja.** Inte uppladdad än, så ingen omladdning behövs.

## Fixat i QA

| Vad | Fix |
|---|---|
| `23-oronen-varma` ("Mmm… warm ears again!") och `37d-en-morot` ("And a carrot nose!") var avklippta i slutet. | Nya Shanny-tagningar (ElevenLabs v4). Pauserna efter är fortfarande ≥ 0,6 s. |
| Små klick efter sista ordet i `07-det-snoar` och `27-stor-mellan-liten`. | Klicken tystade, längderna oförändrade. |
| Ljudmixen | Ny mix med `render.mjs --en --bara-ljud` och `satt-ihop.sh --en`. |
| Kapitlen i `en/youtube.md` | Mätta på slutfilmen. Alla 20 stämmer, anteckningen om förhandsvisningen är ersatt. |

## Fynd kvar

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:05,0 och 0:10,2 | Pauserna före `03-var-ar-snon` och `04-kritan-ritar` är 0,5 s. Öppningen är tätare med flit: kritan ska komma in när intromusiken tonar ut (kommentaren i `storyboard/rader.mjs`). | notering |
| 2:57,4, 2:59,1 och 4:38,4 | Pauserna före `33-en-bla-fagel`, `34-och-en-gul` (en uppräkning: "A red bird. A blue bird. And a yellow one.") och `18-tack-kritan` är 0,5 s, 0,1 s under regeln. En fix skulle flytta hela tidslinjen och kräva en ny molnrendering av bilden, så jag lät dem vara. | notering |
| 0:48, 1:55, 2:05, 5:14 | Kaninens ljud går 0,2 s (5:14: 0,4 s) in i Shannys repliker (11, 23, 25, 48). Orden hörs tydligt. | notering |
| 3:14–3:26, 3:41–3:52, 3:59–4:13 | Pauser på 11–14 s medan snögubben byggs (bollarna staplas, ögonen och armarna sätts på). De är avsiktliga. | info |

## 1. qa-film.sh

- Längd 368,1 s (6:08), I −14,4 LUFS, true peak −1,6 dBFS.
- svart: bara 6:07,3–6:08,0 (slutet). Kritirisen (snöflingan) före prenumerera-kortet är för kort för att räknas, men den finns (kollat i bild).
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer, boil film (median 0,5 px/s), röst tvärt vid klipp: tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 61 repliker som scenen använder finns, i rätt ordning och med rätt text.
- Första körningen fastnade i en loop runt 3:22–3:43. Omkörd med `-mc 0` på nya filmen, och då hörs allt rätt. "Thank you." vid 5:57 är musiken (ett kort klipp ger bara musik).
- Inga svenska ord. Kaninens hej då är `kanin-gullig-en/kanin-hejda-3`.
- `qa-scen.py --rost` på `vintern-i-boken-en/` är ren.

## 3. Tempo

- Alla pauser mellan Shanny-repliker är ≥ 0,6 s utom de fem på 0,5 s ovan.
- Shanny kommer efter handlingen: flingorna landar på öronen före "Snowflakes on your ears!", bollarna rullas före "Roll, roll… snowball!", snögubben blinkar före "The snowman winked!".

## 4. Bild (6 bilder/s runt rörelser och klipp)

- Boken är introt och öppnas rätt. Kritan ritar snöflingan, pannbandet och moroten.
- Kaninen går in med fotspår, pannbandet på huvudet, de tre snöbollarna, stenarna, pinnarna, moroten och halsduken på snögubben: inget går genom något.
- Boken stängs, snöflingans iris, sedan det engelska prenumerera-kortet sist.

## 5. Ljud

- Loudness −14,4 LUFS, true peak −1,6 dBFS. OK.
- Fågelpipet 5 och 6 är CC BY, och krediten finns i beskrivningen.

## 6. Språk och YouTube-texten

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inget "babies".
- Kapitlen (20 st) börjar på eller strax före sina repliker i slutfilmen. *Hello, little bunny!* börjar 0:37 när kaninen går in.
- Längden 6:08 stämmer. Miniatyren `thumbnail/miniatyr-bok-en.png` finns (Kritans bok-stilen, ingen längd).
