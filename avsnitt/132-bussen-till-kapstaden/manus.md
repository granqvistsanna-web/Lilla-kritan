# Avsnitt 132 – Bussen till Kapstaden

Åttonde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md) och [129 Bussen till Tokyo](../129-bussen-till-tokyo/manus.md): nallen åker buss genom Kapstaden och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"Kapstaden"*, på frågan Pretoria eller Kapstaden, och 2026-12-27: *"Skriv manusen för Washington, Brasilia och Kapstaden"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 21.

## LÄGE 2027-01-02

**Sannas tre anteckningar i städmixen rättade, ny förhandsvisning under Att granska:**
- 22:38 (2:51) *"name type of flower, be more specific"*: Malin säger *"En protea!"* (33) när blomman fylls i och *"Protean."* (54) i återblicken. Bara de två replikerna är nyinspelade (Eleven v4). *"Blomman är stor som en tallrik."* (34) är kvar.
- 24:11 (4:24) *"some glitches of bg"*: husraden räknade ut sin början efter kameran, så den bortre raden bytte plats ungefär varannan sekund. Nu är det två husrader med fast början och fast antal hus (`staden` i `slut_kapstaden.rs`).
- 24:13 (4:26) *"improve the integrated strand here"*: den lilla strandbilden är borta. Stranden är en del av platsen (`viken`): husraden tar slut, sanden drar in över trottoarens ändar och går ner till havet, två klippgrupper står på sanden med skugga, och pingvinen badar i vattenbrynet, samma pingvin och klippor som i fikapausen. Taffelberget står på land på andra sidan vattnet. När bussen rullat förbi simmar pingvinen en bit åt vänster, så att den syns hel bredvid bussen.

Klipporna klipps ur fikapausens strand av `klippor` i `stopp/klipp-kapstaden.py`. Tiderna och längden är som förut.

## LÄGE 2026-12-30

**Sannas två anteckningar rättade, ny förhandsvisning under Att granska:**
- *"polish contrast overall, such as flowers"*: varje lager har fått en egen färgkurva (`KONTRAST`, `SAND`, `blad` och `bakgrund` i `produktion/kritans-resa/stopp/klipp-kapstaden.py`): riktigt gröna blad, starkare rosa blommor, varmare sand, djupare hav och himmel, mörkare stenar och tydligare hus. Trottoaren är också mörkare. Originalen i `lager/` är orörda, och fikasakerna, de andra dockorna och det serien delar är som förut. Klippgrävlingen har fått varmare brun päls, eftersom den var lika grå som stenarna.
- *"the fyr moves oddly in coming in to view"*: fyren gled i en fjärdedel av markens fart och krympte från 1,72 till 1 medan kameran backade. Nu står den på marken: samma storlek hela tiden och samma fart som sanden. När bussen stannat syns bara den randiga kanten till höger, resten rullar in i gisspausen (`kryp` 440 i `kapstaden.rs`).
- Också med, samma som i 137: mjölkrepliken (27) är borta och fikapausen 1,5 s kortare, och nallen vänder sig från djuret mot fönstret i ett drag.

## LÄGE 2026-12-29, natten

**Förhandsvisning med Malins röst, 5.00, ligger under Att granska sedan natten till 29/12** (`film/avsnitt-132-forhandsvisning.mp4`, halv storlek). Malins röst är inlagd och de tre anteckningarna är åtgärdade: husen är större och står på två djup, blomman är en detaljerad protea, och den varma stenen är utbytt mot stranden med pingvinen (Malins inspelade repliker passar). Moln driver i himlen, och det bakas fläta i en kiosk med en person. Ingen människa har lyssnat eller tittat än. Den här raden gäller före äldre lägen nedan.

Nya fikasaker, godkända av Sanna 28/12: den flätade kakan, koeksister (30, 31, 53) i stället för skorpan; stranden är kvar, blomman ritas om. `rost-*.txt` är redan ändrade (1988 tecken) och gäller före äldre text i manuset, `langder.py` och koden.

