# Avsnitt 126 – Bussen till Köpenhamn

Andra **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md): nallen åker buss genom Köpenhamn och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"planera bussen till köpenhamn, tokyo, washington, stockohlm …"* och sedan *"Skriv manusen"* (Köpenhamn och Stockholm). Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 15.

## LÄGE 2026-12-29, förmiddagen

Sannas fyra kommentarer 29/12, rättade i förhandsvisningen:
- **1:16** *"remove snurrar i vinden and add snurrar när man trampar"* → rad 14 är ny, och båda hjulen och pedalerna snurrar (`ladcykel` i `kopenhamn.rs`, bakhjulet och veven är borttagna ur `ladcykel-kropp.png`). Vindpusten i blommorna är borta. Rad 12–17 är inspelade på nytt i en tagning, så att tonen hänger ihop.
- **2:33** *"make drawing more clear"* → kritan ritar brödet för sig och fatet för sig, fyra vikta hörn, sylten och glasyren som enkla streck (`kopenhamn-detaljer.json`, `lager/wiener-form.png`).
- **3:03** *"something like prästkragen är gul i mitten med vita blad and add a bee flyger förbi"* → rad 34 är ny (32–34 i en tagning), och biet ur `gissa-siluett` flyger förbi (`biet` i fikans `kopenhamn.rs`).
- **4:03** *"better pling that sounds like broöppning create honk with elevenlabs"* → bron har ett eget horn (`ljud/bro-signal-1` och `-2`) i stället för alla `ding`, också när bron ska öppnas och i återblicken.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5:02, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-126-forhandsvisning.mp4`, halv storlek). Med Malins röst. De fyra kraven är kontrollerade: samma kaj och hus före och efter glidet in, kafékvinnan i bageriet, husrad på två djup, och väderkvarnen i stället för boet i fikapausen. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: väderkvarnen (36, 37, 55) i stället för boet; prästkragen är kvar men ritas om. `rost-*.txt` är redan ändrade (1888 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

## LÄGE 2026-12-27 (för en ny session)

**Manuset är godkänt av Sanna 2026-12-27** (*"Manusen för 126 Köpenhamn och 127 Stockholm är godkända. Bygg båda i subsessioner, don't ask for approval, just go."*). Rösten har sitt ja (28/12, se nedan). Omtagningar och andra krediter, slutrendering, commit och uppladdning kräver ett eget ja.

**Filmen är byggd i fframes** och ligger som en **förhandsvisning utan röst** (version 4, 4:53, Malins rader som text) på kortet `126` under Att granska: `film/avsnitt-126-forhandsvisning-text.mp4`. Koden ligger i `produktion/kritans-resa/stopp/src/` (`kopenhamn.rs`, `kopenhamn_vag.rs`, `slut_kopenhamn.rs`), fikapausen i `nalle-flow/fika/src/kopenhamn.rs`. Bilderna och valen står i [`bildlista.md`](bildlista.md), allt nytt på ett ark i [`kontaktark.jpg`](kontaktark.jpg).

**Mina val, som Sanna inte har sagt något om:**
- Det stora ögonblicket är **bron som öppnas**, inte svanens ungar.
- De färgade husen vid vattnet, **Nyhavn**, hålls utanför bilden tills bussen nästan är framme, som tornet i 124. Vägen dit har röda tegelhus och gröna koppartak, sedan 27/12 blandade med dämpade putsade hus i gult, vitt och gråblått. I introt är de ikon på skylten.
- Masken äts inte. Den tittar upp och gömmer sig igen, allt i en enda närbild. Måsen stampar med fötterna, kikar på masken och sedan ner i hålet.
- Svanen nämns fem gånger, en mer än receptets fyra, som katten i 124.
- **Måsen** är 161 px hög i fönstret och tittar först upp över kajkanten. Den flyger inte: den hoppar upp på kajen och går.
- **Svanen** är alltid i vattnet, med vattenlinje och spegling. Ungarna ligger på ryggen bakom vingen.
- **De fem cyklarna** i stället är samma cykel i fem färger, visade med ett rakt klipp längre bort längs samma mur.
- **Bron:** båten kommer in från höger framför kajen, vänder in i öppningen och seglar rakt bort i mitten, så att halvorna fälls på var sin sida om den. Masten går framför den högra halvan när båten kommer in (den är närmare oss), men har luft på båda sidor i själva öppningen. Ingen är ombord.
- **Återblicken:** wienerbrödet ligger på ett litet bord vid bageriet, och boet i vassen, så att inget ser ditställt ut (din feedback på 124).
- **Måsens läte** är ett enda CC0-ljud från Openverse, sänkt (`ljud/README.md`).

**Ingen vit kant inne i djuren (Sanna 2026-12-27, *"make animal inner white rims more seamless"*, "Ingen vit kant alls"):** bara den tunna kritlinjen skiljer delarna åt, och ytterkanten runt hela djuret är kvar, som katten i 124. Varje del finns utan kant (`cut/<djur>-<del>.png`) och med hel kant (`…-kant.png`). Scenen ritar först hela djuret med kant och sedan alla delar utan kant ovanpå, så vitt syns bara utanför djuret, också när det rör sig. Den vilande svanens vinge är lite större, så att den täcker bandet där den vita kanten satt. Ungarna hade ingen inre kant. Proven i vila och ytterlägen: [`dockor/mas/prov.jpg`](dockor/mas/prov.jpg), [`dockor/svan/prov.jpg`](dockor/svan/prov.jpg).

**Nallens mjukare ögon** i vändningarna är påslagna med en rad i `lagg-pa-kopenhamn.py` (`ogon_mjuka.pa(L)`, från 108).

**Sannas kommentarer på version 1 (27/12). Rättade i version 3, som ligger på kortet `126` sedan 27/12 (kl. 18.07 med den omrenderade fikapausen). Kommentarerna är avbockade:**
- 0:15: *"make more houses for some variation, maybe a yellow house"* → sex nya hus (ljusgult, tegel med trappgavel, gräddvitt, gråblått, ockragult, brunt tegel) varannan gång med tegelhusen, överallt där staden syns, även i återblicken. Närmast de färgade husen i slutet står fortfarande tegelhusen (`husrad` i `kopenhamn.rs`).
- 0:37: *"impove wieerbröd in kiosk, maybe they lay on aplate with a waving woman in window (some one like dentist but cafe worker)"* → bageriet är omritat med ett större fönster, tre wienerbröd ligger på ett fat på disken, och en kafékvinna i tandläkarens stil vinkar bakom disken med armen bakom kroppen. Hon säger inget. **Godkänd av Sanna 27/12** efter stillbilden (`lager/kafekvinna-stillbild.png`): *"Ja, ta med kafékvinnan"* (i Bussresa-sessionen). Den vinkande armen har en **armbåge** (*"add elbows rig to her"*, samma dag): överarm och underarm ur bildens egna pixlar (`armen` i `lager/klipp.py`), vinkningen kommer från armbågen. Armen som hänger ner sitter fast i kroppsbilden och har ingen armbåge, den syns bara ner till disken. Lägena: `lager/kafekvinna-prov.jpg`, hela rörelsen: `lager/kafekvinna-rorelse.jpg`. Programmet ritar henne bara med `KVINNA=1`, och det sätter `rendera-kopenhamn.sh` själv.
- Efter stillbilden av kiosken: *"add a boat at some point going in river too"* → en liten gul motorbåt i trä åker en gång genom kanalen i slutet av måsens stopp. Den kommer fram bakom nallen när hejdået är sagt, åker åt höger jämsides med bussen, bakom kiosken, och försvinner bakom cykelns mur. Malin nämner den inte, och den har inget eget ljud. Först var det segelbåten från bron, men Sanna ville ha en annan (*"byt båten i kanalen mot en annan"*), så segelbåten syns bara i stopp 4 (`ko-kanal` i `ko_landskap`, skiss: `lager/kanalbat-skiss.jpg`).

**Sannas kommentarer på version 3 (28/12). Rättade i version 4, på kortet `126`:**
- 0:59: *"boat go slower and more placed in middle of water"* → den gula motorbåten ligger mitt i kanalen med vatten på båda sidor (vattenlinjen på y 692 i lagret, förut 728, då den låg ovanpå kajkanten) och är lite mindre (186 px bred, förut 220). Den följer vattnet när bussen kör och åker själv bara 70 px/s, så den går ungefär sju gånger långsammare mot husen än förut. Den kommer fram bakom kiosken, syns i ca 5 s och försvinner bakom cykelns mur. (`ko-kanal` i `kopenhamn.rs`; texten om båten ovan gäller version 3.)
- 3:18: *"improve sound to sound more like traffic horn"* → bussens tut är ett riktigt biltut (`ljud/busstut-1.m4a`, CC0) i stället för `leksakstut-2`, på alla tio ställen i 126, även introt och vägen in (`BUSSTUT` i `bygg-kopenhamn.py`, en rad i `bygg-gard.py`). Bron och segelbåten är oförändrade. De andra resorna har kvar leksakstutet.

Röstjobbet kl. 21.15 får med båda utan extra steg: koden är byggd (variant a) och tiderna är desamma.

**Inte kollat:**
- Ingen har lyssnat på ljudet. Det är mixat efter ljudkartans dB-tal.
- Replikernas längder är skattade ur stavelserna (`langder.py`). Tiderna flyttar sig när rösten finns.

**Frågor till Sanna:**
1. Bron eller svanens ungar som stora ögonblick? (Byggt med bron.)
2. Får de färgade husen vara ikon i introt, fast de visas först i slutet?
3. ~~Får rösten spelas in?~~ Ja, 27/12 (*"Spela in rösten för 126 och 127 28 dec"*): fem tagningar, 1 864 tecken enligt `alla.py`, en gång var.

**Rendera om**, från `produktion/kritans-resa/nalle-flow/`, i den här ordningen:

```bash
(cd intro && PLATS=kopenhamn bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o ../film/intro-kopenhamn.mp4)
```
```bash
bash ../../../verktyg/rendera-plats.sh bash rendera-kopenhamn.sh snabb
```
```bash
bash ../../../verktyg/rendera-plats.sh bash satt-ihop-kopenhamn.sh text
```
```bash
bash ../../../verktyg/qa-film.sh ../../../avsnitt/126-bussen-till-kopenhamn/film/avsnitt-126-forhandsvisning-text.mp4
```

Bilderna ändras i `lager/klipp.py` eller `dockor/bygg.py`, och sedan körs `python3 klipp-kopenhamn.py` i `stopp/` före bygget. Är koden oförändrad: sätt `BYGGT=1` före `rendera-kopenhamn.sh`. En enda del renderas om med delens namn sist (`rendera-kopenhamn.sh snabb bron`). Sök sedan `plattor/pa-*.log` efter `Compilation took longer`. **Till slutrenderingen renderas introt om utan `--scale 0.5`.**

**Rösten spelas in 28/12 kl. 16.30** av inspelningskön (`python3 produktion/youtube/inspelning-2026-12-28/alla.py kor`). Spela inte in något här, och **ändra inte `rost-*.txt`**. **Kl. 21.15 samma dag** lägger den schemalagda körningen `126-127-malin-28-dec` in rösten (Sanna 27/12: *"Ja, schemalägg"*) efter listan här. Andra sessioner gör inte stegen.

### Efter inspelningen av rösten

Alla kommandon körs från repots rot. Gör inget av det här om inte alla fem tagningarna finns: `ls produktion/ljud-original/roster/bussen-till-kopenhamn/tagning-{1,2,3,4,5}.mp3`. Saknas någon: spela inte in den, skriv det i kortet och sluta.

**1. Dela tagningarna** vid pauserna, en fil per rad. Tagning 3 är `rost-3-fika.txt`:

```bash
for x in 1:1 2:2 3:3-fika 4:4 5:5; do python3 verktyg/dela-tagning.py produktion/ljud-original/roster/bussen-till-kopenhamn/tagning-${x%%:*}.mp3 avsnitt/126-bussen-till-kopenhamn/rost-${x#*:}.txt assets/ljud/roster/bussen-till-kopenhamn; done
```

**2. Kontrollera filerna** (ska bli 62). Skriptet skriver `KONTROLLERA` vid rader där ett ord saknas eller är avklippt. Dela om den tagningen: ta bort just de `.m4a`-filerna först, för filer som finns skrivs inte över. Lyssna också efter orden under *Rösten*. Är själva inspelningen fel: skriv det till Sanna, en omtagning kräver ett nytt ja.

```bash
ls assets/ljud/roster/bussen-till-kopenhamn/*.m4a | wc -l
```

**3. Samma nivå på alla rader**, toppen på −3 dBFS som i 106 och 107. Delningen gör det inte själv. Efter kontrollen, före mätningen:

```bash
for f in assets/ljud/roster/bussen-till-kopenhamn/*.m4a; do D=$(ffmpeg -nostdin -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p'); ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"; done
```

**4. Mät längderna och räkna ut `FIKA`**, före bygget. Första kommandot ska säga `62 rader, 62 inspelade`. Det andra skriver talen i `stopp/src/kopenhamn_vag.rs`:

```bash
python3 avsnitt/126-bussen-till-kopenhamn/langder.py
```
```bash
python3 produktion/kritans-resa/nalle-flow/fika-tid.py kopenhamn skriv
```

**5. Bygg**, en gång för 126 och 127 tillsammans. Gör därför steg 1–4 för båda först (127: `fika-tid.py stockholm skriv`). Minst 20 GB ledigt enligt `df -h .`, annars bygg inte. Kör i bakgrunden:

```bash
bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh a
```

**6. Tiderna**, och kontrollen att ingen rad går in i nästa (skriver `ok`):

```bash
cd produktion/kritans-resa/nalle-flow && BYGGT=1 bash rendera-kopenhamn.sh tider && python3 -c "import runpy; runpy.run_path('ljud/text-kopenhamn.py'); print('ok')"
```

**7. Rendera alla sju delarna** i halv skala, i bakgrunden. Sju rader ska sluta med `klar`. Sök sedan loggarna, det ska vara tomt:

```bash
cd produktion/kritans-resa/nalle-flow && BYGGT=1 bash ../../../verktyg/rendera-plats.sh bash rendera-kopenhamn.sh snabb
```
```bash
grep -l "Compilation took longer" produktion/kritans-resa/nalle-flow/plattor/pa-*kopenhamn*.log produktion/kritans-resa/nalle-flow/plattor/pa-{masen,cykeln,svanen,bron}.log
```

**8. Sätt ihop med rösten**, utan text och med ljudet på full nivå → `film/avsnitt-126-forhandsvisning.mp4`. Loggen ska ha 62 rader med `MALIN`:

```bash
cd produktion/kritans-resa/nalle-flow && bash ../../../verktyg/rendera-plats.sh bash satt-ihop-kopenhamn.sh snabb | tee /tmp/126-mix.log; grep -c MALIN /tmp/126-mix.log
```

**9. Granska och lägg upp.** Titta på täta bilder (6/s) av måsen när masken kommer upp, svanens ungar, segelbåten genom bron och bron som fälls ner, och på skarvarna mellan delarna. Kontrollera att det Malin säger syns när hon säger det. Sedan:

```bash
bash verktyg/qa-film.sh avsnitt/126-bussen-till-kopenhamn/film/avsnitt-126-forhandsvisning.mp4
```
```bash
python3 verktyg/feedback.py video 126 avsnitt/126-bussen-till-kopenhamn/film/avsnitt-126-forhandsvisning.mp4 --namn "Bussen till Köpenhamn" --status granska --not "förhandsvisning med Malins röst, halv skala"
```

Uppdatera LÄGE och Status här. **Slutrendera inte**, det kräver att Sanna har godkänt förhandsvisningen med röst.

**Fällor:**
- **Kör alltid `rendera-kopenhamn.sh` med `BYGGT=1`.** Utan den bygger skriptet själv, gömmer felen och renderar vidare med det gamla programmet.
- **Rätt ordning:** ändras en röstfil efter steg 4 måste 4–8 göras om. Tiderna ligger i programmet, och rösten hamnar annars bredvid bilden.
- **Stannar `rendera-kopenhamn.sh` utan ett ord** har fikan troligen stannat på `FIKA`. Se felet, det skriver ut rätt tal till `kopenhamn_vag.rs` (bygg sedan om): `cd produktion/kritans-resa/nalle-flow && DYLD_LIBRARY_PATH="$($HOME/.cargo/bin/rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib" PLATS=kopenhamn EN_KONTEXT=1 UTAN_NALLE=1 ../../../target-rust/release/kresa-fika timeline`
- **Vägen in har fasta tider.** Rad 01 och 01b får vara högst 5,4 s tillsammans, rad 03 högst 2,1 s och rad 04 högst 1,4 s. Annars stannar steg 6 på `vagen-in-kopenhamn` med raderna som krockar. Korta då inte raderna och ändra inte rösten: höj `VILA` i `stopp/src/kopenhamn_vag.rs` med det som fattas och bygg om. Det är den enda siffran, ljudet, texten och nallen läser den därifrån. (Räcker det inte för rad 03, som ligger efter vilan: skriv det till Sanna.)
- **Saknade röstfiler ger inget fel**, mixen hoppar över dem. Därför räknas `MALIN` i steg 8.
- **`satt-ihop-kopenhamn.sh` ska ha `snabb` sist.** Utan ord letar det efter delar i full storlek, som inte finns. Med `text` blir ljudet 5 dB lägre och raderna skrivs i bilden.
- **Kafékvinnan ritas bara med `KVINNA=1`.** `rendera-kopenhamn.sh` sätter det självt. Körs programmet på annat sätt (molnet, en enstaka stillbild) måste det sättas, annars är fönstret tomt så när som på fatet.
- **Introt renderas inte om** (`film/intro-kopenhamn.mp4`, ingen röst i det).
- **`stopp/media` har bara ca 50 MB kvar till gränsen** (mätt 27/12, räknat avkodat: bredd × höjd × 4 byte per bild). Program över ca 2,0 GB kraschar vid start, så lägg inte till bilder där. `bygg-resor.sh` väntar på renderingar, stoppar vid 1,95 GB och provstartar programmen 20 gånger. Raden `BYGG-RESOR … SLUT, allt gick igenom` ska komma sist, annars: rendera inte.
- **Ta inte bort något i `target-rust/`**, kör inte `cargo clean`, `cargo test` eller `cargo check`, och gör ingen ny kopia av repot. Går bygget sönder på en annan stads fil: rätta den inte, vänta och försök igen.
- **Andra städer använder samma mapp.** Ändra bara filer med `kopenhamn` i namnet, utom raden i `bygg-gard.py` ovan.
- **`qa-film.sh` anmärker på svart 0,8 s** strax före prenumerera-kortet. Det är kritirisen och ska vara så.
- **Säger loggen `staden: bakgrunden hinner runt ett varv`** har filmen blivit så lång att himlen i fönstret börjar om. Bilden speglas och ska inte ha någon synlig skarv, men titta på himlen från bron och framåt.
- **Raderna 41 och 42 och masken i 08–09 har egna tider** i `kopenhamn.rs` som följer längderna. Kontrollera ändå att masken är nere när Malin säger 09, och att bron är stängd innan 45.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27. Mina val i LÄGE gäller tills hon säger annat | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ✅ klart 2026-12-27, **inte sett av Sanna**. Två dockor (måsen, svanen), den vilande svanen, två ungar, stadens lager, cykeln, bron, segelbåten och fikasakerna | [`bildlista.md`](bildlista.md), [`kontaktark.jpg`](kontaktark.jpg) |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 62 av 62 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. Ingen har lyssnat på ljudet än. `langder.py`, bygget, `FIKA` och förhandsvisningen med röst är gjorda (natten till 29/12). Rad 12–17 och 32–34 är nyinspelade 29/12 efter Sannas kommentarer, musiken 4 dB lägre. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-kopenhamn/`, `rost-*.txt` |
| 5 · Ljud | ⏳ mixat utan röst 2026-12-28, **ingen har lyssnat**. Måsen och bussens tut från Openverse (CC0), resten ur banken | `nalle-flow/ljud/bygg-kopenhamn.py`, [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | ⏳ **med Malins röst, 5:04, på kortet `126` under Att granska sedan 29/12** (`film/avsnitt-126-forhandsvisning.mp4`). Kontrollerat 30/12: inga öppna kommentarer, ingen rad är uppskattad, bild och ljud lika långa. Ingen människa har lyssnat. Väntar på Sanna | kommandona i LÄGE |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Köpenhamn (avsnitt 126) |
| **YouTube-titel (förslag)** | *Bussen till Köpenhamn \| Mås, cykel, svan och en bro som öppnas \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | svanen stor med en unge på ryggen, de färgade husen som en enkel form bakom, nallen i bussfönstret, *Köpenhamn* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på kajen, och bron) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | måsen, cykeln, svanen, bron |
| **Fikapausens saker (3)** | wienerbrödet (hur det känns), prästkragen (vad som växer), boet (var djuren är) |
| **Stora ögonblicket** | vägen lyfter sig: bron öppnas, en segelbåt glider igenom, bron fälls ner och bussen kör över |
| **Kärna** | I Köpenhamn finns vattnet mitt i staden, och båtarna ska också fram |
| **Barnet övar på** | fyra nya ord, upp och ner, stor och liten (svanen och ungarna), och att vänta på sin tur |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan den nordiska melodin (Stockholms), se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:50 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** vatten mitt i staden. Tegelhus och putsade hus med gröna koppartak, grå kaj, vass och blankt blågrått vatten under en ljus sommarhimmel. Paris är gräddvitt och gråblått utan vatten. De starka färgerna (gult, rött, blått, orange) sparas till husraden i slutet.

## Nytt mot 124

- **Vattnet är alltid med.** Kajkanten går genom hela resan, så att bron och svanen har en plats att komma ifrån.
- **Bron är en sak som gör något stort.** Det stora ögonblicket i 124 var en storlek; här är det en rörelse, och bussen måste vänta.
- **Båten har ingen ombord.** Den glider igenom och tutar, som karusellen snurrade av sig själv.
- **Cykeln visar vad som händer när man trampar** (Sanna 29/12, inte vinden): pedalerna går runt och hjulen snurrar, och klockan plingar.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet. Svanen nämns fem gånger (19, 21, 22, 37, 51).

## Delarna i filmen

Som i förhandsvisningen 2026-12-27, med replikernas längd skattad ur stavelserna. Flyttar sig när rösten finns.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, måsen | 0:27 | 32 s |
| Stopp 2, cykeln | 0:59 | 30 s |
| Stopp 3, svanen | 1:29 | 30 s |
| Fikapausen | 1:59 | 80 s |
| Stopp 4, bron | 3:20 | 43 s |
| Återblick och hej då | 4:02 | 44 s |
| Prenumerera-kortet | 4:47 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Danmark, **de färgade husen** poppar på ta-da:t med brickan *Köpenhamn*. Kritövergången i havsblått. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en grå kaj längs blankt vatten, röda tegelhus med gröna koppartak, två gatlyktor, en liten träbåt förtöjd. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| kajen syns helt | 01 *Titta! Bussen har kommit till Köpenhamn.* | |
| samma bild | 01b *Köpenhamn är en stor stad i Danmark!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Köpenhamn?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, inte bron och inte de färgade husen.

### Stopp 1, måsen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: kajen med en remsa gräs och prästkragar. Bakom den ett bageri med ett fönster, och i fönstret ett fat med ett wienerbröd. **Ett vitt huvud med gul näbb sticker upp över kajkanten.** Bussen bromsar | – | |
| klipp: detalj på huvudet, som vickar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: måsen kliver upp på gräset, åt vänster | – | små steg (`smasteg`, mycket lågt) |
| måsen poppar | 06 *En mås!* | `pop`, ett kort mjukt måsskri (nytt) |
| klipp: närbild på måsen, som **trampar med fötterna i gräset**, tramp, tramp, tramp | 0,6 s in: 07 *Måsen trampar i gräset.* | små dova tramp (lågt) |
| samma närbild: en liten rosa mask tittar upp ur gräset. Måsen lägger huvudet på sned | 08 *Då kommer masken upp!* | `pop` (litet) |
| masken ser måsen och dyker ner igen. Måsen tittar i hålet | 09 *Hoppsan! Masken gömde sig.* | litet plopp, sedan `nalle-fniss-4` (−2,7) |
| klipp: helbild. Måsen nickar, nallen ler | 10 *Hej då, måsen!* | `nalle-hejda-1` (−6,3) |
| tut, kajen glider. En liten gul motorbåt åker förbi i kanalen, bakom kiosken | 11 *Vi åker vidare!* | `leksakstut-2` |

Wienerbrödet och prästkragarna finns i bilden hela stoppet men nämns inte, de är fikapausens saker. Måsen flyger inte, och masken äts inte.

### Stopp 2, cykeln, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en häck längs en röd tegelvägg. **Ett hjul sticker fram bakom häcken.** Bussen bromsar | – | |
| klipp: detalj på hjulet, som står still | 12 *Hm … ett hjul! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, häcken glider undan. En cykel med en stor trälåda fram, full med blommor | – | bussen, lågt |
| cykeln poppar | 13 *En cykel!* | `pop`, `cykelklocka` |
| **pedalerna går runt och båda hjulen snurrar** | 0,6 s in: 14 *Hjulet snurrar när man trampar.* | ett mjukt tickande från hjulet |
| klipp: halvbild längs väggen. Fem cyklar på rad i ett ställ, i olika färger | 15 *I Köpenhamn finns det cyklar överallt!* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild. Klockan på cykeln plingar | 16 *Hej då, cykeln!* | `cykelklocka`, `nalle-hejda-2` (−5,2) |
| tut, väggen glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Ingen sitter på cyklarna. Cykeln med lådan är en ny bild, inte kanalens röda cykel.

### Stopp 3, svanen, `rost-4`

Före stoppet glider vassen förbi, och i vassen ligger en stor hög av strån, utan att Malin säger vad det är.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: vatten och hög vass. **En lång vit hals, böjd som en krok, sticker upp över vassen.** Bussen bromsar | – | |
| klipp: detalj på halsen och det lilla huvudet | 18 *En lång, vit hals! Vem är det där?* | |
| gisspaus 3 s: svanen simmar fram ur vassen, åt vänster | – | `plask` (mycket lågt) |
| svanen poppar | 19 *En svan!* | `pop` |
| **två små grå huvuden tittar upp mellan vingarna på ryggen** | 0,6 s in: 20 *Oj! Två små ungar!* | två små pip (`fagelunge-pip`, lågt), `nalle-oj-5` (−7,6) före raden |
| klipp: närbild på ungarna, som lägger sig till rätta på ryggen medan svanen simmar | 21 *Svanens ungar får åka på ryggen.* | `nalle-nojd-2` (−18,2) |
| klipp: helbild. Svanen böjer på den långa halsen | 22 *Hej då, svanen!* | `nalle-hejda-3` (−8,4) |
| tut, vassen glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Svanen är nästan tyst på riktigt och får inget läte, bara vattnet. Den simmar och går aldrig upp på land.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Köpenhamn, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar wienerbrödet: en fyrkant med vikta hörn och en klick i mitten | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| wienerbrödet fylls i | 30 *Ett wienerbröd!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| två smulor faller från kanten. Nallen slickar sig om munnen | 31 *Wienerbrödet är sött och frasigt.* | `knaster` (lågt), `nalle-nojd-2` (−18,2) |
| **lila rullgardin**, kritan ritar prästkragen, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| prästkragen fylls i | 33 *En prästkrage!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| blomman vajar, och en till skjuter upp bredvid. Ett bi flyger förbi framför dem och ut till höger, Malin nämner det inte | 34 *Prästkragen är gul i mitten, med vita blad.* | `nalle-wow-2` (−8,6) |
| **havsblå rullgardin**, kritan ritar boet: en stor rund hög av strån, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| boet fylls i | 36 *Ett bo!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla svanen ligger i boet**, stoppar näbben under vingen och blundar | 37 *Här vilar svanen.* | |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Bron varken syns eller nämns i pausen. Ingen gul rullgardin. Wienerbrödet är fyrkantigt med en klick i mitten, så att det inte blir samma snurra som kanelbullen i 127.

### Stopp 4, bron, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: kajen och vattnet. Bussen bromsar och stannar. Brons horn tutar, långt och kort. Nallen lutar sig fram mot rutan | – | `bro-signal-1`, `nalle-hmm-1` (−11,2) |
| klipp till utsidan, detalj: vägen framför bussen har en springa tvärs över, och den ena kanten har lyft sig en liten bit. Den står still | 40 *Oj! Vad är det där?* | |
| gisspaus 3 s, utsidan i helbild: bussen står vid en röd- och vitrandig bom. Vägen går ut över vattnet | – | |
| **de två halvorna reser sig sakta** | 0,6 s in: 41 *Vägen lyfter sig …* | ett mjukt knarr |
| halvorna fortsätter upp och stannar | 42 *… högre och högre!* | |
| bron står öppen och still, och poppar | 43 *En bro!* | `pop`, `nalle-wow-1` (−15,9) |
| en segelbåt med hög mast glider igenom öppningen, från höger till vänster, och tutar | 0,6 s in: 44 *Bron öppnar sig för båten.* | `bat-tut` (lågt) |
| halvorna fälls sakta ner och möts | när de har mötts: 45 *Nu är bron hel igen!* | `bro-signal-2` just innan de möts, sedan ett mjukt `dunk` |
| klipp: helbild i bussen. Bussen rullar ut på bron, i rutan syns vattnet och båten som seglar bort. | 46 *Hej då, bron!* | `nalle-hejda-1` (−6,3) |
| tut, vattnet glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Båten glider genom öppningen med luft på båda sidor om masten, och bussen står bakom bommen hela tiden. Bron fälls ner helt innan bussen rullar. Bilderna utifrån är två utsnitt med raka klipp, ingen åkning.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till, längs kajen. Varje sak poppar på sitt ord, 2,15 s mellan orden. Bron ligger nere.

48 *Oj, vad mycket vi har sett!* · 49 *Måsen.* · 50 *Cykeln.* · 51 *Svanen.* · 52 *Bron.* · 53 *Wienerbrödet.* · 54 *Prästkragen.* · 55 *Och boet.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid **de färgade husen vid vattnet**, samma hus som i introt: gult, rött, blått och orange | 56 *Nu är bussen framme, vid de färgade husen i Nyhavn!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Måsen på kajkanten, svanen i vattnet med ungarna på ryggen, cykeln mot en husvägg och bron långt bort. Måsen och svanen nickar, klockan plingar | 60 *Hej då, Köpenhamn!* | måsen, `cykelklocka`, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-kopenhamn/`.

Lyssna särskilt på *Köpenhamn* (betoning på *hamn*), *wienerbröd* (ska låta *vinerbröd*), *prästkrage* och *Nyhavn* (ska låta ungefär *nyhaun*; skriv så i tagningen om rösten läser det svenskt).

## De sanna sakerna

Kollade mot källor 2026-12-26 (en Sonnet-subagent, källorna i chatten den dagen):

| Rad | Det Malin säger | Läge |
|---|---|---|
| 07–08 | Måsen trampar i gräset, och masken kommer upp | sant: flera måsarter trampar så, och det lockar ofta upp maskar (inte varje gång) |
| 15 | I Köpenhamn finns det cyklar överallt | sant. *"Nästan alla cyklar"* var för starkt: 43 % av resorna till jobb och skola 2025 |
| 21 | Svanens ungar får åka på ryggen | sant för knölsvanen, som också är Danmarks fågel |
| 34 | Prästkragen är gul i mitten, med vita blad | sant. Prästkragen räknas som Danmarks blomma |
| 37 | Svanen vilar i ett stort bo | sant: stort bo av vattenväxter nära vattnet |
| 44 | Bron öppnar sig för båten | sant: bron mitt i staden öppnas för båtar som har bokat |

## Att göra

1. **Sannas svar på förhandsvisningen** och frågorna i LÄGE.
2. **Röst**: spelas in 28/12 kl. 16.30 och läggs in kl. 21.15, se LÄGE.
3. **Miniatyr**: svanen stor med en unge på ryggen.
4. **Slutrendering**, efter ett ja, med introt utan `--scale 0.5`.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar. Varje närbild visar det raden handlar om (07–09, 15, 21). ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Bron avslöjas inte före stopp 4, och de färgade husen syns bara i introt och slutet. ✅
- Måsen och svanen har inte varit med i någon tidigare resa eller något tidigare förslag (duvan är 124:s, ankan 122:s, albatrossen 119:s). ✅
- Fikapausens tre saker har glidit förbi utan namn: wienerbrödet i bagerifönstret, prästkragarna i gräset, boet i vassen. ✅
- Inga människor (utom kafékvinnan i bageriets fönster, som Sanna bad om 27/12), inga flaggor, inga bilar, inga fåglar som flyger. Ingen staty och inget nöjesfält. ✅
- Malin efter handlingen: 07, 14, 20, 41, 44 kommer 0,6 s in, och 45 när bron har fällts ner. ✅
- Ingen vit kant inne i måsen, svanen eller ungarna, i vila och i rörelse. ✅
- Inget går genom något: granskat på täta bilder, 6 per sekund, runt masken, ungarna, bron och masten, och på sista och första rutan i varje skarv. ✅ I 1 s, när halvorna nästan möts, är båten bakom broräcket, långt bort.
- `qa-film.sh`: tomt efter kolon utom `svart`, som är kritirisen före prenumerera-kortet och filmens sista bilder, som i 124. ✅
- **Inte kollat än:** ljudet. Ingen har lyssnat på mixen eller måsen.
