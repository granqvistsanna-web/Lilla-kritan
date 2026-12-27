# Avsnitt 130 – Bussen till Washington

Sjätte **stadsresan** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [124 Bussen till Paris](../124-bussen-till-paris/manus.md) och [129 Bussen till Tokyo](../129-bussen-till-tokyo/manus.md): nallen åker buss genom Washington och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-26: *"planera bussen till köpenhamn, tokyo, washington, stockohlm, german huvudstad, brazil huvudstad, sydafrika huvudstad"*, och 2026-12-27: *"Skriv manusen för Washington, Brasilia och Kapstaden"*. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 19.

## LÄGE 2026-12-27 (för en ny session)

**Manuset är godkänt av Sanna 2026-12-27.** Filmen byggs mot en förhandsvisning utan röst, med skattade längder ur [`langder.py`](langder.py).

**Rösten ligger i inspelningskön 28/12** (Sanna 27/12: *"Spela in rösten för 130–132 också 28 dec"*). Spela inte in något själv. Körningen kl. 16.30 gör det: `python3 produktion/youtube/inspelning-2026-12-28/alla.py kor`. De fem `rost-N.txt` blir hela tagningar i `produktion/ljud-original/roster/bussen-till-washington/tagning-1.mp3` … `tagning-5.mp3`, 2 009 tecken, en gång var. **`rost-*.txt` får inte ändras.** En omtagning kräver ett nytt ja från Sanna.

**När tagningarna finns:** dela dem vid pauserna till `assets/ljud/roster/bussen-till-washington/` med `verktyg/dela-tagning.py`, kontrollera raderna och kör `python3 langder.py`, som då mäter de riktiga längderna. Bygg sedan om, så får förhandsvisningen Malins röst direkt.

**Egna program för 130–132 (sedan 27/12 kl. 18.24):** `kresa-stopp` blev över 2 GB och startade bara två gånger av tre. Washingtons bilder ligger därför som riktiga filer i `stopp/media-b/`, och filmen renderas med `kresa-stopp-b` och `kresa-fika-b`. Bygg med `bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b`, efter besked till huvudsessionen. `klipp-washington.py --media [lager …]` skriver till `media-b/`, och `rendera-washington.sh` använder de nya programmen.

**Första bygget gick igenom 27/12 kl. 18.10**, och provklippet av spegelbilden är renderat: [`film/prov-spegelbilden.mp4`](film/prov-spegelbilden.mp4) (35 s, halv upplösning, utan ljud och röst). Det skickades till Sanna samma kväll, inget svar än.

**Rättat i koden efter provklippet (väntar på nästa bygge, inte sett i film):**
- **Spetsen:** spegelbilden är 200 px i stället för 236 och slutar över fönsterkanten. Skaftet är kortat men spetsen har sin egen form (`spegelbild`, `SPETS`).
- **Splittringen:** olika långa, rundade vita bitar som sprids åt höger, i stället för jämna remsor varannan åt vänster och höger.
- **Vinden:** träden lutar tydligt innan bilden går sönder, fem lönnlöv blåser förbi fönstret, och bilden bryts 0,9 s efter vinden.
- **Närmare bild medan det blåser:** klipp till tornets fot och vattnet från 0,95 s efter vinden tills bilden är hel. Förut stod samma utsnitt i 15 s.
- **Kronorna:** två nya ur Flow (`kronor-v2.jpeg`), ljusare, med runda lövklumpar och ren underkant.
- **Klippet utifrån:** kameran står högre, dammen är djup nog för hela spegelbilden, och träden står en rad på varje sida.
- **Introt:** renderat 27/12 kl. 18.33 (`nalle-flow/film/intro-washington.mp4`). Vita huset var bredare än jordklotet och skymde bussen, så ikonen är gjord mindre. Kräver ett nytt bygge av `kresa-intro` (litet, ca 300 MB).
- **Fikapausens längd** (`FIKA`) är satt till det `kresa-fika` räknade ut: 82,53 s.

**Nästa steg när `kresa-stopp-b` och `kresa-fika-b` finns:** i `nalle-flow/`, allt genom renderingskön: `bash rendera-washington.sh tider`, `bash rendera-washington.sh snabb [del]`, introt med `EN_KONTEXT=1 PLATS=washington …/kresa-intro render --scale 0.5 -o film/intro-washington.mp4`, sedan `bash satt-ihop-washington.sh text` och `qa-film.sh`. Titta på stillbilder av vattnet först, på skarven från vägen in till tvättbjörnen, och på helbilden utifrån och närlagret i vägen in.

**Om Washingtons kod stoppar ett bygge** och inte går att rätta på några minuter: `python3 koppla-in.py --ur` tar ut raderna. Ska 131 också ut tas den ut först. Paketet måste gå att bygga senast 28/12 kl. 16.00. Ta bort `koppla-in.py` när `kresa-stopp-b` är byggt.

**Gåsens kackel saknas**, eftersom Openverse inte svarar. Finns det inte när ljudet läggs: lämna luckan och skriv upp det.

