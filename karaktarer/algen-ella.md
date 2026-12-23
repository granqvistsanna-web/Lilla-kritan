# Älgen Ella

**Art:** älg · **Favoritsak:** – · **Status:** ⏳ Flow-bilden vald (Sanna 2026-12-06), riggen klar 2026-12-23 och väntar på Sannas godkännande (visas i förhandsvisningen av Kritans ABC Ä)

> **Art direction v2 (2026-12-23, för Kritans ABC Ä, *Älgen och rutschkanan*):** riggen ligger i [`assets/karaktarer/algen-ella/premium/`](../assets/karaktarer/algen-ella/premium/): delarna i 1024-rutan i `cut-tunn/`, vridpunkter i `ella-rigg.json`; hornen är egna delar (`ella-horn-l`, `-r`), öronen har efterhäng. Fötterna står på 919. Uttryck, poser och rörelser: [`premium/uttryck.html`](../assets/karaktarer/algen-ella/premium/uttryck.html), samma API som de andra riggarna. Ansiktet är i kod.
>
> **Uppdaterad 2026-12-23 (Sanna):** delarna som visas ligger i `cut-krita/`: `cut-tunn/` med **mjuka kritskuggor och kritljus** i vaxstreck (Sannas val *"soft"*, görs om med `premium/skript/kritskugga.py`). Benen böjs i **knät** och hoven i ankeln, och handhoven vrids i **handleden**; armen är fortfarande ett rakt målat stycke. Älgen **sover liggande på sidan** med huvudet på armen (`laggaSig`, talen i `SOVLIGG` och `RORELSE.lagga`, `?rorelse=lagga`). Line boil i testet följer regeln 2,5 px i bild, 6 gånger/s.

**Saker och lek (2026-12-23, rörelserna godkända av Sanna: "motion good"):** `uttryck.html?rorelse=apple` (plockar upp ett äpple och äter, två tuggor), `grava` (gräver med `rekvisita/spade`, tre tag, jorden ritad i kod), `rutschkana` (älgen stor i bild, kameran följer den, `LEK.S` och `LEK.zoom`; klättrar pinne för pinne på stegen i `rutschkana-gul-v2`, speglad och i sina riktiga proportioner, hoppar upp på rännan, åker, hoppar av; aldrig en trappa till rutschkanan, Sanna 2026-12-23: *"should be stege"*), `trappa` (skuggan stannar på marken och följer inte med upp) och `gunga` (`gungstallning`, den röda gungan gungar mot tittaren och bort; `&zoom=1` närmare). Måtten ligger i `HAND`, `GRAV`, `LEK` och `GUNGA`. När älgen gräver syns båda armarna: vänster hand om greppet, höger längre ner på skaftet (`GRAV`, posens `hand2`). Äpplet går framför kroppen hela vägen till munnen och göms aldrig (`HAND.utanpa` i `verktyg/rigg-motor.js`). Gungan är en enda bred gunga mitt i ställningen (`GUNGA.B`), så att älgen kan vara stor.

**Benen i rutschkanan (Sanna 2026-12-23: *"the left leg should not swing up, should face more right"*):** båda benen pekar framåt nerför backen, nertill på kroppen (`rutschBen`).

**Fötterna göms aldrig helt (Sanna 2026-12-23):** sittande, i rännan och på trappan sticker klövarna ut vid kroppens kant (`sittBen`, `fotUt`, posens `benX`). Posen `liggMage` är äldre och visar inga fötter; använd den inte.

**Kritan (Sanna 2026-12-23: "keep the previous crayon texture"):** den mjuka varianten med streck bara i skuggan nere till höger och ljuset uppe till vänster gäller. Streck över större ytor provades och valdes bort.

**Svansen (2026-12-23, Sanna: *"elk should have tail also"*, ⏳ väntar på Sannas godkännande):** en kort, knubbig brun svans som en droppe, i kroppens egen krita med lång rot (`cut-krita/ella-tail.png`, görs med `premium/skript/svans.py`, ingen genererad bild). Den sitter bakom kroppen nere till höger. `medSvans` i `uttryck.html` lägger den på alla rörelser: lugn vilsvans, mjukt eftersläp och en glad vift när ögonen är glada bågar. I gången sitter den på sidan älgen går ifrån, i rutschkanan på sidan uppför backen (posens `svansV`), och den lyfts när en fot kliver ut på dess sida. Posens `svans`: + ner, − upp.

