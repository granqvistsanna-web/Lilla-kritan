# Dinon Rosie

**Art:** dinosaurie (långhalsad unge, på fyra ben, 3D) · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ 3D-modell och rigg från DA-1 (2026-12-19/20); DA-2-provet i `produktion/da2/enkel-scen/` (dino5, IK-gång, hundgång och hundspring) väntar på Sannas val

**Namn i det som sägs: Rosa** (Sanna 2026-12-25: *"kalla dom rosa och lilla istället"*, *"vi kör på deskriptiva namn"*). Från Dinoland 7 säger Malin *Rosa*; i avsnitt 1–6 heter hon *rosa dinon* (*dinon* när hon är ensam). **Rosie** (Sanna 2026-12-20) är bara filnamnet och sägs aldrig; det föreslogs som sagt namn 25/12 och byttes samma dag. Se [`format/dinoland.md`](../format/dinoland.md).

> Den rosa 3D-dinon, hjälten i DA-1-proven (`mat-i-tradet.mp4`, `da1-dino-gang.mp4`) och nu huvudfiguren i **DA-2**, som börjar med ett riggprov av henne (Sanna 2026-12-20). Hon är inte [`dinon-tuta`](dinon-tuta.md) (det rosa ägget på två ben) och inte 2D-pappersdockan i `assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/`, även om hon är gjord efter den.
>
> **Modellen** ligger i [`produktion/meshy-prov/da1-dino/`](../produktion/meshy-prov/da1-dino/) och är gjord enligt [`format/3d-dinor.md`](../format/3d-dinor.md): Meshy-modell (Flow-tagning 4 som referens), toonljus i 3 steg, kritkontur som inverterat skal och 2D-ansikte ovanpå.
> - `dino.glb`: modellen. **`dino5-rigg.glb` gäller** (i bruk sedan 20/12, Sanna: *"Yes, switch to dino5"*): dino3 + lagad mage (dino4) + lagade knän och hasor. `dino3-rigg.glb` gav veck i gången. `dino6-rigg.glb` i `prov-rigg/` är ett förslag. Konturen skjuts 0,03 bakåt (konturdjup), annars spricker den fram i vecken.
> - `dino-tex-utan-ogon.jpg`: texturen med Meshys målade ögon bortmålade, så att bara 2D-ögonen syns.
> - `ansikte.json`: ögon, kinder, mun, näsborrar och prickar i benens eget rum (ögonen på `head`, kinder och nos på `head_02`).
> - `prov-rigg/README.md`: hur långt varje ben kan vridas (halsen ±30°, svansen ±20° per ben, skallens ben vrids inte, inget kamben). Arken för Sanna i `prov-rigg/oversikt/`.
> - **Meshy-task:** riggen `01a29006-d061-75d7-989a-e49c6904892c` (19/12 21:38, blev `dino2-rigg.glb`, som dino3–5 bygger på). Inte `01a2902d-…`, som är mammans rigg. Dog-Run (action 1106) på Rosies rigg: `01a2949a-5a7a-713d-a1dd-e21a7d965489` (3 krediter, 20/12).
> - `meshy-gang/`: hundgången (1,3 s per cykel). Poser i `prov-poser/`, uttryck i `prov-uttryck/`.

## Utseende
- Form: liten långhalsad dino på fyra korta, tjocka ben, rund kropp, kort svans, runt huvud fram på halsen, en rad små rundade kammar längs nacke och rygg.
- Färger (mätta ur `stills/0.jpg`): rosa (`#FF8DA6`) med ljus persikofärgad mage och hals (`#EBC8B5`), kammarna och prickarna djupare rosa (`#D03964`).
- Kännetecken: rosa och liten, ögonen fram nära nosen och nära varandra, ett litet leende.

## Personlighet
- Nyfiken och glad, tittar på allt.
- Aldrig läskig: inga tänder, inga klor, inget vasst.

## Röst och repliker
- Röst: inga ord, små ljusa läten.
- Återkommande replik: –
- Ljud: `da1-dino-effekter.wav` från DA-1-provet.

## Cut out-delar
3D-modell: inga urklipp. Benen i Meshys rigg (32 ben) i stället.

```delar
head, neck, body, tail, front left leg, front right leg, back left leg, back right leg
```

## Prompt
```prompt
A smooth matte vinyl toy of a small cute pink long-necked baby dinosaur, three-quarter side view, standing on all four short sturdy legs with small gaps between them: round chubby body, short tail, a round head at the front of the neck, a row of small soft rounded deeper pink bumps along the neck and back, a pale peach belly and throat, a few deeper pink spots on the back. The head is completely blank and smooth: no eyes, no mouth, no nostrils. Flat colours, soft even studio light, plain white background, no props, no text, whole toy in frame. Cute, soft and gentle, nothing sharp, not scary at all.
```