## LÄGE 2026-12-28 (för en ny session)

**Ombyggd efter Sannas synpunkter 28/12** (0.55 husen, 2.54 blomman, 3.12 stenen) och de fyra kraven i `format/kritans-resa.md`. Förhandsvisningen med Malins rader som text: `film/avsnitt-132-forhandsvisning-text.mp4`. Nytt:
- **Staden:** `husraden` i `stopp/src/kapstaden.rs`, färgade hus framför högre vita hus, på en gata med kantsten. Den syns i första bilden, i vägen in, mellan pärlhönan och fyren, i kanten utifrån vid fyren, vid berget, i återblicken och i slutet.
- **Vägen in hoppar inte:** `ute_saker` och `stranden_ute` i `kapstaden_vag.rs` räknar ut var allt står utifrån, så att det är på samma plats i fönstret.
- **Kiosken** (`kiosken`) med kafémannen från 130 och kakan på fat. Den glider förbi framför staden mellan pärlhönan och fyren (`vagen(Fyr)`), inte bakom bussen i första bilden (Sanna 28/12: *"a bit distracting in this intro"*), och kommer igen i återblicken. Han vinkar en gång (`VINK`). Kräver `KVINNA=1`, som står i `rendera-kapstaden.sh`.
- **Fikapausen:** den flätade kakan (sirapen rinner, `knapr`), protean (`krans`) och stranden med pingvinen (`badar`, `pingvin`).
- **Kontrollerat 28/12 kl. 13.50** i täta bilder ur de färdiga delarna: vägen in (6 bilder/s), fikapausen, berget, återblicken och skarvarna mellan delarna.
- **Bilderna:** `lager/klipp.py protea strand pingvin kaka kiosk stad`, sedan `stopp/klipp-kapstaden.py --saker`.

**Röstjobbet kl. 23.45 behöver bara stegen här nedanför.** `rost-*.txt` och bilden säger samma sak: En flätad kaka (30, 31, 53), En strand och pingvinen (36, 37, 55).

**Efter inspelningen**, från `produktion/kritans-resa/nalle-flow/` om inget annat står:
1. Dela `produktion/ljud-original/roster/bussen-till-kapstaden/tagning-1…5.mp3` till `assets/ljud/roster/bussen-till-kapstaden/` (`verktyg/dela-tagning.py`), sedan `python3 avsnitt/132-bussen-till-kapstaden/langder.py` från repots rot.
2. Bygg, från repots rot: `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b` (aldrig `cargo` direkt, skriptet städar själv sina mellanfiler). Stannar fikan vid start skriver den ut talen till `FIKA` i `stopp/src/kapstaden_vag.rs`: lägg in dem och bygg en gång till.
3. `bash ../../../verktyg/rendera-plats.sh bash rendera-kapstaden.sh snabb [del …]` skriver nya tider och nalletabeller och renderar delarna (utan namn: alla sju). Introt ändras inte av rösten.
4. `bash ../../../verktyg/rendera-plats.sh bash satt-ihop-kapstaden.sh rost` → `film/avsnitt-132-forhandsvisning.mp4`, utan text och med full ljudnivå. Textversionen ligger kvar.

**Manuset är godkänt av Sanna 2026-12-27** (*"Manusen för 130–132 är godkända, bygg alla tre"*). Rösten är beställd: Sanna skrev 27/12 *"Spela in rösten för 130–132 också 28 dec"*, och de fem `rost-*.txt` ligger i inspelningskön (`produktion/youtube/inspelning-2026-12-28/alla.py`, 28/12 kl. 16.30, 1 995 tecken, en gång var). **`rost-*.txt` får inte ändras.** Omtagningar kräver ett nytt ja.

