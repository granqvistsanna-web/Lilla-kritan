# Hunden Hugo

**Art:** hund · **Status:** ✅ Befintligt v2-utseende godkänt för ABC H (Sanna 2026-11-29). Granskningsbild: [`hunden-1.6.png`](../produktion/youtube/alfabet/abc-h-recept-3/granskning/hunden-1.6.png).

**Används i:** 016 *Blinka lilla stjärna* (ersätter lejonet, 2026-11-10). Uttryck och poser: [`premium/uttryck.html`](../assets/karaktarer/hunden-hugo/premium/uttryck.html) (samma API som Lages, läses av 016:s `natt.js`); ligger och sover med den ritade liggbilden `premium/cut/hugo-ligger.png` (Flow, Nano Banana, 0 krediter, 2026-11-10, variant 1 av 2 i `original/hugo-ligger-flow.jpg`, `-b` är variant 2; bild 1 = `hugo-faceless.png`, bild 2 = lejonets liggbild som pose; klippt med `lk-figur/scripts/sovbild.py … 11`). Ansiktet i kod: ögonen (286, 548) och (404, 544), nosen (343, 598), munnen (343, 648), skala 0,82.

> **Art direction v2 (2026-11-09):** gjord som Disa (samma mjukare kritstruktur och lite djup, `dinon-disa/premium/original/disa-djup.jpg` som stilreferens), skillen `lk-figur`. Hugo står på två ben och är en **stor figur: SKALA 0,5** (kroppen ca 717 px från fötterna till äggets topp), alla delar med 10 px vit kant. Riggen ligger i [`assets/karaktarer/hunden-hugo/premium/`](../assets/karaktarer/hunden-hugo/premium/): kropp (med nosfläck och bröstfläck), hängöron, armar (`-fram`-kopior), ben och svans i `cut/`, vridpunkter i `hugo-rigg.json`, och [`rigg-test.html`](../assets/karaktarer/hunden-hugo/premium/rigg-test.html) (15 s: vinkar, går, hoppar, klappar händerna, blundar och lägger sig på sidan och sover; svansen viftar). Öron, svans och ben har lång rot i egen färg (`verktyg/langre_rot.py`, originalen i `cut/v1/`).
>
> **Konsten** (Google Flow, Nano Banana Pro, 0 krediter): `premium/original/hugo-forsta-a.jpg` (**vald**, `-b` är systertagningen) → `hugo-faceless.jpg` (nosfläcken kvar, tom) och `hugo-body-flow.jpg`.
>
> **Hängöronen** nuddar armarna utanför kroppen, så `delar.py` kan inte skilja dem. `premium/skript/delar-hugo.py` (körs efter `delar.py`) tar öronen ur den bruna färgen, hela örat även där det ligger över huvudet, och lägger dem **framför** huvudet inne i `#kropp` (så att de trycks ihop med kroppen), med konstens egen kant bara på yttersidan (ingen `tunn_kant.py` på öronen, då blir det en vit linje mot huvudet). Vridpunkt i örats rot, (350, 269) och (665, 269); öronen gungar högst ±12°. Armarna ritade med `rita-lemmar.py … 272,575,368,671 --bara arm --armlangd 0.55` (originalen i `cut/v1/`).
>
> **Ansiktet i kod:** ögon (417, 402) och (602, 401) rx 19 ry 27, kinder (387, 456) och (639, 454) rx 27 ry 16, nos en svart ellips (512, 424) rx 22 ry 14 med liten glans, mun `M512 438 L512 452 M482 452 Q497 468 512 452 Q527 468 542 452`. Nosfläcken sitter kvar i kroppen (`flackar.py` tog hela den gyllene kroppen som ljus fläck och tappade skuggningen); lyft ut den med en gräddvit tröskel när `uttryck.html` görs. Uttryck- och posesida finns inte än.

## Utseende
- Form: rund bönform, kort nos, långa hängöron som fladdrar när han springer.
- Färger: gyllene orange (`#E9A23B`) med vit nos och en vit fläck på bröstet, bruna öron.
- Kännetecken: svansen viftar nästan hela tiden, och han har en liten röd boll som han gärna har med sig.

## Personlighet
- Glad, ivrig och lekfull. Alla är hans bästa kompis. Älskar att springa och apportera.

## Röst och repliker
- Röst: glad och lite andfådd.
- Återkommande replik: *"Vov-vov, ska vi leka?"*
- Ljud: vov, flåsande, tassar som springer.

## Cut out-delar
```delar
head-and-body, front ear, back ear, wagging tail (2 positions), front leg, back leg, red ball, eyes closed, mouth open, tongue out
```

## Prompt
```prompt
Hugo the dog, a soft round bean-shaped golden orange dog (#E9A23B), a short white muzzle with a black nose, a white patch on his chest, long floppy brown ears, a wagging tail, small black dot eyes in white circles and a happy open smile, short stubby legs with black tips.
```

