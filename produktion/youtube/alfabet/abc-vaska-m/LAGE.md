# Läget för ABC väska M

## Börja här (26/12, kl. 11.55, inför byte av konto)

**Läge:** klar för granskning som `ABC-m4` (4:28, textremsa i stället för röst). Koden och filmen är samma. **Rendera inte om, ändra inget** innan Sanna har svarat.

**Rättat men inte sett i bild:** inget.

**Sannas svar 26/12:** *"ja"*: filmen är godkänd och rösten får spelas in den 28/12 (i kön, `alla.py`). Omtagningar kräver ett nytt ja.

**Saknade figurer:** ingen renderlogg finns. `qa-blixt.py` är körd utan fel, men den hittar inte en figur som saknas ett helt klipp.

**Nästa:** Sannas svar, rösten, tiderna efter tagningarna, full rendering.

**Gäller alla:** renderpaus sedan 26/12 kl. 11.45 (Sanna), filen `/tmp/lk-render-paus` låser kön: rendera inget förrän Sanna säger till, och alltid genom `verktyg/rendera-plats.sh`. Ingen ny röst och inget annat som kostar utan Sannas ja (Malins inspelningar tidigast 28/12). Motorn (`abc-vaska/motor/`) och andra bokstäver ändras inte. Kommandona körs från repots rot. Efter varje rendering: sök i hela `film/render.log` efter `Compilation took longer`. Finns raden kan en figur saknas i någon bild: rendera om. `qa-blixt.py` körs med `uv run -q --with pillow --with numpy --with scipy --with opencv-python-headless python verktyg/qa-blixt.py <film>`.

**Hjälpskript:** [`still.sh`](../abc-vaska-m/skript/still.sh) (stillbilder genom kön), [`ark.sh`](../abc-vaska-m/skript/ark.sh) (täta bildark ur en färdig film, ingen rendering) och [`granskarens-brief.md`](../abc-vaska-m/granskarens-brief.md).

---

Uppdaterad 2026-12-26 kl. 07.15. Ingen röst, commit eller push.

**Scenen** (`../abc-vaska/m/`): **klar för granskning som `ABC-m4`** (07.11, 4:28, 960x540, textremsa i stället för röst)
- [x] mappen, `m/bilder.py`, media, mått, mopedljudet (`moped-leksak`, Freesound 448131, CC0)
- [x] `m/src/film.rs`, greppen provade i stillbild, `mat-hand.py`
- [x] `qa-film.sh` tom efter kolon, `qa-blixt.py` 1 ruta (snabb blinkning vid klunken, inget fel)
- [x] oberoende granskning, 15 fynd. Rättat: allt utom det nedan
- [x] ändringarna mot manuset står sist i `manus.md`

**Kvar från granskningen:** vänster arm sticker rakt ut under färden (riggens vila). Ute kommer älgen in före väskan, som i de andra filmerna (motorns `bonk`).

**Inte kontrollerat:** ingen har lyssnat på ljudet, rörelsen är bedömd ur bildark, och filmen är bara renderad i 960x540.

**Fällor för R och L:** motorns klippruta för sakerna i väskan slutar vid x 6000, så lägg inte utflyktens platser längre bort. Kör alltid `bygg-media.py` till slut: stannar `bilder.py` på ett fel får bilderna inte egna mått, och då byter armar plats i enstaka rutor. Tider mot `m.t0(…)` jämförs med `- 1e-4`, annars blir första rutan efter ett klipp tom.

**Nästa:** Sannas svar, sedan rösten (`rost.txt`, tidigast 28/12) och tiderna efter tagningarna.

**Bilderna** (klara)

- [x] manus med charmpass, `rost.txt`, `bilder.md`, `ljud.md` (ingen har lyssnat på ljuden)
- [x] väskan färgad: gräsgrön (`cut/grasgron/`), vägg `#E1F0D2`
- [x] Flow-bilderna beställda, 0 krediter, två tagningar: hjälmen, mackan, pålägget, melonen, mopeden. Hamnar i `~/flow-mcp-out/abc-vaska-m/`
- [x] kontaktark, val av tagning (gör bilden svart i 150 px och se att formen går att känna igen)
- [x] original och urklipp i `assets/rekvisita/<sak>/`, vit kant ca 1 % av höjden, `tonkant` på det ljusa
- [x] plagget på älgen (`klader/<plagg>/`, som `pannband`), provat med ansiktet på
- [x] siluetter till väskan
- [x] konturen till det kritan ritar
- [x] en provbild med allt, granskad
- [x] rekvisitatexter och rader i `rekvisita/README.md`

