# Kritans bok i fframes – prov (2026-12-18)

Mallens bok (`avsnitt/_mall-kritans-bok`) öppnas på skrivbordet, 9 s, 1920 × 1080: pärmen slås upp, korten fälls upp bakifrån och fram, kameran glider in i uppslaget. Utan figur, kritan, skärpedjup och ljud: provet gäller boken, ljuset och farten.

## Så hänger det ihop

Boken byggs **i three.js som förut** (samma `uppslaget.js`, `bok-parm.js` och `uppslag.js`) och sparas som en glTF-fil. fframes laddar den med `fframes::three_d` och sköter rörelserna och renderingen. Bilderna, korten och pärmens tryck ritas alltså inte om i Rust.

| Fil | Vad |
|---|---|
| `three/index.html`, `three/scen.js` | three.js-förlagan med samma rörelser, och exporten (`window.exportera()`) |
| `exportera.mjs` | öppnar sidan i Chromium och sparar `media/bok.glb` och `media/kort.json` (korten i uppfällningsordning, vyerna) |
| `src/lib.rs` | videon: laddar `bok.glb`, ljuset, pärmen, korten, molnen och kameran per bildruta |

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

## Resultat

- **Fart:** 9 s (270 bildrutor) på 5–7 s med Metal, ca 20 ms per bildruta, medan datorn körde andra renderingar. three.js tar ca 0,6 s per bildruta (065), alltså ca 30 gånger långsammare.
- **Utseende** (`jamfor/sida-vid-sida.jpg`, three.js till vänster): samma bok, kort, rörelser och kamera. Kvar att lösa:
  - fframes ljus är mörkare och blekare än three.js med samma värden. Exponering 1,45 tar ljusheten nästan dit (marken 165 mot 186 i grönt) men färgerna är fortfarande lite blekare.
  - Granarna kastar ingen skugga på kullarna bakom (three.js gör det, korten har egna skuggmaterial med alfa där).
  - En svag skuggform på skrivbordet uppe till höger i första bilden.
- **Inte provat än:** figuren (v2-riggen ritas som SVG på ett kort varje bildruta), kritan som ritar, skärpedjupet och ljudet. Det är den stora delen av ett riktigt avsnitt.
