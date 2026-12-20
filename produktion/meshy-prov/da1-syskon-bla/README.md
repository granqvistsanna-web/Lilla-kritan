# DA-1 blå syskonet i 3D (Meshy, 2026-12-20)

Det smala, turkosa syskonet i Kritans dinoäventyr, gjort som mamman (`../da1-mamma/`): en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad. Ansiktet ska ritas i 2D ovanpå.

## Utseendet

Sanna 20/12 skickade en ny bild av familjen (`sanna-syskon-referens.jpg`, tre dinor) och valde **den mittersta, turkosa** som det blå syskonet. Den ersätter `syskon-2` (`assets/…/lager2/figurer/syskon-2/`): inga ryggtaggar, inga sadelfläckar, i stället mjuka ränder i djupare turkos över ryggen och halsen, mintgräddvit mage, lång tunn hals, smal äggformad kropp. `sanna-turkos-utsnitt.png` är den dinon urklippt.

## Steg

- **Flow** (Nano Banana 2.1, 0 krediter): sex tagningar i `jamforelse-flow.jpg`. 1–4 hade utsnittet och mammans leksaksbild som referens (blev för lika mammans form och svans), 5–6 bara utsnittet. Sanna valde **6** → `syskon-bla-referens.jpg` (stort runt bebishuvud, kort kropp, kort svans som lyfter).
- **Meshy image_to_3d**: Meshy 7.5 (`latest`) + Meshy 7-textur, task `01a291fe-ec75-775e-a193-55fc7e4d8246` → `syskon-bla.glb`, miniatyr `syskon-bla-thumb.png`. 30 krediter.
- **Ommesh** till ca 60 000 trianglar: task `01a29201-4ec8-7013-84db-cdb4a9b40f66`. 5 krediter.
- **Riggkoll**: task `01a29202-7b9b-7353-96ee-c7f8959e699c`, svar *inte riggbar* (`limbs_not_separated`: benen sitter för tätt mot varandra eller kroppen). 1 krediter.
- **Smart Rig** (Sanna på Meshys webbplats 20/12) → `syskon-bla-smartrigg.glb`, 61 031 trianglar, 1,9 m hög. Syns inte i API:t (inget task-id).

## Smart Rig skiljer sig från familjens rigg

- Benen heter `Bone_000`–`Bone_033` och har **vilorotationer** (Meshys fyrbenta rigg har namn som `frontLeg.L_01` och inga vilorotationer). Så `verktyg/meshy-fixa-rigg.py`, `bake-gang.py` och gången i mammans `index.html` fungerar inte rakt av.
- Meshys animationsbibliotek (Dog-Walk, Cat-Walk) stöder inte Smart Rig än, så hundgången som mamman och dinon har går inte att få från Meshy.
- Skelettet: `Bone_000` rot (höften) → ryggen `Bone_004`→`003`→`002`→`001` (bröstet) → halsen och huvudet `Bone_023`→…→`018` (sex ben); framben `Bone_028`…`024` (x = +0,119) och `Bone_033`…`029` (x = −0,119) från bröstet; bakben `Bone_013`…`010` (x = −0,237) och `Bone_017`…`014` (x = +0,237) från roten; svansen `Bone_009`→…→`005`.

## Kvar

- Bestämma riggen: Meshys fyrbenta rigg via API trots riggkollen (5 krediter, kan nekas) eller Smart Rig med egen gång i three.js.
- `index.html` (kopia av mammans) med mörkt blågrön kontur, 2D-ansikte, `?anim`, gången, `?export` → `ansikte.json`, storleken bredvid hjälten.

Krediter hittills: 30 + 5 + 1 = 36.
