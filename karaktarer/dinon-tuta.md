# Dinon Tuta

**Internt namn:** Tuta (Sanna 2026-12-20). Bara i filer och anteckningar, sägs aldrig i film, sång eller YouTube-text.

**Art:** dinosaurie (parasaurolophus, unge) · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ Riggad 2026-12-19 (rosa), gångprovet väntar på Sannas granskning

> Hjälten i serien **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)): en liten dinosaurie på två ben som kommit bort från mamma och syskonen och ska hitta hem. *Tuta* är bara filnamnet. I det som sägs heter figuren **dinon** (*lilla dinon* bredvid någon stor), aldrig ett namn.
>
> **Byggd på lila dinon** ([`dinon-disa`](dinon-disa.md)): samma päronformade klump, samma ryggbullar och ljusa mage, och ögon, kinder och mun på samma ställen (Disas mått: ögon (418, 403) och (603, 402), kinder (383, 455) och (639, 454), munnen `M477 459 Q514 484 551 459`), så att uttryckssidan och riggen går att ärva. Görs i Flow med `assets/karaktarer/dinon-disa/premium/original/disa-djup.jpg` som referens och riggas med skillen `lk-figur`.
>
> **Konsten** (Google Flow, Nano Banana 2.1, 0 krediter, 2026-12-18) i [`assets/karaktarer/dinon-tuta/premium/original/`](../assets/karaktarer/dinon-tuta/premium/original/):
> - Tagning 1–4 (`jamforelse.jpg`): lila dinons syskon i gult med kam, `disa-djup.jpg` som referens. Sanna: gul är bra, men lite annorlunda och lite längre.
> - Tagning 5–8 (`jamforelse-2.jpg`): en riktig parasaurolophus med hals och lång svans. Sanna: för annorlunda, svår att rigga.
> - Tagning 9–11 (v3) längre och smalare, men med nos och glans; tagning 12–13 (v4, `jamforelse-3.jpg`) platt kritfärg med ansiktet i kod. Platt avvisades ("no flat", i gästsessionen).
> - Tagning 14–17 (`jamforelse-4.jpg`): blandningar av 3 och 11, som Sanna bad om.
> - **Vald:** `tuta-vald.jpg` (1024, original `tuta-vald-2000.jpg`), bilden Sanna klistrade in i gästsessionen med *"use for dino hero"*: en högre äggform i varmt gult med gräddvit mage, ockra prickar på sidorna, en böjd orange tubkam och orange ryggbullar, mjuk skuggad kritstil som lila dinon.
>
> - **Ny huvudfigur 2026-12-18 kväll: den rosa** (Sanna: *"gör rosa till main character"*): `tuta-rosa.jpg` (1024, original `tuta-rosa-2000.jpg`), urklipp `premium/cut/tuta-rosa-hel.png`. Samma form som den gula: rosa äggform med ljusrosa mage, böjd lila tubkam, lila ryggbullar och lila prickar på sidorna, benen och svansen. Den gula (`tuta-vald`) är inte längre hjälten; om den blir ett syskon avgör Sanna.
>
> **Det nya är kammen:** en egen del med vridpunkt vid hjässan, som öronen på de andra figurerna. Rakt upp när dinon är glad, hänger när den är ledsen, darrar när den tutar. Lång rot i egen färg (`langre_rot.py`).
>
> **Riggen (2026-12-19)** i [`assets/karaktarer/dinon-tuta/premium/`](../assets/karaktarer/dinon-tuta/premium/), byggd på lila dinons sida och motorn `verktyg/rigg-motor.js`:
> - **Bilderna** klistrade Sanna in själv i sessionen (2026-12-19), innan Claude hann generera dem: `original/tuta-faceless-sanna.jpg` (utan ansikte) och `original/tuta-body-sanna.jpg` (bara kroppen, med mage, prickar och ryggbullar), pixeljusterade mot `tuta-rosa.jpg`. Kopior som `tuta-faceless.png` och `tuta-body.png`.
> - **Delarna** i `cut/` (`delar.py --egen-kant --oron-svans`): kropp, `kam`, `tail`, `leg-l`, `leg-r`, `arm-l`, `arm-r`, plus `arm-*-fram` (hela roten tonad) och `arm-*-klapp` (`klapparm.py … 0.85`). Svansen och högra benet satt ihop i konsten och är delade för hand (hela biten i `cut/v1/tuta-ben-svans-hel.png`). Kam, svans, ben och armar har lång rot i egen färg (`langre_rot.py`, armarna `--axel`), roten jämnad till delens färg utan utsmetade prickar, och 10 px kant (`tunn_kant.py 10`). Originalen i `cut/v1/`. Vridpunkter i `tuta-rigg.json`: arm-l (266, 540), arm-r (760, 548), leg-l (420, 812), leg-r (605, 805), tail (705, 745), kam (515, 250).
> - **Ansiktet i kod** med Disas mått (ögonen i den rosa bilden sitter på (418, 404) och (603, 402), samma som Disas). FOTTER 917, SKALA 0,5.
> - **Kammen** är en egen del bakom kroppen. Den följer öronens tal i uttrycken (×0,6: upp när glad, hänger när ledsen), släpar lite i hoppet och gungar i fas med gången.
> - **Gången** (`gangPlan`/`gangFas` i `uttryck.html`, `?rorelse=ga`): fötterna står still på marken medan de bär (benen flyttas med `benX`, ingen glidning), 0,56 s per steg och 80 px per steg i figurens ruta, kroppen lyfts lite under svingen och sätter sig när foten landar, tyngden flyttas till den bärande foten, blicken går 0,2 s före, kammen och svansen följer i fas. Kontaktark (6 bilder/s): `tuta-gang-kontaktark.jpg`. `ryck.mjs dinon-tuta`: inga ryck (bara en vanlig blinkning efter hoppets landning).
> - **Provfilmen** `?film=1` (30 s, `tuta-rigg-prov.mp4`): står, vinkar, går, står och tittar, tittar upp, hoppar, går tillbaka, vinkar. På feedbacksidan under 101 som *Rosa dinon: rigg och gång*.
> - **Tutet** (`ROR.tuta`, `?rorelse=tuta`, slinga 3,2 s, 2026-12-19): samma mönster som mammans godkända tut (Sanna om mammans: *"Tutet är bra"*, och *"men med munnen då tuta?"*), kortare och lättare. Andas in 0,4 s (sträcker sig 3 %, lutar bakåt 1°, nosen upp, kammen reser sig 6°), tutar 0,6 s med munnen (ett runt o, 15 × 18 px, ögonen glada bågar, kammen darrar ±2,4° i 11 Hz), sedan en dämpad studs och kammen svänger ut. Ljudet saknas än. Prov: `tuta-tut-prov.mp4`, på feedbacksidan under 101 som *Rosa dinon: tutar*.

