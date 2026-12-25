# Bildrutekoll 25/12: delrapport

14 av 35 filmer är kontrollerade. Resten körs i natt efter 22.00, på chefssessionens signal. Ingen kod eller film är ändrad och inget är renderat.

## Verkliga fel först

**Inga utbytta, försvunna eller felfärgade delar hittades** i de rutor som granskades.

**Ett annat fel, i 110:** vid **0:44.00** (ruta 1320) står nallen redan i sitt nya läge medan bakgrunden bakom (strutsen) fortfarande är den gamla, i en enda ruta (1/30 s). Det är ett klipp som hamnar en ruta fel, inte renderfelet, så en ny rendering rättar det inte. Det syns knappt.

## Vad kontrollen inte ser

- Båda verktygen jämför varje ruta med grannarna. **Ett utbyte som håller i sig ett helt klipp syns inte** (som när 113:s tandborste blev korallröd en hel körning). Filmer med många lika stora bilder behöver även tittas igenom.
- Båda räknar i gråskala. Ett rent färgbyte med samma ljushet kan missas.
- Högst 15 rutföljder per film är tittade på (de starkaste), plus alla träffar från `qa-blixt.py`. För 092 (195 följder) och 103-en (125) finns bilder bara för de första 80, så resten är inte sedda.

## Kontrollerade filmer

`qa-blixt.py` = antal misstänkta rutor. Följder = `kolla-rutor.py --grans 20`, mest krita och rörelse. ”Lika mått” = bilder i projektets mediamapp som delar exakt mått med minst en annan (riskgruppen).

| Film | Verkliga fel | qa-blixt / följder | OnePipeline i koden | Lika mått | Rendera om? |
|---|---|---|---|---|---|
| 109 | 0 | 0 / 30 | ja | 38 av 46 | nej |
| 114 (utan röst) | 0 | 0 / 41 | ja | 19 av 38 | nej |
| 115 (snabb) | 0 | 0 / 31 | ja | 37 av 51 | nej |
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

**OnePipeline:** kolumnen gäller koden i dag. Ändringen kom 24–25/12, så filmer renderade före dess (bland annat 105, 091, 091-en, 099-en, 092) kan vara gjorda med flera GPU-kontexter.

**Lika mått:** bara 113 och `packa-b` ger varje bild ett eget mått. Mest rör det sig om figurdelar på 1024 × 1024. Gör måtten unika innan något av de andra projekten renderas nästa gång (`format/fframes.md`).

## Lika mått och OnePipeline för de filmer som återstår

| Projekt | Lika mått | OnePipeline |
|---|---|---|
| 094 | inga bilder i `media/` | ja |
| 097 | 24 av 30 | ja |
| 102 | 12 av 14 | ja |
| 103 (sv, pl) | 35 av 39 | ja |
| 099 (sv, pl) | 15 av 18 | ja |
| 091-de | 40 av 45 | ja |
| 112 | 26 av 42 | ja |
| Kritans resa `stopp` | 420 av 487 | **bara med `EN_KONTEXT=1`** |
| Kritans resa `gard` / `savann-prov` / `intro` / `utsidan` | 45 av 61 / 11 av 25 / 2 av 13 / 0 av 9 | ja / **nej** / ja / bara med `EN_KONTEXT=1` |
| Dinoland `stenar-till-frukten` | 11 av 16 | **nej (`MaxPerformance`)** |
| Gissa ljudet: hemma / instrument / v2 / liggande | 236 av 253 / 100 av 106 / 87 av 95 / 76 av 81 (ungefärligt, ur `delar/` och datafilerna) | ja |

**Störst risk bland dem som återstår:** Dinoland-filmen (flera GPU-kontexter och lika mått) och Kritans resa 104, 106 och 108. Deras renderingsskript sätter inte `EN_KONTEXT=1`; det gör bara djungeln, floden och `NALLE=fframes`.

## Filmer kvar (21)

094, 097, 102, 103, 112-rörelser, 114-rörelser, 104, 104-en, 106, 107, 108, 091-de, 099, 099-pl, 103-pl, Dinoland stenar (en), Gissa ljudet hemma, instrument, v2 och liggande, fordon (tittut).

Inte med i listan: ABC Q och W (nuvarande filmer är arkiverade och inte gjorda i fframes), 072, 101 (utkast), Gissa-shortsen och sångintrona.

## Fortsätt i natt

Kör från repots rot, i bakgrunden. De 14 första filmerna tog drygt en timme. Resultaten hamnar i `/tmp/bildrutekoll/`.

```bash
cd /Users/sannagranqvist/Documents/Lilla-kritan && mkdir -p /tmp/bildrutekoll && A=avsnitt Y=produktion/youtube R=produktion/kritans-resa/nalle-flow/film && while IFS='|' read -r k f; do bash verktyg/rendera-plats.sh bash -c 'python3 -B verktyg/qa-blixt.py "$1" >"/tmp/bildrutekoll/$2.blixt"; python3 -B avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/kolla-rutor.py "$1" --ut "/tmp/bildrutekoll/$2" --grans 20 >"/tmp/bildrutekoll/$2.rutor"' _ "$f" "$k" </dev/null; echo "$k klar"; done <<EOF
094|$A/094-frukten-dansar/scener/frukten/frukten.mp4
097|$A/097-motsatser-i-boken-2/fframes/film/097-v7-musik.mp4
102|$A/102-tittut-i-skogen/fframes/film/prov-steg6.mp4
103|$A/103-vad-gor-djuren-i-boken/film/avsnitt-103.mp4
112-rorelser|$A/112-vad-gor-kaninen/rorelser/rorelser-prov.mp4
114-rorelser|$A/114-kaninens-dag/rorelser/rorelser-prov.mp4
104|$R/avsnitt-104-flow-nalle.mp4
104-en|$R/avsnitt-104-en.mp4
106|$A/106-bussen-till-isen/film/avsnitt-106-forhandsvisning.mp4
107|$A/107-bussen-till-djungeln/film/avsnitt-107-forhandsvisning.mp4
108|$A/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4
091-de|$A/091-leoparden-bygger-en-lekplats-i-boken/film/avsnitt-091-de.mp4
099|$A/099-dinon-och-agget-i-boken/film/avsnitt-099.mp4
099-pl|$A/099-dinon-och-agget-i-boken/film/avsnitt-099-pl.mp4
103-pl|$A/103-vad-gor-djuren-i-boken/film/avsnitt-103-pl.mp4
dinoland-stenar-en|produktion/da2/stenar-till-frukten/kritig/dinoland-stenar-till-frukten-en.mp4
gissa-hemma|$Y/mix/gissa-ljudet-hemma/gissa-ljudet-hemma.mp4
gissa-instrument|$Y/mix/gissa-ljudet-musikinstrument/gissa-ljudet-musikinstrument.mp4
gissa-v2|$Y/mix/gissa-ljudet-v2/gissa-ljudet-v2.mp4
gissa-liggande|$Y/mix/gissa-ljudet-liggande/gissa-ljudet-liggande.mp4
fordon-tittut|$Y/tittut/bondgarden/fordon/fframes/film/fordon.mp4
EOF
```

Träfflistan står i `<namn>.rutor` och bilderna (före, rutan, efter) i mappen `<namn>/`.
