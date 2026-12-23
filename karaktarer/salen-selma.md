# Sälen Selma

**Art:** säl · **Favoritsak:** – · **Status:** 🛠 Riggad 2026-12-22, väntar på Sannas godkännande (bilden, säl 3, vald av Sanna 2026-12-06)

> **Art direction v2 (2026-12-22, för Kritans ABC S, *Sälen vill sola*):** gjord som valen ([`stil/art-direction-v2.md`](../stil/art-direction-v2.md), skillen `lk-figur`). Sälen sitter upp, sedd framifrån, och är lika stor som de andra kompisarna: kroppen 185–932 i 1024-rutan, 430 px hög i ABC-plattan (**SKALA 0,575**). Riggen ligger i [`assets/karaktarer/salen-selma/premium/`](../assets/karaktarer/salen-selma/premium/): delarna med 10 px vit kant i `cut/` och 6,5 px i `cut-tunn/` (som `uttryck.html` använder), vridpunkter i `selma-rigg.json`. Bakfenorna sitter på kroppen och är fötterna. Inga öron.
>
> **Delar:** kroppen, magen (följer ansiktet 40 %), nosfläcken (följer ansiktet helt) och två ritade framfenor som armar, med `-fram`- och `-klapp`-kopior. Metoden står i [`premium/prompter.md`](../assets/karaktarer/salen-selma/premium/prompter.md).
>
> **Ansikte (v2), i kod:** ögon (400, 372) och (620, 372), kinder (362, 436) och (658, 436), nos (510, 402), en mjuk w-mun under nosen och tre morrhår på var sida.
>
> **Uttryck, poser och rörelser:** [`premium/uttryck.html`](../assets/karaktarer/salen-selma/premium/uttryck.html) har samma API och namn som valen. Eget för sälen: uttrycken `njuter` (blundar och ler) och `gaspar`, och posen `nosenupp` (sträcker nosen uppåt mot solen). Blinkningen `skapaBlinka(53)`. Inga ryck (`ryck.mjs`).
>
> **Läte:** `assets/ljud/effekter/sal/sal-1` och `sal-2`.
>
> **Inte gjort än:** ingen ritad sovbild.

## Utseende
- Form: en rund äggform (huvud och kropp i ett) som sitter upp, två korta framfenor på sidorna och två små bakfenor som pekar utåt som fötter.
- Färger: mjukt blågrå (`#8FA4B8`) med en stor gräddgrå mage (`#E8E4DA`) och några små mörkare fläckar på sidorna.
- Kännetecken: morrhåren, den ljusa nosfläcken och nosen som sträcks uppåt mot solen.

## Personlighet
- Lugn och nöjd. Tycker om att sola och ha det varmt och mysigt.

## Röst och repliker
- Röst: mjuk och glad.
- Återkommande replik: inga ord, bara läten.
- Ljud: ett kort, glatt säl-läte.

## Cut out-delar
```delar
body with rear flippers, cream-grey tummy patch, muzzle patch, left front flipper, right front flipper (eyes, nose, whiskers and mouth are drawn in code)
```

## Prompt
```prompt
Selma the seal, ONE chubby round egg-shaped body (head and body in one) sitting upright, seen straight from the front, soft blue-grey (#8FA4B8) wax crayon with fine paper grain, a big pale cream-grey (#E8E4DA) tummy, a few small soft darker grey spots on the sides, a small pale muzzle area, no ears, two short rounded front flippers at the sides and two small rounded rear flippers at the bottom like feet, no dark outline, a thick clean white sticker border. Face drawn in code: two dark oval eyes with a shine dot, a small dark nose, whiskers, pink cheeks and a small happy smile. Very minimal, for toddlers.
```
