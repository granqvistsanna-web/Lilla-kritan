# Katten i 3D (Meshy, 20/12)

Referens: `katt-referens.webp`, vit katt utan ansikte (ansiktet ritas i kod, som dinorna i `format/3d-dinor.md`).

- Modell: image-to-3d, meshy-t2.5 + meshy-n1, T-pose, 15 000 trianglar. Task `01a294d6-80f8-72fb-80ff-5d319059ca75` (15 krediter). `katt.glb`, `katt-preview.png`.
- Riggkoll: biped, riggbar, inga anmärkningar (1 kredit).
- Rigg: Mixamo-skelett, task `01a294d7-c123-71e0-bbb3-1ae2ab4f721a` (5 krediter). `katt-rigg.glb`, `katt-gang.glb`, `katt-spring.glb`.

## Riggtest (`index.html`, `katt-riggtest.mp4`, 20/12)

Byggt som Rosies riggtest (`produktion/da2/enkel-scen/`, `?gang=rigg`): texturen samlad till 3 färger (`?farger=`, `?stil=tex` för Meshys egen), tuschkontur som skal, samma himmel och mark.

- **Lite djup** (Sanna 20/12: "add slight depth"): mjuk toon i tre steg (`tonG`), ljusa sidan i texturens färg, skuggsidan ca 12 % mörkare. Omgivning 2,14 och sol 1,07, eftersom r160 delar ljuset med π. `?djup=0` helt platt.
- **Inre linjer** (Sanna 20/12: "make sure the arms dont blend with body"): en djupbild av bara katten (lager 1) och en linje i konturens färg där en del ligger minst 1,2 cm framför en annan (armen över kroppen, hakan över halsen). `?linje=0` stänger av. Armarna hänger 66° ned (förut 72°), så det finns en liten glipa.
- **Ansiktet** ritas i 2D ovanpå utan `ansikte.json`: punkterna hittas med strålar framifrån mot huvudet i vila och fästs på `Head`. `?ogon=x,y` (andel av huvudets halva bredd, 0.36,0.12), `?ansikte=` (höjd, 0.42). Glansen klipps till ögat och sjunker med ögonlocket (Sanna 20/12: den hamnade utanför i ledsen).
- **Ben i öron och svans** (Sanna 20/12: "Bones in ears and tail"): Meshy viktade svansen till vänster lår och öronen till huvudet. `katt-ben.json` har ett ben per öra (`oraV`, `oraH`, barn till `Head`) och fyra i svansen (`svans0`–`svans3`, roten barn till `Hips`), med vikterna räknade längs ytan från spetsarna (geodetiskt avstånd på den svetsade ytan): örat helt till 8 cm från spetsen, blandat in i huvudet till 14 cm; svansen 32 cm, blandad in i höften till 40 cm. Sidan lägger till benen och binder om huden. Görs om med `node katt-diag.mjs diag.json` och `python3 katt-ben.py diag.json` (sidan serverad på 8813).
- Lederna vrids kring axlar i världen (`vridV`), tecknet provas fram i vila. Svansen lyfts kring en axel tvärs över den (riktning × upp), inte kring x.
- Ordning: titta, nicka, luta, vinka, båda armarna upp, benen, öronen (vrids, bakåt och fram, hänger), svansen (upp, ned), gå, springa (svansen svänger, öronen bakåt), hoppa, glad (svansen viftar), förvånad (öronen fram, svansen upp), ledsen (öronen hänger, svansen ned), sömnig. Svansen svajar och öronen rycker ibland när inget annat styr dem. 35,2 s.
- `?text` namn, `?nara` närbild, `?vy=0…3`, `?t=` en bild, `#12.5` hoppar utan omladdning, `seek(t)` för rendering. Film: Playwright, 24 bilder/s, 1280×720.

Kvar: öronens insida blev beige i stället för rosa i den platta looken; svaga fläckar från Meshys skuggning i texturen.
