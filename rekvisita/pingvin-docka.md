# Pingvinen som docka (i profil)

En rund liten pingvin från sidan, vänd åt vänster, mörkblå och gräddvit med orange näbb och fötter. Samma färger som i Kritans ABC. Ögat och kinden ritas i kod.

**Status:** förlagan och dockan godkända av Sanna 2026-12-25 (*"A, A, A och B"*, *"Godkänn dockorna"*). Putsad och riggad efter det, ✅ godkänd med rörelserna samma dag (*"Godkänn djuren"*, [`prov.jpg`](../assets/rekvisita/pingvin-docka/prov.jpg), [`pingvin.mp4`](../avsnitt/119-bussen-till-sydpolen/rorelseprov/pingvin.mp4)).

**I Kritans resa:** stopp 4, i tre storlekar i [119 Bussen till Sydpolen](../avsnitt/119-bussen-till-sydpolen/manus.md).

**Riggen (`assets/rekvisita/pingvin-docka/`):** `python3 avsnitt/119-bussen-till-sydpolen/rigg.py pingvin` läser `lager-spec.json` och skriver `cut/`, `pingvin-rigg.json` och `prov.jpg`. Skriptet bygger på `verktyg/djur_lager.py` men har svagare vita kanter: 4 px utåt i stället för 7, och 22 % styrka där delarna ligger på varandra (Sanna 2026-12-25: *"make white lines less noticleble"*). Kör inte `djur_lager.py` direkt på mappen, då kommer de tjocka kanterna tillbaka. Rörelserna står i [`riggtest.py`](../avsnitt/119-bussen-till-sydpolen/riggtest.py).

Arket är ett andra försök (variant 2), eftersom Sanna ville ha pingvinen putsad (*"polish pingvin"*): runt huvud i stället för hjälmform, fötter med tår och inga vita korn. Arket är uppskalat från 1152 px, inte Flows egen 2K.

**Bilder (2026-12-25, Google Flow, Nano Banana 2.1, 0 krediter):** förlagan.

```prompt
Use the first reference only for the thin white sticker rims, the calm flat crayon surface and the way the parts overlap. The second reference shows the animal: keep the same plump egg-shaped body, soft dark blue-black back and head, big creamy white belly and face, short rounded orange beak and small flat orange feet. Draw this same very cute, chubby, friendly toddler picture book penguin, seen exactly from the side, facing left, standing upright and still. Made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The big round head with its creamy white face and short beak is one separate sticker in front of the body. The body is one smooth, plump egg shape. One short, rounded near flipper is a separate sticker on top of the body, hanging down; the far flipper is a little darker and behind the body. Two small, flat, rounded orange feet are separate stickers under the body, the far one a little darker. One tiny rounded dark tail at the back. The face is blank: no eyes, no eyebrows, no mouth line, no smile, no cheeks. Flat colors with soft, subtle wax crayon texture and no white speckles, thin slightly darker crayon outline, very little shading, no small details. Plain light blue background, nothing else in the picture.
```

Dockarket.

```delar
Character parts sheet for a cuter, more polished version of the cartoon penguin in the reference, the same dark blue-black, creamy white and orange colors, soft wax crayon texture, flat colors, thin slightly darker crayon outline. The dark areas are clean and even, without any white speckles or dust. Each part is a separate sticker with a thin white sticker rim, on a plain solid light blue background, parts spaced well apart and not touching. Exactly seven parts: 1) left, large: the body alone, seen from the side, a plump smooth pear shape, narrower at the top and round at the bottom, the big creamy white belly on the left with one simple smooth curved border to the dark back on the right, no pinched waist, complete and whole also at the top where the head covers it, smooth closed outline, NO head, NO flippers, NO feet, NO tail. 2) top right, large: the head alone in profile facing left, a soft perfectly round ball, evenly round also at the back and at the bottom, no corner, no point, not like a helmet, with a big rounded creamy white face patch at the front and one short, small, plump, rounded orange beak, complete and closed all the way around, NO eyes, NO mouth line, NO cheeks. 3) and 4) middle row: two separate flippers, both exactly the same shape and size, slim soft drops hanging straight down, rounded at the top and gently narrower at the bottom, dark blue-black, the second one slightly darker. 5) and 6) bottom row: two separate small orange webbed feet seen from the side, both exactly the same shape and size, chubby, pointing left, with three soft rounded toes at the front and a rounded heel, the second one slightly darker. 7) bottom right: one tiny short dark tail, a soft rounded triangle pointing right, with a flat left side for attaching. No text, no numbers, no other objects.
```

Används i: Kritans resa (119).
