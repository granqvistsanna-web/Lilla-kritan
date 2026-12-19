# DA-1 stegosaurusen i 3D (Meshy, 2026-12-20)

En gäst i Kritans dinoäventyr, gjord efter `format/3d-dinor.md` som triceratopsen: en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent → lagad rigg → 2D-ansikte och Cat-Walk i three.js. Formen kommer ur Sannas referens (`sanna-referens.jpg`, rund klistermärkesstegosaurus med gula plattor, ljus mage, mörkare prickar). **Röd** (Sanna 20/12: *"make him red"*; hon skrev först *"make him blue"*, sedan *"make him red"*, så den senare gäller). Tre färger: varmt rött, krämvit mage, ljusgula plattor.

- `stegosaurus-referens.jpg`: Flow-bilden, Nano Banana 2.1, 0 krediter, Sannas bild som referens. Sanna valde tagning 4 av 4 (`original/jamforelse.jpg`, `original/scene-02-v*.jpeg`). Tagning 1 och 2 hade ett svagt leende i ansiktet och valdes bort. Benen står isär med glipa under magen men är korta.
- `stegosaurus.glb`: rå modell, Meshy 7.5 (`latest`) + Meshy 7-textur. Task `01a29093-a6e1-75fb-9681-170e4e56255f`. `stegosaurus-thumb.png` är Meshys miniatyr.
- Ommeshad till ca 60 000 trianglar: task `01a29094-996c-71ea-9c70-38c2160f2b0b`.
- **Riggkollen sa ja** (task `01a29095-c61b-7098-a792-2a814737beae`): quadruped, riggbar, animerbar, inga anmärkningar. Benen isär i Flow-bilden räckte; triceratopsen fick `limbs_not_separated`.
- `stegosaurus-rigg.glb`: riggad som fyrbent, task `01a29095-f97d-7631-827d-bfcdb932bd0f`.
- `stegosaurus3-rigg.glb`: lagad benrigg, `python3 verktyg/meshy-fixa-rigg.py …/stegosaurus-rigg.glb …/stegosaurus3-rigg.glb`. **Fjärde namnsättningen:** framben `clavicle.L/R` (knä `frontLwr`), bak vänster `rearLeg.L_01` men bak höger `rearUpr.R` (knä `rearLwr`). Skriptet har fått en gren för den. Lederna sitter redan vid benen (x ±0,19, mittlinje x 0,011), så de står kvar på sin höjd (andel 1,0) och bara vikterna begränsas. Riggen är lite osymmetrisk: höger bakknä sitter 7 cm längre fram än vänster, så bakre högerledens flyttas 11 cm framåt.
- `index.html`: three.js-provet, kopierat från triceratopsens, med mörkröd kontur `#8a2a2e`. `?rigg` visar `stegosaurus3-rigg.glb`. `?benprov` och gångens lårlista (`?hoft`) känner igen stegosaurusens bennamn.

- **2D-ansiktet** (förslag, inte godkänt än): `?rigg&ogonstorlek=1.15&ogon=[[0.445,-0.03]]&mun=[[1404,658],[1428,667],[1450,671]]&kinder=[[1345,632,1.3]]&munfarg=6e1f24`. Ögonen fram på huvudet nära nosen och isär så att båda syns i trekvart, ett litet leende som går upp i mungipan, en rosa kind, munnen i mörkrött. Inga näsborrar eller prickar i ansiktet (prickarna sitter i texturen på ryggen). `stills/ansikte.jpg` och `stills/ansikte-visa.jpg`. Som triceratopsen syns ansiktet inte i ren profil.
- `ansikte.json`: ansiktspunkterna för fframes (`?export` + frågan ovan): två ögon, två kinder (`r` 1,3), 25 munpunkter i `head`-benets rum, `skala` 1,042 (modellens höjd).

- `stegosaurus-cat-walk.glb`: Meshys Cat-Walk (action 1061, 3 krediter) på Meshy-riggen, task `01a29096-6197-7678-9e61-e9e72f77be8c`, 1,13 s per varv.
- **Gången är Cat-Walk, som triceratopsens**: `python3 bake-gang.py` (triceratopsens skript med stegosaurusens benrötter `clavicle.L/R`, `rearLeg.L_01`, `rearUpr.R`) gör `cat-walk.json`. `?hund` spelar den, 1,6 s per cykel. Mätt med `?rigg&hund&fotkoll&fart=0`: baktårna trycker bakåt 0,50 (vänster) och 0,65/s (höger), framtårna ca 0,40/s, så provet går med `&fart=0.55`. Bakfötterna lyfts upp till 16 cm. Film: `da1-stegosaurus-gang-katt-snabb.mp4` (ansiktet ovan + `&hund&fart=0.55`, 7 s, 960×540, `--snabb`, inte i git): han går, stannar, vänder ansiktet mot kameran och ler. `stills/gang-ark.jpg` är ett kontaktark.

Kvar: Sannas godkännande av ansiktet och gången, konturens färg och tjocklek mot ängen, storleken mot dinon, om farten ska sättas som standard (`HUND_FART` står kvar på triceratopsens 0,47).

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) + 3 (Cat-Walk) = 44.
