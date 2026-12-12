# QA – avsnitt-019-en.mp4, ny film 2026-12-12 (jämnt tempo)

Sannas feedback 12/12 (0:50 och 0:58): filmen gick ryckigt och passade inte den engelska sången. Bilden är nu en egen scen i sångens egen tid (`scener-en/`, tabell i `en/omtajmning.md`). **Väntar på Sannas godkännande.** Den gamla filmen, som ligger uppladdad, är `film/aldre/avsnitt-019-en-fore-tempo.mp4`.

- `qa-film.sh`: 206,8 s (3:26), I −13,0 LUFS, peak 0,0 dBFS (förut −13,1/−0,2, samma mix). Fryst, tyst, färgomfång, boil kod, boil film (0,2) och röst tvärt: tomma.
- Svart 3:18,4–3:20,2 (irisen är stängd medan sångens sista ton klingar ut) och 3:26,1–slut.
- "egen krita" i `intro/index.html`: känd, gäller från 052.
- Täta bilder (3–6 per sekund) runt övergångar, kiosken, dansen, ballongen och hej då: jämn rörelse, inget går genom något.
- Inte gjort: ny whisper-koll av filmen. Sången och Shannys repliker är samma filer som förut.

---

# Förra filmen (5 dec 2026)

Granskat 2026-12-05/06. Filmen byggdes om 2026-12-05 22:57 med rätt titel i introt (den förra ligger i `film/aldre/avsnitt-019-en-fore-titel.mp4`). Inte uppladdad än, så den behöver inte laddas upp på nytt.

**Klar att ladda upp: ja.** Det enda som måste fixas (titeln i introt) är fixat.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:07–0:11 | Introts titelband sa "The Pink Song", men den engelska titeln är *Pink Is My Favorite Color* ("The Pink Song" är redan 005 på Tiny Crayon TV, Sanna 5/12). **Fixat:** `intro/index.html` (FARGER.rosa.en), introt omrenderat och filmen ihopsatt igen med `film/satt-ihop.sh en`. Längden är oförändrad (3:27,6), så kapitlen gäller. | måste fixas → fixat |
| 3:18,9–3:21,0 | Bilden är svart i 2,1 s medan sången tonas ut, sedan kommer prenumerera-kortet. Sången är oklippt; som i den svenska tonas den ut de sista 4,5 s. | notering |
| 1:01–1:15 | En liten rosa ballong lyfter musen från glassberget upp bland molnen i mellanspelet, innan "Look over there! A pink balloon" (1:15). På den raden syns ballongen vid vägen. Samma ordning som i den svenska, bilden är tajmad från den. | notering |
| hela | I −13,1 LUFS och true peak −0,2 dBFS (mätt med ebur128). Det var samma före titelfixen och kommer från sångernas mix (effekter +6 dB, allt +1,3 dB, limiter, som 005). YouTube sänker sångerna ca 1 dB, så toppen hamnar kring −1,1. | notering |
| intro | `qa-scen.py` flaggar "egen krita" i `intro/index.html` (introt lånat från 005). Gäller från 052, äldre rättas när de renderas om. | notering |

## 1. qa-film.sh

- Längd 207,6 s (3:27), I −13,1 LUFS, true peak −0,2 dBFS.
- svart: 3:18,9–3:21,0 (sångens slut, se tabellen) och 3:26,9–3:27,6 (slutet).
- krita kod: "egen krita" i introt, se tabellen.
- fryst >3s, tyst >3s, färgomfång, boil kod, boil film (median 0,1 px/s), röst tvärt vid klipp (1 klipp): alla tomma.

## 2. Röst och sång (whisper large-v3-turbo, `-l en`, mot `en/rader.txt` och `en/rost.txt`)

- Shannys tre repliker i ritintrot finns och ligger rätt: "Let's see what the crayon is drawing." (0:12), "Hmm…" (0:17), "A flower!" (0:21) när blomman fylls i.
- Sången är den engelska tagningen 2, hel och oklippt, med förspelet (13,5 s instrumentalt) och mellanspelen. Alla rader i `en/rader.txt` hörs i ordning med ekot. Inga svenska ord eller ljud.
- Whisper hittar på "Let's see what the crayon is drawing" en gång till i förspelet (0:30). En kort omtranskribering av 0:24–0:37 ger bara musik, så det är en whisper-hallucination.

## 3. Tempo och tidskarta

- Bilden följer sången genom tidskartan i `en/rader.txt`. Stickprov på 20 ställen: det som sjungs syns när det sjungs. Det gäller blomman och "one more", glassberget på "yummy pink ice cream", ballongen, molnet, bilen ("Beep, beep!"), glasskiosken, "Uh-oh, it's wobbly", dansen med leoparden och sista refrängens lista (blomman, ballongen, bilen, glassen kommer som klistermärken i ordning).
- Ritintrot är 12,8 s efter introt (11,3 s), som i kapitlen (+24,1 s).

## 4. Bild

- Introt: Tiny Crayon TV-logotypen och titelbandet *Pink Is My Favorite Color* (kollat i bilder 0–12 s).
- Kritan ritar blomman, bilfärden, glassberget, molnhoppen, kiosken, grodans trollstav och dansen ser bra ut. Inget går genom något, ingen figur snurrar, inga tjocka vita kanter.
- Det engelska prenumerera-kortet är sist.

## 5. Ljud

- Sången ligger över effekterna, Shannys repliker hörs tydligt över skogsljudet. Visslorna (CC BY, joedeshon) är krediterade i beskrivningen före subscribe-raden.
- Inga klick eller avklippta ljud.

## 6. Språk (`en/rost.txt`, `en/rader.txt`, `en/youtube.md`)

- Naturlig amerikansk engelska för små barn. Inga djurnamn sjungs eller sägs, inget "What can it be?", inget "babies".
- Beskrivningen kallar sången "a happy song", aldrig lugn.
- Titel (*Pink Is My Favorite Color*), beskrivning, kapitel och miniatyr stämmer med filmen och med introts nya titel. Kapitlen är sångtiden + 24,1 s och stämmer med filmen (stickprov på alla 14).
