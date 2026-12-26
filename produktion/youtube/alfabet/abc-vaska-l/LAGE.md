# Läget för ABC väska L

Uppdaterad 2026-12-26 kl. 09.15. Förhandsvisningen `ABC-l4` (4:31) ligger under *Att granska*. Ingen röst.

- [x] manus med charmpass, `rost.txt`, `bilder.md`, `ljud.md` (ingen har lyssnat på ljuden)
- [x] väskan färgad: mörkblå (`cut/morkbla/`), vägg `#D8DFF1`
- [x] Flow-bilderna beställda, 0 krediter, två tagningar: flygarmössan, löken, lejonet, luftballongen. Hamnar i `~/flow-mcp-out/abc-vaska-l/`
- [x] kontaktark, val av tagning (gör bilden svart i 150 px och se att formen går att känna igen)
- [x] original och urklipp i `assets/rekvisita/<sak>/`, vit kant ca 1 % av höjden, `tonkant` på det ljusa
- [x] plagget på älgen (`klader/<plagg>/`, som `pannband`), provat med ansiktet på
- [x] siluetter till väskan
- [x] konturen till det kritan ritar
- [x] en provbild med allt, granskad
- [x] rekvisitatexter och rader i `rekvisita/README.md`

**Kritan ritar:** luftballongen, delar i ordning: ballong, ränder, linor, korg.

**Flow stannade 26/12 ca kl. 05.12** på användningsgränsen innan någon av L:s bilder gjordes. De ligger i kön igen sedan 05.44. Stannar de igen: `flow_retry`: mössan `0459be6a`, löken `2b35dbb3`, lejonet `e577b41f`, ballongen `bd12db52`. Finns de inte kvar: prompterna i `bilder.md`.

**Provbilden:** `../abc-vaska-m/skript/provbild.py l`, med urklippen i `klader/flygarmossa/`, `rekvisita/lok/`, `gosedjur-lejon/` och `luftballong-korg/` (och `-kontur.json` till ballongen).

**07.15: Flow ger fortfarande inga bilder.** Två nya försök (mössan `0459be6a`, löken `2b35dbb3`, lejonet `e577b41f`, luftballongen `bd12db52`) gick ut på tid efter 180 s, och till slut stängdes Flows fönster (*no project is open*).

**07.18: projektet är öppet igen, men användningsgränsen är kvar.** Ett enda provjobb (R:s robot `5a4dd8a5`) gav: *"You've reached your usage limit. Please try again later, or upgrade for higher limits. Nothing was charged."* Resten beställdes inte om. Nästa försök ca 10.23, ett jobb först. Efter bilderna: scenen på motorn som M (`ABC-r4`, sedan `ABC-l4`), och sist bilderna till V, G, D och F.

**07.21: Flow fungerar med `model: "Nano Banana 2.1"`** (Sannas val, 26/12: 2.1, inte 3). Roboten kom på första försöket, 0 krediter. Sätt alltid modellen uttryckligen i `flow_generate` och använd inte `flow_retry` på de gamla jobben, de beställdes utan modell. Alla fyra beställda om till `~/flow-mcp-out/abc-vaska-l/`.

**07.58: alla fyra bilder klara med Nano Banana 2.1, 0 krediter.** Tagning 1 vald av alla. Mössan är tre delar i samma ruta (`flygarmossa`, `lapp-l`, `lapp-r`, vridpunkterna i `flygarmossa.json`, lapparna ritas bakom kullen). Provbild: `l-prov.jpg`. Lyktans siluett ska vara röd i filmen (den blev gul av glaset). **Nästa: scenen på motorn (`bash motor/ny.sh l`), `ABC-l4`, när R ligger uppe.**

**09.00: scenen klar på motorn (`../abc-vaska/l/`) och uppladdad som `ABC-l4`.** Granskad av en ny subagent, rättat: älgens egna armar göms när klövarna håller i korgkanten, lejonet sitter mitt på kanten så att vinkningen syns, ljuset i väskans springa ligger kvar tills locket öppnas, skenet i början försvinner inte i klippet, flygplanet lite längre från mössan, lugnare skak när motorn låter. `qa-film.sh` och `qa-blixt.py` är tomma.

**Lämnat:** lyktans siluett är helt fylld (ser lite ut som en burk), ballongen är liten i samlingen, lastbilen hoppar från golvet till handen i klippet 5y→5d. Lyktans, lejonets och L:ets toner är starkast (toppar runt −1,5 dB): jämför med Malins röst när den finns. Ingen har lyssnat på ljuden. **Nästa:** Sanna tittar, sedan rösten.

**Efter uppladdningen, i koden men inte renderat (26/12): filmen under *Att granska* är äldre än koden.** Följer med när rösten läggs in, kontrollerat med stillbilder:
- `h1`: luftballongen är drygt 50 % bredare i samlingen: en bild utan de förlängda linorna (`ballong-kort.png`) läggs ovanpå motorns i kroken `pa_market` (`storre`).
- Samma sak som i R, inte ändrat: *"Väskan är full."* sägs vid 0,4 s i `f2`, medan locket är på väg ner.
