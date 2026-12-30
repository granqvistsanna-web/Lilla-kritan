# Avsnitt 141 – Bussen till Polen

**Landsresa** i **Kritans resa** ([`format/kritans-resa.md`](../../format/kritans-resa.md)), skriven efter [140 Bussen till Kuba](../140-bussen-till-kuba/manus.md): nallen åker buss genom Polen på försommaren och tittar ut genom fönstret. Två djur och två saker vid stoppen, tre saker i fikapausen, ingen sång.

Sanna 2026-12-30: *"plan kritans resa to poland"*, och sedan *"Ja, skriv manuset"* på frågan om draken får vara det stora ögonblicket. Planen står i [`kritans-resa-plan.md`](../../format/kritans-resa-plan.md), resa 29.

## LÄGE 2026-12-30 (för en ny session)

Manuset är **godkänt av Sanna 30/12** (*"Manuset är godkänt"*). **Draken godkänd av Sanna 30/12** (*"Draken är godkänd"*), på tre stillbilder av lågan (`prov/lagan-tre-rutor.jpg`), innan filmprovet var färdigrenderat. Röken är ändrad efter det: ett litet vitt moln framför nosen. **Nytt drakprov valt av Sanna 30/12** (*"Use it"*): `prov/lagan-2.py` ersätter `lagan.py` när scenen byggs. Samma drake och samma form på lågan, plus sken runt lågan, varmt ljus på draken och stenen, ljus kärna, skimmer i vattnet, fem gnistor, en glimt i metallen och röken som tre puffar som stiger framför nosen (`prov/drake-jamforelse.jpg`, `prov/drake-prov-2.mp4`). **Slottskullen bakom lågan, Sanna 30/12** (*"put the castle hill behind the flame"*): i helbilden (43) och halvbilden (45) står draken så att hela lågan ligger mot kullens gröna sida, inte mot himlen, husen eller slottets tegel. Måtten står i `prov/lagan-2.py` (`DRAKE`, `SLOTT`, kameran `Z, KX, KY`), bilder i `prov/drake-slott-jamforelse.jpg`. **Kullens sida mot oss ligger i skugga, Sanna 30/12** (*"Shade the hill"*, högra kolumnen i jämförelsen): mörkast vid foten, ljusare mot krönet, lagd på i kod i `lagan-2.py` så att `lager/slott.png` är orörd. Slottet självt skuggas inte. **Alla bilder godkända av Sanna 30/12** (*"Bilderna är godkända"*): provbilder av varje plats i `prov/platser.jpg` (`prov/platser.py`, hopsatta för hand, inte filmens scener). Scenerna är inte byggda. Rösten är inspelad 30/12 (Sanna: *"spela in Malins röst"*) och **godkänd 30/12** (*"Rösten är bra"*, på de 15 replikerna i provet). Omtagningar kräver ett nytt ja.

**Omgång 2 efter Sannas två anteckningar 30/12** (0:45 *"improve animation, polish assets … improve the bird nest on pole"*, 3:37 *"polish transitions"*):
- Rad 01b och 27 är strukna. Vägen in har ingen extra vila (`VILA = 0`), och nallen fikar utan replik (`fika_polen_kort.py`).
- **Boet** är en ny bild: ett stort risbo ovanpå en stolpe med snedsträvor. Storken står nere i boet i fikapausen, bakom riset.
- **Kritteckningarna** (pierogi, tuppen, boet) har kontur och detaljstreck mätta ur bilderna (`DETALJER` i `stopp/klipp-polen.py`).
- **Nya bilder i samma stil:** lindar, häck, grässträngar, gatsten, borgmur och fönsterluckor (`original/14`–`18`).
- **Rörelsen:** storken reser sig ur gräset, visenten kliver fram med tyngd, skakar och tuggar, luckorna svänger på gångjärnen.
- **Övergångarna:** lindar och en lång borgmur leder från ängen till floden före draken, och bussen har en väg att stå på i alla utebilder.

