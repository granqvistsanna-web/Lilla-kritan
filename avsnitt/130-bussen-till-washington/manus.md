# Avsnitt 130 – Bussen till Washington

Sjätte **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md) och [129 Bussen till Tokyo](../129-bussen-till-tokyo/manus.md): nallen åker buss genom Washington och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"planera bussen till köpenhamn, tokyo, washington, stockohlm, german huvudstad, brazil huvudstad, sydafrika huvudstad"*, och 2026-12-27: *"Skriv manusen för Washington, Brasilia och Kapstaden"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 19.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.08, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-130-forhandsvisning.mp4`, halv storlek). Alla sju anteckningarna är åtgärdade: pannkakskiosken är borta ur första bilden och kommer vid fikat, där mannen vinkar en gång. Husraden är hel utan skarvar, med en blekare rad bakom. Bäcken låter 8 dB lägre, fontänens skål är större, det är färre träd på högst två djup, och inget träd försvinner plötsligt. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

**Bilden rättas efter Sannas sju punkter 28/12 och är inte kontrollerad än.** Röstjobbet i kväll gör bara delningen och kontrollen av tagningarna tills den här rutan är borttagen. Den session som bygger filmen tar bort rutan när bilden är klar och kontrollerad.

## LÄGE 2026-12-27 (för en ny session)

**Manuset är godkänt av Sanna 2026-12-27.** Rösten har sitt ja (28/12, se nedan). Omtagningar och andra krediter, slutrendering, commit och uppladdning kräver ett eget ja.

**Filmen är byggd i fframes** som en **förhandsvisning utan röst** (Malins rader som text, halv skala): `film/avsnitt-130-forhandsvisning-text.mp4`, på kortet `130` med status `granska` (Sanna ville ha alla bussresor under Att granska 27/12). Alla nya versioner läggs upp med `--status granska`. Koden ligger i `produktion/kritans-resa/stopp/src/` (`washington.rs`, `washington_vag.rs`, `washington_matt.rs`, `slut_washington.rs`), fikapausen i `nalle-flow/fika/src/washington.rs`.

**Egna program för 130–132:** `kresa-stopp-b` och `kresa-fika-b` (introt: `kresa-intro`). Washingtons bilder är riktiga filer i `stopp/media-b/`, aldrig i `stopp/media/`. Bygg bara med `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b`, efter en rad till 131 och 132. `rendera-washington.sh` bygger inget själv.

**Granskat i bild 27/12** (kontaktark av alla delar och förstoringar runt kontakterna): introt, vägen in, de fyra stoppen, fikapausen och slutet. Rättat efter granskningen:
- **Spegelbilden:** spetsen har vatten under sig, vinden syns i träden och i fem lönnlöv innan bilden går sönder i små vita bitar, och kameran går närmare medan det blåser. Klippet utifrån visar hela spegelbilden. Prov: [`film/prov-spegelbilden-2.mp4`](film/prov-spegelbilden-2.mp4).
- **Tvättbjörnen** står längre bak bakom stammen, så att tassarna inte sticker fram under rötterna.
- **Vita huset:** springorna i räcket på taket såg ut som bokstäver på håll och är nu släta ljusa plattor. Ett träd till skymmer flygeln tills pelarna kommer. Utifrån står bussen till vänster om fontänen.
- **Gåsen och ungarna** simmar till höger om nallen, som skymde dem förut.
- **Återblicken:** dammarna ligger på gräset, inte ut över vägen, och trädet med hålet är fritt.
- **Vägen in:** lyktorna och trädet står på trottoaren, bakom bussen.
- **Introt:** Vita huset är mindre, så att bussen syns.
- **Tvättbjörnen** reser sig med bakfötterna plant på marken (förut pekade tårna upp), och båda framtassarna är i vattnet.

**Rättat efter Sannas feedback 28/12** (renderat och upplagt som textförhandsvisning 28/12 kl. 10; ligger i koden, så bygget kl. 23.45 får med det av sig självt):
- **Gåsens hals** (1:35, *"improve transition bird neck"*): den lösa bilden av halsen bakifrån är borta. Det är samma gås hela vägen: den ligger gömd i ett tätare gräs, sträcker mjukt upp halsen strax efter klippet till detaljbilden, tittar sig om, reser sig och går fram (`wa_lage` och `wa_landskap` i `washington.rs`, `LIGGER`). Gräset prasslar svagt två gånger (`bygg-washington.py`). `washington-gas-nacke.png` används inte längre.
- `TVATT_SITT` i `lager/matt.json` är rättad till samma tal som i `washington_matt.rs`, annars hade nästa körning av `klipp-washington.py` tagit tillbaka tårna som pekar upp.

**Ombyggt 28/12 efter Sannas fyra krav och hennes byte av fikasaker** (granskat i den färdiga filmen, 6 bilder/s från utsidan till *Nu åker vi*, skolbussen och raketen, resten glesare; upplagt som textförhandsvisning kl. 13):
- **Övergången in** (0:22, *"polish transition"*): gatan är densamma ute och inne (`staden_ute` i `washington_vag.rs`, `vagsak` i `washington.rs`). Klippet ut och in vid tornet har också samma träd, häck och damm.
- **Kiosken:** kafémannen säljer pannkakorna (`kiosken` i `washington.rs`, `i_fonstret_av` i `kopenhamn.rs`), på vägen in och i återblicken. När bussen kör förbi hamnar han bakom nallen en knapp sekund innan pannkakorna har gått ur bild.
- **Staden:** husraderna fortsätter bakom parken (`KVARTER`), i återblicken och i hejdå-bilden (`stad` i `slut_washington.rs`). Runt Vita huset och vid den långa dammen är det park, utan husrader.
- **Skolbussen och raketen** i stället för lönnlövet och trädet med hålet, i fikapausen (`fika/src/washington.rs`: `barnen`, `elden`, `lyfter`) och i återblicken. Lönnlöven som blåser förbi vid tornet är kvar.
- **Teckningarna:** kontur och 9–10 streck mätta ur bilden (`hornkontur` i `klipp-washington.py`, `washington-detaljer.json`). Pannkakans är också omgjord.
- `langder.py` och `FIKA` är omräknade efter de nya raderna.

**Inte kollat:** ingen har lyssnat på ljudet. Replikernas längder är skattade ur stavelserna, så tiderna flyttar sig när rösten finns. Gåsens kackel lades in 28/12: en riktig kanadagås, CC0 (`ljud/README.md`).

**Rendera om**, från `produktion/kritans-resa/nalle-flow/`:

```bash
bash ../../../verktyg/rendera-plats.sh bash rendera-washington.sh snabb
```
```bash
bash ../../../verktyg/rendera-plats.sh bash satt-ihop-washington.sh text
```
```bash
bash ../../../verktyg/qa-film.sh ../../../avsnitt/130-bussen-till-washington/film/avsnitt-130-forhandsvisning-text.mp4
```

En enda del: delens namn sist (`rendera-washington.sh snabb gasen`). Introt renderas för sig med `EN_KONTEXT=1 PLATS=washington …/kresa-intro render --scale 0.5 -o film/intro-washington.mp4`. Till slutrenderingen renderas det utan `--scale 0.5`.

**Rösten spelas in 28/12 kl. 16.30** av inspelningskön (`python3 produktion/youtube/inspelning-2026-12-28/alla.py kor`, Sanna 27/12: *"Spela in rösten för 130–132 också 28 dec"*), 2 009 tecken, en gång var. Spela inte in något här, och **ändra inte `rost-*.txt`**. **Kl. 23.45 samma dag** lägger den schemalagda körningen `130-132-malin-28-dec` in rösten efter listan här. Andra sessioner gör inte stegen.

### Efter inspelningen av rösten

Samma steg som i [126](../126-bussen-till-kopenhamn/manus.md). Alla kommandon körs från repots rot. Gör inget av det här om inte alla fem tagningarna finns: `ls produktion/ljud-original/roster/bussen-till-washington/tagning-{1,2,3,4,5}.mp3`. Saknas någon: spela inte in den, skriv det i kortet och sluta.

**1. Dela tagningarna** vid pauserna, en fil per rad. Tagning 3 är `rost-3-fika.txt`:

```bash
for x in 1:1 2:2 3:3-fika 4:4 5:5; do python3 verktyg/dela-tagning.py produktion/ljud-original/roster/bussen-till-washington/tagning-${x%%:*}.mp3 avsnitt/130-bussen-till-washington/rost-${x#*:}.txt assets/ljud/roster/bussen-till-washington; done
```

**2. Kontrollera filerna** (ska bli 61). Skriptet skriver `KONTROLLERA` vid rader där ett ord saknas eller är avklippt. Dela om den tagningen: ta bort just de `.m4a`-filerna först, för filer som finns skrivs inte över. Är själva inspelningen fel: skriv det till Sanna, en omtagning kräver ett nytt ja.

```bash
ls assets/ljud/roster/bussen-till-washington/*.m4a | wc -l
```

**3. Samma nivå på alla rader**, toppen på −3 dBFS. Efter kontrollen, före mätningen:

```bash
for f in assets/ljud/roster/bussen-till-washington/*.m4a; do D=$(ffmpeg -nostdin -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p'); ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"; done
```

**4. Mät längderna och räkna ut `FIKA`**, före bygget. Första kommandot ska säga `61 rader, 61 inspelade`:

```bash
python3 avsnitt/130-bussen-till-washington/langder.py
```
```bash
(cd produktion/kritans-resa/nalle-flow && python3 fika-tid.py washington skriv)
```

**5. Bygg**, en gång för 130, 131 och 132 tillsammans. Gör därför steg 1–4 för alla tre först. Minst 20 GB ledigt enligt `df -h .`, annars bygg inte. Kör i bakgrunden. Raden `BYGG-RESOR … SLUT, allt gick igenom` ska komma sist, annars: rendera inte.

```bash
bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b
```

**6. Tiderna**, och kontrollen att ingen rad går in i nästa (skriver `ok`):

```bash
(cd produktion/kritans-resa/nalle-flow && bash rendera-washington.sh tider && python3 -c "import runpy; runpy.run_path('ljud/text-washington.py'); print('ok')")
```

**7. Rendera alla sju delarna** i halv skala, i bakgrunden. Sju rader ska sluta med `klar`. Sökningen efteråt ska vara tom:

```bash
(cd produktion/kritans-resa/nalle-flow && bash ../../../verktyg/rendera-plats.sh bash rendera-washington.sh snabb)
```
```bash
grep -l "Compilation took longer" produktion/kritans-resa/nalle-flow/plattor/pa-{vagen-in-washington,tvattbjornen,vitahuset,gasen,fika-washington,washingtontornet,slut-washington}.log
```

**8. Sätt ihop med rösten** → `film/avsnitt-130-forhandsvisning.mp4`. Ordet `snabb` ska stå sist, annars letar skriptet efter delar i full storlek. Loggen ska ha 61 rader med `MALIN`, för saknade röstfiler ger inget fel:

```bash
(cd produktion/kritans-resa/nalle-flow && bash ../../../verktyg/rendera-plats.sh bash satt-ihop-washington.sh snabb) | tee /tmp/130-mix.log; grep -c MALIN /tmp/130-mix.log
```

**9. Granska och lägg upp.** Titta på täta bilder (6/s) av tassarna i vattnet, ungarna som plumsar i, spegelbilden som går sönder och kommer tillbaka, och tvättbjörnen som kryper in i hålet, och på skarvarna. Kontrollera att det Malin säger syns när hon säger det. Sedan:

```bash
bash verktyg/qa-film.sh avsnitt/130-bussen-till-washington/film/avsnitt-130-forhandsvisning.mp4
```
```bash
python3 verktyg/feedback.py video 130 avsnitt/130-bussen-till-washington/film/avsnitt-130-forhandsvisning.mp4 --namn "130 Bussen till Washington" --status granska --not "förhandsvisning med Malins röst, halv skala"
```

Uppdatera LÄGE och Status här. **Slutrendera inte.**

**Fällor:** ändras en röstfil efter steg 4 måste 4–8 göras om. **Vägen in har fasta tider:** rad 01 och 01b får vara högst 5,4 s tillsammans, rad 03 högst 2,1 s och rad 04 högst 1,4 s. Annars stannar steg 6 med raderna som krockar. Höj då `VILA` i `stopp/src/washington_vag.rs` **och `V=2.2`** i `ljud/text-washington.py` och på Washingtons rad i `ljud/bygg-gard.py`, och bygg om. Ljudskriptet ska inte skriva `SAKNAS` någonstans. Introt renderas inte om.

**Mina val, som Sanna inte har sagt något om:**
- **Barnen i skolbussens fönster:** Malin säger att den kör barnen till skolan, så sex barn tittar upp ett efter ett. **Månen** syns när Malin säger att raketen kan flyga dit.
- **Tvättbjörnen känner efter mat med tassarna**, i stället för planens *doppar maten*. Att tvättbjörnar tvättar maten är mest sett hos djur i fångenskap. Ute letar de med tassarna i vattnet, och det är det bilden visar.
- **Gåsens ungar plumsar i dammen**, en i taget. Tre ungar, inte fem, så att stoppet inte blir längre än de andra.
- **Tornet** är ordet för Washingtonmonumentet efter att Malin har sagt hela namnet en gång. Planen hade *en hög sten*.
- **Vindpusten har fått två rader:** bilden blåser bort (44) och kommer tillbaka (45). Det blir som tittut, och det är filmens enda spänning.
- **Bussen är framme vid Vita huset**, samma hus som vid stopp 2 och i introts ikon, som planen säger. Det finns ingen egen rad om slutplatsen.
- **Vinden syns innan spegelbilden går sönder:** fem lönnlöv blåser förbi och kronorna rör sig. De står inte i manuset.
- **Tvättbjörnen reser sig på bakbenen** med nöten, i stället för att sitta ner.
- **Inga flaggor och inga människor.** Vita huset har ingen flagga på taket och inget staket, bara en låg häck. Ringen av flaggor runt tornet finns inte.

**Ingen vit kant inne i djuren** (Sanna 27/12, *ingen vit kant alls*). Bara den tunna kritlinjen syns mellan delarna, och den vita kanten går runt hela djuret. Varje docka får en provbild i vila och i rörelsens två ytterlägen (`dockor/<djur>/prov.jpg`). **Klart 27/12:** tvättbjörnen och gåsen (`python3 dockor/bygg.py tvatt gas`, delarna ur `ark-v2`). Gåsens hals tonas ut över bröstet utan skugga, och hennes vita fält är sänkta till 222, annars byter kantklippningen färg på dem. `GAS_VATTEN` = 710, ur `dockor/gas/punkter.json`.

**Lagren är klara (27/12):** `python3 lager/klipp.py [ark]` klipper alla lager, `python3 dockor/bygg.py nacke sover` gåsens hals och den sovande tvättbjörnen, och hela samlingen syns i [`kontaktark.jpg`](kontaktark.jpg). Sedan 28/12 används inte `pannhus` längre, utan `kiosk` och `kafeman`. Måtten ligger i `lager/matt.json`. `klipp-washington.py` är kört utan `--media`: `washington_matt.rs`, `washington-rutor.json` och kritans konturer finns, bilderna ligger i `lager/media/`.

**Provat som stillbilder i filmens skala, med samma tal som i koden:** stopp 1 (svansen bakom stammen, tassarna på strandkanten, i vattnet och med nöten), stopp 2 (huset vitt mellan träden, sedan helt), stopp 3 (halsen bakifrån ur gräset, gåsen och ungarna vid dammen), stopp 4 (bara spegelbilden medan kronorna döljer tornet, sedan båda) och den sovande tvättbjörnen i hålet. **Inte provat:** vägen in, bilderna utifrån, återblicken, och all rörelse.

**Rättat efter stillbilderna:** kronorna vid tornet glider fortare (`KRON_P` 2,2, annars syntes tornet för tidigt) och den första har fått en stam. Gåsens hals klipps vid marken när den dyker ner, och huvudet duckar djupare. Maskrosorna flyttades från gåsens fötter. Tornet är lika varmt vitt som Vita huset.

**Bilderna görs i Google Flow med `model: "Nano Banana 2.1"` utskrivet i varje jobb** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*), `max_credits: 0`, högst två jobb i kön åt gången.

**Frågorna till Sanna är besvarade 27/12:** manuset är godkänt, och rösten spelas in 28/12.

**Inget flyter på vattnet** (Sanna 27/12, ur 127): hus, träd och saker står på mark, med en strandkant och en skugga. Tornet, träden och häcken har 14–22 px gräs till den långa dammen vid stopp 4 och utifrån, och minst 14 px i slutet. **Kolla på stillbilder före renderingen:** bäcken, gåsens damm, fontänen, den långa dammen inifrån och utifrån, återblicken och hejdå-bilden.

**Mat som står framme ligger på ett fat** (Sanna 27/12): pannkakorna har ett fat, på kioskens disk, i fikapausen och i återblicken.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | godkänd av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | klar 27/12, 17 av 17 jobb i Flow | [`kontaktark.jpg`](kontaktark.jpg), [`bildlista.md`](bildlista.md) med alla prompter |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 61 av 61 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. Ingen har lyssnat på ljudet än. **Kvar:** `langder.py`, bygget, `FIKA` (båda talen, även sträckan) och förhandsvisningen med röst, när bilden är klar. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-washington/`, `rost-*.txt` |
| 5 · Ljud | byggt ur vårt bibliotek, ingen har lyssnat. Gåsens kackel (CC0) inlagt 28/12 | [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | klar utan röst 27/12, på kort `130` som `granska`. Rösten läggs in 28/12 | `film/avsnitt-130-forhandsvisning-text.mp4` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Washington (avsnitt 130) |
| **YouTube-titel (förslag)** | *Bussen till Washington \| Tvättbjörn, gås och Vita huset i USA \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | tvättbjörnen stor med tassarna i vattnet, nallen i bussfönstret, *Washington* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan, och den långa dammen) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | tvättbjörnen, Vita huset, gåsen, tornet (Washingtonmonumentet) |
| **Fikapausens saker (3)** | pannkakan (hur det känns), skolbussen (vad den gör), raketen (vart den kan flyga) |
| **Stora ögonblicket** | tornet står en gång till i vattnet, upp och ner. En vindpust blåser bort bilden, och när vattnet blir stilla är den tillbaka |
| **Kärna** | Vattnet kan visa en sak en gång till |
| **Barnet övar på** | fyra nya ord, upp och ner, borta och tillbaka, och vitt |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan landets melodi, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** det vita. Huset och tornet är vita mot stora gröna gräsmattor och mörkgröna träd, och allt annat hålls i tegelrött, grönt och blått. Paris hade höjden. Här är det spegeln som är saken, så tornet visas aldrig klipp för klipp uppåt.

## Nytt mot 124

- **Saken syns först som en spegelbild.** Barnet gissar på något som ligger upp och ner i vattnet.
- **Det stora ögonblicket försvinner och kommer tillbaka.** Vinden krusar vattnet, bilden går sönder och sätts ihop igen. Ingen gör något, som i blomregnet i 129.
- **Tre ungar gör samma sak efter varandra.** Plums, plums, plums.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet.

## Delarna i filmen

Skattade mot 124:s byggda tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, tvättbjörnen | 0:27 | 31 s |
| Stopp 2, Vita huset | 0:58 | 30 s |
| Stopp 3, gåsen | 1:28 | 33 s |
| Fikapausen | 2:01 | 80 s |
| Stopp 4, tornet | 3:21 | 41 s |
| Återblick och hej då | 4:02 | 46 s |
| Prenumerera-kortet | 4:48 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till USA, **Vita huset** poppar på ta-da:t med brickan *Washington*. Kritövergången i gräsgrönt. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en gata med låga hus i rött tegel, trappor upp till dörrarna, stora lönnar och två gatlyktor. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Washington.* | |
| samma bild | 01b *Washington är en stor stad i USA!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Washington?* | svagt swoosh |
| bussen startar. Husen står tätt på båda sidor. I en kiosk säljer en kaféperson pannkakor | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, inget vitt hus och inget torn. Pannkakorna och lönnarna glider förbi utan namn.

### Stopp 1, tvättbjörnen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en park med höga träd och en liten bäck med runda stenar. Ett stort träd har ett mörkt hål i stammen. **En randig svans sticker fram bakom stammen.** Bussen bromsar | – | |
| klipp: detalj på svansen, som vickar till | 05 *Oj, en randig svans! Vem är det där?* | |
| gisspaus 3 s: tvättbjörnen kliver fram bakom trädet och går ner till bäcken, vänd åt vänster | – | bäcken som porlar (lågt) |
| tvättbjörnen poppar | 06 *En tvättbjörn!* | `pop`, `tvattbjorn-gullig` |
| klipp: närbild. **Tvättbjörnen sätter båda framtassarna i vattnet och känner sig fram mellan stenarna** | 0,6 s in: 07 *Tvättbjörnen doppar tassarna i vattnet.* | plask (lågt), sedan `nalle-fniss-4` (−2,7) |
| klipp: halvbild. Den lyfter upp en nöt ur vattnet och håller den i båda tassarna | 08 *Den känner efter mat med tassarna!* | `nalle-ooo-2` (−16,3) |
| klipp: helbild. Tvättbjörnen tittar upp mot bussen med nöten i tassarna | 10 *Hej då, tvättbjörnen!* | `tvattbjorn-gullig`, `nalle-hejda-1` (−6,3) |
| tut, parken glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Trädet med hålet finns i bilden hela stoppet men nämns inte. Tvättbjörnen går på fyra ben, från sidan, och är en ny docka: kanalens tvättbjörn är en tvåbent figur. Tassarna ligger på nöten, inte i den. Nummer 09 är tomt, som i 124.

### Stopp 2, Vita huset, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en stor gräsmatta med en låg häck och mörkgröna träd. **Höga vita pelare syns mellan träden.** Bussen bromsar | – | |
| klipp: detalj på pelarna, som står still | 12 *Hm … höga, vita pelare! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, träden glider undan och hela huset syns: vitt, brett, med en rund del med pelare mitt på | – | bussen, lågt |
| huset poppar | 13 *Ett stort, vitt hus!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: huset bakom gräsmattan, bussen liten på gatan | 14 *Det heter Vita huset.* | |
| klipp: halvbild på husets fönster, rad efter rad | 15 *Huset har över hundra rum!* | `nalle-ooo-2` (−16,3) före raden |
| klipp: helbild i bussen. **Fontänen på gräsmattan sprutar upp en stråle** | 16 *Hej då, Vita huset!* | vatten som sprutar (lågt), `nalle-hejda-2` (−5,2) |
| tut, gräsmattan glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Ingen flagga på taket, inga människor, inget staket. Huset är en enkel vit form med fönster och pelare, utan text.

### Stopp 3, gåsen, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en gräsmatta med högt gräs i kanten och en liten rund damm. **En lång svart hals sticker upp ur gräset.** Bussen bromsar | – | |
| klipp: detalj på halsen och huvudet bakifrån | 18 *En lång, svart hals! Vem är det där?* | |
| gisspaus 3 s: gåsen kliver fram ur gräset åt vänster. Den har vit kind och brun kropp | – | kackel (lågt) |
| gåsen poppar | 19 *En gås!* | `pop`, kackel |
| klipp: halvbild. **Tre gula ungar kommer fram ur gräset, en i taget, och går på rad efter gåsen** | när den tredje är framme: 20 *Gåsens ungar går på rad.* | små pip, `nalle-fniss-4` (−2,7) efter raden |
| klipp: helbild. Gåsen glider ut på dammen. **Ungarna hoppar i efter varandra: plums, plums, plums**, och simmar på rad | efter det tredje plumset: 21 *Plums! Ungarna kan redan simma.* | tre små plums, `nalle-wow-2` (−8,6) efter raden |
| samma bild. Gåsen och ungarna simmar bort åt vänster | 22 *Hej då, gåsen!* | kackel (lågt), `nalle-hejda-3` (−8,4) |
| tut, gräset glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Dammen här är liten och rund. Den långa dammen sparas till stopp 4, och inget torn syns. Ungarna räknas inte. Gåsen flyger inte.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Washington, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | 0,6 s in: 27 *Mm! Nallen dricker varm mjölk.* | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar pannkakan: en rund trave med en klick på toppen | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| pannkakan fylls i | 30 *En pannkaka!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| sirapen rinner sakta ner längs kanten. Nallen slickar sig om munnen | 31 *Pannkakan är varm, med söt sirap på.* | `nalle-nojd-2` (−18,2) |
| **lila rullgardin**, kritan ritar skolbussen: lång, med huv, sex fönster, dörr, rand och två hjul, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| bussen fylls i | 33 *En gul skolbuss!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| barnen tittar upp i fönstren ett efter ett, och bussen skumpar lite | 34 *Den kör barnen till skolan.* | `nalle-wow-2` (−8,6), `leksakstut-4` (−14) |
| **ljusblå rullgardin**, kritan ritar raketen: spets, runt fönster och tre fenor, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| raketen fylls i | 36 *En raket!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **raketen lyfter lite** med eld och rök, står en stund i luften med månen ovanför och landar igen | 37 *Den kan flyga till månen.* | `pschhh-2`, `sus-1` (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Tornet och vattnet varken syns eller nämns i pausen. Ingen gul rullgardin. Skolbussen har huv, svart rand och svarta hjul, så att den inte liknar nallens buss. Raketen är vit utan flagga och märken.

### Stopp 4, tornet, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en lång, smal damm med träd på båda sidor. Trädkronorna fyller rutans övre del. **I vattnet ligger en lång, vit, spetsig form, upp och ner.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på den vita formen i vattnet, som står still | 40 *Oj! Vad är det där, i vattnet?* | |
| gisspaus 3 s, helbild: bussen rullar sakta och stannar. Trädkronorna glider undan, och ovanför vattnet står ett högt, vitt torn | – | bussen, lågt |
| tornet poppar | 41 *Ett högt torn!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: bussen liten vid dammen, tornet högt över träden | 42 *Det heter Washingtonmonumentet.* | |
| klipp: helbild i bussen. Tornet och spegelbilden syns samtidigt | 43 *I vattnet står tornet en gång till. Upp och ner!* | `nalle-fniss-4` (−2,7) efter raden |
| samma bild: **en vindpust, träden lutar och löv blåser förbi.** Klipp närmare vattnet: spegelbilden vickar och går sönder i små vita bitar | 1,0 s in: 44 *Oj! Vinden blåser bort bilden.* | ett mjukt sus (`sus`, lågt) |
| samma bild, 2 s utan ord. Vattnet blir stilla, och bitarna glider ihop till tornet igen | – | melodin ensam |
| klipp tillbaka. Tornet och spegelbilden är hela | 45 *Där är tornet igen. Vattnet är som en spegel!* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild i bussen, lite längre bort. Nallen ler | 46 *Hej då, tornet!* | `nalle-hejda-1` (−6,3) |
| tut, dammen glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Tornet står still hela tiden. Det är bara spegelbilden som rör sig. Spegelbilden ligger i vattnets yta och går aldrig upp över kanten. Tornet är en slät, vit, spetsig form utan fönster och utan flaggor runt foten.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

48 *Oj, vad mycket vi har sett!* · 49 *Tvättbjörnen.* · 50 *Vita huset.* · 51 *Gåsen.* · 52 *Tornet.* · 53 *Pannkakan.* · 54 *Skolbussen.* · 55 *Och raketen.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid gräsmattan framför **Vita huset**, samma hus som i introt. Fontänen sprutar | 56 *Nu är bussen framme, vid Vita huset!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Tvättbjörnen vid bäcken, gåsen med ungarna på rad, Vita huset och tornet med sin spegelbild. Tvättbjörnen lyfter nöten, gåsen nickar, fontänen sprutar och spegelbilden vickar till | 60 *Hej då, Washington!* | `tvattbjorn-gullig`, kackel, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-washington/`. 61 rader, 1 958 tecken med taggarna (ca 1 385 utan), räknat som 126, och ungefär 100 s tal. Inspelningskön räknar 2 009 tecken.

Lyssna särskilt på *Washington* (betoning på *Wash*), *Washingtonmonumentet* (ett långt ord, ska inte hackas), *USA* (tre bokstäver, *u-ess-a*) och *skolbuss*.

## De sanna sakerna

Källkollade 2026-12-27 av en egen faktakoll (sidorna öppnade och lästa, om inget annat står).

| Rad | Påstående | Källa |
|---|---|---|
| 01b | Washington är en stor stad i USA | Wikipedia: ca 690 000 invånare i staden, 6,3 miljoner med förorterna |
| 06 | tvättbjörnar bor mitt i Washington | National Geographic om stadens tvättbjörnar. Parkförvaltningens sida om parken gick inte att öppna (bara sökträff) |
| 07, 08 | vilda tvättbjörnar letar mat i grunt vatten med mycket känsliga framtassar | Pennsylvanias viltmyndighet, Wikipedia. Att de tvättar maten är bara sett i fångenskap, så bilden visar inte det |
| 15 | Vita huset har 132 rum, och en fontän på gräsmattan på båda sidor | Vita husets egen sida, Wikipedia om gräsmattorna |
| 19 | kanadagäss bor vid dammarna i parken | parkförvaltningen (NPS), USGS |
| 20, 21 | gässlingar går och simmar direkt efter kläckningen, och familjen går ofta på rad | Wikipedia om kanadagåsen |
| 31 | pannkakor äts med lönnsirap | Wikipedia om lönnsirap |
| 34 | gula skolbussar kör barn till skolan i USA | allmänt känt, inte slaget upp |
| 37 | raketer har flugit människor till månen (1969) | allmänt känt, inte slaget upp |
| 41–45 | Washingtonmonumentet heter så på svenska, är en obelisk av vit sten som också kallas torn och har hiss, och speglar sig i den långa dammen | svenska Wikipedia, parkförvaltningen, Wikipedia om dammen |

## Att göra

1. **Bilder:** resten av [`bildlista.md`](bildlista.md) i Flow, sedan dockor och lager.
2. **Ljud:** gåsens kackel. ✅ 28/12
3. **Bygget,** när byggena är släppta. Spegelbilden som går sönder provas först som en kort bit, för hela resan hänger på den.
4. **Röst:** dela tagningarna efter inspelningen 28/12 (se LÄGE).

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar, och ingen närbild på nallen alls utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Tornet och den långa dammen avslöjas inte före stopp 4. Vita huset syns i introt, vid stopp 2 och i slutet. ✅
- Tvättbjörnen och gåsen har inte varit med i någon tidigare resa eller något tidigare förslag. Ankan är hagens (122). ✅
- Pannkakorna har glidit förbi utan namn, i kiosken vid vägen in. Skolbussen och raketen syns först i fikapausen (Sannas byte 28/12).
- Inga flaggor, inga bilar utom skolbussen, inga människor utom kafépersonen i kiosken och barnen i skolbussen, inga fåglar som flyger, ingen text på husen. ✅
- Malin efter handlingen: 07 kommer 0,6 s in, 20 när den tredje ungen är framme, 21 efter det tredje plumset, 44 en sekund in i vindpusten. ✅
- Namnen: tvättbjörnen fyra gånger (06, 07, 10, 49), tornet sex (41, 43, 45, 46, 52 och hela namnet i 42). ✅
- Inget går genom något: täta bilder (6/s) av tvättbjörnen runt stammen, tassarna i vattnet och ungarna som plumsar i, och spegelbilden mot dammens kant, 27/12. ✅ Det som inte är kollat står i LÄGE.