## Rigguppdatering 2026-11-12 (samma rörelser och ansikten som Lovas)
Bara koden i `premium/uttryck.html` och uppmätta tal; konsten är orörd. Hugo laddar fortfarande `premium/cut/` (vit kant 1,5 %, ca 10 px); `cut-tunn/` är **inte** inkopplad (Sanna har inte godkänt bytet). Avsnitt 021 renderar som förut (stillbilder mot filmen: medeldiff 1,3–2,1/255 där hunden syns), och alla gamla lägen är pixelidentiska mot HEAD inom renderbruset (HEAD mot HEAD varierar också, upp till ca 36/255 i små områden), utom uttrycksarket.
- **Ansikten:** `kawaii` (W 507 px: ögon [402, 419] / [617, 418], skala 1,4 × 1,5, kinder [379, 466] / [647, 464]), `sover` (u-bågar, `sov`), `ivrig` (jätteglad-munnen 452, öppna ögon). `forvanad`, `skrattar`, `nyfiken` fanns.
- **Kroppsrörelser:** `kroppRita`, `ligg`/`golv`, `RORELSE.satta/lagga/trappa/stege`, `ROR.satta/lagga/laggaVila/trappa/klattra`. Kroppen 223–798 × 206–833 (`lagga.kropp [510, 520, 288, 314]`, vinkel −78, armar in `klapp 60`), trappa `h 90`, `djup 344`, benen sticker ut 105–107 px; stege `r 132`, `bredd 337` (armen bara 87 px, handen 331/343 px från mitten och 401/392 px över fötterna). Det är den klättring 021 behöver (stegen mot lekstugans tak): `klattraStege` blir första användningen, stegen ritas av `stegeSvg` tills urklippet `lekplatsen-saker/stege.png` finns.
- **Saker i handen:** `HAND` (l [165, 622], r [853, 618], kant 10, golv-bojen som Lovas), `HAND.byte [95, −73]`, `HAND.fram [−124, 114, 43]`, `HAND.mun [512, 458]`; `ROR.plocka` (bollen), `halla`, `ata` (mugg, sked, bulle) provade med stillbilder. Inte gjort: `kla` (mössa/tröja/stövlar behöver egna mått: mössans `pa.punkt`, tröjans hals/fall, stövlarnas `ben`).
- **Gränser:** de korta armarna (87 px) når inte upp på huvudet; saker flyttas därför av handen i ett stycke (hand-kopian) som på kaninen. Hängöronen följer med när han ligger.

## Kläder (lager)

- **Flygglasögon** (`assets/karaktarer/hunden-hugo/klader/hugo-glasogon-lager.png`, 087 Flygplanet, Sanna 2026-12-15: *"generate a layer on to the dog"*). Hugos utseende är oförändrat: glasögonen är ett eget lager i riggens 1024-ruta, uppskjutna högt i pannan så att ögonen (y ≈ 402) är fria, med vit kant där de sticker upp över huvudet. Gjort i Flow (tagning 2 av fyra, `klader/original/hugo-glasogon-v2-2.jpeg`) med `premium/hugo-faceless.png` som referens, inpassat på riggens bild och utskuret som skillnaden mot den. Läggs in i kroppsgruppen före ansiktet: `G.querySelector('.drag').insertAdjacentHTML('beforebegin', '<image href="/assets/karaktarer/hunden-hugo/klader/hugo-glasogon-lager.png" width="1024" height="1024"/>')`.

## Finputs i nya stilen (2026-12-23, ✅ godkänt av Sanna: *"Approve all three"*)
Gäller bara `v2riggNy('hunden-hugo')`; `uttryck.html`, `cut/` och gamla filmer är orörda. Klipp: `assets/karaktarer/leopard-hund-gris-prov.mp4`, bild: `assets/karaktarer/leopard-hund-gris-fore-efter.jpg`. Talen ligger under `egna` i `assets/karaktarer/nystil.json`.
- **Armar uppåt:** högst 30° över vågrätt och inskjutna, så att de sitter fast vid kroppen. De är korta och hängöronen ligger över dem, så i hurra syns bara tassarna.
- **Renare delar:** de mörka fläckarna på benen är borta (`lagg`, bara i `cut-krita/`).
- **Sitter på golvet** med fötterna framåt och **sover på sidan** med en arm framför sig.
- **Ansikten:** tydligare skeptisk (ett öga halvstängt), överraskad, busig och fnissar.
- **Svans och hängöron** är mjuka och följer efter rörelsen, svansen viftar när hunden är glad.
- **Lekar** (`verktyg/rigg-lek.js`): äpple, gräva, rutschkana med stege, gunga. Äpplet täcker en del av munnen när hunden tuggar.
