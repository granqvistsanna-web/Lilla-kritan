# Avsnitt 129 – Bussen till Tokyo

Femte **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md): nallen åker buss genom Tokyo och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"kritan reser länder maybe like paris in france, copenhagen in denmark, tokyo in japan"*, och 2026-12-27: *"Skriv manusen för Berlin och Tokyo"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 18.

## LÄGE 2026-12-29, onigiri (gäller före texten nedan)

Sanna 29/12: *"lägg till att den heter onigiri"* och *"och typ en vanligt mellanmål i japan"*. Två nya repliker i fikapausen, 30b *Den heter onigiri.* och 31b *Onigiri är ett vanligt mellanmål i Japan.* (`tagning-6-onigiri.mp3`, 75 tecken). Nu 63 repliker, `FIKA` 88,033 s och filmen 5:12. Nallen blundar bara under rad 31, annars blundade den i 10 s (`lagg-pa-tokyo.py`). Förra förhandsvisningen: `film/aldre/avsnitt-129-fore-onigiri.mp4`. **Kvar:** Sanna lyssnar och tittar, sedan slutrendering. Inget är committat.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.07, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-129-forhandsvisning.mp4`, halv storlek). Malins röst är inlagd och anteckningen vid 1:00 är åtgärdad. Molnen driver nu sakta i första bilden, som annars stod helt still. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

## LÄGE 2026-12-28 (för en ny session)

**Bilden är ombyggd efter Sannas krav på alla resor (28/12)** och hennes noter på 128 och 130. Granskad med 6 bilder per sekund i den färdiga förhandsvisningen:
- **Glidet (0:22–0:23):** samma hus, lyktor och buske ute och inne. Ute och inne ritas av samma `stad()` (`gatan_ute` i `tokyo_vag.rs`).
- **Staden:** husrad och höghus på två djup i första bilden, i stoppen, i återblicken och på slutplatsen. Raderna ligger 5,6 % omlott (`raden` i `tokyo.rs`), så att det inte blir glipor. Parken med körsbärsträden är det enda uppehållet.
- **Kiosken med kafémannen och risbollen:** 2:05 före fikapausen, i återblicken och på slutplatsen, aldrig i första bilden. Han vinkar en gång före fikapausen och en gång på slutplatsen (`vink` i `kiosken`).
- **Fikapausen:** risbollen på fat, solfjädern och röda bron, med detaljstreck ur `stopp/tokyo-detaljer.json`.
- **Vattenljuden** är 7 dB lägre.

Med Malins riktiga repliker är `FIKA` 82,433 s och 795,5 px, `VILA` 2,6 s (rad 01 och 01b krockade annars med 02) och filmen 5:07. `rost-*.txt` är låsta (1 928 tecken) och gäller före äldre text.

**FÖRHANDSVISNINGEN MED MALINS RÖST: KLAR (2026-12-28 kl. 20.32).** 5:07, ligger på kort 129 under Att granska: `film/avsnitt-129-forhandsvisning.mp4`. Alla steg under *Efter inspelningen av rösten* är gjorda, gör inte om dem. **Kvar:** Sanna lyssnar och tittar, sedan slutrendering. Att veta: bilden står helt still i 3 s vid 0:14, när Malin säger rad 01b, som i de andra stadsresorna.

**FÖRHANDSVISNINGEN UTAN RÖST: KLAR (2026-12-28).** Hela filmen med Malins rader som text är ihopsatt, granskad och ligger på kort 129 på feedbacksidan med status `granska`: `film/avsnitt-129-forhandsvisning-text.mp4`, 4:59. Steg 1–9 under *Efter inspelningen av rösten* kan göras när alla fem tagningarna finns.

**Manuset är godkänt av Sanna 2026-12-27** (*"Godkända, bygg båda"*) och filmen byggs. Blomregnet som stora ögonblick och de röda lyktorna som slutplats gäller. Rösten är godkänd för en inspelning och ligger i inspelningskön 28/12 (Sanna 27/12: *"Spela in rösten för 128 och 129 också 28 dec"*). Ändra inte `rost-*.txt`.

**Mina val, som Sanna inte har sagt något om:**
- Det stora ögonblicket är **blomregnet**, inte tåget (frågan står kvar i planen). Blombladen dalar utanför rutan och landar aldrig på glaset, så att det inte blir vattnet på rutan i 104.
- **Solfjädern i stället för tallen** i fikapausen (godkänd av Sanna 28/12). Den är röd med tre ljusa blommor. Tallen står kvar vid dammen utan namn.
- **De röda papperslyktorna** är ikonen och platsen där bussen är framme. Tokyo får alltså inget bygge vid namn. Tempelportar och pagoder har jag hållit utanför, eftersom de är religiösa byggen.
- Tåget står still vid en perrong när Malin frågar, och åker sedan. Det är vitt med en blå rand och har inget namn och ingen text.
- **Karpens mun ritas i kod**, stängd och gapande. Bara munnen bryter ytan, resten syns genom vattnet. De två andra karparna glider förbi under ytan.
- **Tåget** är nosen, två vagnar och nosen åt andra hållet. Det står bakom perrongen och taket hela tiden, går aldrig genom dem, och är borta på 2,5 s. Rad 15 kommer när den sista vagnen är ute.
- **Blomregnet:** 24 stora kronblad i luften (17–19 syns bredvid nallen i de tysta sekunderna), 7–10 s på väg ner, utanför fönstret. Ett landar på fönsterbrädan och ligger kvar i slutet.
- **Risbollen** står på ett fat på kioskens disk, och kafémannen (samma figur som i 130) säljer den. Kiosken kommer efter fågelns mur och huset bredvid, i återblicken och på slutplatsen.
- **Introts karta** saknade Japan. Öarna är inlagda i en egen kopia (`varldskarta-tokyo.jpg`), som Madagaskar i 123.
- **Tågets signal och svisch** är byggda ur vårt eget bibliotek (`ljud/README.md`). Openverse tog inte emot fler sökningar 27/12.

**Ingen vit kant inne i djuren** (Sanna 27/12: *"make animal inner white rims more seamless"*, hon valde *"Ingen vit kant alls"*). Bara den tunna kritlinjen syns mellan delarna, och den vita kanten går runt hela djuret. Så är det löst: delarna klipps utan vit kant, och varje dels vita siluett ligger längst bak med samma vridning (`dockor/bygg.py`, `to_docka` i `stopp/src/tokyo.rs`). Kontroll: `dockor/karp/prov.jpg` och `dockor/fagel/prov.jpg`, i vila och i rörelsens två ytterlägen. Båda är sedda 27/12: ingen vit linje inne i djuren. Den lilla karpen i fikapausen och djuren i återblicken är samma dockor. De två andra karparna och fågeln bakifrån är en bild var, beställda med bara en ytterkant.

**Bilderna är klara (27/12 kl. 11.15):** 2 dockor, bakgrunden och 31 lager, se `kontaktark.jpg` och valen i `bildlista.md`. De är gjorda i Google Flow med `Nano Banana 2.1` (Sanna: *"sluta använda 3 du måste använda modell 2.1"*), 0 krediter. De tre första jobben gick på Nano Banana 3, som var verktygets förval när `model` saknades, och stoppades med *"We noticed some unusual activity"*. Miniatyren är inte gjord.

**Val i bilderna:** karpens skäggtömmar är borta (de såg ut som tänder). Risbollen står i `lager/rishus.png`, husradens mittersta hus med dörren utbytt mot ett öppet fönster. Den ensamma grenen kommer fram bakom ett hus på andra sidan muren, så att den avsågade änden inte syns.

**Bygge 1–4 är klara (27/12).** Vägen in och tåget är renderade med bygge 4, resten med bygge 2 och 3. `FIKA` var då 76,43 s, nu 80,5 (28/12). Inget `Compilation took longer` i loggarna.

**Programmen är nära gränsen (27/12):** macOS startar inte säkert ett program över ca 2 GB (*Abort trap: 6*, kod 134, före första bilden), och bilderna i `stopp/media` byggs in avkodade. Lägg inga nya stora bilder där, det är ca 50 MB kvar. `kresa-stopp` och `kresa-fika` är ombyggda mindre 27/12 kl. 18.37 och 18.42, med samma Tokyo-kod, och klarade 20 av 20 starter. `rendera-tokyo.sh` kör om av sig självt vid kod 134. Kommandot i steg 6 gör det inte: kör det igen om det dör så.

**Rättat under granskningen:** perrongen följer vägen. Bara de två hjärtformade kronbladen används, det böjda såg ut som en månskära. Karpens bubblor stiger bredvid ögat. Bron i fikapausen står på gräs med strandkant. Tre lyktor är flyttade eller borttagna (en stod i en buske, två skars av vallen och muren). Den tunna grå springan vid horisonten i klippen utifrån är borta. Kronbladet på brädan syns helt i sista bilden på nallen. Vägen in ritar hela karpens landskap (`karpens` i `tokyo_vag.rs`), så att dammen är där redan före klippet. Kameran kryper in 4 % på tågets nos medan Malin frågar.

**Ändrat efter skisser av stoppen (27/12):** karpen är mindre (360), dammen går ner under fönstrets kant, bara munnen är över ytan, och bron står på två grästungor vid den bortre stranden. Fågelns näbb når blommans mitt (`DRICK`). Träden står på gräs, även i klippen utifrån. Perrongen är lika lång som taket. **Hus vid vattnet:** 28/12 går husraden utan avbrott bakom dammen (Sannas krav 3), på sin trottoar bakom gräset, och bron i återblicken står på marken på var sida om sin lilla damm.

**Inte kontrollerat:** ingen har lyssnat på ljudet, det är bara mätt. Rörelserna är sedda i täta stillbilder (6 per sekund), inte i uppspelning.

**Efter inspelningen av rösten** (schemalagt 28/12 kl. 22.30, `128-129-malin-28-dec`, Sanna 27/12: *"Ja, schemalägg"*; andra sessioner gör inte stegen). Steg 4–9 görs bara om förhandsvisningen utan röst står som KLAR överst i LÄGE. Gör inget av det här förrän alla fem tagningarna finns. Allt körs från repots rot.

1. **Finns tagningarna?** `python3 produktion/youtube/inspelning-2026-12-28/alla.py | grep "129 tokyo"` visar fem rader med "finns" först och kostar inget. Filerna är `produktion/ljud-original/roster/bussen-till-tokyo/tagning-1.mp3` … `tagning-5.mp3`. Tagning 3 är `rost-3-fika.txt`, de andra har samma nummer som sin fil. Saknas någon: rapportera det till Sanna.
2. **Dela vid pauserna**, en fil per replik (61 filer), och lägg varje fil på −3 dBFS. Befintliga filer skrivs inte över.
```bash
i=0; for r in 1 2 3-fika 4 5; do i=$((i+1)); bash verktyg/rendera-plats.sh python3 verktyg/dela-tagning.py produktion/ljud-original/roster/bussen-till-tokyo/tagning-$i.mp3 avsnitt/129-bussen-till-tokyo/rost-$r.txt assets/ljud/roster/bussen-till-tokyo; done
```
```bash
for f in assets/ljud/roster/bussen-till-tokyo/*.m4a; do D=$(ffmpeg -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p'); ffmpeg -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"; done; ls assets/ljud/roster/bussen-till-tokyo/*.m4a | wc -l
```
3. **Kontrollera** ord för ord, och att ingen fil börjar eller slutar mitt i ett ord. Ändra aldrig röstens tempo. Orden att lyssna på står under Rösten. En dålig rad står kvar tills Sanna sagt ja till en omtagning: skriv upp raden och dess antal tecken.
```bash
for r in 1 2 3-fika 4 5; do python3 verktyg/dela-tagning.py --kolla avsnitt/129-bussen-till-tokyo/rost-$r.txt assets/ljud/roster/bussen-till-tokyo; done
```
4. **Nya tider:** `python3 avsnitt/129-bussen-till-tokyo/langder.py` ska skriva "61 rader, 61 inspelade". Den skriver `stopp/src/tokyo_rader.rs`.
   **Raderna i vägen in (01, 01b, 02):** räcker inte tiden stannar steg 7 och 8 med `vagen-in-tokyo` och de rader som krockar. Är det 01b som går in i 02 höjs `VILA` i `stopp/src/tokyo_vag.rs` med det som fattas plus 0,3 s, före bygget. Talet står bara där: nallen, texten, ljudet och delens längd läser det därifrån. Räkna före bygget: 2,2 + längden på 01 + 0,5 + längden på 01b ska vara högst 5,9 + `VILA`.
5. **Bygg** `kresa-stopp` och sedan `kresa-fika` med det gemensamma skriptet, efter besked om att det är vår tur. Det kräver 20 GB ledigt, stoppar om ett program blir över 1,95 GB och provstartar 20 gånger. Ingen `cargo test`, `check` eller `run`, och ta inte bort något i `target-rust/`. Går bygget sönder på en annan stads fil: rör den inte, rapportera.
```bash
PATH="$HOME/.cargo/bin:$PATH" bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh a
```
6. **`FIKA`:** fikapausen blir längre eller kortare med den riktiga rösten. Kör raden nedan. Stannar den med *"FIKA i ../../stopp/src/tokyo.rs … ska vara [a, b]"* skrivs de två talen in i `FIKA` i `stopp/src/tokyo_vag.rs` (filnamnet i felet stämmer inte), och steg 5 görs en gång till, båda byggena.
```bash
(cd produktion/kritans-resa/nalle-flow && DYLD_LIBRARY_PATH="$(~/.cargo/bin/rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib" PLATS=tokyo ../../../target-rust/release/kresa-fika timeline)
```
7. **Rendera om** alla delar som förhandsvisning (kommandot skriver också tiderna och nallens tabeller), och sätt ihop dem med rösten och utan text. Sök `plattor/pa-*.log` efter `Compilation took longer`: då saknas en figur i bilden, och den delen renderas igen. Introt behöver inte göras om.
```bash
(cd produktion/kritans-resa/nalle-flow && BYGGT=1 bash ../../../verktyg/rendera-plats.sh bash rendera-tokyo.sh snabb)
```
```bash
(cd produktion/kritans-resa/nalle-flow && bash ../../../verktyg/rendera-plats.sh bash satt-ihop-tokyo.sh rost)
```
   Filmen blir `film/avsnitt-129-forhandsvisning.mp4`. Den med text ligger kvar bredvid.
8. **Granska:** `bash verktyg/qa-film.sh avsnitt/129-bussen-till-tokyo/film/avsnitt-129-forhandsvisning.mp4`, täta bilder och skarvar igen, eftersom alla tider har flyttats. Kolla att Malin kommer 0,4–0,8 s efter handlingen, att gissningspauserna är kvar, att rad 15 kommer när den sista vagnen är ute och att de två tysta sekunderna i blomregnet finns kvar.
9. **Visa:** `python3 verktyg/feedback.py video 129 avsnitt/129-bussen-till-tokyo/film/avsnitt-129-forhandsvisning.mp4 --status granska --not "Med Malins röst"`. Uppdatera LÄGE och Status. Slutrendering, uppladdning och commit kräver Sannas ja.

Stegen är skrivna 27/12, innan något av dem har körts för den här filmen.

**Frågor till Sanna:**
1. ~~Är manuset godkänt?~~ Ja, 27/12.
2. ~~Blomregnet eller tåget som stora ögonblick?~~ Blomregnet, godkänt med manuset.
3. (Inte besvarad, lyktorna gäller tills Sanna säger annat.) Ska bussen i stället vara framme med berget Fuji långt bort, med en egen rad? Det ger Tokyo en känd sak vid namn, men Kapstaden i samma mix har också ett berg, och snön ligger bara på toppen ungefär fem månader om året, så raden får inte säga att den alltid är vit.
4. ~~Får rösten spelas in?~~ Ja, 27/12 (*"Spela in rösten för 128 och 129 också 28 dec"*): fem tagningar, 1 928 tecken enligt kön, en gång var.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ✅ gjorda 27/12 och sedda i scenerna | [`bildlista.md`](bildlista.md), `kontaktark.jpg`, `dockor/*/prov.jpg` |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | ✅ **inspelad, delad och kontrollerad 28/12:** 63 av 63 repliker (30b och 31b inspelade 29/12), −3 dBFS, jämförda ord för ord med whisper, även i den färdiga filmen. *"Mm!"* låg i raden före och är flyttat. Ingen har lyssnat än. Omtagningar kräver ett nytt ja från Sanna | `assets/ljud/roster/bussen-till-tokyo/`, `rost-*.txt` |
| 5 · Ljud | ⏳ `ljud/bygg-tokyo.py` med Malins röst 28/12: −15,2 LUFS (som 106–110), toppar −2,3 dB, inga repliker krockar, rad 15 kommer 0,1 s efter att sista vagnen är ute. Tåget susar (`ljud/svisch-1`), `tag-tjoff` används inte. **Ingen har lyssnat** | |
| 6 · Förhandsvisning | ⏳ **med Malins röst och onigirin, 5:12, `granska` 29/12.** `qa-film.sh` flaggar bara stillbilden vid 0:14. Täta bilder granskade: karpen, tåget, fågeln, blomregnet, fikapausens teckningar, slutplatsen och skarvarna | `film/avsnitt-129-forhandsvisning.mp4`, `nalle-flow/rendera-tokyo.sh`, `satt-ihop-tokyo.sh rost` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Tokyo (avsnitt 129) |
| **YouTube-titel (förslag)** | *Bussen till Tokyo \| Karp, snabbtåg och körsbärsblommor i Japan \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | karpen stor i orange och vitt, rosa körsbärsgrenar upptill, nallen i bussfönstret, *Tokyo* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan, och allén) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | karpen, tåget, glasögonfågeln, körsbärsträden |
| **Fikapausens saker (3)** | risbollen (hur det känns), solfjädern (en sak man använder), den lilla bron (var djuren är) |
| **Stora ögonblicket** | en vindpust i körsbärsträden, och rosa blomblad dalar förbi hela rutan: det snöar blommor |
| **Kärna** | Något vackert kan vara över på en liten stund, och då tittar man noga |
| **Barnet övar på** | fyra nya ord, snabbt och sakta, rosa, och att titta nära (ringarna runt ögonen, mönstret på karpen) |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan Tokyos egen melodi, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** rytmen. Tåget är det snabbaste i hela serien och blomregnet det långsammaste, och de ligger på var sin sida om fikapausen. Färgerna är mörkt trä, röda lyktor, grågrönt vatten, mossgröna klippta buskar och ljus vårhimmel. Det rosa sparas till stopp 4, utom en enda gren hos fågeln.

## Nytt mot 124

- **Något åker ifrån bussen.** Tåget står still när Malin frågar och susar sedan iväg åt vänster på två sekunder. Bussen står kvar.
- **Det stora ögonblicket har ingen som gör något.** Det är vinden. Nallen sitter still och följer ett blomblad med blicken.
- **Fågelns ansikte är saken.** De vita ringarna runt ögonen ritas i kod med resten av ansiktet och syns först när fågeln vänder sig.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet.

## Delarna i filmen

Skattade mot 124:s byggda tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, karpen | 0:27 | 31 s |
| Stopp 2, tåget | 0:58 | 31 s |
| Stopp 3, glasögonfågeln | 1:29 | 32 s |
| Fikapausen | 2:01 | 80 s |
| Stopp 4, körsbärsträden | 3:21 | 40 s |
| Återblick och hej då | 4:01 | 46 s |
| Prenumerera-kortet | 4:47 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Japan, **en röd papperslykta** poppar på ta-da:t med brickan *Tokyo*. Kritövergången i körsbärsrosa. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en smal gata med låga hus i mörkt trä, runda klippta buskar, en stenmur och två gatlyktor. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Tokyo.* | |
| samma bild | 01b *Tokyo är en jättestor stad i Japan!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Tokyo?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, inga rosa träd och inga röda lyktor.

### Stopp 1, karpen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en trädgård med en damm. Näckrosblad på vattnet, en liten röd bro över dammens smala ände och en tall klippt i runda tussar. **En orange och vit rygg glider under ett näckrosblad.** Bussen bromsar | – | |
| klipp: detalj på ryggen, som står still under bladet | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: karpen simmar fram åt vänster och upp mot ytan | – | vatten som kluckar (lågt) |
| karpen poppar | 06 *En karp!* | `pop`, `blubb-3` |
| klipp: närbild. **Karpen sticker upp munnen ur vattnet och gapar**, rund som ett o. Två bubblor | 0,6 s in: 07 *Karpen gapar. Blubb, blubb!* | `blubb-3`, `blubb-4`, sedan `nalle-fniss-4` (−2,7) |
| klipp: halvbild på dammen. Två karpar till glider förbi under ytan, en röd och vit och en gul med svarta fläckar | 08 *Varje karp har sitt eget mönster.* | |
| klipp: helbild. Karpen gapar en gång till och sjunker | 10 *Hej då, karpen!* | `blubb-4`, `nalle-hejda-1` (−6,3) |
| tut, trädgården glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Bron och tallen finns i bilden hela stoppet men nämns inte, de är fikapausens saker. Karpen stannar i vattnet och hoppar inte. Nummer 09 är tomt, som i 124.

### Stopp 2, tåget, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: gatan går längs en hög banvall med en perrong. **En lång, vit, spetsig nos sticker fram bakom perrongens tak.** Bussen bromsar | – | |
| klipp: detalj på nosen, som står still | 12 *Hm … en lång, vit nos! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, taket glider undan och tåget syns: vitt, med en blå rand och en rad fönster | – | bussen, lågt |
| tåget poppar | 13 *Ett tåg!* | `pop`, en mjuk tvåtonssignal (ny) |
| klipp: närbild på nosen från sidan | 14 *Nosen är lång, som en fågelnäbb!* | `nalle-ooo-2` (−16,3) före raden |
| klipp: helbild. **Tåget glider iväg åt vänster, snabbare och snabbare**, vagn efter vagn, och är borta. Buskarna på banvallen vajar efteråt | när sista vagnen är ute: 15 *Swisch! Tåget är jättesnabbt.* | ett mjukt sus som stiger och klingar av (`sus`), `nalle-wow-2` (−8,6) efter raden |
| samma bild. Banan är tom, och långt bort hörs signalen en gång till | 16 *Hej då, tåget!* | signalen, lågt, `nalle-hejda-2` (−5,2) |
| tut, banvallen glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Tåget åker på sin banvall ovanför gatan och korsar aldrig bussens väg. Ingen syns i fönstren. Det är en ny bild, inte kanalens röda tåg. Nosen ritas lång och spetsig, som på den tågmodell vars nos gjordes efter kungsfiskarens näbb.

### Stopp 3, glasögonfågeln, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en trädgårdsmur med en ensam gren över, med några få rosa blommor. **En liten grön fågel sitter på grenen med ryggen mot oss.** Bussen bromsar | – | |
| klipp: detalj på fågelns rygg och stjärt | 18 *En liten grön fågel! Vem är det där?* | |
| gisspaus 3 s: fågeln hoppar runt på grenen, ett halvt varv i två små hopp, och står vänd åt vänster | – | `fagel-pip` (lågt) |
| fågeln poppar | 19 *En glasögonfågel!* | `pop`, `fagel-pip` |
| klipp: närbild på huvudet. En vit ring runt ögat. Fågeln blinkar | 20 *Den har vita ringar runt ögonen. Som glasögon!* | `nalle-fniss-4` (−2,7) efter raden |
| klipp: halvbild. **Fågeln sträcker sig fram och sticker näbben i en blomma** | 0,6 s in: 21 *Fågeln dricker ur blomman.* | |
| klipp: helbild. Fågeln nickar, grenen gungar lite | 22 *Hej då, glasögonfågeln!* | `fagel-pip`, `nalle-hejda-3` (−8,4) |
| tut, muren glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Malin säger inte *körsbär* här, och det är en enda gren, inte ett träd. Fågeln är liten, mindre än sparven i 128, och hoppar men flyger inte.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Tokyo, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar risbollen på sitt fat: en rundad trekant med riskorn och en mörk remsa nertill | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| risbollen fylls i | 30 *En risboll!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| risbollen vickar till och står kvar. Nallen slickar sig om munnen | 30b *Den heter onigiri.* · 31 *Riset är mjukt och klibbigt.* · 31b *Onigiri är ett vanligt mellanmål i Japan.* (risbollen vickar till en gång till) | `nalle-nojd-2` (−18,2) efter 31b |
| **lila rullgardin**, kritan ritar solfjädern: en halvcirkel med veck, spjälor och tre blommor, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| solfjädern fylls i | 33 *En solfjäder!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| solfjädern vajar lugnt fram och tillbaka, med en liten bris vid kanterna. Nallen tittar upp | 34 *Den fläktar så skönt.* | `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar den röda bron: en båge med räcke, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| bron fylls i | 36 *En liten bro!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla karpen simmar under bron**, från höger till vänster | 37 *Under bron simmar karpen.* | `blubb-4` (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Körsbärsträden varken syns eller nämns i pausen. Ingen gul rullgardin, och ingen rosa, så att det rosa sparas.

### Stopp 4, körsbärsträden, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: muren tar slut och **hela rutan fylls av rosa**. Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på en gren full av blommor, som står still | 40 *Oj, så rosa! Vad är det där?* | |
| gisspaus 3 s, helbild: bussen rullar sakta och stannar. Träd efter träd, alla rosa | – | bussen, lågt |
| träden poppar | 41 *Körsbärsträd!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: bussen liten i en allé av rosa träd | 42 *Träden är fulla av rosa blommor.* | |
| klipp: helbild i bussen. **En vindpust: grenarna vajar, och blomblad lossnar och dalar sakta förbi hela rutan.** Nallen följer ett av dem med blicken. Det landar på fönsterlistens utsida | 1,0 s in: 43 *Oj! Det snöar blommor!* | ett mjukt sus (`sus`, lågt), `nalle-wow-2` (−8,6) efter raden |
| samma bild, 2 s utan ord. Bladen dalar | – | melodin ensam |
| klipp till utsidan: marken under träden är rosa av blad, och fler dalar | 44 *Körsbärsträden blommar varje vår.* | |
| samma bild | 45 *Sedan dalar blommorna ner.* | |
| klipp: helbild i bussen. De sista bladen dalar, nallen ler | 46 *Hej då, körsbärsträden!* | `nalle-hejda-1` (−6,3) |
| tut, allén glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Blombladen faller utanför rutan och fastnar aldrig på glaset. De är få och stora, 15–20 åt gången, och faller sakta med en liten svängning, så att bilden blir lugn. Träden är fortfarande rosa när bussen åker.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden. Tåget står vid sin perrong.

48 *Oj, vad mycket vi har sett!* · 49 *Karpen.* · 50 *Tåget.* · 51 *Glasögonfågeln.* · 52 *Körsbärsträden.* · 53 *Risbollen.* · 54 *Solfjädern.* · 55 *Och bron.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar på en gata där **röda papperslyktor hänger på rad**, samma lykta som i introt | 56 *Nu är bussen framme, vid de röda lyktorna!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler, med ett rosa blomblad kvar på fönsterlisten | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Dammen med karpen, glasögonfågeln på sin gren, tåget på banvallen och ett körsbärsträd. Karpen gapar, fågeln nickar, tåget ger signal och ett blomblad dalar | 60 *Hej då, Tokyo!* | blubb, pip, signalen, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

Lyktorna är släta och röda, utan tecken eller text.

## Rösten

Fem tagningar och `tagning-6-onigiri` (30b och 31b, 29/12), en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-tokyo/`. 61 rader, 1 928 tecken med taggar och radbrytningar enligt inspelningskön (1 877 utan radbrytningarna, ca 1 367 utan taggar), och ungefär 99 s tal.

Lyssna särskilt på *Tokyo* (betoning på *To*), *glasögonfågel* (ett långt ord, ska inte hackas), *körsbärsträd* och *risboll*.

## De sanna sakerna

Källkollade 2026-12-27 (sidorna öppnade och lästa, om inget annat står).

| Rad | Påstående | Källa |
|---|---|---|
| 01b | Tokyo är en jättestor stad | FN:s siffror 2025: 33 miljoner, trea i världen. Därför inte *störst* |
| 07 | karpar kommer upp till ytan och gapar | Duke Gardens |
| 08 | ingen karp har samma mönster som en annan | Practical Fishkeeping (en hobbytidning, ingen studie). Mönstret kan ändras när karpen växer, så raden säger inget om hela livet |
| 14, 15 | snabbtågens nos är lång, och en modells nos gjordes efter kungsfiskarens näbb. Tågen hör till världens snabbaste | Trellis om ingenjören bakom nosen, Railway Gazette 2025 (320 km/h) |
| 19, 20 | fågeln heter glasögonfågel och har en vit ring runt ögat | Wikipedia. Artens hela namn är längre, *glasögonfågel* är släktets namn och räcker för barn |
| 21 | glasögonfågeln äter nektar | Wikipedia. Att den gör det just i körsbärs- och plommonblommor står bara i sökträffar |
| 30b, 31b | risbollen heter onigiri och är ett vanligt mellanmål i Japan | Sanna 29/12 |
| 31 | riset i en risboll är klibbigt, och bollen är ofta en trekant med en remsa sjögräs | Wikipedia om onigiri, Japans jordbruksdepartement |
| 34 | en solfjäder fläktar svalt | allmänt känt, ingen källa behövs |
| 37 | trädgårdar i Tokyo har karpdammar med små röda bågbroar | Hotel New Otanis trädgård |
| 43–45 | körsbärsträden blommar varje vår i ungefär två veckor, och bladen faller som snö | japan-guide.com. *Blomsnö* är ett eget ord på japanska (sökträff) |
| 56 | röda papperslyktor hänger längs gator i Tokyo | Wikipedia om chōchin. De hänger mest utanför matställen och på festivaler och är inga religiösa föremål |

## Att göra

1. ~~Sannas svar på manuset.~~ Godkänt 27/12.
2. **Bilder:** listan i [`bildlista.md`](bildlista.md). Prompterna skrivs efter 124:s.
3. ~~Bygget.~~ Klart 27/12. Blomregnet som egen bit: `film/prov-blomregnet.mp4`, visad för Sanna 27/12, inget svar än.
4. **Röst:** i inspelningskön 28/12. Sedan stegen under *Efter inspelningen av rösten* i LÄGE.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar, och ingen närbild på nallen alls utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Körsbärsträden avslöjas inte före stopp 4 (en ensam gren utan namn vid stopp 3), och lyktorna syns bara i introt och slutet. ✅
- Karpen och glasögonfågeln har inte varit med i någon tidigare resa eller något tidigare förslag. Sparven är Berlins. ✅
- Två av fikapausens saker har synts utan namn före pausen: bron vid karpens damm, och risbollen på sitt fat i kiosken efter fågelns mur. Solfjädern är ny i pausen och står på ett litet bord i återblicken. ✅
- Ingen människa utom kafémannen i kiosken (Sannas krav 2), inga flaggor, inga bilar, inga fåglar som flyger. Inga tecken eller text på tåg, lyktor och hus, inga maskotar, inga tempel. ✅
- Malin efter handlingen: 07 och 21 kommer 0,6 s in, 15 när tåget är borta, 43 en sekund in i blomregnet. ✅
- Namnen: karpen fem gånger med fikapausen (06, 07, 10, 37, 49), körsbärsträden fyra (41, 44, 46, 52). ✅
- Inget går genom något: karpen vid ytan, tåget mot perrongtaket och stolparna, näbben i blomman, muggen och kronbladet som landar är sedda i täta bilder. ✅
- Skarvarna mellan delarna är sedda bild för bild och går ihop. ✅
- När kameran åker in genom fönstret (0:22) står samma hus, lyktor och buskar kvar på samma plats (`ute_saker`, `gatan_ute` i `tokyo_vag.rs`). ✅
