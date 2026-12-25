# Späckhuggaren (upprätt i vattnet)

En rund svartvit späckhuggare från sidan, vänd åt vänster, som sticker upp ur vattnet. Ögat och kinden ritas i kod.

**Status:** förlagan och dockan godkända av Sanna 2026-12-25 (*"A, A, A och B"*, *"Godkänn dockorna"*). Putsad och riggad efter det, ✅ godkänd med rörelserna samma dag (*"Godkänn djuren"*, [`prov.jpg`](../assets/rekvisita/spackhuggare/prov.jpg), [`spackhuggare.mp4`](../avsnitt/119-bussen-till-sydpolen/rorelseprov/spackhuggare.mp4)).

**I Kritans resa:** stopp 3 i [119 Bussen till Sydpolen](../avsnitt/119-bussen-till-sydpolen/manus.md).

**Riggen (`assets/rekvisita/spackhuggare/`):** `python3 avsnitt/119-bussen-till-sydpolen/rigg.py spackhuggare` läser `lager-spec.json` och skriver `cut/`, `spackhuggare-rigg.json` och `prov.jpg`. Skriptet bygger på `verktyg/djur_lager.py` men har svagare vita kanter: 4 px utåt i stället för 7, och 22 % styrka där delarna ligger på varandra (Sanna 2026-12-25: *"make white lines less noticleble"*). Kör inte `djur_lager.py` direkt på mappen, då kommer de tjocka kanterna tillbaka. Rörelserna står i [`riggtest.py`](../avsnitt/119-bussen-till-sydpolen/riggtest.py).

Ögat har en grå ring (`ring`), annars syns det inte i det svarta. När den blundar är linjen ljus. Kroppen klipps av vattenytan i scenen. Ryggfenan är en egen del, för den syns ensam först.

**Bilder (2026-12-25, Google Flow, Nano Banana 2.1, 0 krediter):** förlagan.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, gentle, friendly toddler picture book orca, seen exactly from the side, facing left, in an upright standing position as if it is calmly peeking straight up out of the sea. The body is vertical, the head is at the top, and the short, blunt, very round snout points to the left and slightly up. Only the head, the chest and the upper body are shown, and the body ends in one straight, flat horizontal edge at the bottom. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The back and the top of the head are soft charcoal black; the chin, throat and belly on the left side are creamy white with one smooth, simple border. One simple, soft, creamy white oval patch on the side of the head. One short, wide, rounded paddle-shaped near flipper is a separate sticker on top of the body; the far flipper is a little darker and behind the body. One separate dorsal fin with a soft rounded top on the back, on the right side. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no teeth, no cheeks. Friendly and round, never sharp. Flat colors with soft wax crayon texture, thin slightly lighter grey crayon outline, very little shading, no small details, no water. Plain solid light orange background, nothing else in the picture.
```

Dockarket.

```delar
Character parts sheet for the same cartoon orca puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat soft charcoal black and creamy white, thin crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light orange background, parts spaced well apart and not touching. Exactly five parts: 1) left, large and tall: the upright body alone, seen from the side, creamy white belly on the left side and charcoal black back on the right side with one smooth border, a rounded top where the neck would be, complete and whole also where the head and the flipper cover it in the reference, one straight flat horizontal edge at the bottom, twice as tall as in the reference, NO head, NO flippers, NO dorsal fin. 2) top right, large: the head alone in profile facing left, exactly the same head as in the reference with the short blunt round snout, creamy white chin and one creamy white oval patch, complete and closed all the way around, NO eyes, NO mouth line, NO teeth, NO cheeks. 3) and 4) bottom row: two separate flippers seen from the side, both exactly the same shape and size, short, wide, rounded paddles with a rounded top, the second one slightly darker. 5) bottom right: the dorsal fin alone, standing upright, a wide soft triangle with a clearly rounded top and a straight flat bottom edge, charcoal black, never sharp. No water, no text, no numbers, no other objects. Same crayon style and colors as the reference.
```

Används i: Kritans resa (119).
