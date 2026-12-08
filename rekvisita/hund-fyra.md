# Hunden (fyra ben, rund)

En liten, knubbig gårdshund på fyra korta ben, byggd som kon och grisen i 075: en rund kropp med ett stort huvud framme till vänster, vänt rakt mot oss. Pälsen är varmt sandbrun. Bröstet har en stor gräddvit lapp, och nosen ett gräddvitt skägg, båda med några mjuka uddar. Hunden har en stor blank svart nos, två långa hängöron som sitter framför huvudet vid dess övre hörn, en yvig svans som pekar uppåt och runda gräddvita tassar. Det är ett vanligt djur på fyra ben, inte en figur på två. Ben, tassar, ögon, kinder och mun görs i kod, och bilden har inga målade ögon eller mun. Formerna är släta och platta med svag kritkant, och klistermärkeskanten är tunn och vit.

**I 076 Leoparden hälsar på djuren i boken:** hunden i hundkojan, som kikar ut, kliver fram och skäller ([`avsnitt/076-leoparden-halsar-pa-djuren-i-boken/`](../avsnitt/076-leoparden-halsar-pa-djuren-i-boken/)). Sanna 2026-12-08: två referensbilder på en raggig papperhund, sedan *"a bit more minimal"*, *"connect ears better"* och *"round cream paws like the ref"*. Rörelseprovet ligger i `grind2/djur-kod/hund.html`, vy 5.

**Riggen (`assets/rekvisita/hund-fyra/`):** samma format som åsnan (`hund-rigg.json`, 1024-rutor i `cut/`), så att `boken.js` läser den som de andra djuren. Tre Flow-delar: kroppen, huvudet med öronen fast och svansen. Öronen ligger framför huvudet, så de bakas in i huvudet med egen vit kant och en svag papperskugga. De följer huvudet och riggas inte, eftersom `boken.js` ritar riggade öron bakom huvudet. Benen ritas av `verktyg/kodben.py` (`kodben.json`), och sedan läggs de runda tassarna på. Ögon, kinder och mun står i riggen (`oga`, `kinder`, `mun`) och ritas i kod.
- Bygg (D = `avsnitt/076-leoparden-halsar-pa-djuren-i-boken/grind2/djur-kod/hund-flow3`):
  1. `python3 assets/rekvisita/hund-fyra/bygg-rigg.py assets/rekvisita/hund-fyra $D`
  2. `python3 verktyg/tunn_kant.py 10 assets/rekvisita/hund-fyra/cut/hund-{body,huvud,svans}.png`
  3. `python3 assets/rekvisita/hund-fyra/bygg-rigg.py assets/rekvisita/hund-fyra $D --oron`
  4. `python3 verktyg/kodben.py assets/rekvisita/hund-fyra hund`
  5. `python3 assets/rekvisita/hund-fyra/bygg-rigg.py assets/rekvisita/hund-fyra $D --tassar`
  6. `python3 assets/rekvisita/hund-fyra/prov.py assets/rekvisita/hund-fyra`

  Kodbens eget provark stoppar, eftersom hunden inte har någon tagning. `prov.py` gör `prov.jpg` i stället, med vila och två steg där diagonala benpar lyfts.
- Platserna är vy 5:s, räknade till riggen med (scen − (48, −25)) × 2,9. Huvudet har skala 0,95 runt (150, 150) i scenen.
- Lager bakifrån: svans, ben-1, ben-3, ben-2, ben-4, kropp, huvud.
  - ben-1 är bakre bortre, ben-2 bakre närmre, ben-3 främre bortre och ben-4 främre närmre.
  - De bortre benen är mörkade (0,88).
- Vridpunkter: huvudet (342, 647) vid halsen, svansen (806, 531) vid roten, benen vid foten (de lyfts men svänger inte).
- Ansiktet: ögon `[[227, 491, 23], [365, 491, 23]]`, mun `[296, 618, 62]`, kinder `[[194, 563, 27], [398, 563, 27]]`, färg `#EFA3A8`.
- Höjd i boken: 0,16, strax under katten (0,19) och över kattungarna (0,11). Sanna 2026-12-08: *"dog should be much smaller"*, förut 0,22. Höjden står i `DJUR.hund` i 076:s `storyboard/uppslaget.js`. Riggen är provad med `djurRigg` ur 075:s `boken.js`.

**Bild (2026-12-08, Google Flow, Nano Banana 2.1, 0 krediter):** dockarket är variant 1 av 2 i tredje omgången (`dockark.jpeg`). Det gjordes med den raggiga varianten ur andra omgången som referens (`grind2/djur-kod/hund-flow2/dockark.jpeg`), och den gjordes i sin tur med första dockarket (`hund-flow/`) som referens. Sannas egna referensbilder skickades inte till Flow, eftersom deras drag beskrevs i texten. Delarna är urklippta utan Flows vita kant, som läggs på igen med `tunn_kant.py`. Öronens skaft är bortklippta, och kroppens tofs bak togs bort redan i Flow.

Andra omgången (den raggiga hunden, med första dockarket som referens):

```prompt
Character parts sheet for a very cute shaggy cartoon puppy dog puppet for a toddler picture book. Image 1 shows the layout and construction of the parts sheet; keep that layout but make the dog shaggier and cuter as described. Style: premium soft wax crayon, clean even flat colour fill with a subtle fine crayon grain, thin soft darker crayon outline, layered paper cut-out feel, each part a separate sticker with a thin even white sticker rim, plain pure white background, no shadows, parts spaced well apart and not touching. Exactly five parts: 1) left, large: the dog's body as one soft round ball, warm sandy tan (#C9965E), with a big shaggy pale cream chest bib (#EED3A6) at the front left whose edges are cut in soft jagged tufts like fur, and a small shaggy cream tuft at the back belly, NO legs, NO tail, NO head, NO neck. 2) top right: the head alone seen straight from the front, a soft round tan puppy head, a wide pale cream muzzle low on the face whose lower edge is cut in soft shaggy tufts like a little beard, and a big round glossy black nose at the top of the muzzle with a small white shine, NO ears, NO eyes, NO mouth, NO cheeks. 3) and 4): two long soft floppy hanging dog ears, the same sandy tan with a slightly darker outline, long rounded shapes wider at the bottom, each with a long plain tan stalk at the top for attaching. 5): a fluffy feathered dog tail, tan, curving upward, with soft jagged tufts along its outer edge, and a long plain tan stalk at the base for attaching. Simple chunky toy-like shapes, nothing else in the picture.
```

Tredje omgången (dockarket som används, med den raggiga hunden som referens):

```delar
Make this exact character parts sheet MORE MINIMAL and simpler, same layout, same five parts, same positions and colours. Smooth clean flat shapes with no inner fur lines and no hair strokes at all. The cream chest bib on the body keeps only three or four big soft rounded zigzag points along its edge, nothing more. The cream beard on the head keeps only three or four big soft points along its lower edge, and the muzzle is a simple clean shape. Remove the small cream tuft at the back of the body, the body is one smooth round ball. The ears are smooth long rounded shapes with clean edges, no jagged fur, each still with its plain stalk at the top. The tail is a simple smooth curved plume with just two or three big soft points, still with its plain stalk at the base. Keep the big round glossy black nose. Premium soft wax crayon, clean even flat colour fill with a subtle fine crayon grain, thin soft darker outline, thin even white sticker rim, plain pure white background, no shadows, parts not touching. NO eyes, NO mouth, NO legs.
```

Används i: 076 Leoparden hälsar på djuren i boken.
