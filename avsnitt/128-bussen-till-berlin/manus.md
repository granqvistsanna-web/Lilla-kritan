# Avsnitt 128 – Bussen till Berlin

Fjärde **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md): nallen åker buss genom Berlin och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-27: *"Skriv manusen för Berlin och Tokyo"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 17.

## LÄGE 2026-12-27 (för en ny session)

**Manuset är godkänt av Sanna 2026-12-27** (*"Godkända, bygg båda"*) och filmen byggs. Porten som slutplats och spårvagnen som stopp 2 gäller. Rösten är inte godkänd för inspelning än: fråga före krediter.

**Var bygget står (27/12 kl. 11.30):** bilder, dockor, scener, nallens tabeller och ljud utan röst är gjorda. **Förhandsvisningen är inte renderad.** Rendering och bygge är pausade tills resa-mixen är ute (104, 106, 107 och mixen går först).
1. Bygg om `stopp/` och sedan `nalle-flow/fika/` (minst 20 GB ledigt, inte samtidigt som någon annan). Fyra ändringar är skrivna men inte byggda och bara delvis provade i bild: lindbladet på stenbjörnen är gult och större, det landar 0,8 s tidigare, sparvhuvudena i fikapausens häck är högre och större, och kritans teckning av bladet har stjälk.
2. Rendera alla sju delarna, sätt ihop med text och kör `qa-film.sh`.
3. Titta på skarvarna mellan delarna och på sparvhuvudena och bladet i rörelse, lägg kort 128 under Att granska.

**Bilderna från Flow är gjorda på Nano Banana 3**, inte 2.1: sparven, vildsvinet och lagerbild 1–9 beställdes utan `model`. **De behålls, Sannas ja 27/12** (*"nej det är okej med modell 3 det är bara att credits tar slut snabbt"*, via huvudsessionen). Nya Flow-jobb: alltid `model: "Nano Banana 2.1"` och `max_credits: 0`, för krediternas skull.

**Ändrat mot tabellen i planen, mina val:**
- **Spårvagnen är stopp 2**, inte porten. Brandenburger Tor är i stället ikonen i introt och platsen där bussen är framme, med en egen rad om hästarna (som Stadshuset i 127). Annars hade bussen varit framme vid något den redan åkt förbi.
- **Vildsvinet har inga ungar med sig.** Svanen i 126 har redan *"Oj! Två små ungar!"*, och de två filmerna hamnar i samma mix. De randiga ungarna är en reserv.
- **Två rader ändrade efter källkollen:** 21 är *I Berlin bor det vildsvin!* (inte *mitt i staden*: de håller mest till i stadens skogar och utkanter), och 37 är *Här gömmer sig sparvarna.* (sparvar bor lika ofta i hus som i häckar).
- **Ett lindblad landar på stenbjörnens huvud** när nallen har förstått att den är av sten. Bladet har då redan fått sitt namn i fikapausen.
- Björnen nämns fem gånger, en mer än receptets fyra.

**Regel för djuren (Sanna 27/12):** ingen vit kant alls inne i djuret, bara den tunna kritlinjen mellan delarna. Ytterkanten runt hela djuret är kvar (*"make animal inner white rims more seamless"*, sedan valet *"Ingen vit kant alls"*, med katten i 124 som mått). Så är det byggt här: varje del klipps helt utan vit kant, och delens vita siluett ritas bakom hela djuret med samma vridning, som i 127. Det gäller i varje pose, också när en del rör sig ut från kroppen. Den uppburrade sparven och sparvhuvudena i häcken görs ur dockan, så att inga inritade kanter följer med från Flow. Prov i viloläge och rörelsens ytterlägen: `dockor/sparv/prov.jpg` och `dockor/vildsvin/prov.jpg`. Stenbjörnen är en sak och berörs inte.

**Mina val i bygget (27/12):**
- **Sparven** är förlaga 2, ungefär 105 px hög i fönstret (duvan i 124 var 260). Den hoppar i stället för att flyga, badar i en grop vid lindens fot och visas i närbild 4 gånger. **Vildsvinet** är förlaga 1, runt och mjukt med en liten bete.
- **Dockorna är klippta direkt ur förlagorna**, inte ur egna dockark: förlagornas vita kant delade redan kroppen i rätt delar. Den uppburrade sparvkroppen är gjord av sparvens egen kropp.
- **Fikapausens saker är inte från Flow.** Tjänsten spärrade kontot en stund på förmiddagen. Munken är bodens munk utan fat, häcken är gatans häck och lindbladet är ritat i kod (`lager/rita.py`).
- **Spårvagnens kontur är vit.** Gul syns inte på den gula vagnen, vit syns tydligt. Alla andra ord har gul kontur.
- **Skenorna** kommer ut ur en sidogata och syns först när sparven har glidit bort bakom nallen. De slutar i en liten slinga bakom det sista huset. Den andra spårvagnen (15) är samma bild, mindre och längre bort, på ett eget spår.
- **Vildsvinet gömmer sig bakom två buskar**, så att bara den borstiga ryggen syns i gissningen.
- **Stenbjörnen** är den utan mun, som ser mest ut som sten. Den sitter rakt framifrån, så att öronen över häcken liknar nallens. Häcken är så hög att ögonen är gömda. Bussen rullar 300 px medan häcken glider undan.
- **Lindbladet** som landar på stenbjörnen är gult. Det gröna försvann mot trädet. Fikapausens blad är grönt.
- **Nallens ögon** är de mjukare i vändningarna (`ogon_mjuka.py`), som i 108.
- **Porten** har sex pelare, fyra hästar och en tom vagn, utan kusk. Den glider in från höger när bussen bromsar i slutet.
- **Klockan** är två korta, dämpade slag och **grymtet** är sänkt och filtrerat (Openverse, CC0, se `ljud/README.md`).

