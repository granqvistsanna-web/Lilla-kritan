# Avsnitt 132 – Bussen till Kapstaden

Åttonde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md) och [129 Bussen till Tokyo](../129-bussen-till-tokyo/manus.md): nallen åker buss genom Kapstaden och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"Kapstaden"*, på frågan Pretoria eller Kapstaden, och 2026-12-27: *"Skriv manusen för Washington, Brasilia och Kapstaden"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 21.

## LÄGE 2026-12-27 (för en ny session)

**FÖRHANDSVISNINGEN UTAN RÖST ÄR INTE BYGGD OCH KONTROLLERAD ÄN** (27/12 kl. 19.20: inkopplad, första bygget står i kön). Så länge den här raden står kvar: dela bara Malins tagningar, bygg inte filmen.

**Efter inspelningen**, från `produktion/kritans-resa/nalle-flow/` om inget annat står:
1. Dela `produktion/ljud-original/roster/bussen-till-kapstaden/tagning-1…5.mp3` till `assets/ljud/roster/bussen-till-kapstaden/` (`verktyg/dela-tagning.py`), sedan `python3 avsnitt/132-bussen-till-kapstaden/langder.py` från repots rot.
2. Bygg, från repots rot: `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b` (aldrig `cargo` direkt). Stannar fikan vid start skriver den ut talen till `FIKA` i `stopp/src/kapstaden_vag.rs`: lägg in dem och bygg en gång till.
3. `bash ../../../verktyg/rendera-plats.sh bash rendera-kapstaden.sh snabb [del …]` skriver nya tider och nalletabeller och renderar delarna (utan namn: alla sju). Introt ändras inte av rösten.
4. `bash ../../../verktyg/rendera-plats.sh bash satt-ihop-kapstaden.sh rost` → `film/avsnitt-132-forhandsvisning.mp4`, utan text och med full ljudnivå. Textversionen ligger kvar.

**Manuset är godkänt av Sanna 2026-12-27** (*"Manusen för 130–132 är godkända, bygg alla tre"*). Bygget pågår: bilder, dockor, ljud och kod görs fram till en förhandsvisning med Malins rader som text. Rösten är beställd: Sanna skrev 27/12 *"Spela in rösten för 130–132 också 28 dec"*, och de fem `rost-*.txt` ligger i inspelningskön (`produktion/youtube/inspelning-2026-12-28/alla.py`, 28/12 kl. 16.30, 1 995 tecken, en gång var). **`rost-*.txt` får inte ändras.** Omtagningar kräver ett nytt ja.

**Mina val, som Sanna inte har sagt något om:**
- **Klippgrävling** är ordet Malin säger. Djuret heter också klipphyrax. Klippgrävling låter som ett djur för ett barn och går att säga, men det är ingen grävling.
- **Pärlhönan sprätter i sanden**, i stället för planens tre som springer på rad. Gåsens ungar går på rad i Washington (130), som ligger i samma mix.
- **Fyren har inget namn i filmen.** Den är ritad efter den rödvita fyren vid stranden i Kapstaden.
- **Berget syns inte före stopp 4**, inte heller från utsidan. Vägen in och de tre första stoppen är tagna nära och lågt, med havet bakom. Det är samma lösning som tornet i 124.
- **Molnet har fått två rader:** det kryper över kanten (44) och lägger sig som en duk (45).
- **Bussen är framme vid Taffelberget**, samma berg som vid stopp 4 och i introts ikon, som planen säger. Molnduken ligger kvar.
- **Klippgrävlingen vänder sig inte om mot solen.** 2D-figurerna vänds aldrig runt. Den sträcker på sig med nosen upp och lägger sig platt.
- **Bollen (stenen som är ett djur) är spegelvänd** jämfört med arket, så att den tittar åt samma håll som djuret den blir.
- **Stenarna är svalare grå än Flow gjorde dem**, också den varma stenen i fikan, så att den bruna klippgrävlingen skiljer sig från dem.
- **Solen i fikan har åtta strålar**, så att kritan hinner rita alla.
- **Blomman har inget namn.** Det är Sydafrikas stora rosa blomma (protean), men ordet säger inte ett barn något.

**Inget flyter på vattnet** (Sanna 27/12 om 127): husen, buskarna, fyren, stenarna och berget står på sand med strandkant och skugga, aldrig framför havet så att de ser ut att stå i det. **Mat som står framme ligger på ett fat**, också skorpan i återblicken.

**Ingen vit kant inne i djuren** (Sanna 27/12, *ingen vit kant alls*). Bara den tunna kritlinjen syns mellan delarna, och den vita kanten går runt hela djuret. Varje docka får en provbild i vila och i rörelsens två ytterlägen (`dockor/<djur>/prov.jpg`).

**Bilderna görs i Google Flow med `model: "Nano Banana 2.1"` utskrivet i varje jobb** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*), `max_credits: 0`, högst två jobb i kön åt gången.

