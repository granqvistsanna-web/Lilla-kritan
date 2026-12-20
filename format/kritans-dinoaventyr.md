# Kritans dinoäventyr – seriebibeln (utkast)

**Internt namn: DA-1** (*Dino Adventure 1*, Sanna 2026-12-19). Använd DA-1 i anteckningar, filer och sessioner när serien menas; det syns aldrig i titlar eller YouTube-texter.

En berättande serie i dinosauriernas värld. En liten dinosaurie på två ben kommer bort från sin mamma och sina syskon och ska hitta hem. I varje avsnitt kommer den en bit närmare: ett hinder, en ny vän på fyra ben, en ledtråd. Kritan hjälper till genom det den ritar. På vägen lär vi oss former, räkning, lite matte, känslor och en sann sak om dinosaurier per avsnitt.

**Så läses det:** allt här är *(förslag)* från 2026-12-18 tills Sanna har bestämt. Besluten som väntar står sist, under *Att bestämma*. Reglerna i `regler.md`, `berattelse.md`, `kritans-bok.md` (Malins regler, visa–vänta–säg) och `kritans-musik.md` (världen, ljuset, kameran) gäller där inget annat står. Avstegen från `regler.md` står under *Avsteg*.

**Bildstilen** (*Dis och motljus*: ljus, djup, äng, palmer, vattenfallsberg och figurernas tunna kant) står i [`dinoaventyr-bildstil.md`](dinoaventyr-bildstil.md) och gäller alla scener.

## Serien i korthet

1. **En hjälte, ett mål.** Dinon vill hem till mamma. Det är samma vilja i alla avsnitt, så barnet vet alltid vad vi hoppas på.
2. **Ropet.** Dinon tutar med sin kam: ett kort, ljust *tut*. Långt borta svarar mamma med ett långt, mörkt *tuuut*. Ropet öppnar och stänger varje avsnitt, och mammas svar hörs lite närmare för varje gång. Barnet vet hela tiden att mamma finns och väntar.
3. **Ett avsnitt, en plats, en gäst, ett hinder, en ledtråd.** Gästen är en annan sorts dinosaurie, alltid på fyra ben.
4. **Kritan hjälper.** Den ritar en hjälpsak (fel först, sedan rätt) och sätter dagens märke på kartan.
5. **En sak att lära per avsnitt**, invävd i hindret, plus en sann sak om gästen som syns på kroppen.
6. **Vattenfallsberget** syns långt borta från första avsnittet och blir större för varje avsnitt. Där är hemma.
7. **Ingenting läskigt.** Inga köttätare, ingen jakt, inga vrål, inget mörker utom i godnattavsnittet.

## Hjälten: dinon

Figurfil: [`karaktarer/dinon-tuta.md`](../karaktarer/dinon-tuta.md).

**Arten: parasaurolophus** *(rekommenderas)*. En växtätare med näbb som en anka och en lång ihålig kam på huvudet. Kammen kan ha gett ljud ifrån sig, som ett blåsinstrument (ingen vet säkert vad den var till för, se *Faktakoll*), och en unge hade bara en låg, rund kam. Det ger serien dess motor: ungen ropar, mamma svarar, och man hör på tonen vem som är vem. Att ungens läte var ljusare är forskarnas gissning, så det hörs i ljudet men sägs aldrig som fakta.

| Art | För | Emot |
|---|---|---|
| **Parasaurolophus** *(förslag)* | kammen är ett horn: ropet bär hela serien och går att höra före bild; tydlig siluett som ingen annan figur har; växtätare; kunde gå på både två och fyra ben | långt namn (sägs bara en gång per avsnitt, som dagens ord); att just den levde i flock är inte belagt, så det sägs inte |
| Maiasaura | namnet betyder *den goda mammaödlan*; ungarna gick kanske mer på två ben och de vuxna på fyra (en hypotes); kända bon | siluetten liknar lila dinon utan något eget kännetecken, inget rop |
| Tyrannosaurus-unge | den mest kända tvåbenta, små armar är roliga | köttätare, mamman blir svår att göra snäll, tänder |

**Byggd på lila dinon** ([`dinon-disa`](../karaktarer/dinon-disa.md)): samma päronformade klump där huvud och kropp är en form, samma runda bullar längs ryggen, samma ljusa mage, ögon, kinder och mun på samma ställen (så att uttryckssidan och riggen i `produktion/fframes-bok/src/disa.rs` kan återanvändas, som `dinon-liten` gjorde). Det nya:

- **Kammen**: en kort, mjuk, rundad tub som böjer sig bakåt från hjässan. En egen del med vridpunkt, som öronen på de andra figurerna. Den visar känslan: rakt upp när dinon är glad, hänger när den är ledsen, darrar när den tutar.
- **Färgen**: rosa `#F5C5C1` med ljusrosa mage `#F8DEE1`, kam, ryggbullar och prickar i lila `#B389C9` (Sanna 2026-12-18 kväll: *"gör rosa till main character"*). Förut solgul med orange kam. Triceratopsen (gästen i 101) är också rosa men mörkare och rödare; den får vara det (Sanna 2026-12-19: *"Behåll rosa"*).
- **Lite bredare nos**, en antydan om näbben. Inga tänder, inga klor, inget vasst.
- **Ryggbullarna är stil, inte fakta.** De kommer från lila dinon. Hudavtryck av parasaurolophus visar bara små knottriga fjäll, så bullarna nämns aldrig som något arten hade.
- **Alltid på två ben, nosen i vädret.** Det är därför den kom bort: syskonen går på alla fyra med nosen i marken bakom mamma, och dinon tittar på allt annat.

