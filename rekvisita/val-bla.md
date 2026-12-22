# Valen (i profil, blå)

En rund, vänlig arktisk val gjord som en klistermärkesdocka sedd helt från sidan, vänd åt vänster. Huvudet är stort och rundat och ryggen är slät, utan ryggfena. Kroppen är djupt gråblå med ljus haka och mage och smalnar av i en stjärt som böjer sig uppåt. Bröstfenan är ett eget klistermärke ovanpå kroppen, och stjärtfenan är en egen, stor bit. Ögat, kinden och munnen görs i kod. Fyllningen är platt med kritkorn, kritkonturen mörkare blå och klistermärkeskanten tunn och vit.

**I Kritans resa:** djuret vid stopp 3 i 106 Bussen till isen ([manuset](../avsnitt/106-bussen-till-isen/manus.md)). Valen följer receptet [`format/djurdocka-profil.md`](../format/djurdocka-profil.md) där det passar ett djur utan ben. Den är en annan figur än [valen Vilma](../karaktarer/valen-vilma.md).

**Status:** godkänd av Sanna 2026-12-22 (förlaga A, `prov.jpg` och `riggtest.mp4`). Klar att läggas in i scenen.

**Riggen (`assets/rekvisita/val-bla/`):** `verktyg/djur_rund.py` förutsätter ben, så valen har ett eget skript i mappen, `val_rigg.py` (återanvänder `verktyg/tunn_kant.py` för den vita kanten). Inget delat skript är ändrat.

- `python3 assets/rekvisita/val-bla/val_rigg.py` skriver `cut/`, `val-rigg.json` och `prov.jpg`
- `bash verktyg/rendera-plats.sh python3 assets/rekvisita/val-bla/val_rigg.py --riggtest <ut.mp4>` gör riggtestet

| Mått (riggens 1024-ruta) | Värde |
| --- | --- |
| Lager, bakifrån och fram | stjärtfena, kropp, bröstfena |
| Stjärtfenans vridpunkt | (852, 310), i stjärtens topp; ±12° provat |
| Bröstfenans vridpunkt | (436, 533), överst på fenan; −14° provat |
| Blåshål (strålens start) | (288, 273) |
| Vattenlinje när valen ligger still | y = 582; ögat och munnen syns ovanför |
| Öga | (242, 474), r 13, `oga_hojd` 1,3 |
| Kind | (302, 492), r 28, `#EE8C95` |
| Mun | mitt (210, 543), bredd 220; `mun_stil`: `#1D3557`, 5 px, djup 34, lyft 34, hak 18 |
| Vit kant | 7 px |
| Skugga | [7, 3, 6, 0,35], mörkblå (15, 28, 55) i stället för brun |

`val-rigg.json` har samma form som de andra djurens, och dessutom `blashal`, `vattenlinje` och `stjart_stor`. Scenen ritar ögat med `oga_hojd` och munnen med `mun_stil`, som för flodhästen. Ansiktet ligger på kroppen (`ansikte_pa`), eftersom huvudet inte är en egen del.

**Stjärtfenan ensam i bild:** `cut/val-stjart-stor.png` (742 × 650 px, med eget fäste) är samma fena i arkets fulla storlek, för en närbild. Fästets nedre kant ska ligga under vattenlinjen.

**Rörelserna i riggtestet** (`lage(t)` i skriptet, 13 s):

- **Upp:** lutar 26° med nosen uppåt och rätar ut sig på 2,2 s, så att ryggen kommer före stjärtfenan.
- **Ligger still:** guppar 5 px på 3,2 s, stjärtfenan svänger ±5°, blicken glider och valen blinkar.
- **Dyker:** lutar 52° framåt kring (470, 560) medan den sjunker, 0,3 s efter att lutningen börjat, så att stjärtfenan försvinner sist.

Vattenstrålen görs i scenens kod och är inte med i riggen eller riggtestet.

**Avviker från förlagan:** djupare blå, käklinjen borttagen (munnen i kod) och en vit kant mellan stjärten och stjärtfenan, så att fenan kan röra sig för sig.

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter, lokal mapp `kritans-resa-isen-val`):**

Första omgången (`original/scene-01-v1…v2.jpeg`) valdes bort: tydlig munlinje och för grå färg. Referens: `flodhast-fyra/flodhast-forlaga-2.jpg` (stilen).