**Kortet på feedbacksidan:** förhandsvisningen med text får status `pagar`, eftersom Malins röst saknas (besked 27/12): `python3 verktyg/feedback.py video 130 <filmen> --namn "130 Bussen till Washington"` och direkt efter `python3 verktyg/feedback.py status pagar 130`. Kortet får `granska` först när rösten är inlagd efter inspelningen 28/12.

**Mina val, som Sanna inte har sagt något om:**
- **Lönnlövet i stället för pumpan** i fikapausen. Gåsens ungar är små på våren och pumpor finns på hösten, så de passar inte i samma film. Lövet hänger ihop med pannkakan: sirapen kommer från lönnen.
- **Tvättbjörnen känner efter mat med tassarna**, i stället för planens *doppar maten*. Att tvättbjörnar tvättar maten är mest sett hos djur i fångenskap. Ute letar de med tassarna i vattnet, och det är det bilden visar.
- **Gåsens ungar plumsar i dammen**, en i taget. Tre ungar, inte fem, så att stoppet inte blir längre än de andra.
- **Tornet** är ordet för Washingtonmonumentet efter att Malin har sagt hela namnet en gång. Planen hade *en hög sten*.
- **Vindpusten har fått två rader:** bilden blåser bort (44) och kommer tillbaka (45). Det blir som tittut, och det är filmens enda spänning.
- **Bussen är framme vid Vita huset**, samma hus som vid stopp 2 och i introts ikon, som planen säger. Det finns ingen egen rad om slutplatsen.
- **Inga flaggor och inga människor.** Vita huset har ingen flagga på taket och inget staket, bara en låg häck. Ringen av flaggor runt tornet finns inte.

**Ingen vit kant inne i djuren** (Sanna 27/12, *ingen vit kant alls*). Bara den tunna kritlinjen syns mellan delarna, och den vita kanten går runt hela djuret. Varje docka får en provbild i vila och i rörelsens två ytterlägen (`dockor/<djur>/prov.jpg`). **Klart 27/12:** tvättbjörnen och gåsen (`python3 dockor/bygg.py tvatt gas`, delarna ur `ark-v2`). Gåsens hals tonas ut över bröstet utan skugga, och hennes vita fält är sänkta till 222, annars byter kantklippningen färg på dem. `GAS_VATTEN` = 710, ur `dockor/gas/punkter.json`.

**Lagren är klara (27/12):** `python3 lager/klipp.py [ark]` klipper alla lager, `python3 dockor/bygg.py nacke sover` gåsens hals och den sovande tvättbjörnen, och hela samlingen syns i [`kontaktark.jpg`](kontaktark.jpg). Kör `pannhus` sist, den läser husraden, fönstret och pannkakan. Måtten ligger i `lager/matt.json`. `klipp-washington.py` är kört utan `--media`: `washington_matt.rs`, `washington-rutor.json` och kritans konturer finns, bilderna ligger i `lager/media/`.

**Provat som stillbilder i filmens skala, med samma tal som i koden:** stopp 1 (svansen bakom stammen, tassarna på strandkanten, i vattnet och med nöten), stopp 2 (huset vitt mellan träden, sedan helt), stopp 3 (halsen bakifrån ur gräset, gåsen och ungarna vid dammen), stopp 4 (bara spegelbilden medan kronorna döljer tornet, sedan båda) och den sovande tvättbjörnen i hålet. **Inte provat:** vägen in, bilderna utifrån, återblicken, och all rörelse.

**Rättat efter stillbilderna:** kronorna vid tornet glider fortare (`KRON_P` 2,2, annars syntes tornet för tidigt) och den första har fått en stam. Gåsens hals klipps vid marken när den dyker ner, och huvudet duckar djupare. Maskrosorna flyttades från gåsens fötter. Tornet är lika varmt vitt som Vita huset.

**Bilderna görs i Google Flow med `model: "Nano Banana 2.1"` utskrivet i varje jobb** (Sanna 27/12: *"sluta använda 3 du måste använda modell 2.1"*), `max_credits: 0`, högst två jobb i kön åt gången.

**Frågorna till Sanna är besvarade 27/12:** manuset är godkänt, och rösten spelas in 28/12.

**Inget flyter på vattnet** (Sanna 27/12, ur 127): hus, träd och saker står på mark, med en strandkant och en skugga. Tornet, träden och häcken har 14–22 px gräs till den långa dammen vid stopp 4 och utifrån, och minst 14 px i slutet. **Kolla på stillbilder före renderingen:** bäcken, gåsens damm, fontänen, den långa dammen inifrån och utifrån, återblicken och hejdå-bilden.