**Vad den kallas:** *dinon* i det som sägs (*lilla dinon* när den står bredvid någon stor). Aldrig ett namn. Artens namn sägs en gång per avsnitt. Se *Att bestämma* 2: *lilla dinon* låter nästan som *lila dinon*.

**Rösten:** inga ord. Dinon svarar Malin med små läten, nickar, huvudskakningar och kammen, som djuren i bilderböckerna. Ropet är ett eget ljud (se *Ljudet*).

### Familjen

- **Mamma**: samma art, ~~går på fyra ben~~ upprätt på två ben (mamma-sessionen 2026-12-18), och syskonen också på två ben, *"kanske se lite annorlunda ut"* (Sanna 2026-12-18). ca 1,6 gånger så hög som dinon, med en lång kam. Samma färger som dinon (rosa och lila sedan 2026-12-18, mamma-sessionen frågar Sanna). Visas som 099:s mamma: foten eller kammen först, sedan ett glatt ansikte, aldrig hela den stora kroppen nära kameran på en gång.
- **Syskonen**: tre stycken, lite mindre än dinon, på fyra ben i en rad bakom mamma (riggen `dino-fyra` med en kamknopp). De är statister.
- Familjen syns i avsnitt 1 och 8. Däremellan hörs bara mammas svar.
- **Ny familj 2026-12-19** (Sanna: figurerna ska se mer olika ut): **två syskon**, lika stora som dinon, i **olika färger** (ett gult, ett turkosblått) och med lite olika form på huvud och kropp (ett runt och tjockt, ett långt och smalt). **Mamma** är lila, 1,6 gånger dinon, och ser vuxnare ut (litet avlångt huvud på lång hals, långa ben, lång svans, ögonfransar) men har samma rigg. Alla är pappersdockan `dino-docka.js` (`DinoDocka.FAMILJ`, prov i `familj.html` i `assets/karaktarer/dinon-tuta/premium/original/fyra-ben/lager2/`). Kodvarianterna är platshållare: nya huvuden, kroppar och mönster görs i Flow och läggs i `lager2/figurer/<id>/`.
- **Fötterna ligger plant** (Sanna 2026-12-19): ett ben som står skjuvas i stället för att vridas, så sulan alltid är vågrät. `node familj-render.mjs kontroll` mäter sulans lutning och glappet mot marken för varje figur i varje rörelse.

## Gästerna: alla på fyra ben

En gäst per avsnitt. Varje gäst har **en siluett som inte liknar någon annans** och **en sann sak som syns på kroppen**. De kallas vad de är: *triceratopsen*, *långhalsen*. Gästen kommer som fordonen i `kritans-fordon.md`: ljudet först, en del sticker fram, gisspaus 3–4 s, sedan namnet.

| Gäst | Delen som sticker fram | Det sanna som syns | Vad den hjälper med |
|---|---|---|---|
| **Triceratopsen** | tre horn över ormbunkarna | tre horn och en stor krage | räkna till tre, bära |
| **Långhalsen** (brachiosaurus) | en fot, sedan halsen upp ur bild | frambenen är längre än bakbenen, och den är hög | lyfta, se långt, högt och lågt |
| **Sköldpaddan** | en "sten" som har ögon | sköldpaddor fanns redan på dinosauriernas tid *(inte kollat än)* | över vattnet, långsam och snabb |
| **Ankylosaurusen** | en rund svansklubba bakom en sten | pansar på ryggen och en klubba på svansen | knacka loss, hård och mjuk |
| **Stegosaurusen** | en rad plattor över buskarna | plattor i två rader på ryggen | dela, skydd mot regnet |
| **Flygödlan** (pteranodon) | en skugga på marken | en flygödla, inte en dinosaurie; gick på alla fyra på marken | visa vägen uppifrån |

**Interna namn** (Sanna 2026-12-20): korta namn för filer, anteckningar och samtal om figurerna. De sägs aldrig i film, sång eller YouTube-text; där heter alla vad de är (*dinon*, *mamma*, *triceratopsen*).

| Figur | Internt namn |
|---|---|
| Hjälten, dinon | **Tuta** |
| Mamma | **Mo** |
| Gula syskonet (runt, tjockt) | **Bo** |
| Turkosa syskonet (långt, smalt) | **Li** |
| Triceratopsen | **Trissa** |
| Långhalsen | **Lisa** |
| Sköldpaddan | **Sigge** |
| Ankylosaurusen | **Anki** |
| Stegosaurusen | **Stig** |
| Flygödlan | **Flisa** |

