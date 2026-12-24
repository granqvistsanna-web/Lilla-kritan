# Dinolands intro: Flygturen

Sanna 2026-12-24: *"lests create unique intro for dinoland episodes"*, *"short video intro"*, *"with music"*. Fyra skisser (`skiss/`), hon valde nr 4, sin egen idé: *"a gen ai video of fly over with the dinodal and then every will set on sky and the move down to new episode"*, *"i like this! keep this"*.

6,8 s till `dino-jingel-b`: flygklippet över dalen (0–3,9 s), *Dinoland* i himlen (3,2 s), *Avsnitt N* (4,3 s), kameran ner till avsnittet (5,15–6,25 s). Tiderna är skissens och ändras inte utan att Sanna ber om det.

| Fil | Vad |
|---|---|
| `flyg/flygtur-veo.mp4` | flygklippet, Google Flow (Veo 3.1 Lite, 8 s, 1280 × 720, 10 krediter), startbild `skiss/flyg/dalen-start.jpg` ur `platser/huvudmalning/dalen-ruta.jpg`. De första 6,6 s spelas på 3,9 s |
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
- **Flow lade till egna växter** i klippets kanter (två palmer, lite vass) trots prompten, och klippet är mer en inåkning som lyfter än en flygtur. Ett nytt klipp behöver en bredare startbild.

`taggarna.html`, `dino.mjs` och `dino/` är förslag 1 (Taggarna), påbörjat och lagt åt sidan samma dag.
