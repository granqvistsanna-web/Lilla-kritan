# Sälen (i profil, grå)

En rund liten säl gjord som en klistermärkesdocka sedd helt från sidan, vänd åt vänster, liggande på magen med huvudet lyft. Kroppen är en stor mjuk droppe, tjock vid bröstet och smal bakåt. Huvudet är runt med en kort nos och en svart nosspets. Den närmre framfenan ligger ovanpå kroppen med egen vit kant, den bortre är mörkare och ligger bakom, och bakfenorna är en egen solfjäderformad bit längst bak. Inga ben och inga öron. Mellangrå med kritkorn och mörkare kritkontur, tydligt mörkare än isen, den gräddvita isbjörnen och den ljust blågrå räven. Ögat, kinden och munnen ritas i kod.

**I Kritans resa:** stopp 1 och isflaket i fikapausen i avsnitt 106 Bussen till isen. Dockan följer [`format/djurdocka-profil.md`](../format/djurdocka-profil.md), med fenor i stället för ben.

**Sannas val 2026-12-22:** förlaga B av två (*"Sälen B"*, `sal-forlaga.jpg` = `sal-forlaga-b.jpg`), dockarket och `prov.jpg` (*"Godkänt"*) och riggtestet (*"Godkänt"*).

**I hålet i isen:** samma huvud i profil (`cut/sal-huvud.png` med ansiktet i kod), alltså ett öga. Ett eget huvud framifrån med två ögon valdes först men ströks samma dag. Manusets rad om två ögon i hålet behöver ändras.

**Riggen (`assets/rekvisita/sal-gra/`):** eget skript, `bygg.py`, eftersom `verktyg/djur_rund.py` kräver fyra ben och räknar grått som skugga. Därför har arket också orange botten, inte vit.

- `python3 assets/rekvisita/sal-gra/bygg.py` skriver `cut/sal-*.png`, `sal-rigg.json`, `prov.jpg` och `jamforelse.jpg`.
- `bash verktyg/rendera-plats.sh python3 assets/rekvisita/sal-gra/bygg.py --film` skriver `riggtest.mp4` (14 s): vila, blinkning, popp, glid på magen, nick, lägger sig och blundar.

| Mått | Värde (i riggens 1024) |
| --- | --- |
| Lager bakifrån och fram | bakfena, fena-1 (bortre), body, fena-2 (närmre), huvud |
| Vridpunkter | huvud (299, 654), fena-1 (269, 798), fena-2 (442, 806), bakfena (851, 813) |
| Mark | y = 960 (närmre fenans spets) |
| Öga | (144, 553), r 16, `oga_hojd` 1,2. Blundar: mjuk båge |
| Kind | (166, 615), r 27, `#E9A0A4` |
| Mun | se `mun` och `mun_stil` i `sal-rigg.json`, `#454D52`, 5 px, högra änden högre |
| Vit kant | 7 px. Ingen vit kant mellan kroppen och bakfenorna, bara kritlinjen, som i förlagan |
| Skugga | [7, 3, 6, 0,35] |

**Lägen** (grader moturs, px; samma tal i scenen, se `Sal.rita` och `lage` i `bygg.py`):

| Läge | Värden |
| --- | --- |
| Vila | andas 1,2 % på 2,8 s, bakfenan ±5° på 2,4 s |
| Glid på magen | hela sälen −2°, 34 px ner så att magen ligger mot isen, fena-1 −14°, fena-2 +22°, bakfena +10°, huvud −5° |
| Nick | huvudet 12° och 10 px ner, 1,1 s |
| Sover | huvudet 168 px ner, 6 px fram och 6°, kroppen 6 % plattare och 14 px ner, fena-2 +10°, ögat blundar |

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter, lokal mapp `kritans-resa-isen-sal`):**

Förlagan, variant 2 av 2 (`original/scene-01-v1…v2.jpeg`). Referens: `flodhast-fyra/flodhast-forlaga-2.jpg` (bara stilen).

```prompt
Cute cartoon seal for small children, seen exactly from the side, facing left, lying on its belly with the head lifted, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The round head with a short soft snout and a small black nose tip is in profile and has no eyes, no mouth, no cheeks, no whiskers and no ears. The body is one big soft smooth teardrop shape, thick and round at the chest and narrow at the back, like the animal's own body. The near front flipper is a separate sticker laid on top of the body, short and rounded, with its own white rim; the far front flipper is a little darker and sits behind the body. The hind flippers are one separate small fan-shaped sticker at the narrow back end of the body. The seal has flippers only, no legs, no feet, no toes. Soft wax crayon texture, flat soft medium grey colors, clearly darker than pale grey, thin slightly darker crayon outline, simple big shapes, no spots, no small details, plain solid light orange background, nothing else in the picture. Use the reference only for the sticker and crayon style, not for the animal or its color.
```

Dockarket, variant 1 av 2 (`original/scene-02-v1…v2.jpeg`), i 2K (`dockark.jpeg`). Variant 1 valdes för att den bortre fenan pekar framåt som i förlagan. Referens: bara `sal-forlaga.jpg`.

```delar
Character parts sheet for the same cartoon seal puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat soft medium grey colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light orange background, parts spaced well apart and not touching. Exactly five parts: 1) left, very large: the body alone, seen from the side, the same soft teardrop shape as in the reference, thick and round at the chest on the left and narrow at the back on the right, complete and whole also where the head and the flippers cover it in the reference, smooth closed outline all the way around, the narrow back end is a simple rounded tip, NO head, NO front flippers, NO hind flippers. 2) top right: the head alone in profile facing left, the same big round head with the short soft snout and the small black nose tip as in the reference, complete and closed all the way around, NO neck, NO ears, NO eyes, NO mouth, NO cheeks, NO whiskers. 3) and 4) bottom row: two front flippers seen from the side, both exactly the same shape and size, short and rounded with a rounded top and three small lines at the tip, the second one slightly darker. 5) bottom right: the hind flippers alone as one single piece, a small fan of two flippers pointing right, with a long plain grey stalk at the left end for attaching. No legs, no feet, no text, no numbers, no other objects. Same crayon style and colors as the reference.
```

Används i: 106 Bussen till isen.
