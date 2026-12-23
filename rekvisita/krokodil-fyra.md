# Krokodilen (i profil, målade ben)

En rund och snäll krokodil från sidan, vänd åt vänster, i mjukt olivgrönt med ljusgul mage. Lång, bred nos med stängd mun och **inga tänder**, två knölar på huvudet (ögat sitter på den närmre), fem mjuka knölar längs ryggen och en tjock svans som hör ihop med kroppen. Fyra korta ben med rund fot utan klor. Öga, kind och mun görs i kod.

**Status:** förlaga A vald av Sanna 2026-12-23 (*"Crocodile A"*). Riggtestet godkänt av Sanna 2026-12-23 (*"Approve crocodile"*): `riggtest.mp4`.

**I Kritans resa:** stopp 3 och fikapausen i [110 Bussen till floden](../avsnitt/110-bussen-till-floden/manus.md). Den ser ut som en stock i vattnet, blinkar, går upp på stranden, lägger sig och blundar. Den är sömnig, aldrig smygande.

**Riggen (`assets/rekvisita/krokodil-fyra/`):** `python3 verktyg/djur_rund.py assets/rekvisita/krokodil-fyra krokodil`. Måtten står i `rund-spec.json`. `dockark.png` är Flow-arket med den ljusblå bottnen bytt mot vitt. Svansen är ingen egen bit. Frambenen är arkets ben 1 och 2, bakbenen ben 3 (mörkt) och 4. Lagren bakifrån och fram: ben-1, ben-3 (bortre), kroppen, ben-2, ben-4 (närmre), huvudet.

**Riggtestet** är eget, för djuret ska kunna ligga: `bash verktyg/rendera-plats.sh python3 assets/rekvisita/krokodil-fyra/riggtest.py riggtest.mp4` (13 s). Liggande: kroppen 58 px ner i riggen, huvudet 100 px, närmre benen vikta −58° (bak) och −72° (fram) kring sina vridpunkter. Blundande öga: en båge i stället för ovalen.

**Bilderna (2026-12-23, Google Flow, Nano Banana 2.1, 0 krediter):** förlagan med `flodhast-forlaga-2.jpg` som enda referens, dockarket med förlagan som enda referens, variant 1 av 2.

```prompt
Use the reference only for the drawing style, the thin white sticker rims and the simple big rounded shapes. Draw a different animal: a very cute, chubby, friendly toddler picture book crocodile, soft olive green, seen exactly from the side, facing left, standing still. Made like a paper sticker puppet: every part is its own sticker with a white sticker rim, and the parts overlap. A big rounded head in profile with a long, wide, soft rounded snout, the mouth completely closed, no teeth, one small round nostril bump at the tip and one round bump on top where the eye will be. A long, low, plump body with a pale yellow tummy and a row of five soft rounded bumps along the back. Two short thick near legs are separate stickers laid on top of the body; the two far legs are a little darker and behind the body. One long thick tail that gets narrower towards a rounded tip. Feet are simple and rounded without claws. The face is blank: the eye bump is plain green, no eyes, no mouth line, no smile, no cheeks. Flat colors with soft wax crayon texture, thin slightly darker crayon outline, very little shading, no scales, no small details. Plain light blue background, nothing else in the picture.
```

```delar
Character parts sheet for the same cartoon crocodile puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat olive green colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly six parts: 1) top, large: the body and tail together as one single long piece, seen from the side, the tail pointing right, complete and whole also where the head and legs cover it in the reference, the front end on the left smoothly rounded, pale yellow tummy all the way along the bottom, five soft rounded bumps along the back, NO head, NO legs. 2) middle left: the head alone in profile facing left, exactly as in the reference with the long soft rounded snout and the bumps on top, complete, smoothly rounded at the back, NO eyes, NO mouth, NO cheeks, NO teeth. 3) to 6) bottom row: four separate short thick legs seen from the side, all exactly the same shape and size, straight with a rounded top and a soft rounded foot pointing left, NO claws; the first two in the same green as the body, the last two slightly darker green. Nothing else in the picture, no text, no numbers.
```

Används i: Kritans resa (floden).
