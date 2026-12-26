# Skridskorna

**Byggda i kod ur kaninens egna fötter (Sanna 2026-12-04, 072: *"skridskor need to be placed on feet"*, *"make look like skridskor and not red feet"*, *"Ja, godkända"*).** Kaninen står framifrån med fötterna utåt åt var sitt håll, så skridskor ritade från sidan går inte att sätta på. Varje känga är riggens fot (`assets/karaktarer/kaninen-kanel/premium/cut-tunn/kanel-leg-*.png`) i ett stycke med ett kort skaft: röd krita (`#D23A2E`, kant `#96241E`) utan tålinjerna, en ljusare tåhätta, en mörk sula (`#781E1A`), vita snören i kryss uppför skaftet, en vit luddig kant överst och en grå skena (`#ACB6C4`, kant `#707A8A`) på två stolpar med en krull vid tån. Vit klistermärkeskant som riggens.

**Koden:** `avsnitt/072-kaninen-och-isen-i-boken/prov/skridsko/skridsko.py` (kör den igen om riggens fötter ändras).

**Urklippen:**
- `cut/skridsko-l.png`, `cut/skridsko-r.png`: i riggens 1024-ruta, samma vridpunkter som benen (`leg-l` 435, 839 och `leg-r` 601, 835). De läggs i benens lager och vrids med dem, så de sitter kvar när kaninen glider, halkar eller lyfter en fot. Toppen göms under kroppen som benen.
- `cut/skridskor.png` (595 × 217): paret bredvid varandra, det kritan ritar och pärmens siluett i 072. Teckningen blir samma bild som skridskorna på fötterna.
- `cut/skridsko-l-kontur.json`, `cut/skridsko-r-kontur.json`: kritans konturer (`kontur.py --krymp 9`), en per känga. Kritan ritar **skenan först**, sedan kängan; detaljstrecken (skenan, snörena, kanten) läggs till när scenen byggs.

**Små skridskor till ankungen (072):** samma skena under ankungens fötter, skalad, i kod.

Används i: 072 Kaninen och isen i boken.

**Flow-bilderna (inte använda):** fyra tagningar i `original/scene-01-v1…4.jpeg` (2026-12-04, Nano Banana Pro, 0 krediter, bild 1 = `pulka/cut/pulka-utan-snore.png`, bild 2 = `pannband/cut/pannband.png`). De ritade paret från sidan, båda åt höger, och passar inte kaninens fötter.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain, soft toddler picture-book look, no dark outline, thick clean even white sticker border), not their subjects. Draw ONE pair of simple children's ice skates standing side by side, seen exactly from the side, both pointing to the RIGHT, the front one slightly overlapping the back one. Each skate is a short chunky rounded ankle boot in bold red (#E8322E) with a soft white (#F4F1EA) cuff at the top and three small white lace dots down the front, sitting on one long straight flat silver-grey (#AEB7C2) blade that sticks out a little in front and curls up in a small round curl at the front tip. The blade is clearly visible below the boot, thick and rounded, nothing sharp. Chunky, friendly proportions, about as tall as long. No face, no feet inside, no snow, no shading, no 3D, no shine, no outline. Centered with space around, plain pure solid white background, no shadow, no ground, no text.
```

**Lila skridsko, från sidan (2026-12-26):** en känga som pekar åt vänster, med luddig gräddvit kant och en grå skena. ABC väska P (saken som börjar på S). Älgen åker åt vänster i sidled, och båda klövarna har samma bild. `assets/rekvisita/skridskor/original/skridsko-lila.jpeg` (Google Flow, Nano Banana, 0 krediter, tagning 1 av 2, stilreferenser `assets/rekvisita/kudde/kudde-v2.jpeg` och `assets/rekvisita/bank/original/bank-2-2k.jpeg`). Claude valde tagningen (Sanna 2026-12-26: *"dont ask me for approvasl just go"*), hon har inte sett den än. Urklipp: `cut/skridsko-lila.png` (1627 × 1461, vit kant 1,8 %).

```prompt
Images 1 and 2 are STYLE references only: copy their premium toddler picture-book look exactly (neat, controlled soft wax crayon with fine crayon hatching and a little soft depth, bold colours, NO dark outlines, and a clean, even, smooth white sticker border all around the whole silhouette like a die-cut vinyl sticker), not their subjects. Draw ONE single children's ice skate for a toddler picture book, seen exactly from the side and pointing to the LEFT: a short, chunky, rounded ankle boot in warm lilac purple (#8E6BC4) with a thick fluffy cream cuff (#FFF4E2) at the top and two simple cream lace crosses, standing on one long thick rounded silver-grey blade (#A9B4C2) on two short posts, the blade curling up in a small round curl at the toe. The open gap between the boot and the blade is clearly visible. Friendly, nothing sharp. Very simple shapes for 2-year-olds, few details. Only one skate, no foot, no snow, no ice, no face, no text. Centered with space around, pure solid white background, no shadow.
```
