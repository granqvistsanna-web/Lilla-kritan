# fframes_three_d 1.5.0 med en lapp

Kopia av crates.io-versionen med en ändring: ett blandat material som skriver djup (glTF MASK, korten i boken) kastar
bildpunkter med alfa under 0,5, som three.js `alphaTest`. Utan den skriver kortets genomskinliga del djup över hela
rektangeln, och ett kort längre bak som ritas efter får ett hål (072: kullen bakom granen visade skuggkroppen).
Ändringen är märkt `Lilla Kritan` i `src/gpu/mod.rs` och `src/gpu/scene.wgsl`. 1.5.1-rc.0 har samma beteende (18/12).
Används med `[patch.crates-io]` i avsnittens Cargo.toml.
