# Ödlan

**Art:** ödla · **Favoritsak:** – · **Status:** 🟡 Bilden vald av Sanna 2026-12-23 (nr 6 av åtta), riggen väntar på hennes godkännande i förhandsvisningen av Kritans ABC Ö

Heter alltid bara **"ödlan"** i det som sägs och sjungs. Ersätter [`odlan-orjan`](odlan-orjan.md), som stod på två ben (Sanna 2026-12-23: *"make this ödla character look more like a lizard"*).

## Utseende
- Form: en liten knubbig ödla **från sidan, vänd åt höger**: lång kropp på fyra korta ben, ett stort mjukt huvud med rundad nos, runda tår och en lång svans som slutar i en krok uppåt.
- Färger: lövgrön, smörgul mage och strupe, mörkare gröna prickar längs ryggen.
- Kännetecken: svansen med kroken och den gula strupen.

## Personlighet
- Lekfull och nyfiken. Leker att golvet är havet och hoppar upp på ön.

## Röst och repliker
- Röst: ingen, ödlan svarar med svansen, huvudet och ett litet nöjt *hm-hm*.

## Cut out-delar
Riggad med `lk-figur` **som taxen**, [`assets/karaktarer/odlan/premium/uttryck.html`](../assets/karaktarer/odlan/premium/uttryck.html) (`?ark=poser`, `?rorelse=…`, `?film=1`):
- **En bild i ett nät:** `cut/odlan-hel.png` (`skript/hel.py`: friläggning, ljusare kontur, vit kant 11 px). Huvudet böjs i halsen, svansen från roten och utåt, benen i höften i diagonala par.
- **Ansiktet i kod:** ögat (838, 322), kinden (772, 378), näsborren och munnen längs gränsen mellan grönt och gult (892, 424).
- **Inga armar:** den vinkar aldrig utan viftar på svansen och nickar. `FOTTER` 812, ca 940 px lång i 1024-rutan.
- **Vänder sig aldrig:** det den tittar på ska stå till höger om den.

```delar
body with head, tail, four legs, eyes closed, mouth open
```

**Bild (2026-12-23, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** åtta förslag i `assets/karaktarer/odlan-orjan/original/fyra-ben/`. Sanna valde nr 6. Sedan rundare tår i `rundare-tar/`, tagning 1.

## Prompt
```prompt
Images 1 and 2 are STYLE and COLOUR references only: copy the drawing technique exactly (flat, even wax-crayon fill with fine speckled paper grain, only a faint slightly darker crayon edge, no dark outline, clean white sticker border), and take the leaf green and buttery yellow from image 2, not their subjects or body shapes. Draw ONE cute, chubby little gecko-like lizard, clearly a lizard and not a frog or a dinosaur, standing on its four legs, seen exactly from the side, FACING RIGHT, very simple like a toddler picture-book drawing: the front of the body lifted so the head is held high and curious, a rather big, soft, elongated head with a rounded snout, a long smooth body in fresh leaf green (#6FAF55), a pale buttery yellow belly and throat (#F4E3A1), four short sturdy legs, each foot a simple soft rounded paw with three short, wide, round toes like little beans, all four legs clearly separate from each other, and a long tail that tapers to a thin tip and ends in a loose curl behind it on the left. A few round darker green spots along the back and tail. Round and gentle, about twice as long as it is tall. NO eyes, no mouth, no face details (the face is drawn in code), no tongue, no spikes, no scales, no crest, no clothes, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, whole tail in frame, plain pure solid white background, no shadow.
```
