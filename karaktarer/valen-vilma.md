# Valen Vilma

**Art:** val · **Favoritsak:** – · **Status:** ✅ Referensark klart (bilden vald och riggen godkänd av Sanna 2026-12-06)

> **Art direction v2 (2026-12-06, för Kritans ABC V, *Valen vattnar sitt frö*):** gjord som Zebbe ([`stil/art-direction-v2.md`](../stil/art-direction-v2.md), skillen `lk-figur`). Valen står upprätt på stjärtfenan och är lika stor som de andra tvåbenta: **SKALA 0,5** (kroppen 179–942 i 1024-rutan med stjärtfenan), alla delar med 10 px vit kant i `cut/` och 6,5 px i `cut-tunn/` (som `uttryck.html` använder). Riggen ligger i [`assets/karaktarer/valen-vilma/premium/`](../assets/karaktarer/valen-vilma/premium/): kropp med stjärtfena och blåshål, den randiga magen (`vilma-mage.png`, följer ansiktet 40 %) och fenorna i `cut/`, vridpunkter i `vilma-rigg.json`. Hon har inga öron, ben eller svans: stjärtfenan sitter på kroppen och är fötterna.
>
> **Konsten** (Google Flow, Nano Banana, 0 krediter): fyra tagningar utan ansikte i projektet `lk-abc-uvw` (`original/vilma-1..4.jpeg`), Sanna valde 3. Bara kroppen (fenorna borta) i `lk-abc-uvw-rigg`, pixeljusterad (1 % skiljer): `premium/original/vilma-body-flow.jpg`. Prompterna står i [`premium/prompter.md`](../assets/karaktarer/valen-vilma/premium/prompter.md) och i `produktion/youtube/alfabet/abc-v-recept-3/manus.md`. Urklippet som sak (kritans teckning): `cut/vilma.png` med kontur `cut/vilma-kontur.json`.
>
> **Delar:** fenorna är ritade (`premium/skript/armar_uvw.py`): breda stumpar i kroppens blå krita med en mörkare blå kontur, rot r 38, spets r 26, 85 px från vridpunkten 12 px innanför kroppens kant, 32° under vågrätt, med `-fram`- och `-klapp`-kopior. Magen är lyft med `flackar.py`; kroppen under (`vilma-body-tom.png`) är fylld med blå krita.
>
> **Ansikte (v2), i kod** (ingen bild med ansikte att mäta, så det är satt): ögon (421, 382) och (603, 382), rx 18, ry 26, nästan svarta (`#1f2433`); kinder (384, 432) och (640, 432), rosa; ett litet leende 491–533 på den blå kroppen ovanför magen (botten 432), mörkblått (`#233a5c`). Öppen mun `#7a2e3a`.
>
> **Uttryck, poser, rörelser och testfilm (v2):** [`premium/uttryck.html`](../assets/karaktarer/valen-vilma/premium/uttryck.html) är Zebbes sida med valens mått: samma API och namn (`ansikte`, `pose`, `riktning`, `blanda`, `blandaPose`, `rorelse`; `?bara=`, `?pose=`, `?ark=poser`, `?ark=kawaii`, `?rorelse=`, `?film=1`), blinkningen `skapaBlinka(41)`. Klappen är kantklappen (fenorna mot kroppens kanter; `?klapp=ny` ger den riktiga, där fenorna möts på magen). `?film=1` är en 54 s testfilm; i stället för en sovbild lägger hon sig på sidan och sover (`ROR.lagga`). Renderad: `premium/vilma-testfilm.mp4` (git-ignorerad), stillbilder `premium/vilma-stills.jpg`, uttrycken `premium/vilma-uttryck.png`. Inga ryck (`ryck.mjs`).
>
> **Från sidan (2026-12-16, 089 Båten guppar):** en lång, jättestor val i samma färger och med samma ansikte, form B av tre (Sanna 2026-12-16). Bilderna ligger i [`sida/`](../assets/karaktarer/valen-vilma/sida/), prompterna i `sida/prompter.md`. Hela valen är en enda bild som böjs längs ryggraden i three.js: `avsnitt/089-baten-guppar/storyboard/valen-sida.js`. Den upprätta valen ovan är oförändrad.
>
> **Inte gjort än:** ingen ritad sovbild, ingen ljudfamilj (V-manuset föreslår ett lågt, glatt *ooo*, Openverse först).

## Utseende
- Form: en rund äggform (huvud och kropp i ett) som står på en bred stjärtfena, två små fenor på sidorna, ett litet blåshål överst.
- Färger: mjukt mellanblå (`#5B8CC0`) med en stor ljusblå (`#DCEBF6`) rund mage med mörkare blå tvärränder.
- Kännetecken: den randiga magen och stjärtfenan hon står på.

## Personlighet
- Lugn, glad och omtänksam. Tycker om att vattna och se saker växa.

## Röst och repliker
- Röst: låg och mjuk.
- Återkommande replik: inga ord, bara läten.
- Ljud: ett lågt, glatt *ooo* och en liten puff ur blåshålet.

## Cut out-delar
```delar
body with tail fluke and striped tummy, left fin, right fin (eyes and mouth are drawn in code)
```

## Prompt
```prompt
Vilma the whale, ONE round soft egg-shaped body (head and body in one) standing upright on a wide tail fluke, soft medium blue (#5B8CC0) wax crayon with fine paper grain, a big round pale blue (#DCEBF6) tummy with soft darker blue horizontal stripes, a small blowhole on top, two small rounded side fins, no black outline, a thick clean white sticker border. Face drawn in code: two dark oval eyes with a shine dot, pink cheeks and a small happy smile above the tummy. Very minimal, for toddlers.
```