Filnamnen byts inte (skripten läser dem); nya figurfiler får namnet i filnamnet, t.ex. `skoldpaddan-sigge.md`.

Alla görs efter receptet för djur på fyra ben (`verktyg/djur_rund.py`, `fyrben.rs`): ett dockark i Flow med klotkropp och huvud, ben och ansikte i kod. Långhalsen är för stor för bild och görs som 099:s mamma: fot och huvud som egna bilder. Gästerna är ungefär 1,2–1,5 gånger dinons höjd, runda och mjuka, med samma ansikte i kod som alla figurer.

**Sant, men inte samtidigt:** stegosaurusen och brachiosaurusen levde långt före parasaurolophus och triceratopsen. Serien påstår aldrig att de levde ihop, och det som sägs om varje djur är sant för det djuret. Se *Att bestämma* 3 och *Faktakoll*.

## Kritan

Kritan är samma krita som alltid: utan ansikte, säger inget, rör sig enligt skillen `kritan-ritar`. Den är med på tre sätt, och inte fler:

1. **Kartan** i början: kritan ritar vägen fram till dagens plats.
2. **Hjälpsaken** mitt i: fel först, sedan rätt (för liten, för stor, lagom; eller fel form, rätt form). *"Tack, kritan!"* direkt.
3. **Märket** i slutet: kritan ritar dagens ledtråd som ett klistermärke och sätter det på kartan.

Någon gång får den göra en liten omtanke (en filt i godnattavsnittet) eller ett snällt bus (`berattelse.md`).

## Världen: Dinolandet

En väg genom åtta platser, från ängen där dinon kom bort till dalen där familjen bor. Hemma är **Dinodalen vid vattenfallet**, världen som byggdes för 099 (`fframes/src/dal.rs`): sjön, bron, vattenfallet och palmerna finns redan.

```
1 Ormbunksängen → 2 Lerstranden → 3 Floden → 4 Stenporten
                                                   ↓
8 Dinodalen (hemma) ← 7 Berget ← 6 Stora bladen ← 5 Bärbuskarna
```

**Landmärket:** Vattenfallsberget med sitt vita vattenfall syns i bakgrunden på varje plats. I avsnitt 1 är det en liten spets vid horisonten, i avsnitt 7 fyller det halva himlen. Det är seriens motsvarighet till stallet som kommer närmare i 082.

**Växterna är dinosauriernas:** ormbunkar, kottepalmer, barrträd, ginkgo och stora magnolialika blommor. Gräs var ovanligt då, så marken är grön men kallas aldrig gräs, och den har inga grästuvor. Inga äppelträd, inga hus. Trollsländor och sköldpaddor får finnas. Vulkanen står långt bort och puffar bara ett litet vitt moln.

### Utseendet: Kritans musik, i lager

Samma papper, vita kanter, djup och neutrala dagsljus som `kritans-musik.md`. Ingen bok i bild. Varje plats är ett dioram av klistermärkeslager som ligger på olika djup, så att de glider mot varandra när kameran rör sig:

| Lager | Vad | Regel |
|---|---|---|
| 0 Himlen | ren, slät, mättad blå | ingen krita i himlen, molnen står nästan still |
| 1 Landmärket | Vattenfallsberget, vulkanen långt bort | en form, en färg, vit kant |
| 2 Kullarna | en eller två rader, höga, långa linjer | inga kanter som korsar varandra |
| 3 Mellanplanet | kottepalmer, ormbunksträd, stenar, platsens egen sak | få och stora, inget bakom det barnet ska titta på |
| 4 Spelplanet | dinon, gästen, sakerna | en mjuk kontaktskugga per sak |
| 5 Förgrunden | två stora blad eller ormbunkar, oskarpa | ramar in bilden, kameran kan åka genom dem |
| 6 Över bilden | papperskorn, grå vinjett högst 0,14 | inga gnistor, inget korn på enskilda saker |

- **En färg per plats**, stark och mättad (`kraftiga-bakgrunder`): ängen ormbunksgrön, lerstranden varm ockra, floden turkos, stenporten korall, bärbuskarna hallonrosa, stora bladen djupgrön, berget lila, dalen 099:s grön och turkos. Barnet känner igen platsen på färgen, som i `bakgrunder/README.md`.
- **Ljus:** `DAGSLJUS`. Vitt är vitt, himlen blå. Varmt kvällsljus bara i avsnitt 6.
- **Enkelt och minimalt, med svag krita** (Sanna 2026-12-18 om de första Flow-bilderna: *"a bit intricate and not minimal as lilla kritan often is with the subtle crayon feel"*). Det här är tolkningen, inte hennes ord:
  - **Inte platt** (Sanna 2026-12-18 om platta prov av triceratopsen och mamma: *"no flat"*). Figurerna behåller det mjuka kritdjupet som lila dinon har. Det som ska bort är detaljerna, inte djupet.
  - **Figurer:** få detaljer. Högst tre färger per figur, och **ett** kännetecken som en enkel form: kammen en slät tub. Inga näsborrar, veck eller plottriga mönster i konsten, ingen hård glans. Ansiktet i kod har lila dinons ögonstorlek. Högst tre små ryggbullar.
  - **Växter och saker:** några få stora former. En ormbunke är tre–fem breda blad med släta kanter, inte småblad. En stam har en färg. Den vita kanten går bara runt hela siluetten, aldrig runt bladen inuti.
  - **Kullarna** är hela färger, inga genomskinliga lager.
  - **Förgrunden** och *Genom bladen* är två–tre stora enkla blad, inte ett snår.
  - **I Flow-prompten:** *very simple shapes, minimal details, soft subtle wax crayon with gentle depth*, och lila dinon som stilreferens. Be inte om *flat* eller *no shading*.
  - Om växterna ska ha samma mjuka djup eller vara plattare är inte avgjort: Sanna har inte sett dem än.

