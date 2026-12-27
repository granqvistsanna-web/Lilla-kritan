# Avsnitt 116 – Borsta tänderna på bondgården

**Status:** slutrenderad 2026-12-25 (Sanna: *"116 approved, final render it"*, efter rättning av tandkrämen och hästens mun): [film/116-borsta-tanderna-pa-bondgarden.mp4](film/116-borsta-tanderna-pa-bondgarden.mp4), 2:51,5, 1080p, −14,1 LUFS, med prenumerera-kortet. `film/116-scen.mp4` är samma film utan kortet och används i mixen. Sanna godkände slutfilmen med rättningarna 2026-12-25.

113 Borsta tänderna i två minuter med bondgårdens djur (Sanna 2026-12-25: *"make this video with farm animals"*). Den ska ligga sist i Mix på bondgården. Samma badrum, bilder, form och klipp som 113, utan fönsterljus på väggen.

| | |
|---|---|
| **Titel** | Borsta tänderna på bondgården (arbetsnamn) |
| **Figurer (3)** | åsnan (`asnan-ake`, borstar uppe, turkos borste) · hunden (`hunden-hugo`, nere, korall) · hästen (`hasten-hulda`, framme, "en lång, lång rad", gul). Alla ur `premium/` |
| **Platser (1)** | Badrummet, samma som i 113 |
| **Saker** | samma som i 113, inget nytt |
| **Barnet övar på** | borsta uppe, nere, framme och runt · gapa stort · visa tänderna |
| **Sången** | [sang.md](sang.md), [suno.md](suno.md), [rader.txt](rader.txt): 113:s text med tre nya versrader |

Formen, bilden på orden och utsnitten står i 113:s [README](../113-borsta-tanderna-i-tva-minuter/README.md).

## Scenen

En och samma kod för båda filmerna, i `avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/`. `src/video.rs` har rollerna och tiderna, `src/djuren.rs` 113:s djur och `src/djuren_bondgard.rs` den här filmens (mått, armar, kamera, sångens sökväg). Bilderna ligger i `media-bondgard/`.

```bash
cd avsnitt/113-borsta-tanderna-i-tva-minuter/fframes
bash tunn-kant.sh bondgard && python3 bygg-media.py media-bondgard   # bara när bilderna ändrats
bash ../../../verktyg/rendera-plats.sh cargo run --release --features bondgard --bin borsta116 -- frame 20s,86s -o <mapp>
```

- **Tiderna:** alla tider i `video.rs` är 113:s sångtider. `KARTA` i `djuren_bondgard.rs` lägger dem på den här sången, bit för bit, så att 113 är orörd.
- **Introt** är kortare: titeln fyra slag och närbilden på tuben tre (tuben är redan på väg ner).
- **Slutet** är eget, för mellanspelet efter "Var är tänderna?" är 18,5 s utan sång: en i taget tar bort tassarna (2:23–2:30), bubbelstudsen (2:30–2:34), sedan ett tittut till där alla tre visar tänderna på första "Där är dom!" (2:38) och gör ett litet hopp på det andra (`SIST` i `video.rs`). Alla vinkar på "Hej då!".
- **Borstarmen** får inte rycka: `cargo test --release --features bondgard armen -- --nocapture` går igenom hela filmen ruta för ruta.
- **Borsten i handen** är ny på hunden och hästen (posen `borstar`, `BORSTARM` axel 135, L 88), i `premium/uttryck.html` och i Rust. Utseendet är orört.
- **Hästens långa rad** finns bara i filmen (Sanna 25/12: *"can horse mouth be smaller but more teeth seen back in mouth"*): munnen är bara lite bredare än i riggen, och raden går i en båge in i munnen med åtta tänder och en extra kindtand på var sida, mindre och mörkare längst bak (`tandBage`, `delar::tand_bage`).
- **Tandkrämen** (Sanna 25/12: *"polish toothpaste shape"*) är en enda form som smalnar av till en uppvikt topp, ränderna löper ihop i spetsen (`kram()` i `video.rs`, samma i 113).
- **Åsnans öron** ryms i ansiktsbilderna, så de är vidare än de andras (2,25 i stället för 2,8). I munbilderna är öronen kapade.
- **De tre i rad** står glesare än i 113 (352 px i stället för 330), hundens öron låg annars över åsnans kind.
- **Hunden vinkar lägre**, annars försvinner den korta armen bakom örat.

- **Benen** (Sanna 27/12: *"need to fix dog legs and horse legs"*): hundens och hästens ben är originalteckningens igen, med rot ur `verktyg/benrot.py`. Den gamla kapseln ur `langre_rot.py` gav sömmar, svarta flisor och bitar som stack ut. Hästens öron och svans är rättade på samma sätt (`verktyg/ren_rot.py`). Före och efter: `produktion/qa/ben-2026-12-27/`. Renderat 27/12 i `film/qa/116-ben-final.mp4` (samma ljud och kort som `116-qa.mp4`), godkänt av Sanna och schemalagt 24 januari. Mix på bondgården (offentlig sedan 27/12) har kvar de gamla benen.

## Kvar

1. Slutfilmen är godkänd av Sanna 25/12.
2. Miniatyren är klar: `thumbnail/miniatyr-strimma.png` (A, Flow-hjälten, vald av Sanna 25/12).
3. YouTube-texterna är klara ([youtube.md](youtube.md), godkända av Sanna 25/12). Uppladdningen återstår. Titeln nämner djuren, för 031 heter redan "Borsta tänderna på bondgården" på YouTube.

Sist i Mix på bondgården sedan utkast 10, slutrenderingen sedan utkast 11 (25/12).
