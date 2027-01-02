# Avsnitt 127 – Bussen till Stockholm

Tredje **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md): nallen åker buss genom Stockholm och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"planera bussen till köpenhamn, tokyo, washington, stockohlm …"* och sedan *"Skriv manusen"* (Köpenhamn och Stockholm). Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 16.

## LÄGE 2027-01-02

**Sannas två anteckningar i städmixen (3:12 *"make it look more like tunnelbana"* och 3:29 *"tunnelbanan"*) rättade, ny förhandsvisning under Att granska:** fikapausens tredje sak är nu en hel tunnelbanestation: ett valv i berget, perrongen med den gula linjen och ett blått tåg med två vagnar, dörrar och en rad fönster. Kritan ritar samma bild: valvet, perrongen, taken, dörrarna, fönstren och två av lamporna. Stationen står stilla medan tåget rullar: det åker iväg åt höger på *"Tåget kör under marken."*, och ett tåg kommer in från vänster och stannar på *"Det heter tunnelbana!"*. Samma station står på kajen i återblicken. Replikerna, tiderna och längden är som förut. Kullen med tunneln är borttagen ur filmen (`tunnel` i `lager/rita.py` används inte längre).

Bilderna är gjorda i Google Flow (`kritans-resa-stockholm-tunnelbana`, prompterna i `bildlista.md`), klippta av `tunnelbana` i `lager/klipp.py` och lagda i filmen av `stopp/klipp-stockholm.py`. Rörelsen är `tag` i `fika/src/stockholm.rs`.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.12, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-127-forhandsvisning.mp4`, halv storlek). Sannas fyra krav är kontrollerade i bild: samma hus, björk och lyktor före, under och efter glidet in genom fönstret, bullen ligger på fat hos en person i en kiosk, staden går på två djup på kajen, och kanelbullen, dalahästen och tunnelbanan går att gissa på bara teckningen. Lyssna gärna på ordet "Bävern." (rad 51), det är kort. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: dalahästen (33, 34, 54) i stället för smultronen. `rost-*.txt` är redan ändrade (1900 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

**Sannas not 29/12, 3:21 (*"mention tunnelbana"*):** ny replik 37b *"Det heter tunnelbana!"* efter *"Tåget kör under marken."* (`rost-3-fika.txt`, inspelad för sig med `verktyg/eleven-repliker.py`, Eleven v4). När första tåget är borta i tunneln rullar ett tåg ut igen, så att det syns när ordet sägs (`HETER` och `UT` i `fika/src/stockholm.rs`). Fikapausen är 3,4 s längre. Återblicken säger fortfarande *"Och tåget."* (55). Fikan och färjan är omrenderade, filmen är 5:16 och ligger på feedbacksidan. Ingen människa har lyssnat på repliken än. Det är nu 63 rader, även i stegen nedan där det står 62.

## LÄGE 2026-12-27 (för en ny session)

**Manuset är godkänt av Sanna 2026-12-27** (*"Manusen för 126 Köpenhamn och 127 Stockholm är godkända. Bygg båda i subsessioner, don't ask for approval, just go."*).

**Filmen är byggd i fframes**, och förhandsvisning 2 utan röst är klar 27/12 kl. 17.51 (5:05, Malins rader som text, halv skala): `film/avsnitt-127-forhandsvisning-text.mp4`. Den ligger på kortet `127` på feedbacksidan med status `pagar`. Kortet läggs under Att granska först när Malins röst är inlagd (Sanna 27/12). `qa-film.sh` anmärker bara på den svarta kritirisen. Ingen har lyssnat på ljudet. Rösten spelas in 28/12 (Sanna 27/12). **Kräver Sannas ja:** omtagningar av rösten (krediter), slutrenderingen, commit och uppladdning.

**Regler från Sanna 27/12 om djuren:** bävern ska ha två öron (*"bäver need 2 ears"*), och ingen vit kant alls får synas inne i djuren (*"make inner white lines thinner mre seamless"*, sedan valet *"Ingen vit kant alls"*, med katten i 124 som mått). Bara den tunna kritlinjen mellan delarna är kvar, och ytterkanten runt hela djuret. I 127 klipps varje del utan vit kant, och delarnas vita siluetter ritas längst bak bakom hela djuret, så att regeln håller i varje pose. Provbilderna: `dockor/koltrast/prov.jpg` och `dockor/baver/prov.jpg`.

I filmen är det kollat i vila, i sång, när bävern går, sitter, simmar och slår med svansen.

**Sannas sju punkter på förhandsvisning 1 (27/12), och nallens ögon.** Alla är rättade, sedda i täta stillbilder av de nya delarna och avbockade på feedbacksidan:
- **0:22 landskapet hoppade** när kameran gick in i bussen: husen ritades på en annan sträcka utifrån än inifrån (`BX_UTE` i `stockholm_vag.rs`), och en lyktstolpe och en björk fanns bara i bilden inifrån (borttagna ur `vagen(Koltrast)`).
- **0:28 och 3:59 husen flöt i vattnet:** de står nu på en strand med stenkaj, gräs och träd (`stadsgront.png` och `stadskaj.png`, målade i `lager/rita.py`, `stranden` i `stockholm.rs`). Stranden slutar i tallklippor. Samma strand ligger under husen i slutet. Husen långt bort vid horisonten är borta.
- **0:30 bullen i kiosken:** tre bullar på ett vitt fat (`bullfat.png`: bullen från sidan ur Flow, fatet målat i `lager/rita.py`). Samma fat i återblicken.
- **0:48 koltrastens fötter:** tårna ligger om grenen med en skugga under, båda fötterna i samma höjd och stilla när den sjunger (vridningen sitter i höften). Den tar sats och landar med böjda ben.
- **1:15 Globen** står i staden, bakom gräs och träd, med hus på båda sidor. Den stod för sig själv i vattnet. I bygge 1 syntes vattnet fortfarande bakom klotet, så att det såg ut att stå på en ö. Nu står en rad hus i dis bakom det (`bakom_globen` i `stockholm.rs`), och de två små ockrahusen är bytta mot en husrad. Sett i filmen.
- **4:27 byt ut hyddan** (*"change up hydda to something else"*): det blir **tunnelbanetåget**. Sanna 27/12 i managersessionen: *"Tunnelbanetåget"*, och om de tre raderna *"Ja, spela in"* och *"spela in imorgon"*. Raderna 36, 37 och 55 är bytta i `rost-3-fika.txt` och `rost-5.txt`, och alla fem tagningarna är godkända i `alla.py`. Tåget är en ny Flow-bild (`kritans-resa-stockholm-taget`), kritan ritar det med samma form, och efter ritningen rullar det in i en tunnel. Högen av pinnar vid bäverns stopp är kvar. Bilden är variant 1, klippt till `lager/tag.png`. Tunnelns kulle är målad i `lager/rita.py` (`TUNNEL` är mynningens mått), och scenen är `tag` i `fika/src/stockholm.rs`. Sett i filmen: tåget rullar in utan att skära igenom något, och det står på kajen i återblicken.
- (1:27 nallens ögon är rättade i koden sedan tidigare.)

**Rättat tidigare 27/12** (sett i filmen, liksom rampen och hjulen, utom 3 som gäller ljudet):
1. Bävern följer hällen ner i vattnet, den hängde i luften ett ögonblick.
2. Globen har åkt ur fönstret före bäverstoppet, den syntes som en gloria bakom nallens huvud (`GLOB_BORT`).
3. Rad 22 kommer 0,5 s efter svansplasket, den kom samtidigt.
4. En glimt på Globen medan den gömmer sig bakom husen, så att bilden inte är helt still i 3 s.
5. Nallens mjukare ögon i vändningarna (`ogon_mjuka.pa(L)` i `nalle-flow/lagg-pa-stockholm.py`). Gäller alla delar med nallen, så **alla sju renderas om**.

**Bygget är samlat:** bygg inte själv, `stopp/` och `nalle-flow/fika/` byggs för flera resor på en gång (samordnas av sessionen Bussresa till världsstäder). Delarna i förhandsvisning 2 är från bygge 2 (27/12 kl. 15.55), fikapausen från bygge 3 (kl. 17.17). Introt är från 27/12 kl. 08.50, dess kod är oförändrad för Stockholm. **Nästa steg:** Malins röst 28/12, sedan delning, nya tider och förhandsvisning 3 med röst, och då kortet under Att granska.

**Mina val, som Sanna inte har sagt något om:**

*I manuset:*
- Saken vid stopp 2 är **Globen**, inte Stadshuset. Stadshuset är ikonen i introt och platsen där bussen är framme.
- **Dalahästen i stället för smultronen** i fikapausen (Sanna 28/12): tydligt svensk, och inget annat land har den.
- Koltrastens sanna sak är att den är Sveriges fågel. *"Sjunger när det blir kväll"* är också sant, men filmen är i dagsljus.
- Bävern nämns tre gånger. Tänderna får sin egen rad utan namnet.

*I bild:*
- **Färjans kritkontur är vit**, inte gul som alla andra. Provad i stillbild: den gula syns inte mot den gula färjan, den vita syns tydligt mot vattnet.
- **Styrhytten står högt på två ben**, så att bussen kan stå under den, och färjan har öppna ändar. Räcket går längs hela fönstret när nallen är ombord.
- **Kajen, parken, bäverns häll och rampen** är målade i kod med samma krittextur (`klipp-stockholm.py`), resten är Flow-bilder. Vilka bilder som valdes står i [`bildlista.md`](bildlista.md).
- **De ockragula husen** står på en kaj på andra sidan vattnet. Bara vid Globen kör bussen tätt förbi dem.
- **Koltrasten** har en gul ring runt ögat, som i verkligheten, och ljusare vinge, annars försvinner de i det svarta. Den hoppar två gånger på grenen.
- **Bävern** kommer fram bakom en sten till höger och glider ner i vattnet till vänster, så att svansplasket syns bredvid nallen. Närbilden på tänderna är dockans huvud.
- **Globens närbild:** molnets skugga glider över klotet, så att bilden inte står still.
- **Högen av pinnar** vid stranden före stopp 3 är bäverns hydda. Den nämns inte, och är inte med i fikapausen eller återblicken.
- **Teckningarnas streck** (kanelbullen på fat, dalahästen, tåget) är mätta i bilderna: `stopp/stockholm-detaljer.json`. Fatet är en ren ellips och tåget har raka kanter.
- **Hejdå-bilden:** kameran står längre bort än i 124, så att bävern, koltrasten, Globen, Stadshuset och hela färjan får plats.
- Kritövergången efter introt är koppargrön, som taken (`7fc4ab`).

*I ljudet:*
- Koltrasten är en riktig inspelning (CC0, [`ljud/README.md`](ljud/README.md)). Den sjunger 3,5 s före rad 07, med melodin och bussen 6 dB lägre, och en kort strof under 08.
- Färjans motor är bussens tomgång, lägre och mjukare.

**Rendera om**, från `produktion/kritans-resa/nalle-flow/`, i den här ordningen:

```bash
(cd intro && EN_KONTEXT=1 PLATS=stockholm bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o ../film/intro-stockholm.mp4)
```
```bash
bash ../../../verktyg/rendera-plats.sh bash rendera-stockholm.sh snabb
```
```bash
bash ../../../verktyg/rendera-plats.sh bash satt-ihop-stockholm.sh text
```
```bash
bash ../../../verktyg/qa-film.sh ../../../avsnitt/127-bussen-till-stockholm/film/avsnitt-127-forhandsvisning-text.mp4
```

En enda del renderas om med delens namn sist (`rendera-stockholm.sh snabb bavern`). Delarna: `vagen-in-stockholm koltrasten globen bavern fika-stockholm farjan slut-stockholm`. Är koden oförändrad: sätt `BYGGT=1` före `rendera-stockholm.sh`. Sök sedan `plattor/pa-*.log` efter `Compilation took longer`. **Till slutrenderingen renderas introt om utan `--scale 0.5`.**

**Rösten spelas in 28/12 kl. 16.30** av inspelningskön (`python3 produktion/youtube/inspelning-2026-12-28/alla.py kor`). Spela inte in något här, och **ändra inte `rost-*.txt`**. **Kl. 21.15 samma dag** lägger den schemalagda körningen `126-127-malin-28-dec` in rösten (Sanna 27/12: *"Ja, schemalägg"*) efter listan här. Andra sessioner gör inte stegen.

### Efter inspelningen av rösten

Alla kommandon körs från repots rot. Gör inget av det här om inte alla fem tagningarna finns: `ls produktion/ljud-original/roster/bussen-till-stockholm/tagning-{1,2,3,4,5}.mp3`. Saknas någon: spela inte in den, skriv det i kortet och sluta.

**1. Dela tagningarna** vid pauserna, en fil per rad. Tagning 3 är `rost-3-fika.txt`:

```bash
for x in 1:1 2:2 3:3-fika 4:4 5:5; do python3 verktyg/dela-tagning.py produktion/ljud-original/roster/bussen-till-stockholm/tagning-${x%%:*}.mp3 avsnitt/127-bussen-till-stockholm/rost-${x#*:}.txt assets/ljud/roster/bussen-till-stockholm; done
```

**2. Kontrollera filerna** (ska bli 62). Skriptet skriver `KONTROLLERA` vid rader där ett ord saknas eller är avklippt. Dela om den tagningen: ta bort just de `.m4a`-filerna först, för filer som finns skrivs inte över. Lyssna också efter orden under *Rösten*. Är själva inspelningen fel: skriv det till Sanna, en omtagning kräver ett nytt ja.

```bash
ls assets/ljud/roster/bussen-till-stockholm/*.m4a | wc -l
```

**3. Samma nivå på alla rader**, toppen på −3 dBFS som i 106 och 107. Delningen gör det inte själv. Efter kontrollen, före mätningen:

```bash
for f in assets/ljud/roster/bussen-till-stockholm/*.m4a; do D=$(ffmpeg -nostdin -hide_banner -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(.*\) dB/\1/p'); ffmpeg -nostdin -v error -y -i "$f" -af "volume=$(awk "BEGIN{print -3-($D)}")dB" -c:a aac -b:a 160k "$f.tmp.m4a" && mv "$f.tmp.m4a" "$f"; done
```

**4. Mät längderna och räkna ut `FIKA`**, före bygget. Första kommandot ska säga `62 rader, 62 inspelade`. Det andra skriver talen i `stopp/src/stockholm_vag.rs`:

```bash
python3 avsnitt/127-bussen-till-stockholm/langder.py
```
```bash
python3 produktion/kritans-resa/nalle-flow/fika-tid.py stockholm skriv
```

**5. Bygg**, en gång för 126 och 127 tillsammans. Gör därför steg 1–4 för båda först (126: `fika-tid.py kopenhamn skriv`). Minst 20 GB ledigt enligt `df -h .`, annars bygg inte. Kör i bakgrunden:

```bash
bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh a
```
Kör inte `cargo build` direkt. Skriptet väntar på renderingar som pågår, stoppar om ett program blir större än 1,95 GB (över ca 2,0 GB kraschar det vid start) och provstartar varje program 20 gånger. Sista raden ska vara `SLUT, allt gick igenom`. **`stopp/media` har bara ca 50 MB kvar till gränsen** (bilderna räknas avkodade: bredd × höjd × 4 byte), så lägg inte till bilder där utan att krympa eller ta bort andra.

**6. Tiderna**, och kontrollen att ingen rad går in i nästa (skriver `ok`):

```bash
cd produktion/kritans-resa/nalle-flow && BYGGT=1 bash rendera-stockholm.sh tider && python3 -c "import runpy; runpy.run_path('ljud/text-stockholm.py'); print('ok')"
```

**7. Rendera alla sju delarna** i halv skala, i bakgrunden. Sju rader ska sluta med `klar`. Sök sedan loggarna, det ska vara tomt:

```bash
cd produktion/kritans-resa/nalle-flow && BYGGT=1 bash ../../../verktyg/rendera-plats.sh bash rendera-stockholm.sh snabb
```
```bash
grep -l "Compilation took longer" produktion/kritans-resa/nalle-flow/plattor/pa-*stockholm*.log produktion/kritans-resa/nalle-flow/plattor/pa-{koltrasten,globen,bavern,farjan}.log
```

**8. Sätt ihop med rösten**, utan text och med ljudet på full nivå → `film/avsnitt-127-forhandsvisning.mp4`. Loggen ska ha 62 rader med `MALIN`:

```bash
cd produktion/kritans-resa/nalle-flow && bash ../../../verktyg/rendera-plats.sh bash satt-ihop-stockholm.sh snabb | tee /tmp/127-mix.log; grep -c MALIN /tmp/127-mix.log
```

**9. Granska och lägg upp.** Titta på täta bilder (6/s) av bussen på rampen och däcket, bäverns väg ner i vattnet och svansplasket, och på skarvarna mellan delarna. Kontrollera att det Malin säger syns när hon säger det. Sedan:

```bash
bash verktyg/qa-film.sh avsnitt/127-bussen-till-stockholm/film/avsnitt-127-forhandsvisning.mp4
```
```bash
python3 verktyg/feedback.py video 127 avsnitt/127-bussen-till-stockholm/film/avsnitt-127-forhandsvisning.mp4 --namn "127 Bussen till Stockholm" --status granska --not "förhandsvisning med Malins röst, halv skala"
```

Uppdatera LÄGE och Status här. **Slutrendera inte**, det kräver att Sanna har godkänt förhandsvisningen med röst.

**Fällor:**
- **Kör alltid `rendera-stockholm.sh` med `BYGGT=1`.** Utan den bygger skriptet själv, gömmer felen och renderar vidare med det gamla programmet.
- **Rätt ordning:** ändras en röstfil efter steg 4 måste 4–8 göras om. Tiderna ligger i programmet, och rösten hamnar annars bredvid bilden.
- **Stannar `rendera-stockholm.sh` utan ett ord** har fikan troligen stannat på `FIKA`. Se felet, det skriver ut rätt tal till `stockholm_vag.rs` (bygg sedan om): `cd produktion/kritans-resa/nalle-flow && DYLD_LIBRARY_PATH="$($HOME/.cargo/bin/rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib" PLATS=stockholm EN_KONTEXT=1 UTAN_NALLE=1 ../../../target-rust/release/kresa-fika timeline`
- **Vägen in har fasta tider.** Rad 01 och 01b får vara högst 5,4 s tillsammans, och rad 03 högst 2,1 s. Annars stannar steg 6 på `vagen-in-stockholm`. Gör dem då inte kortare: lägg lika mycket till `VILA` i `stockholm_vag.rs` (nallens vändningar och ljudet läser talet därifrån sedan 27/12) och till `16.8` i `rendera-stockholm.sh`, och bygg om.
- **Saknade röstfiler ger inget fel**, mixen hoppar över dem. Därför räknas `MALIN` i steg 8.
- **Valet `snabb` i `satt-ihop-stockholm.sh`** är provkört utan röst 27/12: 304,2 s bild och ljud, full nivå. Det skriver `film/avsnitt-127-forhandsvisning.mp4`.
- **`satt-ihop-stockholm.sh` ska ha `snabb` sist.** Utan ord letar det efter delar i full storlek, som inte finns. Med `text` blir ljudet 5 dB lägre och raderna skrivs i bilden.
- **Introt renderas inte om** (`film/intro-stockholm.mp4`, ingen röst i det).
- **Ta inte bort något i `target-rust/`**, kör inte `cargo clean`, `cargo test` eller `cargo check`, och gör ingen ny kopia av repot. Går bygget sönder på en annan stads fil: rätta den inte, vänta och försök igen.
- **Andra städer använder samma mapp.** Ändra bara filer med `stockholm` i namnet, utom raden i `bygg-gard.py` ovan.
- **`qa-film.sh` anmärker på svart 0,8 s** strax före prenumerera-kortet. Det är kritirisen och ska vara så.

**Var allt ligger:** scenerna i `produktion/kritans-resa/stopp/src/stockholm.rs`, `stockholm_vag.rs` (vägen in och färjan utifrån) och `slut_stockholm.rs`, fikapausen i `nalle-flow/fika/src/stockholm.rs`, nallen i `nalle-flow/lagg-pa-stockholm.py`, ljudet i `nalle-flow/ljud/bygg-stockholm.py`, texten i `nalle-flow/ljud/text-stockholm.py`. Bilderna klipps av `lager/klipp.py`, `dockor/bygg.py` och `stopp/klipp-stockholm.py`.

**Inte kollat:** ingen har lyssnat på ljudet, varken på koltrastens sång eller på mixen. Nivåerna är bara mätta.

**Frågor till Sanna:**
1. ~~Är manuset godkänt?~~ Ja, 27/12.
2. Globen eller Stadshuset vid stopp 2? (Byggt med Globen.)
3. ~~Ska bilderna som gjordes utan angiven modell (troligen Nano Banana 3) göras om?~~ Nej, Sanna 27/12: *"nej de ser bra ut"*. Alla 15 behålls.
4. ~~Får rösten spelas in?~~ Ja, 27/12 (*"Spela in rösten för 126 och 127 28 dec"*): fem tagningar, 1 900 tecken enligt `alla.py`, en gång var.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27. Mina val i LÄGE gäller tills hon säger annat | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ✅ klara 2026-12-27 (Google Flow, 0 krediter) | [`bildlista.md`](bildlista.md), `kontaktark.jpg`, `dockor/*/prov.jpg` |
| 3 · Flow-klipp på nallen | behövs inte. Nallen gungar på färjan med klippet `gungar`, som finns | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 62 av 62 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. Slutet av 42 låg i 43, rättat. **Lyssna på 51** *Bävern.* (whisper hör "Bavin", 15 tecken med taggen). Ingen har lyssnat på ljudet än. `langder.py`, bygget, `FIKA` och förhandsvisningen med röst är gjorda (natten till 29/12). Ny rad 37b *"Det heter tunnelbana!"* 29/12, 63 rader. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-stockholm/`, `rost-*.txt` |
| 5 · Ljud | ✅ mixen utan röst är gjord. **Ingen har lyssnat** | [`ljud/README.md`](ljud/README.md), `nalle-flow/ljud/bygg-stockholm.py` |
| 6 · Förhandsvisning | ⏳ **med Malins röst, 5:16, på kortet `127` under Att granska sedan 29/12** (`film/avsnitt-127-forhandsvisning.mp4`). Kontrollerat 30/12: inga öppna kommentarer, ingen rad är uppskattad, bild och ljud lika långa. Ingen människa har lyssnat. Väntar på Sanna | kommandona i LÄGE |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Stockholm (avsnitt 127) |
| **YouTube-titel (förslag)** | *Bussen till Stockholm \| Koltrast, bäver, Globen och en färja \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | bävern stor med en gren, vatten och en ö bakom, nallen i bussfönstret, *Stockholm* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på kajen, och färjan) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | koltrasten, Globen, bävern, färjan |
| **Fikapausens saker (3)** | kanelbullen (hur det känns), dalahästen (vad den är gjord av), tåget (hur man åker) |
| **Stora ögonblicket** | bussen åker båt: den kör ombord på den gula färjan och gungar över vattnet mellan öarna |
| **Kärna** | Stockholm ligger på öar, så ibland får bussen åka båt |
| **Barnet övar på** | fyra nya ord, runt (klotet), platt (svansen), och att en stad kan ligga på öar |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan Stockholms egen melodi, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor. **Färjan är gul**, så konturen runt den provas först, och blir vit eller mörkblå om den inte syns |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** grå klippor, björkar och tallar, ockragula hus med gröna tak, och öppet vatten med öar under en klar blå försommarhimmel. Köpenhamn har röd tegel, kaj och vass; Stockholm har berg i dagen och öar. Här finns också det enda djuret i serien som bär en hel bild med sitt ljud: koltrastens sång får vara ensam i tre sekunder.

