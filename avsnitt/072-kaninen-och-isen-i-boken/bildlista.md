# Bildlista – Avsnitt 072 Kaninen och isen i boken (grind 2)

Bara det som är nytt. Allt annat finns, se *Uppslaget – korten* i [`manus.md`](manus.md).

| # | Vad | Hur | Hamnar i | Status |
|---|---|---|---|---|
| 1 | **Skridskorna** (kritans teckning 1, pärmens siluett, och små till ankungen) | **kod ur kaninens egna fötter** (`prov/skridsko/skridsko.py`): Flow ritade skridskorna från sidan, men kaninen står framifrån med fötterna utåt (Sanna 2026-12-04: *"skridskor need to be placed on feet"*, *"make look like skridskor and not red feet"*). Kängan är foten i röd krita utan tålinjerna, ett skaft med vita snören, vit luddig kant, mörk sula och en skena på två stolpar med krull. Följer benets vridpunkt. Kritan ritar samma par (vänster och höger känga) så att teckningen blir bilden. Flows tagningar i `grind2/original/scene-01-*` används inte | `assets/rekvisita/skridskor/`, [`rekvisita/skridskor.md`](../../rekvisita/skridskor.md), kontroll `grind2/skridsko-pa-fotterna.jpg`, `grind2/skridskor-paret.jpg` | ✅ godkända av Sanna 2026-12-04 (*"Ja, godkända"*) |
| 2 | **Kälken** (kritans teckning 2) | Flow, 4 tagningar i `grind2/original/scene-04-v1…4.jpeg`, sida vid sida i `grind2/kalke-jamforelse.jpg`. Ersätter sparken (Sanna 2026-12-04: *"is that what a sled looks like?"*, *"isnt a real sled kind of like out pulka"*, foto av en träkälke). Sparkens tagningar i `grind2/original/scene-02-*` används inte | `assets/rekvisita/kalke/`, [`rekvisita/kalke.md`](../../rekvisita/kalke.md) | ✅ tagning 3 (Sanna 2026-12-04), urklipp och kontur klara. **Struken ur avsnittet 2026-12-04** (Sanna: *"remove the släde"*); urklippet ligger kvar i `assets/rekvisita/kalke/` till ett annat avsnitt |
| 3 | Isen, glansen, spåren, ringen, snödrivan | kod | scenen | ⏳ |

Stilförlagor (bild 1 och 2): `assets/rekvisita/pulka/cut/pulka-utan-snore.png` och `assets/rekvisita/pannband/cut/pannband.png`, vinterns valda saker.

När Sanna valt: klipp ut, kant 1 % av höjden, kontur med `verktyg/kontur.py` (skridskorna: **skenan först**, sedan kängan; kälken: **medarna först**, sedan sitsen och snöret), README-raderna, kontrollbild i `grind2/`.

**Kälken mäts mot kaninen:** sitsens höjd ska passa riggens `sitter`-pose (sitta i ett fordon, `lk-figur`). Kälken skalas i kod, inte kaninen.

### Ark A – skridskorna (1:1)

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat premium wax crayon, clean bold even colour fill with a subtle fine crayon grain, soft toddler picture-book look, no dark outline, thick clean even white sticker border), not their subjects. Draw ONE pair of simple children's ice skates standing side by side, seen exactly from the side, both pointing to the RIGHT, the front one slightly overlapping the back one. Each skate is a short chunky rounded ankle boot in bold red (#E8322E) with a soft white (#F4F1EA) cuff at the top and three small white lace dots down the front, sitting on one long straight flat silver-grey (#AEB7C2) blade that sticks out a little in front and curls up in a small round curl at the front tip. The blade is clearly visible below the boot, thick and rounded, nothing sharp. Chunky, friendly proportions, about as tall as long. No face, no feet inside, no snow, no shading, no 3D, no shine, no outline. Centered with space around, plain pure solid white background, no shadow, no ground, no text.
```

### Ark B – kälken (1:1)

Prompten finns i [`rekvisita/kalke.md`](../../rekvisita/kalke.md). (Sparkens prompt, ark B första omgången, gav en stol på medar och används inte.)
