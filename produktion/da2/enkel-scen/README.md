# DA-2: enkel scen med Rosie (2026-12-20)

Rosie ([`karaktarer/dinon-rosie.md`](../../../karaktarer/dinon-rosie.md)) på grön mark under blå himmel, kameran följer henne. Modell, textur och ansikte från `../../meshy-prov/da1-dino/`.

- `index.html`: scenen. `?gang=hund` (standard sedan 20/12, Meshys Dog-Walk, som DA-1-filmen), `?gang=ik` (syskonens IK-gång), `?gang=spring` (Meshys Dog-Run). `?t=4.6` fryser en bildruta, `?fotkoll` mäter glid i IK-gången.
- Riggen är `dino5-rigg.glb` med konturdjup 0,03 (dino3 gav veck och sprickor i konturen i gången).
- Platta färger (toonsteg 215/238/255), ingen andning, ansiktet alltid lite vänt mot tittaren, mörkrosa och ljusrosa prickar på ryggen.
- Ingen fot går genom marken: i IK-gången lyfts den fot vars häl skulle doppa, i Meshys klipp lyfts hela kroppen.
- `dog-run.glb` / `dog-run.json`: Dog-Run på Rosies rigg (task `01a2949a-5a7a-713d-a1dd-e21a7d965489`), bakad med `bake.py dog-run.glb dog-run.json` (kopia av `da1-dino/meshy-gang/bake.py`). Spelas 0,6 s per cykel, kroppen går 0,9/s.
- `mamma-dog-run.glb`: Dog-Run gjord av misstag på mammans rigg (task `01a29499-52c7-7298-b788-6808c02a2974`). Kan användas för mamman.
- Film: `bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/enkel-scen --snabb --fraga 't=0&gang=spring' --ut produktion/da2/enkel-scen/rosie-spring.mp4` (filmerna ligger inte i git).
