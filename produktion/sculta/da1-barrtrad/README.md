# DA-1 barrträd

Ett förhistoriskt barrträd för variation i mellanplanet på alla platser (*Världen*: ormbunkar, kottepalmer, barrträd, ginkgo).

- **Form (v2, Sanna 20/12: "work more on trees"):** fem mjuka, kupiga våningar med vågig fåll (sedda uppifrån som en blomma), på en rak stam (Sanna: "looks still to sne"), med ojämn handritad fåll (två vågor och en buckla per våning, lätt skev med lattice), rund topp, mörkast nederst men ljusare än v1. Ca 6,5 m högt.
- **Delar:** `stam`, `vaning0`–`vaning4`. UV med `unwrap()`.
- **Textur:** våningarna (`barr*`) kan få `../da1-kottepalm/tex/blad.png`, stammen 101:s `bark.png`.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out barrtrad.glb --render barrtrad.png --view quad barrtrad.sculta`
- **Stillbild:** `trad-scen.jpg` (barrträdet, kottepalmen och ginkgon med mamman, dinon och ägget).
