# DA-1 gula syskonet i 3D (Meshy, 2026-12-20)

Hjältens gula syskon i Kritans dinoäventyr, gjort som mamman (`../da1-mamma/`): en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent → benriggen lagad. Ansiktet ritas i 2D ovanpå.

- **Utseende:** Sannas bild 20/12 (`sanna-syskon.jpg`, de tre syskonen; det gula till höger, utklippt i `sanna-referens.jpg`), inte det knubbiga `syskon-1` med ränder: litet, runt huvud med kort nos, en låg orange kam på huvudet, några orange prickar på ryggen, gräddvit mage, kort svans som böjer upp.
- `syskon-gul-referens.jpg`: Flow-bilden, Nano Banana 2.1 med `sanna-referens.jpg` och `../da1-mamma/mamma-referens.jpg` (för materialet) som referenser. Fyra tagningar i `flow-jamforelse.jpg` (de andra ligger i `~/flow-mcp-out/da1-syskon-gul-3d/`). Sanna valde nummer 1: benen står tydligast isär.
- `syskon-gul.glb`: rå modell, Meshy 7.5 (`latest`) + Meshy 7-textur. Task `01a29099-2ae4-7299-92b3-d676b2d9b217`. Miniatyr: `syskon-gul-thumb.png`.
- Ommeshad till ca 60 000 trianglar: task `01a29099-d279-734a-a5a3-40b1a1e932fd`.
- Riggkoll: fyrbent, animerbar (task `01a2909a-c721-7058-bf27-71c20c24356e`).
- `syskon-gul-rigg.glb`: riggad som fyrbent. Task `01a2909a-f19d-7619-ae8d-c77823a09371`.
- `syskon-gul3-rigg.glb`: **lagad benrigg**, `python3 verktyg/meshy-fixa-rigg.py …/syskon-gul-rigg.glb …/syskon-gul3-rigg.glb`. Benen heter `frontUpr.L/R` → `frontLeg.X_02` (knä) → `frontHorselink` fram och `rearLwr.L/R` → `rearHorselink` → `rearFoot` bak. Skriptet fick en egen gren för de namnen (20/12, före långhalsens gren, som annars hade tagit den). Lederna sitter redan ovanför benen (x ±0,2), så bara vikterna begränsas. Mittlinjen ligger på x = 0,004.
- `index.html`: three.js-provet, kopierat från mammans, med mörk gyllene orange kontur `#b5651d` (`?kontur=`), varmt mörkbrun mun och näsborrar, aprikosa kinder (`?kindfarg=`), varmbrun golvskugga och svagt rosa skuggsteg i stället för lila. Modellens egen textur (ingen ljus buk att ta bort). `?rigg` visar den lagade riggen.
- **2D-ansiktet** (Sanna godkände det 20/12): `?rigg&ogonstorlek=0.85&ogon=[[0.235,0.375]]&mun=[[1195,423],[1225,434],[1255,435],[1280,428]]&kinder=[[1175,405,0.8]]&nos=[[1275,378]]`. Ögonen är lite större än mammans (0,85 mot 0,75), eftersom det är en bebis. Inga fransar. Munnen har fyra punkter, så att leendet blir en jämn båge (med tre punkter fick det ett hack i mitten).
- **Huvudvridningar med `neck1`:** huden runt ögat följer `neck1` (vikt 0,76) och `head` 0,24 (uppmätt 20/12). Därför vrider `neck1` huvudet, `neck_01` halsen, och munnen sitter på `neck1` (`VRIDBEN`, `HALS` i sidan).
- `ansikte.json`: punkterna i benens eget rum för fframes (`?export`). Frågan som gav dem står i filen (`fraga`).
- **Gången är den egna IK-gången** (`?gang`, Sanna 20/12), som mammans: fötterna står kvar, vänster bak, vänster fram, höger bak, höger fram, titt och nick mitt i gången. `?fotkoll`: under 1,5 mm glid framåt, högst 1 mm över marken, ca 1 cm i sidled av höftens rullning. Film: `bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/meshy-prov/da1-syskon-gul --snabb --fraga '<ansiktsfrågan>&gang' --ut produktion/meshy-prov/da1-syskon-gul/gang-ik-snabb.mp4` (inte i git).
- **Hundgången provades och valdes bort:** `syskon-gul-dog-walk.glb` är Meshys Dog-Walk (action 1107, 3 krediter), task `01a291fe-623b-74b5-bd42-98a53e8bfab4`. `python3 bake-gang.py` gör `dog-walk.json` (benrötterna `frontUpr`/`rearLwr`). På de korta benen blir travet ett hopp: bakfötterna lyfts 19 cm och framfötterna når aldrig marken (de hänger 1,2–2 cm över). Nedtonad (`?hund&ben=0.6&hoft=1&lut=0.04&fart=0.27`: alla benens sving 60 %, kroppen lutad 0,04 framåt kring roten) når fötterna marken, men de glider fortfarande. Jämförelsen finns i `gang-jamfor-snabb.mp4` (inte i git). `?ben` och `?lut` finns bara i den här sidan.
- **Storlek:** Meshy normaliserar alla modeller till 1,9 i längd. Det gula syskonet är 1,614 högt och den rosa hjälten (`../da1-dino/dino3-rigg.glb`) 1,557. **Beslut (Sanna 20/12): skala 0,8 i scenerna**, så att det gula syskonet är minst av de tre (höjd 1,29 mot hjältens 1,56; huvudet når ungefär till hjältens haka), som på hennes syskonbild. 0,965 hade gett samma höjd som hjälten.
- **Storleksprov** (20/12): `storlek/index.html` ställer syskonet (`?s`, standard 0,965), hjälten (1) och mamman (2,57, som i Mat i trädet) i rad på samma mark, utan ansikten. `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-syskon-gul/storlek 0 1 --fraga 's=0.8'`. `storlek-prov.jpg` jämför 0,965 och 0,8 (höjd 1,56 och 1,29 mot hjältens 1,56).
- `stills/` (inte i git): `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-syskon-gul 0 1 --fraga '<frågan ovan>'`.

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) + 3 (hundgång) = 44.

## Kvar
- fframes-crate och en scen med syskonet bredvid hjälten och mamman (skala 0,8).
- Färgen är något blekare än `#F6C544` (Flow-bilden); den kan putsas i texturen med en kopia av `../da1-mamma/lila-buk.py` om Sanna vill.
