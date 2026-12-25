# fframes: nya videor i Rust

Sedan 2026-12-18 görs nya videor i fframes (Rust, GPU) i stället för three.js i Playwright (Sanna: *"this rust workflow is great, lets implement it in the future for all videos"*). En hel bokfilm (072, 3:17) renderas på ca 2 min lokalt; three.js tog 50–60 min. Planen för hur det rullas ut står i `produktion/fframes-utrullning-plan.md`. Den allmänna skillen är `fframes-video` (i `~/.claude/skills/`), utan Lilla Kritan-regler.

**Vad som gäller:**
- Det som är publicerat, schemalagt eller godkänt renderas inte om. Avsnitt som är påbörjade i three.js görs klart i three.js, språkversionerna också.
- Nya Kritans bok-avsnitt börjar från mallen `avsnitt/_mall-kritans-bok/fframes/`. Boken byggs fortfarande i three.js (`storyboard/uppslaget.js`) och sparas som GLB; allt som rör sig skrivs i Rust.
- Kan fframes inte göra något: stanna och säg vad som saknas, gör den scenen i three.js och skriv felet under *Fallgropar* här.

## Delat: crate `kritan` (`produktion/fframes-bok/`)

| Modul | Vad |
|---|---|
| `rader` | radernas tider ur `data/rader.json`: `s`, `m`, `ln`, `sv`, `ord`, `duration`, `rad_vid`; mjukstegen `e`, `e5`, `bump`, `gate`, `gatek` |
| `uppslag` | `bok.glb` + `uppslag.json` in i scenen: korten, pärmen, molnen, matt papper, skuggfläckarna, `skugga` per kort, urklippens skuggor; `DOLJ=namn,namn` döljer noder vid felsökning |
| `ljus` | ljuset som förinställning med sin `gradering`-matris (`vinter`). Ett nytt ljus får en ny matris, passad med `passa.py` |
| `bild` | `WIDTH`, `HEIGHT`, `FPS`, `SKALA` 1,5, `renderer()`, `ram()` (papperet, graderingen, vinjetten 0,12, överlägget), `fokus()` (skärpedjupet), `kritiris()`, `skarm()` |
| `figur` | `FigurKort`: en figur på ett kort, origo i fötterna, baksidan av papper, tonmatrisen per figur, skuggan när kortet fallit |
| `ljud` | ljudlistan ur raderna (`ur_rader`, som `uppslag.js starta()`, med de engelska, tyska och polska djurljuden), `las` (nivåerna som render.mjs), `ljudmapp`, `audio_map` |
| `kamera` | vyerna, glid, push, hold, öppningen, slutet, skärpan per bildruta |
| `bok` | pärmen och fallningen (korten upp och ner) |
| `rigg`, `kanel` | riggmotorn och kaninen som SVG. Nya stilen (knän, platta fötter, mjuka öron och svans): `kanel::rita_ny` och `folj`, med delarna ur `premium/cut-krita/` (092). Gången (`gang: true`) ritar bakre armen med den mjuka `kanel-arm-{l,r}-fram.png` (Sanna 2026-12-25): lägg båda i `media/`, annars hoppar den hela armen fram med vit kant som förut |
| `rigg.uttryck("klurig")` | älgens sex miner på **alla** figurer sedan 2026-12-25 (✅ godkänt av Sanna, bild: `produktion/fframes-uttryck-alla.jpg`): `klurig`, `skeptisk`, `overraskad`, `mallig`, `uttrakad`, `busig` (sneda bryn `bryn_v2`, sned mun `sned`). Talen läggs in i `figurer/<mapp>.json` av `hamta.mjs` ur `verktyg/rigg-nystil.js`; egna tal per figur i `nystil.json` (`egna.uttryck`). Alla på bild: `bash produktion/fframes-bok/prov/figur/uttryck.sh [mapp …]` → `uttryck-ark/`. Fjärilen, lejonet, ödlan och taxen har ingen tunga i `busig`. |
| `ror` | motorns rörelser med samma tal som JS: `let m = Ror::ny(&rigg, "kaninen-kanel")`, `m.ror("klappa", t)` (också `hoppa`, `ga`, `dansa`, `nicka`, `skaka`, `grata`, `satta`, `lagga`, `trappa`, `klattra`, `borsta`, `halla`, `ata-bulle`, `plocka`, `kla-troja` …), `m.rorelse()`, ARMROR (`vinka`, `peka`, `rakna`, `plocka_upp`, `bara`), `m.stund("blyg", tl, None)` och `gang`/`stilla`. `None` för figurens egna rörelser. Figurens RORELSE står i `Tal::figur` (ändra där när `uttryck.html` ändras); prov: `cargo test --release --test ror`. Skriv inte rörelserna på nytt i avsnittet |
| `v2` | de övriga v2-figurerna som SVG, en modul per figur bakom en cargo-feature med modulens namn (`features = ["rut"]`): `v2::rita(mapp, …)`, `v2::rita_med(mapp, …, &Tillagg { sak, .. })` med en sak i handen, sovbilden med zzz när posen har `sovbild: 1` (genom `v2::rita_med`, med `<namn>-sover.png` i `media/`; `sovS`, `zt`, `zut`, se `v2/sov.rs`), `v2::rigg(mapp)`. De äldre modulerna (`kanel`, `ludde`, `hugo`, `disa`, `elsa`, `pip`, `ella`) har egna filer; deras `rita` ritar som filmerna gjordes, och `rita_med` (också genom `v2::rita_med`) ritar som figurens sida med alla delar. Kaninens kläder skickas i `Tillagg.klad` |
| `v2::delar` | motorns delade delar: ligga och golv (`kropp`), tandmunnen, tandborsten, tårarna (`kanslor`), saker i handen (`sak`) och kläderna. Så kopplas de in: `prov/figur/README.md` |
| `kritan_ritar`, `klistermarke`, `fagel` | kritan ritar, siffrorna 1–3, fågeln |

