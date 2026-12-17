# Den lilla dinon (fyra ben, rund)

En nykläckt liten dinosaurie på fyra ben, som ett barn till lila dinon: stort runt huvud, klotrund kropp med mintgrön mage, runda bullar på huvudet och ryggen, korta ben och en liten svans. ✅ Godkänd av Sanna 2026-12-17 (*"Yes, use them"*), efter *"they should look like kids from main character dino"*, *"should be possible to rig"* och *"maybe a bit like the mouse, but dinos"* (musen på fyra ben, [`mus-fyra`](mus-fyra.md)).

**I 099 Dinon och ägget:** fem stycken (*"maybe we should do 5 max"*), ungefär hälften så höga som lila dinon (0,135 mot 0,26). En bild i fem färger som byts i kod: turkos `#2FB5A8`, gul `#F2CB4E`, rosa `#F28DB2`, orange `#F29A4A`, blå `#4F8FE0`. Ingen lila, bara lila dinon är lila. De kallas *den lilla dinon* och *de små dinosaurierna*, säger inget och pratar inte med Malin.

**Riggen** (allt i `assets/rekvisita/dino-fyra/`): ett dockark, `dockark.jpeg` (tagning 4 av 4 i `original/`, Google Flow, 0 krediter), med kropp, huvud och två bullar (riggens `ora-1` och `ora-2`), och en målad svans (`svans.png`). `rund-spec.json` och `python3 verktyg/djur_rund.py assets/rekvisita/dino-fyra dino` ger `cut/`, `dino-rigg.json` och `prov.jpg`. Ben ritas i skriptet; ögon, kinder och mun i scenen. Vänd åt vänster.

- `cut/dino-hel.png`: hela figuren med ansikte, för stillbilder. Ögonen (203, 391) och (460, 391).
- `cut/dino-sover.png`: hoprullad på sidan med stängda ögon (tagning 2 av 4, ✅ Sanna 2026-12-17, *"Yes, take 2"*). 1024², huvudet åt vänster, figuren x 42–981, ligger på marken vid y 959. Ansiktet är målat i bilden. Egen grundfärg för färgbytet: `#6AD6D2`. Skala ca 1,15 om den ska se lika stor ut som stående.
- **Rosa:** kinderna syns knappt mot kroppen, så ge den rosa lite mörkare kinder i scenen.
- **Färgbytet** (`farga` i 099:s `storyboard/kort.html`): nyansen räknas från konstens turkosa `#5CD3D0`. Mörka bildpunkter (ögonen) och kinderna byter inte färg.
- `prov-dalen.jpg`: den godkända bilden, alla fem i dalen.

Används i: 099 Dinon och ägget.

```prompt
Character parts sheet for a cute BABY DINOSAUR puppet that stands on all fours. Image 1 shows the baby dinosaur's colours and drawing technique: copy them exactly (bright turquoise #5CD3D0, soft wax-crayon fill with gentle shading, thin darker turquoise crayon outline, pale mint tummy, deeper turquoise back bumps, thin clean white sticker rim). Image 2 is only an example of the sheet LAYOUT: four separate parts, well apart. Plain pure white background, parts spaced well apart and not touching. Exactly four parts: 1) top left, large: the body as one chubby, almost perfectly round ball seen from the side, bright turquoise with a pale mint belly patch at the lower left, and three small soft rounded deeper turquoise bumps in a row along the upper right edge of the back, NO legs, NO tail, NO head, nothing else sticking out. 2) top right: the head alone, seen from the front: a very big, wide, soft, round baby head with chubby cheeks, a little wider at the bottom, the same bright turquoise, NO bumps, NO ears, NO eyes, NO nose, NO mouth, NO cheeks colour, completely plain empty face. 3) and 4) bottom row: two small soft rounded deeper turquoise dinosaur bumps, each like a little round dome, each with a short plain stalk at the bottom for attaching. No spikes, nothing sharp, no text, no shadow, no 3D.
```