**Mina val, som Sanna inte har sagt något om:**
- **Klippgrävling** är ordet Malin säger. Djuret heter också klipphyrax. Klippgrävling låter som ett djur för ett barn och går att säga, men det är ingen grävling.
- **Pärlhönan sprätter i sanden**, i stället för planens tre som springer på rad. Gåsens ungar går på rad i Washington (130), som ligger i samma mix.
- **Fyren har inget namn i filmen.** Den är ritad efter den rödvita fyren vid stranden i Kapstaden.
- **Berget syns inte före stopp 4**, inte heller från utsidan. Vägen in och de tre första stoppen är tagna nära och lågt, med havet bakom. Det är samma lösning som tornet i 124.
- **Molnet har fått två rader:** det kryper över kanten (44) och lägger sig som en duk (45).
- **Bussen är framme vid Taffelberget**, samma berg som vid stopp 4 och i introts ikon, som planen säger. Molnduken ligger kvar.
- **Klippgrävlingen vänder sig inte om mot solen.** 2D-figurerna vänds aldrig runt. Den sträcker på sig med nosen upp och lägger sig platt.
- **Bollen (stenen som är ett djur) är spegelvänd** jämfört med arket, så att den tittar åt samma håll som djuret den blir.
- **Stenarna är svalare grå än Flow gjorde dem**, så att den bruna klippgrävlingen skiljer sig från dem. Sedan 30/12 är pälsen också varmare i filmen (`PALS` i `klipp-kapstaden.py`), dockans former är orörda.
- **Blomman heter protea** i det som sägs sedan 2/1 (Sanna i städmixen, 22:38: *"name type of flower, be more specific"*). Betoningen ligger på *te*: pro-TE-a. Rad 34 säger *blomman*, så att barnet vet vad en protea är.
- **Slutet har ett enda berg.** Det glider in bakom återblickens saker, får sin gula kontur på ordet och är samma berg som bussen står vid på slutet. Ett eget berg i återblicken gav två berg i bild.
- **Busken är borttagen i hej då-bilden.** Den stod som en rosa buske bakom pärlhönan.
- **Segelbåten glider förbi bakom fyren** medan Malin frågar om ränderna, samma båt som i klippet utifrån. Utan den stod bilden still i 3,3 s.
- **Dynerna saknar skugga** och går mjukt över i sanden. Med skugga såg de ut att sväva.
- **En hel rad små hus vid bergets fot** i klippet utifrån, på en gata, så att berget står på land och ser jättestort ut.
- **Bergets ikon på introts jordglob är 15 % smalare** än i filmen, så att den får plats. Skylten med namnet sitter med luft ovanför, som i Washington.
- **Pingvinen kommer upp ur vattnet mellan stenarna**, guppar och stänker med vingen. Den går aldrig genom en sten. Dockan har tre delar (kropp, huvud, vinge), ögat ritas i koden.
- **Berget syns inte bakom staden i första bilden**, eftersom det är gåtan vid stopp 4.

**Inget flyter på vattnet** (Sanna 27/12 om 127): husen, buskarna, fyren, stenarna och berget står på sand med strandkant och skugga, aldrig framför havet så att de ser ut att stå i det. **Mat som står framme ligger på ett fat**, också den flätade kakan i kiosken och i fikapausen. Fatet är ritat i själva bilden (`pa_fat` i `stopp/klipp-kapstaden.py`, `--saker` gör om bara fikans saker, kiosken och staden), så att kritans teckning får samma form.

**Ingen vit kant inne i djuren** (Sanna 27/12, *ingen vit kant alls*). Bara den tunna kritlinjen syns mellan delarna, och den vita kanten går runt hela djuret. Varje docka får en provbild i vila och i rörelsens två ytterlägen (`dockor/<djur>/prov.jpg`).

**Bilderna görs i Google Flow med `model: "Nano Banana 2.1"` utskrivet i varje jobb** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*), `max_credits: 0`, högst två jobb i kön åt gången.

