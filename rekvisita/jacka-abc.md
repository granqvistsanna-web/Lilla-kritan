# Jackan (ABC)

En kort, öppen jacka framifrån i koboltblått (`#3E7BD6`) med låg krage, korta tomma ärmar och två stora gula knappar på ena sidan. Mellan sidorna syns det mörkare fodret (`#2F5FAE`). Vit klistermärkeskant.

**I Kritans ABC: J (recept 3):** ord 2, jackan som jordgubben får när den fryser. Öppen, inte knäppt (Sanna 2026-11-30: *"the jacket closed will be hard to fit on jordubbe"*): ansiktet och magen är fria.

**Så passar den:** jackan ritas i Flow direkt på den valda jordgubben (bild A) och görs sedan till en egen jacka i samma läge och storlek (bild B). Scenen har två lager: fodret ur B bakom jordgubben och framsidorna med ärmarna ur A framför (skillnaden mellan A och jordgubben, `verktyg/delar_diff.py`). Kritans teckning och klossen är hela B.

**Bild (2026-11-30, Google Flow, gjord av Sanna):** `assets/rekvisita/jacka-abc/original/`: `jacka-pa.jpg` (på jordgubben), `jacka-2.jpg` (vald, rund krage), `jacka-1.jpg` (andra tagningen) och `jacka-stangd.jpg` (den knäppta, används inte). Urklipp 1024 × 1024 i samma läge som jordgubben: `cut/jacka-hel.png` (teckningen och klossen), `cut/jacka-bak.png` (bara kragen bak och fodret, bakom jordgubben i riggen), `cut/jacka-fram-l.png` och `cut/jacka-fram-r.png` (framsidorna). Kontur: `cut/jacka-hel-kontur.json`.

Bild A, redigering av den valda jordgubben:

```prompt
Edit this image. ONLY ADD one small open jacket that the strawberry is wearing. Keep the strawberry exactly the same: same size, same position, same shape, colours, leaves, seeds, feet, crayon texture and background. The jacket is short and wide and hangs OPEN in front, like an open cardigan: two soft rounded front panels, one along the left side and one along the right side of the body, with a wide gap between them so that the whole middle of the strawberry stays empty plain red from the leaves down to the bottom. The panels reach from just below the widest part of the top down to just above the feet. A low soft collar folds over at the top of each panel. Two short, round, empty sleeves, one hanging down on the outside of each side, with no hands and no arms coming out of them. Warm cobalt blue (#3E7BD6), a slightly lighter blue ribbed hem and cuffs, two big round sunny-yellow (#F4C542) buttons on the right panel only. The same flat wax-crayon fill, paper grain, faint darker crayon edge and thin clean white sticker border as the strawberry. No zipper, no closed front, no hood, no pockets, no pattern, no logo, no face, no text, no shadow.
```

Bild B, redigering av bild A:

```text
Edit this image. ONLY REMOVE the strawberry: the red body, the leaves, the seeds and the feet. Keep the blue jacket exactly the same: same size, same position, same open front panels, collar, sleeves, buttons, crayon texture, white border and background. In the gap between the two front panels, where the strawberry was, show the inside back of the jacket as one calm flat darker blue (#2F5FAE) crayon lining, with a softly curved neckline at the top and a straight soft hem at the bottom. No person, no hanger, no face, no text, no shadow.
```

Används i: Kritans ABC: J (recept 3).
