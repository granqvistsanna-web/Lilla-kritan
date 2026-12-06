# Ormen Olle

**Art:** orm · **Favoritsak:** – · **Status:** ✅ Riggen godkänd (Sanna 2026-12-05, "Godkänt, bygg O"), med i Kritans ABC O

Heter alltid bara **"ormen"** i det som sägs och sjungs. *Olle* är bara filnamnet.

## Utseende
- Form: en knubbig orm sedd framifrån: två mjuka ringar på marken och en tjock kropp som reser sig ur ringen i en mjuk S-kurva upp till ett stort runt huvud som lutar lite åt vänster. En kort rundad svansspets sticker ut nere till höger. Inga armar, inga ben.
- Färger: mjukt lövgrön (`#7CC46A`), smörgul (`#F4E08A`) buksträng på halsens framsida, några runda mörkare gröna prickar på ringarna.
- Kännetecken: S-kurvan med den gula bukremsan, prickarna på ringarna.
- Bilden har en tunn mörkgrön linje runt formerna (Flow ritade den trots *"NO dark outline"*); den får vara kvar om Sanna inte säger annat.

## Personlighet
- Snäll och gästfri, vill bjuda andra på något gott. Lugn, nickar och viftar på svansen.

## Röst och repliker
- Röst: ingen, ormen svarar med ljud, nickningar och svansen.
- Ljud: ett mjukt fnissande *ssss* (inget läskigt väsande), Openverse först.

## Cut out-delar
Riggad som citronen (armlös) med `lk-figur`, `premium/uttryck.html` (uttryck, `?ark=poser`, `?film=1`):
- **En bit:** `cut/ormen-body.png` är hela den ansiktslösa ormen (674 × 871 lagd i 1024-rutan vid (175, 123), 10 px kant). Arm- och benfilerna pekar på `cut/ormen-tom.png`, så samma API och scenkod fungerar.
- **Rörelse:** halsen och huvudet böjer sig med `boj` (skevning från marken, ringarna står kvar), nickar och skakar med `huvud()` runt (515, 300).
- **Ansiktet i kod (ormansiktet, Sanna 2026-12-06):** ögonen högt på huvudet (452, 252) och (568, 246), lite större (rx 20, ry 28). Två näsborrar på nosen (358, 314) och (380, 308), rakt ovanför flinets början. Flinet går från nosens framkant (350, 350) till (512, 364) med en uppåtböjd ände. En kort kluven rosa tunga sticker ut vid flinets början när munnen är stängd och glad. Öppna munnar sitter på flinet vid x 438, runda munnar likaså. Inga kinder. Förut satt ett björnansikte mitt på huvudet, som såg ut som en glödlampa; jämförelsen ligger i `premium/ansikte-prov.jpg`. `FOTTER` 973, `SKALA` 0,52 (430 px hög i plattan).
- **Ingen svansvift:** en egen svansdel gav en rak kant och en vit skarv mot ringen. Svansspetsen sitter kvar i kroppsbilden; görs om ringen ritas om.

```delar
coils, neck and head, tail tip, eyes closed, mouth open
```

**Bild (2026-12-05, Google Flow, Nano Banana 2.1, 0 krediter, gjord av Claude):** två omgångar à fyra i `assets/karaktarer/ormen-olle/original/` (`ormen-a1…4`: tunn rak hals; `ormen-b1…4`: tjock hals i S-kurva), sida vid sida i `jamforelse-a.jpg` och `jamforelse-b.jpg`. **Sanna valde B2** (`ormen.jpeg`). Urklippet `premium/ormen-faceless.png` (674 × 871, kant `tunn_kant.py 15`), konturen `premium/cut/ormen-faceless-kontur.json` (195 punkter). Stilreferenser: `nicke-faceless.png` och `cilla-faceless.png`.

## Prompt
Figurens fasta beskrivning på engelska (omgång B). Ändra den inte när figuren väl har ett referensark.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little snake for a toddler picture book, seen from the front: a plump round coil lying on the ground in two soft stacked rings, and a THICK soft body rising out of the top of the coil in one gentle S-curve, almost as thick as the head, ending in a big round head that leans slightly to one side. Soft leaf green (#7CC46A) with a pale buttery yellow belly stripe (#F4E08A) running up the front of the rising body, a few round slightly darker green spots on the coil, and a short rounded tail tip peeking out at the lower right of the coil. The whole snake is as chubby and round as a soft toy, about as wide as it is tall. No scales, no fangs, no tongue, no arms, no legs. No face in the image (the face is drawn in code). No text, no shading, no 3D, no shine. Centered, the snake fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```
