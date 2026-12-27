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
- **Engelska, tyska och polska** har samma mjölkoval på hinken i sina färdiga filmer, och repliken finns kvar där. De är inte rörda. Bilden blir rätt
  när de renderas nästa gång, repliken måste tas bort för sig (`SCH` i `rader.mjs`). Engelska går ut 7 januari, tyska är ute, polska var schemalagd till 22/12.
- **Kan bli bättre:** "Titta, hinken är full!" (2:13) visar en hink där mjölken inte syns, bara glitter.