En effekt flyttas till `kritan` när ett andra avsnitt använder den likadant. Byggen delar `target-rust/` i repots rot (`.cargo/config.toml`).

## Ett nytt bokavsnitt

1. Kopiera `avsnitt/_mall-kritans-bok/` (med `fframes/`) till `avsnitt/NNN-namn-i-boken/` och gör storyboarden som förut (`format/kritans-bok.md`, grind 1–5).
2. `storyboard/uppslaget.js` returnerar `KORT` (korten med namn, de namn Rust hittar i GLB:n) och `MARK` (marken). Exportera boken:
   ```bash
   node produktion/fframes-bok/exportera.mjs avsnitt/NNN-namn-i-boken
   node produktion/fframes-bok/exportera.mjs avsnitt/NNN-namn-i-boken --sprak en   # när avsnittet är godkänt och ska översättas
   ```
   `data/bok.glb` (stor, inte i git) skrivs om på en ny dator med samma kommando.
3. `fframes/src/video.rs`: allt med `BYT` – korten som inte fälls upp, vyerna och kamerans plan per rad, figurens plats och rörelser, ljuset, volymerna, kritans teckningar, överlägget. 072 (`avsnitt/072-…/fframes/`) visar en hel bok: rörelser i `kanin.rs`, vägar i `tider.rs`, effekter i `effekter.rs`, kameran i `kamera072.rs`.
4. Figurens delar i `fframes/media/` (kaninens finns). En ny figur görs med skillen `lk-figur`, skrivs som en modul i `produktion/fframes-bok/src/v2/` och får figurprovet (`bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature>`: varje uttryck, pose och rörelse mot JS-riggen, medelfel under 0,5 av 255 och under 34 lokalt) innan den används. Se `produktion/fframes-bok/prov/figur/README.md`.

## Rendera

Från `avsnitt/NNN-namn/fframes/` (`cargo` ligger i `~/.cargo/bin`):

