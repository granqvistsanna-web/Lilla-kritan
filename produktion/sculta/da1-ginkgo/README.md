# DA-1 ginkgo

Ett ginkgoträd för variation i mellanplanet på alla platser.

- **Form (v4, Sanna 20/12: "the leaf tree looks just to video game"):** mjuk bilderboksginkgo: stam som svänger lite, grenar som syns, och sju oregelbundna, tillplattade lövmassor i våningar (platt undersida, rund ovansida, mjukt naggad kant), gulgrönt och ljusare upptill. Inga enskilda blad. Ca 6,3 m högt.
- **Delar:** `stam`, `grenar`, `massa0`–`massa6` (material `krona_0`–`krona_2`). UV med `unwrap()`.
- **Textur:** lövmassorna ser bäst ut med bara prickarna och kritkornet (ingen bladtextur).
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out ginkgo.glb --render ginkgo.png --view quad ginkgo.sculta`
- **Stillbild:** `../da1-barrtrad/trad-scen.jpg`.