**Mina val, godkända med manuset:**
- **Draken är snäll och av metall** (42), och det sägs före elden, så att barnet vet att den inte är på riktigt.
- **Två lågor** (44, 45): en att bli förvånad av och en att vänta på.
- **Storkens klapper är storkens prat** (08). Den har nästan ingen röst.
- **Papperstuppen** är en av fikapausens saker, fast den föreställer ett djur. Reserv: ett pepparkakshjärta.
- **Tuppen är *av papper*** (34), inte *klippt med sax* som i planen: källan nämner ingen sax.
- **Draken är en egen, påhittad form.** Statyn i Kraków är ett konstverk (Bronisław Chromy). Inget foto av den används som referens.
- **Bussen är framme vid slottet**, samma slott som i introts ikon.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-30 | den här filen, `rost-1.txt` … `rost-5.txt` |
| 2 · Lager, djur och saker | draken godkänd 30/12 (`lager/drake.png`, lågan i `prov/lagan-2.py`, valt 30/12). Resten gjort och godkänt 30/12 | `prov/platser.jpg`, `lager/klipp.py`, `lager/prompter.py`, `dockor/bygg.py`, `dockor/stork/prov.jpg`, `dockor/visent/prov.jpg` |
| 3 · Flow-klipp på nallen | behövs inte, ingen härmning | |
| 4 · Röst | inspelad 30/12 och delad i 61 filer, **godkänd av Sanna 30/12** | `assets/ljud/roster/bussen-till-polen/`, `prov/rost-att-lyssna-pa.m4a` (06, 07, 19, 26, 27, 30, 41, 42, 44, 45, 51–55) |
| 5 · Ljud | ljuden valda av Sanna 30/12, inlagda i förhandsvisningen (`ljud/bygg-polen.py`) | `ljud/gor-ljud.py`, `prov/ljud-att-lyssna-pa.m4a` |
| 6 · Förhandsvisning | ⏳ 30/12, omgång 2: 5:04 i halv upplösning, väntar på Sanna på kort 141. `qa-film.sh`: allt tomt utom kritirisen till prenumerera-kortet (svart 4:56, som i alla resor) och nallens fniss vid 1:50, som flaggas som röst men inte är klippt. Ingen har lyssnat igenom filmen. | `film/avsnitt-141-forhandsvisning.mp4` |

## Kort

| | |
|---|---|
| **Titel** | Bussen till Polen (avsnitt 141) |
| **YouTube-titel (förslag)** | *Bussen till Polen \| Stork, visent och draken som sprutar eld \| Lugn film för små barn \| Lilla Kritan* |
| **Miniatyr** | storken stor, nallen i bussfönstret bakom, *Polen* i märket |
| **Resenären** | nallen ur Flow |
| **Platser (2)** | utsidan (bussen på vägen, och nedanför slottet) och bussen (fönsterbilden, även fikapausen) |
| **Stoppen (4)** | storken, det målade huset, visenten, draken |
| **Fikapausens saker (3)** | pierogi (landets mat), papperstuppen och storkboet på stolpen (två saker som är typiska för landet) |
| **Stora ögonblicket** | draken av metall står alldeles still, och så sprutar den en liten låga |
| **Kärna** | Det som ser farligt ut kan vara snällt |
| **Barnet övar på** | sju ord, lång, lurvig och taggig, och att vänta på något |
| **Vardag och tack** | *"Tack, kritan!"* och *"Tack, bussen!"* |
| **Musik** | `resa-jingel-f` i introt och slutet, däremellan *Landet* (gitarr, cello, piano, förslag), se `assets/ljud/musik/kritans-resa/README.md` |
| **Ordet markeras** | gul kritkontur (`GULKRITA=1`), inga gnistor |
| **Längd** | 5:04 med prenumerera-kortet (se Delarna) |

**Det som skiljer den från de andra:** elden. Ingen annan resa har det. Färgerna är gröna ängar, röda vallmor och hus i ockra, rosa och ljusgrönt. Starkt orange sparas till lågan.

## Avsteg från `format/regler.md` och receptet

Samma som i de andra resorna: ingen sång, fler än 6 utsnitt, fler än 2 nya saker och introt utan titelkort. Som i 124: ingen härmning, och saker kan vara stopp. Eget för 141: papperstuppen i fikapausen föreställer ett djur. *Ett bo* räknas annars som för vanligt (krav 4), men här är det ett jättestort risbo på en stolpe, och stolpen ritas först.

## Delarna i filmen

Mätta i förhandsvisningen 30/12, omgång 2.

| Del | Börjar | Längd |
|---|---|---|
| Intro | 0:00 | 10 s |
| Vägen in | 0:10 | 15 s |
| Stopp 1, storken | 0:25 | 31 s |
| Stopp 2, det målade huset | 0:56 | 35 s |
| Stopp 3, visenten | 1:31 | 34 s |
| Fikapausen | 2:04 | 85 s |
| Stopp 4, draken | 3:30 | 44 s |
| Återblick och hej då | 4:13 | 44 s |
| Prenumerera-kortet | 4:57 | 7 s |

