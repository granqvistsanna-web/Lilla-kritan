# Tittut med fordonen i fframes

Sandlådan byggs i three.js (`../sandladan/sandladan.js`, stillbilder med `?vy=hel|hej|…`, utseendet sedan 2026-12-25 står i `../plan.md`) och exporteras hit:

    node produktion/fframes-bok/exportera-scen.mjs produktion/youtube/tittut/bondgarden/fordon/sandladan produktion/youtube/tittut/bondgarden/fordon/fframes/data

Rundorna, kameran och ljudet står i `src/lib.rs`; fordonen är riggarna i `scen.glb` (sandladan.js `RIGG`) och flyttas efter namn.

    cargo build --release
    target-rust/release/tittut_fordon strip 5s..end -n 32
    bash verktyg/rendera-plats.sh target-rust/release/tittut_fordon render -o $PWD/produktion/youtube/tittut/bondgarden/fordon/fframes/film/fordon.mp4

Efter varje ändring av en väg, ett gömställe eller en sak: inget går genom något, och ingen vänder på stället.

    SPAR=/tmp/spar.json target-rust/release/tittut_fordon timeline > /dev/null && python3 produktion/youtube/tittut/bondgarden/fordon/fframes/kontroll.py /tmp/spar.json

`kontroll.py` har sakernas mått (samma som `GOM` i sandladan.js: flyttas en sak, flytta den där också). `OVAN=1` före `strip`/`frame` visar sandlådan rakt uppifrån. Ett gömställe eller en kik provas först som stillbild: `sandladan/index.html?vy=hel&stall=traktor,-0.52,-0.54,0` (namn, x, z, vänd 0/1, arm°; flera med `;`). Färgerna och ljusen står på ett ställe, `F` och `L` i sandladan.js, och provas med `&f=gravskopa:4E535C,fyrkant:5BA3E8,_sol:2.6`; en ny färg behöver bara exporteras, inte byggas. Vyerna i `lib.rs` och `KAM` i sandladan.js ska ha samma tal.

Fallgropar: exportera-scen bakar texturers `repeat` i hela geometrins uv (klossarnas sidor fick därför egen bild utan upprepning). Den vita väggen bakom sandlådan får inte kasta skugga (solen står bakom den, `lib.rs` stänger av det).