## Nytt mot 124

- **Ett stopp bärs av ett ljud.** När koltrasten sjunger sänks melodin och bussen, och Malin väntar tills sången har hörts.
- **Bussen blir buren.** På färjan står bussen still och det är vattnet och öarna som rör sig. Hela fönsterbilden gungar sakta, högst 6 px och en gungning på ca 4 s, så att det är lugnt.
- **Det kända bygget kommer sist.** Stadshuset visas inte förrän bussen är framme, och får då sin egen rad om kronorna.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet. Nytt här: en extra rad när bussen är framme (56b).

## Delarna i filmen

Skattade mot 124:s byggda tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 18 s |
| Stopp 1, koltrasten | 0:28 | 30 s |
| Stopp 2, Globen | 0:58 | 32 s |
| Stopp 3, bävern | 1:30 | 31 s |
| Fikapausen | 2:01 | 80 s |
| Stopp 4, färjan | 3:21 | 42 s |
| Återblick och hej då | 4:03 | 46 s |
| Prenumerera-kortet | 4:49 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Sverige, **Stadshusets torn med tre kronor** poppar på ta-da:t med brickan *Stockholm*. Kritövergången i koppargrönt. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en kaj vid öppet vatten, grå klippor, ockragula hus med gröna tak, en björk och två gatlyktor. Långt bort en ö med tallar. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| kajen och vattnet syns helt | 01 *Titta! Bussen har kommit till Stockholm.* | |
| samma bild | 01b *Stockholm är en stor stad i Sverige!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Stockholm?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, inte färjan och inte Stadshuset.

