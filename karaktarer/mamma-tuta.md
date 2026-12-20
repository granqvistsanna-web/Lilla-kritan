# Mamma (dinons mamma)

**Internt namn:** Mo (Sanna 2026-12-20). Bara i filer och anteckningar, sägs aldrig i film, sång eller YouTube-text.

**Art:** dinosaurie (parasaurolophus, vuxen), på fyra ben · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ Egna lager i riggen 2026-12-19 (lila, på fyra ben, `lager2/figurer/mamma/`), i 101 utkast 2, väntar på Sannas granskning

> Dinons mamma i **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)). Syns i avsnitt 1 och 8, däremellan hörs bara hennes svar (ett långt, mörkt *tuuut*). Kallas alltid **mamma** i det som sägs, aldrig ett namn. *Tuta* i filnamnet kommer från hjälten [`dinon-tuta`](dinon-tuta.md).
>
> Visas som 099:s mamma ([`mamma-langhals`](mamma-langhals.md)): foten eller kammen först, sedan ett glatt ansikte, aldrig hela den stora kroppen nära kameran på en gång. Därför finns hon i två former: **riggen** (hela kroppen på avstånd, `djur_rund.py`) och **två nära bilder** (foten med nedre delen av benet, huvudet med kammen och övre halsen).

## Beslut 2026-12-19: vuxnare, samma rigg som dinon
Sanna: *"mom should look more grown up but basically same rig"*. Mamma är nu pappersdockan på fyra ben (`dino-docka.js`, `DinoDocka.FAMILJ.mamma`) i lila: 1,6 gånger dinon, litet avlångt huvud på lång hals, långa ben, lång svans och ögonfransar. Hennes egna Flow-lager (huvud, kropp och svans ur samma bild, små prickar) ligger i `assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/figurer/mamma/`, med måtten i `matt.json` (`figurer/klipp.py`). Riggen läser måtten sedan 2026-12-19: ansiktet, halsen, svans- och benfästena följer hennes egen bild, benen är dinons i lila. Prov: `familj.html?flow` i `lager2/`. 101 utkast 2 ritar henne så. Besluten nedan (två ben, rosa) gäller den äldre upprätta mamman och gäller inte längre.

## Beslut 2026-12-18 (kväll): på två ben
Sanna visade en bild på en lila parasaurolophus som står upprätt (stockbild, bara som smakprov, används aldrig som referens). Svar på frågorna:
- **Hur ska mamma stå?** *"Två ben, som bilden"*. Mamma står upprätt som dinon, inte på fyra ben. Riggas med `lk-figur` som dinon, inte `djur_rund.py`. Fyrbensarket (`dockark.jpeg`, `ark-*`, `sida-*`) läggs åt sidan.
- **Vad ska med från bilden?** *"Lång böjd kam"* och *"Små prickar"*. Inte vågbandet och inte ansiktet från sidan.

Tagningar i Flow (Nano Banana 2.1, 0 krediter) med `tuta-vald.jpg` och `disa-djup.jpg` som referenser: 4 i trekvartsprofil och 4 framifrån som dinon, i [`assets/karaktarer/mamma-tuta/original/uppratt/`](../assets/karaktarer/mamma-tuta/original/uppratt/) (`tagning-1..8.jpeg`, `jamforelse.jpg` med dinon i 1/1,6 storlek). 1–4: trekvart, nos med näsborrar, kammen kort. 5–8: framifrån som dinon, 7–8 högre och smalare; kammen bara lite längre än dinons.
- **Byggs som bondgårdshästen** (Sanna: *"look at animal like horse rig for inspo"*, *"horse from bondgård videos"*, alltså `rekvisita/hast-fyra.md` från 076): få Flow-delar (kropp, huvud med den långa kammen, svans, armar) och *"Två ben, ben i kod"*. Sanna varnade: *"the legs need to be in code so that might be an challenge to animate well"*. Därför korta, tjocka pelarben med stora runda fötter, tunga lugna steg.

## Beslut 2026-12-18 (sent): rosa och lila, framifrån med nos
Den rosa dinon (`dinon-tuta/premium/original/tuta-rosa.jpg`) är nu hjälten (Sanna: *"gör rosa till main character"*). Tagning 1–8 ovan är därför för gula. Sannas svar:
- Färg: *"Rosa och lila"*, samma som hjälten.
- Sanna: *"can we add a nose somehow and make it look a bit more like the real dino"*. Valt: *"Framifrån med nos"*: som tagning 5–8 men med en kort rundad anknos och en tydligt längre kam.
- Syskonen: *"Alla rosa, olika detaljer"* (storlek, kamlängd, prickar), också på två ben (se `rekvisita/dino-syskon.md`).

