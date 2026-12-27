# Läge: 077 i Rust (fframes), 2026-12-26

Sanna bad om 077 som prov av snabbare rendering ("Port 077 as a test"). Hela tillvägagångssättet står i `README.md`.
Sanna släppte bondgården 26/12 kl. 13.15 ("Ja, bondgården först"). Hela filmen är renderad, se "Första hela renderingen".

## Klart

- `produktion/fframes-bok/exportera-lagen.mjs`: webbläsaren räknar varje bildrutas läge ur `scener/boken/` utan att rita (4 delar samtidigt).
- `src/`: Rust-spelaren som ritar lägena. Den bygger utan fel.
- Jämfört med dagens three.js-scen i ca 60 bildrutor (sidvändningarna 1:06 och 2:32 och slutet med): medelfel ca 1–3 av 255.
  203 s visade 6,6, men bara för att three.js-bilden togs ensam: med rutor i följd är den ca 2.
- QA-rättningarna från 26/12 ingår (scenen är deras källa). Listan: `produktion/qa/bondgarden/077.md`.

## De två nya bilderna (Sanna 26/12: "Add both")

I `scener/boken/boken.js`, `FORSLAG` är nu på från början (`?forslag=` tom stänger av):
1. `spenar`: närbild på tassen, spenarna, strålen och hinken, 2:00–2:04, sedan tillbaka till `mjolka`.
2. `hej-hink`: hela leoparden med hatten och hinken, 4:00–4:02. En liten suddig flik av kons öra syns längst till vänster.

Utsnitten är justerade av mig efter QA-sessionens förslag. Sanna har inte sett dem i bild. De sista utsnitten är sedda i three.js, de första i Rust.
Samma scenfil används av en, de och pl: de får bilderna när de renderas nästa gång. Tider och ljud är oförändrade.

## Rendera (ett köjobb, från repots rot)

```bash
bash verktyg/rendera-plats.sh bash avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/film.sh
```

Bygger, exporterar till `data/`, värmer shadrarna, renderar `film/boken-fframes.mp4` och skriver tiderna ("klart på N s", "render N s").
Loggen: `film/render.log`. Slutar den med UNDERKÄND saknas troligen en figur någonstans (se nedan): rendera om när datorn är lugnare.

## Kontroller efteråt

1. `bash verktyg/qa-film.sh avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/film/boken-fframes.mp4`
2. `verktyg/qa-blixt.py` på samma film: en röd ruta blinkade vid 4:02,8 i den gamla. Rutorna däromkring är rena i Rust.
3. Titta: täta bilder (6/s) runt mjölkningen, hällningen och sidvändningarna, de två nya bilderna, hatten (0:57–1:02, 3:17–3:20),
   kons mule vid höet (1:43–1:48), och skarvarna mellan exportdelarna (ca 1:05, 2:10 och 3:14).
4. Ljudet: aldrig kontrollerat i Rust-versionen. Jämför nivå och tider med three.js-filmen.
5. Jämför tiden (export + render) med three.js, 50–60 min.

Filmen är bara bokscenen. Prenumerera-kortet och bokmusiken läggs på av avsnittets `film/satt-ihop.sh`.
`scener/boken/boken*.mp4` och `film/avsnitt-077*.mp4` är länkar till iCloud: skriv aldrig genom dem.

## Frågor till Sanna

- Klartecken att rendera?
- Ska Rust-versionen bli den riktiga filmen? 077 går ut 30 december kl. 12:00, och en ny fil kräver en ny uppladdning.
- Går provet bra: ska 075, 076, 080 och 090 spelas upp på samma sätt? Bara 077 är provad.

## Första hela renderingen 26/12 kl. 13.29

Render 304 s, export 462 s, inga shaderfel. Underkänd: leoparden var suddig 3:46–3:53, hon är skarp i three.js. `Camera::bokeh` gör allt framför fokus för suddigt.
077 använder nu `Camera::bokeh_linear` (samma formel som BokehPass) med `SUDD` 1,35, bäst av 1–1,6 mot 12 bilder i `prov6/`. Filmen renderas om med `film.sh --utan-export`
(lägena i `data/` är oförändrade). Hopfogning med kort och ljud: `produktion/qa/bondgarden/bitar/klar.sh 077`.

## Klar 13:56

