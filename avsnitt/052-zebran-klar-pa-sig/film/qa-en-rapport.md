# QA – avsnitt 052 engelska (`film/avsnitt-052-en.mp4`)

Granskad 2026-12-05, filmen från 4/12 23:10 (commit 1af83699: putsade öron, zebrans andra "No!" tagning 3, out_range=tv). Bara granskning, inget ändrat.

**Klar att ladda upp: ja** (inget måste fixas; två noteringar om saker som glider bakom zebran, samma scenkod som den svenska).

## Tabell

| Tid | Vad | Allvarlighet |
|---|---|---|
| 3:37 (217,0–217,5) | Jackan glider ner från knoppen och försvinner bakom zebrans huvud och mössa och dyker upp på kroppen ca 0,5 s senare. Den går bakom, inte igenom, men en kort stund ser det ut som att den sjunker in i figuren. Samma kod som i den svenska. | notering |
| 3:57 (236,9–237,5) | Stövlarna hoppar i en båge från dörren och faller ner bakom zebrans huvud, sedan sitter de på hovarna (klipp till närbild 237,7). Samma sak: bakom, inte igenom. | notering |
| 2:35 (155,0–155,8) | Den jättestora mössan ritas så högt att toppen och tofsen nuddar bildens överkant. Den klipps inte bort, men det är tajt. | notering |
| 4:32–4:36 (272,1–276,5) | Ca 4,7 s utan ljud: efter "See you soon!", zebrans hej då och kritirisen ner till svart. Prenumerera-kortet har sitt eget ljud från 4:36. | notering |
| 1:47 (107,1–110,2) | 3,1 s tyst efter "Can you find the blue sock?". Det är gisspausen för barnet, som det ska vara. | notering |
| 4:07 (246,8 → 247,1) | Enligt röstlängderna i `rader-en.json` bara 0,3 s mellan "…and boots!" och "Wow! You look so nice!", men filen har tystnad på slutet: i ljudet slutar "and boots!" ca 245,5, så det blir ca 1,6 s paus. OK. | notering |

## 1. qa-film.sh

- Längd 283,1 s (4:43), I −14,5 LUFS, peak −2,2 dBFS.
- svart: 275,3–276,5 (kritirisen → prenumerera-kortet, som det ska) och 282,4–283,0 (slutet). Inget annat.
- fryst >3 s: tomt. färgomfång: tomt.
- tyst >3 s: 107,1 (3,1 s, gisspausen) och 272,1 (4,7 s, slutet och kritirisen), se tabellen.
- boil kod (2 filer), krita kod, röst rader, röst filer, boil film (median 1,6 px/s, gräns 4,0), röst tvärt vid klipp (18 klipp): alla tomma. (Röstraderna läser bara svenska `rader.json`, därför whisper nedan.)
- Kontaktarket `avsnitt-052-en-qa.jpg` skrevs om av skriptet.

## 2. Röst (whisper large-v3-turbo, `-l en`)

Alla 51 repliker i `en/rost.txt` finns, i rätt ordning (rader-en.json kör strumpan i stöveln före mössan och jackan/stövlarna före "Socks, hat, scarf…", som manuset). Inga saknade, inga extra, inga avklippta ord, inget svenskt. Whispers dubbletter ("Is it under the stool?" två gånger, "A little sad" två gånger, "go! go!") försvann när korta klipp transkriberades om: det var whisper som hallucinerade, inte dubbla tagningar.

Zebrans ljud hörs som korta ord, som de ska: "Hi!" (0:29, 3:00), "Mm-hmm!", "Huh?" (3:44), "Bye-bye!" (4:31).

**Zebrans andra "No!" (gnagg-mjuk-nej, tagning 3) vid 1:30,4–1:31,0 transkriberas som "No!" både i hela filmen och i ett eget klipp. Låter inte som "Bye!" längre.** Första "No!" (gnagg-nej-3) vid 1:24,0 också "No!".

"Here comes the crayon…" (0:05,7) är hel, inte avklippt.

## 3. Tempo

Pauserna mellan Shannys repliker, räknat från replikens faktiska slut: alla minst ca 0,8 s, de flesta 1,5–3 s, och reaktionsslag (zebran nickar, skuttar, ljud) i de flesta. Inget ställe där en replik följer direkt (< 0,4 s) på förra. Kortast: "Too big!" → "Hello? Are you in there?" (2:39–2:40, ca 0,8–1 s med zebrans fniss mellan).

## 4. Bild (6 bilder/s runt varje rörelse och klipp)

Tittat på: introt, ritintrot och fyllningen, zoomen in i hallen, zebran trippar in, kroken, strumpan på (1:07), letandet, strumpan i stöveln och på hoven (1:59), kritan ritar tre mössor, lilla mössan på örat och av, stora mössan över ögonen och av åt höger, mössan på, halsduken från kroken runt halsen (3:18), jackan (3:37), stövlarna (3:57), "allt på", hej då, kritirisen och prenumerera-kortet.

- **Introt** *Little Animal Stories!*: bokomslaget med zebran i fönstret, turkosa bokstäver som skrivs fram, kritan, omslaget slår upp och kameran glider in i krämsidan. Rent.
- **Öronen** (närbilder 1:15, 1:38 hängande, 2:26 med lilla mössan, 3:00): inga prickar i roten, ingen puckel i kanten, jämn grå insida. Öronen genom mössan sitter rätt.
- Inget som går genom något i de täta bilderna, utom de två "bakom"-ställena i tabellen. Strumporna glider upp från hoven, halsduken lindas runt halsen framför kroppen, lilla mössan tonas bort på örat.
- Ingen frys, inget svart eller grått utom kritirisen, ingen figur som snurrar, inga tjocka vita kanter, munnen öppen bara på zebrans ljud.
- **Prenumerera-kortet** (engelskt, "Subscribe", klocka, fjärilen, kritan) ligger efter kritirisen och sist i filmen. Färgomfånget är tv (out_range=tv) i ffprobe.

## 5. Ljud och kapitel

- I −14,5 LUFS (mål ca −14), true peak −2,2 dBFS (högst −1,5). OK.
- Ingen musik under scenen, så inget dränker rösten. Effekterna (krita, glitter, prassel, pop, tindra, zebrans ljud) hörs där `rader-en.json` säger. Prenumerera-kortet har ljud (max −3,8 dB).
- **Kapitlen i `en/youtube.md` stämmer** med filmens tider (radstarterna i `rader-en.json` + introts 5,2 s): 0:21 (21,6), 0:34 (34,2), 0:50 (50,6), 1:11 (71,3), 1:43 (103,1), 2:07 (127,7), 2:25 (145,4), 2:51 ("Just right!" 171,9), 3:12 (192,9), 3:30 (210,7), 4:01 (241,5), 4:19 (259,5). Alla minst 10 s. Längden 4:43 i youtube.md stämmer.
