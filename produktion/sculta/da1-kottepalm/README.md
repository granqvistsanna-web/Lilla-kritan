# DA-1 kottepalm

Kottepalmen till Ormbunksängen (101, rad 06c–07: mamma sträcker halsen och äter ur den) och till mellanplanet på alla platser. Dinosauriernas växt i stället för ett lövträd (*Världen* i `format/kritans-dinoaventyr.md`).

- **Form (v2, Sanna 20/12: "more organic", "taller", "klasar av red fruits"):** stammen 3,3 m, lutar och böjer sig lite, med rotfot och ojämna ringar. En ojämn fontän av långa breda blad med släta kanter i tre kransar: svagt skålade, olika långa och olika mycket hängande. En ockra kotte i mitten, tre klasar röda runda frukter under kronan. Bladen når ca 4,4 m; mamman (skala 2,57) når frukterna och de nedersta bladen.
- **Färger (Sanna: "the coloring need work"):** ljusare och friskare gröna än trädet (mörkast nederst), varm ljus stam, röda frukter i tre toner. Riktningen är 101:s `TRAD`-prov.
- **Delar:** `stam`, `blad0`–`blad18`, `kotte`, `klase0`–`klase2` och `klase0_stjalk`–`klase2_stjalk` (egna delar, så att bladen och klasarna kan vaja). UV med `unwrap()` för kritkornet.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out kottepalm.glb --render kottepalm.png --view quad kottepalm.sculta`
- **Stillbilder:** `kottepalm-scen.jpg` (mamman och dinon bredvid för storleken) och `kottepalm-nara.jpg` (`kottepalm-nara-textur.jpg` med texturerna), i 2D-utseendet med `../da1-scen/`.
- **Texturer (Sanna: "generate texture in flow to use for leafs and fruits"):** `tex/blad.png` och `tex/frukt.png` är ljushetskartor (176–255, som `bark.png`) ur Flow-bilderna `tex/flow-blad-original.jpg` och `tex/flow-frukt-original.jpg` (Nano Banana 2.1, bark-bilden som stilreferens, 0 krediter), gjorda med `python3 tex/ljushet.py <original> <karta>`. Sakens färg × kartan, i stället för kritkornet. Stammen använder 101:s `bark.png` (`avsnitt/101-var-ar-mamma/utkast-5/modeller/bark.png`, Flow `da1-texturer`). Materialen: `blad_*` → blad, `frukt*` och `kotte` → frukt, `stam` → bark.
- **Kontur i filmen:** förslag `0x2F6A50` (bladens ton).
