# Läget för ABC väska R

Uppdaterad 2026-12-26 kl. 05.44. Klartecken bara för bilderna: **ingen scen, inget bygge, ingen rendering, ingen röst.**

- [x] manus med charmpass, `rost.txt`, `bilder.md`, `ljud.md` (ingen har lyssnat på ljuden)
- [x] väskan färgad: rosa (`cut/rosa/`), vägg `#F6CBDD` och golv `#FCE9F1`. Den tidigare tonen låg för nära P:s `#F9DDD6`
- [x] Flow-bilderna beställda, 0 krediter, två tagningar: rymdhjälmen, roboten, rosen. Hamnar i `~/flow-mcp-out/abc-vaska-r/`
- [ ] kontaktark, val av tagning (gör bilden svart i 150 px och se att formen går att känna igen)
- [ ] original och urklipp i `assets/rekvisita/<sak>/`, vit kant ca 1 % av höjden, `tonkant` på det ljusa
- [x] rymdhjälmen på älgen, provad med ansiktet på: `klader/rymdhjalm/cut/rymdhjalm.png` (tagning 2, 9 % större och 9 riggpx högre så att ögonbrynen syns), och `rymdhjalm-glas.png` (glaset som eget lager, samma ruta). Öppningens ruta står i `rymdhjalm.json`
- [ ] siluetter till väskan
- [x] konturen till det kritan ritar (raketen, fanns)
- [ ] en provbild med allt, granskad
- [ ] rekvisitatexter och rader i `rekvisita/README.md`

**Kritan ritar:** silverraketen, som redan finns med kontur (inget nytt att göra).

**Flow stannade 26/12 ca kl. 05.12** på användningsgränsen (*usage limit, try again later*, inget kostade). Roboten (`5a4dd8a5`) och rosen (`2018bcce`) ligger i kön igen sedan 05.44. Stannar de igen: `flow_retry` på just de id:na. Finns de inte kvar: prompterna i `bilder.md`.

**Provbilden:** `../abc-vaska-m/skript/provbild.py r` när roboten och rosen ligger i `assets/rekvisita/robot/cut/robot.png` och `ros/cut/ros.png`.
