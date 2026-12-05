# QA – avsnitt-066-en.mp4 (The Mitten, engelska)

Granskat 2026-12-05/06. Filmen är molnrenderingen från 5 dec med ny ljudmix (bilden oförändrad, kopierad rakt av). Den gamla filmen ligger i `film/aldre/avsnitt-066-en-fore-qa.mp4`.

**Klar att ladda upp: ja.** Inte uppladdad än, så ingen omladdning behövs.

## Fixat i QA

| Vad | Fix |
|---|---|
| `11-en-pulka` ("A sled! A red sled!") och `42-lite-sno` ("Uh-oh. Here comes some snow!") var avklippta i slutet. | Nya Shanny-tagningar (ElevenLabs v4, samma röst). De slutar i tystnad. Pauserna efter dem är fortfarande ≥ 0,6 s. |
| `70-ja-gor-det` ("Okay! Off you go!") hade ett litet klick efter sista ordet. | Klicket tystat, längden oförändrad. |
| Ljudmixen | Ny mix med `render.mjs --en --bara-ljud` och `satt-ihop.sh --en`. Whisper på korta klipp ur nya filmen hör alla tre replikerna hela. |
| Kapitlen i `en/youtube.md` | Mätta på slutfilmen, se nedan. Anteckningen om förhandsvisningen är ersatt. |

## Fynd kvar

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:56,3 | Kaninens tack-ljud (`kanin-tack-1`) går in i Shannys "Thank you, crayon!". Samma som i svenska 066: de tackar samtidigt. | notering |
| 1:07,8 | Pulkan börjar åka ca 1 s efter "go!". Det fungerar som ett andetag före åket. | notering |
| 3:26,2 | `49-dags-for-paus` ("…break?") flaggas av `qa-scen.py --rost` som "slutar tvärt". Det är k-ljudets släpp efter stängningen, inget avklipp. | notering |

## 1. qa-film.sh

- Längd 334,7 s (5:35), I −14,2 LUFS, true peak −1,5 dBFS.
- svart: 5:27,7–5:28,1 (kritirisen före prenumerera-kortet) och 5:33,9–5:34,6 (slutet). Båda är avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, boil film (median 0,9 px/s), röst tvärt vid klipp: tomma.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 72 repliker som scenen använder finns, i rätt ordning och med rätt text.
- Inga svenska ord. Kaninens ljud är de engelska ("Hi!", "Yippee!", "Mm-hmm", "Uh-huh!", fniss).
- Röstfilerna: `qa-scen.py --rost` är ren utom 49 (k-släpp, se ovan).

## 3. Tempo

- Kortaste pausen mellan två Shanny-repliker är 0,85 s. Ingen är under 0,6 s.
- Gisspauserna medan kritan ritar (pulkan, pallen, muggen) är avsiktliga.
- Shanny kommer efter handlingen: vanten flyger före "Whoops!", snön landar före "Right on the nose!", skakningen på "Shake, shake, shake!".

## 4. Bild (6 bilder/s runt rörelser och klipp)

- Boken är introt och öppnas rätt. Kritan ritar pulkan, pallen, muggen och fågelmaten.
- Åket nerför backen, vanten som flyger upp i trädet, stegen upp på pallen och vanten tillbaka på tassen: inget går genom något.
- Snön på nosen och skakningen kommer på orden.
- Boken stängs, kritirisen, sedan det engelska prenumerera-kortet sist.

## 5. Ljud

- Loudness −14,2 LUFS, true peak −1,5 dBFS. OK.
- Inga klick kvar i röstfilerna. Fågelpipet (CC BY) har krediten i beskrivningen.

## 6. Språk och YouTube-texten

- Naturlig amerikansk engelska för små barn. Inga djurnamn, inget "What can it be?", inget "babies".
- Kapitlen (19 st) börjar på eller strax före sina repliker i slutfilmen.
- Längden 5:35 stämmer med `youtube.md`. Miniatyren `thumbnail/miniatyr-bok-en.png` finns (Kritans bok-stilen, ingen längd).
