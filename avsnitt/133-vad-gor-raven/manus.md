# Avsnitt 133 – Vad gör räven?

Charad i **Kritans ord på papperet** ([`format/kritans-ord-pa-papperet.md`](../../format/kritans-ord-pa-papperet.md), film I under *Räven och lammet*): nio handlingsord. Räven leker och kastar kottar över en kulle, och någon kastar tillbaka dem. Malin gissar, ibland fel. Ingen bok, ingen sång. Förlagan är slutfilmen av [109 Vad gör älgen?](../109-vad-gor-algen/manus.md).

Idé: Sanna 2026-12-27 (*"plan more but with fox and lamm 109-ny Vad gör älgen?"*, *"use recept"*, och valet av film: *"Vad gör räven?"*). Orden, raderna och sakerna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-27 (*"Godkänn manuset"*). Förslagen under *Öppet* gäller tills Sanna säger annat | den här filen, [`rost.txt`](rost.txt) |
| 2 · Stillbilder och saker | ✅ godkända av Sanna 2026-12-27 (*"Blå, spela in"*): tolv bilder, alla nio orden går att visa med riggarna och sakerna som finns. Väggen är **blå** `#5A93C0` | [`grepp/grepp.jpg`](grepp/grepp.jpg), [`grepp/vaggfarger.jpg`](grepp/vaggfarger.jpg), *Greppen* |
| 3 · Röst | inspelad (Malin), delad i 60 filer i `assets/ljud/roster/vad-gor-raven/`. Kontrollerad 2026-12-30 med whisper och nivåmätning: rätt rad i alla 60, ingen fil börjar eller slutar mitt i ett ord. Whisper hör *även* för *räven* i 26 och 43. **Ingen har lyssnat** | [`rost.txt`](rost.txt) |
| 4 · Ljud | inlagda 2026-12-30 ur ljudbanken, inget nytt gjort. `frukt-kast-1` har två varianter i tonhöjd (0,93 och 1,07) för kottarna som kommer tillbaka, i `fframes/ljud/`. **Ingen har lyssnat** | *Ljuden* |
| 5 · Animatik | första versionen godkänd 2026-12-27 (*"Godkänn animatiken"*). Därefter Sanna samma kväll: krypningen ser *"very odd"* ut (*"im not sure if these characters ca krypa"*), *kikar* ser ut som att gömma sig (*"maybe change to hiding"*) och *viftar* ska bli tydligare. **Version 2 godkänd för inspelning av Sanna samma kväll (*"Ja, slå ihop"*):** *kikar* → *gömmer sig*, *kryper* → *springer* (Claudes förslag), *viftar* med händerna på magen och större vift. Repliklängderna är uppskattade ur texten; när röstfilerna ligger i `assets/ljud/roster/vad-gor-raven/` räknas tiderna om av sig själva | `film/animatik-tre-ord.mp4` (de tre ändrade orden, 1:14) och `film/animatik.mp4` (första versionen), båda utanför git, [`fframes/src/main.rs`](fframes/src/main.rs) |
| 6 · Scenen | förhandsvisning i 1080p byggd 2026-12-30 i fframes, 4:05 med prenumerera-kortet. **Väntar på Sannas granskning** (kortet 133, [förhandsvisning 1](https://github.com/granqvistsanna-web/lk-verkstad/releases/download/forhandsvisningar-4/133-1230-1324.mp4)). `qa-film.sh` utan anmärkning, −13,6 LUFS. Mot animatiken: introt med titeln som i 112, tassen ligger på kotten, kottarna som kommer tillbaka fångas bredvid kroppen och aldrig framför ansiktet, händerna glider till magen i *viftar*. **Omgång 2 samma dag** (Sanna: *"more engaging, better rigs and animation, more charm and fun"*, *"no contrast color for words"*): titelns ord i en färg; räven och lammet lever när de står (svansen vajar, blickar åt sidorna, öron som rycker); *smyger* på tå med paus där räven lyssnar; *gömmer sig* med tittut över stubben (i gisspausen och i närbilden); *balanserar* med tungan ute och ett "oj" i gisspausen; damm när räven landar och ramlar; *kastar* med sats och uppföljning i halvbild, klipp till helbilden när kotten släpps; *fångar* i halvbild, kotten dimper ner i bild; fartstreck och damm när de springer; svisstreck vid svansen; märkena på arket spelar sitt ord; mjuka skuggor, varmt ljus och svag vinjett. Inga nya saker, bilder eller ljudfiler. `inga_hopp` och `qa-film.sh` utan anmärkning, −13,7 LUFS, [förhandsvisning 2](https://github.com/granqvistsanna-web/lk-verkstad/releases/download/forhandsvisningar-4/133-1230-1635.mp4) ligger på kortet 133. **Omgång 3 samma kväll** (Sannas två lappar på version 1): *"arm go through item"* – kotten låg mellan underarmen och tassen, så armen såg ut att gå rakt igenom den, och i fångsten satt en lös tass mitt på kotten. Kottarna räven tar upp och kastar ritas nu före räven, så att hela armen ligger på kotten, och kotten den fångar ligger mot magen med tassarna på var sin sida. Samma genomgång: räven hoppar upp på stocken bakifrån (svansen bytte lager i ett hopp), armarna släpper kotten först när den far iväg, och lammets vänstra klöv hänger så att den inte når in i rävens svans. Viftstrecken ritas bakom figurerna. *"polish lamm svans"* – riggens svans var bara skärvan som syns utanför kroppen, vriden runt sin egen mitt. Nu en hel ulltofs efter originalteckningen (`fframes/svans.py`, bara i den här filmen), med fästet inne i kroppen, samma vita kant som resten och två vift på varje av rävens. `inga_hopp` och `qa-film.sh` utan anmärkning, −13,7 LUFS, [förhandsvisning 3](https://github.com/granqvistsanna-web/lk-verkstad/releases/download/forhandsvisningar-4/133-1230-2142.mp4) i halv upplösning ligger på kortet. Klistermärket för *springer* har kvar den gamla lilla svansen (färdig bild). **Omgång 4, 2027-01-01** (Sannas tre lappar på version 3): *"polish räven ears"* – riggens öron slutade i en kantig klump med innerörat avklippt, och det syntes när öronen fälldes ut. Nu hela bladformen ur originalteckningen med obruten kontur (`fframes/oron.py`, bara i den här filmen, samma grepp som zebrans öron fick 24/12), och öronen fälls aldrig längre ut än 20° (förut 38° i *smyger*). Klistermärkena har samma öron, och rävens öra på *gömmer sig* klipps inte längre av märkets kant. *"less with the tounge"* – tungan är borta i *smyger* och i närbilden före, och kvar på ett enda ställe: en liten spets i ca 1 s när räven börjar balansera (0:46). *"lighting looks a bit pale"* – ljuset var en krämvit slöja över hela bilden som bleknade väggen uppe till vänster i alla scener. Nu ligger det i soft-light, så att väggen har sin valda blå färg, och vinjetten är varm i stället för blågrå. `inga_hopp` och `qa-film.sh` utan anmärkning, −13,7 LUFS, [förhandsvisning 4](https://github.com/granqvistsanna-web/lk-verkstad/releases/download/forhandsvisningar-4/133-0101-1152.mp4) ligger på kortet | [`fframes/src/main.rs`](fframes/src/main.rs), `bash fframes/rendera.sh` och sedan `bash film/satt-ihop.sh` → `film/avsnitt-133.mp4` (utanför git) |

## Kort

| | |
|---|---|
| **Titel** | Vad gör räven? (avsnitt 133) |
| **YouTube-titel (förslag)** | *Vad gör räven? Smyger, kastar, springer \| Första orden för små barn \| Lilla Kritan* |
| **Figurer (2)** | **räven** ([`raven-rut`](../../karaktarer/raven-rut.md)) bär filmen, **lammet** ([`lammet-ludde`](../../karaktarer/lammet-ludde.md)) är gäst från ord 7 |
| **Plats (1)** | väggen och golvet ur receptet: färgad vägg med svagt mönster, kritstreck i nederkanten, benvitt golv `#FAF8F2`. Väggen är blå `#5A93C0` (Sanna 2026-12-27) |
| **Orden (9)** | smyger, gömmer sig, balanserar, ramlar, kastar, fångar, springer, skakar på sig, viftar |
| **Utbyggnaderna** | tyst, bakom stubben, på stocken, på rumpan, långt, kotten, genom tunneln, av sig gräset, på svansen |
| **Felgissningar (3)** | *Balanserar räven?* (kastar), *Ramlar lammet?* (springer), *Fångar räven?* (viftar). Varje felord har filmen redan lärt ut |
| **Klistermärken (9)** | djuret i handlingen, en stillbild ur riggen per ord |
| **Gåtan** | vem kastar tillbaka kottarna? |
| **Skämtet** | räven gömmer sig bakom stubben, men öronen och den stora svansen sticker ut |
| **Musik** | ingen ny: `gissa-glad-plockig` på 0,2 som i 109 |
| **Längd** | 3:58 före prenumerera-kortet |

## Saker på papperet

Från vänster till höger. Alla urklipp finns, inga nya bilder.

| Sak | Bild | Ord |
|---|---|---|
| Stubben | `stubbe/cut/stubbe.png` | gömmer sig |
| Stocken | `stock-abc/cut/stock-abc.png` | balanserar, ramlar |
| Tre kottar | `kotte/cut/kotte-v2-premium.png` | kastar, fångar |
| Tunnelkullen | `tunnelkulle/cut/tunnel-bak.png` och `tunnel-fram.png`. Figuren ritas mellan dem. Ett valv i varje ände | kastar, springer |
| Väggen, kritstrecket, grässtråna på pälsen | kod | – |

## Rader

Slingan är receptets: handlingen först → frågan → **gisspaus 2,5 s** → Malins gissning → ordet (klistermärket slås upp) → meningen → utbyggnaden → rävens svar → nästa sak.

| # | Bild | Malin säger | Ljud |
|---|---|---|---|
| – | Tomt rum. Titeln *Vad gör räven?* står på väggen i 3 s och tonas bort | – | `glimt-2` |
| 01 | Räven går in från vänster, stannar, vinkar (armen bakom kroppen) | Titta! En räv. Hej, räven! | `steg`, `rav-gullig-2` |
| 02 | Halvnära, räven ser busig ut och tittar åt höger | Vad gör räven i dag? | – |
| **1 · smyger** | | | |
| 03 | Räven smyger åt höger på tå: låg kropp, höga långsamma steg. Kameran följer. Gisspaus | Vad gör räven? | `smyg-1`–`5` |
| 04 | Helbild. Märket *smyger* | Jag vet! Smyger! | `pop` |
| 05 | Närbild fötterna, ett steg i taget | Räven smyger. | `smyg-1`–`5` |
| 06 | Halvnära. Ännu lägre och långsammare, öronen bakåt | Räven smyger tyst. | `smyg` svagare |
| | Svar: räven fnissar till. Den ser stubben och smyger in bakom den | | `rav-gullig-3`, `smyg` |
| **2 · gömmer sig** | | | |
| 07 | Bara stubben, två öron och svansen. Öronen rycker, räven duckar och kommer upp igen. Gisspaus | Vad gör räven? | `rav-fniss-4` lågt |
| 08 | Halvnära. Räven är kvar bakom stubben. Märket *gömmer sig* | Jag vet! Gömmer sig! | `pop` |
| 09 | Närbild på öronen som rycker ovanför stubben | Räven gömmer sig. | – |
| 10 | Helbild. Räven är gömd hela repliken, sedan tittar den fram, jätteglad | Räven gömmer sig bakom stubben! | `rav-gullig-2b` |
| | Svar: glatt hopp. Den ser stocken och går dit | | `hopp-mjuk`, `landa-mjuk`, `steg` |
| **3 · balanserar** | | | |
| 11 | Helbild. Räven står uppe på stocken och går med små steg, armarna ut och kroppen vajar. Gisspaus | Vad gör räven? | `tra-knarr` |
| 12 | Märket *balanserar* | Jag vet! Balanserar! | `pop` |
| 13 | Närbild fötterna på barken | Räven balanserar. | `tra-knarr` |
| 14 | Helbild. Ett steg till, svansen väger emot | Räven balanserar på stocken! | `rav-gullig-2c` |
| | Svar: räven är mallig och tittar på oss i stället för på stocken. Den vajar till | | `tra-knarr` |
| **4 · ramlar** | | | |
| 15 | Räven glider mjukt ner på rumpan bredvid stocken, blir förvånad i 1 s och skrattar. Sedan repliken. I gisspausen klättrar den upp och vajar igen | Oj! Vad gör räven? | `landa-mjuk`, `rav-gullig-3b` |
| 16 | Räven ramlar en gång till. Märket *ramlar* när den landar | Ramlar! | `landa-mjuk`, `pop` |
| 17 | Halvnära. Räven sitter med benen ut åt sidorna, fötterna syns | Räven ramlar. | – |
| 18 | Räven gungar på rumpan och skrattar | Räven ramlar på rumpan! | `rav-fniss-4` |
| 19 | Räven går **åt vänster** tillbaka till stockens början, kliver upp och går hela vägen. Repliken när den är uppe | Räven balanserar igen! | `steg`, `tra-knarr` |
| | Svar: räven hoppar ner på fötterna, stolt. Den ser tre kottar framför kullen | | `hopp-mjuk`, `landa-mjuk`, `steg` |
| **5 · kastar** | | | |
| 20 | Helbild, kullen till höger. Räven tar en kotte och kastar den i en hög båge över kullen. Den försvinner. Gisspaus, räven tar nästa | Vad gör räven? | `frukt-kast` |
| 21 | Räven stannar med kotten i tassen | Balanserar räven? | – |
| 22 | Räven skakar på huvudet | Nej! | `rav-gullig-3` |
| 23 | Den andra kotten far iväg. Märket *kastar* | Kastar! | `frukt-kast`, `pop` |
| 24 | Närbild tassen med den sista kotten, som lyfts bakåt | Räven kastar. | – |
| 25 | Helbild. Den längsta bågen, över hela kullen | Räven kastar kotten långt! | `frukt-kast` |
| | Svar, 1,5 s utan tal: räven är nöjd. Då kommer en kotte flygande **tillbaka** över kullen | | `rav-gullig-2`, `frukt-kast` |
| **6 · fångar** | | | |
| 26 | Räven gör stora ögon och tar emot kotten mot magen. Den lägger ner den, tittar upp och är beredd. Gisspaus | Och nu? Vad gör räven? | `landa-mjuk` |
| 27 | Den andra kotten kommer, räven fångar den. Märket *fångar* | Jag vet! Fångar! | `frukt-kast`, `landa-mjuk`, `pop` |
| 28 | Närbild tassarna runt kotten | Räven fångar. | – |
| 29 | Helbild. Den tredje kotten kommer i den högsta bågen, räven tar ett steg och fångar | Räven fångar kotten! | `frukt-kast`, `landa-mjuk` |
| 30 | Räven tittar på kotten, på kullen och på oss. **Gisspaus 2,5 s.** Något prasslar i tunneln | Men vem kastar kotten? | `rav-gullig-5b`, `prassel-gras-1` |
| **7 · springer** | | | |
| 31 | Lammet springer ut ur det vänstra valvet, stannar och vinkar. Räven blir glad. Lammet springer in igen | Titta, lammet! Hej, lammet! | `smasteg`, `ba-gullig-2` |
| 32 | Klipp till kullens högra ände. Lammet springer ut och bort längs väggen, kameran följer. Gisspaus | Vad gör lammet? | `smasteg` |
| 33 | Lite närmare, lammet springer fortfarande | Ramlar lammet? | `smasteg` |
| 34 | Lammet stannar, skakar på huvudet och fnissar | Nej! | `ba-gullig-3` |
| 35 | Lammet springer tillbaka. Märket *springer* | Springer! | `pop`, `smasteg` |
| 36 | Närbild benen | Lammet springer. | `smasteg` |
| 37 | Högra valvet. Räven kommer springande ut till lammet, de skrattar, och springer in tillsammans | Räven springer också! | `smasteg`, `prassel-gras-2`, `ba-gullig-3b` |
| 38 | Klipp till vänstra valvet. Räven springer ut, lammet strax efter | De springer genom tunneln! | `smasteg`, `prassel-gras-1` |
| | Svar: de stannar, tittar på varandra och ser att de är fulla av gräs | | `rav-gullig-5c` |
| **8 · skakar på sig** | | | |
| 39 | Halvnära. Räven skakar hela kroppen, små snabba vaggningar, öronen och svansen släpar efter. Några strån lossnar. Gisspaus | Vad gör räven? | `prassel-gras-1` |
| 40 | Märket *skakar på sig* | Jag vet! Skakar på sig! | `pop` |
| 41 | Närbild magen och svansen, stråna flyger åt sidorna | Räven skakar på sig. | `prassel-gras-2` |
| 42 | Helbild. Båda skakar på sig, stråna singlar ner | De skakar av sig gräset! | `prassel-gras-1`, `ba-gullig-2b` |
| | Svar: ett strå ligger kvar på lammets huvud. Räven blåser bort det | | `rav-gullig-3c` |
| **9 · viftar** | | | |
| 43 | Räven står stilla med händerna på magen, bara svansen går fram och tillbaka i stora vift. Gisspaus | Vad gör räven? | `svansvift-1` |
| 44 | Svansen stannar mitt i ett vift | Fångar räven? | – |
| 45 | Räven skakar på huvudet, lammet fnissar | Nej! | `rav-gullig-3d`, `ba-gullig-3` |
| 46 | Svansen igen. Märket *viftar* | Viftar! | `svansvift-2`, `pop` |
| 47 | Närbild svansen med den vita spetsen | Räven viftar. | `svansvift-3` |
| 48 | Halvnära räven, stora mjuka vift | Räven viftar på svansen! | `svansvift-1`, `-2` |
| 49 | Klipp till lammets lilla svans, som viftar fort. Sedan helbild: stor och liten svans i takt | Lammet viftar också! | `svansvift-4`, `ba-gullig-2` |
| **Klistermärkesarket** | | | |
| 50 | Kameran glider upp till den tomma väggen. Nio märken faller in i två rader | En gång till! | `glimt-2`, `pop` |
| 51–59 | Ett märke i taget studsar till på sitt ord, ca 2,5 s var | Smyger! Gömmer sig! Balanserar! Ramlar! Kastar! Fångar! Springer! Skakar på sig! Viftar! | handlingens ljud lågt |
| **Hej då** | | | |
| 60 | Kameran glider ner. Räven och lammet står bredvid varandra med kottarna på golvet och vinkar, räven och lammet på sina hej då | Hej då, räven! Hej då, lammet! Vi ses! | `rav-gullig-8`, `ba-gullig-8` |
| – | Prenumerera-kortet | – | – |

## Klistermärkesarket

Fem märken i övre raden, fyra i den nedre, i filmens ordning. Pastellfärgerna är 109:s.

| # | Ord | På märket |
|---|---|---|
| 1 | smyger | räven låg, ena foten högt |
| 2 | gömmer sig | räven halvt bakom stubben, båda ögonen synliga |
| 3 | balanserar | räven på stocken, armarna ut |
| 4 | ramlar | räven på rumpan, benen ut åt sidorna |
| 5 | kastar | räven med armen bakåt och kotten i luften |
| 6 | fångar | räven med kotten mot magen |
| 7 | springer | **lammet** i ett steg, fartstreck bakom |
| 8 | skakar på sig | räven på sned, strån i luften |
| 9 | viftar | räven med händerna på magen, svansen och två rörelsestreck |

## Greppen (grind 2, stillbilder)

Provade 2026-12-27 i [`grepp/`](grepp/) med JS-riggarna (`node grepp/bygg.mjs`, väggarna ur `grepp/vaggen.py`). Skala 0,78, marken på 930. Talen står i `grepp/scener.mjs`. Bara stillbilder, rörelserna är inte provade.

1. **Kryper är utbytt mot springer** (Sanna 2026-12-27: *"looks very odd"*). Figurerna är runda ägg med korta ben, så krypningen blev en hopklämd kropp på sned. Föreslå inte *kryper* för dem igen.
2. **Kullen** är 2300 px bred (hela bildfilen). I filmen är den 1,4 gånger större än i stillbilderna (`KULLE_B` 4150 i stället för 2949), så att räven går rak genom valven (Sanna 2026-12-27: *"make the opening of cave larger"*). Kast och tunnel visas i helbild, zoom 0,66–0,74.
3. **Stocken** är 640 bred. Räven ryms ovanpå i zoom 0,86, men får bara två–tre små steg.
4. **Ramlar:** räven sitter med benen ut åt sidorna och båda fötterna synliga, inte rakt fram. Raka ben framför kroppen korsades.
5. **Kotten** är 165 px, så att tassarna når den på båda sidor. Större kotte täcker nosen. Armarna ritas en gång till framför den.
6. **Gömmer sig:** stubben är 700 bred. Gömd syns örontopparna och svansspetsen, i kiket båda ögonen.
7. **Sak i tassen:** rita saken före figuren när armen sträcks ut åt sidan (hela armen på saken) och efter figuren när den hålls mot magen. Aldrig saken mellan underarmen och en lös tass ovanpå (Sanna 2026-12-30: *"arm go through item"*).

## Rörelserna

- **Finns:** gången, vinken, blinkningen, humören, svansens viftning, och skakningen på huvudet (`skaka_huvud` i `rigg.rs`).
- **Nya:** smyger, gömmer sig, balanserar, ramlar och sitter, kastar, fångar, springer (båda), skakar på sig (båda), lammets svans i takt.
- **Regler:** ingen figur vänds runt, fallet är ett mjukt glid med ett skratt, kottarna flyger alltid över kullen och aldrig mot någons ansikte.

## Ljuden

Mot [`assets/ljud/effekter/README.md`](../../assets/ljud/effekter/README.md).

| Ljud | Att veta |
|---|---|
| `rav-gullig` | godkända av Sanna 2026-11-27. **`-1`, `-1b` säger *hej* och `-8`–`8d` säger *hej då***, så `-8` används bara i rad 60 |
| `rav-fniss-4` | inte `-2`, som kan låta som *hej hej*. Inte lyssnad |
| `ba-gullig` | 2 förtjust, 3 fniss, 8 hej då. Inga egna ord antecknade |
| `smyg-1`–`5` | inte `-6` och `-7`, som är tassar på trägolv |
| `frukt-kast-1` | gjord i kod för Dinoland, inte lyssnad. Samma ljud sex gånger: variera tonhöjden lite |
| `glimt-2` | `glimt-1` är svag |

Ingen CC BY-krediterad fil används i förslaget. Kontrolleras mot filmens ljudlista före uppladdning.

## Ändrat mot tabellen i receptet

- **Tre kottar** i stället för en, så att *kastar* och *fångar* kan pågå under gisspausen.
- **Felgissningarna** på *springer* och *viftar* är bytta. *Kastar lammet?* var inte uppenbart fel, eftersom lammet just hade kastat.
- ***Skakar på sig*** i stället för bara *skakar*, som kan betyda att man fryser eller skakar en sak.
- **Ny replik: *"Men vem kastar kotten?"*** Den är filmens gåta och får en egen gisspaus.

## Längden

Uppskattning med 109:s tempo: början 12 s, smyger 17, gömmer sig 18, balanserar 18, ramlar 25, kastar 21, fångar 25, springer 32, skakar på sig 19, viftar 22, arket 26, hej då 6 = 241 s, alltså **ca 4:00**. **Med röstfilerna (2026-12-30): 238 s, 3:58.**

## Öppet

1. **Orden och ordningen:** godkänn eller byt.
2. **Räven ramlar två gånger**, för att barnet ska hinna gissa. Behåll, eller en gång?