**Mat som står framme ligger på ett fat** (Sanna 27/12): pannkakorna har ett fat, i fönstret, i fikapausen och i återblicken.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | godkänd av Sanna 2026-12-27 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | klar 27/12, 17 av 17 jobb i Flow | [`kontaktark.jpg`](kontaktark.jpg), [`bildlista.md`](bildlista.md) med alla prompter |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | i inspelningskön 28/12 | `rost-*.txt`, `produktion/youtube/inspelning-2026-12-28/alla.py` |
| 5 · Ljud | pågår. Bäcken, fontänen, ungarnas pip och plumsen är byggda ur vårt bibliotek, ingen har lyssnat. Gåsens kackel saknas, Openverse svarar inte än | [`ljud/README.md`](ljud/README.md) |
| 6 · Förhandsvisning | koden gick att bygga 27/12 kl. 18.10. Spegelbilden, vinden och klippet utifrån är rättade efter provklippet och väntar på nästa bygge | `stopp/src/washington*.rs`, `slut_washington.rs`, `nalle-flow/fika/src/washington.rs` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Washington (avsnitt 130) |
| **YouTube-titel (förslag)** | *Bussen till Washington \| Tvättbjörn, gås och Vita huset i USA \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | tvättbjörnen stor med tassarna i vattnet, nallen i bussfönstret, *Washington* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på gatan, och den långa dammen) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | tvättbjörnen, Vita huset, gåsen, tornet (Washingtonmonumentet) |
| **Fikapausens saker (3)** | pannkakan (hur det känns), lönnlövet (vad som växer), trädet med hål (var djuren är) |
| **Stora ögonblicket** | tornet står en gång till i vattnet, upp och ner. En vindpust blåser bort bilden, och när vattnet blir stilla är den tillbaka |
| **Kärna** | Vattnet kan visa en sak en gång till |
| **Barnet övar på** | fyra nya ord, upp och ner, borta och tillbaka, och vitt |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan savannens melodi |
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
| bussen startar. I ett husfönster står ett fat med en trave pannkakor | 04 *Nu åker vi!* | `leksakstut-2` |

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

Trädet med hålet finns i bilden hela stoppet men nämns inte, det är fikapausens sak. Tvättbjörnen går på fyra ben, från sidan, och är en ny docka: kanalens tvättbjörn är en tvåbent figur. Tassarna ligger på nöten, inte i den. Nummer 09 är tomt, som i 124.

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
| **lila rullgardin**, kritan ritar lönnlövet: ett löv med fem spetsar och ett skaft, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| lövet fylls i | 33 *Ett lönnlöv!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| en gyllene droppe samlas på skaftet och faller | 34 *Sirapen kommer från lönnens saft.* | en droppe (`pling`, lågt), `nalle-wow-2` (−8,6) |
| **ljusblå rullgardin**, kritan ritar trädet: en tjock stam med ett runt hål, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| trädet fylls i | 36 *Ett träd med ett hål!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **den lilla tvättbjörnen kryper in i hålet**, lägger sig på sidan med svansen om nosen och blundar | 37 *Här sover tvättbjörnen.* | `tvattbjorn-gullig` (lågt) |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Tornet och vattnet varken syns eller nämns i pausen. Ingen gul rullgardin. Tvättbjörnen kryper in genom hålets öppning, inte genom stammen.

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

48 *Oj, vad mycket vi har sett!* · 49 *Tvättbjörnen.* · 50 *Vita huset.* · 51 *Gåsen.* · 52 *Tornet.* · 53 *Pannkakan.* · 54 *Lönnlövet.* · 55 *Och trädet.*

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

Lyssna särskilt på *Washington* (betoning på *Wash*), *Washingtonmonumentet* (ett långt ord, ska inte hackas), *USA* (tre bokstäver, *u-ess-a*) och *lönnlöv*.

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
| 34 | sirapen kokas av lönnens saft, och rödlönn är stadens vanligaste gatuträd | Wikipedia. Gatuträden står i en rapport från USDA som inte gick att öppna (bara sökträff) |
| 37 | tvättbjörnar sover i ihåliga träd | Pennsylvanias viltmyndighet, parkförvaltningen |
| 41–45 | Washingtonmonumentet heter så på svenska, är en obelisk av vit sten som också kallas torn och har hiss, och speglar sig i den långa dammen | svenska Wikipedia, parkförvaltningen, Wikipedia om dammen |

## Att göra

1. **Bilder:** resten av [`bildlista.md`](bildlista.md) i Flow, sedan dockor och lager.
2. **Ljud:** gåsens kackel.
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
- Fikapausens tre saker har glidit förbi utan namn: pannkakorna i fönstret och lönnarna vid vägen in, trädet med hål vid stopp 1. ✅
- Inga människor, inga flaggor, inga bilar, inga fåglar som flyger, ingen text på husen. ✅
- Malin efter handlingen: 07 kommer 0,6 s in, 20 när den tredje ungen är framme, 21 efter det tredje plumset, 44 en sekund in i vindpusten. ✅
- Sover liggande: den lilla tvättbjörnen ligger på sidan och blundar. ✅
- Namnen: tvättbjörnen fem gånger med fikapausen (06, 07, 10, 37, 49), tornet sex (41, 43, 45, 46, 52 och hela namnet i 42). ✅
- **Inte kollat än:** allt i bild. Inget går genom något prövas på täta bilder när scenerna finns, särskilt tvättbjörnen bakom stammen, ungarna vid vattenytan och spegelbilden mot dammens kant.