### 3D-effekterna

- **Parallax och skärpedjup:** lagren glider olika fort, förgrunden och fjärran är mjukt oskarpa (`fokus()`), skärpan ligger på den som känner något.
- **Saker i 3D:** det barnet ska titta på och räkna är riktiga 3D-saker ur Sculta (stenarna, bären, ägget, formbitarna), i samma målade stil som trä-leksakerna. Figurerna är platta kort.
  - **Byggda i Sculta** (`produktion/sculta/da1-*/`, 2D-utseendet ur 101: olyst färg × textur, toonband, konturskal; stillbilder med `produktion/sculta/da1-scen/`, Sanna 20/12):
    - `da1-kottepalm`: kottepalmen, organisk lutande stam 3,3 m, breda blad, krage, tre klasar röda frukter, prickig stam; Flow-texturer på blad och frukt (*godkänd*).
    - `da1-floden`: avsnitt 3, fyra kliv-stenar + `lagom`, `for_liten`, `for_stor`, flodbank i sand, småsten; sten, sand och vatten ur Flow, rörelseprov med flytande vatten (*godkänd*).
    - `da1-barrtrad`: rak gran med fem mjuka våningar och ojämn handritad fåll, ca 6,5 m. `da1-ginkgo`: lövträd med sju mjuka lövmassor i våningar, ca 6,3 m. `da1-agg`: ägget, 0,45 m, platta lila fläckar (*godkända 20/12*). Gräs i krita ritas i kod runt trädens fot, ett förslag i `da1-scen` (inte i `lib.rs` än).
    - **Grottan** är en del av Stenporten (avsnitt 4), inte en egen plats (Sanna 20/12).
- **Platt blir 3D:** dagens märke ritas platt av kritan, växer, vänder sig som ett kort och är en 3D-sak när det landar på kartan (`till3d()` i 081).
- **Vattnet:** vattenfallet, ringar, stänk. Långa stora kurvor, inga små vågor.
- **Landet rullar** när dinon går (082): marken lika fort som stegen, kullarna långsammare, berget nästan still. Fötterna glider aldrig.

### Kameran

Sju rörelser som återkommer, så att serien får ett eget bildspråk. Skrivs som vyer med `kamera`-modulen i `kritan`.

| Rörelse | När | Hur |
|---|---|---|
| **Ner ur himlen** | introt | titeln i himlen, kameran åker ner till dinon |
| **Följet** | dinon går | landet rullar, dinon nästan still i bild, halvnära |
| **Trycket** | känslan | långsamt in till närbild, 1,5–2,5 s, står sedan still |
| **Kranen** | en stor gäst | foten först, glid upp längs benet och halsen till ett glatt ansikte |
| **Genom bladen** | en ny plats eller ett avslöjande | kameran åker mellan förgrundens blad, som viker undan |
| **Utsikten** | ledtråden, landmärket | en lugn båge på högst 10° runt dinon |
| **Kartan** | slutet | kameran lyfter rakt upp tills landskapet ligger platt som kritans karta |

Lugnt: glid är normalläget, bilderna står i snitt minst 3 s, aldrig ett klipp där någon har bytt plats, och ingen stor rörelse medan Malin ställer en fråga. Utsnitten följer `bildutsnitt.md`.

Fler grepp att välja ur (kamera, skärpa, ljus, övergångar, per känsla) står i fusklappen [`dinoaventyr-fusklapp.md`](dinoaventyr-fusklapp.md).

## Ett avsnitt

Ca 4:30–5:00. Samma delar i samma ordning varje gång.

