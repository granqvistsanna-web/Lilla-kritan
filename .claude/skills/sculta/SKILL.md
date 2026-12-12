---
name: sculta
description: 3D-modeller och 3D-figurer för Lilla Kritan med Sculta (npm sculta-3d, headless 3D-motor med språket Sculta-Pipe, CLI och MCP-servern "sculta"). Gör vattentäta delar, riggbara figurer, rekvisita och rum och exporterar GLB (plus PNG-förhandsvisning) till three.js-scenerna i produktion/three-rum/ och Kritans bok. Use when the user says "sculta", "sculpta", "3D-modell", "3D-figur", "ny 3D-figur", "3D-leopard", "3D-sak", "3D-rekvisita", "rigga i 3D", "glb", "exportera glb", "Sculta-Pipe", "sculta-3d", or wants a character, prop or room modelled as a mesh (not a 2D urklipp) for the three.js book scenes.
---

# Sculta i Lilla Kritan

Sculta bygger vattentäta 3D-delar från ett kort skript (Sculta-Pipe) på några millisekunder, utan GPU, och exporterar GLB. Här används det för **3D-figurer och 3D-saker** till three.js-scenerna (`produktion/three-rum/`, Kritans bok, `format/kritans-bok.md`). 2D-urklipp görs inte här (se `lk-figur`, `crayon-cutout`).

Fullt språk: `references/sprak.md`. Riggning och three.js: `references/riggning.md`. Körda, godkända exempel: `references/exempel-figur.sculta` (+ `exempel-rigg.json`) och `references/exempel-sak.sculta`. Upstream: https://github.com/wrong-nebula/sculta (version 0.4.6 testad 2026-12-12).

## Köra

Z upp, framsidan mot **-Y**, enhet meter (`units("mm")` bara om du vill ha annan enhet; GLB skalas alltid till meter). Verktygen: MCP-servern `sculta` (`eval`, `inspect`, `tx`, `export`) för att iterera, eller CLI för filer:

```bash
npx -y sculta-3d eval --strict --critique --scene --out x.glb --render x.png --view quad x.sculta
```

- **`--scene` är obligatoriskt** för allt med flera delar. Utan det exporteras bara den *sista* delen (CLI skriver en NOTE om det).
- `--strict` stoppar allt som inte är vattentätt (`WT=ok NM=0 B=0`). Leverera aldrig något som inte klarar det. Exit-kod 0 = klart.
- `--critique` visar lint. `PART_INTERSECTION` och `FLOATING_SHELL` är väntade på rigg-delar som sticker in i kroppen och på prickar; de är varningar, inte fel.
- `--view quad|iso|front|right|top` för PNG. Titta på bilden (Read) innan du säger att det ser bra ut.
- Kommentarer är `#` (inte `//`). Flera `|`-led får stå på nya rader.
- Spara skriptet som `.sculta` bredvid GLB och PNG. För figurer: generera skriptet med ett litet Python-skript (som `produktion/sculta/leopard/bygg.py`), så att mått och vridpunkter räknas på ett ställe och `rigg.json` hamnar i takt med modellen.

## Så bygger du en figur (riggbar)

1. **Varje del som rör sig är en egen part**: öron, armar, ben, svans, käke. Kropp och fasta detaljer (prickar, nos) kan vara egna parts under samma förälder. Namn utan å/ä/ö.
2. **Skriv `rigg.json`** bredvid: `forald` (vem som är förälder) och `vridpunkter` per del, i Sculta-koordinater (Z upp). Se `references/exempel-rigg.json`. Räkna vridpunkten som leden, inte delens mitt (örats rot, axeln, höften, svansroten).
3. **Långa rötter**: delar som vrids (öron, svans, ben) ska ha en lång rot in i kroppen, annars syns stumpen när de vrids (minnet *Långa rötter*).
4. Använd samma `mat(...)` med **exakt samma argument** för delar som delar färg. Samma materialnamn med olika färg ger en delad, förvirrande post i GLB; ge olika namn.
5. Färger: figurer följer art direction v2 (`stil/art-direction-v2.md`). Materialfärgerna är sRGB och blir rätt i GLB; three.js-scenens egen belysning och material (`3d-rum-rum2-standard`) kan ersätta dem.
6. Kör med `--scene --strict`, titta på PNG (`quad`), kontrollera noderna med GLB-kollen i `references/riggning.md`.

