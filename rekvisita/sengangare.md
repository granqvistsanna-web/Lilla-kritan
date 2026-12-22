# Sengångaren (i profil, hänger)

En rund, gråbrun sengångare som hänger under en gren med ryggen nedåt och huvudet rättvänt åt vänster. Gräddvitt ansikte med en brun strimma, liten mörk nos och tre korta, rundade klor på varje hand. Ögat och kinden och munnen görs i kod.

**I Kritans resa:** [107 Bussen till djungeln](../avsnitt/107-bussen-till-djungeln/manus.md). Stopp 3, *"Sengångaren vinkar … jättesakta."* Följer stilen i [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Status:** förlaga B vald av Sanna 2026-12-22 (*"Yes, those four"*). Riggtest: `riggtest.mp4` (14 s).

**Riggen (`assets/rekvisita/sengangare/`):** `python3 verktyg/djur_lager.py assets/rekvisita/sengangare sengangare` läser `lager-spec.json` och skriver `cut/`, `sengangare-rigg.json`, `prov.jpg` och `jamforelse.jpg`. Skriptet är för djur som inte står på fyra ben (`djur_rund.py` kräver det).

- **Grenen** ligger på y = 292 i riggen, 52 px tjock, och ritas av scenen (`rita(läge, gren)`).
- **Vinken görs med den bortre armen** (`arm-bort`), bakom huvudet, 22–46° moturs. Den närmre armen täckte ansiktet, och en vinkande arm ligger alltid bakom kroppen (Sanna 5/12). En enda vink på 3 s.
- **Armen med klorna** syns först i stoppet: `cut/sengangare-arm-bort.png`.

Riggtest: `bash verktyg/rendera-plats.sh python3 assets/rekvisita/sengangare/riggtest.py assets/rekvisita/sengangare/riggtest.mp4`

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter):** båda förlagorna i `original/`.

Förlagan. Referens: `flodhast-fyra/flodhast-forlaga-2.jpg` (stilen).

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book sloth, warm grey-brown, seen exactly from the side, hanging calmly upside down under one plain straight horizontal brown branch, back towards the ground, the head to the left and facing left. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big round head like a ball, in profile, held the right way up, with a cream face patch, one soft darker brown stripe where the eye will be and a small dark rounded nose. A plump round body like a soft loaf. One long thick near arm and one near leg reach straight up and hold the branch, the far arm and far leg are a little darker and behind the body. Each hand and foot ends in three short, blunt, rounded cream claws. The face is blank: no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no fur strokes, no small details. Plain light blue background, nothing else in the picture.
```

Dockarket (variant 1 av 2). Referens: bara förlagan.

```delar
Character parts sheet for the same cartoon sloth puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat warm grey-brown and cream, thin darker brown crayon outline that is closed all the way around every part. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. No branch. Exactly six parts: 1) top left, large: the body alone, lying on its back as in the reference, complete and whole also where the head, arms and legs cover it, a plump soft rounded loaf shape, smooth outline all the way around, NO head, NO arms, NO legs. 2) top right, large: the head alone in profile facing left, a big round ball with the cream face patch, the darker brown stripe and the small dark rounded nose, complete and closed all the way around, NO neck, NO eyes, NO mouth, NO cheeks. 3) to 6) bottom row: four separate long thick limbs standing straight up, all exactly the same shape and size, with a wide rounded bottom end and a rounded hand at the top with three short, thick, blunt, rounded cream claws, not long, not pointed; two of them slightly darker. Same crayon style and colors as the reference.
```

Används i: Kritans resa (107).