Omrenderad på 287 s, hopfogad till `film/avsnitt-077-qa.mp4` (7 978 rutor, 265,9 s), alla kontroller rena. Kortet `077-ny` väntar på Sanna. Ingen har lyssnat på filmen.

## Hittat som rör andra filmer (inte undersökt där)

- Skia utelämnar tyst en figur i en bildruta om en shader tar över 1 s att kompilera, vid överlastad dator. Sök renderloggar efter
  `Compilation took longer`. Sett 58,5 s och 61 s i 077 vid belastning ca 100, rätt i två omkörningar.
- `kritan::varld` har skuggans `bias` 1,5. I 077 tog den ca 20 % av solljuset. Andra fframes-böcker kan vara lite för mörka.

Inget är incheckat av den här sessionen. `data/`, `prov*/` och `film/` är genererade och ignoreras av git. Inget i scratchpad behövs.

## Sannas kommentar rättad 27/12 kl. 13.49

Sanna 27/12 om `077-ny`, 2:08: *"milk looks misplaced in bucket. we cant see inside the bucket. remove malin lines sssh mjölk ssh mjölk"*.

- **Hinken** är ritad rakt från sidan, så mjölkovalen på den är borta i hela filmen (`storyboard/uppslaget.js`, `HINKAR`). Strålen är smalare och slutar vid
  hinkens överkant, inget stänk (`scener/boken/boken.js`, `straleIn`). Strålen till katten, hällningen och mjölken i skålarna är som förut.
- **"Sch, sch … mjölk!"** är borta två gånger i svenskan (`storyboard/rader.mjs`). Mjölkljudet är lite starkare där. Tiderna är desamma, så
  1:58–2:10 är utan berättare.
- **Film:** `film/avsnitt-077-qa2.mp4` (7 978 rutor, 266,0 s), undertexter `film/avsnitt-077-qa2.sv.srt`. Bokscenen före: `fframes/film/boken-fframes-fore-2.mp4`.
- **Ljud:** `fframes/film/boken-effekter-qa2.wav` är den gamla effektfilen där bara 119,7–126,5 s är utbytt. Hopfogning:
  `BOK=<abs>/fframes/film/boken-fframes.mp4 EFF=<abs>/fframes/film/boken-effekter-qa2.wav bash film/satt-ihop.sh film/avsnitt-077-qa2.mp4`
  (`satt-ihop.sh` tar nu `EFF`, så att länken till iCloud inte rörs).
- **Kontroller:** export 469 s, render 494 s, inga shaderfel. `qa-film.sh` rena rader, −14,7 LUFS, topp −1,7 dBFS. `qa-blixt.py` 0. `qa-borta.py` samma
  träffar som i förra filmen. Jämförd med förra filmen 5 bilder/s: bara hinken och strålen skiljer. Whisper hör inget "sch" och alla andra repliker där.
  Ingen har lyssnat på filmen.
- **YouTube:** bytt 27/12 kl. 13.58 till `film/avsnitt-077-qa2.mp4`: https://youtu.be/8Awb6lAfNYs, 30/12 kl. 12, med nya undertexter och ny beskrivning. Den förra är privat.
- **Tyska och polska** har samma mjölkoval på hinken och repliken kvar. Båda är publicerade (13/12 och 19/12) och rörs inte. Engelska: se nedan.
- **Kan bli bättre:** "Titta, hinken är full!" (2:13) visar en hink där mjölken inte syns, bara glitter.

## Engelska versionen rättad 27/12

Samma rättning som i den svenska: ingen mjölk på hinken, och "Squirt, squirt… milk!" är borta två gånger (`SCH` i `rader.mjs`, nu bara för tyska och polska). Inga tider
ändrade, så 2:09–2:21 är utan berättare. Filmen är nu också ritad i Rust och får därmed den svenskas rättningar och två nya bilder från 26/12 (närbilden på
mjölkningen 2:10–2:15 och hela leoparden vid "Bye, bucket!"). Dessutom det nya prenumerera-kortet.

- **Film:** `film/avsnitt-077-en-qa2.mp4` (8 635 rutor, 287,8 s som förut), ersatt av qa3 nedan. `avsnitt-077-en.mp4` är kvar.
- **Undertexter:** `film/avsnitt-077-en-qa3.en.srt` (samma som qa2), nya, 48 repliker ur `en/rost.txt` med tider ur `rader.mjs`. Det fanns inga engelska undertexter i `film/` förut.
- **Rendera:** `LK_SPRAK=en bash film.sh` (lägena i `data-en/`, filmen `film/boken-fframes-en.mp4`). Två hela renderingar fick shaderfel mellan 2:20 och 2:49 när
  datorn var hårt belastad. Bara 2:19–2:51 är omrenderat (`bok077 render 139s..171s`, inga shaderfel) och inbytt: `film/boken-fframes-en-qa2.mp4`.