**130–132 har egna program**, `kresa-stopp-b` och `kresa-fika-b`, med bildmappen `produktion/kritans-resa/stopp/media-b/`, eftersom programmen kraschar över ca 2,0 GB. Introt är `kresa-intro`, samma för alla. Kapstadens 83 bilder (77 MB avkodade) ligger där som riktiga filer (`stopp/klipp-kapstaden.py`). Lånade bilder, länkade dit av `media-b.sh`: `buss-fonster-ny.png`, `ryggsack-brun.png`, `krita-rod-tunn.png`. Raderna i `lib.rs`, `main.rs`, fikans `main.rs`, introts `lib.rs` och `bygg-gard.py` är inlagda 27/12 (`koppla-in.py --ur` tar ut dem om bygget stannar på 132). Rör inte `include_media_dir!` i `lib.rs` eller `[features]`/`[[bin]]` i `Cargo.toml`.

**Skarven mellan vägen in och pärlhönan** är rättad i förväg: `parlans` i `kapstaden_vag.rs` ritar hela pärlhönans landskap, men bara för namnet `landskapet`. Utsidan och närlagret kallar samma funktion med sina egna bilder. Inget av detta är byggt eller renderat än.

**Kortet 132 på feedbacksidan står som `pagar` tills Malins röst är inlagd** (Sanna 27/12: *"behöver malin lines first"*, via huvudsessionen). När förhandsvisningen med text läggs dit: `python3 verktyg/feedback.py video 132 <filmen> --namn "132 Bussen till Kapstaden" --status pagar`. Den blir `granska` först när rösten från 28/12 ligger i filmen.

**Frågor till Sanna:** inga just nu. Rösten är besvarad 27/12, se överst.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | alla lager, båda dockorna och fikans saker klara och urklippta 27/12, med kritans streck. Bara tittade på som stillbilder, inte i rörelse. Kartans väg och miniatyren återstår | [`bildlista.md`](bildlista.md), [`kontaktark.jpg`](kontaktark.jpg) |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | i inspelningskön 28/12 | `rost-*.txt` |
| 5 · Ljud | effekterna klara ur vårt eget bibliotek. **Pärlhönans läte är tills vidare vår egen höna**, lite ljusare: Openverse släpper bara igenom tio sökningar per dygn och öppnar igen 28/12 ca 7.30. Ingen har lyssnat | [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | inte börjat. Byggs i fframes som 124 | |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Kapstaden (avsnitt 132) |
| **YouTube-titel (förslag)** | *Bussen till Kapstaden \| Pärlhöna, fyr och Taffelberget i Sydafrika \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | klippgrävlingen stor på sin sten, nallen i bussfönstret, *Kapstaden* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på strandvägen, och berget) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | pärlhönan, fyren, klippgrävlingen, Taffelberget |
| **Fikapausens saker (3)** | skorpan (hur det känns), blomman (vad som växer), den varma stenen (var djuren är) |
| **Stora ögonblicket** | ett jättestort berg, platt som ett bord. Ett vitt moln kryper över kanten och lägger sig som en duk |
| **Kärna** | Vädret kan klä på ett berg |
| **Barnet övar på** | fyra nya ord, prickig och randig, platt, och hård och knaprig |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan savannens melodi |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 (se Delarna) |

