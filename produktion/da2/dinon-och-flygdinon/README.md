# Dinoland 7: Dinon och flygdinon

Rosa dinon ser en skugga på gräset, hittar flygdinon uppe på Utsiktsstenen och vill säga hej. Kritan ritar tre svampar att studsa på. Planen och manus 1 (utkast) står i `manus.md`.

**Läget 24/12:** planen och sex stillbilder finns. Inget är godkänt: inte berättelsen, replikerna, ordet *flygdinon* eller bilderna. Inget är inspelat eller animerat.

## Stillbildsprovet

```
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon 0 1 2 3 4 5 --sida prov.html
```

Bilderna hamnar i `stills/prov/`. `stills/jamfor-dinoland-1.jpg` har två av dem bredvid bildrutor ur Dinoland 1.

| Bild | Vad den visar |
|---|---|
| 0 | flygdinon i Dinolands kritlook bredvid rosa dinon |
| 1 | helbilden: Utsiktsstenen, tre svampar, flygdinon på stenen, rosa dinon nere |
| 2 | högst upp i studsen, samma kamera |
| 3 | samma ögonblick halvnära: nos mot näbb |
| 4 | skuggan på gräset, kameran snett uppifrån |
| 5 | flygdinon flyger lågt bredvid rosa dinon |

`prov.html` läser avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`, ändras inte) och lägger in `prov.js` sist i den. Three.js används här för att scenen redan har rosa dinon och kritlooken; filmen ska byggas i fframes.

## Filerna

- `flygdino.js` är flygödlans rigg och ansikte som modul, portad ur `produktion/meshy-prov/da1-flygodla/index.html`. Modellen och texturen läses därifrån.
- `bilder/original/` är Flow-bilderna (Nano Banana, 0 krediter, med Dinoland 1:s stenar och palm som stilreferens). `python3 bilder/frilagg.py` gör `svamp1–3.png`, `sten.png` och `matt.json`.
- `prov.js` ställer upp de sex bilderna. Rattar i adressen: `fs` (flygdinons storlek), `sh` (stenens höjd), `glapp` (nos till näbb), `ra` (texturen oplattad).

## Mått i provet

| | cm |
|---|---|
| rosa dinon | 157 hög, 185 lång, 46 mellan fram- och bakfötter |
| flygdinon (skala 0,8) | 88 hög stående |
| svamparna | 50, 85 och 125 höga; hattarna 101, 102 och 115 breda |
| Utsiktsstenen | 260 hög, hyllan på 248 |
| studsen | rosa dinons fötter på 167, alltså 50 över jättesvampens hatt; nosen 8 från näbben |

## Val jag gjorde utan att fråga

- **Svamparna:** Flow-varianten med plattare hattar (v2), blåvioletta med gräddvita prickar. De syns mot gräset och krockar inte med rosa dinon eller flygdinon.
- **Stenen:** den högre varianten (v1), 2,6 m. Lägre sten gör att rosa dinon nästan når upp av sig själv, och då finns inget hinder.
- **Flygdinons storlek:** 0,8 av modellen. Vid 0,62 blev hon 15 % av bildhöjden i helbilden, för liten för en av två huvudfigurer.
- **Flygdinons textur** plattas med samma `plattTextur` som rosa dinon, och konturskalet är rostbrunt (`#8c3f24`) och lika tjockt i bild som rosa dinons.
- **Flygdinons mun i studsen:** glad och öppen. Den runda förvånade munnen såg ut som en näsborre på näbben.
- **Skuggan** är scenens riktiga skugga av 3D-modellen, inte en ritad fläck. Den får därför flygdinons form.

## Inte kontrollerat

- Bara stillbilder. Ingen rörelse är provad: studsen, landningen på stenen och vingslagen i den här looken återstår.
- Flygdinon kan inte gå och har ingen start från marken. Manuset kräver inget av det, men det är inte provat i scenen.
- Svamparna och stenen har tunnare kontur och mjukare krita än palmen i Dinoland 1. De ligger nära Dinoland 1:s stenar, men palmen är kraftigare.
- Flygdinons bortre vinge syns som en ljus flik vid halsen i bild 0.
- Svamparna i kritans teckning (konturerna till ritscenen) är inte gjorda.
