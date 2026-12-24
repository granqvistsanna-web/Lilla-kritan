# Igelkotten som boll (i profil)

En rund, mörkbrun igelkott från sidan, vänd åt vänster, med mjuka taggar, gräddvitt ansikte, mörk nos och två små tassar. Den kan rulla ihop sig till en boll, kika fram med nosen och öppna sig igen. Ögat görs i kod.

**Status:** förlaga F vald av Sanna 2026-12-24 (*"use f"*), och den används i hela 111 i stället för `igelkott-fyra` (*"Yes, use F"*). Den har inga gående ben. Hopsatt, ⏳ **riggtestet väntar på Sanna**.

**I Kritans resa:** stopp 2 i [111 Bussen till skogen](../avsnitt/111-bussen-till-skogen/manus.md).

**Riggen (`assets/rekvisita/igelkott-boll/`):** `python3 verktyg/djur_lager.py assets/rekvisita/igelkott-boll igelkott`. Tre lager: `ansikte` (glider fram bakom taggarna med `flytta`), `boll` (helt stängd) och `hel` (hela förlagan, visas när den är öppen). Bytet mellan `hel` och `boll` är ett rakt klipp när båda är lika breda och nosen ligger på samma ställe, ingen toning: då syns två igelkottar genom varandra. I scenen ska ansiktet kika fram lite längre än i riggtestet, så att hela ögat går fritt från taggarna. Rörelsen står i `igelkott(t)` och `igel_bild` i [`riggtest.py`](../avsnitt/111-bussen-till-skogen/riggtest.py).

**Bilder (2026-12-24, Google Flow, Nano Banana 2.1, 0 krediter):** förlagan med `igelkott-fyra/dockark.jpeg` som referens (`hel.jpeg`).

```prompt
The reference shows a hedgehog puppet in separate parts. Use its warm dark brown, its light brown, its cream and its soft wax crayon texture. Draw the same friendly hedgehog sleeping-style curled up into a round ball, seen from the side and facing left, for a toddler picture book. It must clearly read as a curled-up hedgehog, not as a biscuit, a flower or a button. The ball is round and plump and covered in short, thick, soft spines with rounded tips in overlapping rows, sweeping from the face backwards around the ball, in warm dark brown and medium brown with lighter tips. In the lower left part of the ball the hedgehog's small cream face is tucked in against its tummy, partly covered by the spines: a small soft cream shape with one round dark brown nose at the tip, one small round light brown ear, and two tiny cream paws tucked right under the nose. The face is blank: no eyes, no mouth, no cheeks. The spines are soft and friendly, never sharp. Flat colors, thin slightly darker crayon outline, very little shading, few large shapes. One thin clean white sticker rim around the whole hedgehog, no white lines inside. Plain light blue background, one single object, centered, nothing else in the picture.
```

Dockarket (variant 1 av 2). Referens: bara förlagan.

```delar
Character parts sheet for the same cartoon hedgehog as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat warm dark brown spines with small light brown marks, thin darker crayon outline that is closed all the way around every part. Each part is a separate sticker with a thin white sticker rim, on a plain light blue background, parts spaced well apart and not touching. Exactly two parts. 1) left, large: the hedgehog completely rolled up into one spiny ball: a round, plump ball, completely covered in the same soft rounded spines sweeping in the same direction, with the same small light marks, the same scalloped spine tips all the way around the whole edge, also at the lower left and along the bottom, NO face, NO opening, NO cream tummy, NO ear, NO nose, NO paws. 2) right, smaller: the hedgehog's face alone in profile facing left, exactly as in the reference and at the same scale: one soft cream shape with the round dark brown nose at the tip on the left, one round light brown ear at the upper right, and the two small cream paws under the chin, complete and smoothly rounded at the back on the right side, NO spines, NO eye, NO eyelid, NO mouth, NO cheeks. No text, no numbers.
```

Används i: Kritans resa (111).