**Det som skiljer den från de andra:** vädret gör något. Ingen i bilden rör sig vid det stora ögonblicket, det är molnet som kommer. Färgerna är turkost hav, vit sand, grå runda stenar, grågröna buskar med stora rosa blommor, vita hus och ljus himmel. Det är också den enda stadsresan vid havet.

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
| utsidan, helbild, tagen lågt från landsidan: en strandväg med vit sand, turkost hav bakom, låga vita hus och grågröna buskar med stora rosa blommor. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2`, vågor (lågt) |
| vägen syns helt | 01 *Titta! Bussen har kommit till Kapstaden.* | |
| samma bild | 01b *Kapstaden är en stor stad i Sydafrika!* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret | 03 *Vad finns det i Kapstaden?* | svagt swoosh |
| bussen startar. I ett husfönster står ett fat med skorpor | 04 *Nu åker vi!* | `leksakstut-2` |

Inga djur syns här, ingen fyr och inget berg: himlen ovanför hustaken är tom. Blommorna och skorporna glider förbi utan namn.

### Stopp 1, pärlhönan, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: sand och låga grågröna buskar med rosa blommor, havet bakom. **En rund, mörk rygg med vita prickar sticker upp bakom en buske.** Bussen bromsar | – | |
| klipp: detalj på den prickiga ryggen | 05 *Oj, en prickig rygg! Vem är det där?* | |
| gisspaus 3 s: pärlhönan springer fram ur busken åt vänster, med små snabba steg, och stannar. Litet blått huvud, rund kropp | – | pärlhönans läte (lågt) |
| pärlhönan poppar | 06 *En pärlhöna!* | `pop`, pärlhönans läte |
| klipp: halvbild. **Pärlhönan sprätter i sanden med ena foten, och med den andra**, och pickar. Sanden stänker | 0,6 s in: 07 *Pärlhönan sprätter i sanden.* | krafs, sedan `nalle-fniss-4` (−2,7) |
| klipp: närbild på fjädrarna. Vita prickar på rad över hela kroppen | 08 *Prickarna ser ut som små pärlor!* | `nalle-ooo-2` (−16,3) |
| klipp: helbild. Två pärlhönor till springer förbi bakom busken. Pärlhönan tittar upp | 10 *Hej då, pärlhönan!* | pärlhönans läte, `nalle-hejda-1` (−6,3) |
| tut, buskarna glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Pärlhönan springer men flyger inte. Blommorna i buskarna är stora och rosa och nämns inte, de är fikapausens sak. Nummer 09 är tomt, som i 124.

### Stopp 2, fyren, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en sanddyn med strandgräs, havet bakom. **Röda och vita ränder sticker upp bakom dynen.** Bussen bromsar | – | vågor (lågt) |
| klipp: detalj på ränderna, som står still | 12 *Hm … röda och vita ränder! Vad är det där?* | |
| gisspaus 3 s: bussen rullar sakta några meter till, dynen glider undan och hela fyren syns, med lyktan högst upp | – | bussen, lågt |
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
| **nallen dricker ur muggen**, klunken först | 0,6 s in: 27 *Mm! Nallen dricker varm mjölk.* | `slurp-5`, `nalle-mums-1` (−12,7) |
| **turkos rullgardin**, kritan ritar skorpan: en avlång, kantig bit | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| skorpan fylls i, gyllenbrun | 30 *En skorpa!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| ett hörn bryts av med ett knas, och tre smulor faller. Nallen fnissar | efter knaset: 31 *Skorpan är hård och knaprig.* | `knaster` (kort), `nalle-fniss-4` (−2,7) |
| **lila rullgardin**, kritan ritar blomman: en stor rund blomma med spetsiga blad i en krans, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| blomman fylls i, rosa | 33 *En blomma!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| blomman öppnar sig lite till | 34 *Blomman är stor som en tallrik.* | `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar stenen: en stor, rund, platt sten med en sol ovanför, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| stenen fylls i | 36 *En varm sten!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla klippgrävlingen kliver upp på stenen**, lägger sig platt och blundar | 37 *Här solar klippgrävlingen.* | pipet (lågt) |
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

48 *Oj, vad mycket vi har sett!* · 49 *Pärlhönan.* · 50 *Fyren.* · 51 *Klippgrävlingen.* · 52 *Taffelberget.* · 53 *Skorpan.* · 54 *Blomman.* · 55 *Och stenen.*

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

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-kapstaden/`. 61 rader, 1 944 tecken med taggarna (ca 1 368 utan), räknat som 126, och ungefär 99 s tal.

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
| 31 | sydafrikanska skorpor är hårda och torra och doppas i kaffe eller te | Wikipedia om rusk |
| 34 | landets blomma (kungsprotean) växer runt Kapstaden och blir upp till 30 cm bred | Wikipedia |
| 37 | klippgrävlingar solar på varma stenar | Wikipedia, Smithsonians zoo |
| 41–45 | berget heter Taffelberget på svenska, är platt upptill, och molnet över kanten kallas duken | svenska Wikipedia, Wikipedia |

## Att göra

1. ✅ Sannas svar på manuset (27/12). Klippgrävling står.
2. **Bilder:** listan och prompterna i [`bildlista.md`](bildlista.md).
3. **Bygget:** en ny `kapstaden.rs` efter `paris.rs`. Molnet över kanten provas först som en kort bit, för hela resan hänger på det.
4. **Röst:** i inspelningskön 28/12 kl. 16.30. Sedan delas tagningarna, `langder.py` mäter de riktiga längderna och filmen renderas om med dem.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar, och ingen närbild på nallen alls utanför fikapausen och slutet. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Berget avslöjas inte före stopp 4, inte heller från utsidan. Det syns i introt, vid stopp 4 och i slutet. ✅
- Pärlhönan och klippgrävlingen har inte varit med i någon tidigare resa eller något tidigare förslag. Pingvinerna (119) och sälarna (106) är tagna och hålls utanför, liksom stadens färgade husrad, som är Köpenhamns. ✅
- Fikapausens tre saker har glidit förbi utan namn: skorporna i fönstret vid vägen in, blommorna i pärlhönans buskar, stenarna vid stopp 3. ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger, ingen text på husen. ✅
- Malin efter handlingen: 07, 14, 18 och 20 kommer 0,6 s in, 31 efter knaset, 44 en sekund in i molnet. ✅
- Sover liggande: den lilla klippgrävlingen ligger platt och blundar i fikapausen. Vid stopp 3 är den vaken. ✅
- Namnen: klippgrävlingen fem gånger med fikapausen (19, 20, 22, 37, 51), Taffelberget fyra (42, 46, 52, 56). ✅
- I samma mix som Washington (130): där går gåsens ungar på rad, så pärlhönorna gör det inte här.
- **Inte kollat än:** allt i bild. Inget går genom något prövas på täta bilder när scenerna finns, särskilt pärlhönan bakom busken, klippgrävlingen mot stenen och molnet mot bergväggen.
