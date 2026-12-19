# DA-1 mamma i 3D (Meshy, 2026-12-19)

Dinons mamma i 101 Var är mamma, gjord som den rosa dinon (`../da1-dino/`): en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent. Ansiktet ritas i 2D ovanpå.

- `mamma-referens.jpg`: Flow-bilden (slät matt vinylleksak, lila, inget ansikte, lång svans). Sanna valde den här tagningen.
- `mamma.glb`: rå modell. Meshy 7.5 (`latest`) + Meshy 7-textur. Task `01a2902b-38d3-754d-81f2-338554a2190e`.
- Ommeshad till ca 60 000 trianglar: task `01a2902b-e00f-74d8-b454-0a08316c82f7`.
- Riggkoll: fyrbent, animerbar (task `01a2902c-fda0-73bd-a901-90f2628f9c4e`).
- `mamma-rigg.glb`: riggad som fyrbent. Task `01a2902d-1f91-718b-87d0-eb76d196ed5a`.
- `mamma3-rigg.glb`: **lagad benrigg** (19/12), `python3 verktyg/meshy-fixa-rigg.py …/mamma-rigg.glb …/mamma3-rigg.glb` (se `format/3d-dinor.md`). Mammans ben heter inte som dinons (`clavicle.L/R` fram, `rearLeg.L/R_01` bak, knäna `frontLwr`/`rearLwr`) och hennes mittlinje ligger på x = −0,246 i GLB:n, så skriptet väljer benlista efter namnen och mäter mittlinjen mellan knäna. De övre lederna satt mellan mitten och benen; nu sitter de rakt ovanför knäna. Prov: `?rigg&fil=mamma3-rigg.glb&benprov=0.25` (benen svingas i skritt): magen står still, två tunna veck vid höftens och axelns topp som line boil döljer. Med `mamma-rigg.glb` följer magen och flanken med benen.
- `index.html`: three.js-provet, kopierat från dinons, med mörklila kontur `#5e3a86`, mörklila mun och näsborrar. `?rigg` visar den riggade modellen.
- **2D-ansiktet** (Sanna godkände att det läggs på 2026-12-19): `?rigg&fransar=1&ogonstorlek=0.75&ogon=[[0.2135,0.491]]&mun=[[1212,332],[1242,346],[1268,350]]&kinder=[[1192,322,0.8]]&nos=[[1272,298]]`. Ögon med tre fransar (`?fransar`, bara mamma), rosa kinder, leende runt nosen, näsborrar.
- **Spegelplanet:** mammans hals och huvud sitter 0,25 m åt sidan om kroppens mitt (Meshy vred halsen lite mot kameran som i bilden). Huvudet är symmetriskt kring halsbenet `neck1` (x = −0,249, uppmätt), så ansiktet speglas kring det och inte kring x = 0. `?mittx=` skriver över.
- **?anim** (6 s, som dinons): andning, två blinkningar (0,9 och 4,6 s; fransarna följer ögonlocket ner), huvudet och övre halsen vrids mot kameran 1,4–5,0 s (`?hx`, `?hy`, standard 0,18 och 0,22; vid ±0,7 glider ansiktet av huvudet, eftersom huvudet också styrs av halsbenen), svansen svänger lugnt över sex ben. Ögonen i 0,75 storlek (`?ogonstorlek=0.75`, Sanna 19/12: *"eyes look a bit large"*). Film: `bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/meshy-prov/da1-mamma --fraga 'rigg&anim&fransar=1&ogonstorlek=0.75&ogon=…'` → `da1-mamma.mp4` (inte i git).
- `stills/` (inte i git): `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-mamma 0 1 --fraga '<frågan ovan>'`.

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) = 41.
