# Späckhuggaren (upprätt i vattnet)

En rund svartvit späckhuggare från sidan, vänd åt vänster, i ett stycke. I scenen sticker den upp ur vattnet. Ögat och kinden ritas i kod.

**Status:** ny docka 2026-12-30, väntar på Sannas godkännande i filmen. Sanna: *"späckhuggar head look odd, maybe built it more like doplhin and whale"*. Huvud och kropp är nu en enda bit, som delfinen och valen, och ryggfenan sitter på kroppen. Den första dockan (löst huvud) var godkänd 2026-12-25 men används inte längre.

**I Kritans resa:** stopp 3 i [119 Bussen till Sydpolen](../avsnitt/119-bussen-till-sydpolen/manus.md).

**Riggen (`assets/rekvisita/spackhuggare/`):** `python3 avsnitt/119-bussen-till-sydpolen/rigg.py spackhuggare` läser `lager-spec.json` och skriver `cut/`, `spackhuggare-rigg.json` och `prov.jpg`. Skriptet bygger på `verktyg/djur_lager.py` men har svagare vita kanter: 4 px utåt i stället för 7, och 22 % styrka där delarna ligger på varandra (Sanna 2026-12-25: *"make white lines less noticleble"*). Kör inte `djur_lager.py` direkt på mappen, då kommer de tjocka kanterna tillbaka. Rörelserna står i [`riggtest.py`](../avsnitt/119-bussen-till-sydpolen/riggtest.py).

Ögat har en grå ring (`ring`), annars syns det inte i det svarta. När den blundar är linjen ljus. Kroppen klipps av vattenytan i scenen. Delarna är kroppen med ryggfena och stjärt, och två bröstfenor. Först ligger den vågrätt under ytan så att bara ryggfenan syns, sedan reser den sig med huvudet upp.

**Bilder (2026-12-30, Google Flow, projekt `Sydpolen-spackhuggare-2`, Nano Banana 2.1, 0 krediter):** förlagan, med delfinen ur 120 som referens. Den första dockan med löst huvud ligger i `avsnitt/119-bussen-till-sydpolen/original/spackhuggare-v1-*`, och dess prompter i avsnittets `bildlista.md`.

```prompt
Use the reference for the drawing style, the smooth one-piece body, the pose and the simple rounded shapes. Draw a different animal in exactly the same style: a very cute, chubby, gentle, friendly toddler picture book orca, seen exactly from the side, facing left, in a straight swimming pose. The head and the body are ONE single smooth streamlined shape, like a plump rounded torpedo, with no neck and no separate head sticker. The snout is short, blunt and softly rounded, with NO beak and NO lips. The back and the top of the head are soft charcoal black. The lower jaw, throat and belly are creamy white with one smooth simple curved border. One simple, soft, creamy white oval patch on the side of the head, a little behind and above where the eye would be. One tall dorsal fin with a soft rounded top on the middle of the back, joined to the body. One wide, rounded, paddle-shaped near flipper is a separate sticker on top of the body, the far flipper is a little darker and behind the body. A rounded tail fluke at the right end. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no teeth, no cheeks. Friendly and round, never sharp. Flat colors with soft wax crayon texture, thin slightly lighter grey crayon outline, thin white sticker rim, very little shading, no small details, no water. Plain solid light orange background, nothing else in the picture.
```

Dockarket.

```delar
Character parts sheet for the same cartoon orca puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat soft charcoal black and creamy white, thin crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light orange background, parts spaced well apart and not touching. Exactly three parts: 1) top, very large: the whole orca body in one piece, seen from the side, facing left, exactly the same shape, size and pose as in the reference, with the same rounded head, the creamy white oval patch, the creamy white chin and belly, the tall rounded dorsal fin and the tail fluke all joined to the body, complete and whole also where the near flipper covers it in the reference: the creamy white belly continues in one smooth unbroken curve from the chin to the white patch near the tail, NO flippers at all. 2) and 3) bottom row: two separate flippers seen from the side, both exactly the same shape and size as the near flipper in the reference, wide rounded paddles with a rounded top, the second one slightly darker. NO eyes, NO mouth line, NO teeth, NO cheeks. No water, no text, no numbers, no other objects. Same crayon style and colors as the reference.
```

Används i: Kritans resa (119).
