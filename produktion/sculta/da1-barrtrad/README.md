# DA-1 barrträd

Ett förhistoriskt barrträd för variation i mellanplanet på alla platser (*Världen*: ormbunkar, kottepalmer, barrträd, ginkgo).

- **Form:** fyra mjuka, hängande våningar med vågig kant, förskjutna längs en stam som lutar lite, mörkast nederst. Organiskt, inte en julgran. Ca 7 m högt.
- **Delar:** `stam`, `vaning0`–`vaning3`. UV med `unwrap()`.
- **Textur:** våningarna (`barr*`) kan få `../da1-kottepalm/tex/blad.png`, stammen 101:s `bark.png`.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out barrtrad.glb --render barrtrad.png --view quad barrtrad.sculta`
- **Stillbild:** `trad-scen.jpg` (barrträdet, kottepalmen och ginkgon med mamman, dinon och ägget).
