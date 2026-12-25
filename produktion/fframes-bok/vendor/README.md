# fframes_three_d 1.5.0 med lappar

Kopia av crates.io-versionen med en ändring: ett blandat material som skriver djup (glTF MASK, korten i boken) kastar
bildpunkter med alfa under 0,5, som three.js `alphaTest`. Utan den skriver kortets genomskinliga del djup över hela
rektangeln, och ett kort längre bak som ritas efter får ett hål (072: kullen bakom granen visade skuggkroppen).
Ändringen är märkt `Lilla Kritan` i `src/gpu/mod.rs` och `src/gpu/scene.wgsl`. 1.5.1-rc.0 har samma beteende (18/12).
Lapp 2 (18/12): ett sådant urklipp kastar också skugga genom alfa. Ett eget skuggpass (`src/gpu/shadow_alpha.wgsl`,
`shadow_alpha_pipeline` i `src/gpu/mod.rs`) läser kortets bild och kastar bildpunkter under gränsen, som three.js
`customDepthMaterial` med alphaTest. Förut kastade inget blandat material skugga alls. Avsnittet väljer själv vilka
urklipp som kastar (072: bara fågeln; korten har skuggkroppar och kaninen är FrontSide, som i three.js inte kastar).

Lapp 3 (18/12): skärpedjupet som three.js BokehPass. `Camera::bokeh(avstånd, aperture, maxblur)` (`src/camera.rs`) räknar
BokehPass-talen till bildpunkter (tapparna sprids till 0,4 · bildbredden) och `Focus::max_blur` sätter taket i
`src/gpu/mod.rs` (förut fast 1,6 · blur, högst 40 px). Avsnittet ger samma tal som uppslag.js djupskarpa (072:
aperture · 1,8, maxblur · 1,5 och fokus på figuren). CPU-vägen bryr sig inte om taket.

Lapp 4 (18/12): urklippen (blandade, skriver djup, alfagräns 0,5) skriver också djupnyckeln som skärpedjupet läser
(`scene_targets` i `src/gpu/mod.rs`). Förut skrev bara ogenomskinliga material nyckeln, så ett urklipp fick oskärpan från
det som låg bakom: 072:s kanin blev suddig och blek framför den suddiga granen (Sanna 2026-12-18, 0:40). three.js gör
samma sak med `customDepthMaterial`.
 en geometri utan UV bredvid urklipp med UV gav fel bild på ett annat kort (072: fågelns kontaktskugga
visade drivan). Ge alltid UV, även nollor.
Lapp 5 (21/12): kritlooken från three.js `kritKropp` och `konturMaterial` (DA-2 Stenar till frukten, `&kritig`).
`Material::krita = Some(Krita { … })` (`src/material.rs`). Varje bildpunkt läser vilopositionen och vilonormalen, så
kornet sitter fast på kroppen när den rör sig. De ligger i två nya punktattribut (12, 13: `rest`, `rest_n` i `Vertex`,
`src/gpu/mod.rs`, ur geometrins egna punkter, som skinningen lämnar orörda). Kroppen får skuggstreck, mjuk volym, ljusa
streck upptill och mörkare kant. Kanten läser vilonormalen vriden med meshens vridning i världen (`Krita::rot`, som
three.js `normalMatrix`). En kontur (`linje`) får papperets tänder i rutor om 1,5 px räknade nerifrån som
`gl_FragCoord`. Shaderkoden är `krita_kropp` i `src/gpu/scene.wgsl`, med samma formler och tal. Bara GPU-vägen.
Jämfört med filmen ligger strecken på samma ställen (20 s, 21/12).

Används med `[patch.crates-io]` i avsnittens Cargo.toml.

## Inte lappat: flera GPU-rörledningar i `fframes_skia_renderer` (läst 2026-12-25)

`SkiaPipelineConcurrencyPolicy::MaxPerformance` ger enstaka bildrutor där en figur får en annan figurs del eller saknar en
egen (113: 4–15 av 5 000, olika varje rendering; `OnePipeline` gav tre identiska renderingar utan fel). Filmerna kör därför
`OnePipeline` (se Fallgropar i `format/fframes.md`). Källkoden lästes utan att något byggdes:

- Rust-lagret skickar aldrig ett Skia-objekt mellan rörledningarna: varje tråd har sin egen `DirectContext` och sina egna
  sparade bilder (`skia_pipeline.rs:469`, `render/mod.rs:139-171`), och delbilderna är lata rasterbilder över mediats egna
  bildpunkter (`render/image.rs:21-45`). Felet ligger alltså under Rust, i Skia (Ganesh/Metal) eller Metal. Orsaken är okänd.
- Det rörledningarna delar är en enda `MTLCommandQueue` utan lås (`backends/metal.rs:33/45, 134-137`, `backends/mod.rs:104-112`).
- En rotlagning skulle börja i `SkiaMetalCtx::create_context` (`backends/metal.rs:132-138`): en egen kommandokö per
  rörledning (`device.new_command_queue()` i en ny `mtl::BackendContext`). Inte provat. Hjälper inte det: ett gemensamt
  kölås, `MIPMAP_SCALE = 0.0` (`render/mod.rs:1284`) eller `reduce_ops_task_splitting = No` (`backends/metal.rs:127`),
  och körning med `MTL_DEBUG_LAYER=1 MTL_SHADER_VALIDATION=1`.
- Att lappa: kopiera craten (716 kB, version 1.5.0 kvar, `tests/` och `examples/` med eller strukna ur dess Cargo.toml) hit
  och lägg en rad i `[patch.crates-io]` som för `fframes_three_d`. `skia-safe` 0.153.3 är oförändrad, så Skia byggs inte om.
- Prov att mäta med: `produktion/fframes-bok/prov/tre/` (tre figurer i en bildruta, jämför flera rörledningar mot en).
