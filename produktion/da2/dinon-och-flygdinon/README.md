# Dinoland 7: Dinon hittar ett bo

Rosa dinon hittar ett bo med tre ägg. Ett ägg rullar iväg, och hon rullar hem det med hjälp av kritans tre svampar. Sedan kommer äggens mamma hem, en stor flygödla. Planen och manus 2 (utkast) står i `manus.md`.

**Läget 24/12 kväll:** berättelsen är omskriven efter Sannas idé (*"flying dino should be larger. maybe rosa finds nest with eggs and rolls lost egg back to nest and the big flying dino mama comes home"*). Inget är godkänt: inte berättelsen, replikerna, namnet, platsen eller mammans storlek. Inget är inspelat.

- Manus 1 (skuggan, Utsiktsstenen, studsen på svamparna) ligger i `aldre/manus-1-skuggan.md`.
- **Allt nedanför beskriver provet till manus 1.** Kvar att använda: flygödlan i kritlook, glidet, landningen, skuggan och svamparnas bilder. Utsiktsstenen och studsen faller bort.
- `stills/stor/` har två stillbilder med flygödlan i mammans storlek (`&fs=1.9`, ca 2,1 m): `ark-stor.jpg`. Mappen heter fortfarande `dinon-och-flygdinon`.

## Grovfilmen till manus 2 (natten 24–25/12, inte sedd av Sanna)

`film.js` är hela manus 2 som grovfilm: 22 bilder, 2:54, utan röst. Replikerna visas som text i bild (`?text`) och håller de uppskattade längderna i `rost-langd.json`. Inget är inspelat och inget har kostat krediter.

```
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon 2 10 39 58 97 107 111 118 126 138 156 161 --fraga text
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon --snabb --fraga text
node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon --tider
bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh
```

Den första ger stillbilder i `stills/`, den andra förhandsvisningen (960×540, 15 bilder/s), den tredje tider och mått (nosens höjd, äggets varv, rastplatserna). Den fjärde gör hela grovfilmen med effekter och musik, `dinon-och-flygdinon-grov.mp4`: den går själv genom `rendera-plats.sh`, har text i bild, ingen röst och inget prenumerera-kort.

`film.js` är ett fragment och kan inte kontrolleras med `node --check`. Stillbilder och `--tider` tar ca 15 s på en kärna och behöver inte gå genom kön.

Två saker i koden som inte syns på bilden men som behövs:

- **Skelettet uppdateras för hand** i `seek` (`skeleton.update()` före `r.render`). Three r160 uppdaterar benen en gång per bildruta i skuggpasset. I backen kastar rosa dinon ingen skugga, och då ritades kroppen med förra bildens ben medan ansiktet satt rätt.
- **Ägget ligger 7 cm ner i backen** (`aggLage`). Kullens målade kant ligger innanför bildens kant, annars svävar ägget.
- **Nosen följer ägget** (`nosFolj`): för varje putt räknas var rosa dinon ska stå och hur huvudet ska luta för att nosen ska ligga mot äggets baksida, även över svamphattarna och där backen börjar. Felet står i `--tider` (`nosfolj`, i mm) och ska vara högst 1 cm.
- **Mammans fötter hålls mot boets golv** i varje bildruta (`flygSta`), och näbbspetsen mäts (`nabbTill`), så att näbben når ägg 1 och 2 och rosa dinons nos. Felet står i `--tider` (`nabbfel`, i mm).
- **Svamparna i backen ritas på rosa dinons väg** (som ägget) och 8 cm ner i sanden. På sitt riktiga djup, 60 cm bakom vägen, hänger de bredvid backen i bild. Den på plan mark står på sitt riktiga djup.
- **Äggets markskugga** (`aggSk`) är rosa dinons skuggfläck i halv storlek och visas bara på plan mark. Rosa dinons egen skuggfläck tonas bort de första 30 cm uppför backen i stället för att slockna i en bildruta.
- **Skriv aldrig `//` mitt i en rad i `film.js`.** Scenerna står på en rad var, och en kommentar stänger av resten av raden utan fel. Använd `/* … */`.

