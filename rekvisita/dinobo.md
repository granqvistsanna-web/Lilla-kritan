# Dinoboet

Ett stort, brett och grunt bo på marken, lite framifrån och uppifrån: en låg rund skål av halm i ljusbrunt med en krans av mjuka gröna blad och några bruna kvistar (`#8A5A3A`, `#B07A4E`) runt kanten. Mycket bredare än högt, plats för ägg. Tomt: inga ägg, inga djur. Vit klistermärkeskant.

**I 099 Dinon och ägget:** boet står på andra sidan sjön från början. Barnet letar efter det (rad 08–09), lila dinon lägger ägget i det (rad 15), fem ägg kläcks i det, och de små dinona somnar i det. Äggen läggs som egna kort i kod (`agg-abc`), var och en på sitt eget djup.

> **Nytt bo: `cut/dinobo-2.png`** (Sannas egen bild, 2026-12-17: *"Yes, send it to 099"*). Det ersätter det första boet i 099. En bredare, öppnare skål av bruna kvistar och halm med några få gröna blad. Det första, nedan, är sparat men används inte.
>
> - 1704 × 933, boet i x 20–1690, y 21–913. Skålens öppning: ellips med mitten (935, 335), rx 470, ry 200. Det som ligger i boet ritas mellan boet och dess främre kant (boets bildpunkter utanför ellipsen med y > 335).
> - Kanten är 15 px (`tunn_kant.py 15`), rätt när boet är ca 820 px brett i bild. `original/dinobo-2-original.jpg` är Sannas bild, `original/dinobo-2-klipp.png` urklippet med sin egen tjocka kant, `original/dinobo-2-prov.jpg` stillbilden med de fem sovande.
> - Storlek: bilden 0,62 bred i dalen när de sovande (`dino-sover.png`) är 0,175.

**Det första urklippet:** `cut/dinobo.png` (1649 × 1086), kant 11 px (ca 1 % av höjden). **Kontur:** `cut/dinobo-kontur.json` (`kontur.py --krymp 11`), om kritan ska rita det någon gång.

Används i: 099 Dinon och ägget.

**Bild (2026-12-17, Google Flow, Nano Banana 3, 0 krediter, 1:1, bild 1 = `fagelbo/cut/fagelbo.png`, bild 2 = `agg-abc/cut/agg-abc.png`):** fyra tagningar i `assets/rekvisita/dinobo/original/dinobo-v1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. **Vald: tagning 1** (Sanna 2026-12-17). Urklippt med `verktyg/egen_kant.py`, kanten med `tunn_kant.py 11`. Bilden blev mer halm och mindre blad än prompten bad om.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE big, wide, shallow NEST on the ground for a toddler picture book, seen a little from the front and above: a low round bowl made of big soft green leaves and a few brown twigs (#8A5A3A, #B07A4E), the leaves overlapping like petals around the rim, soft light-brown straw lining inside. The nest is much wider than tall, about three times as wide as high, roomy enough for ten eggs. EMPTY: no eggs, no animals. Rounded and cosy, nothing sharp. No face, no text, no shading, no 3D. A thick, clean, even white sticker border all around. Centered with space around, pure solid white background, no shadow.
```
