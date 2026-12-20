# DA-1 blå syskonet i 3D (Meshy, 2026-12-20)

Det smala, turkosa syskonet i Kritans dinoäventyr, gjort som mamman (`../da1-mamma/`): en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad. Ansiktet ska ritas i 2D ovanpå.

## Utseendet

Sanna 20/12 skickade en ny bild av familjen (`sanna-syskon-referens.jpg`, tre dinor) och valde **den mittersta, turkosa** som det blå syskonet. Den ersätter `syskon-2` (`assets/…/lager2/figurer/syskon-2/`): inga ryggtaggar, inga sadelfläckar, i stället mjuka ränder i djupare turkos över ryggen och halsen, mintgräddvit mage, lång tunn hals, smal äggformad kropp. `sanna-turkos-utsnitt.png` är den dinon urklippt.

## Steg

- **Flow** (Nano Banana 2.1, 0 krediter): sex tagningar i `jamforelse-flow.jpg`. 1–4 hade utsnittet och mammans leksaksbild som referens (blev för lika mammans form och svans), 5–6 bara utsnittet. Sanna valde **6** → `syskon-bla-referens.jpg` (stort runt bebishuvud, kort kropp, kort svans som lyfter).
- **Meshy image_to_3d**: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a291fe-ec75-775e-a193-55fc7e4d8246` → `syskon-bla.glb`, miniatyr `syskon-bla-thumb.png`. 30 krediter.
- **Ommesh** till ca 60 000 trianglar: task `01a29201-4ec8-7013-84db-cdb4a9b40f66`. 5 krediter.
- **Riggkoll**: task `01a29202-7b9b-7353-96ee-c7f8959e699c`, svar *inte riggbar* (`limbs_not_separated`: benen sitter för tätt mot varandra eller kroppen). 1 krediter.
- **Smart Rig** (Sanna på Meshys webbplats 20/12) → `syskon-bla-smartrigg.glb`, 61 031 trianglar. Syns inte i API:t (inget task-id).

- **Meshys fyrbenta rigg via API ändå** (Sanna 20/12, trots riggkollen): task `01a29208-d8b1-71c5-a111-1f906c32b31a` → `syskon-bla-rigg.glb`. 5 krediter. Det gick bra.
- `syskon-bla3-rigg.glb`: **lagad benrigg**, `python3 verktyg/meshy-fixa-rigg.py …/syskon-bla-rigg.glb …/syskon-bla3-rigg.glb`. Benen heter `frontUpr.L/R` → `frontLwr` (knä) → `frontLeg.X_04` → `frontHorselink` fram och `rearLwr.L/R` → `rearLeg.X_03` (knä) → `rearHorselink` → `rearFoot` bak (`clavicle.R`/`frontLeg.L_01` och `rearLeg.X_01` sitter i mitten). Skriptet fick en egen gren för de namnen (före triceratopsens, som annars tog `clavicle.R` som höger framben). Lederna sitter redan ovanför benen (x ±0,2). Mittlinjen x = 0,004. Svansen: `tail1`–`tail4`, `tail_05`. Halsen: `neck_01`, `neck_02`, `neck1`, `neck2`, `head`.
- `syskon-bla-smartrigg.glb`: Sannas Smart Rig från webbplatsen, i reserv. Ben `Bone_000`–`Bone_033` med vilorotationer, inga Meshy-gångar; fungerar inte med våra verktyg utan ombyggnad.
- `index.html`: three.js-provet, kopierat från gula syskonets (som är kopierat från mammans), med mörk blågrön kontur `#2a6f74` (`?kontur=`), mörk blågrå mun och näsborrar, mjukt rosa kinder (`?kindfarg=`), sval blågrå golvskugga. Modellens egen textur. `?rigg` visar den lagade riggen. IK-gången har en egen benlista för det blå syskonets namn; `tail1` är med i svansvågorna.
- **2D-ansiktet** (ögonen B, Sanna 20/12; rena linjer och näsborrar, Sanna 20/12: *"all should have nose and clean face lines"*; kinderna höjda 12 px, Sanna 20/12: *"raise cheeks a bit"*): `?rigg&ogonstorlek=0.8&ogon=[[0.245,0.49]]&mun=[[1185,356],[1205,371],[1228,381],[1252,384]]&munkort=0.75&kinder=[[1194,340,0.9]]&nos=[[1290,323]]`. Ögonen på huvudets sidor, högt; i profil syns ögat tydligt, snett framifrån skymmer pannan det mesta av det bortre ögat tills syskonet vänder huvudet (som mamman). Munnen kortad till 0,75, annars fick den en krok vid nosspetsen. Två små näsborrar i munnens färg på nosen. Inga fransar. `ogon-jamforelse.jpg` och `ansikte-narbild.jpg` (snett framifrån, vridet, i gången, profil).
- **Ansiktet sitter på `neck2`** (`VRIDBEN`, 20/12): huden i ansiktet följer `neck2` mest. Med `head` gled ögonen och munnen mot huden när huvudet vreds, och näsborrarna svävade som prickar utanför nosen i gången. Nu sitter ögon, mun, kinder och näsborrar på `neck2`, och `neck2` vrider huvudet; i gången räcker 0,45 (gula: 0,85) för tre fjärdedelar mot kameran.
- **Skugga under ögonen** (Sanna 20/12, samma för alla DA-1-figurer; tonal och aldrig klippt, Sanna 20/12: *"make shadows more tonal and avoid them being clipped"*): en kraftigt suddig oval under varje öga, 1,3 × ögats bredd och 0,5 × dess höjd, mitten 0,7 × ögats höjd under ögats mitt. Färgen är huden under ögat (#89bfbe, mätt i bilden snett framifrån) med 20 % lägre ljushet och lite mer mättnad, `#58aeab`, opacitet 0,45 (`?ogonskugga=`, 0 stänger av). Den ligger lika långt ut som ögat och ritas efter huvudet, så det runda huvudet inte klipper den, och den tonas ut när ögat vänds från kameran (riktning mot kameran 0,15–0,5), så den suddiga kanten aldrig går ut över huvudets kontur. Den är hud: den ligger kvar när ögat blinkar. Värdena står i `ansikte.json` under `ogonskugga`; fframes-cratet läser färgen och opaciteten därifrån (mamman och hjälten har inga egna värden än och får munnens färg och 0,22).
- **Rena linjer** (20/12): ögonen har samma djupförskjutning som kinderna (polygonOffset), annars klippte huden det bortre ögat till en skära i gången. Kinderna ligger 8 mm från ytan (5 mm klipptes till en skära), näsborrarna 3 mm (längre ut svävade de utanför kanten).
- `ansikte.json`: punkterna i benens eget rum för fframes (`?export`), frågan i `fraga`.
- **Gången:** den egna IK-gången (`?gang`) som gula syskonet. `?fotkoll`: under 1 mm glid framåt, högst 1 mm över marken, ca 1,2 cm i sidled (höftens rullning). Mitt i gången tittar syskonet mot kameran med båda ögonen. Film: `bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/meshy-prov/da1-syskon-bla --snabb --fraga '<ansiktsfrågan>&gang' --ut produktion/meshy-prov/da1-syskon-bla/gang-ik-snabb.mp4` (inte i git). Hundgången (Dog-Walk, 3 krediter) är inte provad; på gula syskonets korta ben blev den ett hopp.
- **Storlek:** 1,549 högt mot hjältens 1,558 (`../da1-dino/dino3-rigg.glb`) och gula syskonets 1,614. Skala 1,0 ger samma höjd som hjälten.
- `stills/` (inte i git): `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-syskon-bla 0 1 --fraga '<frågan ovan>'` (0 = profil, 1 = snett framifrån).

- **fframes-cratet med hela familjen** (`fframes/`, 20/12): kopia av det gula syskonets crate (`../da1-syskon-gul/fframes`) med det blå syskonet i dess ställe. Mamman (2,57, z −2,6), hjälten (1, z 0,85) och syskonet (0,9 som det gula, z 3,0) i ängen; syskonet vänder sig mot kameran och ler (0,8 s), sedan hjälten (2,2 s) och mamman (3,6 s), och alla nickar tillsammans (6,2–7,4 s). Skillnader mot det gula: ansiktet sitter på `neck2`, så vridningen och nicken går i halsen (`neck_01` 0,2, `neck1` 0,35, `neck2` 0,45), inte i `head`; munnen är exporterad i `neck2`:s rum och räknas om till huvudets (`mun_ben`); mjuk skugga under ögonen i `src/delat.rs` (som Mat i trädet). Cratet heter `da1-familjen-bla` (byggmappen `target-rust` är delad). `cd fframes && cargo run --release -- frame 7s` / `strip all`; förhandsvisning `bash verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o familjen-snabb.mp4` (inte i git). Närbild: `fframes/narbild-familjen.jpg`.

## Kvar

- Sannas godkännande av ansiktet (efter putsen) och gången.
- Sannas godkännande av familjescenen (`fframes/familjen-snabb.mp4`).

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) = 41.
