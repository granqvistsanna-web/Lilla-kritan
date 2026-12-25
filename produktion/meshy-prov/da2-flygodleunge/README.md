# Flygödlans unge i 3D (Dinoland 7, påbörjad 2026-12-25)

Sanna 25/12, efter provet med mammans rigg i miniatyr (`produktion/da2/unge-prov/`): *"make new version that look more like baby, generate image in flow and then meshy"*. Modell 1 är gjord men används inte (munnen är inristad). Referens 2 väntar på Sannas ja.

- `original/scene-01-v1…v4.jpeg` (nr 1–4) och `scene-02-v1…v4.jpeg` (nr 5–8): Flow, Nano Banana 2.1, 0 krediter, mammans `flygodla-referens.png` som referens. `original/jamforelse.jpg` har alla åtta.
- `flygodleunge-referens.png`: nr 1 (Claudes förslag) med munstrecket bortmålat lokalt, redo för Meshy.
- `original/ansikte-1.jpg`: samma bild med ett ritat provansikte.
- **Modell 1** (Meshy 7.5 Ultra 4k + textur Meshy 7, 35 krediter): `01a2abe7-6822-74d7-85a8-4e684144bb9e`, remesh till 60 000 trianglar (5): `01a2abe8-aa36-722c-93dc-ba0efe3ed1a1`. Inte nedladdad. `modell-1-vyer.png` visar åtta vyer. Kropp, mage, vingar och ben är bra, men huvudet är vridet, näbben skev och munnen inristad i ytan. Sanna: *"mouth will be hard to animate when its visable in 3d model"*.
- `original/scene-03-v1…v4.jpeg`: ny Flow-omgång med rakt huvud och utan mun. `flygodleunge-referens-2.png` är v1 med den sista skuggkanten vid näbben bortmålad, `original/ny-utan-mun.jpg` samma bild utan och med ritat ansikte.
- **Nästa steg:** modell 2 ur `flygodleunge-referens-2.png` med samma inställningar (35 + 5 krediter), kontroll av att munnen är borta, nedladdning av GLB. Meshy riggar inte flygödlor: riggen byggs i three.js som mammans (`flygdino.js`), och mun, ögon, kinder och näsborrar ritas i 2D.

## Läget 2026-12-25 (gäller före det som står ovan)
- ✅ **Godkänd av Sanna** (*"Use this baby"*), med kammen och näbben förstorade i `bygg-rigg.py`.
- **Modell 2 används** (utan mun, Meshy Ultra 4k, uppgift `01a2abee-a2d9-700b-a680-b21e37030052`, 60 000 trianglar `01a2abef-d1de-72e1-aa0b-f7b3a4d7b576`). Modell 1 kasserades: munnen satt i modellen och gick inte att animera.
- Meshy kan inte rigga den (`unsupported_body_type`), så riggen byggs i `bygg-rigg.py`.
- 81 krediter gick åt: 40 per modell och 1 för riggkollen.
- Hur den används i en film: `unge.md`.