`index.html` läser avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`) och lägger in `film.js` sist. **Three.js här bara för att kunna visa berättelsen före godkännandet**: rosa dinon, kritlooken och flygödlan finns redan där. Den riktiga filmen byggs i fframes när berättelsen är godkänd.

Val som gjordes i natt, alla öppna för Sanna:

| Val | Så blev det | Varför |
|---|---|---|
| Sandkullen | Flow-bilden ×2,4: ca 6 m bred, boets kant 2,5 m upp | backen ska vara en riktig uppförsbacke för rosa dinon |
| Ägget | 36 cm högt, rullar ett helt varv mellan rastplatserna | det ligger alltid på sidan när det vilar |
| Svamparna | 38, 46 och 54 cm, en per rastplats, 60 cm bakom rosa dinons väg | ägget puttas över hatten och vilar mot den |
| Mamman | `&fs=2.3`, ca 2,6 m hög stående | tydligt större än rosa dinon, ryms i helbilden |
| Rosa dinon | går alltid åt höger, klipp när ägget rullat tillbaka | gångkoden ur avsnitt 5 har bara det hållet |
| Över kanten | ägget lyfts med nosen i en mjuk båge | inget går genom boets kant |
| Fonden | sandås med palmer (`bilder/sandfond.png`, `&utanfond` tar bort den) | platsen blir Sandbacken, inte samma äng som avsnitt 1 |
| Rösten | ingen, bara text i bild | inspelning kostar krediter och väntar på Sanna |
| Öppningen | rosa dinon kommer in vid 0:01, ägget rullar ut vid 0:09, önskan sägs vid 0:14 | önskan ska sägas inom 15 s |
| Rundorna | ägget rullar tillbaka så fort nosen släpper, kritan ritar en svamp per runda | ett ägg som väntar ensamt i backen ser ut att sitta fast i luften |
| Den ledsna stunden | huvudet sjunker, ögonen blir blanka, 1,9 s vila efter repliken | den ska synas men inte dröja |
| Ägget hoppar ut igen | mamman vänder sig och gapar, ägget vickar och piper på svampen | det är ägget som vill säga hej då, inte en olycka |
| Skrattet | först nära de tre äggen som vickar, sedan helbild när vingarna breds ut | bilden på orden: *"Nu vickar alla tre!"* |
| Himmelsbilden | mamman flyger från höger till vänster, boet med tre ägg syns nere i bild | samma håll som skuggan och landningen |
| Räkningen | näbben rör ägg 1 och 2 och nickar ovanför ägg 3, siffran står kvar tills nästa kommer (1,2 s per ägg) | ägg 3 ligger intill hennes fötter, näbben når det inte utan att huvudet vrids runt |
| Klippet 0:45 | rosa dinon står i backen, efter klippet på plan mark vid ägget | hon går bara åt höger, så vägen ner visas inte |
| Tacket | näbben nuddar rosa dinons nos, båda blundar | det är filmens varmaste bild |
| Slutringen | stannar runt båda ansiktena innan den stängs, 60 px högre och 90 px större än ansiktenas mitt | mammans kam och båda ögonen ska vara med |
| Backens utsnitt | ett utsnitt (`SLUTT`, 5,4 m högt) i andra försöket och alla tre rundorna, hela boet i bild | målet för puttandet ska synas; rosa dinon blir 25 % av bildhöjden |
| Första svampen | närbild på ägget mot svampen och rosa dinons ansikte direkt efter fångsten, hon pustar ut och blundar | första fångsten ska få en reaktion, och *"Nu kan rosa dinon vila"* ska synas |
| Efter närbilden | klipp direkt till nästa runda | en halv sekund tillbaka i helbild såg ut som ett klippfel |
| Andra försöket | ägget puttas förbi den plats där översta svampen sedan står, och rullar ner framför henne | *"Nästan uppe!"* ska stämma, och ägget går inte genom kroppen |
| Leken | andra öglan är nästan dubbelt så stor som den första | två likadana puttar gav inget skämt |
| *"Tack, kritan!"* | kritan kommer in igen uppe till höger, svajar och flyger ut | bilden på orden |
| Mamman kommer | rosa dinon står redan nedanför backen och tar två steg bakåt | att backa hela backen såg ut som rädsla |
| Efter landningen | mamman ser ner på rosa dinon och ler, rosa dinon ler och viftar (2 s) | ankomsten ska vara varm |
| I boet | mamman makar sig 20 cm mot mitten när hon lägger sig | vingspetsen hängde utanför boets kant |
| Ägget kommer hem igen | mamman följer ägget med blicken och blir glad när det landar | hon stod stilla i 3 s och huvudet hoppade i klippet |
| Över kanten (ändrat) | bågen är 36 cm hög, förut 55 | ägget såg viktlöst ut |
| Skrattet (ändrat) | närbilden visar äggen och rosa dinons ansikte, mamman bara som kropp bakom; större vick i otakt | äggens vickande syntes inte bakom mammans ansikte |
| Hej då | rosa dinon hoppar två gånger, mamman vinkar med vingen | vinkningen gick inte att läsa |

### Granskningarna i natt

Två nya Opus-granskare utan mitt resonemang: en läste texten, en såg filmen i 6 bilder/s mot `format/dinoland.md`. Textens nio ändringar står i `manus.md`. Av filmens 25 punkter är 19 rättade i `film.js` (tabellen ovan). Kvar:

- **Första svampen** är en platt hatt nästan utan fot och kan läsas som en sten. Det är Flow-bilden; en ny bild kostar krediter.
- **Sandkullens och åsens fot** är en rak linje mot gräset. Det är bildernas kant, inte kod.
- **Boet ensamt i 5,5 s** i början (0:03–0:09): ägget vickar, piper och hoppar ut i den bilden, så den fick vara.
- **Rosa dinons bortre öga** som en mörk strimma vid 0:19 kunde jag inte se i mina bilder. Inte kontrollerat i 30 bilder/s.
- **Mamman har inget eget ljud** när hon kommer. Ett nytt ljud kostar krediter.

`inspelningslista.md` har replikerna med tider för Malin och Brage, och görs om med `python3 produktion/da2/dinon-och-flygdinon/inspelningslista.py` (från repots rot) när tiderna eller replikerna ändras.

## Stillbildsprovet

```
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon 0 1 2 3 4 5 --sida prov.html
```

Bilderna hamnar i `stills/prov/`. `stills/jamfor-dinoland-1.jpg` har två av dem bredvid bildrutor ur Dinoland 1.

| Bild | Vad den visar |
|---|---|
| 0 | flygödlan i Dinolands kritlook bredvid rosa dinon |
| 1 | helbilden: Utsiktsstenen, tre svampar, flygödlan på stenen, rosa dinon nere |
| 2 | högst upp i studsen, samma kamera |
| 3 | samma ögonblick halvnära: nos mot näbb |
| 4 | skuggan på gräset, kameran snett uppifrån |
| 5 | flygödlan flyger lågt bredvid rosa dinon |

`prov.html` läser avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`, ändras inte) och lägger in `prov.js` sist i den. Three.js används här för att scenen redan har rosa dinon och kritlooken; filmen ska byggas i fframes.