| Del | Vad som händer | ca tid |
|---|---|---|
| **Himlen** | titeln bokstav för bokstav i himlen, en färg, kameran ner ur himlen | 0:00–0:10 |
| **Kartan** | kritan ritar vägen fram till dagens plats. Märkena från förr sitter kvar. *"Dinon letar efter mamma."* | 0:10–0:25 |
| **Ropet** | dinon tutar. Paus. Mamma svarar långt borta, och berget syns åt det hållet. *"Hör du? Där är mamma!"* | 0:25–0:45 |
| **Hindret** | platsens hinder. Dinon försöker själv först, utan ord | ca 30 s |
| **Vem kommer?** | gästen: ljudet, delen som sticker fram, gisspaus, namnet, och det sanna som syns på kroppen | ca 45 s |
| **Försök och känsla** | två snälla missar. Känslan syns i kammen och ansiktet först, sedan säger Malin den med namn, 2–3 s | ca 40 s |
| **Kritan hjälper** | hjälpsaken, fel först, sedan rätt. *"Tack, kritan!"* | ca 35 s |
| **Barnet löser** | dagens lärande är frågan som vänder berättelsen. Paus 4–5 s, sedan blir det som barnet svarade | ca 35 s |
| **Ledtråden** | hindret är förbi, och något visar vägen. Kritan ritar märket, det blir 3D och landar på kartan | ca 25 s |
| **Hej då och ropet** | hej då till gästen. Dinon går vidare, tutar, och mamma svarar lite närmare. Kritring runt dinons ansikte | ca 30 s |

Sedan prenumerera-kortet och outrot som i alla avsnitt.

### Lärandet

En sak per avsnitt, och den **är** hindret, aldrig en lektion bredvid berättelsen (`rakna.md`: berättelsen först).

| Område | Så vävs det in |
|---|---|
| **Former** | cirkel, trekant, fyrkant, stjärna, hjärta. Formen är något som ska passa, hittas eller ritas. Dagens märke har alltid en form |
| **Räkna** | en räkning ord för ord per film, och det som räknas har hänt i bild. Låga tal först |
| **Matte** | en till, dela lika, fler och färre, för liten, för stor och lagom, först och sist |
| **Känslor** | en känsla per avsnitt, med namn: ledsen, rädd och modig, arg, glad, trött, längtar, stolt. Den syns i kroppen innan Malin säger den, och någon hjälper |
| **Dinofakta** | en sann sak om gästen, sagd en gång medan bilden visar den. Artens namn är dagens ord |

### Replikerna

Malin berättar (Eleven v4, känslotaggar). Alla regler från `kritans-bok.md` och minnet gäller: inga djurnamn, rörelsen före repliken, frågor före, inga stödrepliker, inte *"du"* i berättelsen, aldrig *"Vad kan det vara?"*, inga tomma medhåll, pauser i stället för långsam röst.

- **Inget prat om att vara borttappad.** Malin säger *"Dinon letar efter mamma"* och *"Mamma är ditåt"*, aldrig *"Dinon är ensam"* eller *"Dinon hittar inte hem"*.
- **Ropet är aldrig ett ord.** Malin härmar det inte.
- **Slutrepliken är samma varje gång**, så att barnet kan säga den: *"Lite närmare mamma. Vi ses, dinon!"*

## Första säsongen: åtta avsnitt

| # | Titel | Plats | Gäst | Hindret | Kritan ritar | Vi lär oss | Känslan | Märket |
|---|---|---|---|---|---|---|---|---|
| 1 | **Var är mamma?** | Ormbunksängen | triceratopsen | dinon följer en trollslända, och familjen har gått. Ormbunkarna är för höga för att se över | en sten att stå på: för liten, sedan lagom | räkna tre horn | ledsen | fotspåret med tre tår |
| 2 | **Vems fotspår?** | Lerstranden | långhalsen | många spår i leran, vilka är mammas? | en ring runt rätt spår | former: runda spår och spår med tre tår, stor och liten | förvånad | cirkeln |
| 3 | **Över floden** | Floden | sköldpaddan | fem stenar över vattnet, en fattas | en sten: för liten, för stor, lagom | räkna till fem | rädd, sedan modig | ovalen |
| 4 | **Stenporten** | Stenporten | ankylosaurusen | vägen är stängd av en port med tre hål | formbiten som fattas: först en cirkel, sedan trekanten | former: cirkel, trekant, fyrkant i rätt hål | arg, sedan lugn | trekanten |
| 5 | **Bären** | Bärbuskarna | stegosaurusen | magen kurrar, bären sitter högt, och det finns en till som är hungrig | en korg | matte: två och en till blir tre, dela lika | glad | hjärtat |
| 6 | **God natt, dinon** | Stora bladen | långhalsen igen | det regnar och blir kväll | ett tak: för litet, sedan ett stort blad, och en filt | blöt och torr, räkna tre stjärnor | längtar | stjärnan |
| 7 | **Uppför berget** | Berget | flygödlan | en lång backe och trötta ben | trappsteg | högt och lågt, först och sist | trött, sedan stolt | fyrkanten |
| 8 | **Hemma!** | Dinodalen | mamma och syskonen | sjön mellan dinon och boet | bron (099:s) | räkna familjen: alla är hemma | älskad | alla märken blir en bild |

- **Avsnitt 1 är piloten** och har hela formeln, också avskedet från familjen i första minuten. Familjen går lugnt vidare i sin rad, ingen blir rädd, och mammas svar hörs innan Malin hunnit säga att någon är borta.
- **Avsnitt 6** är seriens godnattfilm: dinon lägger sig på sidan under bladet, mamma svarar en sista gång, vilor på högst 4 s.
- **Avsnitt 8:** vännerna hörs en sista gång, var och en med sitt ljud, och kartan med alla märken blir en bild av hela vägen.
- Serien kan fortsätta efter hemkomsten med utflykter från dalen, med samma gäster.

