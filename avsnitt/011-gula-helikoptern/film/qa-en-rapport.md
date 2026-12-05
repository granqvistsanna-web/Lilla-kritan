# QA – avsnitt-011-en.mp4 (The Yellow Song, engelska)

Granskat 2026-12-05/06, filmen från 5 dec. Inget i filmen är ändrat: det fanns inget som måste eller bör fixas.

**Klar att ladda upp: ja.** Inte uppladdad än (ingen länk i `en/youtube.md`).

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 4:00,0–4:02,7 | Bilden är svart i 2,7 s medan sångens sista ton klingar ut, sedan kommer prenumerera-kortet. Sången är oklippt (3:39,2) och slutar 4:02,6; scenen har redan gått ut i kritirisen. Det är samma upplägg som den svenska. | notering |
| hela | I −13,1 LUFS och true peak −1,2 dBFS, som de andra sångerna (mixen i 005:s mönster med limiter). YouTube sänker sångerna ca 1 dB. | notering |
| intro | `qa-scen.py` flaggar "egen krita" i `intro/index.html`: introts krita är egen kod, inte `verktyg/kritan-ritar.js`. Gäller från 052, äldre rättas när de renderas om. Introt är oförändrat sedan den svenska. | notering |

## 1. qa-film.sh

- Längd 249,3 s (4:09), I −13,1 LUFS, true peak −1,2 dBFS.
- svart: 4:00,0–4:02,7 (sångens slut, se tabellen) och 4:08,6–4:09,3 (slutet).
- krita kod: "egen krita" i introt, se tabellen.
- fryst >3s, tyst >3s, färgomfång, boil kod (7 filer), boil film (median 0,1 px/s), röst tvärt vid klipp: alla tomma.

## 2. Röst och sång (whisper large-v3-turbo, `-l en`, mot `en/rader.txt` och `en/rost.txt`)

- Shannys tre repliker i ritintrot finns och ligger rätt: "Look!" och "Something long…" (0:08,7) medan kritan ritar, "A banana! A yellow banana!" (0:18,3) när bananen fylls i.
- Sången är den engelska tagningen, hel och oklippt. Alla rader i `en/rader.txt` hörs i ordning, med ekot ("Tell me!", "Spin, spin!", "Hello, sun!", "Buzz, buzz!" …). Whisper hör de sjungna orden lite olika ("a little bit sad"), men inga svenska ord eller ljud.
- Jingeln är den engelska ("Wiggle, scribble, one, two, three, Tiny Crayon TV!").

## 3. Tempo och tidskarta

- Bilden följer sången genom tidskartan i `en/rader.txt` (`film.js ?en`). Stickprov på 20 ställen: det som sjungs syns när det sjungs. Det gäller lejonet som är ledset ("Are you feeling sad?"), helikoptern, solen, bananen ("The sun has a banana for you"), landningen i ängen, biet, smörblomman och hakan, svansen och lejonet, dansen och frågorna i slutet (klistermärkena kommer i ordning: helikoptern, solen, bananen, biet, smörblomman, lejonet).
- Ritintrot är 23,4 s som i kapitlen.

## 4. Bild

- Introt med Tiny Crayon TV-logotypen och titeln *The Yellow Song* är rätt.
- Kritan ritar bananen, helikopterfärden, molnövergångarna, ängen, mellanspelet och dansen ser bra ut. Inget går genom något, ingen figur snurrar, inga tjocka vita kanter.
- Det engelska prenumerera-kortet är sist.

## 5. Ljud

- Sången ligger över effekterna, Shannys repliker i ritintrot hörs tydligt över skogsljudet.
- Inga klick eller avklippta ljud. Sången tonas inte ut i förtid.

## 6. Språk (`en/rost.txt`, `en/rader.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn. Inga djurnamn sjungs eller sägs ("the lion", "the bee"), inget "What can it be?", inget "babies".
- Beskrivningen kallar sången "a happy song", aldrig lugn.
- Titel, beskrivning, kapitel och miniatyr stämmer med filmen. Kapitlen är sångtiden + 23,4 s och stämmer med filmen (stickprov på alla 13).
