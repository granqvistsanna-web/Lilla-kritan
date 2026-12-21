# Giraffen (fyra ben, profildocka)

En gullig gul giraff från sidan, vänd åt vänster. Kroppen är en mjukt rundad form med stora runda orangebruna fläckar. Den långa halsen och huvudet är **en bit** som reser sig från bröstet, med två korta horn med bruna runda toppar; vridpunkten sitter längst ner på halsen, så att halsen kan böjas när giraffen äter. Det lilla örat är en egen bit bakom huvudet. De fyra benen är långa och raka med en brun hov, de bortre lite mörkare och bakom kroppen, de närmre framför kroppen. Svansen är tunn med en brun tofs. Ögat, kinden och munnen görs i kod; bilden har inget målat ansikte. Platt kritfyllning, mörkare orange kritkant, tunn vit klistermärkeskant.

**I Kritans resa:** första djuret i 104 Bussen till savannen (`avsnitt/104-bussen-till-savannen/manus.md`, stopp 1): halsen syns först över akacian, giraffen äter blad, nallen sträcker på halsen. Följer [`format/djurdocka-profil.md`](../format/djurdocka-profil.md). I provet `produktion/kritans-resa/savann-prov/` var giraffen ett platt klistermärke (`giraff-gul`).

## Status

| Steg | Status |
|---|---|
| 1. Förlaga | ✅ Sanna valde B av tre 2026-12-21 (`forlagor-abc.jpg`, *"B"*) → `giraff-forlaga.jpeg` |
| 2. Dockark | ✅ Sanna 2026-12-21 (*"Approve, do rig test"*); svansen sedan närmare kroppen (*"closer tail to body"*) |
| 3–4. Rigg, riggtest | ✅ godkänd 2026-12-21 (*"Approve"*), `prov.jpg` och `riggtest.mp4` (13 s) |

## Bilderna

- **Förlagan:** Flow, Nano Banana 2.1 (0 krediter), projektet `kritans-resa-savann`, tre varianter (`original/giraff-forlaga-v1–3.jpeg`). Referenser: `elefant-fyra/elefant-forlaga-2.jpg` (stilen) och `giraff-gul/giraff-gul.png` (färgerna). Prompten: receptets förlageprompt med *"The long neck and the head are one sticker piece together: the neck rises from the front of the shoulders and the head is in profile at the top, with two short ossicones with round brown tips and one small rounded ear"*, *"Straight simple legs with a soft rounded brown hoof"*, *"Warm yellow giraffe with orange-brown round spots like the second reference"*.
- **Dockarket:** receptets delar-prompt med 8 delar (kroppen, halsen och huvudet som en bit, örat, fyra ben, svansen), förlagan som enda referens (`original/dockark-v1/-v2.jpeg`). Sedan en Flow-redigering av v2: fjärde benet rakt som de andra, ben 2 och 4 lite mörkare (`original/dockark-fix-v1/-v2.jpeg`), hämtad i 2K (`original/dockark-fix-v2-2k.jpeg`). Flow tog inte bort det målade leendet, så det målades bort för hand med gult från strax ovanför (`dockark.png`); kvar är ett litet hack i hakans linje som inte syns i dockans storlek.

## Riggen

`python3 verktyg/djur_rund.py assets/rekvisita/giraff-fyra giraff` läser `rund-spec.json` och skriver `cut/giraff-*.png`, `giraff-rigg.json` och `prov.jpg`. Inga nya nycklar i skriptet.

| Mått | Värde |
|---|---|
| Bitarna | `bitar` efter plats på arket: kropp (0,74, 0,29), hals och huvud (0,20, 0,36), öra (0,37, 0,17), svans (0,46, 0,42), ben på rad (0,44 / 0,565 / 0,70 / 0,84, 0,80) |
| Kroppen | `kropp_hojd` 1,0, mått i R = halva arkkroppens höjd |
| Hals och huvud | höjd 1,7 av kroppens höjd, mitt (−1,56, −2,0) R, vridpunkt (0,66, 0,92) i bitens ruta (halsens fot) |
| Örat | (0,6, 0,2) i huvudbitens ruta, skala 0,12, bakom huvudet |
| Ansiktet | öga (0,40, 0,24) r 0,03, `oga_hojd` 1,3; kind (0,47, 0,36) r 0,045 `#F0909E`; mun (0,20, 0,40) bredd 0,12, `mun_stil` mörkbrun `#6B3F2A` |
| Benen | `sort: bild`, `ordning` [1, 0, 3, 2] (de mörkare arkbenen bortre), `mork` [0,9, 1, 0,9, 1], `langd` 1,3, `inne` 0,35, platser (−1,05, −0,8, 0,8, 1,05) R, `ben_fram` true |
| Svansen | `sort: ark`, (1,22, −0,15) R, skala 0,6 (närmare kroppen, Sanna 2026-12-21: *"closer tail to body"*) |
| Kant, skugga | 7 px, `[7, 3, 6, 0.35]` |