## Ljudet

- **Dinons rop:** en kort, ljus, mjuk ton, som en liten okarina. **Mammas svar:** samma ton, lång och mörk, med lite eko. Görs som effekter (Openverse först, sedan ElevenLabs utan ord i prompten) och whisper-kollas så att inget låter som ett ord. Inte `tuta-tut` och inte leksakstutet.
- **Dinons småläten:** en egen familj i ljudbanken, ljusare än lila dinons `rar-*`.
- **Gästerna** hörs innan de syns: tugg, tunga steg, en knackning, vingslag.
- **Musik:** ingen ny utan Sannas ja. Se *Att bestämma* 5.

## Så byggs det

- **Motor:** fframes (`format/fframes.md`), från 099:s `fframes/` som förlaga: `dal.rs` (världen), `rorelser.rs` (gång, nick, skak, hopp, sträcka sig, kram, vinka), `mamma.rs` (stor dinosaurie nära), `disa.rs` (riggen dinon ärver).
- **En delad värld:** lagren, landmärket, växterna och kartan byggs en gång som en modul för serien, och varje avsnitt byter färg, platsens sak och vyerna.
- **Figuren** görs och riggas med skillen `lk-figur`, gästerna med `djur_rund.py`, 3D-sakerna med skillen `sculta`.
- **Grindarna** som i `kritans-bok.md`: manus, bilder, röst, ljud, animatik, scenen.

### Piloten behöver

| Nytt | Hur |
|---|---|
| Dinon | Flow med `disa-djup.jpg` som referens, sedan `lk-figur` |
| Mamma och syskonen | samma art på fyra ben, `djur_rund.py`; mamma också som fot och huvud nära |
| Triceratopsen | `djur_rund.py` |
| Ormbunksängen | lagren i kod, ormbunkar och kottepalmer i Flow |
| Kartan | i kod, med kritans väg och märkena |
| Ropet och svaret | effekter |

## Avsteg från `regler.md`

- **Fler nya saker än två** i piloten (en ny värld och fyra nya figurer). Efter piloten är det en ny plats och en ny gäst per avsnitt.
- **Längden** är 4:30–5:00, som bokavsnitten, inte 3–4 min.
- **Introt** är titeln i himlen, som Kritans musik, inte logotypen och titelkortet.
- **Genom bladen** och **Kartan** är nya övergångar utöver zoom, kritsvep, moln och kritiris.
- **Ingen lilla bilen** gömd i bilden. En trollslända kan ta dess plats: *"Såg du trollsländan?"*

## Faktakoll

Varje sak som sägs om en dinosaurie ska stå här med källa innan manuset godkänns. **Källkollen gjordes 2026-12-18** (efter den första kollen samma dag): varje rad är läst mot ett museum, ett universitet eller en artikel, och Wikipedia står bara som andra källa. *(utdrag)* betyder att sidan stängde ute automatisk läsning, så raden bygger på artikelns sammanfattning i sökträffen och en annan källa som säger samma sak. Öppna den själv innan den används i en film.

