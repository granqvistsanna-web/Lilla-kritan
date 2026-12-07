# Gelébönan (ABC)

En knubbig, stående geléböna framifrån, lite högre än bred, rundad upptill och nedtill med en mjuk insvängning på höger sida, i varm röd (`#E5483F`), en jämn färg utan glans. Två korta, runda fötter i mörkare rött (`#B93A34`), jordgubbens fötter. Inga armar, inget ansikte i bilden (ansiktet ritas i kod). Vit klistermärkeskant.

**I Kritans ABC: J (recept 3), bara på engelska:** kompisen (ord 1) i stället för jordgubben (*strawberry* börjar inte på J): *"A jelly bean! Yes! Jelly bean starts with J!"* (Sanna 2026-12-06). Den fryser och får jackan, som jordgubben ([`produktion/youtube/alfabet/abc-j-recept-3/`](../produktion/youtube/alfabet/abc-j-recept-3/manus.md), `if (EN)`). Den svenska filmen har kvar jordgubben.

**Så passar den:** bilden är en Flow-redigering av jordgubbsbilden med fötter (`karaktarer/jordgubben-jossan`), i samma 1024-ruta, så att jordgubbens rigg, fötter, ansiktets plats och den gamla jackan (`rekvisita/jacka-abc`, lite rymlig) passar. I scenen byts bara riggens kroppsbild.

**Bild (2026-12-06, Google Flow, Nano Banana 2.1, 0 krediter, gjord av Claude):** `assets/rekvisita/gelebona-abc/original/gelebona-1.jpeg` (lite glans) och `gelebona-2.jpeg` (matt, används), sida vid sida i `original/jamforelse.jpg`; utan fötter `original/gelebona-2-utan-fotter.jpeg`; med jackan och ansiktet `original/forhandsvisning-jacka.jpg`.

**Urklippet:** 1024 × 1024 i jordgubbens läge, Flows grå bakgrund bort med `verktyg/egen_kant.py` (obeskuret), `tunn_kant.py 11` (som jordgubben). `cut/gelebona-faceless.png` (med fötter: teckningen), `cut/gelebona-body.png` (utan fötter: riggens kropp). **Mått (px):** färgytan x 253–751, y 91–944 (kroppen utan fötter till y 864); vid ögonen (y 365) x 264–710. **Kontur:** `cut/gelebona-faceless-kontur.json` (`kontur-bild.py`, 180 punkter, avvikelse medel 0,7 px).

```prompt
Edit this image. Replace the strawberry with ONE plump little jelly bean candy standing upright, in exactly the same size, position and drawing style. Keep the two short round stubby feet exactly the same, the same light grey background, the same flat wax-crayon fill with fine speckled paper grain and soft mottled crayon strokes, the same faint slightly darker crayon edge and the same thin clean even white sticker border all around. The jelly bean: a smooth, chubby, upright bean shape, a little taller than wide, gently rounded at the top and bottom with a soft shallow inward curve along one side, like a classic jelly bean standing on end, in warm bright red (#E5483F), one flat even colour. No leaves, no stem, no seeds, no spots, no shine, no highlight, no gloss, no 3D. The large middle of the body is empty plain red, with room for a face to be added later. No arms, no hands, no face, no eyes, no mouth, no cheeks, no clothes. No text, no shadow, no ground.
```

Sedan, utan fötter (för riggen):

```text
Edit this image. ONLY REMOVE the two feet. Close the bottom of the jelly bean body with its own smooth rounded edge and its own white sticker border. Keep everything else exactly the same: same size, same position, same shape, same colour, same crayon texture, same background.
```

Används i: Kritans ABC: J (recept 3), engelska versionen.