- Sanna: *"arms and legs will be in code , face too"*. Flow-bilden behövs för formen; delarna till riggen görs sedan utan ansikte, armar och ben (kropp med huvud och nos, kam, svans).
- Syskonen: *"och syskonen har aningen olika form, runda, avlånga"*.

Tagningar i rosa: `original/rosa/` (Flow, Nano Banana 2.1, 0 krediter, referenser `tuta-rosa.jpg` och tagning 8), `rosa-1..4.jpeg` och `jamforelse.jpg`.
- **Vald 2026-12-19:** `rosa-1.jpeg` (Sanna: *"1"*). Nästa steg: dockark utan ansikte, armar och ben, som bondgårdshästen.
- **Tutet** (Sanna: *"men med munnen då tuta?"*, *"need tut animation"*): munnen i kod blir ett litet runt o, nosen lyfts och kammen darrar. Mammas *tuuut* är ett större o som hålls kvar längre. Fakta: luften gick troligen genom näsan och kammen, så Malin säger bara att dinon tutar med kammen.
- **Tut-prov 2026-12-19:** [`premium/prov-rosa1/tut.html`](../assets/karaktarer/mamma-tuta/premium/prov-rosa1/tut.html) (`tut.mp4`, 6 s med `tuuut-mamma-1` vid 1,3 s). Kammen klippt ur `rosa-1` (`kam.png`, vridpunkt (512, 268), bakom kroppen), ögon och mun borttagna och ritade i kod (`kropp.png`). Inandning 0,8–1,3 s (sträcker sig 4,5 %, lutar 1,5° bakåt, kammen reser sig 7°), tuuut 1,3–3,7 s (blundar, munnen ett o 17×21 px, kammen darrar ±3,2° i 11 Hz), sedan en dämpad studs och kammen svänger ut. Armar och ben sitter kvar i bilden i provet. **Godkänt** (Sanna 2026-12-19: *"Tutet är bra"*): riggen får samma tut.

## Utseende
- Form: samma art som dinon men vuxen och på fyra ben, ca 1,6 gånger så hög som dinon. Klotrund kropp, lite längre än hög, ett runt snällt huvud framifrån med en lite bredare nos, en lång mjuk kam som böjer sig bakåt från hjässan som en tub, tjocka korta ben och en kort tjock svans.
- Färger: samma som dinon: solgul (`#F6C544`) med gräddvit mage (`#FFF1C9`), kammen och tre runda ryggbullar i varm orange (`#F29A3A`).
- Kännetecken: den långa bakåtböjda kammen (dinon har bara en kort).
- Ryggbullarna är stil från lila dinon, inte fakta (se *Faktakoll* i bibeln).

## Personlighet
- Lugn, varm och glad. Aldrig arg på dinon.

## Röst och repliker
- Röst: inga ord.
- Återkommande ljud: svaret på dinons rop, samma ton fast lång och mörk, med lite eko (saknas än).

## Cut out-delar
Dockarket har fyra bitar: kroppen med ryggbullarna, huvudet framifrån, den långa kammen och en liten bulle. Allt annat görs i kod. De nära bilderna görs efter valet, på samma modell.

```delar
round body ball with back bumps, head from the front, long crest, small bump, foot with lower leg (close-up), head with crest and upper neck (close-up)
```

## Prompt
Dockarket görs i Google Flow, Nano Banana 2.1, 16:9, 0 krediter, med `assets/karaktarer/dinon-disa/premium/original/disa-djup.jpg` (tekniken) och `assets/rekvisita/dino-fyra/dockark.jpeg` (arkets uppställning) som referenser.

```prompt
A gentle, cute mother duck-billed dinosaur that stands on all fours: a round ball-shaped warm sunny yellow (#F6C544) body with a pale cream belly (#FFF1C9) and three small soft round orange (#F29A3A) bumps along the back like little buns, a big soft round kind head seen from the front with a softly broad rounded snout, one long smooth soft rounded orange tube-shaped crest curving backwards from the top of the head, short thick legs and a short thick tail, small black oval eyes with one tiny white shine dot each, soft round blush cheeks and a small warm smile, no teeth, no claws, nothing sharp, not scary at all.
```
