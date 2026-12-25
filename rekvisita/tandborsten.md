# Tandborsten

En tjock, barnslig tandborste sedd rakt från sidan, liggande: ett långt, rundat skaft i klar turkos (`#2FB5A8`) som blir lite bredare mot högra änden, en smal hals och till vänster ett litet huvud med ett kompakt block av borst, vita med ljust himmelsblå topp (`#BFE3F2`). Ren fyllning med svagt kritkorn och vit klistermärkeskant. Turkos så att den syns mot kattens svarta päls.

**I 025:** kritan ritar den (den första saken). Katten håller den vid skaftets ände i handens spets, som tvålen i 020. Tandkrämen och skummet ritas i kod. Den vänds aldrig.

**Storlek i bild:** skaftet ca 220 px i riggens ruta (se `avsnitt/025-katten-borstar-tanderna/plan.md`). Skalan sätts i scenen.

Används i: 025 Katten borstar tänderna, 055 Räven borstar tänderna.

**Bilder (2026-11-11, Google Flow, Nano Banana 2.1, 0 krediter, stilreferens pallen och badbåten):** fyra tagningar i `assets/rekvisita/tandborsten/original/tandborsten-1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. Vald nr 3 (Sanna). Kopierad till `assets/rekvisita/tandborsten/tandborsten.jpeg` och utklippt med `verktyg/egen_kant.py` till `cut/tandborsten.png` (877×238). Den vita kanten är kvar i klippet.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE chunky toddler toothbrush seen exactly from the side, lying horizontally, very simple and childish: a long, thick, softly rounded handle in bright turquoise (#2FB5A8) that is a little wider towards the right end, a short slim neck, and on the left end a small head with one neat chunky block of soft bristles standing straight up, the bristles in white with a pale sky blue top (#BFE3F2). Bold and simple like a toy, about five times as long as it is tall. No toothpaste, no water, no text, no logo, no face, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around the whole toothbrush. Centered with space around, plain pure solid white background, no shadow, no ground, no text.
```

- 2026-11-11: kanten tunnad till ca 1 % (tunn_kant 6). Borsten färgades först ljust blågrå (#E2E9EE) så att den inte äts upp som kant. Före: `original/tandborsten-cut-tjock-kant.png`.
- 2026-12-25: **tre färger** till 113 Borsta tänderna i två minuter (Sanna: "diffrent color for each animal tooth brush"). `cut/tandborsten-korall.png` (`#F07A5F`, zebran) och `cut/tandborsten-gul.png` (`#FFC83D`, alligatorn) är `cut/tandborsten.png` med skaftets turkos (nyans 158–193°) bytt mot den nya färgen, mättnad och ljushet skalade så att kritkornet är kvar; borsten och den vita kanten är orörda. Lejonet har den turkosa. I Rust-riggarna väljs bilden med posens `borstBild` (`delar::borste`).
