# DA-1 ormbunkar (3D-kit)

Ormbunksfältet i 101 (Sanna 20/12: *"also create another asset for ormbunksfält"*). Tre plantor i Sculta som byggs till en vägg som dinorna går bakom och som triceratopsen kan gå igenom. Ska ersätta den platta ormbunksväggen (`scen_ormvagg` i `utkast-5/src/scenprov.rs`) och korten (`ormbunke-1..4.png`).

- **Form:** varje planta är en fot och 5–9 bågformade blad ur samma punkt. Varje blad är **ett** rutnät (`sheet`) med en kort kal stjälk, en mittnerv och stora, rundade småblad i par, som lutar mot spetsen och blir mindre utåt, och sist ett ovalt spetsblad. Vart tredje blad är lågt och brett, så att väggen är tät ända ner mot marken. Inga booleaner (de klarade inte `--strict`).
- **Storlekar:** `ormbunke-liten` 0,6 m (5 blad), `ormbunke-mellan` 1,2 m (7 blad), `ormbunke-stor` 2,0 m (9 blad). Bredd ca 0,7 / 1,4 / 2,3 m.
- **Färger:** `orm_mork` #3F8A70, `orm_mellan` #4E9A78, `orm_ljus` #63AD72 (bladen turas om), `orm_fot` mörkare teal. sRGB.
- **Delar:** `fot`, `blad0` … `bladN`. Varje blad är en egen nod med identitetstransform (världsplacering bakad). Vridpunkten (bladets fot) och bladets riktning står i `rigg.json`.
- **Bygga:** `python3 bygg.py && for p in liten mellan stor; do npx -y sculta-3d eval --strict --scene --out ormbunke-$p.glb --render ormbunke-$p.png --view quad ormbunke-$p.sculta; done`, sedan kopiera GLB:erna till `avsnitt/101-var-ar-mamma/utkast-5/modeller/`.
- **Förhandsbilder:** `forhandsvisning/` ritar plantorna som filmen (oupplyst färg × kritkorn, ljusare konturskal): `node forhandsvisning/bild.mjs kit <png>` och `… falt <png>`. Resultat i `avsnitt/101-var-ar-mamma/film/scenprov/ormbunke-kit.png` och `ormbunksfalt.png`.

## Till laddaren i `utkast-5/src/lib.rs`

1. **Filerna:** `modeller/ormbunke-liten.glb`, `ormbunke-mellan.glb`, `ormbunke-stor.glb`. Ladda hela filen (alla noder), inte en `del` som i `SAKER`: `inst.find(del)` behåller bara en nod.
2. **Material:** som träden: `Material::unlit(färgen ur GLB)` med `kritkorn.png` (eller `lov.png`, svagt), `cast_shadow = false`, konturskal med `skal_tjock(&geo, 0.03 / skala)` i `ljusare(0x1F5A4A, 0.22)`, `Side::Back`. I maskerna som sakerna. Bladen är tunna (0,4–1,2 cm), så ge dem `Side::Double` om baksidan ska synas.
3. **Svaj och böja undan:** varje `bladN` är en egen nod. Baka geometrin (`world_matrix`, nollställ noden), flytta den så att vridpunkten är origo och lägg den i en grupp vid vridpunkten. Vridpunkterna i `rigg.json` är i Sculta-koordinater, i GLB/filmen `(x, z, −y)`. Svaj: vrid gruppen några grader kring axeln vinkelrätt mot bladets riktning (`riktning_grader`, från +X i Sculta), olika fas per blad. Triceratopsen: luta bladen bort från hans väg, mest de som pekar mot honom. Böjningen sker vid foten, så ett blad som böjs mycket kan gå ner i marken: håll vinkeln så att spetsen stannar över Z 0 (lägst ca 0,03 m vid vila).
4. **Placering i scen E:** `vagg-e.json` (gjord av `vagg_e.py`) är 49 plantor i filmens koordinater, `[glb, x, z, vridning kring y, skala]`: tre rader vid x 2,2 / 2,9 / 3,6 bakom dinon (x 0,3, z −1,2), z −7 till 8,4, stigen z 0,9–3,3 öppen som i kortväggen. Främre raden mellan och små, bakre stora. Sortera bakifrån som korten om de ritas genomskinliga.
5. **Vikt:** 23 000 / 36 000 / 46 000 trianglar per planta, ca 1,7 miljoner för väggen. Blir det tungt: färre rader i `bygg.py` (`R = 16 * par + 60`) eller `decimate` i Sculta.
6. **Marken:** foten är en låg kupol som sjunker in 3–10 cm i marken, så inget svävar. Bladen börjar ca 2–5 cm upp.
