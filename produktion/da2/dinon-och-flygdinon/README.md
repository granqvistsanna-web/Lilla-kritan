# Dinoland 7: Dinon och flygdinon

Rosa dinon ser en skugga på gräset, hittar flygdinon uppe på Utsiktsstenen och vill säga hej. Kritan ritar tre svampar att studsa på. Planen och manus 1 (utkast) står i `manus.md`.

**Läget 24/12:** planen, sex stillbilder och ett rörelseprov finns. Inget är godkänt: inte berättelsen, replikerna, ordet *flygdinon* eller bilderna. Inget är inspelat. Rörelsen är bara provad i three.js, inte byggd i fframes.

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

## Rörelseprovet

```
LK_FPS=30 bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon --sida prov.html --fraga rorelse --snabb --ut produktion/da2/dinon-och-flygdinon/rorelseprov-snabb.mp4
```

28 s, raka klipp, samma scen med `&rorelse`:

| Tid | Vad |
|---|---|
| 0:00–0:08 | studsen i helbild: tre hopp uppför svamparna, sedan höga studsar på jättesvampen. Hatten sviktar under henne. |
| 0:08–0:12 | samma studsar halvnära: nosen når näbben högst upp |
| 0:12–0:20 | flygdinon glider in från höger, bromsar med ett vingslag, landar på hyllan, fäller vingarna och tittar ner |
| 0:20–0:28 | vingslagen: hon kommer lågt, svänger runt framför rosa dinon med krängning och flyger ut. Skuggan följer med på gräset. |

Rosa dinons hopp är avsnitt 1:s `hoppPose`. Flygdinons flykt och landning är portade ur `da1-flygodla/index.html` till scenens mått.

## Filerna

- `flygdino.js` är flygödlans rigg och ansikte som modul, portad ur `produktion/meshy-prov/da1-flygodla/index.html`. Modellen och texturen läses därifrån.
- `bilder/original/` är Flow-bilderna (Nano Banana, 0 krediter, med Dinoland 1:s stenar och palm som stilreferens). `python3 bilder/frilagg.py` gör `svamp1–3.png`, `sten.png` och `matt.json`. `svampar-tunn.jpg` och `sten-tunn.jpg` är första omgången med tunnare linje (kan tas bort när de nya är godkända).
- `python3 bilder/konturer.py` gör `bilder/teckning.json`: det kritan ritar för varje svamp (konturen i ett drag, hattens underkant och två eller tre prickar, i bildens pixlar, för `ritBana` i `verktyg/kritan-ritar.js`). `bilder/teckning-koll.jpg` visar strecken över bilderna.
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

## Rättat efter första omgången (24/12)

- **Kraftigare krita:** svamparna och stenen är omritade i Flow med palmen som stilreferens och första omgången som formreferens. Samma former och mått, men tjock mörk kritlinje och synliga kritstreck som palmen i Dinoland 1.
- **Vingfliken vid halsen:** stående håller hon vingarna längre bak mot ryggen (0,9 i stället för modulens 0,5). Då göms den bortre vingen bakom kroppen.

## Inte kontrollerat

- Rörelsen är provad i förhandsvisning (960×540), inte i full storlek och inte i fframes. Ljuden i provet (boing, vingflax, landa-mjuk) är valda på namnet, inte avlyssnade.
- Kritan som ritar svamparna är inte animerad. Strecken finns, ritscenen återstår.
- Flygdinon kan inte gå och har ingen start från marken. Manuset kräver inget av det, men det är inte provat i scenen.
