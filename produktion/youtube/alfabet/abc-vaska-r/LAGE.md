# Läget för ABC väska R

## Sannas punkt 26/12 rättad i koden (kl. 13)

*"this doesnt look great, maybe carry it another way"* (2:52). Ryggsäcken var större än älgens kropp och hängde ner till golvet. Nu är den ca en fjärdedel mindre, sitter högt på ryggen med benen fria, lutar lite utåt och sticker ut åt **en** sida: höger när älgen kommer in och tittar bakom väskan, vänster från 2,0 s in i `5x`, när älgen vänder sig. Den sitter kvar på ryggen, eftersom Malin säger *"Titta på älgens rygg!"*. Älgen tar ett steg längre åt höger och backar därifrån, så att ryggsäcken nuddar väskan vid dunsen utan att gå in i den. Gäller `5c` och `5x` (`pa_ryggen`, `sida`). Repliker, tider och ljud är oförändrade.

**Bilder:** [`fore-efter-26-dec.jpg`](fore-efter-26-dec.jpg) (före ur filmen, efter ur koden) och [`tata-26-dec.jpg`](tata-26-dec.jpg) (6 per sekund runt rörelserna).

**Filmen under *Att granska* är äldre än koden.** Bara stillbilder är gjorda, ingen film: rörelsen är inte sedd i farten. Rendera när Sanna har släppt pausen (`/tmp/lk-render-paus`), från repots rot:

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/r/film && cd produktion/youtube/alfabet/abc-vaska/r && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-r-snabb.mp4 > film/render.log 2>&1
```

## Börja här (26/12, kl. 11.55, inför byte av konto)

**Läge:** ligger under *Att granska* som `ABC-r4` (4:35, textremsa i stället för röst).

**I koden men inte i filmen:** *"Väskan är full."* kommer när locket är stängt (`f2`), och raketen är 23 % större i samlingen (`h1`). Båda är sedda i stillbild. De följer med när rösten läggs in, så ingen rendering behövs för deras skull.

**Sannas svar 26/12:** *"ja"*: filmen är godkänd och rösten får spelas in den 28/12 (i kön, `alla.py`). Omtagningar kräver ett nytt ja.

**Renderas först när rösten finns** (eller om Sanna vill se ändringarna innan dess):

```bash
mkdir -p produktion/youtube/alfabet/abc-vaska/r/film && cd produktion/youtube/alfabet/abc-vaska/r && CARGO_INCREMENTAL=0 bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-r-snabb.mp4 > film/render.log 2>&1
```

**Nästa:** Sannas svar, rösten, tiderna efter tagningarna.

**Gammalt nedan:** allt om att Flow stannade är löst, alla bilder finns i `assets/`.

**Gäller alla:** renderpaus sedan 26/12 kl. 11.45 (Sanna), filen `/tmp/lk-render-paus` låser kön: rendera inget förrän Sanna säger till, och alltid genom `verktyg/rendera-plats.sh`. Ingen ny röst och inget annat som kostar utan Sannas ja (Malins inspelningar tidigast 28/12). Motorn (`abc-vaska/motor/`) och andra bokstäver ändras inte. Kommandona körs från repots rot. Efter varje rendering: sök i hela `film/render.log` efter `Compilation took longer`. Finns raden kan en figur saknas i någon bild: rendera om. `qa-blixt.py` körs med `uv run -q --with pillow --with numpy --with scipy --with opencv-python-headless python verktyg/qa-blixt.py <film>`.

**Hjälpskript:** [`still.sh`](../abc-vaska-m/skript/still.sh) (stillbilder genom kön), [`ark.sh`](../abc-vaska-m/skript/ark.sh) (täta bildark ur en färdig film, ingen rendering) och [`granskarens-brief.md`](../abc-vaska-m/granskarens-brief.md).

---

Uppdaterad 2026-12-26 kl. 09.15. Förhandsvisningen `ABC-r4` (4:35) ligger under *Att granska*. Ingen röst.

- [x] manus med charmpass, `rost.txt`, `bilder.md`, `ljud.md` (ingen har lyssnat på ljuden)
- [x] väskan färgad: rosa (`cut/rosa/`), vägg `#F6CBDD` och golv `#FCE9F1`. Den tidigare tonen låg för nära P:s `#F9DDD6`
- [x] Flow-bilderna beställda, 0 krediter, två tagningar: rymdhjälmen, roboten, rosen. Hamnar i `~/flow-mcp-out/abc-vaska-r/`
- [x] kontaktark, val av tagning (gör bilden svart i 150 px och se att formen går att känna igen)
- [x] original och urklipp i `assets/rekvisita/<sak>/`, vit kant ca 1 % av höjden, `tonkant` på det ljusa
- [x] rymdhjälmen på älgen, provad med ansiktet på: `klader/rymdhjalm/cut/rymdhjalm.png` (tagning 2, 9 % större och 9 riggpx högre så att ögonbrynen syns), och `rymdhjalm-glas.png` (glaset som eget lager, samma ruta). Öppningens ruta står i `rymdhjalm.json`
- [x] siluetter till väskan
- [x] konturen till det kritan ritar (raketen, fanns)
- [x] en provbild med allt, granskad
- [x] rekvisitatexter och rader i `rekvisita/README.md`

