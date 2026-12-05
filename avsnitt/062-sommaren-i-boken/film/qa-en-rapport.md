# QA – avsnitt-062-en.mp4 (Summer, engelska)

Granskat 2026-12-05/06. Filmen är molnrenderingen från 5 dec med ny ljudmix (bilden oförändrad, kopierad rakt av). Den gamla filmen ligger i `film/aldre/avsnitt-062-en-fore-qa.mp4`.

**Klar att ladda upp: ja.** Inte uppladdad än, så ingen omladdning behövs.

## Fixat i QA

| Vad | Fix |
|---|---|
| `26-vad-skont` ("Ahh, that feels good!"), `48-ar-vattnet-svalt` ("Is the water nice and cool?") och `56-en-gang-till` ("One more time… and lift!") var avklippta i slutet. | Nya Shanny-tagningar (ElevenLabs v4). 26 och 56 med punkt i stället för utropstecken, annars klipptes de igen. Pauserna efter är fortfarande ≥ 0,6 s. |
| Små klick efter sista ordet i `19-kall-glass` och `43-lila-och-rosa`. | Klicken tystade, längderna oförändrade. |
| Ljudmixen | Ny mix med `render.mjs --en --bara-ljud` och `satt-ihop.sh --en`. |
| Kapitlen i `en/youtube.md` | Mätta på slutfilmen: 2:01 → 2:00, 2:21 → 2:20, 3:17 → 3:16 (de låg 0,1–0,9 s efter repliken). Raden om att miniatyren görs efter slutrenderingen är borttagen. |

## Fynd kvar

| Tid | Vad | Allvarlighet |
|---|---|---|
| 3:25,1 | Pausen före `72-lika-fina` ("I like them all!") är 0,5 s, 0,1 s under regeln. "The yellow one? Yes, it's beautiful. I like them all." är ett svar i ett andetag, och whisper hör det som en mening. En fix skulle flytta hela tidslinjen och kräva en ny molnrendering av bilden, så jag lät den vara. | notering |
| 2:00,9 | Grodans fniss (`groda-fniss-2`) överlappar 0,01 s med "Want to cool off in the pond?". Hörs inte. | notering |
| 3:57,5–3:59,5 | Hinken vänds på "Flip the bucket…" och lyfts på "…and lift!", som det är gjort. | info |

## 1. qa-film.sh

- Längd 319,8 s (5:20), I −14,4 LUFS, true peak −1,5 dBFS.
- svart: 5:12,9–5:13,3 (kritirisen före prenumerera-kortet) och 5:19,1–5:19,8 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst rader, röst filer, boil film (median 0,4 px/s), röst tvärt vid klipp: tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 61 repliker som scenen använder finns, i rätt ordning och med rätt text. Whisper hittar inga segment utan replik.
- Första körningen fastnade i en loop ("Oh, I'm going to go to the pond!" om och om igen från 1:52). Det var whisper, inte filmen. Omkörd med `-mc 0` på nya filmen, och då hörs allt rätt.
- Inga svenska ord. Grodans ljud är de engelska (ribbit, hej och hej då i `groda-*-en/`).

## 3. Tempo

- Alla pauser mellan Shanny-repliker är ≥ 0,6 s utom 72 (0,5 s, se ovan).
- Shanny kommer efter handlingen: grodan hoppar i dammen före "…splash!", glassen är slut före "All gone!", tornet står före "A tower!".

## 4. Bild (6 bilder/s runt rörelser och klipp)

- Boken är introt och öppnas rätt. Kritan ritar solen och glassen.
- Hoppet i dammen, blommorna, hinken och spaden, de två tornen och sandslottet: inget går genom något.
- Boken stängs, kritirisen, sedan det engelska prenumerera-kortet sist.

## 5. Ljud

- Loudness −14,4 LUFS, true peak −1,5 dBFS. OK.
- Inga klick kvar i röstfilerna. Sommarljuden och plasken dränker inte rösten.

## 6. Språk och YouTube-texten

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inget "babies".
- Kapitlen börjar på eller strax före sina repliker i slutfilmen.
- Längden 5:20 stämmer. Miniatyren `thumbnail/miniatyr-bok-en.png` finns nu (Kritans bok-stilen, ingen längd).