## Fällor (alla provkörda)

- **`sphere(r) | add(sphere(r), at=[...])` lämnar en extra kula i origo.** Flytta första kulan till första punkten (`sphere(r) | move(p0) | add(sphere(r), at=[resten])`). Se `prickar` i exempelfilen.
- **Utan `--scene` / `scene: true` exporteras bara sista delen.**
- **GLB-dedup (0.4.6):** delar med samma form (speglade öron/armar, men också skalade kulor som kropp och öra, eftersom skala och flytt baseras på noden) delas till **en mesh** och får sin placering i nodens `translation/rotation/scale`. Den första delen får identitet, de andra en transform, ofta med ojämn skala. Därför är nodens position/origo **inte** vridpunkten, och att rotera noden direkt förvränger formen. Baka först (`geometry.applyMatrix4(matrixWorld)`, nollställ noden) och lägg sedan in delen i en `Group` vid vridpunkten från `rigg.json`. Recept i `references/riggning.md`. Kontrollerat med three.js.
- **`pivot(...)` finns i upstream main men inte i npm 0.4.6** ("unknown pipeline op 'pivot'"). Använd `rigg.json`. Kolla `npx -y sculta-3d --version` och `npm view sculta-3d version` om en nyare version kommit; då kan `part | pivot((x,y,z))` ge riktiga nodursprung och ingen dedup.
- **GLB är Y-upp**: Sculta `(x, y, z)` blir glTF `(x, z, -y)`. Figurens front (-Y) blir **+Z** i three.js. Vridpunkter i `rigg.json` är i Sculta-koordinater: översätt med `(x, z, -y)`.
- **`group("a/b")`** gör föräldranoder, men med identitetstransform (världsplacering är redan bakad). Det ger hierarki i GLB men flyttar inga pivoter.
- **`_namn = ...`** blir lokal hjälpmesh och exporteras inte. Använd för skärverktyg och hjälpformer.
- **Genomskärningar**: kapa med en cylinder som är högre än plattan (inte exakt lika), och låt delar som ska sitta ihop överlappa 0,02 (kiss i exakt plan går fel).
- **Strict avvisar** boolean som kräver att verktyget skiftas. Ångra operationen eller förenkla formen, kör inte utan `--strict`.
- **MCP-tillståndet försvinner** när sessionen slutar. Leveransen är GLB + PNG + `.sculta` + `rigg.json`; spara alltid skriptet.

## När används det inte

- 2D-urklipp, bilderbok i 2D, ritintron: ska inte till Sculta.
- Kropp-rörelse och animation i 3D: Sculta modellerar bara. Rörelsen skrivs i three.js (se `format/kritans-bok.md`, `verktyg/kamera3d.mjs`). BoneDry (github.com/wrong-nebula/bonedry, `npx -y bonedry-3d`) är upstreams egen rigg- och animationsmotor och kan enligt sin README binda skin och skapa klipp ur en GLB (ej provat här). Använd det bara om Sanna vill ha skinning; annars rigga i three.js med `rigg.json`.
- Målet-planeraren `achieve` (upstream, kedjar Sculta, Hullyeah, BoneDry och Jolteon i ett anrop) kräver att motorerna byggs lokalt. Behövs inte för en figur till en bokscen.

## Efter bygget

1. `eval --strict --critique --scene` utan fel, tre filer: `x.glb`, `x.png`, `x.sculta` (+ `rigg.json`).
2. Läs PNG:n. Mät att figuren har rätt höjd mot scenens skala (kroppshöjd i `format/bildutsnitt.md` gäller 2D; för 3D används rummets skala i `produktion/three-rum/`).
3. Lägg inte till figurer, saker eller rekvisita i repots register (`karaktarer/`, `rekvisita/`) på eget initiativ: det görs tillsammans med Sanna.