**Kritan ritar:** silverraketen, som redan finns med kontur (inget nytt att göra).

**Flow stannade 26/12 ca kl. 05.12** på användningsgränsen (*usage limit, try again later*, inget kostade). Roboten (`5a4dd8a5`) och rosen (`2018bcce`) ligger i kön igen sedan 05.44. Stannar de igen: `flow_retry` på just de id:na. Finns de inte kvar: prompterna i `bilder.md`.

**Provbilden:** `../abc-vaska-m/skript/provbild.py r` när roboten och rosen ligger i `assets/rekvisita/robot/cut/robot.png` och `ros/cut/ros.png`.

**07.15: Flow ger fortfarande inga bilder.** Två nya försök (roboten `5a4dd8a5`, rosen `2018bcce`) gick ut på tid efter 180 s, och till slut stängdes Flows fönster (*no project is open*).

**07.18: projektet är öppet igen, men användningsgränsen är kvar.** Ett enda provjobb (R:s robot `5a4dd8a5`) gav: *"You've reached your usage limit. Please try again later, or upgrade for higher limits. Nothing was charged."* Resten beställdes inte om. Nästa försök ca 10.23, ett jobb först. Efter bilderna: scenen på motorn som M (`ABC-r4`, sedan `ABC-l4`), och sist bilderna till V, G, D och F.

**07.21: Flow fungerar med `model: "Nano Banana 2.1"`** (Sannas val, 26/12: 2.1, inte 3). Roboten kom på första försöket, 0 krediter. Sätt alltid modellen uttryckligen i `flow_generate` och använd inte `flow_retry` på de gamla jobben, de beställdes utan modell. Rosen beställd om till `~/flow-mcp-out/abc-vaska-r-ros/`, roboten ligger i `abc-vaska-r-robot/` (vald: tagning 2). Rymdhjälmen beställdes utan modell, så dess modell är okänd.

**07.45:** roboten (tagning 2, i delar) och rosen (tagning 1) klippta, båda gjorda med Nano Banana 2.1. Provbilden: `r-prov.jpg`. Nästa: `../abc-vaska/r/` på motorn.

**09.15: scenen klar på motorn (`../abc-vaska/r/`) och uppladdad som `ABC-r4`.** Granskad av en ny subagent och rättad.

**Rymdhjälmen är ny** (Sanna 26/12: *"the helmet dont look like a space helmet"*): `klader/astronauthjalm/` i stället för `klader/rymdhjalm/` (som ligger kvar men inte används). Nano Banana 2.1, 0 krediter, tagning 2. Öronen ligger under skalet, därför gör `r/bilder.py` tomma öronbilder i R:s egen `media/`.

**Tystnaden när radion spelar är med flit** (motorns krok `tyst`): filmens egen musik slutar medan radions musik hörs, i början och på månen. `qa-film.sh` flaggar *röst tvärt 39,95 s*: det är radions musik som stannar, ingen röst. `qa-blixt.py` flaggar 113,6–114,5 s (stegens pinnar som åker förbi) och 235 s (raketen startar): inga blinkningar.

**Lämnat:** *"Väskan är full."* sägs när väskan ser tom ut från sidan (f2, motorns bild), raketen är liten i samlingen, ryggsäcken är större på ryggen än i handen, älgen blundar glatt vid *"Titta, månen!"*. Ingen har lyssnat på ljuden. **Nästa:** Sanna tittar, sedan rösten.

**Efter uppladdningen, i koden men inte renderat (26/12): filmen under *Att granska* är äldre än koden.** Följer med när rösten läggs in, kontrollerat med stillbilder:
- `f2`: *"Väskan är full."* kommer först när locket är stängt (1,8 s in), och robotens svar väntar 1,2 s. Slaget är 8,0 s, filmen blir 4:36.
- `h1`: raketen är 23 % större i samlingen. Motorn ritar den högst 165 px hög, så den större bilden läggs ovanpå i kroken `pa_market` (`storre`). Större än så får inte plats mellan bildens kant och ordet.


## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (61 filer i `assets/ljud/roster/alfabet/abc-vaska-r/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py r` från `../abc-vaska/` visar läget.
- Ny förhandsvisning `../abc-vaska/r/film/abc-vaska-r-rost-snabb.mp4` (4:41), `qa-film.sh` utan anmärkning, upplagd som `ABC-r4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
