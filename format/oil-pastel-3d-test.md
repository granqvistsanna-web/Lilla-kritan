# Recept: Oil pastel 3D test

Så görs en 3D-figur från Meshy som ser ritad ut i kraftig oljepastell: platt päls, en jämn tuschkontur, inre linjer mellan kroppsdelarna, ett 2D-ansikte ovanpå och en pastellskuggare över hela bilden. Förlagan är katten (`produktion/meshy-prov/katt/`, Sanna 20/12): `index.html` är riggtestet, `katt-riggtest.mp4` filmen (35 s, 1280×720, 24 bilder/s) och `README.md` alla mått. Bygger på `format/3d-dinor.md` (ansiktet, toonljuset), läs den också.

Status: prov, inte godkänt för avsnitt. Minnet *Inget korn på saker* (074, 049) gällde korn per sak i 2D-avsnitten; det här är korn på hela bilden och Sanna bad om det själv.

## 1. Figuren i Meshy

- **Referensbild:** en ansiktslös leksak, slät, platta färger, på vit botten. Inget ansikte, det ritas i kod.
- **Kläder:** ska figuren alltid ha dem, lägg dem i referensbilden, så modellerar Meshy dem med veck och krage. Ska den byta kläder, gör den utan och lägg plaggen ovanpå (punkt 5).
- **Meshy:** `image_to_3d`, geometri `meshy-t2.5` med `target_polycount` 15000, textur `meshy-n1`, `pose_mode` t-pose. Sedan `check_rigging`, `rig_model` (biped, Mixamo-skelett) och `download_model` (glb, gång och spring). Ca 21 krediter.
- Spara `*-referens.webp`, `*.glb`, `*-rigg.glb`, `*-gang.glb`, `*-spring.glb` och task-id i figurens `README.md`.

## 2. Riggen i three.js

- Kopiera `katt/index.html` och byt filnamnen. three.js r160 via importmap. GLTFLoader gör `mixamorig:Head` till `mixamorigHead`.
- Lederna vrids kring axlar i världen (`vridV`), tecknet provas fram i vila (`tecken`). Armarna hänger 66°, så det finns en glipa mot kroppen.
- **Öron och svans:** Meshy ger dem inga ben. `node katt-diag.mjs diag.json` och `python3 katt-ben.py diag.json` lägger ett ben per öra och fyra i svansen, med vikterna räknade längs ytan från spetsarna (`katt-ben.json`). Ändra spetsarnas sökregler i skriptet för en ny figur.
- **Huvudet krymper inte:** Meshy ger haka och kinder ca 10 % arm-, axel- och handvikt. Flytta den till huvudet (över halsen) och nacken, annars dras huvudet ihop när armarna lyfts. Koden ligger i benblocket i `index.html`; höjderna (57,5 och 55,5 cm) mäts om per figur.
- Gång och spring spelas på stället ur Meshys klipp (höften fast i x och z).

## 3. Ytan

- **Pälsen i en färg:** texturen samlas till den vanligaste färgen (`?farger=1`, standard). Flera färger gav fläckar som såg röriga ut.
- **Lite djup:** mjuk toon i tre steg (`tonG`), skuggsidan ca 12 % mörkare. Omgivning 2,14 och sol 1,07 (r160 delar ljuset med π). `?djup=0` platt.
- **Rosa öron:** en mask (`katt-ora-rosa.png`) där Meshys textur var rosa, målad i `#f3aaa5`.
- **Bakgrund:** markens grön utan horisont, dimman i samma färg (`?himmel` ger himlen).

## 4. Linjerna

- **Kontur:** ett skal med baksidor, utflyttat i bildens plan, 3,4 px i 1280 oavsett avstånd. Använd `normalMatrix * objectNormal`, inte `transformedNormal`: med `BackSide` vänder three.js den inåt och konturen försvinner.
- **Inre linjer:** en kopia av kroppen i lager 1 ritar varje hörns kroppsdel (huvud, bål, armar, ben, svans, tröja) och djupet. Linjen läggs bara där en del ligger minst 4 mm framför en **annan** del, så Meshys små bulor inte ger kritstreck.

## 5. Kläder ovanpå (t-tröjan)

- **Måla** plagget i texturen (`katt-trojan.png`): varje bildpunkt får sin 3D-punkt (rastrera trianglarna i UV), kanterna läggs i 3D (fållen 28,5 cm, ärmarna till 17,8 cm från mitten, rundhals 4 cm lägre fram) och färgen växer ut 6 bildpunkter över sömmarna.
- **Skal:** samma trianglar utflyttade 5 mm längs normalen, fållen och ärmarna vidgas upp till 14 och 12 mm, kanterna klipps med bilden (`alphaTest`). Samma hud och ben som kroppen, egen kontur och egen del i de inre linjerna.
- Ett skal kan inte få veck eller lös form. Ska plagget vara kvar, gör om figuren i Meshy med plagget i bilden (punkt 1).

## 6. Ansiktet

Som i `format/3d-dinor.md`: punkterna hittas med strålar framifrån mot huvudet i vila och fästs på `Head`, ögon, nos, mun och kinder ritas i 2D ovanpå (`?ogon=`, `?ansikte=`). Glansen klipps till ögat och sjunker med ögonlocket, annars hamnar den utanför i ledsen och sömnig.

## 7. Oljepastell

`pastell()` i `index.html`: 3D-bilden och ansiktslagret läggs ihop i en tredje duk med en skuggare.

- **Pappret syns** i tandningen där pastellen inte fäster: ljusare, mot `#fdf5e3`.
- **Dragen** är långa band (55 × 4 px) som går åt olika håll i fält om ca 90 px; färgen varierar ±11 % i dem och vaxet blir tjockare i kanten av dragen.
- **Texturen står still** (Sanna 20/12: *"texture not moving"*). Bara kanterna darrar, 0,9 px i långa vågor, ny form 6 gånger/s (*"less line boil"*, *"make lines more smooth"*). 2,5 px och ett fint darr på 1,2 px var för mycket.
- `?pastell=0` av, `?pastell=0.5` svagare.
- Gäller hela bilden. På krämvit päls syns pastellen lite, eftersom pappret har nästan samma färg; på färgfält syns den mest.

## 8. Rendering

- Sidan serveras från repots rot (repo-node på 8813). Webbläsarpanelen i appen tappar WebGL efter några laddningar: rendera med Playwright i stället.
- `seek(t)` ritar en bild, `window.DURATION` är längden. Film: `bash verktyg/rendera-plats.sh node produktion/meshy-prov/katt/katt-film.mjs "http://localhost:8813/produktion/meshy-prov/katt/index.html?text" ut.mp4 24` (skärmbild per bildruta till ffmpeg).
- Kolla stillbilder först: framifrån och från sidan (`?vy=0…3`), närbild (`?nara`), armarna upp, ledsen och sömnig.

## Vanliga fel

- Konturen borta: `transformedNormal` i ett `BackSide`-material (se 4).
- Huvudet krymper med armarna uppe: armvikt i hakan (se 2).
- Glansen utanför ögat: klipp den till ögats form.
- Svansen rullar i stället för att lyfta: lyft kring en axel tvärs över svansen (riktning × upp), inte kring x.
- Linjer överallt på kroppen: de inre linjerna jämför djupet utan att se vilken del det är.