**130–132 har egna program**, `kresa-stopp-b` och `kresa-fika-b`, med bildmappen `produktion/kritans-resa/stopp/media-b/`, eftersom programmen kraschar över ca 2,0 GB. Introt är `kresa-intro`, samma för alla. Kapstadens 83 bilder (77 MB avkodade) ligger där som riktiga filer (`stopp/klipp-kapstaden.py`). Lånade bilder, länkade dit av `media-b.sh`: `buss-fonster-ny.png`, `ryggsack-brun.png`, `krita-rod-tunn.png`. Raderna i `lib.rs`, `main.rs`, fikans `main.rs`, introts `lib.rs` och `bygg-gard.py` är inlagda 27/12 (`koppla-in.py --ur` tar ut dem om bygget stannar på 132). Rör inte `include_media_dir!` i `lib.rs` eller `[features]`/`[[bin]]` i `Cargo.toml`.

**Skarven mellan vägen in och pärlhönan** är rättad i förväg: `parlans` i `kapstaden_vag.rs` ritar hela pärlhönans landskap, men bara för namnet `landskapet`. Utsidan och närlagret kallar samma funktion med sina egna bilder. Alla fem skarvar är kollade i de renderade delarna 27/12: sista bilden i varje del är samma som första i nästa.

**Kortet 132 på feedbacksidan står som `granska` sedan 27/12 kl. 21.39**, med filmen utan röst (bytt kl. 22.20 till den med fat under skorpan): Sanna ville granska 130–132 redan nu (*"send up what you got to the feedback page for me to review"*, via huvudsessionen). En ny film på samma kort: `python3 verktyg/feedback.py video 132 <filmen> --namn "132 Bussen till Kapstaden" --status granska`. Läs hennes synpunkter på kortet innan rösten läggs in.

**Frågor till Sanna:** inga just nu. Rösten är besvarad 27/12, se överst.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | alla lager, båda dockorna och fikans saker klara och urklippta 27/12, med kritans streck, och kollade i rörelse. Miniatyren återstår | [`bildlista.md`](bildlista.md), [`kontaktark.jpg`](kontaktark.jpg) |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | **inspelad, delad och kontrollerad 28/12:** 61 av 61 repliker, −3 dBFS, jämförda ord för ord med whisper och varje snitt mätt mot originaltagningen. *"Mm!"* låg i raden före (*"Ja, vad kul!"*) och är flyttat till rätt rad. 53 *Kakan.* var delad mitt i ordet, rättat. Ingen har lyssnat på ljudet än. **Kvar:** `langder.py`, bygget, `FIKA` (båda talen, även sträckan) och förhandsvisningen med röst, när bilden är klar. Omtagningar kräver ett nytt ja | `assets/ljud/roster/bussen-till-kapstaden/`, `rost-*.txt` |
| 5 · Ljud | effekterna klara ur vårt eget bibliotek. **Pärlhönans läte är tills vidare vår egen höna**, lite ljusare: Openverse släpper bara igenom tio sökningar per dygn och öppnar igen 28/12 ca 7.30. Ingen har lyssnat | [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | utan röst klar 27/12, QA ren, hos Sanna för granskning | [`film/avsnitt-132-forhandsvisning-text.mp4`](film/avsnitt-132-forhandsvisning-text.mp4) |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Kapstaden (avsnitt 132) |
| **YouTube-titel (förslag)** | *Bussen till Kapstaden \| Pärlhöna, fyr och Taffelberget i Sydafrika \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | klippgrävlingen stor på sin sten, nallen i bussfönstret, *Kapstaden* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på strandvägen, och berget) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | pärlhönan, fyren, klippgrävlingen, Taffelberget |
| **Fikapausens saker (3)** | den flätade kakan (koeksister, maten), den stora blomman (kungsprotean), stranden med de runda stenarna där pingvinen badar |
| **Stora ögonblicket** | ett jättestort berg, platt som ett bord. Ett vitt moln kryper över kanten och lägger sig som en duk |
| **Kärna** | Vädret kan klä på ett berg |
| **Barnet övar på** | fyra nya ord, prickig och randig, platt, och söt och klibbig |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan savannens melodi A, se `assets/ljud/musik/kritans-resa/README.md` (Sanna 2026-12-29: den som passar platsen bäst) |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** vädret gör något. Ingen i bilden rör sig vid det stora ögonblicket, det är molnet som kommer. Färgerna är turkost hav, vit sand, grå runda stenar, grågröna buskar med stora rosa blommor, låga hus i glada färger och ljus himmel. Det är också den enda stadsresan vid havet.

