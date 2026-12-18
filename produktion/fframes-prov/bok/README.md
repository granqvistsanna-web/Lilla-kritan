# Kritans bok i fframes – prov (2026-12-18)

Mallens bok (`avsnitt/_mall-kritans-bok`) öppnas på skrivbordet, 10,5 s, 1920 × 1080: pärmen slås upp, korten fälls upp bakifrån och fram, kameran glider in i uppslaget, kaninen fälls upp, kameran går till halvbild och kaninen vinkar. Utan kritan, skärpedjup och ljud.

## Så hänger det ihop

Boken byggs **i three.js som förut** (samma `uppslaget.js`, `bok-parm.js` och `uppslag.js`) och sparas som en glTF-fil. fframes laddar den med `fframes::three_d` och sköter rörelserna och renderingen. Bilderna, korten och pärmens tryck ritas alltså inte om i Rust.

| Fil | Vad |
|---|---|
| `three/index.html`, `three/scen.js` | three.js-förlagan med samma rörelser, och exporten (`window.exportera()`) |
| `exportera.mjs` | öppnar sidan i Chromium och sparar `data/bok.glb` och `data/kort.json` (korten i uppfällningsordning, vyerna, kaninens plats och tider); kaninens kort följer inte med |
| `src/lib.rs` | videon: laddar `bok.glb`, ljuset, pärmen, korten, molnen, kaninens kort och kameran per bildruta |
| `src/kanin.rs` | kaninen (v2-riggen) som SVG: delarna, glatt ansikte, blinkningen (frö 62), vinkningen, vita kanten och line boil |
| `media/` | kaninens delar ur `assets/karaktarer/kaninen-kanel/premium/cut-tunn/` |

```bash
node produktion/fframes-prov/bok/exportera.mjs                                    # efter ändringar i boken
cd produktion/fframes-prov/bok && cargo run --release -- render -o bok-fframes.mp4  # fframes
node produktion/three-rum/render.mjs produktion/fframes-prov/bok/three             # three.js, för jämförelsen
```

## Vad exporten måste ändra (fframes läser glTF lite annorlunda än three.js)

- **Ingen alphaTest:** urklipp (`MASK`) blandas i stället för att klippas, så genomskinliga delar skrev djup och skar hål i det som ritades efter. Därför: himlen och marken görs ogenomskinliga (papperet i hörnen) så att de ritas först, skuggfläckarna skriver inget djup, och ett kort skriver djup först när det har rest sig (nedfällda kort skar annars hål i varandra).
- **Ingen BackSide:** kortens baksidor (vitt papper) vänds till framsidor åt andra hållet.
- **Ingen texturupprepning (`KHR_texture_transform`):** skrivbordets 3 × 3 läggs in i uv.
- Dolda saker (solen, glassen) exporteras synliga och döljs i Rust.
- **Ingen emissiveIntensity under 1:** kullarnas blå dis (`ljuset()`, 0,1–0,2) blev fullt och kullarna ljusblå. Den bakas in i färgen.
- **Ingen Lambert i glTF:** GLTFExporter skriver `MeshLambertMaterial` som metallisk 0,5, grovhet 0,5, så boken blev mörk och grå. I Rust sätts alla material till metall 0, grovhet 1.
- **Urklipp kastar ingen skugga i fframes** (genomskinligt kastar inte, och skuggan läser inte alfa). Varje urklipp som kastar skugga får en *skuggkropp*: urklippets form som ogenomskinliga rutor (64 över bredden, bara rutor helt inne i bilden), 3 mm bakom kortet. Den syns som skugga men aldrig i bild. Ogenomskinliga delar (bokens kanter) får ingen, de kastar redan.

## Kaninen

I three.js ritas riggen (`uttryck.html` + `rigg-motor.js`) i en dold SVG, som blir textur på ett kort varje bildruta (`figurKort`). I fframes görs samma sak: `kanin.rs` bygger figurens SVG med `svgr!`, `ctx.render_svgr` rastrerar den och den blir textur på ett plan med origo i fötterna. Bara det provet använder är flyttat: delarna med vridpunkter, glatt ansikte, blinkningen, vinkningen (armen bakom kroppen, `vink()`), vita kanten och line boil (2,5 px i bild, 6 nya brusbilder/s). Gången, riktningsposen, klappen, öppen mun och saker i handen finns bara i JS-riggen; att flytta allt är ca 1 400 rader, och två kopior av en låst figur måste då hållas lika.

Kaninen tonas (`TON`) så att färgkorrigeringen inte ändrar den: uppmätt kropp 191,106,62 i three.js, 192,109,65 i fframes. Kaninen kastar ingen skugga i fframes än (dess kort är genomskinligt; i three.js syns en svag skugga bakom den).

## Resultat

- **Fart:** 9 s (270 bildrutor) på 5–7 s med Metal, ca 20 ms per bildruta, medan datorn körde andra renderingar. Med kaninen: 10,5 s (315 bildrutor) på 5,7–6,4 s. three.js tar ca 0,6 s per bildruta (065), alltså ca 30 gånger långsammare.
- **Färg:** fframes har bara PBR-material, och även helt matt får en svag vit glans som Lambert saknar. Den tas bort med en färgmatris på 3D-bilden (`GRADERING` i `lib.rs`), passad med `jamfor/passa.py` mot three.js i ca 2 500 jämna rutor vid sju tider. Skillnad i rutornas medelfärg: 10 → 3 (av 255); hela bilden var halvsekund: 5–6 i medel, högst 0,5 % pixlar som skiljer mer än 40 (kanter).
- **Utseende** (`jamfor/sida-vid-sida.jpg`, three.js till vänster; `jamfor/granskuggor.jpg`, three.js överst): samma bok, kort, färger, granskuggor på kullarna, rörelser och kamera. Kvar: en svag skuggform på skrivbordet uppe till höger i första bilden, och kaninens egen skugga.
- **Fart med skuggkroppar och färgmatris:** 10,5 s på 9–13 s (förut ca 6 s), fortfarande ca 15 gånger snabbare än three.js.
- **Kaninen** (`jamfor/kaninen-nara.jpg`): samma plats, storlek, pose och vinkning som i three.js.
- **Inte provat än:** kritan som ritar, skärpedjupet, ljudet och resten av riggen.
