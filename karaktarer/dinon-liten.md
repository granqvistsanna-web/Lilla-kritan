# Den lilla dinon

> **Ersatt i 099** (Sanna 2026-12-17) av den på fyra ben: [`rekvisita/dino-fyra.md`](../rekvisita/dino-fyra.md). Den här, på två ben, används inte i något avsnitt. Sparad.

**Art:** dinosaurie (statist) · **Favoritsak:** dinosaurie 🦕 · **Status:** ✅ Delar och rigg godkända av Sanna 2026-12-17 ("Ja, ser bra ut")

> Gjord för **099 Dinon och ägget**: tio små dinosaurier kläcks i boet, en bild i tio färger som byts i kod (som 033:s tandborstar). En **statist**: säger inget, pratar inte med Malin, bara ett litet pip, små hopp och små steg. Heter *den lilla dinon* / *de små dinosaurierna* i det som sägs. Från samma familj som lila dinon ([`dinon-disa`](dinon-disa.md)): ögon, kinder och mun sitter på nästan exakt samma ställen.
>
> **Konsten** (Google Flow, Nano Banana 3, 0 krediter, 2026-12-17, bild 1 = `dinon-disa/premium/original/disa-djup.jpg`): fyra tagningar i [`assets/karaktarer/dinon-liten/premium/original/`](../assets/karaktarer/dinon-liten/premium/original/) (`jamforelse.jpg`), **vald tagning 3** (Sanna 2026-12-17). Sedan samma bild utan ansikte (`dinon-liten-faceless-v1`) och bara kroppen utan ansikte, armar, ben och svans (`dinon-liten-body-v1`), båda image2image med tagning 3 som referens, nedskalade till 1024.
>
> **Riggen** i [`assets/karaktarer/dinon-liten/premium/`](../assets/karaktarer/dinon-liten/premium/): `verktyg/delar.py … dinon-liten --egen-kant --oron-svans` → `cut/dinon-liten-{body,arm-l,arm-r,leg-l,leg-r,tail}.png` (1024²) och `dinon-liten-rigg.json`. Vridpunkter: arm-l (206, 576), arm-r (808, 563), leg-l (432, 840), leg-r (606, 834), tail (750, 732). Svansen och benen har lång rot (`langre_rot.py`, 80 px), alla delar kant 10 px (`tunn_kant.py 10`), originalen i `cut/v1/`. `cut/dinon-liten-hel.png` är hela figuren med konstens eget ansikte, för stillbilder.
>
> **Armarna** är konstens egna små stumpar. Omritade kodarmar (`rita-lemmar.py`) provades och såg ut som pinnar rakt ut, så de togs bort. Sväng dem högst ±20°, annars syns den platta roten.
>
> **Ansiktet i kod** (mätt i tagning 3 nedskalad till 1024): ögon (418, 403) och (603, 401) rx 20 ry 28, svart `#2B1D1D` med en vit glimt uppe till höger; kinder (383, 456) och (639, 454) rx 27 ry 13 i `#F296A0`; munnen ett leende i bågen 473–550, y 451–478. Blundar: två bågar. Kinderna ritas i kod och byter inte färg med kroppen.
>
> **Provbilder:** [`rigg-prov.jpg`](../assets/karaktarer/dinon-liten/premium/rigg-prov.jpg) (vila, skutt, steg, sover) och [`tio-farger-prov.jpg`](../assets/karaktarer/dinon-liten/premium/tio-farger-prov.jpg) (färgen byts med nyansen på alla mättade pixlar; gul behöver ljusare ton än provet).

## Utseende
- Form: en liten rund knubbig klump där huvud och kropp är en form, lite högre än bred, tre–fyra runda bullar längs ryggen, en kort tjock svans nere till höger, små stumparmar och korta ben med platta runda fötter.
- Färger: turkos (`#2FB5A8`) med ljus mintgrön mage. I 099 i tio färger: turkos, gul, rosa, orange, lila, grön, blå, röd, ljusbrun och mint.
- Kännetecken: liten och rund, den stora ljusa magfläcken, de runda ryggbullarna.

## Personlighet
- Nykläckt, nyfiken och glad. Följer efter lila dinon i en rad.
- Aldrig läskig: inga tänder, inga klor, inget vass.

## Röst och repliker
- Röst: ingen (statist).
- Återkommande replik: ingen.
- Ljud: ett litet högt mjukt pip (`pip-dino-1`–`4`, saknas än; prova `fagelunge-pip`).

## Cut out-delar
```delar
round body with head, tail, left arm, right arm, left leg, right leg
```

## Prompt
```prompt
A tiny baby dinosaur, just hatched: one small round chubby blob where head and body are one shape, a little taller than wide, in bright turquoise (#2FB5A8) with a lighter mint tummy, three tiny round bumps along the back, a short stubby tail peeking out at the lower right, two tiny stubby arms and two short legs with small flat round feet, two medium black oval eyes with one tiny white shine dot each, soft pink round blush cheeks and a small happy closed smile, no teeth, no claws, nothing sharp, friendly, soft and gentle, not scary at all.
```