## Raderna

⚓ = samma i varje avsnitt. Nallens ljud och dB-tal är 140:s på samma platser och kollas mot [nallens ljudkarta](../../assets/ljud/effekter/nalle-brum/README.md) när ljudet byggs. Nummer 09 är tomt, som i 124.

### Intro ⚓, 10 s

Planeten, bussen landar, kritan ritar vägen till Polen, **slottet på kullen** poppar på ta-da:t med brickan *Polen*. Ingen drake syns. Kritövergången i vallmorött. Ingen röst.

### Vägen in ⚓, `rost-1`

| Bild | Malin | Ljud |
|---|---|---|
| utsidan, helbild: en gata av kullersten med en sammanhängande husrad på två djup, smala gavlar i ockra, rosa och ljusgrönt. Bussen rullar in från vänster och stannar, tut | – | bussen, `leksakstut-2` |
| gatan syns helt | 01 *Titta! Bussen har kommit till Polen.* | |
| kameran går in mot fönstret, nallen ler och vinkar | 02 *Och där är nallen! Hej, nallen!* | `brum-hej-2` (−8,2) |
| kameran har glidit in genom fönstret, samma hus på samma plats | 03 *Vad finns det i Polen?* | svagt swoosh |
| bussen startar. Längre bort på gatan glider **kiosken** förbi: **kafémannen** med pierogi på ett fat, han vinkar en gång. I ett fönster hänger papperstuppen. Husen tar slut och ängen börjar | 04 *Nu åker vi!* | `leksakstut-2` |

Kiosken syns inte när vi ser bussen utifrån. Inga djur, inget slott och ingen drake syns här.

### Stopp 1, storken, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en grön äng med röda vallmor. **En lång, röd näbb sticker upp ur det höga gräset.** Bussen bromsar | – | `prassel-gras`, lågt |
| klipp: detalj på näbben, som vickar till | 05 *Oj, en lång, röd näbb! Vem är det där?* | |
| gisspaus 3 s: storken kliver fram på långa, röda ben, vit med svart på vingen | – | gräset, lågt |
| storken poppar | 06 *En stork!* | `pop` |
| klipp: halvbild. **Storken lyfter näbben och klapprar** | 0,6 s in: 07 *Storken klapprar med näbben.* | `albatross-klapper-1`, sedan `nalle-fniss-4` (−2,7) |
| klipp: närbild på näbben, ett kort klapper till | efter klappret: 08 *Så pratar storken!* | klappret, `nalle-ooo-2` (−16,3) |
| klipp: helbild. Storken nickar | 10 *Hej då, storken!* | `nalle-hejda-1` (−6,3) |
| tut, ängen glider. **På ängen står en hög stolpe med ett stort, tomt risbo** | 11 *Vi åker vidare!* | `leksakstut-2` |

Storken går, den flyger aldrig.

### Stopp 2, det målade huset, `rost-2`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en by med låga, vita hus med halmtak. **En stor målad blomma syns på en vit vägg bakom ett äppelträd.** Bussen bromsar | – | – |
| klipp: detalj på blomman | 12 *Hm … en blomma på en vägg! Vad är det där?* | |
| gisspaus 3 s: trädet glider undan och hela huset syns | – | bussen, lågt |
| huset poppar | 13 *Ett hus med målade blommor!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp till utsidan, helbild: huset i byn med bussen bredvid. Grannhuset har också blommor | 14 *I den här byn målar de blommor på husen.* | |
| klipp: närbild på fönstret. **Fönsterluckorna öppnas**, och en krans av målade blommor syns runt rutan | när luckorna är öppna: 15 *Titta, runt fönstret också!* | `garderob-knarr-1` lågt, `pling` lågt |
| klipp: helbild i bussen. En solglimt på rutan | 16 *Hej då, huset!* | `nalle-hejda-2` (−5,2) |
| tut, byn tar slut. **Ett litet tåg åker långt bort bakom vallmofältet** och är ute ur bild innan skogen börjar | 17 *Bussen rullar igen!* | `leksakstut-2`, `tag-tjoff` (lågt) |

Blommorna är stora och få, i rött, blått och grönt. Ingen nämner tåget. Innanför fönstret syns bara en gardin.

