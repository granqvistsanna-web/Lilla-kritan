# Wapitin Wille

**Art:** wapiti (stor hjort) · **Favoritsak:** – · **Status:** ✅ Referensark klart (bilden vald och riggen godkänd av Sanna 2026-12-06)

> **Art direction v2 (2026-12-06, för Kritans ABC W, *Wapitin lagar soppa*):** gjord som Zebbe ([`stil/art-direction-v2.md`](../stil/art-direction-v2.md), skillen `lk-figur`). Tvåbent, **SKALA 0,5** som de andra tvåbenta (kroppen 74–835 i 1024-rutan med hornen, hovarna ner till 927), alla delar med 10 px vit kant i `cut/` och 6,5 px i `cut-tunn/` (som `uttryck.html` använder). Riggen ligger i [`assets/karaktarer/wapitin-wille/premium/`](../assets/karaktarer/wapitin-wille/premium/): kropp med horn, mule (`wille-nos.png`, följer ansiktet), mage (`wille-mage.png`, följer 40 %), öron, armar, ben och svans i `cut/`, vridpunkter i `wille-rigg.json`. Hornen sitter på kroppen och rör sig inte med ansiktet.
>
> **Konsten** (Google Flow, Nano Banana, 0 krediter): fyra tagningar utan ansikte i projektet `lk-abc-uvw` (`original/wille-1..4.jpeg`), Sanna valde 3 (hornen som tydligast V). Bara kroppen (öron, armar, ben och svans borta) i `lk-abc-uvw-rigg`: `premium/original/wille-body-flow.jpg`. Prompterna står i [`premium/prompter.md`](../assets/karaktarer/wapitin-wille/premium/prompter.md) och i `produktion/youtube/alfabet/abc-w-recept-3/manus.md`. Urklippet som sak (kritans teckning): `cut/wille.png` med kontur `cut/wille-kontur.json`.
>
> **Delar:** öronen, benen och svansen är konstens pixlar med **lång rundad rot** (`langre_rot.py`, 80 px in under kroppen). Armarna är ritade korta stumpar i kroppens bruna krita med mörkare kontur (`valen-vilma/premium/skript/armar_uvw.py`: rot r 24, hand r 28, 62 px, 50° under vågrätt), med `-fram`- och `-klapp`-kopior. Mulen och magen är lyfta med `flackar.py`; kroppen under är fylld med brun krita.
>
> **Ansikte (v2), i kod** (satt, ingen bild med ansikte att mäta): ögon (414, 382) och (606, 382), rx 18, ry 26, på var sida om mulens överkant; kinder (392, 446) och (630, 446) utanför mulen, rosa; nosen en mörkbrun oval (510, 428), rx 24, ry 16, med en liten glans; ett kort streck ner och ett litet leende 489–531 på mulens nederdel (botten 484), mörkbrunt `#4f342e`. Öppen mun `#7a2e2a`.
>
> **Uttryck, poser, rörelser och testfilm (v2):** [`premium/uttryck.html`](../assets/karaktarer/wapitin-wille/premium/uttryck.html) är Zebbes sida med wapitins mått: samma API och namn (`ansikte`, `pose`, `riktning`, `blanda`, `blandaPose`, `rorelse`; `?bara=`, `?pose=`, `?ark=poser`, `?ark=kawaii`, `?rorelse=`, `?film=1`), blinkningen `skapaBlinka(43)`. Klappen är kantklappen (`?klapp=ny` ger den riktiga). `?film=1` är en 54 s testfilm; i stället för en sovbild lägger han sig på sidan och sover (`ROR.lagga`; hornen ligger då lite stelt mot golvet). Renderad: `premium/wille-testfilm.mp4` (git-ignorerad), stillbilder `premium/wille-stills.jpg`, uttrycken `premium/wille-uttryck.png`. Inga ryck (`ryck.mjs`).
>
> **Inte gjort än:** ingen ritad sovbild, ingen ljudfamilj (W-manuset föreslår ett litet mjukt brum). Sleven i tassen (W) görs i bygget med `HAND` och `sakIn`.

## Utseende
- Form: en rund äggform (huvud och kropp i ett), två korta mjuka horn som var och ett ser ut som ett V, två långa runda öron åt sidorna, korta armstumpar, två korta ben med mörka hovar och en liten ljus svans.
- Färger: varmt karamellbrun (`#A8703F`) med ljust gräddvit (`#F1E2C6`) mule och mage, ljust sandfärgade (`#D9BF8E`) horn, mörka hovar.
- Kännetecken: V-hornen och den runda ljusa mulen.

## Personlighet
- Glad och lite klumpig. Tycker om att laga mat och bjuda kompisar.

## Röst och repliker
- Röst: mjuk och varm.
- Återkommande replik: inga ord, bara läten.
- Ljud: ett litet mjukt brum.

## Cut out-delar
```delar
body with antlers, muzzle patch, tummy patch, left ear, right ear, left arm, right arm, left leg, right leg, tail (eyes, nose and mouth are drawn in code)
```

## Prompt
```prompt
Wille the wapiti deer, ONE chubby round egg-shaped body (head and body in one) in warm caramel brown (#A8703F) wax crayon with fine paper grain, a round pale cream (#F1E2C6) muzzle patch and a big pale cream tummy, two short thick rounded antlers in light tan (#D9BF8E), each a soft V with two rounded branches, two long rounded ears sticking out at the sides with light insides, two short arm nubs, two short legs with small dark hooves, a tiny pale tail, no black outline, a thick clean white sticker border. Face drawn in code: two dark oval eyes with a shine dot beside the muzzle, pink cheeks, a small dark brown nose and a little smile on the muzzle. Very minimal, for toddlers.
```
