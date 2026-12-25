# Dinolands intro: Flygturen

Sanna 2026-12-24: *"lests create unique intro for dinoland episodes"*, *"short video intro"*, *"with music"*. Fyra skisser (`skiss/`), hon valde nr 4, sin egen idé: *"a gen ai video of fly over with the dinodal and then every will set on sky and the move down to new episode"*, *"i like this! keep this"*.

**Vald version: F** (Sanna 2026-12-24, efter fem varianter: *"Use F, with the flying dino over the title, as Dinoland's intro"*). Rosa dinon går mot fruktpalmen, flygdinon flyger ovanför titeln.

6,8 s till `dino-jingel-b`: flygklippet över dalen (0–3,9 s), *Dinoland* i himlen (3,2 s), *Avsnitt N* (4,3 s), kameran ner till avsnittet (5,15–6,25 s). Tiderna är skissens och ändras inte utan att Sanna ber om det.

| Fil | Vad |
|---|---|
| `flyg/flygturen.mp4` | flygklippet som används (variant F), färdigt i introts takt: 1920 × 1080, 30 bilder/s, 6,4 s. Görs om med `uv run varianter.py flow flygdino -o flyg/flygturen.mp4` ur `flyg/flygtur-veo-rosa.mp4` (Google Flow) och flygdinons bilder i `lager/flyg/`. Filmerna ligger inte i git (`*.mp4`) |
| `flyg/flygtur-veo.mp4` | det första flygklippet (skiss 4, utan dinor), Google Flow (Veo 3.1 Lite, 8 s, 1280 × 720, 10 krediter). Används inte längre; `uv run varianter.py -o x.mp4` ger det i introts takt |
| `index.html` | titellagret på genomskinlig botten: titeln, raden under och skarven ner mot avsnittet (`?avsnitt=Avsnitt 2`, `?t=4.8`) |
| `rendera.mjs` | lägger ihop flygklippet, titellagret, jingeln och avsnittet i ett ffmpeg |
| `avsnitt-prov.jpg` | stillbild som står in för avsnittet i provet |

```bash
# ett nytt avsnitt, renderat utan egen titel, med sitt färdiga ljud (avsnittet börjar 5,17 s in)
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <avsnitt.mp4> --avsnitt "Avsnitt 2" [-o ut.mp4]
# en film som redan har det gamla introt (Dinoland 1): det nya läggs över på samma tider, ljud och längd rörs inte
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <film.mp4> --har-intro [-o ut.mp4]
# prov över stillbilden -> dinoland-intro-prov.mp4
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs
```

- **Jingeln** ligger på samma nivå som i det godkända Dinoland 1 (medel −24,8 dB de första 2,5 s).
- **Skarven:** flygklippets nederkant tonas in i en persikoton (`#fdd5c0`, himlens nederkant i klippets sista bild) som tonas ut över avsnittets himmel och försvinner 0,5 s efter att kameran landat. Flytten räknas i hela bildpunkter, lika i sidan och i ffmpeg; `rendera.mjs` stannar om de skiljer sig.
- **Inte i fframes:** introt är ett färdigt videoklipp, en titel i SVG och en sammanläggning i ffmpeg. Det finns ingen scen att räkna.
- **Det första klippet:** Flow lade till egna växter i klippets kanter (två palmer, lite vass) trots prompten, och klippet är mer en inåkning som lyfter än en flygtur. Ett nytt klipp behöver en bredare startbild.

## Varianter (24/12, Sanna valde F)

Sannas idéer: *"walking dino on ground"*, *"and maybe flying dino in sky"*. Titeln, tiderna, jingeln och övergången till avsnittet är desamma i alla varianter; bara flygklippet byts, med `--flyg`. På feedbacksidan: `dinoland-intro-b` till `-f`. E rekommenderades, **Sanna valde F**, som nu är `flyg/flygturen.mp4` och standard i `rendera.mjs`.

| Variant | Klipp med avsnitt 1 | Flygklipp | Vad |
|---|---|---|---|
| **B** | `dinoland-intro-b.mp4` | `flyg/variant-b.mp4` (`dino`) | rosa dinon går över kullen mot fruktpalmen, 0–2,9 s, tills kameran lämnar marken |
| **C** | `dinoland-intro-c.mp4` | `flyg/variant-c.mp4` (`flygdino`) | flygdinon (riggen ur `../dinon-och-flygdinon/`) kommer in från vänster vid 1,9 s och flyger ovanför titeln |
| **D** | `dinoland-intro-d.mp4` | `flyg/variant-d.mp4` (`stig`) | ett annat flygklipp: jämn flygtur längs stigen fram mot fruktpalmen, sedan upp i himlen. Inga dinor |
| **E** | `dinoland-intro-e.mp4` | `flyg/variant-e.mp4` (`flow`) | hela flygturen gjord i Google Flow med rosa dinon i startbilden (Sanna: *"consider creating video in flow"*): hon går mot fruktpalmen och kameran lyfter mot himlen |
| **F** | `dinoland-intro-f.mp4` | `flyg/flygturen.mp4` (`flow flygdino`) | E med flygdinon (riggen) ovanför titeln |
| Kombination | `dinoland-intro-kombination.mp4` | `flyg/variant-kombination.mp4` (`mjuk dino flygdino`) | B + C på det godkända klippet med mjukare rörelse. Ligger inte på feedbacksidan |

