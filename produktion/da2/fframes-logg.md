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

## Natten till 25/12: hela filmer med ljud, och ruta för ruta

**`produktion/da2/hel.py`** gör en hel film med röst, ljud, prenumerera-kort och (med `--intro`) Dinolands nya intro, eller bara en ändrad bit som läggs in i den förra filmen. Hur den körs står i `format/dinoland.md`. Den är inte sedd av Sanna.

| Film (1080p, bara bilden, hela kommandot) | Förut | Kodning i sidan, två körningar |
|---|---|---|
| Dinorna gungar | 337 s | 87 / 78 s |
| Dinon vill bada (`dal`) | 489 s | 188 / 191 s |
| God natt dinon (`dal`) | 377 s | 107 / 106 s |
| Dinon gömmer sig (`dal`) | 384 s | 85 / 82 s |
| Dinon sitter fast | 382 s | 93 / 111 s |

Datorn hade oftast 30–85 % ledig processor före varje körning. Hela kommandot med ljud, kort och nytt intro: God natt dinon på 297 s.

**Varje ruta jämförd**, det värsta stycket om 24 × 24 punkter, gräns 12 av 255:

| Film | Gammal mot ny | Ny mot ny |
|---|---|---|
| Dinorna gungar | 0 av 5 983 (högst 7,9) | 0 (högst 4,6) |
| Dinon gömmer sig | 0 av 6 829 (högst 7,7) | – |
| Dinon sitter fast | 0 av 6 936 (högst 7,4) | – |
| Dinon vill bada | 1 av 6 702: 123,17 s, en svag skuggkant på sanden | samma ställe skiljer sig, alltså scenen |
| God natt dinon | 27 av 6 308: 76,5–78,4 s, det varma skenet flimrar | 35 rutor på samma ställe, alltså scenen |

- **Skenet i God natt** ligger 6 mm över marken och hamnar ibland under den. 2 cm räcker (`glod(…, 0.006, …)` → `0.02`): största hoppet 8,2 → 3,3. Skickat till sessionen för avsnitt 6, inte ändrat här.
- **En fix på 8 s** i Dinorna gungar: 240 rutor nya, de andra 5 743 är bit för bit desamma. Ljudet −14,4 LUFS, topp −1,5 dBFS, som förut.
- Gamla filer är märkta bt601 och full omfång, nya bt709 och tv. Jämför aldrig utan att läsa var och en med sin egen märkning, annars ser hela filmen fel ut (medelfel 6).
- Vägen går inte genom fframes eller Skia alls: det är filmernas egna three.js-sidor, kodade av webbläsaren.

## Kritans bok och Kritans musik

`LK_KODA=1` fungerar även där utan ny kod. 12 bitar om 12 s ur 062, 083, 089, 093, 094 och 099: ingen ruta över gränsen (högst 7,8). Men i 062, 083, 089 och delar av 099 blev det knappt fortare, för **70–95 % av tiden är att rita figuren**.

**Orsaken:** `figurKort` i `popupbok/uppslag.js` ritar djuret (svg med darr och vit kant) på en `duk()`, som med flit ritas i processorn (`willReadFrequently`, för omslagens skull, 27/11). Figuren behöver inte det. Med en vanlig canvas för just den:

| Per ruta, bara `seek` | Nu | Figuren på grafikkortet |
|---|---|---|
| 062 vid 131 s | 380 ms | 100 ms |
| 083 vid 55 s | 1 320 ms | 100 ms |
| 089 vid 59 s | 540 ms | 18 ms |
| 099 vid 90 s | 400 ms | 94 ms |

- Hela 089 (3 555 rutor) med ändringen och `LK_KODA=1`: 114 s. Med figuren i processorn hade den tagit ungefär 40 minuter (räknat ur 0,67 s per ruta, inte mätt).
- Sju bitar om 12 s, varje ruta mot dagens film: ingen över gränsen (högst 7,5). Hela 089 två gånger: exakt samma bild.
- 32 scener, 40 tider i varje, skärmbilder: allt under gränsen utom den saknade kritan nedan. Skillnaden är kanter som flyttas mindre än en punkt.
- **Inte inlagt.** Koden är delad av alla böcker, så Sanna bestämmer. Ändringen är en rad: `figurkort-gpu.patch` i sessionens anteckningsmapp.

**Kritan kan saknas i en enstaka ruta.** Den läggs in på nytt i sidan för varje ruta, och en vanlig skärmbild kan tas innan den hunnit målas. I 075:s lammprov hände det 1 gång på 400 skärmbilder med den gamla koden och 1 på 160 med den nya, alltså finns felet utan ändringen. Om det blir vanligare med den går inte att säga på så få. Med `LK_KODA=1` väntar koden på bilden (`decode()`), så felet ska inte kunna uppstå där. Använd därför ändringen ihop med `LK_KODA=1`.

**089 har en trasig ruta i scenen:** vid 18,73 s hoppar pandan till en annan pose i en enda ruta (mindre ögon, lägre huvud). Samma i båda renderingarna, alltså i `havet.js`. Inte rättat.
