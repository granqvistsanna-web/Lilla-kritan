# Dinoland, snabbare rendering: mätningar 24 december 2026

Sanna 24/12: *"rewrite fframes for some to make it faster"*. Här står vad som är mätt. **Sanna valde kodning i sidan samma kväll** (*"Use page encoding"*). Den ligger i den delade renderaren bakom `LK_KODA=1`, av från början. Inget är portat till fframes.

## Var tiden går i dag

`render.mjs` tar en skärmbild av sidan per ruta. Själva three.js-scenen är snabb. 1080p, ms per ruta, tre ställen per film (45 rutor var), 3D-lagret kontrollerat efter varje steg:

| Film | Scenen med GPU | Med skärmbild (i dag) |
|---|---|---|
| Dinorna gungar | 3–7 | 51–56 |
| God natt | 6–14 | 50–59 |
| Dinon vill bada | 3–6, tung vattenscen 39–42 | 50–54, vattenscenen 69–86 |

960 × 540 tar lika lång tid per ruta som 1080p.

## De två vägarna

| | Kodning i sidan | fframes |
|---|---|---|
| Vad | samma three.js-sida, men lagren läggs ihop och kodas (H.264 i Macens hårdvara) i webbläsaren, utan skärmbilder | figurer, värld och ljus i Rust, rörelsen exporterad ur sidan |
| Mätt per ruta | 6–15 ms, vattenscenen 37 ms | 12–15 ms (Dinoland 1, 600 rutor på 7,0 och 9,1 s) |
| Hel film | **Dinorna gungar, 5 983 rutor på 50,6 s (8,4 ms)** | inte mätt |
| Bilden | högst 3 av 255 från sidan, medelfel 0,6–1,3. Efter kodningen medelfel 1,3–1,7 | medelfel 2,3–3,0 i Dinoland 1 (21/12) |
| Saknades då | ljudet och inkopplingen i `render.mjs` (båda klara nu) | ansikten, frukt, kritan, klistermärken, introt, ljudet, Dinoland 2–6 |

- fframes-talet är bästa fall: programmet ritar på flera GPU-kontexter, och det ger trasiga rutor (se `produktion/kritans-resa/nalle-flow/fframes-logg.md`). Exporten ur webbläsaren är inte med.
- `film.js` räknar ut varje ruta i webbläsaren. En fframes-väg som läser den måste alltså ändå stega igenom hela filmen där först.
- Tiderna är utan sidans laddning (10–22 s), ljud och hopfogning.

**Förhållanden:** kl. 17.39–17.53, ett annat renderingsjobb igång hela tiden. Ledig processor före fframes 44 och 58 %, före kodning i sidan 33, 23 och 4 %, under hela filmen 0–3 %.

## Fallgropar

- Vanliga Chrome tappar WebGL direkt efter laddningen (tre av tre försök). Använd Playwrights headless shell, den som `render.mjs` redan använder; den har också hårdvarukodningen.
- Lagren måste få sidans riktiga stil: ängens `saturate/contrast/brightness` ligger som CSS-filter på canvasen, och bada har en gömd svg som annars blir ett svart moln.
- `seek` två gånger på samma tid flyttar vissa kanter en pixel. Det gäller vanliga skärmbilder också. Kalla `seek` en gång per ruta.
- fframes-programmet startat utan `cargo run` hittar inte `libstd`: sätt `DYLD_FALLBACK_LIBRARY_PATH` till Rusts `lib/rustlib/aarch64-apple-darwin/lib`.

## Så är kodningen i sidan byggd

- `produktion/three-rum/render.mjs` med `LK_KODA=1`. Utan flaggan är allt som förut.
- `produktion/three-rum/koda-i-sidan.js`: lägger ihop lagren och kodar i webbläsaren.
- Var 10:e sekund film jämförs den kodade rutan med en riktig skärmbild, och till sist räknas rutorna och längden. Stämmer något inte stannar renderingen med ett fel.
- Två fel rättade på vägen: rå h264 till ffmpeg behöver `-r` (inte `-framerate`), och listan med kodade rutor måste tömmas före `await`, annars försvinner en ruta mitt i filmen.

Korta klipp mot dagens metod, varje ruta jämförd (24/12 kl. 19.40): Dinorna gungar 0–12 s, 360 rutor, 45,8 dB (lägst 42,6). Dinon vill bada 50–60 s, 300 rutor, 44,9 dB (lägst 43,2).

## Hela filmer, 1080p

| Film | Metod | Rutor | Kodning | Hela kommandot | Ledig processor före / efter | Bilden mot skärmbild |
|---|---|---|---|---|---|---|
| Dinorna gungar | i sidan (prov utan kontroller) | 5 983 | 50,6 s | – | 0 / 3 % | medelfel högst 1,7 |
| Dinorna gungar | i sidan | 5 983 | 113,8 s | 130 s | 17 / 0 % | medelfel högst 1,35 |
| Dinorna gungar | **dagens metod** | 5 983 | – | **382 s** | 4 / 6 % | facit |
| Dinon gömmer sig | i sidan | 6 829 | 129,8 s | 142 s | 24 / 1 % | medelfel högst 1,40 |
| God natt | i sidan | 6 308 | 130,5 s | 144 s | 0 / 3 % | medelfel högst 1,78 |
| Dinon sitter fast | i sidan | 6 936 | 138,2 s | 156 s | 0 / 7 % | medelfel högst 1,28 |
| Dinon vill bada | i sidan | 6 702 | 187,7 s | 198 s | 2 / 50 % | medelfel högst 1,40 |

Alla utom provet gick 20.04–20.35 på en nästan full dator. På samma villkor är den nya metoden alltså ca 3× fortare (382 mot 130 s), på en ledig dator räknat per ruta ca 6×. Tiderna är bilden, utan ljud och kort.

## Kontrollerat

- **Dinorna gungar, alla 5 983 rutor mot dagens metod:** 45,4 dB i snitt, lägst 42,6 (rutorna 171–187, i introt). Ingen ruta saknas eller ligger fel.
- **`qa-film.sh` på Dinorna gungar med ljud:** −14,4 LUFS, topp −1,5 dBFS, inget fryst, inget tyst. Två flaggor, samma som den tidigare filmen och förklarade i filmens README: `boil film` 185–186 s (stocken tippar) och svart vid 198,5 s (före kortet).
- **De fyra andra:** rätt antal rutor, bilden mot skärmbild var 10:e sekund, inget fryst, svart bara i slutet, sex bilder per film bredvid förhandsvisningen (jämnt 1–3,5 av 255 mörkare, syns inte). De är renderade utan ljud, så hela `qa-film.sh` är inte körd på dem.
- **Inte provat:** `--de`, `--en` och `--pl`, bokens scener och de andra three.js-filmerna.

Kortet på feedbacksidan: `dinoland-snabb` (dagens metod överst, den nya under). Inga filmer är utbytta.

**Sanna godkände bilden och committen 24/12 kl. 20.47** (*"Yes, commit it"*). `LK_KODA=1` före varje films `rendera-snabb.sh` räcker. `molnrender.sh` stannar för alla när en delad fil skiljer sig från det pushade, så ändringar i `render.mjs` committas och pushas i samma steg.
