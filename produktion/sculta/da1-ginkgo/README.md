# DA-1 ginkgo

Ett ginkgoträd för variation i mellanplanet på alla platser.

- **Form:** rak stam med tre korta grenar in i kronan, en mjuk oregelbunden krona av puffar i gulgrönt (smalare upptill) och en frans av små solfjäderblad (ginkgobladets form med skåran i mitten) runt kanten. Ca 6,5 m högt.
- **Delar:** `stam`, `grenar`, `puff0`–`puff7`, `blad0`–`blad29`. UV med `unwrap()`.
- **Textur:** puffarna (`krona_*`) ser bäst ut med kritkornet; solfjädrarna (`blad_*`) kan få `../da1-kottepalm/tex/blad.png`.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out ginkgo.glb --render ginkgo.png --view quad ginkgo.sculta`
- **Stillbild:** `../da1-barrtrad/trad-scen.jpg`.
