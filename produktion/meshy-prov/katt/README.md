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

- **Rosa öron, röd tröja, grön bakgrund** (Sanna 20/12): `katt-ora-rosa.png` är en mask över öronens framsidor (där Meshys textur var rosa), målad i `#f3aaa5`. `katt-trojan.png` är en röd t-tröja målad i texturen; kanterna lades i 3D (fållen 28,5 cm upp, rundhals, ärmar till 15,2 cm från mitten) och färgen växer ut över sömmarna. `?troja=0` utan tröja. Bakgrunden är markens grön utan horisont; `?himmel` ger den rosa himlen.
- **Renare linjer** (Sanna 20/12: "polish lines they look messy"): pälsen i en jämn färg (`?farger=3` för de gamla fälten), konturen lika bred i bild överallt (3,4 px i 1280), inre linjer bara där en kroppsdel ligger framför en annan (huvud, bål, armar, ben, svans), inte vid Meshys små bulor.
- **Oljepastell** (Sanna 20/12: "add heavy crayon oil pastel texture so animation looks more imperfect"): 3D-bilden och ansiktslagret läggs ihop i en tredje duk med en skuggare (`pastell()` i `index.html`). Pappret syns i tandningen där pastellen inte fäster, dragen går åt olika håll i fält om ca 90 px och färgen varierar i dem. Texturen står still; bara kanterna darrar svagt, 0,9 px i långa vågor, ny form 6 gånger/s (Sanna 20/12: "less line boil", "texture not moving"). Dragen och darret byts 6 gånger/s, pappret ligger still. `?pastell=0` stänger av, `?pastell=0.5` svagare. Obs: minnet "Inget korn på saker" (074, 049) gällde korn per sak i avsnitten; det här är ett prov på hela bilden.
- **Tröjan som eget skal** (Sanna 20/12: "improve fit of tshirt"): trianglarna kring tröjan flyttas ut 5 mm längs normalen, fållen och ärmarna vidgas upp till 14 resp. 12 mm, kanterna klipps med `katt-trojan.png`. Egen kontur och egna inre linjer. Ärmarna till 17,8 cm från mitten, rundhalsen 4 cm lägre fram.
- **Huvudet krymper inte** (Sanna 20/12: "make sure head dont shrink on arms up"): Meshy gav haka och kinder ca 10 % arm-, axel- och handvikt; den flyttas till huvudet (över 57,5 cm) och nacken (halsen).

## Ny modell, Meshy 7.5 (`m75/`, 21/12)

Sanna 21/12: "remesh to have better model". En remesh av den gamla (41 000 trianglar, `40k/`, 10 krediter) gav buligare skuggning och avvisades. I stället ny image-to-3d från samma referens: Meshy 7.5 (latest), T-pose, meshy-n1-textur, remesh 60 000 trianglar, task `01a29907-d967-75ee-b2c5-7a60b71dc9c1` (30 krediter); rigg 0,95 m (samma mått som förut, så katt-ben.py:s gränser stämmer), task `01a29908-ecce-76e8-84e7-985a9915e872` (6 krediter). Rundare huvud, renare öron, inga bulor.

- `?modell=m75` (eller `40k`) laddar mappens rigg, gång, spring, `katt-ben.json` och `katt-ora-rosa.png`.
- Rosa öron: masken räknas ur den nya texturen (rosa fält över 3000 px).
- Ben: `node katt-diag.mjs diag.json m75` och `python3 katt-ben.py diag.json m75/katt-ben.json` (diag körs nu innan öronbenen används).
- Till fframes: `node produktion/kritans-resa/savann-prov/exportera-katt.mjs m75`; den gamla ligger i `fframes/data/t25/`.