**Rendera om en del** (från `produktion/kritans-resa/nalle-flow/`, delarna är `vagen-in-berlin sparven sparvagnen vildsvinet fika-berlin stenbjornen slut-berlin`):

```bash
bash ../../../verktyg/rendera-plats.sh bash rendera-berlin.sh snabb stenbjornen
```

```bash
bash ../../../verktyg/rendera-plats.sh bash satt-ihop-berlin.sh text
```

`BYGGT=1` före `bash rendera-berlin.sh` hoppar över bygget, `rendera-berlin.sh tider` skriver bara tiderna, och `satt-ihop-berlin.sh ljud text` byter bara ljudet. Introt: `cd intro && PLATS=berlin bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o ../film/intro-berlin.mp4`.
Ändrade bilder: `python3 lager/klipp.py`, `python3 lager/rita.py`, `python3 dockor/bygg.py`, sedan `python3 klipp-berlin.py` i `produktion/kritans-resa/stopp/`.

**Frågor till Sanna:**
1. ~~Är manuset godkänt?~~ Ja, 27/12.
2. ~~Går det bra att porten kommer sist?~~ Ja, godkänt med manuset.
3. Får rösten spelas in? Fem tagningar, tecknen står under Rösten.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | ✅ gjorda. Flow-bilderna behålls (Sanna 2026-12-27), resten ser hon i förhandsvisningen | [`kontaktark.jpg`](kontaktark.jpg), [`bildlista.md`](bildlista.md) |
| 3 · Flow-klipp på nallen | behövs inte. Nallen vinkar med klippet `arm`, som finns | |
| 4 · Röst | inte inspelad. **Fråga före krediter** | `rost-*.txt` |
| 5 · Ljud | lagt utan röst. **Ingen har lyssnat än** | `nalle-flow/ljud/bygg-berlin.py`, [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | inte renderad än, väntar på renderplats. Granskad på stillbilder, 6 i sekunden runt beröringarna | |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Berlin (avsnitt 128) |
| **YouTube-titel (förslag)** | *Bussen till Berlin \| Sparv, spårvagn, vildsvin och en björn av sten \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | vildsvinet stort i löven, porten som en enkel form bakom, nallen i bussfönstret, *Berlin* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | sparven, spårvagnen, vildsvinet, stenbjörnen |
| **Fikapausens saker (3)** | munken (hur det känns), lindbladet (vad som växer), häcken (var djuren är) |
| **Stora ögonblicket** | nallen ser två runda öron som sina egna och vinkar till en björn som inte vinkar tillbaka: den är av sten |
| **Kärna** | Allt som ser levande ut är inte det, och det får man skratta åt |
| **Barnet övar på** | fyra nya ord, levande och av sten, gult, och att vinka |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan savannens melodi |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor. **Spårvagnen är gul**, så konturen runt den provas först, som färjan i 127 |
| **Längd** | ca 4:55 med prenumerera-kortet, skattad mot 124 (se Delarna) |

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
| helbild: trottoaren under en lind. En låg häck, en liten bod med randigt tak och ett fat med en munk på disken, och en grop med torr sand vid trädets fot. **En liten brun stjärt vippar upp ur gropen.** Bussen bromsar | – | |
| klipp: detalj på stjärten, som vippar | 05 *Oj! Vem är det där?* | |
| gisspaus 3 s: sparven hoppar upp ur gropen, två små hopp åt vänster | – | små hopp (`smasteg`, mycket lågt) |
| sparven poppar | 06 *En sparv!* | `pop`, `fagel-pip` |
| klipp: närbild. **Sparven lägger sig i gropen, burrar upp sig och flaxar**, så att sanden yr | 0,6 s in: 07 *Sparven badar i sand!* | ett mjukt frasande (`prassel`, lågt) |
| samma närbild: sparven ruskar på sig och ett litet sandmoln lättar | 08 *Sanden gör fjädrarna rena.* | `nalle-fniss-4` (−2,7) efter raden |
| klipp: helbild. Sparven nickar, nallen ler | 10 *Hej då, sparven!* | `fagel-pip`, `nalle-hejda-1` (−6,3) |
| tut, gatan glider | 11 *Vi åker vidare!* | `leksakstut-2` |

Häcken, munken och lindens blad finns i bilden hela stoppet men nämns inte, de är fikapausens saker. Sparven är liten, ungefär en tredjedel av duvan i 124, och flyger inte. Nummer 09 är tomt, som i 124.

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
| **turkos rullgardin**, kritan ritar munken: rund, med socker på och en prick sylt i sidan | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| munken fylls i | 30 *En munk!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| en droppe röd sylt tittar fram ur sidan. Nallen slickar sig om munnen | 31 *Munken är mjuk och full av sylt.* | `nalle-nojd-2` (−18,2) |
| **lila rullgardin**, kritan ritar lindbladet, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| lindbladet fylls i | 33 *Ett lindblad!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| bladet vänder sig sakta, så att hjärtformen syns tydligt | 34 *Bladet ser ut som ett hjärta.* | `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar häcken, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| häcken fylls i | 36 *En häck!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla sparven hoppar in i häcken**, och två små huvuden till tittar ut | 37 *Här gömmer sig sparvarna.* | `fagelkvitter` (lågt) |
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

48 *Oj, vad mycket vi har sett!* · 49 *Sparven.* · 50 *Spårvagnen.* · 51 *Vildsvinet.* · 52 *Stenbjörnen.* · 53 *Munken.* · 54 *Lindbladet.* · 55 *Och häcken.*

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

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-berlin/`. 62 rader, 1 839 tecken med taggarna (ca 1 314 utan), räknat som 126, och ungefär 96 s tal.

Lyssna särskilt på *Berlin* (betoning på *lin*), *Brandenburger Tor* (tyskt uttal: *brandenburger tår*), *spårvagn*, *vildsvin* och *lindblad*.

## De sanna sakerna

Källkollade 2026-12-27 (sidorna öppnade och lästa, om inget annat står).

| Rad | Påstående | Källa |
|---|---|---|
| 07, 08 | sparvar badar i sand, och sanden tar upp fett och smuts ur fjädrarna | Stanford (Bathing and Dusting), BTO om gråsparven |
| 14, 15 | spårvagnarna i Berlin är gula och har en klocka | Wikipedia om Berlins spårvagnar, tyska spårvägsförordningen (signalen är en ton eller en klocka) |
| 20, 21 | vildsvin bökar med trynet, och det finns vildsvin i Berlin | Berlins senat: de håller mest till i stadens skogar och utkanter och tar sig in via grönområden. Därför inte *mitt i staden* |
| 31 | berlinermunken är fylld med sylt | svenska recept (kan också ha vaniljkräm). *Mjuk* är mitt ord |
| 34 | lindens blad är hjärtformade, och linden är Berlins vanligaste gatuträd | Wikipedia om skogslind, Datawrapper om Berlins gatuträd |
| 37 | sparvar håller till i täta häckar och buskar | Natural History Museum. De häckar lika ofta i hus, därför *gömmer sig* |
| 44 | det finns gamla björnar av sten i Berlin | Bärenbrunnen vid Werderscher Markt, 1928, i tuffsten (materialet bara ur en sökträff) |
| 45 | björnen är Berlins vapendjur | delstaten Berlins sida om vapnet |
| 56b | fyra hästar drar vagnen högst upp på porten | berlin.de om Brandenburger Tor |

## Att göra

1. ~~Sannas svar på manuset.~~ Godkänt 27/12.
2. ~~Bilder.~~ Klara, se [`bildlista.md`](bildlista.md).
3. **Förhandsvisningen:** bygg om, rendera, sätt ihop och granska, se "Var bygget står" i LÄGE.
4. **Röst**, efter ett ja om krediter. Kan spelas in samma dag som 129.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen närbild där nallen härmar. Närbilden på nallen (42) har en egen rad: nallen vinkar. ✅
- Mjölken direkt efter fikafrågan, inget "ja" från nallen, ingen gul rullgardin. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- En sann sak vid varje stopp, se tabellen. ✅
- Stenbjörnen avslöjas inte före stopp 4, och porten syns bara i introt och slutet. ✅
- Sparven och vildsvinet har inte varit med i någon tidigare resa eller något tidigare förslag (grisen är 108:s, duvan 124:s). Tokyo får en annan liten fågel. ✅
- Fikapausens tre saker har glidit förbi utan namn: munken på bodens disk, lindens blad, häcken vid sparvens grop. ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger. Ingen målad björnstaty och ingen gubbe i trafikljuset: båda är skyddade. ✅
- Malin efter handlingen: 07, 14, 20 och 42 kommer 0,6 s in. ✅
- Inget går genom något, kollat på täta stillbilder 27/12: sparvens hopp och sandbad, spårvagnen in och ut på rälsen, trynet i lövhögen, öronen över häcken, nallens vinkning och bladet på björnens huvud. ✅
- **Inte kollat än:** skarvarna mellan delarna, det gula bladet och de högre sparvhuvudena i rörelse, `qa-film.sh` och hela ljudet (ingen har lyssnat).
