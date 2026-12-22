# Isbjörnen (i profil, målade ben)

En knubbig, gullig isbjörn gjord som en klistermärkesdocka sedd helt från sidan, vänd åt vänster. Huvudet är stort och runt som en boll med en mycket kort nos och svart nosspets, kroppen är en mjuk limpa och benen är korta och tjocka. Färgen är varmt gräddvit med gråblå kritkontur, så att björnen syns mot snön. De bortre benen är grå. Ögat, kinden och munnen görs i kod.

**I Kritans resa:** sista djuret i [106 Bussen till isen](../avsnitt/106-bussen-till-isen/manus.md), det stora ögonblicket *"Nos mot nos!"*. Följer receptet [`format/djurdocka-profil.md`](../format/djurdocka-profil.md). Den äldre [vita isbjörnen](isbjorn-vit.md) (Gissa I) är en egen sak och är orörd.

**Sannas val 2026-12-22:** förlaga D av fyra (`isbjorn-forlaga.jpg` = `original/forlaga-d.jpeg`). A och B såg för mycket ut som riktiga isbjörnar, därför *"Rundare B"* (C och D). Den hopbyggda dockan godkänd samma dag (*"Godkänt"*, `jamforelse.jpg`).

**Riggen (`assets/rekvisita/isbjorn-fyra/`):** `python3 verktyg/djur_rund.py assets/rekvisita/isbjorn-fyra isbjorn` läser `rund-spec.json` och skriver `cut/isbjorn-*.png`, `isbjorn-rigg.json` och `prov.jpg`.

- **Arket** är `original/dockark-1.jpeg` med en ändring: svansen är vriden ett kvarts varv, så att roten pekar åt vänster som skriptet vill ha den (`dockark.jpeg`). Variant 2 hade kroppen åt fel håll.
- **Benen:** arkets ben är olika, så bara två med samma form används: det ljusa (speglat) för de närmre och det grå för de bortre. De är kortare än i förlagan (`langd` 0,38).
- **Öronen** ligger bakom huvudet, ljusbruna inuti. Roten sitter i skålens nederkant.
- **Ansiktet:** scenen måste rita ögat med `oga_hojd` och munnen med `mun_stil` ur riggen.
- **Lagren bakifrån och fram:** svans, ben-1, ben-3, kropp, ben-2, ben-4, öronen, huvudet.

Riggtest: `bash verktyg/rendera-plats.sh python3 verktyg/djur_rund_riggtest.py assets/rekvisita/isbjorn-fyra isbjorn assets/rekvisita/isbjorn-fyra/riggtest.mp4` (13 s). Godkänt av Sanna 2026-12-22.

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter, lokal mapp `kritans-resa-isen`):**

Förlagan (C och D, scen 02). Referenser: `original/forlaga-b.jpeg` (bild 1) och `flodhast-fyra/flodhast-forlaga-2.jpg` (bild 2).

```prompt
Redraw the polar bear from image 1 as a much rounder, chubbier and cuter toddler picture book polar bear, with the simple big rounded shapes and proportions of the hippo in image 2. Keep exactly the warm cream color, the dark blue-grey crayon outline, the white sticker rims and the plain light blue background of image 1. Change the proportions: a big round head, almost like a ball, about half as long as the body, with a very short soft rounded snout and a small black nose at the tip; two small round ears; a short plump round body like a soft loaf; four short, thick, stubby straight legs, about half as long as in image 1, with soft rounded feet and small toe lines; a tiny round tail. Seen exactly from the side, facing left, standing still, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head is in front of the body. The two near legs are separate stickers laid on top of the body; the two far legs are a little darker and sit behind the body. The face is blank: only the black nose, no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, very little shading, no fur strokes, no small details, nothing else in the picture.
```

Dockarket (scen 03, variant 1 av 2). Referens: bara `isbjorn-forlaga.jpg`.

```delar
Character parts sheet for the same cartoon polar bear puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat warm cream colors, dark blue-grey crayon outline that is closed all the way around every part. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top left, large: the body alone, seen from the side, complete and whole also where the head and legs cover it in the reference, a plump soft rounded loaf shape, smooth outline all the way around, NO head, NO legs, NO tail. 2) top right: the head alone in profile facing left, a big round ball-shaped head with the very short soft rounded snout and the small black nose at the tip, complete and closed all the way around, NO neck, NO ears, NO eyes, NO mouth, NO cheeks. 3) and 4) two small round cream ears with a slightly darker inner part, each with a long plain cream stalk at the base for attaching. 5) to 8) bottom row: four separate legs seen from the side, all exactly the same shape and size, short, thick and straight with a rounded top and a soft rounded foot pointing left with small toe lines; two of them slightly darker. 9) the tail alone: a tiny round cream tail with a short plain stalk at the base. Same crayon style and colors as the reference.
```

Används i: Kritans resa (106).