### Stopp 3, visenten, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en skogsglänta med höga granar. **En lurvig, brun rygg syns bakom de små granarna.** Bussen bromsar | – | – |
| klipp: detalj på ryggen, som rör sig lite | 18 *Oj, en lurvig, brun rygg! Vem är det där?* | |
| gisspaus 3 s: visenten kliver fram ur granarna, lugnt | – | `triceratops-steg-1`, lågt |
| visenten poppar | 19 *En visent!* | `pop`, `noshorning-puff-3` |
| klipp: halvbild. **Visenten skakar på pälsen** och lite damm yr | 0,6 s in: 20 *Visenten skakar på pälsen.* | `prassel`, `nalle-fniss-4` (−2,7) |
| klipp: helbild. Visenten äter gräs, lika hög som de små granarna | 21 *Visenten är störst av alla djur i skogen!* | `nalle-wow-2` (−8,6) efter raden |
| visenten lyfter huvudet och nickar | 22 *Hej då, visenten!* | `nalle-hejda-3` (−8,4) |
| tut, granarna glider | 23 *Då åker vi lite till!* | `leksakstut-2` |

Visenten är lugn och går sakta, den springer aldrig. Hornen är korta och runda i spetsen.

### Fikapausen ⚓, `rost-3-fika`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar, nallen vänder sig mot oss | 24 *Nu tar bussen en paus.* | bussen tystnar |
| | 25 *Vill du fika och lära dig mer om Polen, nallen?* | |
| nallen blir glad | 26 *Ja, vad kul!* | före Malin: `nalle-glad-1` (−10,1) |
| **nallen fikar**: dricker ur muggen, ingen rad (Sanna 30/12) | – | `slurp-5`, `nalle-mums-1` (−12,7) |
| **vallmoröd rullgardin**, kritan ritar tre halvmånar med veckad kant på ett fat | 28 *Kritan ritar …* | `prassel-tyg`, `krita-ritar`, `nalle-ooo-1` (−16,3) |
| kritan väntar helt i bild, gisspaus 3 s | 29 *Hm … vad blir det?* | |
| pierogin fylls i, gräddvit och lite gyllene, på ett fat med blå prickar | 30 *Pierogi!* | `pling`, `pop`, `nalle-ah-1` (−6,4) |
| ångan stiger och nallen luktar. En är delad, så att potatisen syns | 0,6 s in: 31 *Små, mjuka knyten med potatis i.* | `nalle-fniss-4` (−2,7) |
| **skogsgrön rullgardin**, kritan ritar tuppen: kam, näbb och stjärtfjädrar i stora bågar, gisspaus 3 s | 32 *Vad blir det nu?* | `krita-ritar`, `nalle-hmm-2` (−15,5) |
| tuppen fylls i, först i ett enda mörkt papper | 33 *En tupp!* | `pling`, `pop`, `nalle-ah-2` (−10,0) |
| **pappersbitar lägger sig på, färg för färg**, med en liten skugga under varje | när de första ligger: 34 *Den är av papper, i många färger.* | `prassel` (lågt), `nalle-wow-2` (−8,6) efter raden |
| **himmelsblå rullgardin**, kritan ritar stolpen först och sedan det stora risboet, gisspaus 3 s | 35 *Och vad blir det nu?* | `krita-ritar`, `nalle-ooo-3` (−11,7) |
| boet fylls i | 36 *Ett bo på en stolpe!* | `pling`, `pop`, `nalle-aaa-3` (−7,7) |
| **storken reser sig ur boet**, med benen nere i riset, och klapprar | 37 *Här bor storken, högt uppe.* | klappret, lågt |
| | 38 *Tack, kritan!* | `nalle-tack-1` (0,2) |
| rullgardinen upp, bussen kör | 39 *Nu åker vi!* | `leksakstut-2` |

Draken varken syns eller nämns i pausen.

### Stopp 4, draken, det stora ögonblicket, `rost-4`

