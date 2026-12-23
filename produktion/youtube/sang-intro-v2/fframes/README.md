# Sångintro v2 i fframes

Samma intro som HTML-scenen i mappen ovanför (`../index.html`, godkänd 2026-12-22), byggt i Rust. Godkänt av Sanna 2026-12-22: nya sångavsnitt renderar introt härifrån. HTML-scenen ligger kvar som förlaga.

```bash
./render.sh rod                                   # intro-rod.mp4, titeln "Röda sången"
./render.sh turkos "Borsta, borsta" intro.mp4     # egen titel och fil
./render.sh turkos "Brush, Brush" intro-en.mp4 --en   # TINY CRAYON TV, 7,75 s
# förhandsvisning (Sanna 22/12: kort och instrumentalt för en, de och pl; svenska som förut), 5,5 s:
./render.sh turkos "Brush, Brush" intro-en.mp4 --en --kort   # också --de och --pl
# kvällsljus, för God natt-mixen (också prenumerera/render.sh sv <mapp> --kvall):
./render.sh morkbla "God natt" intro-kvall.mp4 --kvall
# tidigare prov, 8,7 s:
./render.sh turkos "Brush, Brush" intro-en.mp4 --en --jingel c2   # ny engelsk jingel a, b, c eller c2 (c med upptakt), 8,7 s
./render.sh turkos "" intro-de.mp4 --de               # KLEINE KREIDE, bara instrument, 8,7 s (--jingel a|b|c|c2, annars c2)
./render.sh turkos "" intro-pl.mp4 --pl               # MAŁA KREDKA, samma jinglar
```

Filmen har jingeln och effekterna färdigmixade (1920×1080, 30 fps, 8,7 s = 261 bildrutor, engelska med gamla jingeln 233). En rendering tar ca 15 s. Färgerna och deras titlar står i `FARGER` i `src/lib.rs`, tiderna i `SV` och `EN`. Skriptet skickar valen som `FARG`, `TITEL`, `SPRAK` och `JINGEL`; `sprak()` i `src/lib.rs` säger vilket namn, vilka tider och vilken jingel det blir. När Sanna har godkänt den korta varianten: gör den till standard för `en`, `de` och `pl` där (`None`).

En bild eller ett ark utan att rendera filmen (från den här mappen):

```bash
FARG=rod cargo run --release -- strip all -n 12
```

## Jämfört med HTML-scenen

`jamforelse-turkos.jpg` visar 13 tider ur båda filmerna, HTML till vänster. Lägen, former, rörelser, färger och ljud är desamma. Det som skiljer:

- Kanterna på klistermärkena kan skilja under en pixel. Chrome ritar filterlager i 100 % och skalar dem med kameran; här efterliknas det med 0,45 px oskärpa (`boil`, `sk-sak`).
- Kritkornet i svepet är lite skarpare.
- Engelska är 233 hela bildrutor, alltså 7,767 s. Jingeln är tyst från 7,75 s.

## Bra att veta

- Kvällen (`LJUS=kvall`) är färguppsättningen `KVALL` bredvid `DAG` i `src/lib.rs`: himlen ur 105 *Blunda, blunda*, 105:s måne (`media/manen.png`), stilla stjärnor, tre dova moln, och en ljusare kant runt kritstrecken och bokstäverna så att nattblått syns mot himlen. Utan `LJUS` är bilden pixelidentisk med förut.
- Alla filter räknar i sRGB utom `papper`: fframes gör om bruset i `feDisplacementMap` annars, och då blir line boil sned.
- `rit_bana` är en egen kopia av kritans ritkod, för att `kritan::kritan_ritar::bana` saknar vikt per streck (`vikt` i `verktyg/kritan-ritar.js`).
- `media/fredoka-600.ttf` är Fredoka (OFL) låst till vikt 600.
- `media/fredoka-pl-600.ttf` används bara för de polska titlarna. Fredoka har ó, ł och Ł men inte ą ć ę ń ś ź ż; `fredoka-pl.py` ritar dem på Fredokas egna bokstäver med måtten från `verktyg/miniatyr.js`.
- Nya jinglar, tyska och polska: Fia ligger framför kritan och håller sig två bokstäver bakom den, som i det engelska introt (`fia_framfor`).
- De tyska och polska titlarna i `FARGER` är förslag. Tyskan följer reglerna i skillen `tysk-putsning`; ingen tysk- eller polsktalande har läst dem.
- Tiderna för titel, blommor och kritsvep är de svenska (`SV`). Granskat i rutor 6 gånger/s: kritan täcker aldrig Fia. Med den längsta polska titeln, "Pomarańczowa piosenka", går kritans bakände lite ut ur bild när den väntar.

## Förhandsvisningarna i `film/ny-jingel/`

**Gäller nu:** `intro-turkos-<en|de|pl>-jingel-c-kort.mp4`, 5,5 s (165 bildrutor), tiderna i `TID_KORT`, jingeln `jingel-instr-c-kort.m4a`. Resten är tidigare prov: `intro-turkos-en-jingel-<a|b|c>.mp4`, `intro-turkos-de-jingel-<a|b|c>.mp4` och `intro-turkos-pl-jingel-c.mp4`. **`…-jingel-c2.mp4`** (en, de, pl) är C med två slags upptakt, så att musiken hörs från ca 0,1 s; de gamla C ligger kvar för jämförelse. Polska med a och b låter likadant som de tyska.
