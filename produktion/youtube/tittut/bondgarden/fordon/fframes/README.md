# Tittut med fordonen i fframes

Sandlådan byggs i three.js (`../sandladan/sandladan.js`, stillbilder med `?vy=hel|hej|…`) och exporteras hit:

    node produktion/fframes-bok/exportera-scen.mjs produktion/youtube/tittut/bondgarden/fordon/sandladan produktion/youtube/tittut/bondgarden/fordon/fframes/data

Rundorna, kameran och ljudet står i `src/lib.rs`; fordonen är riggarna i `scen.glb` (sandladan.js `RIGG`) och flyttas efter namn.

    cargo build --release
    target-rust/release/tittut_fordon strip 5s..end -n 32
    bash verktyg/rendera-plats.sh target-rust/release/tittut_fordon render -o $PWD/produktion/youtube/tittut/bondgarden/fordon/fframes/film/fordon.mp4

Fallgropar: exportera-scen bakar texturers `repeat` i hela geometrins uv (klossarnas sidor fick därför egen bild utan upprepning), och fframes har ingen MirroredRepeat (kullarna bakas i en bred bild).
