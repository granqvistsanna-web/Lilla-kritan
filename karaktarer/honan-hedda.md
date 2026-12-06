# Hönan Hedda

**Art:** höna · **Favoritsak:** – · **Status:** ⏳ Flow-bilden vald (Sanna 2026-12-06, *"Take 2"*), inte riggad än. Statist i 075

Heter alltid bara **"hönan"** i det som sägs. *Hedda* är bara filnamnet.

**I 075 Leoparden matar djuren i boken:** statist. Ligger platt i gräset, säger *kluck-kluck*, fälls upp, går fram och pickar korn och värper ett ägg. Ersätter `rekvisita/hona-brun` (från sidan) så att hon passar ihop med kon, grisen och lammet (Sanna 2026-12-06, *"Yes, new hen"*).

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/karaktarer/honan-hedda/original/hona-v1…4.jpeg`, bredvid kon, grisen och lammet i `original/jamforelse.jpg`. **Sanna valde nr 2** (`assets/karaktarer/honan-hedda/honan-hedda.jpeg`). Stilförlagor: `grisen-greta/premium/cut/greta-faceless.png` och `kon-kajsa/premium/cut/kajsa-faceless.png`. Bilden är redan utan ansikte. Urklippt med `egen_kant.py` och kanten med `tunn_kant.py 10`: `premium/hedda-faceless.png` (780 × 820, inte i 1024-rutan än).

## Utseende
- Form: en knubbig höna på två korta ben, sedd framifrån: en rund äggformad kropp med huvudet i samma bit, en stor gräddvit magfläck nederst, en röd kam med tre runda knölar på huvudet, två korta vingar ut från sidorna som små armar, korta gulorange ben med kraftiga fötter och en solfjäder av mörkare stjärtfjädrar som sticker ut nere till höger.
- Färger: varmt rostbrun (`#B8693F`), gräddvit mage (`#F2E3CC`), röd kam (`#D7303A`), mörkare bruna fjäderstreck (`#94512F`), gulorange ben (`#E8A93A`).
- Kännetecken: den röda kammen, vingarna och stjärtfjädrarna.

## Personlighet
- Pratsam och nyfiken. Pickar gärna, och blir stolt när hon har värpt ett ägg.

## Röst och repliker
- Röst: ingen, hönan svarar med ljud och kammen.
- Ljud: `kluck` (finns), ett mjukt *kluck-kluck*.

## Cut out-delar
Riggas med `lk-figur` som en vanlig v2-figur. Vingarna blir armar, kammen sitter i huvudets bild. Ansiktet (ögon, näbb, kinder) ritas i kod. Inget är riggat än; som statist i 075 räcker ett platt kort med ansiktet i kod och benen för att gå.

```delar
head-and-body, front wing, back wing, front leg, back leg, tail, eyes closed, beak open
```

## Prompt
```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique and body construction exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border, round egg-shaped body standing on two short legs, seen straight from the front), not their subjects. Draw ONE chubby, friendly little hen for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in warm russet brown (#B8693F) with a big pale cream tummy patch (#F2E3CC), a round head that is part of the body, a soft bright red comb with three round bumps on top of the head (#D7303A), two short stubby wings clearly separate from the body at the sides like little arms, with a few slightly darker brown feather strokes (#94512F), two short thin yellow-orange legs (#E8A93A) with small three-toed feet, and a rounded fan of three tail feathers in darker brown peeking out at one side. Round, soft and chubby, the same size and build as the pig and the cow, not a realistic bird. No face in the image: no eyes, no beak, no wattle, no smile (they are drawn in code). No clothes, no eggs, no text, no shading, no 3D, no shine. Centered, the hen with its comb fills about 80 percent of the frame height, plain pure solid white background, no shadow.
```
