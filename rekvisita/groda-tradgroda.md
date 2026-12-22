# Grodan (i profil, trädgroda)

En knubbig, klargrön trädgroda med gulvit mage och orange fötter med runda tår, sittande i profil åt vänster. Ögat och kinden och munnen görs i kod.

**I Kritans resa:** [107 Bussen till djungeln](../avsnitt/107-bussen-till-djungeln/manus.md). Stopp 1, *"Oj, vad grodan hoppar högt!"*, och fikapausens tredje sak, *"Här sitter grodan."* Följer stilen i [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Status:** förlaga A vald av Sanna 2026-12-22 (*"Yes, those four"*). Riggtest: `riggtest.mp4` (14 s).

**Riggen (`assets/rekvisita/groda-tradgroda/`):** `python3 verktyg/djur_lager.py assets/rekvisita/groda-tradgroda groda` läser `lager-spec.json` och skriver `cut/`, `groda-rigg.json`, `prov.jpg` och `jamforelse.jpg`. Skriptet är för djur som inte står på fyra ben (`djur_rund.py` kräver det).

- **Bakbenen finns i två lägen:** hopfällda (`ben`, `ben-bort`) och utsträckta (`ben-ut`, `ben-ut-bort`, dolda i vila). Scenen byter mitt i hoppet med `dolj` och `visa`.
- **Hoppet** (`riggtest.py`): sats 0,45 s, båge 1,2 s, landning med liten hoptryckning, och bladet gungar.
- **Fötterna** står på y = 900 i riggen.
- **Ögonbulorna** syns först i stoppet: huvudets överkant över bladet.

Riggtest: `bash verktyg/rendera-plats.sh python3 assets/rekvisita/groda-tradgroda/riggtest.py assets/rekvisita/groda-tradgroda/riggtest.mp4`

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter):** båda förlagorna i `original/`.

Förlagan. Referens: `flodhast-fyra/flodhast-forlaga-2.jpg` (stilen).

```prompt
Use the reference only for the drawing style, the thick white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby toddler picture book tree frog, bright fresh green, seen exactly from the side, facing left, sitting still. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big wide rounded head in profile with one large round bump on top where the eye will be. A plump rounded body with a pale yellow tummy. One short straight near front leg and one big rounded folded near hind leg are separate stickers laid on top of the body; the far legs are a little darker and behind the body. Simple rounded orange feet with three round toes. The face is blank: the eye bump is plain green, no eyes, no mouth, no smile line, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no spots, no small details. Plain light blue background, nothing else in the picture.
```

Dockarket (variant 1 av 2). Referens: bara förlagan.

```delar
Character parts sheet for the same cartoon green tree frog puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat bright fresh green, pale yellow and orange, thin darker green crayon outline that is closed all the way around every part. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly eight parts: 1) top left, large: the body alone, complete and whole also where the head and legs cover it in the reference, a plump rounded shape with a pale yellow tummy, smooth outline all the way around, NO head, NO legs. 2) top right, large: the head alone in profile facing left, wide and rounded with the two round eye bumps on top, complete and closed all the way around, NO neck, NO eyes, NO nostrils, NO mouth, NO cheeks. 3) and 4) two short front legs, exactly the same shape and size, straight, with a rounded top and a simple rounded orange foot with three round toes pointing left; one slightly darker. 5) and 6) two big rounded folded hind legs as in the reference, exactly the same shape and size, with a simple orange foot with three round toes pointing left; one slightly darker. 7) and 8) two long hind legs stretched out almost straight as in a jump, exactly the same shape and size, with a rounded top and a simple orange foot with three round toes; one slightly darker. Same crayon style and colors as the reference.
```

Används i: Kritans resa (107).