| Bild | Malin | Ljud |
|---|---|---|
| helbild: en flod med stenkaj, en husrad på andra sidan. **En lång tegelmur glider förbi med slottet ovanför, och vid murens hörntorn sticker en grön, taggig svans fram.** Bussen bromsar, nallen lutar sig fram mot rutan | – | `nalle-ooo-3` (−11,7) |
| klipp: detalj på svansen, som är helt stilla | 40 *Oj, en taggig svans! Vem är det där?* | |
| gisspaus 3 s: bussen rullar några meter till, muren tar slut och hela draken syns på sin sten | – | bussen, lågt |
| draken poppar | 41 *En drake!* | `pop`, `nalle-wow-1` (−15,9) |
| klipp: närbild på draken. Den ler, solen blänker i metallen | 42 *Draken är av metall.* | ett svagt metalliskt pling |
| **klipp till utsidan, helbild: slottet på kullen, draken nedanför, bussen liten en bit bort.** Allt står still | 43 *Titta på munnen …* | melodin ensam, 2 s |
| **en liten, rund låga puffar ut ur munnen**, snett uppåt, bort från bussen, och är borta efter 1 s | när lågan syns: 44 *Oj! Draken sprutar eld!* | `drak-pust-1` |
| klipp: helbild i bussen. Nallen rycker till bakåt, tittar och **skrattar** | – | `nalle-oj-5` (−7,6), sedan `nalle-fniss-4` (−2,7) |
| klipp: halvbild på draken. Paus 1,5 s, sedan **en låga till**, mindre | när lågan syns: 45 *Och där kom en låga till!* | `drak-pust-1`, lägre |
| klipp: helbild i bussen. Ett litet rökmoln stiger ur drakens näsa | 46 *Hej då, draken!* | `nalle-hejda-1` (−6,3) |
| tut, floden glider | 47 *Snart är vi framme!* | `leksakstut-2` |

**Inte läskigt:** draken är rund i formen, med ett leende och inga synliga tänder. Den rör sig aldrig, det är bara lågan och röken som rör sig. Lågan är kortare än drakens huvud och når varken bussen, träden eller någon figur. Inget vrål, inget mörker, ingen skakande kamera.

### Återblick ⚓, `rost-5`

Utsidan: bussen åker förbi allt en gång till. Varje sak poppar på sitt ord, 2,15 s mellan orden. Pierogin serveras av kafémannen i kiosken, på fatet på disken.

48 *Oj, vad mycket vi har sett!* · 49 *Storken.* · 50 *Huset.* · 51 *Visenten.* · 52 *Draken.* · 53 *Pierogi.* · 54 *Papperstuppen.* · 55 *Och storkboet.*

### Framme och hej då ⚓, `rost-5`

| Bild | Malin | Ljud |
|---|---|---|
| bussen stannar på kajen nedanför **slottet**, med en husrad på två djup bredvid | 56 *Nu är bussen framme, vid slottet!* | `pschhh` |
| bussen tutar tillbaka | 57 *Tack, bussen!* | `leksakstut-2` |
| klipp närmare: nallen i fönstret ler | 58 *Åh, vilken fin resa!* | `nalle-nojd-2` |
| | 59 *Då säger vi hej då.* | |
| klipp: helbild. Storken till vänster, visenten störst till höger, draken på sin sten under slottet. Storken klapprar, och draken puffar ut ett litet rökmoln | 60 *Hej då, Polen!* | klappret, lågt |
| klipp: närbild på nallen, som vinkar | 61 *Och hej då, nallen! Vi ses!* | `nalle-hejda-2` (−5,2) |
| kritirisen, prenumerera-kortet för resorna | – | `resa-jingel-f`, hela vägen ut |

## Rösten

Fem tagningar, en per `rost-N.txt`, Eleven v4, Malin, stability 0,5. `rost-4` har stopp 3 och 4, och `rost-3-fika` ligger mellan dem i filmen. Filerna till `assets/ljud/roster/bussen-till-polen/`. 61 rader spelades in, 59 används: 01b och 27 är strukna (Sanna 30/12), filerna ligger kvar.

Lyssna särskilt på *pierogi* (betoning på *ro*), *visent* (betoning på *sent*), *klapprar*, *storkboet* och *papperstuppen*.

## De sanna sakerna

Kollade 2026-12-30. *Läst* = sidan är läst, *träff* = bara sökträffen.

