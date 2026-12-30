# Albatrossen (i profil, vingar som fälls ut)

En rund, gräddvit albatross från sidan, vänd åt vänster, med stor rosa näbb, en infälld grå vinge och två långa utfällda. Ögat och kinden ritas i kod.

**Status:** förlagan och dockan godkända av Sanna 2026-12-25 (*"A, A, A och B"*, *"Godkänn dockorna"*). Putsad och riggad efter det, ✅ godkänd med rörelserna samma dag (*"Godkänn djuren"*, [`prov.jpg`](../assets/rekvisita/albatross/prov.jpg), [`albatross.mp4`](../avsnitt/119-bussen-till-sydpolen/rorelseprov/albatross.mp4)).

**Mörkare vingar 2026-12-30:** Sanna frågade om det var en fiskmås. Det är en albatross, som lever runt Antarktis, men de ljusgrå vingarna läste som en mås. Vingarna mörkas nu i riggen (`mork` i `lager-spec.json`), bilderna är desamma. Väntar på Sannas godkännande i filmen.

**I Kritans resa:** stopp 1 i [119 Bussen till Sydpolen](../avsnitt/119-bussen-till-sydpolen/manus.md).

**Riggen (`assets/rekvisita/albatross/`):** `python3 avsnitt/119-bussen-till-sydpolen/rigg.py albatross` läser `lager-spec.json` och skriver `cut/`, `albatross-rigg.json` och `prov.jpg`. Skriptet bygger på `verktyg/djur_lager.py` men har svagare vita kanter: 4 px utåt i stället för 7, och 22 % styrka där delarna ligger på varandra (Sanna 2026-12-25: *"make white lines less noticleble"*). Kör inte `djur_lager.py` direkt på mappen, då kommer de tjocka kanterna tillbaka. Rörelserna står i [`riggtest.py`](../avsnitt/119-bussen-till-sydpolen/riggtest.py).

Rutan är 1536 i stället för 1024, så att de utfällda vingarna får plats. Näshålet är borttaget ur `dockark.jpeg`. Den infällda vingen byts mot de utfällda när de börjar röra sig, och `langd` i `rita()` förlänger dem från vridpunkten medan de fälls ut.

**Bilder (2026-12-25, Google Flow, Nano Banana 2.1, 0 krediter):** förlagan.

```prompt
Redraw the bird in the reference as a cuter, rounder toddler picture book albatross. Keep the drawing style, the creamy white body, the soft pink beak and legs, the soft wax crayon texture and the separate stickers with thin white sticker rims. Keep it exactly from the side, facing left, standing still. Change the proportions: a much bigger, perfectly round head, almost half as big as the body, on a very short thick neck; a long, thick, chunky, rounded pink beak with a small soft rounded downward tip; a short, plump, egg-shaped body; two very short, thick legs with simple flat rounded webbed feet without toe lines. The most important change is the wing: one very long folded wing in soft charcoal grey, clearly longer than the whole body, lying along the back and reaching far out past the tail with a soft rounded tip, made of only three broad, smooth, simple overlapping layers from light grey to dark grey, no feathers drawn. It must clearly read as an albatross with enormous folded wings, not as a seagull. The head is its own sticker in front of the body. The face is blank: no eyes, no mouth line, no smile, no nostril, no cheeks. Flat colors, thin slightly darker crayon outline, very little shading, no feather strokes. Plain light blue background, nothing else in the picture.
```

Dockarket.

```delar
Character parts sheet for the same cartoon albatross puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain solid light blue background, parts spaced well apart and not touching. Exactly seven parts: 1) top left, large: the creamy white body alone with its short dark grey tail, seen from the side, facing left, a plump egg shape, complete and whole also where the head and the wing cover it in the reference, smooth closed outline, NO head, NO wing, NO legs. 2) top middle: the head alone in profile facing left, the same big perfectly round creamy white head with the long thick soft pink beak, complete and closed all the way around, NO neck, NO nostril, NO eyes, NO mouth line, NO cheeks. 3) top right: the short folded wing alone, the same grey folded wing as in the reference, with only three broad smooth layers. 4) middle row, very long: one fully stretched open wing, extremely long and slim, about twice as long as the body, pointing to the right, the rounded shoulder end at the left and a soft rounded tip at the right, made of only three broad smooth layers from light grey to dark grey, no small feathers. 5) below it: the same fully stretched open wing once more, exactly the same shape, size and direction, slightly darker. 6) and 7) bottom: two separate short soft pink legs seen from the side, both exactly the same shape, straight, with a rounded top and one simple flat rounded webbed foot pointing left, the second one slightly darker. No text, no numbers, no other objects. Same crayon style and colors as the reference.
```

Används i: Kritans resa (119).
