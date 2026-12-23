# Intro- och outrokort: status 2026-12-22

Genomgång av alla intro- och outrokort efter att sångintro v2 godkändes. "Nya stilen" = sångintro v2:s värld i fframes (`produktion/youtube/sang-intro-v2/fframes/`).

## Klart eller förhandsvisning finns

| Kort | Språk | Status |
|---|---|---|
| Sångintro v2 | sv, en | Godkänt 2026-12-22. `fframes/render.sh <färg> "Titel" ut.mp4 [--en]` |
| Prenumerera-kortet | sv, en, de, pl | Byggs om i nya stilen av huvudsessionen (`sang-intro-v2/fframes/src/kort.rs`, förhandsvisning i `prenumerera/ny/`) |
| Gissa ljudets intro | sv, en | **Förhandsvisning:** `mix/gissa-ljudet-liggande/intro-v2/intro.mp4` och `intro-en.mp4`. Samma kommando som sångintrot: `render.sh orange "Gissa ljudet"` / `"Guess the Sound" --en`. 8,7 s (gamla 9,0), engelska 7,77 s. En fil med jingel och effekter, så `satt-ihop.sh` ska inte lägga jingeln en gång till |

Mixarnas intron (`mix/mix-1` … `mix-10`, `leka-mix`, `jul-mix`, `godnatt-mix`, `color-songs-en`) är också det gamla sångintrot med en annan titel. De mixarna är publicerade och rörs inte. En ny mix får sitt intro med samma kommando.

## Beslut av Sanna 2026-12-22

- **Hela Lilla Kritan-introt bara på långa mixar.** Kritans bok, Kritans musik och Kritans resa behöver det inte (*"just use lilla kritan full intro on long mixes such as kritans bok kritas musik kritans resa dont need it"*).
- **Outrot används alltid, och outrot är prenumerera-kortet** (*"however always use the outro"*; på frågan vilket: *"Prenumerera-kortet"*). Det görs inget nytt outro med logotyp.
- **Bilderbokens papperskort behålls** (svenska introt, julintrot, outrot per djur, Gissa ljudets outro): byggs inte om.
- **Sångintro på tyska och polska görs**, med instrumental jingel. Engelska får en ny jingel. Arbetet går i en egen session; förhandsvisningar hamnar i `sang-intro-v2/fframes/film/ny-jingel/`, jinglarna i `format/jingel-en-v2/` och `format/jingel-instrumental/`.
- **Engelska, tyska och polska sångintrot kortas till ca 5 s** med jingel C (*"c is ok but it starts too late"*, *"can it be around 5s max"*). Det svenska är kvar på 8,7 s. Korta förhandsvisningar: `sang-intro-v2/fframes/film/ny-jingel/…-jingel-c-kort.mp4`.
- **Polskt bilderboksintro görs** (3D-boken per djur, `SPRAK=pl` i `bilderbok-intro-en/render.sh`), i en egen session.

## Kvar att fråga

- Får vanliga sångavsnitt (färgsångerna) fortfarande introt, eller bara mixarna?

## Egen stil, rörs inte

- **Kritans bok och Kritans fordon:** inget introkort, boken är introt; slutar med kritirisen.
- **Kritans musik:** titeln i himlen och kritring, i varje film.
- **Dinoland:** eget intro ("Dinoland", "Avsnitt N").
- **Kritans resa:** lilla planeten i fframes, godkänt 21/12.
- **Julkalendern:** egna 3D-intron och slut.
- **Kritans ABC:** inget eget kort, första filmen i en mix behåller sitt intro.
- **Tittut-kortet:** arkiverat 2026-12-18.

## Finns inte

Det allmänna introt och outrot i `format/intro-outro.md` (logotyp på vitt papper, `assets/format/intro.mov`, `outro.mov`, outrojingel) har aldrig gjorts som filer. `format/regler.md` nämner fortfarande "det vanliga outrot". Texten bör rättas när besluten ovan är tagna.
