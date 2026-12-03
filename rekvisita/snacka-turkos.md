# Turkosa snäckan

En rund kammussla sedd rakt framifrån i 070:s turkos: en solfjäder med sex mjuka åsar, vågig överkant och två små öron nere vid låset. Klart turkos (`#33CBBC`) med ljusare spetsar (`#7FE0D6`) och mörkare turkosa linjer (`#1D9A8E`) mellan åsarna, samma kritstil och lika mörk kantlinje som 070:s fisk och manet. Ingen glans, inget ansikte. Samma form som den persikofärgade [snäckan](snacka.md) i 028.

**I 070 (storyboard v3):** kommer ut ur den stora bubblan på "En snäcka!" och dalar ner på sanden bredvid sjöstjärnan (bild 20), simmar med i sista refrängen och blir ett klistermärke i samlingen (35).

**Bilder (2026-12-03, Google Flow, Nano Banana 2.1, 1:1, 0 krediter):** två tagningar i `assets/rekvisita/snacka-turkos/original/snacka-turkos-1/2.jpeg`, sida vid sida i `original/jamforelse.jpg`. Tagning 1 vald av Claude (ritad vit kant och mer kritkorn, närmast fisken); byt om Sanna vill ha nr 2. Referenser: 070:s fisk (`avsnitt/070-turkosa-ubaten/scener/lager/saker/fisk.png`, stil och färg) och `assets/rekvisita/snacka/cut/snacka.png` (form). Provbild mot revet med fisken och maneten: `original/prov-revet.jpg`.

**Urklippet `cut/snacka-turkos.png`:** 997 × 903 px, `egen_kant.py` och sedan `tunn_kant.py 15`. Kanten är räknad för ca 400 px höjd i bild (070-scenerna bakar in kanten, ingen `kant.js`): 15 × 400/857 ≈ 7 px = 3 px + 1 %. Visas den mycket mindre eller större, gör en egen kopia med `tunn_kant.py N`, N = (3 + 0,01 × höjden i bild) × 857 / höjden i bild.

Används i: 070 Turkosa sången (v3).

```prompt
Image 1 is a STYLE reference only: copy its flat wax-crayon technique EXACTLY (one even crayon fill with fine paper grain and soft scratchy crayon strokes, no 3D shading, only a faint slightly darker crayon edge, no dark outline), its clear bright turquoise colours and its clean even white sticker border. Not its subject. Image 2 is the DESIGN reference: the same simple shell shape. Draw ONE small simple toddler-cartoon seashell: a round scallop shell seen straight from the FRONT, completely flat, no perspective, a soft fan shape with five or six gentle rounded ribs radiating from a small two-eared hinge at the bottom, a wavy scalloped top edge. The whole shell is a clear bright TURQUOISE (#33CBBC), the rib tips a little lighter (#7FE0D6) and soft slightly darker turquoise (#1D9A8E) crayon lines between the ribs. Simple, bold, chunky, clean and cute, premium toddler picture-book look. No face, no eyes, no shine, no pearl, no sand, no water, no bubbles, no text. Centered, the shell fills about 70 percent of the frame, pure solid white background, no shadow.
```
