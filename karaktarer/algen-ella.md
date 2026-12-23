# Älgen Ella

**Art:** älg · **Favoritsak:** – · **Status:** ⏳ Flow-bilden vald (Sanna 2026-12-06), riggen klar 2026-12-23 och väntar på Sannas godkännande (visas i förhandsvisningen av Kritans ABC Ä)

> **Art direction v2 (2026-12-23, för Kritans ABC Ä, *Älgen och rutschkanan*):** riggen ligger i [`assets/karaktarer/algen-ella/premium/`](../assets/karaktarer/algen-ella/premium/): delarna i 1024-rutan i `cut-tunn/`, vridpunkter i `ella-rigg.json`; hornen är egna delar (`ella-horn-l`, `-r`), öronen har efterhäng. Fötterna står på 919. Uttryck, poser och rörelser: [`premium/uttryck.html`](../assets/karaktarer/algen-ella/premium/uttryck.html), samma API som de andra riggarna. Ansiktet är i kod.

Heter alltid bara **"älgen"** i det som sägs och sjungs. *Ella* är bara filnamnet.

**I Kritans ABC: Ä (recept 3):** kompisen, ord 1 ([`produktion/youtube/alfabet/abc-ae-recept-3/`](../produktion/youtube/alfabet/abc-ae-recept-3/manus.md)).

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/karaktarer/algen-ella/original/algen-ella-1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. **Sanna valde nr 2** (`assets/karaktarer/algen-ella/algen-ella.jpeg`). Stilreferenser: `assets/karaktarer/hunden-hugo/hunden-hugo-faceless.png` och `assets/karaktarer/kaninen-kanel/kanel-faceless.png`. Bilden är redan utan ansikte.

## Utseende
- Form: en knubbig älg på två korta ben, sedd framifrån: en rund äggformad kropp med huvudet i samma bit, en stor rundad ljus mulfläck, två små runda öron på sidorna, två små mjuka horn upptill som vantar med tre runda knölar (inga spetsar), korta armar med mörka spetsar och korta ben med små mörka hovar.
- Färger: varmt chokladbrun (`#8A5E3F`), ljust beige mage och mule (`#E8D2B0`), gräddvita horn (`#EFE2C4`).
- Kännetecken: de mjuka, vantformade hornen och den stora ljusa mulen.

## Personlighet
- Glad och ivrig. Vill åka rutschkana men är för stor, och jublar när ägget och äpplet åker (ny handling godkänd av Sanna 2026-12-06).

## Röst och repliker
- Röst: ingen, älgen svarar med ljud, öron och ansikte.
- Ljud: ett djupt, mjukt brummande *mmh* och glada fnysningar (inget bölande), Openverse först.

## Cut out-delar
Riggas med `lk-figur` **som hunden** `hunden-hugo` och björnen: kroppen med huvudet, två små öron med efterhäng, armar, ben, mulfläcken som egen yta. **Hornen sitter i huvudets bild** och är ingen egen del: de behöver ingen led, kan inte svänga in i något och följer huvudet när det lutar. Ansiktet i kod. I den färdiga riggen (2026-12-23) ligger hornen som egna delar.

```delar
head-and-body with antlers, front ear, back ear, front arm, back arm, front leg, back leg, muzzle patch, eyes closed, mouth open
```

## Prompt
```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little moose for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in warm chocolate brown (#8A5E3F) with a big pale tan tummy patch (#E8D2B0), a round head that is part of the body with a big, soft, rounded pale tan muzzle at the bottom of the face, two small rounded ears at the sides of the head, and on top two small, soft, rounded antlers in light cream (#EFE2C4), each like a little mitten with three short round bumps, no sharp points. Two short stubby arms clearly separate from the body at the sides, two short legs with small dark rounded hooves. Round, soft and chubby, gentle and cute, not big or fierce. No face in the image (the eyes, nostrils and smile are drawn in code). No clothes, no text, no shading, no 3D, no shine. Centered, the moose with its antlers fills about 80 percent of the frame height, plain pure solid white background, no shadow.
```