## Nytt mot 124

- **En sten som tittar.** Klippgrävlingen ligger som en sten bland stenarna tills den öppnar ett öga.
- **Det stora ögonblicket är ett moln.** Berget står still, och bilden är raka klipp mellan stillbilder, ingen åkning.
- **Mönster i tre stopp:** prickar på pärlhönan, ränder på fyren, och en alldeles rak kant på berget.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: två stopp är saker, ingen härmning, och stopp 4 klipper till utsidan mitt i stoppet.

## Delarna i filmen

Skattade mot 124:s byggda tider, med replikernas längd räknad ur stavelserna. Räknas om med `langder.py` när scenerna byggs.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 17 s |
| Stopp 1, pärlhönan | 0:27 | 30 s |
| Stopp 2, fyren | 0:57 | 31 s |
| Stopp 3, klippgrävlingen | 1:28 | 32 s |
| Fikapausen | 2:00 | 79 s |
| Stopp 4, Taffelberget | 3:19 | 42 s |
| Återblick och hej då | 4:01 | 46 s |
| Prenumerera-kortet | 4:47 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 124:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Sydafrika, **det platta berget** poppar på ta-da:t med brickan *Kapstaden*. Kritövergången i turkos. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild, tagen lågt från landsidan: en strandväg med vit sand, turkost hav bakom, **staden: en hel rad låga hus i glada färger på en gata, högre vita hus bakom** och grågröna buskar med stora rosa blommor. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2`, vågor (lågt) |
| vägen syns helt | 01 *Titta! Bussen har kommit till Kapstaden.* | |
| samma bild | 01b *Kapstaden är en stor stad i Sydafrika!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Kapstaden?* | svagt swoosh |
| bussen startar | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, ingen fyr och inget berg: himlen ovanför hustaken är tom. Blommorna glider förbi utan namn.

### Stopp 1, pärlhönan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: sand och låga gröna buskar med rosa blommor, havet bakom. **En rund, mörk rygg med vita prickar sticker upp bakom en buske.** Bussen bromsar | – | |
| klipp: detalj på den prickiga ryggen | 05 *Oj, en prickig rygg! Vem är det där?* | |
| gisspaus 3 s: pärlhönan springer fram ur busken åt vänster, med små snabba steg, och stannar. Litet blått huvud, rund kropp | – | pärlhönans läte (lågt) |
| pärlhönan poppar | 06 *En pärlhöna!* | `pop`, pärlhönans läte |
| klipp: halvbild. **Pärlhönan sprätter i sanden med ena foten, och med den andra**, och pickar. Sanden stänker | 0,6 s in: 07 *Pärlhönan sprätter i sanden.* | krafs, sedan `nalle-fniss-4` (−2,7) |
| klipp: närbild på fjädrarna. Vita prickar på rad över hela kroppen | 08 *Prickarna ser ut som små pärlor!* | `nalle-ooo-2` (−16,3) |
| klipp: helbild. Två pärlhönor till springer förbi bakom busken. Pärlhönan tittar upp | 10 *Hej då, pärlhönan!* | pärlhönans läte, `nalle-hejda-1` (−6,3) |
| tut, buskarna glider. Sedan staden, och en kiosk där kafémannen säljer den flätade kakan, på ett fat på disken. Han vinkar en gång | 11 *Vi åker vidare!* | `leksakstut-2` |

Pärlhönan springer men flyger inte. Blommorna i buskarna är stora och rosa och nämns inte, de är fikapausens sak. Nummer 09 är tomt, som i 124.

### Stopp 2, fyren, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en sanddyn med strandgräs, havet bakom. **En kant med röda och vita ränder syns längst till höger i fönstret.** Bussen bromsar | – | vågor (lågt) |
| klipp: detalj på ränderna, som står still | 12 *Hm … röda och vita ränder! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, och hela fyren kommer in från höger tillsammans med stranden, i samma fart och samma storlek hela tiden | – | bussen, lågt |
| fyren poppar | 13 *En fyr!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: närbild på lyktan högst upp. **Solen blänker till i glaset** | 0,6 s in: 14 *Högst upp sitter en stor lampa.* | `pling` (lågt) |
| klipp till utsidan, helbild: fyren vid havet, bussen liten på vägen. Långt ute på vattnet glider en liten båt | 15 *Fyren lyser för båtarna när det är mörkt.* | `nalle-ooo-2` (−16,3) före raden |
| klipp: helbild i bussen. En våg rullar in mot stranden nedanför fyren | 16 *Hej då, fyren!* | en våg, `nalle-hejda-2` (−5,2) |
| tut, dynen glider | 17 *Bussen rullar igen!* | `leksakstut-2` |

Utsidans bild är tagen från landsidan med havet bakom fyren, så berget syns inte. Båten är en liten enkel form utan människor och utan flagga. Fyrens ränder går snett, som på den riktiga.

### Stopp 3, klippgrävlingen, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en hög med stora, runda, grå stenar vid stranden, i sol. **Mitt bland dem ligger en rund, brun sten.** Bussen bromsar | – | |
| klipp: detalj på den bruna stenen. **Stenen öppnar ett öga** | 0,6 s in: 18 *Oj, stenen tittar! Vem är det där?* | |
| gisspaus 3 s: stenen lyfter på huvudet. Två små runda öron, en trubbig nos. Den reser sig på korta ben, vänd åt vänster | – | ett litet mjukt pip |
| klippgrävlingen poppar | 19 *En klippgrävling!* | `pop`, pipet |
| klipp: halvbild. **Klippgrävlingen sträcker på sig, vänder ryggen mot solen och lägger sig platt på stenen**, med tassarna rakt ut | 0,6 s in: 20 *Klippgrävlingen värmer sig i solen.* | `nalle-nojd-2` (−18,2) |
| klipp: närbild på ansiktet. Den blinkar sakta | 21 *Den är släkt med elefanten!* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild. Klippgrävlingen ligger kvar och vickar på ett öra | 22 *Hej då, klippgrävlingen!* | pipet, `nalle-hejda-3` (−8,4) |
| tut, stenarna glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Klippgrävlingen ligger på stenen, inte i den, och tassarna syns hela tiden. Den är ungefär så stor som en kanin, med rund kropp och ingen svans.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Kapstaden, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen dricker ur muggen** | – (rad 27 togs bort 30/12) | `slurp-5` på klunken, `nalle-mums-1` (−12,7) 1,75 s senare |
| **turkos rullgardin**, kritan ritar kakan på sitt fat: en tjock fläta med tydliga varv | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| kakan fylls i, gyllenbrun och blank | 30 *En flätad kaka!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| sirapen rinner sakta över kakan och droppar ner på fatet. Nallen fnissar | när den första droppen faller: 31 *Kakan är söt och klibbig.* | `deg-kladd-2` när sirapen rinner, `droppar-1` när den droppar (lågt), `nalle-fniss-4` (−2,7) |
| **lila rullgardin**, kritan ritar blomman: den stora blomman (protean) med spetsiga blad i en krans, en rund mitt, stjälk och blad, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| blomman fylls i, rosa | 33 *En protea!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| blomman öppnar sig: nya spetsiga blad kommer fram mellan de gamla | 34 *Blomman är stor som en tallrik.* | `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar stranden: stora runda stenar på båda sidor, havet med vågor, och sanden, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| stranden fylls i | 36 *En strand!* | `pling`, `pop`, `nalle-aaa-3` (−7,7), vågor (lågt) |
| **pingvinen kommer upp ur vattnet**, guppar och stänker med vingen | 37 *Här badar pingvinen.* | `plask` (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Berget och molnet varken syns eller nämns i pausen. Ingen gul rullgardin.

### Stopp 4, Taffelberget, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: vita hus med platta tak, tätt. **Högt över hustaken går en alldeles rak, lång kant tvärs över hela rutan.** Bussen bromsar. Nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på kanten mot himlen, som står still | 40 *Oj, en lång, rak kant! Vad är det där?* | |
| gisspaus 3 s, helbild: bussen rullar sakta och stannar. Husen tar slut, och under kanten syns en hög, grå bergvägg | – | bussen, lågt |
| berget poppar | 41 *Ett berg!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: ett jättestort berg, platt på toppen. Staden och bussen små nedanför | 42 *Det heter Taffelberget.* | |
| samma bild | 43 *Berget är platt som ett bord!* | `nalle-fniss-4` (−2,7) efter raden |
| samma bild. **Ett vitt moln kommer över kanten bakifrån och börjar rinna ner längs sidan** | 1,0 s in: 44 *Oj! Ett moln kryper över kanten.* | ett mjukt sus (`sus`, lågt) |
| samma bild, 2 s utan ord. Molnet rinner sakta, ca 4 s i allt, och stannar halvvägs ner | – | melodin ensam |
| samma bild. Molnet ligger över hela toppen och hänger ner över kanten | 45 *Molnet lägger sig som en duk på bordet.* | `nalle-wow-2` (−8,6) efter raden |
| klipp: helbild i bussen. Berget med sin duk i rutan, nallen ler | 46 *Hej då, Taffelberget!* | `nalle-hejda-1` (−6,3) |
| tut, husen glider | 47 *Snart är vi framme!* | `leksakstut-2` |

Berget står still. Molnet rör sig framför bergväggen och aldrig genom den. Himlen runt om är klar, så att duken syns tydligt.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden. Berget kommer sist av stoppen och syns inte bakom de andra.

48 *Oj, vad mycket vi har sett!* · 49 *Pärlhönan.* · 50 *Fyren.* · 51 *Klippgrävlingen.* · 52 *Taffelberget.* · 53 *Kakan.* · 54 *Protean.* · 55 *Och stranden.*

Staden går längs vägen, ljusare i diset än djuren. Kakan ligger på disken i kiosken hos kafépersonen. Vid stranden tar husraden slut: sanden går ner till havet mellan två klippgrupper, och pingvinen badar i vattenbrynet.

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar vid stranden med **det platta berget** bakom, samma berg som i introt. Molnduken ligger kvar | 56 *Nu är bussen framme, vid Taffelberget!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Pärlhönan i sanden, klippgrävlingen på sin sten, fyren och berget med duken. Pärlhönan sprätter, klippgrävlingen lyfter huvudet, och det blänker i fyrens lykta | 60 *Hej då, Kapstaden!* | pärlhönans läte, pipet, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-kapstaden/`. 60 rader (rad 27 togs bort 30/12, filen ligger kvar oanvänd).

Lyssna särskilt på *Kapstaden* (betoning på *Kap*), *Taffelberget* (betoning på *Taf*), *klippgrävling* (ett långt ord, ska inte hackas) och *pärlhöna*.

## De sanna sakerna

Källkollade 2026-12-27 av en egen faktakoll (sidorna öppnade och lästa, om inget annat står).

| Rad | Påstående | Källa |
|---|---|---|
| 01b | Kapstaden är en stor stad i Sydafrika | Wikipedia: ca 4,8 miljoner invånare, och en av landets tre huvudstäder |
| 06–08 | pärlhönan är mörk med vita prickar, sprätter i marken, springer hellre än den flyger och ses i Kapstadens förorter | Wikipedia, Sydafrikas institut för biologisk mångfald (SANBI). Att namnet kommer av prickarna är inte belagt på svenska, och raden säger bara att de ser ut som pärlor |
| 12–15 | fyren i Kapstaden är ett fyrkantigt torn med sneda röda och vita ränder och är fortfarande i bruk | Lighthouse Digest, Wikipedia |
| 19, 20 | klippgrävlingen bor bland stenar på berget och vid kusten och solar sig. *Klippgrävling* och *klipphyrax* är båda svenska namn | svenska Wikipedia, Smithsonians zoo, Wikipedia |
| 21 | dess närmaste nu levande släktingar är elefanter och sjökor | Smithsonians zoo |
| 30, 31 | koeksister är en flätad, friterad kaka som doppas i kall sirap: söt och klibbig | Wikipedia om koeksister (läst 28/12) |
| 33, 34 | landets blomma (kungsprotean, en protea) växer runt Kapstaden och blir upp till 30 cm bred | Wikipedia |
| 37 | pingviner lever sedan 1982 på Boulders Beach i Kapstaden, bland stora granitstenar | Wikipedia om Boulders Beach (läst 28/12; att de badar just där står inte på sidan, men pingviner simmar) |
| 41–45 | berget heter Taffelberget på svenska, är platt upptill, och molnet över kanten kallas duken | svenska Wikipedia, Wikipedia |

## Att göra

1. ✅ Sannas svar på manuset (27/12). Klippgrävling står.
2. **Bilder:** listan och prompterna i [`bildlista.md`](bildlista.md).
3. **Bygget:** en ny `kapstaden.rs` efter `paris.rs`. Molnet över kanten provas först som en kort bit, för hela resan hänger på det.
4. **Röst:** i inspelningskön 28/12 kl. 16.30. Sedan delas tagningarna, `langder.py` mäter de riktiga längderna och filmen renderas om med dem.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar, och ingen närbild på nallen alls utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan och utan replik, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Berget avslöjas inte före stopp 4, inte heller från utsidan. Det syns i introt, vid stopp 4 och i slutet. ✅
- Pärlhönan och klippgrävlingen har inte varit med i någon tidigare resa eller något tidigare förslag. Sälarna (106) är tagna och hålls utanför. Pingvinen (119) är med i fikapausen sedan 28/12, efter Sannas punkt om stenen. De färgade husen är låga med platta tak och böjda gavlar, inte Köpenhamns höga. ✅
- Fikapausens tre saker har glidit förbi utan namn: kakan i kiosken mellan pärlhönan och fyren, blommorna i pärlhönans buskar, stranden. ✅
- Inga människor utom kafépersonen i kiosken (krav 2, Sanna 28/12), inga flaggor, inga bilar, inga fåglar som flyger, ingen text på husen. ✅
- Malin efter handlingen: 07, 14, 18 och 20 kommer 0,6 s in, 31 när droppen faller, 44 en sekund in i molnet. ✅
- Namnen: klippgrävlingen fyra gånger (19, 20, 22, 51), Taffelberget fyra (42, 46, 52, 56). ✅
- I samma mix som Washington (130): där går gåsens ungar på rad, så pärlhönorna gör det inte här.
- Inget går genom något, kollat på täta bilder (6 per sekund): pärlhönan ut ur busken och när den sprätter, de två som springer förbi, klippgrävlingen när den reser sig och lägger sig, pingvinen i vattnet mellan stenarna, och molnet över bergkanten (3 per sekund). ✅
- Molnet rinner i ca 4 s, stannar en bit ner på bergväggen och ligger kvar i slutet. Berget står still hela tiden. ✅
- Skarvarna: sista bilden i varje del bredvid första i nästa, alla fem lika. ✅
- **Inte kollat:** ingen har lyssnat på ljudet, bara mätt det. Pärlhönans läte är tills vidare vår egen höna. Delarna är renderade i halv storlek. Bildernas längd räknas om när Malins röst finns.