```bash
cd produktion/da2/intro
node lager.mjs                                          # dinorna som genomskinliga bilder -> lager/rosa, lager/flyg (ca 25 s)
uv run varianter.py dino -o flyg/variant-b.mp4          # flygdino, stig, flow, flow flygdino eller mjuk dino flygdino för de andra (ca 20 s)
node rendera.mjs <film.mp4> --har-intro --flyg flyg/variant-b.mp4 -o ut.mp4
```

- **Granskningen av det godkända introt:** titeln börjar på jinglens slag och skarven är ren. Svagheter: bilden står still de första 0,4 s; ungefär var tredje bildruta tar ett dubbelt steg (24 bilder/s spelat 1,7 gånger fortare i 30); himlen tvärstannar vid 3,9 s; palmkronor och vass i kanterna tonas fram som spöken vid 0,4–0,7 s.
- **`mjuk`** rättar de fyra sakerna: klippet börjar 1,5 s in, mellanbilderna räknas fram och himlen bromsar in mjukt. B och C har kvar det godkända klippets rörelse, så att bara dinon skiljer.
- **Rosa dinons steg** är 0,27 m per cykel, som i avsnitt 3. Med 0,41 m spretade benen och hon såg nedsjunken ut. Marken följs i klippet, så att fötterna står still på den. Hennes väg är mätt i det godkända klippet och går inte ihop med `stig`.
- **`flyg/flygtur-veo-rosa.mp4`** (variant E och F, Veo 3.1 Lite, 10 krediter): startbilden `flyg/start-rosa.jpg` är dalmålningen `skiss/flyg/dalen-start.jpg` med den riktiga riggen (`lager/rosa/021.png`) och en markskugga, slutbilden är `flyg/slut-himmel.jpg`. Med båda bilderna låsta höll Flow hennes utseende, hittade inte på några växter och slutade i rätt himmel. Bild 66–183 spelas en per bildruta (1,25 gånger så fort), så inget räknas fram; resten är bara himmel som bromsar in. En vit prick och en vit fläck i himlen tvättas bort av `tvatta()`.
- **Flow eller riggen:** Flow vinner för dinon på marken, för steg, skugga och kamera hör ihop i samma bild. Flygdinon läggs på med riggen, för där bestämmer vi exakt när hon kommer och att hon håller sig ovanför titeln.
- **`flyg/flygtur-veo-stig.mp4`** (Veo 3.1 Lite, 10 krediter, startbild `flyg/start-stig.jpg`): bara bild 73–105 används, långsamt. Före dem har Flow hittat på suddigt gräs, efter dem åker kameran genom palmen. Lutningen upp mot himlen görs i `varianter.py`, med marken som eget lager.

## Variant G: F med mer liv (25/12, väntar på Sanna)

Sanna 24/12 om introt: *"could be more with … slight movement in trees and glittering in water and also the trollslända"*. Den springande dinon tog hon inte med. Komposition, titel, flygödlans bana, längd och ljud är som i F, vars filer ligger kvar.

| Nytt | När | Hur (`liv.py`) |
|---|---|---|
| Vind i palmerna, vassen och gräset på grottan | 0–3,6 s | mjuk förskjutning av växternas områden i Flow-klippet, högst ca 7 px i topparna. Kameran följs i klippet, rötterna står still, rosa dinon är undantagen (`rosa()`) |
| Glitter i dammen | 0–2,3 s | korta kritstreck och små fyruddiga blänk som följer med vattnet. Vart och ett tänds och släcks en gång på 1,0–1,4 s |
| Trollsländan | 0–2,9 s | modulen ur `../trollslanda/`: svävar till vänster i himlen, flyger i en båge över fruktpalmen, svävar ovanför dammen och drar ut till höger innan titeln kommer. Banan står i `lager.js`. Inget eget ljud |
| Flygödlans ansikte ur Dinoland 7 | 1,9–6 s | `ogonSkala: 0.72`, `mun({ le: 0.33, fran: 0.25 })` i `lager.js` (`flyg-g`). Jämförelse F, G och Dinoland 7: `ansikte-f-g-dinoland7.jpg` |

```bash
bash verktyg/rendera-plats.sh node produktion/da2/intro/lager.mjs g      # lager/flyg-g och lager/troll (20 s)
bash verktyg/rendera-plats.sh uv run produktion/da2/intro/varianter.py flow flygdino liv -o produktion/da2/intro/flyg/flygturen-g.mp4      # 20 s
bash verktyg/rendera-plats.sh node produktion/da2/intro/rendera.mjs <film.mp4> --har-intro --avsnitt "Avsnitt 2" --flyg produktion/da2/intro/flyg/flygturen-g.mp4 -o ut.mp4
```

`dinoland-intro-g.mp4` är G på avsnitt 1 (15 s), `dinoland-intro-f-och-g.mp4` är F och sedan G (från 0:07,5), den som ligger på feedbacksidan. **När G är godkänd:** byt standardklippet i `rendera.mjs` (`flyg/flygturen.mp4`) till `flyg/flygturen-g.mp4`; då får `../hel.py --intro` och `../dinon-sitter-fast/intro-och-kort.sh` det också.

`taggarna.html`, `dino.mjs` och `dino/` är förslag 1 (Taggarna), påbörjat och lagt åt sidan samma dag.
