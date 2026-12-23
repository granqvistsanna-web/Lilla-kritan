# Wienerbrödet

**Art:** mat (wienerbröd) · **Favoritsak:** woken · **Status:** ✅ Referensark klart (riggen godkänd av Sanna 2026-12-23)

> Kompisen i Kritans ABC W (recept 3, `produktion/youtube/alfabet/abc-w-recept-3/manus-wienerbrodet.md`). Utan armar, samma rigg som jordgubben i J, men i Rust: `produktion/youtube/alfabet/fframes/frukt/` (`figurer/wienerbrodet.json`). Ingen äter wienerbrödet.
>
> Fötternas leder (420, 806) och (604, 806), golvet 918, ögon (444, 462) och (580, 462). Uttryck och poser är jordgubbens. Posen `sitter` är ny: kroppen ner på golvet, fotsulorna (`cut/wienerbrodet-sula.png`) mot tittaren, aldrig gömda.
>
> I det som sägs heter figuren alltid **"wienerbrödet"**. Den har inget eget namn.

**Bild (2026-12-23, ElevenLabs, Nano Banana 2, fyra tagningar, bild 4 vald av Sanna på Claudes förslag):** `assets/karaktarer/wienerbrodet/premium/original/` (med och utan fötter). Urklipp 1024 × 1024, kant 12 px: `cut/wienerbrodet-body.png`, `cut/wienerbrodet-leg-l.png`, `-leg-r.png`, `cut/wienerbrodet-faceless.png` och konturen `cut/wienerbrodet-faceless-kontur.json`, delade med `produktion/youtube/alfabet/abc-qw-bilder/dela.py`. Kroppen är klippt ur bilden med fötter: i bilden utan blev botten för lång.

## Utseende
- Form: ett runt, puffigt, stående wienerbröd med mjuka veck och en stor rund vaniljkräm i mitten. Två korta, runda fötter. Inga armar.
- Färger: karamellbrunt bröd (`#CF9148`), ljusgul kräm (`#F9E08F`), vit glasyr, fötterna mörkare bruna (`#9F6A31`).
- Kännetecken: glasyrränderna, vecken och ansiktet i kod på krämen.

## Personlighet
- Glad och ivrig. Vill laga mat och bjuda.

## Röst och repliker
- Röst: inga ord, bara glada ljud.
- Återkommande replik: –
- Ljud: –

## Cut out-delar
```delar
body, foot left, foot right, faceless whole figure
```

## Prompt
Stilreferens (bild 1): `assets/rekvisita/citron-kompis/original/citron-kompis-fotter.jpg`.

```prompt
Image 1 is a STYLE reference only: copy its drawing technique exactly (simple soft toddler picture-book look, faint wax-crayon texture with fine paper grain, a little gentle soft depth towards the edges, only a faint slightly darker crayon edge, no dark outline, no shine, very few details, a thin clean even white sticker border all around the whole silhouette), not its subject. Draw ONE plump little round Danish pastry standing upright on its edge like a soft toy, seen straight from the front, very simple and childish: a thick, puffy, golden caramel-brown pastry (#CF9148) with three or four simple soft curved folds around the outside, and a very large round pale-yellow vanilla custard centre (#F9E08F) that fills more than half of the pastry. A few short wavy stripes of white icing, only on the brown outer folds. The custard centre is completely empty and plain, with room for a face to be added later. Two short, round, stubby feet in a slightly darker brown (#9F6A31), clearly apart, sticking out below the body. No arms, no hands, no face, no eyes, no mouth, no cheeks, no plate, no berries, no spiral. No text, no shadow, no ground. Centered, the whole thing visible with space all around, on a plain light grey background.
```

Sedan, på den valda bilden (redigering, för delningen):

```text
Edit this image. ONLY REMOVE the two feet. Close the bottom of the pastry with its own soft brown fold and its own white sticker border. Keep everything else exactly the same: same size, same position, same colours, same icing, same crayon texture, same background.
```
