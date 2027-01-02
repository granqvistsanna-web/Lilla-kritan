# Avsnitt 131 – Bussen till Brasilia

Sjunde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md) och [129 Bussen till Tokyo](../129-bussen-till-tokyo/manus.md): nallen åker buss genom Brasilia och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"planera bussen till köpenhamn, tokyo, washington, stockohlm, german huvudstad, brazil huvudstad, sydafrika huvudstad"*, och 2026-12-27: *"Skriv manusen för Washington, Brasilia och Kapstaden"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 20.

## LÄGE 2027-01-02: busken i vägen in

- **0:12 *"remove bush looks like it floats in air"*:** busken vid gatan är borttagen (`vagen(Tukan)` i `stopp/src/brasilia.rs`). Den ritades framför mangoträdet men hade foten högre upp än trädet, så den svävade. Samma buske skymtade vid 0:26 i fönstrets vänsterkant och är borta där också.
- Övriga buskar, palmer, träd och vassen är genomgångna: de står på marken med kontaktskugga och är orörda.

Bara delen `vagen-in-brasilia` är omrenderad. Ljudet, replikerna och längden är som förut. **Förhandsvisningen (5.10, halv storlek) ligger under Att granska sedan 2/1 kl. 16.11.**

## LÄGE 2026-12-29, eftermiddagen: Sannas två noter

- **4:38 *"better integrate sjön"*:** sjön i återblicken stod som ett urklipp på högkant framför husen. Nu ligger den på marken bredvid torget, målad av `lager/sjo-mark.py`, och vassen och gräset växer in över kanten (`sjon` och `stranden` i `stopp/src/slut_brasilia.rs`).
- **5:01 *"polish bg here"*:** utanför nallens fönster svävade katedralen framför en husvägg. Nu står den på torget mot himlen, med hus bredvid och en blek husrad långt bort. Det gäller båda närbilderna på nallen i slutet (`NARA` i samma fil).

- **Senare samma dag, *"flytta palmen i Brasilia så katedralen syns"*:** den högra palmen vid sjön är borttagen. Överallt vid vägen hade den korsat katedralen under åkningen, utom vid savannträdet, där de två träden trasslade ihop sig.