**Provbilden:** [`m-prov.jpg`](m-prov.jpg), gjord av `skript/provbild.py m` (samma skript för R och L).

**Valt:** hjälmen tagning 1, mackan 2, påläggen 2 (brödtoppen ur 1), melonen 2, mopeden 2. Skälen står i `rekvisita/macka.md`, `melon-halv.md` och `moped-bla-abc.md`.

**Till scenen**
- `klader/hjalm/cut/hjalm.png`: skålen är lyft 14 riggpx så att ögonbrynen går fria. Hakremmen går runt mulen.
- `macka/cut/ost-hal.png` har ett genomskinligt hål till M:ets öga. `ost.png` är den vanliga.
- Mörkare linje (`tonkant`) bara på moroten och muggen. Mackan, melonen, mopeden och cykeln: `UTAN_TON`.
- Cykelns hjul ligger bakom ramen, naven i `skript/cykel-nav.json` (i ramens 1024-ruta).
- Mopeden ritas som en ytterkontur och sedan detaljerna, inte hjul för hjul som i manuset. Hjulen snurrar inte.

**Inte provat:** älgen på mopeden, moroten som tandborste, tornet av muggar, ansiktsuttrycken med hakremmen (bara det glada).

---

## Texterna för M, R, L, V, G, D och F (26/12, natt)

**Klart för alla sju:** `manus.md` (med charmpasset), `bilder.md`, `rost.txt`, läsfilen [`../abc-vaska-m-r-l-v-g-d-f-att-lasa.md`](../abc-vaska-m-r-l-v-g-d-f-att-lasa.md) och tabellerna sist i [`../abc-vaska-plan.md`](../abc-vaska-plan.md). 430 repliker, 12 234 tecken, 33 nya bilder. Manusen är lästa mot varandra och mot B, K, S, P och T. Efter charmpasset är bara de nya skämten jämförda, inte hela manusen igen.

**Pågår:** inget.

**Nästa:** bilderna till M, R och L är beställda. V, G, D och F är inte beställda. Prova greppen i stillbild innan scenerna byggs: mopeden (M), älgen på roboten (R), våfflan som spegel (V), hängmattan (G), dynan som ratt och duken som mantel (D), flaskan som kikare (F). Rösten väntar på Sannas ja till tecknen.

**Använda skämt** (det tokiga, tråden, bokstavens skämt): se tabellen *Charmen* sist i planen.

**Ändras ett manus:** ändra också `rost.txt`, tabellen *Tagningarna*, läsfilen och raden i planen.

**Modellen i Flow:** M:s fem bilder beställdes utan `model`, så det är okänt om de gjordes med Nano Banana 2.1 eller 3. Nya bilder görs med `Nano Banana 2.1` (Sanna 26/12).


## Malins röst och älgens ljud inlagda 2026-12-29

- Rösten (61 filer i `assets/ljud/roster/alfabet/abc-vaska-m/`) ligger i filmen genom motorns krok `rost`, och älgens stämningsljud (`verktyg/algljud.json`) genom kroken `algljud` (`../abc-vaska/MOTORN-KLAR.md`). Textremsan är borta. Repliker flyttade och slag förlängda av `motor/rost-ratta.py` där rösten inte fick plats; `python3 motor/rost-tider.py m` från `../abc-vaska/` visar läget. M har inget ljud i `4i` (ingen plats bredvid Malins röst).
- Ny förhandsvisning `../abc-vaska/m/film/abc-vaska-m-rost-snabb.mp4` (4:31), `qa-film.sh` utan anmärkning, upplagd som `ABC-m4` under Att granska. De förra ligger i `film/aldre/`.
- Ingen människa har lyssnat på Malins röst i filmen (älgens ljud har Sanna lyssnat på var för sig). Täta bilder (6/s) är inte genomgångna, bara kontaktarket.
- Kvar: orden i uppräkningarna (`f1`, `h1`, sakerna som hoppar ur väskan) kommer med under 0,6 s paus, de följer motorns takt. Slutrendering i full upplösning är inte gjord. Inte committat.