## Utseende
- Form: en rund, lite sned päronformad klump där huvud och kropp är en form, en kort tjock svans, små armar och korta ben med stora platta fötter. En kort, mjuk, rundad tub till kam som böjer sig bakåt från hjässan, och en lite bredare nos än lila dinons.
- Färger (sedan 2026-12-18 kväll, mätta ur `tuta-rosa`): rosa (`#F5C5C1`) med ljusrosa mage (`#F8DEE1`), kam, ryggbullar och prickar i lila (`#B389C9`). Förut solgul (`#F6C544`) med orange kam.
- Kännetecken: kammen, som tutar. Står alltid på två ben med nosen i vädret.

## Personlighet
- Nyfiken och modig, tittar på allt. Det är därför den kom bort: syskonen går med nosen i marken bakom mamma.
- Blir ledsen ibland, men bara en kort stund, och tar alltid emot hjälp.
- Aldrig läskig: inga tänder, inga klor, inget vasst.

## Röst och repliker
- Röst: inga ord. Små ljusa läten, nickar och huvudskakningar.
- Återkommande replik: ropet, ett kort ljust *tut* med kammen. Mamma svarar med ett långt, mörkt *tuuut*.
- Ljud: ropet och småläten saknas än (en egen familj i ljudbanken, ljusare än lila dinons `rar-*`).

## Cut out-delar
```delar
round pear-shaped body with head, head crest, tail, left arm, right arm, left leg, right leg
```

## Prompt
```prompt
A little young duck-billed dinosaur with a head crest, standing upright on two legs: one round, slightly lopsided pear-shaped blob where head and body are one shape, warm sunny yellow (#F6C544) with a pale cream tummy (#FFF1C9), one short soft rounded tube-shaped crest in warm orange (#F29A3A) curving backwards from the top of the head, a row of three small round orange bumps along the back like little buns, a short thick tail, two short stubby arms and two short legs with big flat round feet, a slightly wide rounded snout, small black oval eyes with one tiny white shine dot each, soft pink round blush cheeks and a small happy closed smile, no teeth, no claws, nothing sharp, cute, soft and gentle, not scary at all.
```