### Stopp 1, koltrasten, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en liten park på en klippa, med en björk och gräs. Den gröna kiosken med kafémannen och bullarna på disken glider förbi när bussen åker vidare. **En gul näbb sticker fram bland björkens blad.** Bussen bromsar | – | |
| klipp: detalj på näbben | 05 *Oj! En gul näbb. Vem är det där?* | |
| gisspaus 3 s: koltrasten hoppar ut på grenen, två små hopp åt vänster | – | löv som prasslar (`prassel-krona`, lågt) |
| koltrasten poppar | 06 *En koltrast!* | `pop` |
| klipp: närbild. **Koltrasten lyfter huvudet och sjunger.** Sången hörs ensam i 3 s | när sången har hörts: 07 *Koltrasten sjunger.* | koltrastens sång (ny, riktig inspelning). Melodin och bussen sänks 6 dB under sången |
| samma närbild: den sjunger en strof till, kortare | 08 *Den är Sveriges egen fågel!* | sången, lägre under Malin |
| klipp: helbild. Koltrasten nickar, nallen sitter med slutna ögon och ler | 10 *Hej då, koltrasten!* | `nalle-nojd-2` (−18,2) före raden, `nalle-hejda-1` (−6,3) efter |
| tut, parken glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Bullen och de röda bären finns i bilden hela stoppet men nämns inte, de är fikapausens saker. Koltrasten flyger inte, den hoppar på grenen. Nummer 09 är tomt, som i 124.

