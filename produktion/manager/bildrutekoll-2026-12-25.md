# Bildrutekoll 25/12

Alla 35 filmer är kontrollerade. Ingen kod eller film är ändrad och inget är renderat.

## Verkliga fel först

**Gamla 104 engelska** (`produktion/kritans-resa/nalle-flow/film/avsnitt-104-en.mp4`, inte publicerad, status granska). Den nya `avsnitt-104-en-fframes.mp4` har inte felen.

| Tid | Fel | Längd |
|---|---|---|
| 0:32.9 | giraffen och träden försvinner | 1 ruta |
| 0:35.4 | den gula ljuslinjen runt giraffen hoppar tillbaka (svagt) | 1 ruta |
| 0:39.3 | giraffen och träden försvinner | 1 ruta |
| 1:59.9 | nästan svart bild, bara nallen kvar | 1 ruta |
| 2:10.3 | nästan svart bild, bara nallen kvar | 2 rutor |
| 2:15.1 | det orange fältet försvinner mitt i svepet, landskapet blinkar fram | 2 rutor |
| 2:20.7 | solteckningen försvinner | 1 ruta |
| 2:46.3 | gula lodräta streck | 1 ruta |
| 3:02.3 | gula lodräta streck (svagt) | 1 ruta |

Resans mappar har många lika stora bilder (`stopp`: 420 av 487), så `verktyg/egna-matt.py` bör köras före nästa rendering av en bussfilm.

**Inga andra utbytta, försvunna eller felfärgade delar hittades** i de rutor som granskades, inte heller i svenska 104 (publiceras 6/1), 106, 107 eller 108.

**Ett annat fel, i 110:** vid **0:44.00** (ruta 1320) står nallen redan i sitt nya läge medan bakgrunden bakom (strutsen) fortfarande är den gamla, i en enda ruta (1/30 s). Det är ett klipp som hamnar en ruta fel, inte renderfelet, så en ny rendering rättar det inte. Det syns knappt. **Rättat 25/12 kl. 14**, tillsammans med samma fel vid 0:40,5 (`kapa_med_plattan` i `produktion/kritans-resa/nalle-flow/lagg-pa-flod.py`).

## Vad kontrollen inte ser

- **”0 fel” betyder att inget hittades, inte att filmen är bevisat ren.** `qa-blixt.py` ser bara enstaka rutor, och `kolla-rutor.py` räknar följder på sju rutor eller fler som rörelse. **115 hade 43 felritade rutor** som den här kollen inte såg; de hittades genom att jämföra två renderingar. Ge bilderna egna mått, eller jämför två renderingar, före en slutrendering.
- Utöver bussfilmerna missar `qa-blixt.py` en del: i gamla 104-en tog den 2 av 9 fel. Bara bussfilmerna (104, 104-en, 106, 107, 108) har fått den extra hacksökningen på 1–2 rutor.
- Båda verktygen räknar i gråskala. Ett rent färgbyte med samma ljushet kan missas.
- Högst 15 rutföljder per film är tittade på (de starkaste), plus alla träffar från `qa-blixt.py`.

## Kontrollerade filmer

`qa-blixt.py` = antal misstänkta rutor. Följder = `kolla-rutor.py --grans 20`, mest krita och rörelse. ”Lika mått” = bilder i projektets mediamapp som delar exakt mått med minst en annan (riskgruppen).

| Film | Verkliga fel | qa-blixt / följder | OnePipeline i koden | Lika mått | Rendera om? |
|---|---|---|---|---|---|
| 109 | 0 | 0 / 30 | ja | 38 av 46 | nej |
| 114 (utan röst) | 0 | 0 / 41 | ja | 19 av 38 | nej |
| 115 (snabb) | 0 hittade här, men se ovan | 0 / 31 | ja | 37 av 51 | nej, redan rättad (egna mått) |
| 104-en-fframes | 0 | 0 / 39 | ja (`EN_KONTEXT=1`) | resans mappar, se nedan | nej |
| 110 | 1 klippfel, 0:44.00 | 1 / 65 | ja (`EN_KONTEXT=1`) | resans mappar | bara om klippet ska rättas |
| 105 | 0 | 0 / 6 | ja | 22 av 29 | nej |
| 091-en | 0 | 0 / 43 | ja | 40 av 45 | nej |
| 099-en | 0 | 3 / 39 | ja | 15 av 18 | nej |
| 103-en | 0 | 1 / 125 | ja | 35 av 39 | nej |
| ABC-b4 (`packa-b`) | 0 | 3 / 62 | ja | **0 av 45** | nej |
| Pussel I–L (Rust) | 0 | 0 / 17 | ja | 1 155 av 1 344 | nej |
| 113 (v3 hel, 960 × 540) | 0 | 0 / 38 | ja | **0 av 45** | nej |
| 091 (v6, svenska) | 0 | 0 / 36 | ja | 40 av 45 | nej |
| 092 (rummet) | 0 | 2 / 195 | ja | 15 av 24 | nej |
| 094 | 0 | 0 / 117 | ja | inga bilder i `media/` | nej |
| 097 | 0 | 0 / 49 | ja | 24 av 30 | nej |
| 102 | 0 | 0 / 31 | ja | 12 av 14 | nej |
| 103 (sv) | 0 | 0 / 123 | ja | 35 av 39 | nej |
| 112-rörelser | 0 | 1 / 12 | ja | 26 av 42 | nej |
| 114-rörelser | 0 | 0 / 7 | ja | 19 av 38 | nej |
| 104 (sv, schemalagd) | 0 | 1 / 53 + hacksökning | se nedan | resans mappar | nej |
| **104-en (gamla filen)** | **9** | 2 / 50 + hacksökning | se nedan | resans mappar | ja, ersatt av 104-en-fframes |
| 106 | 0 | 1 / 46 + hacksökning | se nedan | resans mappar | nej |
| 107 | 0 | 1 / 58 + hacksökning | se nedan | resans mappar | nej |
| 108 | 0 | 0 / 69 + hacksökning | se nedan | resans mappar | nej |
| 091-de | 0 | 0 / 50 | ja | 40 av 45 | nej |
| 099 (sv) | 0 | 5 / 42 | ja | 15 av 18 | nej |
| 099-pl | 0 | 3 / 43 | ja | 15 av 18 | nej |
| 103-pl | 0 | 0 / 129 | ja | 35 av 39 | nej |
| Dinoland stenar (en) | 0 | 0 / 77 | **nej** | 11 av 16 | nej |
| Gissa ljudet hemma | 0 | 0 / 157 | ja | 236 av 253 | nej |
| Gissa ljudet instrument | 0 | 3 / 162 | ja | 100 av 106 | nej |
| Gissa ljudet v2 | 0 | 0 / 301 | ja | 87 av 95 | nej |
| Gissa ljudet liggande | 0 | 0 / 478 | ja | 76 av 81 | nej |
| Fordon (tittut) | 0 | 0 / 24 | ja | inte räknat | nej |

**OnePipeline:** kolumnen gäller koden i dag. Ändringen kom 24–25/12, så filmer renderade före dess kan vara gjorda med flera GPU-kontexter. Bussfilmerna: `stopp`, `utsidan` och fikan har en kontext bara med `EN_KONTEXT=1`. `savann-prov` och Dinoland `stenar-till-frukten` kör `MaxPerformance`.

**Lika mått:** gör måtten unika innan något av projekten renderas nästa gång (`format/fframes.md`).

Inte med i kollen: ABC Q och W (nuvarande filmer är arkiverade och inte gjorda i fframes), 072, 101 (utkast), Gissa-shortsen och sångintrona.