**Rörelser med personlighet (2026-12-23, ⏳ väntar på Sannas godkännande):** alla efter varandra i `uttryck.html?rorelse=personlighet`, eller en i taget. Ögonen går först, sedan ansiktet, kroppen och sist öronen och svansen. Nya uttryck med samma namn: `klurig`, `skeptisk`, `overraskad`, `mallig`, `uttrakad`, `busig` (sneda bryn `brynV2`, sned mun `sned`).

| `?rorelse=` | Vad den gör | Längd |
|---|---|---|
| `gladhopp` | tittar upp, hukar, hoppar högt med armarna uppe och benen ut, ett litet hopp till, gungar glatt (gladare än `hoppa`) | 4,8 s |
| `klurig` | tittar i ögonvrån, ler snett, ena brynet åker upp två gånger | 4,4 s |
| `skeptisk` | lutar sig, ena brynet högt och andra ögat smalt, synar en gång till | 4,6 s |
| `overraskad` | stora ögon, ett litet skutt bort, ser att det inte var farligt, ler och skuttar tillbaka | 4,4 s |
| `mallig` | stolt: sträcker på sig, blundar nöjt, vaggar långsamt | 4,8 s |
| `fnissar` | blyg: tittar bort, händerna på magen, fnissar, kikar upp och fnissar igen | 5 s |
| `suckar` | har tråkigt: tunga lock, djupt andetag, sjunker ihop i en suck | 5,4 s |
| `busig` | blinkar med ena ögat, tungan ute, huvudet på sned åt båda hållen | 4,6 s |

Heter alltid bara **"älgen"** i det som sägs och sjungs. *Ella* är bara filnamnet.

**I Kritans ABC: Ä (recept 3):** kompisen, ord 1 ([`produktion/youtube/alfabet/abc-ae-recept-3/`](../produktion/youtube/alfabet/abc-ae-recept-3/manus.md)).

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/karaktarer/algen-ella/original/algen-ella-1…4.jpeg`, sida vid sida i `original/jamforelse.jpg`. **Sanna valde nr 2** (`assets/karaktarer/algen-ella/algen-ella.jpeg`). Stilreferenser: `assets/karaktarer/hunden-hugo/hunden-hugo-faceless.png` och `assets/karaktarer/kaninen-kanel/kanel-faceless.png`. Bilden är redan utan ansikte.

## Utseende
- Form: en knubbig älg på två korta ben, sedd framifrån: en rund äggformad kropp med huvudet i samma bit, en stor rundad ljus mulfläck, två små runda öron på sidorna, två små mjuka horn upptill som vantar med tre runda knölar (inga spetsar), korta armar med mörka spetsar, korta ben med små mörka hovar och en kort brun svans.
- Färger: varmt chokladbrun (`#8A5E3F`), ljust beige mage och mule (`#E8D2B0`), gräddvita horn (`#EFE2C4`).
- Kännetecken: de mjuka, vantformade hornen och den stora ljusa mulen.

## Personlighet
- Glad och ivrig. Vill åka rutschkana men är för stor, och jublar när ägget och äpplet åker (ny handling godkänd av Sanna 2026-12-06).

## Röst och repliker
- Röst: ingen, älgen svarar med ljud, öron och ansikte.
- Ljud: ett djupt, mjukt brummande *mmh* och glada fnysningar (inget bölande), Openverse först.

## Cut out-delar
Riggas med `lk-figur` **som hunden** `hunden-hugo` och björnen: kroppen med huvudet, två små öron med efterhäng, armar, ben, svans, mulfläcken som egen yta. **Hornen sitter i huvudets bild** och är ingen egen del: de behöver ingen led, kan inte svänga in i något och följer huvudet när det lutar. Ansiktet i kod. I den färdiga riggen (2026-12-23) ligger hornen som egna delar.

```delar
head-and-body with antlers, front ear, back ear, front arm, back arm, front leg, back leg, muzzle patch, eyes closed, mouth open
```

## Prompt
```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little moose for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in warm chocolate brown (#8A5E3F) with a big pale tan tummy patch (#E8D2B0), a round head that is part of the body with a big, soft, rounded pale tan muzzle at the bottom of the face, two small rounded ears at the sides of the head, and on top two small, soft, rounded antlers in light cream (#EFE2C4), each like a little mitten with three short round bumps, no sharp points. Two short stubby arms clearly separate from the body at the sides, two short legs with small dark rounded hooves. Round, soft and chubby, gentle and cute, not big or fierce. No face in the image (the eyes, nostrils and smile are drawn in code). No clothes, no text, no shading, no 3D, no shine. Centered, the moose with its antlers fills about 80 percent of the frame height, plain pure solid white background, no shadow.
```
