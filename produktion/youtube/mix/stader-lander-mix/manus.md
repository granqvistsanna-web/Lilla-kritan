# Städer och länder: manus till de tre nya pusslen

**Status:** Claudes förslag, byggt 2027-01-01 efter Sannas val *"Extra mix, new puzzles"*. Utkast 2 samma dag: glassbilen är bytt mot ryggsäcken och alla Gissa ljudet är fordon (Sannas noter, se planen). **Ryggsäcken är godkänd av Sanna 1/1** (*"Yes, keep it"*). Kepsen och kompassen är inte godkända än. Planen: [`plan.md`](plan.md), receptet: [Städer 2](../stader-mix-2/manus.md).

Malin, ElevenLabs v4. Öppningarna, *"Hmm … vad blir det?"* och jublet finns redan.

## Var spelen ligger

| Efter | Ordning i mellanrummet |
|---|---|
| Stockholm | pussel **ryggsäcken**, ljud bussen, kartan: Polen |
| Polen | Gissa flaggan: Polen, ljud tåget |
| Paris | pussel **kepsen**, ljud cykeln |
| London | pussel **kompassen**, ljud bilen, kartan: Australien |
| Australien | Gissa flaggan: Australien, ljud flygplanet |

## Pusslen

Frågan kommer efter bit 3 och det som avgör kommer sist.

| Efter | Sak | Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 | Svar | Slutet |
|---|---|---|---|---|---|---|---|---|
| Stockholm | ryggsäcken | *Något blått.* | *Något orange.* | *Orange här också.* | *En gul knapp.* | *Två gröna remmar!* | *En ryggsäck!* | studsar |
| Paris | kepsen | *Något rött.* | *Rött här också.* | *En gul knapp.* | *En gul stjärna.* | *En blå skärm!* | *En keps!* | skuttar (`pop`) |
| London | kompassen | *Något grönt.* | *En blå prick.* | *En blå prick till.* | *En liten ring.* | *En röd pil!* | *En kompass!* | gungar (`tindra`) |

- **Tre saker att ha med på resan**, i tre färger. Kepsen och kompassen finns inte i rekvisitan, pusslen, teckningarna eller resorna.
- **Ryggsäcken** är en ny bild (orange, blå ficka, gul knapp, gröna remmar), inte den gröna i rekvisitan. Fickan kommer först, så att det blå i sidobitarna redan är känt. Remmarna och handtaget avgör.
- **Kepsen** kommer efter baskern i Paris. Ingen har den på sig.
- **Kompassen** ligger före kartan till Australien. Den har prickar i stället för bokstäver.
- Snitten: `produktion/youtube/pussel/remsor/remsa-glassbilen.png`, `-kepsen.png`, `-kompassen.png`. Datan står i `pusseldata.py` (filmerna `pussel-lander-1` till `-3`).

## Bilderna

Gjorda 2027-01-01 i Flow (Nano Banana 2.1, 0 krediter), två varianter per sak, med ryggsäcken som stilreferens och samma prompt som Städer 2. Variant 1 är vald för kepsen och kompassen. Ryggsäcken (utkast 2) är variant 2 av två: enklast, med störst knapp och remmar. Gluggen i handtaget är fylld med kantens vita i `cut/ryggsack.png`. Glassbilens bild ligger kvar i mappen men används inte.

- Original: `assets/rekvisita/stader-lander-mix/original/`, utklippta med kant: `cut/`, alla tre på ett ark: [`oversikt.jpg`](../../../../assets/rekvisita/stader-lander-mix/oversikt.jpg).
- Klipps ut med `MAPP=../stader-lander-mix python3 bygg.py` i `assets/rekvisita/stader-mix/`.
- De andra varianterna ligger kvar i `~/flow-mcp-out/stader-lander-mix/` (`scene-NN-v2.jpeg`), ryggsäckens i `~/flow-mcp-out/stader-lander-mix-2/`.

```prompt
A single toy-like children's backpack for a children's picture book, whole and centered, seen straight from the front, standing upright. A chunky rounded bright-orange body, one big rounded blue front pocket covering the lower half of the front, one big round yellow button in the middle of the blue pocket, two thick leaf-green shoulder straps showing as two fat arcs at the top left and top right corners of the body, and one thick dark-orange carrying handle loop on the very top in the middle. The backpack is closed and empty. Thick, chunky proportions, no thin parts. Same drawing style as the reference image: simple rounded shapes, few details, soft subtle wax-crayon grain, gentle soft depth, slightly darker outline in the object's own color, and an even white sticker rim. Use the reference for style and overall shape, but use the new colors described here, not green. Plain flat light gray background, no shadow, no ground, no zipper pull, no people, no other objects, no text, letters, numbers or logos, and no face.
```

```prompt
A single toy-like baseball cap for a children's picture book, whole and centered, seen directly from the side with the visor pointing to the right. A tall, rounded bright-red crown, one round yellow button on the very top of the crown, one big yellow five-pointed star on the front part of the crown, and one thick, long, gently curved blue visor sticking out to the right from the bottom front of the crown. Nobody is wearing the cap. Thick, chunky proportions, no thin parts. Same drawing style as the reference image: simple rounded shapes, few details, soft subtle wax-crayon grain, gentle soft depth, slightly darker outline in the object's own color, and an even white sticker rim. Use the reference only for style, do not draw a backpack. Plain flat light gray background, no shadow, no ground, no head, no people, no other objects, no text, letters, numbers or logos, and no face.
```

```prompt
A single toy-like pocket compass for a children's picture book, whole and centered, seen straight from the front. A thick, perfectly round teal-green case like a wide ring, a round cream-white dial inside it, four small dark blue round dots on the dial at the top, bottom, left and right, one big, fat diamond-shaped compass needle in the middle pointing straight up, its upper half bright red and its lower half light blue, one small round yellow pin in the centre of the needle, and one small thick gray ring loop on top of the case. Thick, chunky proportions, no thin parts. Same drawing style as the reference image: simple rounded shapes, few details, soft subtle wax-crayon grain, gentle soft depth, slightly darker outline in the object's own color, and an even white sticker rim. Use the reference only for style, do not draw a backpack. Plain flat light gray background, no shadow, no ground, no string, no people, no other objects, no text, letters, numbers or logos, and no face.
```

## Replikerna

18 repliker, inspelade 2027-01-01 med `python3 verktyg/eleven-repliker.py produktion/youtube/mix/stader-lander-mix/rost.txt assets/ljud/roster/pussel --sprak sv` ([`rost.txt`](rost.txt)); ryggsäckens sex spelades in för sig samma dag. Whisper hörde rätt på alla utom en. **"En keps!" hörs som "kips"** i fyra tagningar av fyra, så den första ligger kvar. Ingen människa har lyssnat. Glassbilens sex filer (`glassbilen-*.m4a`, `en-glassbil.m4a`) ligger kvar i `assets/ljud/roster/pussel/` men används inte.
