# DA-1 floden

Sakerna till avsnitt 3 *Över floden* (sköldpaddan): fem stenar över vattnet där en fattas, och hjälpstenen som först är för liten, sedan för stor, sedan lagom.

- **Delar** (var för sig vid origo, scenen ställer ut dem; z = 0 är vattenytan):
  - `kliv1`–`kliv4`: kliv-stenar, 0,9–1,0 m breda, platt topp 0,14–0,18 m över vattnet, ner till −0,4 m. Dinon (1,0) står på dem.
  - `lagom`: den femte stenen, samma sort, den som fattas.
  - `for_liten`: 0,34 m, en sten dinon kan bära men som inte räcker.
  - `for_stor`: 1,9 m bred och 1,05 m hög, för stor att flytta.
  - `flodbank`: 14 m lång mjuk vall i sand, vågig kant mot vattnet (sculta y = 0), sluttar mot land (y 0–3,5), tunnar ut i ändarna. Vänd den 180° för den andra stranden.
  - `smasten0`–`smasten4`: småsten på banken.
- **Form:** organiska stenar, loft med oregelbunden kontur och platt topp. Lila-grå som `da1-sten`, fem lite olika toner.
- **Textur:** `tex/sten.png` (ljushet 176–255) ur Flow-bilden `tex/flow-sten-original.jpg` (huvudsessionens `da1-texturer` scen 3), gjord med `../da1-kottepalm/tex/ljushet.py`. Sanden har kritkornet.
- **Sand och vatten ur Flow** (Sanna 20/12: *"the river needs some good flow bases for beach to look more real. maybe a motion test"*): `tex/sand.png` (ljushet, ur `tex/flow-sand-original.jpg`, Flow `da1-texturer-flod` scen 3 v2) läggs **uppifrån i världens x/z** (1,2 rutor per 4 m), inte med UV, annars syns skarvarna mellan UV-bitarna. `tex/vatten.jpg` (färg, ur `tex/flow-vatten-original.jpg`, scen 2 v2) är vattenytan och flyter med texturen åt sidan.
- **Vattnet** görs i koden i filmen. Rörelseprovet `floden-rorelse.mp4` (8 s, 960×540, 30 fps): vattnet flyter 0,3 m/s, två vita ringar per sten i vattnet som växer och tonar bort (2,2 s), sköldpaddan guppar, kameran skjuts sakta in. Förhandsvisningen: `?vatten=x0,x1,z0,z1&vattentex=…&fart=0.3&langd=8&kam2=…`.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out floden.glb --render floden.png --view quad floden.sculta`
- **Stillbild:** `floden-scen.jpg`, med `../da1-scen/` (dinon och sköldpaddan för storleken).

**Lugnare lager (Sanna 20/12):** samma lagerpass som träden i `da1-scen`: stenarna och sanden med texturen i halv repetition och halv styrka (`tex=sten:../da1-floden/tex/sten.png:0.5;sand:../da1-floden/tex/sand.png:0.6`), glesa prickar och svagt kritkorn; vattnet i större skala (en bild per 9 m) och bara 45 % textur över en jämn turkos (`#86CFC9`). Ingen gräs på stranden (`gras=0`). Stillbild: `floden-scen.jpg`.