```text
Cute cartoon arctic whale for small children, a friendly chubby bowhead-type whale, seen exactly from the side, facing left, the whole body visible, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The body is one big soft rounded shape like the animal's own body, with a very large rounded head at the left that takes up about a third of the length, narrowing softly to a thick tail stem at the right. The back is one smooth, plain curve from head to tail with NO fin on the back. The chin and belly are a lighter grey-blue with one simple soft edge. The head is in profile and has no eyes, no mouth, no smile line and no cheeks. One near side flipper, a short rounded paddle, is a separate sticker laid on top of the body just behind the head, with its own white rim. The tail fluke is a separate big sticker at the back end, two wide rounded lobes with a small notch between them, raised up and turned slightly so both lobes are clearly visible, with its own white rim. No legs, no water, no water spout, no blowhole spray. Soft wax crayon texture, flat deep grey-blue colors, thin slightly darker crayon outline, simple big shapes, no small details, plain solid light orange background, nothing else in the picture. Same sticker and crayon style as the reference, but a different animal and different colors.
```

Förlagan, variant 1 av 2 (`original/scene-02-v1…v2.jpeg`, A = `val-forlaga-a.jpg`, B = `val-forlaga-b.jpg`). Samma referens.

```prompt
Cute cartoon arctic whale for small children, a friendly chubby bowhead-type whale, seen exactly from the side, facing left, the whole body visible, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The body is one big soft rounded shape, with a very large rounded head at the left that takes up about a third of the length, narrowing softly to a tail stem that curves gently upward at the right. The back is one smooth, plain curve from head to tail with NO fin on the back. The front of the head is one single smooth round curve from the top down to the belly, with no notch and no jaw. The underside is a lighter grey-blue: a plain pale area along the bottom of the body, whose upper edge is one long, almost straight, soft blurry crayon edge that runs from the front of the head to the tail stem, with no outline on that edge and no hook or curl. The face is completely blank: NO eyes, NO mouth, NO mouth line, NO jaw line, NO smile, NO cheeks. One near side flipper, a short rounded paddle, is a separate sticker laid on top of the body just behind the head, with its own white rim. The tail fluke is a separate big sticker at the back end, raised up high above the tail stem, two wide rounded lobes like a wide heart shape with a small notch between them, both lobes clearly visible, with its own white rim. No legs, no water, no water spout, no blowhole spray. Soft wax crayon texture, flat deep muted blue colors, clearly blue with a little grey, thin slightly darker blue crayon outline, simple big shapes, no small details, plain solid light orange background, nothing else in the picture. Same sticker and crayon style as the reference, but a different animal and different colors.
```

Dockarket med fenorna, variant 2 av 2 (`original/scene-03-v1…v2.jpeg`, `dockark-fenor.jpeg`). Bara fenorna används, för kroppen blev avhuggen vid stjärten. Referens: `val-forlaga-a.jpg`.

```delar
Character parts sheet for the same cartoon whale puppet as the reference, the same crayon style, shapes and line: soft wax crayon texture, flat colors, thin darker blue crayon outline. The color is a little bluer than the reference: deep muted ocean blue. Each part is a separate sticker with a thin white sticker rim, on a plain solid light orange background, parts spaced well apart and not touching. Exactly three parts: 1) left, very large: the whale's body and head in one piece, seen from the side, facing left, complete and whole also where the flipper covers it in the reference, one smooth rounded shape that narrows to a plain rounded tail stem curving gently upward at the right, NO flipper, NO tail fluke, NO fin on the back. The underside is plain pale grey-blue, and the edge between the dark back and the pale belly is one soft blurry crayon edge all the way from the front of the head to the tail stem, with NO dark line along it, NO hook. The face is completely blank: NO eyes, NO mouth, NO mouth line, NO jaw line, NO smile, NO cheeks. 2) top right: the tail fluke alone, large, two wide rounded lobes with a small notch between them as in the reference, standing upright, complete, with a thick plain blue stalk at the bottom for attaching. 3) bottom right: the side flipper alone, one short rounded paddle, complete, with a plain rounded top. Nothing else in the picture, no water, no text, no numbers.
```

Kroppen, variant 2 av 2 (`original/scene-04-v1…v2.jpeg`, `dockark-kropp.jpeg`). Referenser: `val-forlaga-a.jpg` (bild 1) och `original/scene-03-v2.jpeg` (bild 2, färgen). Resten av käklinjen tas bort i skriptet.

```delar
Edit image 1. Keep the whale's body exactly the same size, position and outline, and keep the plain light orange background and the thin white sticker rim. Make these changes: 1) Remove the side flipper completely and fill in the body behind it: dark blue above, pale belly below. 2) Remove the tail fluke completely. The long slim tail stem stays, curving upward at the right as in image 1, and ends in a plain smooth rounded tip with the crayon outline and the white rim around it. 3) Erase the dark curved line between the head and the pale chin. The dark blue back and the pale belly meet in one soft, fuzzy crayon edge without any line, running in one gentle, almost straight sweep from the front of the head to the tail stem. The front of the head is one smooth round curve without a notch. 4) Use the deeper blue color of the whale in image 2. The result is one single sticker: a plain whale body with a completely blank face, no eyes, no mouth, no line, no flipper, no tail fluke, no fin. Nothing else in the picture.
```

Används i: 106 Bussen till isen.
