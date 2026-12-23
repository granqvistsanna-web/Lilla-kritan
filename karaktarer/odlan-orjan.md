# Ödlan Örjan

> **Ersatt 2026-12-23 av [`odlan`](odlan.md)** på fyra ben, efter Sannas feedback att den inte såg ut som en ödla. Används inte längre.

**Art:** ödla · **Favoritsak:** – · **Status:** ⏳ Flow-bilden vald (Sanna 2026-12-06), riggen klar 2026-12-23 och väntar på Sannas godkännande (visas i förhandsvisningen av Kritans ABC Ö)

> **Art direction v2 (2026-12-23, för Kritans ABC Ö, *Golvet är havet*):** riggen ligger i [`assets/karaktarer/odlan-orjan/premium/`](../assets/karaktarer/odlan-orjan/premium/): delarna i 1024-rutan i `cut-tunn/`, vridpunkter i `orjan-rigg.json`; den stora svansen till höger viftar några grader. Fötterna står på 921. Uttryck, poser och rörelser: [`premium/uttryck.html`](../assets/karaktarer/odlan-orjan/premium/uttryck.html), samma API som de andra riggarna. Ansiktet är i kod.

Heter alltid bara **"ödlan"** i det som sägs och sjungs. *Örjan* är bara filnamnet.

**I Kritans ABC: Ö (recept 3):** kompisen, ord 1 ([`produktion/youtube/alfabet/abc-oe-recept-3/`](../produktion/youtube/alfabet/abc-oe-recept-3/manus.md)).

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/karaktarer/odlan-orjan/original/odlan-orjan-1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. **Sanna valde nr 3** (`assets/karaktarer/odlan-orjan/odlan-orjan.jpeg`). Stilreferenser: `assets/karaktarer/grodan-gurra/` (Gurras ansiktslösa bild) och `assets/karaktarer/kaninen-kanel/kanel-faceless.png`. Bilden är redan utan ansikte.

## Utseende
- Form: en knubbig ödla på två korta ben, sedd framifrån: en rund kropp med ett stort runt huvud i samma bit och en mjukt rundad nos, några mörkare gröna prickar på axlarna, korta armar ut från sidorna, korta ben med runda fötter och en lång, tjock svans som böjer sig ut åt höger och vilar på marken.
- Färger: friskt lövgrön (`#5DB04F`), smörgul mage (`#F4E3A1`), mörkare gröna prickar.
- Kännetecken: den långa svansen åt höger och den gula magen.

## Personlighet
- Lekfull och glad. Leker att golvet är havet och hoppar upp på ön (ny handling godkänd av Sanna 2026-12-06).

## Röst och repliker
- Röst: ingen, ödlan svarar med ljud, öron och ansikte.
- Ljud: ett litet nöjt *hm-hm* och tassande fötter (inget väsande), Openverse först.

## Cut out-delar
Riggas med `lk-figur` **som grodan** `grodan-gurra` (kroppen med huvudet, armar, ben) och med **kaninens svanskod** för den långa svansen (en del, lång rot längs sin axel, `langre_rot.py --axel`, högst ±4°). Inga öron och inga horn. Ansiktet i kod. Så blev riggen också byggd (2026-12-23).

```delar
head-and-body, front arm, back arm, front leg, back leg, long tail, eyes closed, mouth open
```

## Prompt
```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little lizard for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in fresh leaf green (#5DB04F) with a big pale buttery yellow tummy patch (#F4E3A1), a big round head that is part of the body with a softly rounded snout, a few round slightly darker green spots on the shoulders, two short stubby arms clearly separate from the body at the sides, two short legs with rounded feet, and a long, thick, softly tapering tail curving out to the right side and resting on the ground. Round, soft and chubby, no spikes, no scales, no tongue. No face in the image (the eyes, nostrils and smile are drawn in code). No clothes, no text, no shading, no 3D, no shine. Centered, the lizard fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```