## Rörelseprovet

```
LK_FPS=30 bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon --sida prov.html --fraga rorelse --snabb --ut produktion/da2/dinon-och-flygdinon/rorelseprov-snabb.mp4
```

28 s, raka klipp, samma scen med `&rorelse`:

| Tid | Vad |
|---|---|
| 0:00–0:08 | studsen i helbild: tre hopp uppför svamparna, sedan höga studsar på jättesvampen. Hatten sviktar under henne. |
| 0:08–0:12 | samma studsar halvnära: nosen når näbben högst upp |
| 0:12–0:20 | flygödlan glider in från höger, bromsar med ett vingslag, landar på hyllan, fäller vingarna och tittar ner |
| 0:20–0:28 | vingslagen: hon kommer lågt, svänger runt framför rosa dinon med krängning och flyger ut. Skuggan följer med på gräset. |

Rosa dinons hopp är avsnitt 1:s `hoppPose`. Flygödlans flykt och landning är portade ur `da1-flygodla/index.html` till scenens mått.

## Filerna

- `flygdino.js` är flygödlans rigg och ansikte som modul, portad ur `produktion/meshy-prov/da1-flygodla/index.html`. Modellen och texturen läses därifrån.
- `bilder/original/` är Flow-bilderna (Nano Banana, 0 krediter, med Dinoland 1:s stenar och palm som stilreferens). `python3 bilder/frilagg.py` gör `svamp1–3.png`, `sten.png` och `matt.json`. `svampar-tunn.jpg` och `sten-tunn.jpg` är första omgången med tunnare linje (kan tas bort när de nya är godkända).
- `python3 bilder/konturer.py` gör `bilder/teckning.json`: det kritan ritar för varje svamp (konturen i ett drag, hattens underkant och två eller tre prickar, i bildens pixlar, för `ritBana` i `verktyg/kritan-ritar.js`). `bilder/teckning-koll.jpg` visar strecken över bilderna.
- `prov.js` ställer upp de sex bilderna. Rattar i adressen: `fs` (flygödlans storlek), `sh` (stenens höjd), `glapp` (nos till näbb), `ra` (texturen oplattad).

