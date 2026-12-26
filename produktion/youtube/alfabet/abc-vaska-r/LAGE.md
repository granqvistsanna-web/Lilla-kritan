# Läget för ABC väska R

Uppdaterad 2026-12-26 kl. 07.45. Bilderna klara, scenen byggs (`ABC-r4`). Ingen röst.

- [x] manus med charmpass, `rost.txt`, `bilder.md`, `ljud.md` (ingen har lyssnat på ljuden)
- [x] väskan färgad: rosa (`cut/rosa/`), vägg `#F6CBDD` och golv `#FCE9F1`. Den tidigare tonen låg för nära P:s `#F9DDD6`
- [x] Flow-bilderna beställda, 0 krediter, två tagningar: rymdhjälmen, roboten, rosen. Hamnar i `~/flow-mcp-out/abc-vaska-r/`
- [x] kontaktark, val av tagning (gör bilden svart i 150 px och se att formen går att känna igen)
- [x] original och urklipp i `assets/rekvisita/<sak>/`, vit kant ca 1 % av höjden, `tonkant` på det ljusa
- [x] rymdhjälmen på älgen, provad med ansiktet på: `klader/rymdhjalm/cut/rymdhjalm.png` (tagning 2, 9 % större och 9 riggpx högre så att ögonbrynen syns), och `rymdhjalm-glas.png` (glaset som eget lager, samma ruta). Öppningens ruta står i `rymdhjalm.json`
- [x] siluetter till väskan
- [x] konturen till det kritan ritar (raketen, fanns)
- [x] en provbild med allt, granskad
- [x] rekvisitatexter och rader i `rekvisita/README.md`

**Kritan ritar:** silverraketen, som redan finns med kontur (inget nytt att göra).

**Flow stannade 26/12 ca kl. 05.12** på användningsgränsen (*usage limit, try again later*, inget kostade). Roboten (`5a4dd8a5`) och rosen (`2018bcce`) ligger i kön igen sedan 05.44. Stannar de igen: `flow_retry` på just de id:na. Finns de inte kvar: prompterna i `bilder.md`.

**Provbilden:** `../abc-vaska-m/skript/provbild.py r` när roboten och rosen ligger i `assets/rekvisita/robot/cut/robot.png` och `ros/cut/ros.png`.

**07.15: Flow ger fortfarande inga bilder.** Två nya försök (roboten `5a4dd8a5`, rosen `2018bcce`) gick ut på tid efter 180 s, och till slut stängdes Flows fönster (*no project is open*).

**07.18: projektet är öppet igen, men användningsgränsen är kvar.** Ett enda provjobb (R:s robot `5a4dd8a5`) gav: *"You've reached your usage limit. Please try again later, or upgrade for higher limits. Nothing was charged."* Resten beställdes inte om. Nästa försök ca 10.23, ett jobb först. Efter bilderna: scenen på motorn som M (`ABC-r4`, sedan `ABC-l4`), och sist bilderna till V, G, D och F.

**07.21: Flow fungerar med `model: "Nano Banana 2.1"`** (Sannas val, 26/12: 2.1, inte 3). Roboten kom på första försöket, 0 krediter. Sätt alltid modellen uttryckligen i `flow_generate` och använd inte `flow_retry` på de gamla jobben, de beställdes utan modell. Rosen beställd om till `~/flow-mcp-out/abc-vaska-r-ros/`, roboten ligger i `abc-vaska-r-robot/` (vald: tagning 2). Rymdhjälmen beställdes utan modell, så dess modell är okänd.

**07.45:** roboten (tagning 2, i delar) och rosen (tagning 1) klippta, båda gjorda med Nano Banana 2.1. Provbilden: `r-prov.jpg`. Nästa: `../abc-vaska/r/` på motorn.