```bash
cargo run --release -- frame 12s,40s -o prov                      # stillbilder
cargo run --release -- strip -n 12 -o prov/strip.png              # kontaktark
cargo run --release -- preview                                     # spelare med ljud
bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/boken/boken.mp4
cargo run --release -- audio render -o ../scener/boken/boken-effekter.wav
cargo run --release -- --sprak en render -o ../scener/boken/boken-en.mp4   # och boken-en-effekter.wav
```

Samma filnamn som three.js-scenen ger, så `satt-ihop.sh`, `qa-film.sh` och feedbacksidan fungerar som förut. Renderingen går genom `rendera-plats.sh` (den tar GPU:n). Molnet behövs inte (GitHub-maskinerna har ingen GPU, och det går fortare lokalt). En ändring renderas om hela på ca 2 min.

## Flytta en delad del från JS

Facit först: `produktion/fframes-bok/facit.mjs` sparar three.js-scenens kamera, kort, figurens (f, p), kritans `#ov` och ljudlistan var 0,5 s. En `kontroll`-binär jämför talen och ett pixelprov bilderna (medelfel under 0,5 av 255). När 072:s delar lyftes till `kritan` (2026-12-18) gav 072 samma 394 bilder (var 0,5 s) och samma effektljud bit för bit före och efter.

För en 3D-scen i `produktion/three-rum/`-stil (som DA-2 Stenar till frukten) ger `node produktion/three-rum/render.mjs <scen> --facit --steg 0.1 --fraga '…' --ut <crate>/facit.json` sidans `window.FACIT_LAGE()` var 0,1 s: kameran, figurernas ben i världen, varje synligt plan och kort (namn, renderOrder, bbox, UV, läge) och ansiktenas tal. Genomgången går i tidsordning från 0. **Ta inte facitbilder med ett hopp direkt till en tid** (`render.mjs <scen> 20 60`): scenen fyller globala värden medan den spelas (Stenar till frukten: kameran var en annan vid 20 s efter ett hopp än i filmen, 21/12). Jämför bilderna med den renderade filmen, och talen med facit.

## Fallgropar

