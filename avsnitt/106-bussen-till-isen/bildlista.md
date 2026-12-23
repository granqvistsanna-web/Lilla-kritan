# Bildlista – Avsnitt 106 Bussen till Nordpolen

Det fasta (planeten, bussen, fönstret, kritan, kritövergången, rullgardinen, muggen, prenumerera) finns i 104. Rekvisita görs tillsammans med Sanna; fråga före krediter. Djuren görs efter [`djurdocka-profil.md`](../../format/djurdocka-profil.md), förlagan godkänns före dockarket.

| # | Typ | Vad | Finns? | Klar |
|---|---|---|---|---|
| 1 | Intro | platsen *isen* | ✅ `PLATS=isen` i `nalle-flow/intro/` (22/12): bussen kör över Nordpolen till havsisen, isberget poppar på ta-da:t. Renderat: `nalle-flow/film/intro-isen.mp4` (inte i git), väntar på Sanna | ☐ |
| 2 | Lager | himmel, snökullar, öppet vatten med iskant, mellanlager (snödrivor, isblock, isflak), snö i förgrunden | bakgrunden (himmel, kullar, snö): fyra förslag i Flow, `~/flow-mcp-out/kritans-resa-isen-land/`, provade i fönstret i [`bakgrunder-prov.jpg`](bakgrunder-prov.jpg); **A2 vald av Sanna 22/12**, inlagd som `produktion/kritans-resa/stopp/media/isen.jpg`. Övriga lager gjorda i Flow (0 krediter), utklippta med `stopp/klipp-isen.py` till `stopp/media/isen-*.png`: hav, två drivor, hål, två isblock, snöhög, ispelare, isflak, isberg. Provade i [`stopp-prov.jpg`](stopp-prov.jpg), väntar på Sanna | ☐ |
| 3 | Djur | sälen i profil (glider på magen, vilar) | ✅ `assets/rekvisita/sal-gra/`, `rekvisita/sal-gra.md`. I hålet syns samma huvud i profil, ett öga | ✅ |
| 4 | Djur | den vita räven i profil, svagt blågrå, yvig svans som egen bit (dyker i snön) | ✅ `assets/rekvisita/rav-vit-fyra/`, `rekvisita/rav-vit-fyra.md`. Hoppet och dyket görs i scenen | ✅ |
| 5 | Djur | valen i profil i vattnet, stjärtfenan som egen bit | ✅ `assets/rekvisita/val-bla/`, `rekvisita/val-bla.md`. Strålen görs i kod | ✅ |
| 6 | Djur | isbjörnen i profil | ✅ dockan byggd och godkänd 22/12: `assets/rekvisita/isbjorn-fyra/`, `rekvisita/isbjorn-fyra.md`. Riggtestet godkänt | ✅ |
| 7 | Gömställen | hål i isen, två snödrivor (svansen, nosen) | gjorda, se rad 2 | ☐ |
| 8 | Fikapausen | snöflingan | bild i `assets/rekvisita/snoflinga/`; konturen behöver kollas | ☐ |
| 9 | Fikapausen | isberget (samma som i slutet, rad 10), isflaket | bilderna gjorda (`isen-berg`, `isen-flak`), konturer kvar med `verktyg/kontur.py` | ☐ |
| 10 | Slutet | det stora isberget i landskapets storlek | `isen-berg.png`, samma form som ikonen | ☐ |
| 11 | Nallen | gunga, hoppa till, blåsa, nosen mot rutan | prova först med klippen i `nalle-flow/klipp/` och ansiktet i kod. Nosen mot rutan kan behöva ett nytt Flow-klipp från Sanna | ☐ |
| 12 | Kod | nya handlingar (glider, dyker i snön, blåser, nosen på rutan), imman på rutan, snöfall, snö som rasar | nytt i `produktion/kritans-resa/stopp/` | ☐ |
| 13 | Ljud | sälen, valen, isbjörnens mjuka brum (mörkare än nallens) | nytt, Openverse först. Räven: `rav-gullig` och `rav-fniss` finns | ☐ |
| 14 | Ljud | platsmattan | `vinterljud-2` (CC0) | ☐ |

## Prompter till lagren (rad 2, 7, 9 och 10)

Körda 22/12, `~/flow-mcp-out/kritans-resa-isen-lager/`, variant 1 av alla: Nano Banana 2.1, `max_credits: 0`, två varianter, den valda bakgrunden som enda stilreferens (isberget: också `isberg.png`). Klipps ut ur det gröna. Ljusblått i stället för vitt, annars försvinner sakerna mot snön.

Alla prompter börjar med samma stycke:

```prompt
Same picture-book style and colors as the reference: soft wax crayon texture, simple big rounded shapes, very few details, gentle soft depth, thin blue-grey crayon outline. No white sticker rim, no shadows on the ground, no animals, no people, no text. Seen straight from the side. Flat plain bright green background, objects well apart and not touching, every object completely inside the picture.
```

**Havet med iskant** (ett lager som glider in till *"Titta! Där är havet!"*)

```prompt
One very wide, low strip of calm open sea, deep turquoise blue, with a thick rounded edge of pale blue ice along its whole top side and another along its bottom side. The water has only three long, gently curved lighter lines, no small waves, no foam. The left end closes with a soft rounded ice shore, the right end is cut straight.
```

**Snödrivorna** (gömställen för räven och isbjörnen, rad 7)

```prompt
Two separate snowdrifts. Left: a low, wide, soft snowdrift like a rounded pillow, with one gentle dip in the top edge. Right: a big, tall, plump snowdrift, twice as high, like a smooth round hill. Pale icy blue with slightly lighter tops and two or three long soft crayon strokes each. Flat bottoms.
```

**Hålet i isen** (sälen, rad 7)

```prompt
One round hole in flat ice, seen from a low side angle so that it is a wide flat oval. Dark turquoise calm water inside, a thick soft rounded rim of pale blue ice all the way around, the front rim a little thicker than the back rim. Nothing in the water.
```

**Mellanlagret** (glider förbi i stället för akaciorna)

```prompt
Four separate objects in a row: one low block of ice with rounded corners, one group of two rounded ice blocks leaning together, one small smooth snow mound, one tall narrow rounded ice pillar. Clear pale turquoise and light blue, each with one lighter side and one darker side. Flat bottoms.
```

**Isflaket** (fikapausen och stopp 3, rad 9)

```prompt
One single flat ice floe floating, seen from the side and slightly from above: a wide, thick, rounded slab with a smooth empty pale blue top and a darker turquoise side edge. Simple outline that is easy to draw in one stroke. No water around it.
```

**Det stora isberget** (rad 9 och 10; samma form som ikonen i introt)

```prompt
The same iceberg as in image 2, with exactly the same silhouette, two peaks and the same main lines, redrawn larger and cleaner in the colors of image 1: pale icy blue light sides, clear turquoise shadow sides. Smooth flat areas, no white patches, no jagged edges. Flat bottom.
```
