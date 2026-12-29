# Läget för ABC väska L

## Sannas punkt 26/12 rättad i koden (kl. 13)

*"polish poisiton lion"* (4:05). Lejonet svävade framför älgens mage, ovanför korgens kant. Nu åker det med **inne i korgen** till höger om magen, en tredjedel större, och tittar upp över kanten. Älgens klöv ligger på kanten bredvid. Det hoppar ur väskan som förut och sjunker ner bakom kanten på 0,25 s. Gäller `g5`–`g8` och `h2` (`LEJON_PL`, `LEJON_NER`, `ballongen`). Repliker, tider och ljud är oförändrade, och `f2`-ändringen från kl. 12.05 ligger kvar.

**Bilder:** [`fore-efter-26-dec.jpg`](fore-efter-26-dec.jpg) (före ur filmen, efter ur koden) och [`tata-26-dec.jpg`](tata-26-dec.jpg) (6 per sekund runt rörelserna).

**Filmen under *Att granska* är äldre än koden.** Bara stillbilder är gjorda, ingen film: rörelsen är inte sedd i farten. Rendera när Sanna har släppt pausen (`/tmp/lk-render-paus`), från repots rot:

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/l/film && cd produktion/youtube/alfabet/abc-vaska/l && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-l-snabb.mp4 > film/render.log 2>&1
```

## Börja här (26/12, kl. 11.55, inför byte av konto)

**Läge:** ligger under *Att granska* som `ABC-l4` (4:31, textremsa i stället för röst).

**I koden men inte i filmen:** luftballongen är drygt 50 % bredare i samlingen (`h1`). Sedd i stillbild. Den följer med när rösten läggs in, så ingen rendering behövs för dess skull.

**I koden men inte i filmen (26/12 kl. 12.05):** *"Väskan är full."* sägs nu 1,8 s in i `f2`, när locket är stängt, som i R. Skämtet efteråt (älgen går fram, blåser, mörkt, tänds igen, fnisset) börjar 1,2 s senare (`VANTA_F2`, `efter_locket`) och slaget är 7,6 s i stället för 6,4, så filmen blir 1,2 s längre. Bara byggkontrollerat (`cargo check`), inte sett i bild: titta på `f2` i täta bilder vid nästa rendering.

**Sannas svar 26/12:** *"ja"*: filmen är godkänd och rösten får spelas in den 28/12 (i kön, `alla.py`). Omtagningar kräver ett nytt ja.

**Renderas först när rösten finns:**

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/l/film && cd produktion/youtube/alfabet/abc-vaska/l && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-l-snabb.mp4 > film/render.log 2>&1
```

**Nästa:** Sannas svar, rösten, tiderna efter tagningarna.

**Gammalt nedan:** allt om att Flow stannade är löst, alla bilder finns i `assets/`.

**Gäller alla:** renderpaus sedan 26/12 kl. 11.45 (Sanna), filen `/tmp/lk-render-paus` låser kön: rendera inget förrän Sanna säger till, och alltid genom `verktyg/rendera-plats.sh`. Ingen ny röst och inget annat som kostar utan Sannas ja (Malins inspelningar tidigast 28/12). Motorn (`abc-vaska/motor/`) och andra bokstäver ändras inte. Kommandona körs från repots rot. Efter varje rendering: sök i hela `film/render.log` efter `Compilation took longer`. Finns raden kan en figur saknas i någon bild: rendera om. `qa-blixt.py` körs med `uv run -q --with pillow --with numpy --with scipy --with opencv-python-headless python verktyg/qa-blixt.py <film>`.

**Hjälpskript:** [`still.sh`](../abc-vaska-m/skript/still.sh) (stillbilder genom kön), [`ark.sh`](../abc-vaska-m/skript/ark.sh) (täta bildark ur en färdig film, ingen rendering) och [`granskarens-brief.md`](../abc-vaska-m/granskarens-brief.md).

---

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
- ~~Samma sak som i R: *"Väskan är full."* sägs vid 0,4 s i `f2`, medan locket är på väg ner.~~ Flyttad till 1,8 s 26/12 kl. 12.05, se överst.


## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (62 filer i `assets/ljud/roster/alfabet/abc-vaska-l/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py l` från `../abc-vaska/` visar läget.
- Ny förhandsvisning `../abc-vaska/l/film/abc-vaska-l-rost-snabb.mp4` (4:37), `qa-film.sh` utan anmärkning, upplagd som `ABC-l4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
