# Mamma (dinons mamma)

**Art:** dinosaurie (parasaurolophus, vuxen), på fyra ben · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ Tagningar av dockarket 2026-12-18, väntar på Sannas val

> Dinons mamma i **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)). Syns i avsnitt 1 och 8, däremellan hörs bara hennes svar (ett långt, mörkt *tuuut*). Kallas alltid **mamma** i det som sägs, aldrig ett namn. *Tuta* i filnamnet kommer från hjälten [`dinon-tuta`](dinon-tuta.md).
>
> Visas som 099:s mamma ([`mamma-langhals`](mamma-langhals.md)): foten eller kammen först, sedan ett glatt ansikte, aldrig hela den stora kroppen nära kameran på en gång. Därför finns hon i två former: **riggen** (hela kroppen på avstånd, `djur_rund.py`) och **två nära bilder** (foten med nedre delen av benet, huvudet med kammen och övre halsen).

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