**Källorna:**
[NHM Parasaurolophus](https://www.nhm.ac.uk/discover/dino-directory/parasaurolophus.html) ·
[NHM Triceratops](https://www.nhm.ac.uk/discover/dino-directory/triceratops.html) ·
[NHM Stegosaurus](https://www.nhm.ac.uk/discover/dino-directory/stegosaurus.html) ·
[NHM Ankylosaurus](https://www.nhm.ac.uk/discover/dino-directory/ankylosaurus.html) ·
[NHM Brachiosaurus](https://www.nhm.ac.uk/discover/dino-directory/brachiosaurus.html) ·
[NHM Maiasaura](https://www.nhm.ac.uk/discover/dino-directory/maiasaura.html) ·
[NHM flygödlor](https://www.nhm.ac.uk/discover/the-truth-about-pterosaurs.html) ·
[NHM fotspår](https://www.nhm.ac.uk/discover/dinosaur-footprints.html) ·
[NPS Denali, hadrosaurspår](https://www.nps.gov/dena/learn/nature/edmontosaur.htm) ·
[UCMP Berkeley, krita](https://ucmp.berkeley.edu/mesozoic/cretaceous/cretaceous.php) ·
[Nature News 2005, gräs](https://www.nature.com/news/2005/051114/full/news051114-13.html) ·
[Farke m.fl. 2013, PeerJ 1:e182](https://peerj.com/articles/182/) *(utdrag)* ·
[Nature News 2013, Joe](https://www.nature.com/articles/nature.2013.13987) *(utdrag)* ·
[Mueller m.fl. 2025, Canadian Journal of Earth Sciences, doi 10.1139/cjes-2024-0162](https://doi.org/10.1139/cjes-2024-0162), via [CBC](https://www.cbc.ca/1.7617179) *(utdrag)* ·
[NHM sköldpaddor 2020](https://www.nhm.ac.uk/discover/news/2020/may/turtles-230-million-years-will-they-survive-climate-change.html) *(utdrag)* ·
[Naturhistoriska riksmuseet, faktakort *Vem är dinosaurie*](https://www.nrm.se/download/18.2f29ed12190a282774e9a7b7/1723188955304/Vem%20%C3%A4r%20dinosaurie%20-%20faktakort%20f%C3%B6r%20utskrift.pdf) ·
[NE, triceratops](https://www.ne.se/uppslagsverk/encyklopedi/l%C3%A5ng/triceratops) ·
[Dinosaur Park Formation](https://en.wikipedia.org/wiki/Dinosaur_Park_Formation) och [Sauropod hiatus](https://en.wikipedia.org/wiki/Sauropod_hiatus) (Wikipedia, andra källa)

| Sak | Läge | Källa | Så säger vi |
|---|---|---|---|
| Parasaurolophus åt växter och hade näbb | stämmer | NHM Parasaurolophus: *"lived on a diet of plants"*, näbb och tandbatterier | *"Dinon äter blad."* |
| Kammen var ihålig, med ett rör från näsborrarna | stämmer | NHM Parasaurolophus | – |
| Vad kammen var till för | **ingen vet säkert.** NHM nämner att känna igen varandra, ljud och värmereglering. Ljud är en av förklaringarna, inte den ledande | NHM Parasaurolophus: *"Nobody knows for sure what the crest was for."* Sv. Wikipedia säger *troligen ljud* (andra källa, svagare) | Malin säger att *dinon* tutar med kammen, aldrig att arten gjorde det |
| En unge, "Joe" (Kaiparowits-formationen, Utah, beskriven 2013), hade en låg, halvrund kam | stämmer. Åldern: **troligen under ett år**, ungefär en fjärdedel av den vuxnas storlek | Farke m.fl. 2013, Nature News 2013 *(utdrag)* | syns i bilden: dinons kam är kort och rund |
| Ungens läte var ljusare än den vuxnas | en gissning, ingen källa säger det | – | hörs, sägs inte |
| Kunde gå på två och fyra ben | stämmer, men **mest på fyra**: *"It probably spent most of its life walking on all fours, but it could raise itself onto its back legs."* | NHM Parasaurolophus | dinon på två ben är stil och sägs inte |
| Ungar gick mer på två ben, vuxna på fyra | en hypotes för maiasaura, inte belagd. NHM skiljer inte på unga och vuxna. Inget om parasaurolophus | NHM Maiasaura | sägs inte |
| Levde i flock | inte belagt för parasaurolophus (NHM säger inget) | NHM Parasaurolophus | sägs inte. Familjen är berättelse |
| Bullar längs ryggen | inte belagt. Hudavtryck visar *"scaly, pebbled skin"*. Att den saknade bullar står ingenstans, men inget fynd visar några | NHM Parasaurolophus | stil från lila dinon, sägs inte |
| Levde för ca 77–73 miljoner år sedan i Kanada och USA | stämmer (tidigare stod 76–73) | NHM Parasaurolophus | sägs inte i filmerna |
| Triceratops: tre horn, krage, näbb, växtätare | stämmer: *"With its three horns, parrot-like beak and large frill"*, *"a herbivore – a plant eater"* | NHM Triceratops | *"Triceratopsen har tre horn."* *"Triceratopsen äter växter."* (101) |
| Stegosaurus: plattor i två rader, taggar på svansen, växtätare | stämmer: plattorna stod *"alternately on either side of the spine"*, *"spiked tail"*, *"plant-eater"*. **Antalet taggar** står inte hos NHM (sv. Wikipedia: två par) | NHM Stegosaurus | *"Stegosaurusen har plattor på ryggen."* Inget antal, och taggarna ritas runda eller inte alls |
| Ankylosaurus: pansar och svansklubba, växtätare | stämmer: *"bony plates covering its body and a heavy club at the end of its tail"*; klubban var till försvar | NHM Ankylosaurus | *"Ankylosaurusen har en klubba på svansen."* |
| Brachiosaurus: frambenen längre än bakbenen, hög | stämmer: *"front legs … were longer than its back legs"*, *"a very tall plant-eating dinosaur"*. Att halsens hållning är omdiskuterad hittades inte hos NHM | NHM Brachiosaurus | *"Långhalsen är hög."* Hur den höll halsen sägs inte |
| Flygödlor är inte dinosaurier, pteranodon hade inga tänder, de gick på alla fyra på marken | stämmer: *"the toothless pterosaur Pteranodon"*, och fotspår visar att de gick på alla fyra. Riksmuseet kallar dem flygödlor och skiljer dem från dinosaurierna | NHM flygödlor, Riksmuseets faktakort (*Ramphorhynchus … var en ödla. Det var en flygödla*) | *"Flygödlan kan flyga."* |
| Stora runda spår är en långhals | stämmer: sauropodernas spår var *"wide and circular with five toes"* | NHM fotspår | visas i bild |
| Spår med tre breda tår är en sådan som dinon | stämmer: *"Hadrosaur footprints can be identified by three broad toes"*. NHM: fotfolkets (ornitopodernas) spår är rundade med breda tår och utan klomärken, och det är nästan omöjligt att säga exakt vilken art som gjorde ett spår | NPS Denali, NHM fotspår | märket i 101: fotspåret med tre runda tår, *"Ett fotspår med tre tår."* |
| Ormbunkar, kottepalmer, barrträd och de första blommorna | stämmer: *"forests of ferns, cycads, and conifers"*, blommorna spreds från ca 100 miljoner år sedan. Ginkgo står inte hos UCMP | UCMP Berkeley | syns i bilden. Ginkgo kollas före den ritas |
| Trollsländor | stämmer, också på dinons plats och tid: en trollsländevinge från Dinosaur Park Formation, ca 75 miljoner år | Mueller m.fl. 2025 *(utdrag)* | syns i bilden (101) |
| Gräs | fanns, men var en liten del av födan. Stora gräsmarker kom först för ca 25 miljoner år sedan | Nature News 2005 | marken kallas aldrig gräs och har inga grästuvor |
| Sköldpaddor fanns på dinosauriernas tid | stämmer: sköldpaddorna kom för ca 230 miljoner år sedan. Riksmuseet visar *Proganochelys*, *"en av de första man känner till"* | NHM sköldpaddor 2020 *(utdrag)*, Riksmuseets faktakort | avsnitt 3 |

**Vilka levde samtidigt som parasaurolophus?** Av gästerna ovan: ingen. Triceratopsen och ankylosaurusen levde för 68–66 miljoner år sedan, ca fem miljoner år senare (NHM). Stegosaurusen och brachiosaurusen levde för 152–145 miljoner år sedan (NHM), långt tidigare. Pteranodon levde för ca 86–78 miljoner år sedan, mest i Kansas (Wikipedia, ingen bättre källa hittad). De som faktiskt levde på samma plats och gick på fyra ben, i Dinosaur Park Formation för ca 76,5–74,4 miljoner år sedan, är mindre kända: centrosaurus och chasmosaurus (horn och krage), euoplocephalus och edmontonia (pansar). Någon långhals fanns inte där då: i Nordamerika saknas säkra fynd av långhalsar från den tiden (*sauropod hiatus*), tills alamosaurus kom i slutet av krita (Wikipedia, andra källa).

**Svenska namn (kollade 2026-12-18):**

| Ord | Läge | Källa |
|---|---|---|
| *triceratops* | stämmer, skrivs som det latinska namnet: *"Triceʹratops, ett släkte noshornsdinosaurier"* | NE |
| *stegosaurus* | stämmer, Riksmuseet använder det som vanligt ord: *"en sorts stegosaurus"* | Riksmuseets faktakort |
| *flygödla* | stämmer: *"Det var en flygödla"* | Riksmuseets faktakort |
| *ankylosaurus*, *brachiosaurus*, *parasaurolophus* | stämmer, skrivs som de latinska namnen | sv. Wikipedia (ingen svensk faktakälla hittad) |
| *anknäbbsdinosaurie* | **rätt form är anknäbbsdinosaurie**, inte *andnäbbs-* (eller *hadrosaurid*) | sv. Wikipedia (ingen svensk faktakälla hittad) |
| *långhals* | barnboksord. Fackordet är *sauropod*, och *långhalsdinosaurie* förekommer. Ingen svensk faktakälla hittad som säger *långhals* | sv. Wikipedia |
| *trollslända* | stämmer, ordet som Kommittén för svenska djurnamn använder | [ArtDatabanken, SLU](https://slu.se/globalassets/ew/subw/artd/3-det-har-gor-vi/artnamntermer/trollslandor-faststallda-korr-2012-11-09.pdf) *(utdrag)* |
| *kottepalm*, *ormbunke*, *ginkgo* | stämmer | sv. Wikipedia |

## Att bestämma

| # | Fråga | Förslag |
|---|---|---|
| 1 | **Arten** | parasaurolophus |
| 2 | **Färgen och vad den kallas** | ~~solgul~~ **rosa** (Sanna 2026-12-18), *dinon*. *Lilla dinon* låter nästan som *lila dinon*, så färgnamnet *rosa dinon* är ett alternativ som följer blå och röda dinon |
| 3 | **Gästerna** | de kända favoriterna, fast ingen av dem levde samtidigt som parasaurolophus. Alternativet är djuren från dess egen tid (centrosaurus, chasmosaurus, euoplocephalus, edmontonia), men de är okända för barn och föräldrar, och då finns varken triceratops, stegosaurus eller en långhals |
| 4 | **Seriens namn** | *Kritans dinoäventyr* som format, *Dinon hittar hem* i titlarna |
| 5 | **Musik** | en kort egen vinjett till introt vore värd en ny låt, annars lånas takter ur en befintlig |
| 6 | **Omfånget** | piloten först (avsnitt 1), sedan 2–3 innan resten planeras |

3D-versionen av dinorna (Meshy, toonljus, 2D-ansikte, gång med fötter som står kvar) görs enligt [3d-dinor.md](3d-dinor.md).
