# Höet i hönshuset

Löst gyllene hö i fyra former, samma krita som [hötussen](hotuss.md): två stora höhögar, en låg vall som ligger längs väggen, ett runt rede att sitta i och tre små tussar av strån till golvet. Tunn vit klistermärkeskant.

**I 084 Ett, två, tre:** hönshuset. Sanna 2026-12-14: *"generate some hay images assets and add"*. Högarna och vallen ligger längs väggen, ett rede i vart och ett av de tre värpredena och stråna på golvet. Det gamla, kodritade höet är borta.

**Filer (`assets/rekvisita/ho/`):** `cut/ho-hog-1.png`, `ho-hog-2.png` (tagning 4 och 3), `ho-vall-1.png`, `ho-vall-2.png` (1 och 2), `ho-rede.png` (2), `ho-stra-1…3.png` (ur tagning 4). `ho-rede-fram.png` är redets främre del, så att en höna kan sitta mellan den och hela redet. Alla tagningar och `jamforelse.jpg` i `original/`. Claude valde tagningarna, Sanna har inte godkänt dem än. Klippt med `verktyg/egen_kant.py`, kanten med `tunn_kant.py` (5, redet 8, stråna 3).

**Bild (2026-12-14, Google Flow, Nano Banana 2.1, 0 krediter, fyra tagningar per bild; strånas tagning 1 gick inte att ladda ner):** bild 1 = `hotuss/cut/hotuss.png`, för högarna också `popupbok/bilder/halmbal.png`.

Höhögarna (`hog`):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat premium wax crayon, even golden colour fill with subtle crayon grain, darker golden crayon strokes for the straws, soft toddler picture-book look, no dark outline, clean even white sticker border). Draw ONE big soft heap of loose hay, as it lies on the floor of a cosy hen house: a wide rounded mound, clearly wider than tall, with two or three soft bumps, built from many layered tufts of long golden straw that curve over each other from the top down to the sides, warm golden yellow (#E8BE55) with lighter (#F6DB8E) and darker (#C99A3A) straws, single straws sticking out along the top and the sides, and a flat bottom edge where it rests on the floor. No string, no bale, no ground, no box, no animals, no eggs, no text, no shadow, no 3D. One continuous thin clean white sticker border around the whole heap. Centered with space around, plain pure solid white background.
```

Vallen (`vall`):

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, even golden colour fill with subtle crayon grain, darker golden crayon strokes for the straws, soft toddler picture-book look, no dark outline, clean even white sticker border). Draw ONE very long, low bank of loose hay seen straight from the side, like hay swept up along a wall: about six times wider than it is tall, reaching almost from the left edge to the right edge of the picture, the top gently uneven with soft tufts and curved straws sticking up and leaning in different directions, the bottom a straight flat line. Many layered long golden straws, warm golden yellow (#E8BE55) with lighter (#F6DB8E) and darker (#C99A3A) straws. No string, no bale, no ground, no animals, no text, no shadow, no 3D. One continuous thin clean white sticker border all around. Centered, plain pure solid white background.
```

Redet (`rede`):

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, even golden colour fill with subtle crayon grain, darker golden crayon strokes for the straws, soft toddler picture-book look, no dark outline, clean even white sticker border). Draw ONE soft cushion of hay that fills a hen's nesting box and spills over its front edge: the top is a soft rounded nest cushion with a shallow dip in the middle, and from its front edge long straws hang down in an uneven fringe, longest in the middle and shorter at the sides. Only the hay, the box itself is NOT drawn. Many layered long golden straws, warm golden yellow (#E8BE55) with lighter (#F6DB8E) and darker (#C99A3A) straws. No eggs, no box, no animals, no text, no shadow, no 3D. One continuous thin clean white sticker border around it. Centered with space around, plain pure solid white background.
```

Stråna (`stra`):

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (flat premium wax crayon, even golden colour fill with subtle crayon grain, darker golden crayon strokes for the straws, soft toddler picture-book look, no dark outline, clean even white sticker border). Draw THREE separate small flat wisps of loose hay for the floor of a hen house, side by side in a row with WIDE empty white gaps between them, nothing touching: each one is a thin, low, flat scatter of eight to fifteen crossed long golden straws lying down, much wider than tall, each with a different shape. Warm golden yellow (#E8BE55) with lighter (#F6DB8E) and darker (#C99A3A) straws. No ground, no string, no animals, no text, no shadow, no 3D. Each wisp has its own thin clean white sticker border. Plain pure solid white background.
```

Används i: 084 Ett, två, tre.
