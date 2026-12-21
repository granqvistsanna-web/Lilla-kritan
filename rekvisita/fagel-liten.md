# Den lilla fågeln (två ben, dricker)

En liten, rund sångfågel från sidan, vänd åt vänster. Kroppen är rund och röd-orange med en krämvit fläck på bröstet, och den mörkare röda vingen ligger på kroppen. Det runda huvudet har en kort, spetsig gul näbb. Stjärten är tre rundade fjädrar som pekar upp och bakåt, och benen är två tunna bruna ben med små tår. Ögat och kinden görs i kod; bilden har inget målat ansikte. Platt kritfyllning, mörkare röd kritkant, tunn vit klistermärkeskant.

**I Kritans resa:** 104 Bussen till savannen, formleken. Fågeln står vid kanten av vattenhålet ([vattenhal.md](vattenhal.md)) och doppar näbben när Malin säger *"Här dricker djuren."* (rad 26, `slurp`).

## Status

| Steg | Status |
|---|---|
| 1. Förlaga | ✅ Sanna valde C av fyra 2026-12-21 (`forlagor-abcd.jpg`, *"C"*) → `fagel-forlaga.jpeg` |
| 2–4. Dockark, rigg, dricktest | ✅ godkänd 2026-12-21 (*"Approve"*): `dockark.jpeg` (Flow v2 i 2K), `prov.jpg`, `dricktest.mp4` |

## Bilderna

- **Förlagan:** Flow, Nano Banana 2.1 (0 krediter), projektet `kritans-resa-savann`, strutsens förlaga (`struts-tva/struts-forlaga-2.jpg`) som stilreferens. Receptets förlageprompt med *"a round bright red-orange body with a cream chest, a round red-orange head in profile with a short pointed yellow beak … One small rounded wing in a slightly darker red lies on the body as its own sticker. A short tail of three rounded feathers points up and back. Two thin straight brown legs with small simple feet."* A och B var blå med orange bröst (`original/scene-59-v1/-v2.jpeg`) och smälte ihop med den blå botten och vattnet; C och D röd-orange (`original/scene-60-v1/-v2.jpeg`).
- **Dockarket:** receptets delar-prompt med 6 delar: kroppen hel, huvudet med näbb (utan ansikte, rund botten), vingen, stjärten med skaft och två lika ben (`original/dockark-v1/-v2.jpeg`). v2 valdes för att stjärten redan lutar uppåt som i C; hämtad i 2K som `dockark.jpeg`.

## Riggen

`python3 verktyg/fagel_liten.py assets/rekvisita/fagel-liten fagel` läser `fagel-spec.json` och skriver `cut/fagel-*.png`, `fagel-rigg.json` och `prov.jpg` (vila, näbben nere, klunk). Riggen har samma form som strutsens (`tva_ben`, läses av `djur_tva.Fagel`): huvudet heter `hals` och vrids helt kring sin botten, vingen är inbakad i kroppen, benen är delade i knät (`ben-N` + `fot-N`), det bortre benet lite mörkare. Lagren bakifrån: stjärt, bortre ben, närmre ben, kropp med vinge, huvud.

`--dricka dricktest.mp4` gör ett 8 s prov: fågeln tittar sig om, doppar näbben två gånger (huvudet 62° nedåt, små klunkar, stjärten upp), tittar upp och blinkar.

| Mått | Värde |
|---|---|
| Skala | arkets px × 0,6 |
| Delarnas mitt i riggen | kropp (505, 625), huvud (335, 350), vinge (600, 620), stjärt (810, 500), ben (430, 885) och (530, 890) |
| Vridpunkter | huvud (0,55, 0,92) och stjärt (0,15, 0,85) i delens ruta, benen i höften (0,7, 0,05), knät vid 0,6 av benets höjd |
| Ansiktet | öga (0,42, 0,42) r 16, kind (0,55, 0,62) r 26 `#F7B2A6`, ingen mun (näbben) |
| Kant, skugga | 7 px, `[7, 3, 6, 0.35]` |