| Rad | Påstående | Källa |
|---|---|---|
| 05–08 | storken har röd näbb och röda ben, nästan ingen röst, och klapprar med näbben | [Wikipedia](https://en.wikipedia.org/wiki/White_stork) (läst). Att den talar med de andra så: [Countryfile](https://www.countryfile.com/msn-feed/white-storks-are-almost-voiceless) (träff) |
| 13–15 | i byn Zalipie målar man blommor på husen, än i dag | [Wikipedia](https://en.wikipedia.org/wiki/Zalipie,_Lesser_Poland_Voivodeship) (läst, säger *dekorativa motiv*), [My Modern Met](https://mymodernmet.com/zalipie-poland-painted-village) (träff, blommorna). Inte alla hus är målade |
| 19–21 | visenten är Europas tyngsta vilda landdjur, äter gräs och lever i skogen Białowieża | [Wikipedia](https://en.wikipedia.org/wiki/European_bison) (läst). *Störst* gäller skogen, inte världen |
| 30, 31 | pierogi är fyllda degknyten, ofta med potatis, och en traditionell polsk rätt | [Wikipedia](https://en.wikipedia.org/wiki/Pierogi) (läst) |
| 33, 34 | flerfärgade pappersklipp från Łowicz, ofta med tuppar | [Wikipedia](https://en.wikipedia.org/wiki/Slavic_paper_cutting) (läst) |
| 36, 37 | storkar bygger bo på stolpar i Polen | [Springer](https://link.springer.com/article/10.1007/s10336-023-02143-y) (träff), [Wikipedia](https://en.wikipedia.org/wiki/White_stork) (läst) |
| 41–45 | drakstatyn vid slottskullen i Kraków är av brons och sprutar riktig eld ur munnen, med några minuters mellanrum | [Wikipedia](https://en.wikipedia.org/wiki/Wawel_Dragon_(statue)) (läst). I filmen kommer lågorna tätare. Inget tal sägs |

## Att göra

1. ~~Sannas ja till manuset.~~ Klart 30/12.
2. ~~Draken först.~~ Godkänd 30/12. Lågan, ljuset och röken i `prov/lagan-2.py` (valt 30/12) skrivs om till scenens kod. Slottskullen ligger bakom lågan och kullens sida mot oss är i skugga (båda Sanna 30/12), uppställningen och skuggan i `lagan-2.py` förs över till scenen. Claudes råd, inte beslutat: samma skugga på kullen i alla bilder där slottet syns (stopp 4, återblicken och framme), så att kullen inte byter färg mellan klippen, och glimten syns svagt på den ljusa draken.
3. ~~**Röst:** kräver Sannas ja till krediterna.~~ Inspelad och godkänd 30/12. Omtagningar kräver ett nytt ja.
4. ~~**Bilder.**~~ Godkända 30/12. Omgång 2 efter Sannas anteckningar 30/12 (`original/14`–`18`): boet på stolpen, borgmuren, linden med häck och gräs, gatstenen och fönsterluckan. Till bygget: husraden går skarvad i två djup, `polen.jpg` och `flod.jpg` speglas i skarven. Väggen runt fönsterkransen är `#f9f5ea`. Luckorna får inte täcka kransen när de är öppna: ställ dem utanför den. Papperstuppen: `tupp-bas` först, sedan `tupp-bit-01` till `-12`. Storkens underdel av näbben (`nabb`) ligger gömd och vrids 0 till 13 grader när den klapprar, aldrig åt andra hållet. Kafémannen är `130`:s `lager/kafeman.png`. Tåget är `lager/tag.png`.
5. **Ljud:** ~~Valet.~~ Klart 30/12 (Sanna: *"Ta dina förslag"*): `albatross-klapper-1`, `noshorning-puff-3`, `drak-pust-1`, `garderob-knarr-1`, `triceratops-steg-1`. Kvar att lägga i bygget: nivåerna, metallplinget (rad 42) och resten som i 140.
6. **Bygget:** efter 138–140.

## Regelkoll

- Inga djurnamn, aldrig *"Vad kan det vara?"*, inga stödrepliker, inget *"du"* om nallens handling. ✅
- Ingen härmning. Nallen reagerar på elden, som händer framför den. ✅
- Nallen fikar direkt efter fikafrågan, utan rad om mjölken (Sanna 30/12), inget "ja" från nallen, ingen gul eller vit rullgardin, mat på fat. ✅
- Maten säljs av en kaféman, och kiosken syns inte i första bilden. De senaste resorna har mest kvinnor. ✅
- Avfärden är olika vid varje stopp: 11, 17, 23, 47. ✅
- Draken avslöjas inte före stopp 4, inte heller i introt eller fikapausen. ✅
- Storken och visenten har inte varit med i någon annan resa (sökt 30/12). ✅
- Fikapausens tre saker har glidit förbi utan namn: pierogi i kiosken, papperstuppen i ett fönster, boet på stolpen efter stopp 1. ✅
- Inga människor utom kafémannen, inga flaggor, inga varumärken, ingen text på husen. ✅
- Inte i samma mix som Helsingfors (pirogen) eller Berlin (stenbjörnen).
- **Inte kollat än:** allt i bild.
