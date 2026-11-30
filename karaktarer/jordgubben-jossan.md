# Jordgubben Jossan

**Art:** frukt (jordgubbe) · **Favoritsak:** jacka · **Status:** ⏳ Riggad i v2, inget referensark ännu

> Kompisen i Kritans ABC J (recept 3, `produktion/youtube/alfabet/abc-j-recept-3/`). Utan armar, samma upplägg som citronen i C: en bild med fötter och en utan, delade med `delar_diff.py`, på citronens rigg (`uttryck.html`).
>
> **Uttryck, poser och rörelser (riggen godkänd av Sanna 2026-11-30):** [`premium/uttryck.html`](../assets/karaktarer/jordgubben-jossan/premium/uttryck.html), citronens sida med samma API (`ansikte`, `pose`, `rorelse`, `?bara=`, `?pose=`, `?ark=poser`, `?film=1`). Egna rörelser: `fryser` (huttrar) och `jackan` (får jackan). **Jackan** ligger i riggen: pose-nycklarna `jacka` (1 = på), `jackaOppen` (1 = vidöppen) och `jackaY` (hela jackan upp, −px). `?jacka=1` har den på i alla lägen. Fötternas leder (420, 826) och (604, 826), FOTTER 946, ögon (450, 365) och (574, 365), kinder y 409, mun y 402.
>
> Jossan är bara det interna filnamnet. I det som sägs heter figuren alltid **"jordgubben"**.

**Bild (2026-11-30, Google Flow, gjord av Sanna):** `assets/karaktarer/jordgubben-jossan/premium/original/` (med och utan fötter). Urklipp 1024 × 1024, kant 11 px: `cut/jordgubbe-faceless.png`, `cut/jordgubbe-body.png`, kontur `cut/jordgubbe-faceless-kontur.json`. Ansiktet ska sitta högt, ögon kring y 360 och mun kring y 400, så att det är fritt också med jackan på. **Obs:** kroppens röda skiljer sig lite mellan bilderna (222,75,55 mot 220,71,51, skugga nere till höger i den utan fötter). Kroppen i riggen (`cut/jossan-body.png`) har därför färgen ur bilden med fötter och formen ur den utan; fötterna (`cut/jossan-leg-l.png`, `-r`) har fått långa rötter.

## Utseende
- Form: en knubbig, stående jordgubbe, bredast upptill, med trubbig rund botten och en liten krona av fem blad. Två korta, runda fötter. Inga armar.
- Färger: varm röd (`#E5483F`), bladen gröna (`#4FA34A`), kärnorna ljusgula, fötterna mörkare röda (`#B93A34`).
- Kännetecken: bladkronan, kärnorna vid sidorna och det runda ansiktet i kod mitt på.

## Personlighet
- Glad och lite frusen. Hoppar när den blir varm.

## Röst och repliker
- Röst: inga ord, bara glada ljud (fniss, huttrande, babbel när den "viskar").
- Återkommande replik: –
- Ljud: fniss, brr, studs.

## Cut out-delar
```delar
body, foot left, foot right, faceless whole figure
```

## Prompt
Stilreferens (bild 1): `assets/rekvisita/citron-kompis/original/citron-kompis-fotter.jpg`.

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (simple soft toddler picture-book look, flat even wax-crayon fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, no highlights, no shine, no 3D, a thin clean even white sticker border all around the whole silhouette), not its subject. Draw ONE plump little strawberry standing upright, seen straight from the front, very simple and childish: a big wide rounded strawberry body in warm bright red (#E5483F), broad and round at the top, softly narrowing to a wide blunt rounded bottom (not a sharp point), a little taller than wide. On top a small crown of five short rounded soft-green leaves (#4FA34A) and a very short green stem. A few small pale-yellow drop-shaped seeds, only near the left and right sides and the lower part: the large middle of the body is empty plain red, with room for a face to be added later. Two short, round, stubby feet in a slightly darker red (#B93A34), clearly apart, sticking out below the body. No arms, no hands, no face, no eyes, no mouth, no cheeks, no clothes. No text, no shadow, no ground. Centered, the whole thing visible with space all around, on a plain light grey background.
```

Sedan, på den valda bilden (redigering, för delningen):

```text
Edit this image. ONLY REMOVE the two feet. Close the bottom of the strawberry body with its own smooth rounded edge and its own white sticker border. Keep everything else exactly the same: same size, same position, same colours, same leaves, same seeds, same crayon texture, same background.
```
