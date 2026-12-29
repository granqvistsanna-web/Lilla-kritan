# Avsnitt 128 – Bussen till Berlin

Fjärde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md): nallen åker buss genom Berlin och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-27: *"Skriv manusen för Berlin och Tokyo"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 17.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 4.56, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-128-forhandsvisning.mp4`, halv storlek). Malins röst är inlagd och båda anteckningarna är åtgärdade: bakverken ligger ner på faten i kiosken och ledningarna över spårvagnen är svagare. I fikateckningen visas kringlan fortfarande framifrån ovanför fatet, så att den går att gissa. Säg till om den också ska ligga ner. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

**Två punkter från Sanna rättas:** munken och kringlan ska ligga ner på faten i kiosken, och spårvagnens luftledningar ska vara svagare och gå mellan stolpar. Röstjobbet kl. 22.30 gör bara delningen och kontrollen av tagningarna (steg 1–4) så länge den här rutan står här. Avsnittets session tar bort den när filmen är klar.

## LÄGE 2026-12-28 kl. 13 (för en ny session)

**FÖRHANDSVISNINGEN UTAN RÖST: KLAR** (28/12 kl. 13.00). Den ligger i `film/avsnitt-128-forhandsvisning-text.mp4` (4:51, Malins rader som text) och på kort 128 med status `granska`. Alla sju delarna är omrenderade efter Sannas feedback 28/12 och de fyra kraven i [`format/kritans-resa.md`](../../format/kritans-resa.md), och granskade i täta bilder. **Ingen har lyssnat på ljudet.** Den schemalagda röstkörningen får göra steg 1–12 i *Efter inspelningen av rösten*. (Stod det INTE KLAR här fick den bara göra steg 1–4.)

**Det röstkörningen kl. 22.30 behöver veta:**
- **Nya rader sedan 27/12:** 33 *Ett högt torn!*, 34 *Kulan glittrar i solen.*, 36 *En kringla!*, 37 *Sparven får en smula.*, 54 *Tornet.*, 55 *Och kringlan.* `rost-*.txt` gäller före äldre text. Lindbladet och häcken är inte längre fikasaker.
- **`FIKA` i `berlin_vag.rs`** är 80,333 s nu och stämmer med programmet. När `langder.py` har körts på den riktiga rösten ändras längden: kontrollera `FIKA` igen i steg 7.
- **Alla sju delarna** ska renderas om med rösten, eftersom tiderna flyttas.
- **Bygg bara** med `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh a`, inga egna cargo-kommandon och ingen egen byggmapp. Skriptet stannar under 20 GB ledigt. Programmet är nu 1 935 MB, gränsen är 1 950.

**Nytt i bilden 28/12 (Sannas fem punkter):** bakgrunden är densamma genom hela glidet in i bussen; kafékvinnan står i boden med munk och kringla på disken, också i återblicken; kontaktledning och stolpar vid båda spårvagnarna och i återblicken; munken har sylt och florsocker och teckningen följer bilden; häcken blev en kringla och sparven pickar på en smula bredvid fatet. **Dessutom:** tv-tornet i stället för lindbladet, tornet långt bort i staden från stopp 3 och en sammanhängande husrad i återblicken.

**Manuset är godkänt av Sanna 2026-12-27** (*"Godkända, bygg båda"*) och filmen byggs. Porten som slutplats och spårvagnen som stopp 2 gäller. **Rösten spelas in 28/12**, se *Efter inspelningen av rösten*.

**Var bygget står (28/12):** allt är byggt och renderat i halv skala, med rösten som text. Kvar är rösten och allt efter den, se *Efter inspelningen av rösten*.

**Rättat efter första filmen (27/12):** skenorna ligger under spårvagnens hjul och deras vändslinga håller sig från gräset, den vita konturen följer vagnen i stället för skuggan, lindbladet ligger på stenbjörnens huvud i stället för att sväva, och häcken vid sparvens stopp syns redan i slutet av vägen in (annars dök den upp i klippet). I den delade fikapausen (`nalle-flow/fika/src/main.rs`, alla resor): gardinens mask är 4 px lägre i höjd och den ljusa ovalen klipps mot duken, så att den inte sticker ut under listen.

**Programmen får inte bli för stora:** över ca 2,0 GB kraschar de ibland direkt vid starten (kod 134, *dyld cache … not loaded*). Sedan 27/12 kl. 18.42 är de under gränsen och klarar 20 av 20 starter. `stopp/media` har bara ca 50 MB kvar, räknat som bredd × höjd × 4 byte per bild: lägg inga nya stora bilder där. Bygg alltid med `produktion/kritans-resa/bygg-resor.sh a` (steg 6), som stoppar vid 1,95 GB och provstartar.

**Vatten:** Berlin har inget vatten i någon bild (kollat 27/12 efter Sannas feedback på 127, att hus inte får flyta på vattnet).

**Bilderna från Flow är gjorda på Nano Banana 3**, inte 2.1: sparven, vildsvinet och lagerbild 1–9 beställdes utan `model`. **De behålls, Sannas ja 27/12** (*"nej det är okej med modell 3 det är bara att credits tar slut snabbt"*, via huvudsessionen). Nya Flow-jobb: alltid `model: "Nano Banana 2.1"` och `max_credits: 0`, för krediternas skull.

**Ändrat mot tabellen i planen, mina val:**
- **Spårvagnen är stopp 2**, inte porten. Brandenburger Tor är i stället ikonen i introt och platsen där bussen är framme, med en egen rad om hästarna (som Stadshuset i 127). Annars hade bussen varit framme vid något den redan åkt förbi.
- **Vildsvinet har inga ungar med sig.** Svanen i 126 har redan *"Oj! Två små ungar!"*, och de två filmerna hamnar i samma mix. De randiga ungarna är en reserv.
- **Rad ändrad efter källkollen:** 21 är *I Berlin bor det vildsvin!* (inte *mitt i staden*: de håller mest till i stadens skogar och utkanter). 37 byttes igen 28/12, när häcken blev en kringla.
- **Ett lindblad landar på stenbjörnens huvud** när nallen har förstått att den är av sten. Malin nämner det inte.
- Björnen nämns fem gånger, en mer än receptets fyra.

**Regel för djuren (Sanna 27/12):** ingen vit kant alls inne i djuret, bara den tunna kritlinjen mellan delarna. Ytterkanten runt hela djuret är kvar (*"make animal inner white rims more seamless"*, sedan valet *"Ingen vit kant alls"*, med katten i 124 som mått). Så är det byggt här: varje del klipps helt utan vit kant, och delens vita siluett ritas bakom hela djuret med samma vridning, som i 127. Det gäller i varje pose, också när en del rör sig ut från kroppen. Den uppburrade sparven och sparvhuvudena i häcken görs ur dockan, så att inga inritade kanter följer med från Flow. Prov i viloläge och rörelsens ytterlägen: `dockor/sparv/prov.jpg` och `dockor/vildsvin/prov.jpg`. Stenbjörnen är en sak och berörs inte.

**Mina val i bygget (27/12):**
- **Sparven** är förlaga 2, ungefär 105 px hög i fönstret (duvan i 124 var 260). Den hoppar i stället för att flyga, badar i en grop vid lindens fot och visas i närbild 4 gånger. **Vildsvinet** är förlaga 1, runt och mjukt med en liten bete.
- **Dockorna är klippta direkt ur förlagorna**, inte ur egna dockark: förlagornas vita kant delade redan kroppen i rätt delar. Den uppburrade sparvkroppen är gjord av sparvens egen kropp.
- **Fikapausens saker är från Flow (28/12):** munken och kringlan på fat och tv-tornet (`original/10–12`, klippta med `lager/rita.py`). Teckningen är bildens egen kontur plus detaljstreck (`stopp/berlin-detaljer.json`) och fyller minst två tredjedelar av plattans höjd. Samma bilder står på bodens disk hos kafékvinnan, vid stopp 1 och i återblicken. Det gula lindbladet på stenbjörnens huvud är ritat i kod.
- **Spårvagnens kontur är vit.** Gul syns inte på den gula vagnen, vit syns tydligt. Alla andra ord har gul kontur.
- **Skenorna** kommer ut ur en sidogata och syns först när sparven har glidit bort bakom nallen. De slutar i en liten slinga bakom det sista huset. Den andra spårvagnen (15) är samma bild, mindre och längre bort, på ett eget spår. **Kontaktledningen** (28/12, Sanna: *"spårvagn need line above too"*) går över varje spår på strömavtagarens höjd, med stolpar på trottoaren, också i återblicken.
- **Vildsvinet gömmer sig bakom två buskar**, så att bara den borstiga ryggen syns i gissningen.
- **Stenbjörnen** är den utan mun, som ser mest ut som sten. Den sitter rakt framifrån, så att öronen över häcken liknar nallens. Häcken är så hög att ögonen är gömda. Bussen rullar 300 px medan häcken glider undan.
- **Lindbladet** som landar på stenbjörnen är gult. Ett grönt försvann mot trädet.
- **Nallens ögon** är de mjukare i vändningarna (`ogon_mjuka.py`), som i 108.
- **Staden i återblicken (28/12)** är en sammanhängande husrad med trottoar framför en lägre rad längre bort, med en kort lucka för porten. Tv-tornet står bakom taken till vänster om boden och får kontur på *Tornet.* Bussen saktar in vid boden, så att munken, tornet och kringlan hinner visas.
- **Porten** har sex pelare, fyra hästar och en tom vagn, utan kusk. Den glider in från höger när bussen bromsar i slutet.
- **Klockan** är två korta, dämpade slag och **grymtet** är sänkt och filtrerat (Openverse, CC0, se `ljud/README.md`).

**Rendera om en del** (från `produktion/kritans-resa/nalle-flow/`, delarna är `vagen-in-berlin sparven sparvagnen vildsvinet fika-berlin stenbjornen slut-berlin`):

```bash
BYGGT=1 bash ../../../verktyg/rendera-plats.sh bash rendera-berlin.sh snabb stenbjornen
```

```bash
bash ../../../verktyg/rendera-plats.sh bash satt-ihop-berlin.sh text
```

`BYGGT=1` renderar med programmen som de är: ha det alltid med, annars bygger skriptet själv utan kontrollerna i steg 6. `BYGGT=1 bash rendera-berlin.sh tider` skriver bara tiderna, och `satt-ihop-berlin.sh ljud text` byter bara ljudet. Introt: `cd intro && PLATS=berlin bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o ../film/intro-berlin.mp4`.
Ändrade bilder: `python3 lager/klipp.py`, `python3 lager/rita.py`, `python3 dockor/bygg.py`, sedan `python3 klipp-berlin.py` i `produktion/kritans-resa/stopp/`.

### Efter inspelningen av rösten

**Gör inget av det här förrän alla fem tagningarna finns.** Rösten ligger i inspelningskön för 28/12 (Sanna 27/12: *"Spela in rösten för 128 och 129 också 28 dec"*). Kl. 16.30-körningen kör `python3 produktion/youtube/inspelning-2026-12-28/alla.py kor`, som spelar in `rost-1.txt` … `rost-5.txt` en gång var, 1 885 tecken enligt `alla.py`. Spela inte in något för hand, och **ändra inte `rost-*.txt`**. En omtagning kostar krediter och kräver ett nytt ja från Sanna. Alla kommandon körs från repots rot.

**Vem gör stegen:** den schemalagda körningen `128-129-malin-28-dec`, 28/12 kl. 22.30 (Sanna 27/12: *"Ja, schemalägg"*). Andra sessioner gör dem inte. Vad den får göra beror på raden överst i LÄGE:
- **INTE KLAR:** bara steg 1–4. Kör inte steg 5: `langder.py` ändrar fikapausens längd, och då stannar programmet för fikapausen tills `FIKA` är ändrat och allt är ombyggt. Skriv här att rösten är delad och stanna där, avsnittets session gör resten.
- **KLAR:** steg 1–12. Är 129 också klar: gör steg 1–5 för båda filmerna först, så räcker samma byggen till båda.

**1. Finns tagningarna?** Fem filer, ingen tom. Saknas någon: stanna och säg till huvudsessionen.

```bash
ls -la produktion/ljud-original/roster/bussen-till-berlin/tagning-{1,2,3,4,5}.mp3
```

**2. Dela vid pauserna**, en fil per rad. Tagning 3 är `rost-3-fika.txt`. Filer som redan finns skrivs inte över, så ta bort en fil innan den delas om.

```bash
k=0; for f in 1 2 3-fika 4 5; do k=$((k+1)); python3 verktyg/dela-tagning.py produktion/ljud-original/roster/bussen-till-berlin/tagning-$k.mp3 avsnitt/128-bussen-till-berlin/rost-$f.txt assets/ljud/roster/bussen-till-berlin; done
```

**3. Kontrollera.** Det ska bli 62 filer. Varje tagning ska sluta med *Alla filer säger sin manusrad …*. Står det `KONTROLLERA` hör whisper något annat än manusraden, eller så börjar eller slutar filen mitt i ett ord: titta på raden och dela om vid rätt paus. Är själva inspelningen fel: fråga Sanna. Orden under *Rösten* måste någon lyssna på, whisper hör inte fel betoning. Skriv dem i kortets notis.

```bash
ls assets/ljud/roster/bussen-till-berlin/*.m4a | wc -l
```

**4. Samma nivå på alla rader**, −3 dBFS i topp, som i 106. Först när delningen är klar.

```bash
for f in assets/ljud/roster/bussen-till-berlin/*.m4a; do D=$(ffmpeg -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p'); ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"; done
```

**5. Längderna till koden.** Ska skriva *62 rader, 62 inspelade*. Skriver `produktion/kritans-resa/stopp/src/berlin_rader.rs`.

```bash
python3 avsnitt/128-bussen-till-berlin/langder.py
```

**Fällan `VILA` i vägen in:** där är tiderna fasta. `VILA` (2,2 s) är hur länge åkningen in väntar på rad 01b. Räkna nu, före bygget:
- 01 och 01b får vara högst **4,9 s tillsammans** (skattat 4,5). Är de längre: höj `VILA` i `produktion/kritans-resa/stopp/src/berlin_vag.rs` lika mycket. Det är **enda stället** talet står: nallens vändning, antalet bildrutor, texten och ljudet läser det därifrån sedan 27/12. Ändra det inte i `lagg-pa-berlin.py`, `text-berlin.py`, `rendera-berlin.sh` eller `bygg-gard.py`.
- Efter en ändring av `VILA` måste både bygget och `rendera-berlin.sh` köras om, annars vänder nallen sig vid fel tid. Titta på vändningen i `vagen-in-berlin`.
- 02 får vara högst 5,2 s och 03 högst 2,1 s. Det hjälper `VILA` inte mot: säg till huvudsessionen.

```bash
grep -E 'R01B?:|R02:|R03:' produktion/kritans-resa/stopp/src/berlin_rader.rs
```

**6. Bygg `stopp/` och `nalle-flow/fika/`** med skriptet nedan, aldrig med `cargo build` direkt. Det väntar på pågående renderingar, bygger inte med under 20 GB ledigt, stoppar vid 1,95 GB och provstartar programmen 20 gånger. Klart när sista raden är *SLUT, allt gick igenom*. Står det *FEL*: stanna och skriv felet här. Ingen `cargo test` eller `cargo clean`, och ta inte bort något i `target-rust/`.

```bash
bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh a
```

**7. `FIKA`.** Fikapausen har fått en ny längd, och programmet stannar tills talen stämmer. Kommandot skriver då *FIKA … ska vara [a, b]*. Skriv in de två talen i `pub const FIKA` i `produktion/kritans-resa/stopp/src/berlin_vag.rs`, **bygg om en gång till med steg 6** och kör kommandot igen. Klart när det inte skriver något. (`rendera-berlin.sh` visar inte felet, den stannar bara tyst.)

```bash
(cd produktion/kritans-resa/nalle-flow && DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib" PLATS=berlin TIDER=$PWD/plattor ../../../target-rust/release/kresa-fika timeline 2>&1 | grep 'FIKA i')
```

**8. Nya tider och nallens tabeller**, och en koll att ingen rad går in i nästa. Stannar det andra kommandot med `AssertionError` står raderna som krockar i felet (sekund, rad, slut, nästa start): flytta tiden i scenen, klipp eller snabba aldrig rösten. 

```bash
BYGGT=1 bash produktion/kritans-resa/nalle-flow/rendera-berlin.sh tider
```
```bash
(cd produktion/kritans-resa/nalle-flow && python3 -c "import runpy; runpy.run_path('ljud/text-berlin.py'); print('inga rader krockar')")
```

**9. Rendera om alla sju delarna i halv skala** med de färdiga programmen. Det andra kommandot ska skriva 0 för varje logg, annars saknas en figur i bild.

```bash
BYGGT=1 bash verktyg/rendera-plats.sh bash produktion/kritans-resa/nalle-flow/rendera-berlin.sh snabb
```
```bash
grep -c 'Compilation took longer' produktion/kritans-resa/nalle-flow/plattor/pa-{vagen-in-berlin,sparven,sparvagnen,vildsvinet,fika-berlin,stenbjornen,slut-berlin}.log
```

**10. Sätt ihop utan text, med rösten** → `film/avsnitt-128-forhandsvisning.mp4`. Valet `rost` är nytt 27/12 och inte provat. Utan något val används delarna i full skala, som hör till slutrenderingen.

```bash
bash verktyg/rendera-plats.sh bash produktion/kritans-resa/nalle-flow/satt-ihop-berlin.sh rost
```

**11. Granska.** Raderna i `qa-film.sh` ska vara tomma efter kolon. Titta på skarvarna mellan delarna, på täta bilder (6 per sekund) runt beröringarna och på skämtet vid stopp 4: 1,5 s tyst efter 43, sedan *Den är av sten!*, sedan fnisset. Kontrollera att nallens ljud inte ligger på Malins rader.

```bash
bash verktyg/qa-film.sh avsnitt/128-bussen-till-berlin/film/avsnitt-128-forhandsvisning.mp4
```

**12. Byt filmen i kortet** och uppdatera LÄGE, Status och Regelkoll här.

```bash
python3 verktyg/feedback.py video 128 avsnitt/128-bussen-till-berlin/film/avsnitt-128-forhandsvisning.mp4 --status granska --namn "Bussen till Berlin" --not "förhandsvisning med Malins röst, lyssna på Berlin, Brandenburger Tor, spårvagn, vildsvin och kringla"
```

Slutrenderingen, commit och uppladdning kräver ett eget ja från Sanna. Till slutrenderingen renderas även introt om, utan `--scale 0.5`.

**Frågor till Sanna:**
1. ~~Är manuset godkänt?~~ Ja, 27/12.
2. ~~Går det bra att porten kommer sist?~~ Ja, godkänt med manuset.
3. ~~Får rösten spelas in?~~ Ja, 27/12 (*"Spela in rösten för 128 och 129 också 28 dec"*, via huvudsessionen): fem tagningar, 1 885 tecken enligt `alla.py`, en gång var.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ✅ gjorda. Flow-bilderna behålls (Sanna 2026-12-27), resten ser hon i förhandsvisningen | [`kontaktark.jpg`](kontaktark.jpg), [`bildlista.md`](bildlista.md) |
| 3 · Flow-klipp på nallen | behövs inte. Nallen vinkar med klippet `arm`, som finns | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 62 av 62 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. Ingen har lyssnat på ljudet än. **Kvar:** `langder.py`, bygget, `FIKA` (båda talen, även sträckan) och förhandsvisningen med röst, när bilden är klar. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-berlin/`, `rost-*.txt` |
| 5 · Ljud | lagt utan röst. **Ingen har lyssnat än** | `nalle-flow/ljud/bygg-berlin.py`, [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | ✅ klar utan röst 28/12, 4:51. Granskad med täta bilder runt de fem punkterna, beröringarna och skarvarna, `qa-film.sh` utan anmärkning. Väntar på Malins röst | `film/avsnitt-128-forhandsvisning-text.mp4` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Berlin (avsnitt 128) |
| **YouTube-titel (förslag)** | *Bussen till Berlin \| Sparv, spårvagn, vildsvin och en björn av sten \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | vildsvinet stort i löven, porten som en enkel form bakom, nallen i bussfönstret, *Berlin* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | sparven, spårvagnen, vildsvinet, stenbjörnen |
| **Fikapausens saker (3)** | munken (hur det känns), tv-tornet (hur det ser ut), kringlan (vem som får smaka) |
| **Stora ögonblicket** | nallen ser två runda öron som sina egna och vinkar till en björn som inte vinkar tillbaka: den är av sten |
| **Kärna** | Allt som ser levande ut är inte det, och det får man skratta åt |
| **Barnet övar på** | fyra nya ord, levande och av sten, gult, och att vinka |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan stadsmelodin, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor. **Spårvagnen är gul**, så konturen runt den provas först, som färjan i 127 |
| **Längd** | 4:49 med prenumerera-kortet i förhandsvisningen utan röst (skattat 4:55). Ändras lite när Malins röst är inlagd |

**Det som skiljer den från de andra:** det enda stora ögonblicket i serien som handlar om nallen själv. Färgerna är lindarnas ljusgröna, sandfärgad sten, tegelrött och grå gatsten, med en stor grön park i andra halvan. Inget vatten, till skillnad från 126 och 127.

## Nytt mot 124

- **Malin frågar *"Vem är det där?"* om en sak.** Vid stopp 4 ser det ut som en nalle till, och det är skämtet. Det är enda stället i stadsresorna där frågan om en sak är *vem*.
- **En närbild på nallen som betyder något:** nallen vinkar på eget bevåg (42). Det är ingen härmning.
- **Ett fordon som stopp.** Spårvagnen glider in bredvid bussen, plingar och glider vidare. Ingen syns i den.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker och ingen härmning. Nytt här: en extra rad när bussen är framme (56b), och björnen nämns fem gånger (41, 43, 45, 46, 52).

## Delarna i filmen

Skattade mot 124:s byggda tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, sparven | 0:27 | 30 s |
| Stopp 2, spårvagnen | 0:57 | 32 s |
| Stopp 3, vildsvinet | 1:29 | 31 s |
| Fikapausen | 2:00 | 80 s |
| Stopp 4, stenbjörnen | 3:20 | 40 s |
| Återblick och hej då | 4:00 | 46 s |
| Prenumerera-kortet | 4:46 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Tyskland, **porten med sex pelare** poppar på ta-da:t med brickan *Berlin*. Kritövergången i lindgrönt. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en bred gata med lindar på rad, sandfärgade stenhus med tegelröda tak, grå gatsten och två gatlyktor. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Berlin.* | |
| samma bild | 01b *Berlin är en stor stad i Tyskland!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Berlin?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, inga skenor och inte porten.

### Stopp 1, sparven, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: trottoaren under en lind. En låg häck, en liten bod med randigt tak och en kafékvinna bakom disken med en munk och en kringla på fat, och en grop med torr sand vid trädets fot. **En liten brun stjärt vippar upp ur gropen.** Bussen bromsar | – | |
| klipp: detalj på stjärten, som vippar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: sparven hoppar upp ur gropen, två små hopp åt vänster | – | små hopp (`smasteg`, mycket lågt) |
| sparven poppar | 06 *En sparv!* | `pop`, `fagel-pip` |
| klipp: närbild. **Sparven lägger sig i gropen, burrar upp sig och flaxar**, så att sanden yr | 0,6 s in: 07 *Sparven badar i sand!* | ett mjukt frasande (`prassel`, lågt) |
| samma närbild: sparven ruskar på sig och ett litet sandmoln lättar | 08 *Sanden gör fjädrarna rena.* | `nalle-fniss-4` (−2,7) efter raden |
| klipp: helbild. Sparven nickar, nallen ler | 10 *Hej då, sparven!* | `fagel-pip`, `nalle-hejda-1` (−6,3) |
| tut, gatan glider | 11 *Vi åker vidare!* | `leksakstut-2` |

I boden står kafékvinnan (samma som i 126) bakom disken med munken och kringlan på varsitt fat (Sanna 28/12: *"add cafekvinna"*). De är fikapausens saker, så Malin nämner dem inte. Sparven är liten, ungefär en tredjedel av duvan i 124, och flyger inte. Nummer 09 är tomt, som i 124.

### Stopp 2, spårvagnen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: gatan breddar sig. **Två blanka skenor ligger i gatstenen** och försvinner bort åt höger. Bussen bromsar | – | |
| klipp: detalj på skenorna, som står still och blänker | 12 *Hm … skenor i gatan! Vad är det där?* | |
| gisspaus 3 s, helbild: en klocka plingar långt bort. En gul spårvagn glider in från höger på skenorna och stannar mitt i rutan | – | spårvagnens klocka, två pling (nytt), ett mjukt rullande |
| spårvagnen poppar | 13 *En spårvagn!* | `pop`, `nalle-wow-2` (−8,6) |
| **spårvagnen plingar två gånger** och bygeln på taket gnistrar till en gång | 0,6 s in: 14 *Spårvagnen plingar.* | två pling |
| klipp: halvbild. En spårvagn till glider förbi längre bort, också gul | 15 *I Berlin är spårvagnarna gula!* | |
| klipp: helbild. Spårvagnen plingar och glider ut åt vänster | 16 *Hej då, spårvagnen!* | ett pling, `nalle-hejda-2` (−5,2) |
| tut, gatan glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Ingen syns i spårvagnen: rutorna speglar himlen. Den står på sina skenor mellan bussen och husen och korsar aldrig bussens väg. Gnistan är en liten ljus prick, inget som smäller.

### Stopp 3, vildsvinet, `rost-4`

Före stoppet glesnar husen och en stor skogspark börjar, med ekar och högar av löv.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: parken, med en buske och en lövhög under en ek. **En borstig brun rygg rör sig bakom busken.** Bussen bromsar | – | |
| klipp: detalj på ryggen, med raggen som en liten kam | 18 *En borstig rygg! Vem är det där?* | |
| gisspaus 3 s: vildsvinet kliver fram bakom busken, åt vänster | – | `prassel-buske` (lågt) |
| vildsvinet poppar | 19 *Ett vildsvin!* | `pop`, ett mjukt grymt (nytt) |
| **vildsvinet kör ner trynet i lövhögen och bökar**, löven yr. Det hittar ett ekollon och tuggar | 0,6 s in: 20 *Det letar mat med trynet.* | `prassel-lov`, ett litet knaper |
| klipp: halvbild. Vildsvinet står under eken, och långt bakom träden syns hustaken | 21 *I Berlin bor det vildsvin!* | `nalle-oj-5` (−7,6) före raden |
| klipp: helbild. Vildsvinet lyfter trynet, med ett löv på nosen, och nickar | 22 *Hej då, vildsvinet!* | grymt, `nalle-hejda-3` (−8,4) |
| tut, parken glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Vildsvinet är runt och mjukt i formen, med små öron och små betar som knappt syns, och grymtar lågt. Det är ett annat djur än grisen i 108.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Berlin, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | 0,6 s in: 27 *Mm! Nallen dricker varm mjölk.* | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar munken: rund, på ett fat, med florsocker i vågor och en klick röd sylt mitt på (Sanna 28/12: *"better drawing"*) | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| munken fylls i | 30 *En munk!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| syltdroppen blir längre. Nallen slickar sig om munnen | 31 *Munken är mjuk och full av sylt.* | `nalle-nojd-2` (−18,2) |
| **lila rullgardin**, kritan ritar tv-tornet med den runda kulan och den randiga antennen, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| tornet fylls i | 33 *Ett högt torn!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| solen glider över kulan, som glittrar | 34 *Kulan glittrar i solen.* | `glimt`, `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar kringlan med saltkorn, på ett fat, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| kringlan fylls i | 36 *En kringla!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| en smula lossnar och lägger sig bredvid fatet. **Den lilla sparven hoppar fram och pickar på den** (inget ligger i näbben) | 37 *Sparven får en smula.* | `tass` ×3, `fagel-pip` (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Björnen varken syns eller nämns i pausen. Ingen gul rullgardin.

### Stopp 4, stenbjörnen, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en klippt häck i parken, under en lind. **Två runda öron sticker upp över häcken, precis som nallens.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-hmm-1` (−11,2) |
| klipp: detalj på öronen, som står still | 40 *Två runda öron! Vem är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till. Häcken tar slut, och där sitter en björn på en låg sockel, grå och alldeles stilla | – | bussen, lågt |
| björnen poppar | 41 *En björn!* | `pop`, `nalle-ah-1` (−6,4) |
| klipp: närbild på nallen, som **vinkar** | 0,6 s in: 42 *Nallen vinkar.* | `nalle-hej-1` (−4,4) |
| klipp: björnen, i halvbild. Den rör sig inte. Paus 1,5 s | 43 *Björnen vinkar inte …* | tyst |
| klipp: närbild på björnen. Grå sten, lite mossa på axeln | 44 *Den är av sten!* | `nalle-fniss-4` (−2,7) efter raden |
| klipp: helbild. **Ett lindblad singlar ner och landar på björnens huvud** | 45 *Björnen är Berlins eget djur.* | |
| samma bild. Nallen vinkar en gång till ändå | 46 *Hej då, stenbjörnen!* | `nalle-hejda-1` (−6,3) |
| tut, parken glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Stenbjörnen är en enkel sittande björn med tassarna i knät, omålad, på en låg sockel. Den poppar som allt annat men rör sig aldrig, inte ens när den säger hej då. Bladet ligger kvar på huvudet i återblicken och slutbilden.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden. Spårvagnen står på sina skenor.

48 *Oj, vad mycket vi har sett!* · 49 *Sparven.* · 50 *Spårvagnen.* · 51 *Vildsvinet.* · 52 *Stenbjörnen.* · 53 *Munken.* · 54 *Tornet.* · 55 *Och kringlan.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar framför **den stora porten**, samma port som i introt: sex höga pelare i sandfärgad sten | 56 *Nu är bussen framme, vid Brandenburger Tor!* | `pschhh` |
| klipp: portens topp. Fyra hästar framför en vagn, i grönärgad koppar. Solen blänker | 56b *Högst upp står fyra hästar.* | `glimt` |
| klipp: bussen. Den tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Sparven på trottoaren, vildsvinet under en lind, spårvagnen på sina skenor och stenbjörnen med bladet på huvudet. Sparven och vildsvinet nickar, spårvagnen plingar, björnen sitter still | 60 *Hej då, Berlin!* | pip, grymt, pling, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

Hästarna på porten är statyer och ritas som en enkel grupp. Figuren som står i vagnen på riktigt är inte med, som människorna i resten av staden.

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-berlin/`. 62 rader, 1 885 tecken med taggar och radbrytningar enligt `alla.py` (ca 1 314 utan), och ungefär 96 s tal.

Lyssna särskilt på *Berlin* (betoning på *lin*), *Brandenburger Tor* (tyskt uttal: *brandenburger tår*), *spårvagn*, *vildsvin* och *kringla*.

## De sanna sakerna

Källkollade 2026-12-27 (sidorna öppnade och lästa, om inget annat står).

| Rad | Påstående | Källa |
|---|---|---|
| 07, 08 | sparvar badar i sand, och sanden tar upp fett och smuts ur fjädrarna | Stanford (Bathing and Dusting), BTO om gråsparven |
| 14, 15 | spårvagnarna i Berlin är gula och har en klocka | Wikipedia om Berlins spårvagnar, tyska spårvägsförordningen (signalen är en ton eller en klocka) |
| 20, 21 | vildsvin bökar med trynet, och det finns vildsvin i Berlin | Berlins senat: de håller mest till i stadens skogar och utkanter och tar sig in via grönområden. Därför inte *mitt i staden* |
| 31 | berlinermunken är fylld med sylt | svenska recept (kan också ha vaniljkräm). *Mjuk* är mitt ord |
| 34 | tv-tornet i Berlin har en kula av rostfritt stål, och solen blänker i den | allmänt känt, ingen källa kollad 28/12 |
| 37 | sparvar pickar smulor vid kaféer | allmänt känt, ingen källa kollad 28/12 |
| 44 | det finns gamla björnar av sten i Berlin | Bärenbrunnen vid Werderscher Markt, 1928, i tuffsten (materialet bara ur en sökträff) |
| 45 | björnen är Berlins vapendjur | delstaten Berlins sida om vapnet |
| 56b | fyra hästar drar vagnen högst upp på porten | berlin.de om Brandenburger Tor |

## Att göra

1. ~~Sannas svar på manuset.~~ Godkänt 27/12.
2. ~~Bilder.~~ Klara, se [`bildlista.md`](bildlista.md).
3. ~~**Förhandsvisningen** utan röst.~~ Klar 27/12.
4. **Röst:** i inspelningskön 28/12 kl. 16.30. Den schemalagda körningen kl. 22.30 gör sedan stegen i *Efter inspelningen av rösten*.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar. Närbilden på nallen (42) har en egen rad: nallen vinkar. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Stenbjörnen avslöjas inte före stopp 4, och porten syns bara i introt och slutet. ✅
- Sparven och vildsvinet har inte varit med i någon tidigare resa eller något tidigare förslag (grisen är 108:s, duvan 124:s). Tokyo får en annan liten fågel. ✅
- Fikapausens tre saker har glidit förbi utan namn: munken och kringlan på bodens disk. Tornet syns långt bort över parken från stopp 3, stort i fikapausen och bakom husen i återblicken. ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger. Ingen målad björnstaty och ingen gubbe i trafikljuset: båda är skyddade. ✅
- Malin efter handlingen: 07, 14, 20 och 42 kommer 0,6 s in. ✅
- Inget går genom något, kollat på täta stillbilder 27/12: sparvens hopp och sandbad, spårvagnen in och ut på rälsen, trynet i lövhögen, öronen över häcken, nallens vinkning och bladet på björnens huvud. ✅
- Skarvarna mellan delarna: bara bussens lilla steg skiljer, och stenbjörnen → slutet är ett planerat klipp. Det gula bladet och sparvhuvudena är kollade i rörelse. ✅
- `qa-film.sh` på filmen utan röst 28/12: inget fryst, ingen tystnad över 3 s, alla rader tomma. ✅
- **Inte kollat än:** ljudet (ingen har lyssnat), Malins röst och rader mot bilden (görs efter 28/12), och medianbilden mot 5,6 s. En automatisk mätning, som missar mjuka klipp, ger 7,3 s, exakt som för 124.
