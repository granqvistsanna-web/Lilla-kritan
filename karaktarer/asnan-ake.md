# Åsnan Åke

**Art:** åsna · **Favoritsak:** – · **Status:** ⏳ Flow-bilden vald (Sanna 2026-12-06), riggen klar 2026-12-23 och väntar på Sannas godkännande (visas i förhandsvisningen av Kritans ABC Å)

> **Art direction v2 (2026-12-23, för Kritans ABC Å, *Åsnan och båten*):** riggen ligger i [`assets/karaktarer/asnan-ake/premium/`](../assets/karaktarer/asnan-ake/premium/): delarna i 1024-rutan i `cut-tunn/`, vridpunkter i `ake-rigg.json`; kaninens öronkod (långa öron med efterhäng). Uttryck, poser och rörelser: [`premium/uttryck.html`](../assets/karaktarer/asnan-ake/premium/uttryck.html), samma API som de andra riggarna. Ansiktet är i kod.

Heter alltid bara **"åsnan"** i det som sägs och sjungs. *Åke* är bara filnamnet.

**I Kritans ABC: Å (recept 3):** kompisen, ord 1 ([`produktion/youtube/alfabet/abc-aa-recept-3/`](../produktion/youtube/alfabet/abc-aa-recept-3/manus.md)).

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/karaktarer/asnan-ake/original/asnan-ake-1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. **Sanna valde nr 3** (`assets/karaktarer/asnan-ake/asnan-ake.jpeg`). Stilreferenser: `assets/karaktarer/kaninen-kanel/kanel-faceless.png` och Pims ansiktslösa bild. Bilden är redan utan ansikte.

## Utseende
- Form: en knubbig åsna på två korta ben, sedd framifrån: en rund äggformad kropp med huvudet i samma bit, en bred gräddvit mulfläck nederst i ansiktet, två långa upprätta öron med mörkare spets, en liten mörkgrå lugg mellan öronen, korta armar ut från sidorna, korta ben med små mörka hovar och en tunn svans med tofs som sticker ut nere till höger.
- Färger: mjukt varmgrå (`#A39E9A`), gräddvit mage och mulfläck (`#EFE6D8`), rosa insida i öronen (`#E9B8B0`), mörkgrå lugg och svanstofs (`#6E6763`).
- Kännetecken: de långa öronen med rosa insida, luggen och svanstofsen.

## Personlighet
- Snäll och omtänksam. Blir ledsen när leksaksbåten glider ut på dammen och glad när åran ror tillbaka den. Hoppar gärna.

## Röst och repliker
- Röst: ingen, åsnan svarar med ljud, öron och ansikte.
- Ljud: ett mjukt, glatt *i-a* (inget skri), Openverse först.

## Cut out-delar
Riggas med `lk-figur` **som kaninen** `kaninen-kanel`: samma delar och samma öronkod (långa öron med efterhäng, lång rot i egen färg med `langre_rot.py`). Luggen sitter i huvudets bild och är ingen egen del. Mulfläcken lyfts ut som egen yta. Ansiktet (ögon, näsborrar, mun) i kod. Så blev riggen också byggd (2026-12-23).

```delar
head-and-body, front ear, back ear, front arm, back arm, front leg, back leg, tail, muzzle patch, eyes closed, mouth open
```

## Prompt
```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little donkey for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in soft warm grey (#A39E9A) with a big pale cream tummy patch (#EFE6D8), a round head that is part of the body with a wide, soft, pale cream muzzle area at the bottom of the face, two long upright ears with a slightly darker grey tip and a soft pink inside (#E9B8B0), a small tuft of darker grey hair (#6E6763) between the ears, two short stubby arms clearly separate from the body at the sides, two short legs with small dark rounded hooves, and a thin tail with a dark tuft peeking out at one side. Round, soft and chubby, not a long horse face. No face in the image (the eyes, nostrils and smile are drawn in code). No saddle, no clothes, no text, no shading, no 3D, no shine. Centered, the donkey with its ears fills about 80 percent of the frame height, plain pure solid white background, no shadow.
```