### Stopp 2, Globen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en rad ockragula hus med gröna tak. **En vit rund båge sticker upp över taken, som en måne på dagen.** Bussen bromsar | – | |
| klipp: detalj på bågen | 12 *Hm … något runt och vitt! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, husen glider undan och hela klotet syns, stilla | – | bussen, lågt |
| klotet poppar | 13 *Ett klot!* | `pop`, `nalle-wow-2` (−8,6) |
| samma bild. Solen blänker till högst upp på klotet | 14 *Det heter Globen.* | `glimt` (lågt) |
| klipp: halvbild med ett litet hus bredvid, så att storleken syns. En molnskugga glider sakta över klotet | 15 *Globen är ett hus, runt som en boll!* | |
| klipp: helbild. Solen blänker en gång till | 16 *Hej då, Globen!* | `glimt`, `nalle-hejda-2` (−5,2) |
| tut, husen glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Globen är bara formen: ett vitt klot med ett svagt rutmönster, inga skyltar och ingen text.

### Stopp 3, bävern, `rost-4`

Före stoppet glider en strand förbi, och vid vattnet ligger en stor hög av pinnar, utan att Malin säger vad det är.

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en klippstrand med en björk som lutar ut över vattnet. **En platt, mörk svans ligger på vattenytan.** Bussen bromsar | – | |
| klipp: detalj på svansen | 18 *En platt svans! Vem är det där?* | |
| gisspaus 3 s: bävern simmar fram åt vänster och kliver upp på strandkanten med en gren | – | `plask` (mycket lågt) |
| bävern poppar | 19 *En bäver!* | `pop` |
| **bävern sätter sig och gnager på grenen**, knaper, knaper | 0,6 s in: 20 *Den gnager på en gren.* | `knaper-morot` (lågt) |
| klipp: närbild på bäverns ansikte. De två framtänderna syns, orange | 21 *Tänderna är orange!* | `nalle-oj-5` (−7,6) efter raden |
| klipp: helbild. Bävern glider ner i vattnet och **slår svansen i ytan**, plask | 22 *Hej då, bävern!* efter plasket | `plask`, `nalle-fniss-4` (−2,7), `nalle-hejda-3` (−8,4) |
| tut, stranden glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Plasket är bäverns hej då. Vattnet stänker inte på rutan, det är 104:s stora ögonblick.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Stockholm, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar kanelbullen på ett fat: snurran, vecken och pärlsockret | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| kanelbullen fylls i | 30 *En kanelbulle!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| nallen sniffar i luften, två gånger, och blundar | 31 *Kanelbullen luktar kanel och socker.* | `nalle-nojd-2` (−18,2) |
| **ljusblå rullgardin**, kritan ritar en dalahäst med sadel, blomma, man och träns, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| dalahästen fylls i | 33 *En dalahäst!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| dalahästen vaggar till på sina ben och ställer sig stilla | 34 *Den är röd, och gjord av trä.* | `nalle-wow-2` (−8,6) |
| **lila rullgardin**, kritan ritar en tunnelbanestation med ett blått tåg, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| stationen och tåget fylls i | 36 *Ett tåg!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **tåget rullar iväg åt höger**, in i tunneln, medan stationen står stilla | 37 *Tåget kör under marken.* när tåget är på väg ut | `rull` (lågt) |
| **ett tåg rullar in från vänster** och stannar vid perrongen | 37b *Det heter tunnelbana!* när tåget är halvvägs inne | `rull` (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Färjan varken syns eller nämns i pausen. Ingen gul rullgardin. Tåget har ingen logga, inga siffror och ingen text.

### Stopp 4, färjan, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: kajen tar slut och i rutan finns bara vatten och en ö långt bort. Bussen bromsar och stannar. **En gul vägg med ett räcke glider in i rutan från höger och stannar** | – | ett dovt, mjukt brummande |
| klipp: detalj på det gula räcket | 40 *Oj, något gult! Vad är det där?* | |
| gisspaus 3 s, klipp till utsidan i helbild: en gul färja har lagt till vid kajen och rampen fälls ner. Bussen står och väntar | – | `nalle-hmm-1` (−11,2) |
| färjan poppar | 41 *En färja!* | `pop`, `bat-tut` (lågt) |
| **bussen rullar över rampen och ombord** och stannar mitt på däcket | 0,6 s in: 42 *Bussen kör ombord.* | bussen, två små dunk över rampen |
| klipp: helbild i bussen. Kajen glider bort, vattnet är runt om, och hela bilden gungar sakta. Nallen gungar med | 43 *Bussen åker båt!* | vatten som kluckar (lågt), `nalle-fniss-4` (−2,7) efter raden |
| klipp till utsidan, helbild: färjan liten på vattnet, mellan öar med klippor och tallar | 44 *Stockholm ligger på öar.* | |
| samma bild, färjan glider vidare | 45 *Färjan kör mellan öarna.* | `nalle-wow-1` (−15,9) |
| klipp: helbild i bussen. En kaj glider in och stannar, bussen rullar av. Färjan tutar | 46 *Hej då, färjan!* | `bat-tut`, `nalle-hejda-1` (−6,3) |
| tut, kajen glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Bussens hjul står på rampen och på däcket hela vägen, och rampen ligger mot kajen innan bussen rullar. På färjan rör sig bussen inte mot däcket. Stadshuset syns inte från färjan.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till, längs vattnet. Varje sak poppar på sitt ord, 2,15 s mellan orden. Färjan ligger vid kajen.

48 *Oj, vad mycket vi har sett!* · 49 *Koltrasten.* · 50 *Globen.* · 51 *Bävern.* · 52 *Färjan.* · 53 *Kanelbullen.* · 54 *Dalahästen.* · 55 *Och tåget.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid vattnet framför **Stadshuset**, samma torn som i introt: rött tegel och tre kronor högst upp | 56 *Nu är bussen framme, vid Stadshuset!* | `pschhh` |
| klipp: tornets topp. De tre kronorna blänker i solen | 56b *Högst upp sitter tre kronor av guld.* | `glimt` |
| klipp: bussen. Den tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Koltrasten i en björk, bävern på strandkanten, färjan vid kajen och Globen långt bort över taken. Koltrasten och bävern nickar, färjan tutar | 60 *Hej då, Stockholm!* | en kort strof, `bat-tut`, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-stockholm/`.

Lyssna särskilt på *koltrast* (betoning på *kol*), *Globen* (på *Glo*), *dalahäst*, *tåg* och *Stadshuset*.

## De sanna sakerna

Kollade mot källor 2026-12-26 (en Sonnet-subagent, källorna i chatten den dagen):

| Rad | Det Malin säger | Läge |
|---|---|---|
| 08 | Koltrasten är Sveriges egen fågel | sant, vald i omröstning, inte i lag |
| 15 | Globen är ett hus, runt som en boll | sant. **Inte** *världens största*: ett klot i USA är större sedan 2023 |
| 20–21 | Bävern gnager, och tänderna är orange | sant, järn i emaljen ger färgen |
| 22 | Bävern slår svansen i vattnet | sant |
| 37 | Tåget (tunnelbanan) kör under marken | sant för en stor del av banan, men tåget kör också ute i dagsljus och på broar. Allmänt känt, inte kollat mot en källa |
| 44–45 | Stockholm ligger på öar, och färjan kör mellan öarna | sant: 14 öar, och gula vägfärjor går i skärgården |
| 43 | Bussen åker färja | sant: en busslinje i länet kör ombord på den gula färjan |
| 56b | Stadshuset har tre kronor högst upp, av guld | sant. Kronorna är av koppar och **förgyllda**: [Stockholms skönhetsråd](https://skonhetsradet.stockholm/wp-content/uploads/sites/17/2020/03/Svenska.pdf) (läst genom sökningens sammanfattning, inte hela dokumentet, 2026-12-27) |
| 34 | Dalahästen är röd, och gjord av trä | sant för den vanligaste dalahästen: täljd i trä och målad, oftast röd. Allmänt känt, inte kollat mot en källa |

## Att göra

1. ~~Tåget i stället för hyddan.~~ Klart 27/12.
2. ~~Bygget och förhandsvisning 2.~~ Klart 27/12, kortet `127` har status `pagar`.
3. ~~Kolla *av guld* (56b) och smultronens växtplats mot en källa.~~ Klart 27/12, källorna i tabellen ovanför.
4. ~~Bilder.~~ Klart 27/12.
5. ~~Bygget.~~ Klart 27/12, version 1.
6. **Röst:** i inspelningskön 28/12, samma dag som 126. Sedan delning, nya tider och förhandsvisning 3 med röst. Någon behöver lyssna på ljudet då. Först därefter läggs kortet under Att granska.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar. Nallen gungar på färjan i helbild, och det är färjan som gungar. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Färjan avslöjas inte före stopp 4, och Stadshuset syns bara i introt och slutet. ✅
- Koltrasten och bävern har inte varit med i någon tidigare resa eller något tidigare förslag. Bävern stod i reserven *Sjön* och är struken där. ✅
- En av fikapausens tre saker har glidit förbi utan namn: bullarna i kiosken. Dalahästen och tåget syns först i pausen. Tåget: för tunnelbanan går under marken (Sannas val 27/12). ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger. Inga skyltar på Globen. ✅
- Malin efter handlingen: 07 efter sången, 20 och 42 kommer 0,6 s in, och 22 efter plasket. ✅
- Namnen: koltrasten fyra gånger (06, 07, 10, 49), bävern tre (19, 22, 51). ✅
- Inget går genom något: kollat på täta bilder, 6 per sekund (10 vid rampen), runt bussen på rampen och däcket, svansplasket och koltrastens hopp. Även bäverns väg ner i vattnet, koltrastens nya fötter och hopp, och tåget genom tunneln. Ett test räknar att hjulen står på kajen, rampen eller däcket i varje bildruta. ✅
- Gungningen på färjan är högst 5 px och 4 s per gungning, och bussen står still mot däcket. Ett test räknar att den aldrig går över 6 px. ✅
- Saker står i marken med skugga, småfågeln är liten, inget vatten på bussrutan. ✅
- **Inte kollat:** ljudet (ingen har lyssnat) och Malins uttal (rösten är inte inspelad).