Bara delen `slut-brasilia` är omrenderad. Repliker och tider är orörda. Musiken är 4 dB lägre, som i hela Kritans resa (*"lower music"*, `MUSIK` i `ljud/bygg-gard.py`). Ingen ny Flow-bild.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.10, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-131-forhandsvisning.mp4`, halv storlek). Fikateckningarna är omgjorda: ostbröd med ånga (så att teckningen inte ser ut som en hatt), en fotboll och sjön med palmerna. Sakerna hör till Brasilien och passar Malins inspelade repliker. Lyssna gärna på raden "En tukan!". Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: fotbollen (33, 34, 54) i stället för mangon; sjön är kvar. `rost-*.txt` är redan ändrade (1993 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

## LÄGE 2026-12-28 (för en ny session)

**Ombyggt 28/12 efter Sannas feedback och de fyra kraven på alla resor** (förhandsvisningen med text är 301,4 s, i halv upplösning):
- **Fotbollen i stället för mangon** (33, 34, 54): ny bild ur Flow (`lager/original/boll-v2.jpeg`). Kritan ritar kanten, femhörningen, fem sömmar och fem fält ur samma bild. Bollen studsar en gång (`studsar` i `nalle-flow/fika/src/brasilia.rs`) och ligger på gräs i återblicken.
- **Sjön** (Sannas val: strand och vass, utan bågar): kritan ritar också kapybaran. Den ligger kvar på samma ställe när bilden fylls i och simmar sedan åt vänster (`simmar`). Kraven nämnde bron som detalj i teckningen. Den är inte med, eftersom Sanna valde sjön utan bågar.
- **Fast bakgrund i glidet:** `ute_saker()` i `stopp/src/brasilia_vag.rs`, samma lösning som Berlin och Helsingfors.
- **Kiosken med kafékvinnan** (`kiosken` i `stopp/src/brasilia.rs`) säljer ostbröden på gatan efter tukanen och i återblicken, och vinkar en gång. Hon ritas bara med `KVINNA=1`, som står i `rendera-brasilia.sh`.
- **Staden:** två husrader på olika djup vid vägen in, i återblicken och på slutplatsen (`staden` i `stopp/src/slut_brasilia.rs`), på en trottoar, med en lucka där katedralen står. Väggarna möts i skarvarna, och gatans träd och kiosken ligger i samma djup. Stopp 2 är fortfarande en öppen plats, som manuset säger.
- Teckningarna görs om med `python3 -W ignore klipp-brasilia.py boll sjo` i `stopp/`, husraden och kiosken med `… stad`.

**Till röstjobbet 28/12 kl. 23.45:**
- `FIKA` i `stopp/src/brasilia_vag.rs` är `[81.6, 800.5]` med de uppskattade längderna. Den ska sättas om med den riktiga rösten som i steg 3 nedan.
- Nya filnamn: `33-en-fotboll`, `34-har-spelar-manga-fotboll`, `54-fotbollen` och `37-har-simmar-kapybaran`. Filer med de gamla raderna om mangon och bron ska inte användas.
- Kapybaran simmar i ca 9 s från `liv_2`, så rad 37 och 38 får bli längre utan att den stannar tvärt. Titta på täta bilder från `liv_2` till att rullgardinen är uppe.
- Rendera introt och alla delar utan `snabb`.

**Manuset är godkänt av Sanna 2026-12-27** (*"Manusen för 130–132 är godkända, bygg alla tre"*). Filmen byggs fram till en förhandsvisning utan röst, utan delgodkännanden. Rösten spelas in 28/12. Fråga före krediter, slutrendering, commit och uppladdning.

**Mina val, som Sanna inte har sagt något om:**
- **Tukanen och kapybaran är tagna från förslaget Sydamerika** (resa 13), med fåglarna som landar. Frågan stod i planen och är inte besvarad. Görs Brasilia, så stryks Sydamerika eller får två nya djur (myrsloken och tapiren är kvar).
- **Katedralen är med, som i planen.** Den är en kyrka, och i Tokyo (129) höll jag tempel utanför. Här är det formen som är saken: vita spetsar som en krona, och glas i blått, grönt och vitt. Vill Sanna hellre slippa en kyrka finns kongressens två vita skålar, en rättvänd och en upp och ner.
- **Fikapausens sjö: Sanna valde 28/12** en finare sjö med strand och vass, utan bågar, där kapybaran simmar (*"Här simmar kapybaran."*). Tidigare hoppade bron över sjön. Kapybaran syns och nämns alltså före stopp 4, där Malin sedan frågar *"Vem är det där?"* om ryggen i gräset.
- **Småfåglarna hoppar ner** på kapybaran från ett vasstrå. Inga fåglar flyger i resorna.
- **Tukanen äter en liten röd frukt**, inte en mango, som är för stor. Den kastar huvudet bakåt så att frukten rullar ner. Planens kast upp i luften är inte hur tukaner äter (faktakollen 27/12). Mangoträden står längs gatan vid vägen in.
- **Bron har inget namn i filmen.** Den heter efter en person, och namnet är svårt att säga.
- **De gula träden utan blad** är stadens färg i bilden men nämns inte. De blommar under torrtiden och mangon mognar under regntiden, så filmen visar inte en bestämd månad.
- **Bussen är framme vid katedralen**, samma som vid stopp 2 och i introts ikon, som planen säger.

**Mina val i bygget (27/12):**
- **Husen längs gatan är två våningar.** Flow ritade tre, så bottenvåningen är bortklippt och två dörrar är uppflyttade (`lager/klipp.py`). De vita pelarna mellan bågarna når marken.
- **Brons båge är höjd 1,6 gånger** mot Flows bild, så att den läses som ett hopp.
- **Kapybaran sitter.** Den ligger lågt bakom gräset med nosen ner, reser sig medan bussen kryper och gräset glider undan, och sitter sedan still med alla fyra tassarna synliga. Den går inte.
- **Fågeln är en enda bild** med ögat i kod, kopierad till två. De väntar på ett vasstrå. Den första hoppar ner på ryggen, flyttar sig bakåt och pickar. Den andra hoppar i en enda båge till huvudet, över den första och öronen.
- **En klunga savannträd döljer katedralen först**, så att bara spetsarna syns när Malin frågar. Den glider undan medan bussen kryper. Solens moln ligger till höger om spetsarna.
- **Ostbrödet ligger på ett vitt fat med blå rand** i fikapausen, i både teckningen och bilden, som i återblicken. Fatet läggs dit av `stopp/klipp-brasilia.py` (`pa_fat`).
- **I återblicken ligger vattnet under bron som en platt damm på marken.** Sjön är sedan 29/12 en yta i markens perspektiv (`lager/sjo-mark.py`), med fikasjöns gröna strand, sand, stenar, vass och tuva och den bortre husraden på andra sidan, och katedralen syns liten långt bort på sitt ord. Den växer sedan tills bussen är framme.
- **Tukanen** hoppar ut ur bladen i två hopp, tar en röd frukt på kvisten framför sig och kastar huvudet bakåt. Näbben är två halvor, och frukten rullar mellan dem.
- **Bron** är en båge och en brobana. Halva bågen ligger framför brobanan och halva bakom, åt växelvis håll. Vajrar, pelare och spegelbild ritas i kod.
- **Katedralen och bron har var sitt klipp till utsidan** (rad 14 och 21). Glaset tänds i blått, grönt och vitt på orden i rad 15.
- **Sjön, stranden och vägen** ritas i kod. Molnen är egna bilder som driver sakta.
- **Kapybarans pip är ett marsvin** (CC0), en nära släkting: det fanns ingen fri inspelning av en kapybara. **Tukanens rop är en riktig jättetukan** med licensen CC BY 4.0, så Fabrício Grigolin ska anges i YouTube-beskrivningen. Raden står i [`youtube.md`](youtube.md).
- **Bron heter `trebagsbron` i skripten**, eftersom `bron` redan är Köpenhamns.

**Ingen vit kant inne i djuren** (Sanna 27/12, *ingen vit kant alls*). Bara den tunna kritlinjen syns mellan delarna, och den vita kanten går runt hela djuret. Varje docka får en provbild i vila och i rörelsens två ytterlägen (`dockor/<djur>/prov.jpg`).

**Bilderna görs i Google Flow med `model: "Nano Banana 2.1"` utskrivet i varje jobb** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*), `max_credits: 0`, högst två jobb i kön åt gången.

**Förhandsvisningen utan röst: BYGGD OCH KONTROLLERAD** (28/12, ombyggd efter feedbacken). Filmen är `film/avsnitt-131-forhandsvisning-text.mp4`: 301,4 s (5 min 1 s) i halv upplösning, med Malins rader som text i bild. Den ligger på feedbacksidan som kort 131 med status `granska` (Sanna bad 27/12 kl. 21.38, via huvudsessionen, att få granska filmen utan röst). Efter inspelningen görs alla stegen nedan.

**Det här är kollat:** varje del i kontaktark, täta bilder runt frukten i näbben, fåglarnas hopp och pickande, kapybaran som reser sig och träden som glider undan från katedralen, sista mot första bilden i alla sex skarvar, `qa-film.sh` (tomt efter kolon, utom den svarta sekunden mellan slutet och outrot, som Paris, Köpenhamn och Tokyo också har) och `prompt.py --lista`.

**Det här är inte kollat:** ingen har lyssnat på ljudet, bara whisper har gått igenom djurljuden. Bilden är bara sedd i halv upplösning. Med den riktiga rösten flyttar sig alla tider, så de täta bilderna behöver göras om då. Miniatyren är inte gjord.

**Rösten:** den schemalagda körningen `130-132-malin-28-dec` (28/12 kl. 23.45) tar hand om tagningarna, som spelas in av `python3 produktion/youtube/inspelning-2026-12-28/alla.py kor`: `rost-1.txt` … `rost-5.txt` en gång var (1 995 tecken) till `produktion/ljud-original/roster/bussen-till-brasilia/tagning-1.mp3` … `tagning-5.mp3`. Spela inte in något för hand och **ändra inte `rost-*.txt`**. En omtagning kräver ett nytt ja från Sanna.

**Efter inspelningen, i den här ordningen (från repots rot):**
1. Dela: `for x in 1:1 2:2 3:3-fika 4:4 5:5; do python3 verktyg/dela-tagning.py produktion/ljud-original/roster/bussen-till-brasilia/tagning-${x%%:*}.mp3 avsnitt/131-bussen-till-brasilia/rost-${x#*:}.txt assets/ljud/roster/bussen-till-brasilia; done`. Läs varningarna, och lyssna av med whisper att varje fil säger sin rad.
2. `python3 avsnitt/131-bussen-till-brasilia/langder.py` ska skriva att alla rader är inspelade. Den ändrar `stopp/src/brasilia_rader.rs`.
3. Bygg (se nedan). Fikapausen blir en annan längd med den riktiga rösten: kör `rendera-brasilia.sh tider`. Stannar den på *"FIKA i … ska vara [x, y]"*, skriv de talen i `FIKA` i `stopp/src/brasilia_vag.rs`, bygg igen och kör `tider` igen.
4. Rendera introt och alla delar och sätt ihop, utan `snabb` och utan `text` (kommandona nedan) → `film/avsnitt-131-forhandsvisning.mp4`.
5. `bash verktyg/qa-film.sh` på filmen, täta bilder där rösten har flyttat något (frukten, bågarna, fåglarna, gäspningen), och kapitlen i [`youtube.md`](youtube.md).
6. Kortet: `python3 verktyg/feedback.py video 131 <filmen> --namn "131 Bussen till Brasilia"`. Nu får det ligga under Att granska.

**Bygget (nytt upplägg 27/12, för 130–132):** programmen heter `kresa-stopp-b` och `kresa-fika-b`, med bilderna i `stopp/media-b/`. De provstartades 20 av 20 gånger 27/12. Kommandona körs i `produktion/kritans-resa/nalle-flow/` om inget annat står.

- **Bilder:** `python3 produktion/kritans-resa/stopp/klipp-brasilia.py` (från roten) skriver till `stopp/media-b/`, aldrig till `stopp/media/`.
- **Bygg** bara med `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b` (från roten), efter en förvarning till 130 och 132. Filerna i `stopp/src` ska alltid gå att kompilera.
- **Introt** är en del som de andra: `… rendera-brasilia.sh [snabb] intro`. Det renderas bara när det står med, och skrivs till `film/intro-brasilia.mp4`. Till filmen med rösten: rendera om det utan `snabb`.
- **Delarna:** `bash ../../../verktyg/rendera-plats.sh bash rendera-brasilia.sh [snabb] [delar]`. `tider` i stället för delar skriver bara tiderna.
- **Ihop:** `bash ../../../verktyg/rendera-plats.sh bash satt-ihop-brasilia.sh` med rösten, eller `… satt-ihop-brasilia.sh text` med Malins rader som text i bild.
- **Titta på** kapybarans stopp, vattnet (palmer, udden under brons högra ände och stranden ska stå på mark) och skarven mellan vägen in och tukanen (inget får dyka upp, Tokyos fel 27/12).
- **Kortet före rösten:** `python3 verktyg/feedback.py video 131 <filmen> --namn "131 Bussen till Brasilia"` med `--status granska` (Sanna 27/12 kl. 21.38 vill granska det som finns, även utan röst; tidigare samma dag låg det som `pagar`).

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | klart 27/12: tukanen, kapybaran, fågeln, alla lager och fikapausens saker. Ligger i `lager/` och `dockor/`, och sedan 27/12 i `stopp/media-b/` | [`kontaktark.jpg`](kontaktark.jpg), [`bildlista.md`](bildlista.md) |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 61 av 61 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. **Lyssna på 06** *En tukan!* (whisper hör "Enter com"). Ingen har lyssnat på ljudet än. **Kvar:** `langder.py`, bygget, `FIKA` (båda talen, även sträckan) och förhandsvisningen med röst, när bilden är klar. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-brasilia/`, `rost-*.txt` |
| 5 · Ljud | klart 27/12 för förhandsvisningen: djurljuden, vattnet och mixen. Inga ord enligt whisper, **ingen har lyssnat** | [`ljud/README.md`](ljud/README.md), `produktion/kritans-resa/nalle-flow/ljud/bygg-brasilia.py` |
| 6 · Förhandsvisning | utan röst ombyggd 28/12, 301,4 s, kort 131 som `granska`. Med röst efter 28/12 | `film/avsnitt-131-forhandsvisning-text.mp4`, `stopp/src/brasilia*.rs`, `slut_brasilia.rs` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Brasilia (avsnitt 131) |
| **YouTube-titel (förslag)** | *Bussen till Brasilia \| Tukan och kapybara i Brasilien \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | kapybaran stor med en liten fågel med gul mage på huvudet, nallen i bussfönstret, *Brasilia* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan, och vägen längs sjön) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | tukanen, katedralen, bron, kapybaran |
| **Fikapausens saker (3)** | ostbrödet (hur det känns), fotbollen (vad många spelar), sjön (var kapybaran simmar) |
| **Stora ögonblicket** | kapybaran sitter alldeles still, och en liten fågel hoppar upp på ryggen. Och en på huvudet |
| **Kärna** | Den som sitter stilla får kompisar |
| **Barnet övar på** | fyra nya ord, stor och lätt, på ryggen och på huvudet, och att sitta still |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan den varma melodin, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:50 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** formerna. Allt staden har byggt är vitt och böjt: spetsar, bågar och skålar. Marken är röd, himlen stor och blå med vita moln, träden gula. Det är också den enda stadsresan där det stora ögonblicket är ett djur, och seriens lugnaste.

## Nytt mot 124

- **Båda sakerna ligger i mitten**, vid stopp 2 och 3, och djuren först och sist.
- **Bron kommer i tre delar** medan bussen kör längs vattnet: en båge, en till och en till.
- **Det stora ögonblicket är att ingenting händer.** Kapybaran sitter still, och det är därför fåglarna kommer.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker och ingen härmning. Stopp 4 klipper inte till utsidan, för kapybaran är liten och nära.

## Delarna i filmen

Skattade mot 124:s byggda tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, tukanen | 0:27 | 31 s |
| Stopp 2, katedralen | 0:58 | 30 s |
| Stopp 3, bron | 1:28 | 30 s |
| Fikapausen | 1:58 | 79 s |
| Stopp 4, kapybaran | 3:17 | 40 s |
| Återblick och hej då | 3:57 | 46 s |
| Prenumerera-kortet | 4:43 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Brasilien, **katedralen** poppar på ta-da:t med brickan *Brasilia*. Kritövergången i solgult. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en bred gata på röd jord under en stor blå himmel med vita moln. Låga vita hus med mjuka bågar, mangoträd med frukter längs gatan och två gula träd utan blad. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Brasilia.* | |
| samma bild | 01b *Brasilia är en stor stad i Brasilien!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Brasilia?* | svagt swoosh |
| bussen startar och husen glider förbi | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, inga vita spetsar och ingen sjö. Mangoträden glider förbi utan namn. Kiosken kommer först efter tukanen (Sanna 28/12: den ska inte stå bakom bussen i första bilden).

### Stopp 1, tukanen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: ett stort träd med täta mörkgröna blad och små röda frukter, vid en mur. **En stor orange näbb sticker ut ur bladen.** Bussen bromsar | – | |
| klipp: detalj på näbben, som står still | 05 *Oj, en stor, orange näbb! Vem är det där?* | |
| gisspaus 3 s: tukanen hoppar ut på en bar gren, i två hopp, vänd åt vänster. Svart kropp, vit haklapp | – | blad som prasslar (lågt) |
| tukanen poppar | 06 *En tukan!* | `pop`, tukanens läte |
| klipp: närbild. **Tukanen plockar en röd frukt med näbbens spets, kastar huvudet bakåt, och frukten rullar ner i gapet** | när frukten är nere: 07 *Tukanen kastar huvudet bakåt. Ner åker frukten!* | ett litet `pop` när frukten är nere, sedan `nalle-fniss-4` (−2,7) |
| klipp: halvbild på näbben från sidan. Tukanen vickar lätt på huvudet | 08 *Näbben är stor, men den är jättelätt.* | `nalle-ooo-2` (−16,3) |
| klipp: helbild. Tukanen nickar med hela näbben | 10 *Hej då, tukanen!* | tukanens läte, `nalle-hejda-1` (−6,3) |
| tut, trädet glider. Kiosken med ostbröden glider förbi, och kafékvinnan vinkar en gång | 11 *Vi åker vidare!* | `leksakstut-2` |

Tukanen hoppar men flyger inte. Frukten hålls i näbbens spets och rullar ner mellan näbbhalvorna, aldrig genom dem. Den kastas inte upp i luften: så gör tukaner inte. Nummer 09 är tomt, som i 124.

### Stopp 2, katedralen, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en öppen plats med röd jord och låga träd. **Vita spetsar böjer sig utåt över trädtopparna.** Bussen bromsar | – | |
| klipp: detalj på spetsarna, som står still | 12 *Hm … vita spetsar över träden! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, träden glider undan och hela bygget syns: vita böjda pelare som går ihop på mitten och öppnar sig upptill | – | bussen, lågt |
| katedralen poppar | 13 *En katedral!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: katedralen mot den stora himlen, bussen liten på gatan | 14 *Katedralen ser ut som en krona!* | |
| klipp: halvbild i bussen. **Solen kommer fram ur ett moln, och glaset mellan pelarna lyser i blått, grönt och vitt** | 0,6 s in: 15 *Mellan spetsarna är det glas. Blått, grönt och vitt!* | `nalle-ooo-2` (−16,3) före raden |
| klipp: helbild i bussen. Glaset glittrar till en gång | 16 *Hej då, katedralen!* | `pling` (lågt), `nalle-hejda-2` (−5,2) |
| tut, platsen glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Inga människor, inga statyer framför, inget kors och ingen text. Katedralen är en enkel vit form med färgat glas mellan pelarna.

### Stopp 3, bron, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: vägen går längs en stor, blank sjö. **En stor vit båge reser sig ur vattnet bakom några palmer.** Bussen bromsar in men stannar inte | – | |
| klipp: detalj på bågen, som står still | 18 *En stor, vit båge! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta, palmerna glider undan och en lång bro syns under bågen | – | bussen, lågt, vatten som kluckar |
| bron poppar | 19 *En bro!* | `pop`, `nalle-ooo-3` (−11,7) |
| samma bild. **Bussen kör längs vattnet, och bågarna kommer en i taget**: den första, en till åt andra hållet, och en till | när den tredje är inne: 20 *En båge, en till, och en till!* | |
| klipp till utsidan, helbild: hela bron över sjön, bussen liten på stranden. Bågarna går snett över bron, som tre hopp | 21 *Bron har tre bågar. De hoppar över vattnet!* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild i bussen. Bussen stannar till, solen blänker i sjön | 22 *Hej då, bron!* | `nalle-hejda-3` (−8,4) |
| tut, sjön glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Bron är tom, utan bilar. Ingen kapybara och inget gräs vid stranden syns här. Sjön nämns inte vid namn, den är fikapausens sak.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Brasilia, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen**, klunken först | – (ingen replik om mjölken, Sanna 30/12; rad 27 finns inspelad men sägs inte sedan 2/1) | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar ostbrödet: en liten rund bulle | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| brödet fylls i, gyllene | 30 *Ett ostbröd!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| en liten ångslinga stiger. Nallen luktar och slickar sig om munnen | 31 *Ostbrödet är varmt och mjukt.* | `nalle-nojd-2` (−18,2) |
| **lila rullgardin**, kritan ritar fotbollen: först den runda kanten, sedan femhörningen i mitten, sömmarna och de fem fälten längs kanten, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| fotbollen fylls i, vit och svart | 33 *En fotboll!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| bollen studsar lugnt en gång | 34 *Här spelar många fotboll.* | `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar sjön: stranden, vattnet, vassen med fyra kolvar, två stenar, en grästuva och kapybaran som ligger i vattnet, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| sjön fylls i | 36 *En sjö!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **kapybaran, som kritan ritade i sjön, börjar simma** lugnt åt vänster med vattenlinjen under munnen | 0,8 s in: 37 *Här simmar kapybaran.* | vattnet som kluckar (`klucka-1`), lågt |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Kapybaran simmar i sjön i pausen (Sanna 28/12). Fåglarna varken syns eller nämns. Ingen gul rullgardin.

### Stopp 4, kapybaran, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: sjöns strand med högt gräs och några vasstrån. **En brun, rund rygg syns i gräset.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på ryggen, som står still | 40 *Oj, en brun rygg i gräset! Vem är det där?* | |
| gisspaus 3 s, helbild: kapybaran reser sig sakta och sätter sig, vänd åt vänster, med tassarna framför sig | – | gräs som prasslar (lågt) |
| kapybaran poppar | 41 *En kapybara!* | `pop`, kapybarans pip, `nalle-wow-1` (−15,9) |
| klipp: halvbild. Kapybaran sitter alldeles still och blinkar sakta. **En liten fågel med gul mage hoppar ner från ett vasstrå och landar på ryggen** | 0,8 s in: 42 *Oj! En fågel på ryggen.* | `fagel-pip` |
| samma bild. **En fågel till hoppar upp på huvudet** | 0,8 s in: 43 *Och en på huvudet!* | `fagel-pip`, `nalle-fniss-4` (−2,7) efter raden |
| samma bild, 2 s utan ord. Kapybaran gäspar stort och långsamt. Fåglarna sitter kvar | – | melodin ensam |
| klipp: närbild på ryggen. Fågeln pickar i pälsen | 0,6 s in: 44 *Fåglarna plockar små kryp ur pälsen.* | |
| klipp: halvbild. Kapybaran blundar, nöjd, med båda fåglarna kvar | 45 *Kapybaran är allas kompis.* | `nalle-nojd-2` (−18,2) |
| klipp: helbild i bussen. Nallen ler | 46 *Hej då, kapybaran!* | kapybarans pip, `nalle-hejda-1` (−6,3) |
| tut, stranden glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Kapybaran sitter med alla fyra tassarna synliga, inget är gömt i gräset. Fåglarna står på pälsen, inte i den. Kapybaran sover inte: den blundar en stund, sittande, och är vaken när bussen åker.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden.

48 *Oj, vad mycket vi har sett!* · 49 *Tukanen.* · 50 *Katedralen.* · 51 *Bron.* · 52 *Kapybaran.* · 53 *Ostbrödet.* · 54 *Fotbollen.* · 55 *Och sjön.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar på den öppna platsen framför **katedralen**, samma som i introt. Glaset lyser | 56 *Nu är bussen framme, vid katedralen!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Tukanen i sitt träd, kapybaran med fåglarna, katedralen och bron långt bort. Tukanen nickar, kapybaran blinkar, en fågel piper och glaset glittrar | 60 *Hej då, Brasilia!* | tukanens läte, pip, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-brasilia/`. 61 rader, 1 944 tecken med taggarna (ca 1 368 utan), räknat som 126, och ungefär 99 s tal.

Lyssna särskilt på *Brasilia* (betoning på *si*), *kapybara* (betoning på *ba*), *tukan* (betoning på *kan*) och *katedral*.

## De sanna sakerna

Källkollade 2026-12-27 av en egen faktakoll (sidorna öppnade och lästa, om inget annat står).

| Rad | Påstående | Källa |
|---|---|---|
| 01b | Brasilia är en stor stad i Brasilien | Wikipedia: ca 3 miljoner invånare |
| 06 | tukanen (tocotukanen) finns inne i Brasilia | en studie i Brazilian Journal of Biology och Wikipedia. Hur ofta den ses i staden står inte i källorna |
| 07 | tukaner håller frukten i näbbens spets och kastar huvudet bakåt så att den åker ner | Encyclopedia.com om tukaner. Att kasta upp och fånga är beskrivet för en annan art, så raden och bilden är ändrade |
| 08 | näbben är stor men mycket lätt | Wikipedia om tukaner (ihålig, med tunna stag) |
| 13–15 | katedralen har 16 böjda pelare som liknar en krona, med glas i blått, grönt, vitt och brunt emellan | Google Arts & Culture, Wikipedia. Raden säger tre av färgerna |
| 19–21 | bron har tre bågar som går snett över brobanan, ritade efter en sten som studsar över vattnet | Wikipedia, Money Times |
| 31 | ostbrödet äts varmt och är mjukt och segt inuti | Wikipedia om pão de queijo (att det äts varmt står bara i sökträffar) |
| 34 | fotboll är den vanligaste sporten i Brasilien | allmänt känt, inte kollat mot en källa |
| 37, 41 | kapybaror bor längs sjöns stränder i Brasilia | Correio Braziliense 2023: på en fjärdedel av stranden |
| 42–44 | småfåglar sitter på kapybaror och plockar flugor och fästingar. Fågeln i bilden är en liten tyrann med gul mage | Wikipedia om arten, en studie i Papéis Avulsos de Zoologia. Ingen studie från just Brasilia |
| bilden | de gula träden blommar utan blad i juli–september, och mangon är mogen i november–januari | Jornal de Brasília, Correio Braziliense. Bilden blandar alltså två årstider, se Mina val |

## Att göra

1. **Sannas svar** på manuset och på katedralen.
2. **Bilder:** listan i [`bildlista.md`](bildlista.md). Prompterna skrivs efter 124:s.
3. **Bygget:** en ny `brasilia.rs` efter `paris.rs`. Fåglarna på kapybaran provas först som en kort bit.
4. **Röst**, efter ett ja om krediter.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar, och ingen närbild på nallen alls utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Kapybaran syns och nämns i fikapausens sjö före stopp 4, efter Sannas val 28/12. ⚠️ Katedralen syns i introt, vid stopp 2 och i slutet. ✅
- Tukanen och kapybaran har inte varit med i någon byggd resa. De står i förslaget Sydamerika (resa 13), som då ändras. ⚠️
- Fikapausens tre saker har glidit förbi utan namn: bröden i kiosken efter tukanen och sjön vid stopp 3. Fotbollen syns först i fikapausen (Sannas byte 28/12). ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger, ingen text på husen. ✅
- Malin efter handlingen: 07 när frukten är nere, 15 kommer 0,6 s in, 20 när den tredje bågen är inne, 42 och 43 kommer 0,8 s in. ✅
- Fötterna syns: kapybaran sitter med tassarna framför sig. ✅
- Räkningen stämmer med bilden: tre bågar syns när Malin säger tre. ✅
- Namnen: tukanen fyra gånger (06, 07, 10, 49), kapybaran fem (37, 41, 45, 46, 52), en mer än receptets fyra efter Sannas val 28/12. ⚠️
- I samma mix som Tokyo (129), som har en liten röd bro i fikapausen. Här är bron stor och vit och ett eget stopp. Ordet *bron* kommer i båda återblickarna.
- **I bild (27/12):** frukten hålls i näbbens spets och rullar mellan näbbhalvorna, aldrig genom dem. Fåglarnas fötter står på pälsen. Bågarna går över och bakom brobanan åt växelvis håll. Bron, palmerna och husen står på mark. Ingen kapybara och inget högt gräs syns vid stopp 3. Skarvarna är rena. ✅
- **Inte kollat:** hur det låter, och tiderna med den riktiga rösten.