- **Ljud:** `film/boken-en-effekter-qa2.wav` i den här mappen, den gamla effektfilen där bara 130,0–137,3 s är utbytt. Hopfogning:
  `BOK=<abs> EFF=<abs> bash film/satt-ihop.sh --en film/avsnitt-077-en-qa2.mp4` (utfil efter `--en` är nytt).
- **YouTube:** bytt 27/12 på Sannas ord, se nedan. Textförslaget är inlagt.

**Förslag till engelsk beskrivning** (`en/youtube.md`, bara en mening ändras, kapitlen är desamma):
- Nu: "Now the leopard can milk the cow: squirt, squirt … milk! Whoa, the kitty got some milk too!"
- Förslag: "Now the leopard can milk the cow! Whoa, the kitty got some milk too!"

**Kontroller (engelska):** 8 635 rutor, inga blixtar (`qa-blixt.py`), 32 provrutor stämmer med facit, hela filmen sedd en bild varannan sekund och tätt runt
2:09–2:19 och 2:36–2:51. Ljudet är mätt sekund för sekund mot den gamla filmen: bara 2:09–2:17 och prenumerera-kortet skiljer. Whisper hör inget mellan
"Time to milk the cow!" och "Whoa! The kitty got some milk too!". Ingen har lyssnat.

## Kattens hopp vid den lilla skålen rättat 27/12

Vid klippet till den lilla skålen (svenska 3:00,9, engelska 3:16,6) stod katten i tre rutor på sin gamla plats och hoppade sedan bakåt. Felet fanns i alla
versioner före detta. Orsak: gången började 0,1 s efter klippet (`vag(K3, S33 + 0.1, …)` i `boken.js` rad 496). Nu börjar den på klippet (`S33`). Kattungarna hade inte
felet, de får sin nya plats på klippet.

- **Filmer:** `film/avsnitt-077-qa3.mp4` (kort `077-ny`) och `film/avsnitt-077-en-qa3.mp4` (kort `077-en-ny`). qa2-filmerna är kvar.
- **Gjort:** lägena exporterade för 6 s per språk (`data-katt-sv/`, `data-katt-en/`), 120 rutor renderade per språk (svenska 180–184 s, engelska 195–199 s) och inbytta.
  Inga shaderfel. Ljudet är kopierat oförändrat ur qa2-filmerna, och undertexterna är samma (`avsnitt-077-qa3.sv.srt`, `avsnitt-077-en-qa3.en.srt`).
- **Kontrollerat:** ruta för ruta mot qa2 skiljer bara 30 rutor i den svenska (5418–5451) och 31 i den engelska (5888–5921), alla runt katten. Skarvarna syns inte.
  Ljudet är samma fil (MD5). Inga blixtar. `qa-borta.py`: 0 träffar i den engelska, samma 12 som förut i den svenska.
- **Hela scenen utan prenumerera-kort:** `fframes/film/boken-fframes-qa3.mp4` och `boken-fframes-en-qa3.mp4`.
- **Obs:** `data/` och `data-en/` har kvar det gamla hoppet. Kör `film.sh` utan `--utan-export` nästa gång.
- **YouTube:** svenska bytt 27/12 kl. 15.45 till qa3: https://youtu.be/_mmRWpp0Z9o, 30/12 kl. 12, på Sannas ord. Den förra (8Awb6lAfNYs) är privat. Engelska bytt 27/12 till qa3: https://youtu.be/-Zu6CCjL3ss, 7/1 2027 kl. 9, på Sannas ord. Den förra (S4iUBKjCQ2E) är privat.
- Tyska och polska är publicerade och har hoppet kvar.
- **Filmkontroll (`qa-film.sh`):** rena rader på båda. Svenska −14,7 LUFS, topp −1,7 dBFS; engelska −14,3 LUFS, topp −1,5 dBFS.
- **Feedbacksidan:** `077-ny` står som schemalagd med nya YouTube-länken, `077-en-ny` också schemalagd.