| Fallgrop | Lösning |
|---|---|
| Kort som vänder sig mot kameran (`quaternion.copy(kam.quaternion)`, sprites) ritade i 3D | De ligger parallellt med bildplanet, så bilden är en likformig avbildning: rita dem i SVG med `matrix()` ur tre projicerade hörn, i three.js ordning (renderOrder, sedan längst bort först). Kort bakom kameran hoppas över |
| En fond som inte skriver djup (`depthWrite: false`, renderOrder −1) och en äng ovanpå | Två 3D-bilder: fonden utan dimma, ängen med dimma på genomskinlig botten ovanpå. I en och samma bild skymmer fonden ängen bortom sig |
| three.js `map.repeat/offset` (v uppåt) | Rust har v nedåt: repeat (ru, rv), offset (ou, 1 − rv − ov) |
| Urklipp (glTF MASK) skrev djup med den genomskinliga delen | vendor-lapp 1: alfa under 0,5 kastas, som three.js `alphaTest` |
| Urklipp kastade ingen skugga | vendor-lapp 2: skuggpass med alfa. FrontSide-kort (figurerna) kastar inte, DoubleSide (fågeln) gör |
| Skärpedjupet såg annorlunda ut än BokehPass | vendor-lapp 3: `Camera::bokeh` med three.js-talen (aperture · 1,8, maxblur · 1,5) |
| Figuren blev suddig framför en suddig bakgrund | vendor-lapp 4: urklippen skriver djupnyckeln |
| fframes har bara PBR: svag glans på matt papper | `ljus::*().gradering`, en matris per ljus |
| Figuren fick fel färg efter graderingen | tonmatris per figur, passad på figurens bildpunkter |
| Figurer och kritkorn blev mjuka | `SKALA` 1,5 |
| En geometri utan UV gav fel bild på ett annat kort | ge alltid UV |
| glTF tappar receiveShadow, BackSide, `KHR_texture_transform`, `emissiveIntensity`, Lambert | exporten och `kritan::uppslag` lagar dem |
| Kritans streck blev 0,6 px korta | kurvorna mäts som Chrome i `kritan_ritar.rs` |
| `render_frame` körs på flera trådar | inga filläsningar eller panik där; allt läses i `new()` |
| Enstaka bildrutor där en figur får en annan figurs del eller saknar en egen (4–15 av 5 000 i 113, olika rutor varje rendering, syns inte på kontaktark) | `SkiaPipelineConcurrencyPolicy::MaxPerformance` kör flera GPU-rörledningar som blandar ihop sina sparade bilder. Använd `OnePipeline` i `main.rs` (mallen har det; ca 85 s mot 50 s för 113). Kontroll: `python3 avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/kolla-rutor.py film.mp4 --grans 25`, eller rendera två gånger och jämför (`produktion/fframes-bok/prov/tre/jamfor.py a.mp4 b.mp4`) |
| Två bilder med samma mått byter plats i enstaka bildrutor (ABC väska B 25/12: väskans lock ritades stängt och älgens horn hamnade fel i 64 av 6108 rutor, olika rutor varje körning) | fframes 1.5.0 håller isär bilder i sin cache på minnesadress + bredd + höjd. **`OnePipeline` räcker inte alltid** (113, 25/12: alligatorns gula tandborste blev korallröd även med en GPU-kontext), så ge alltid varje bild ett eget mått. Ge varje bild i `media/` ett eget mått (0–3 genomskinliga rader/kolumner, `egna_matt()` i `produktion/youtube/alfabet/packa-b/fframes/bygg-media.py`, eller 113:s `fframes/bygg-media.py` som skriver `media-matt/`). Grundorsaken mättes samma natt av 113: flera GPU-sammanhang (`SkiaPipelineConcurrencyPolicy::MaxPerformance` i `main.rs`) ger enstaka felritade rutor; sätt `OnePipeline` (ca 1,7–2 gånger renderingstiden). Hitta felet med `verktyg/qa-blixt.py film.mp4` eller 113:s `kolla-rutor.py`: rutor som avviker från båda grannarna. **Gemensamt verktyg sedan 115 (25/12):** `python3 verktyg/egna-matt.py <fframes>/media [--forst vaggkorn.png]` skriver `media-matt/` (bilder som läggs kant i kant ges i `--forst` och rörs inte), och `include_media_dir!` och `rerun-if-changed` i `build.rs` pekar dit. I 115 stod felet kvar i 7–17 rutor i följd (en spade bakom älgen, måndagens märke med tisdagens bild), och så långa följder släpper `qa-blixt.py` och `kolla-rutor.py` förbi: rendera biten två gånger och jämför ruta för ruta (`ffmpeg -i a.mp4 -i b.mp4 -lavfi psnr=stats_file=psnr.txt -f null -`, alla rutor ska ligga över ca 45 dB) |
| fframes är låst till `=1.5.0` med en lappad `fframes_three_d` | en uppgradering kräver att lapparna läggs på igen (`produktion/fframes-bok/vendor/README.md`) |
| En three.js-scen med Lambert-ljus (Kritans musik, ingen bok) | allt `Material::unlit`, ljuset räknas i Rust: `karta · (färg · ljus/π + eget)`, lyktans punktljus som hörnfärger. Då behövs ingen graderingsmatris. Kod: `avsnitt/105-blunda-blunda/fframes/src/ljus.rs` (105: medelfel ca 1 av 255) |
| Ingen `renderOrder` för genomskinliga kort | de sorteras på geometrins mitt: flytta gränsboxens mitt (`ordna(g, dz)` i 105:s `ljus.rs`) |
| `MirroredRepeatWrapping` finns inte | spegla uv i geometrin, med en rutlinje vid varje vändning (`spegel`, `vandlinjer`) |
| `Kamera` är inte `Sync` (closures) | räkna ut kameran per bildruta i `new()` och spara den i en vektor |
| `cargo` hittas inte i ett nytt skal | `export PATH="$HOME/.cargo/bin:$PATH"` |
