# Sångintro v2 i fframes

Samma intro som HTML-scenen i mappen ovanför (`../index.html`, godkänd 2026-12-22), byggt i Rust. Godkänt av Sanna 2026-12-22: nya sångavsnitt renderar introt härifrån. HTML-scenen ligger kvar som förlaga.

```bash
./render.sh rod                                   # intro-rod.mp4, titeln "Röda sången"
./render.sh turkos "Borsta, borsta" intro.mp4     # egen titel och fil
./render.sh turkos "Brush, Brush" intro-en.mp4 --en   # TINY CRAYON TV, 7,75 s
```

Filmen har jingeln och effekterna färdigmixade (1920×1080, 30 fps, 8,7 s = 261 bildrutor, engelska 233). En rendering tar ca 15 s. Färgerna och deras titlar står i `FARGER` i `src/lib.rs`, tiderna i `SV` och `EN`. Skriptet skickar valen som `FARG`, `TITEL` och `SPRAK`.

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

- Alla filter räknar i sRGB utom `papper`: fframes gör om bruset i `feDisplacementMap` annars, och då blir line boil sned.
- `rit_bana` är en egen kopia av kritans ritkod, för att `kritan::kritan_ritar::bana` saknar vikt per streck (`vikt` i `verktyg/kritan-ritar.js`).
- `media/fredoka-600.ttf` är Fredoka (OFL) låst till vikt 600.