## Mått i provet

| | cm |
|---|---|
| rosa dinon | 157 hög, 185 lång, 46 mellan fram- och bakfötter |
| flygödlan (skala 0,8) | 88 hög stående |
| svamparna | 50, 85 och 125 höga; hattarna 101, 102 och 115 breda |
| Utsiktsstenen | 260 hög, hyllan på 248 |
| studsen | rosa dinons fötter på 167, alltså 50 över jättesvampens hatt; nosen 8 från näbben |

## Val jag gjorde utan att fråga

- **Svamparna:** Flow-varianten med plattare hattar (v2), blåvioletta med gräddvita prickar. De syns mot gräset och krockar inte med rosa dinon eller flygödlan.
- **Stenen:** den högre varianten (v1), 2,6 m. Lägre sten gör att rosa dinon nästan når upp av sig själv, och då finns inget hinder.
- **Flygödlans storlek:** 0,8 av modellen. Vid 0,62 blev hon 15 % av bildhöjden i helbilden, för liten för en av två huvudfigurer.
- **Flygödlans textur** plattas med samma `plattTextur` som rosa dinon, och konturskalet är rostbrunt (`#8c3f24`) och lika tjockt i bild som rosa dinons.
- **Flygödlans mun i studsen:** glad och öppen. Den runda förvånade munnen såg ut som en näsborre på näbben.
- **Skuggan** är scenens riktiga skugga av 3D-modellen, inte en ritad fläck. Den får därför flygödlans form.

## Rättat efter första omgången (24/12)

- **Kraftigare krita:** svamparna och stenen är omritade i Flow med palmen som stilreferens och första omgången som formreferens. Samma former och mått, men tjock mörk kritlinje och synliga kritstreck som palmen i Dinoland 1.
- **Vingfliken vid halsen:** stående håller hon vingarna längre bak mot ryggen (0,9 i stället för modulens 0,5). Då göms den bortre vingen bakom kroppen.

## Inte kontrollerat

- Rörelsen är provad i förhandsvisning (960×540), inte i full storlek och inte i fframes. Ljuden i provet (boing, vingflax, landa-mjuk) är valda på namnet, inte avlyssnade.
- Kritan som ritar svamparna är inte animerad. Strecken finns, ritscenen återstår.
- Flygödlan kan inte gå och har ingen start från marken. Manuset kräver inget av det, men det är inte provat i scenen.
