# Dinoland 7: Dinon hittar ett bo

Rosa dinon hittar ett bo med tre ägg. Ett hoppar ur när en jättedino går förbi, och rosa dinon blir själv ett bo åt det tills äggens mamma, en stor flygödla, kommer hem. Till sist kläcks ägget. Handlingen, replikerna och Sannas ord står i [`manus.md`](manus.md).

**Läget 29/12 förmiddag: rosa dinon står på marken i backen** (Sanna, 2:46: *"lower rosa a bit, so she doesnt float in the air"*). Kroppen lutade bara 40 % av backen, så bakbenen räckte inte ner (tassen ca 30 cm över sanden), och lyftet på 9 cm från 28/12 gjorde det värre. Nu lutar hon 70 % (`TF`, ratten `tf`), sänks 20 cm där det är brant (`SJ`, ratten `sj`) och har tassarna 2 cm ner i sanden (`UPPV` −0,02). Det gäller alla klipp i backen: 0:47–0:56 och 2:17–slutet. Hoppen i hejdå-bilden lyfter tassarna med kroppen (`upp` i stället för `luft`), och hon står 6 cm längre från boet (`zv` 0,19) så att skalbiten går fri från bröstet. När hon är vänd nedåt (`vant`) gäller 40 % som förut. Bara de två bitarna är renderade om och infogade vid nyckelbilder; ljudspåret är samma fil. Vid 2:18 är nosen upp till 4 cm för lågt på ägget i 0,2 s (`nosfolj` 38 mm). Förra filmen: `aldre/dinon-och-flygdinon-grov-rost-3.mp4`, koden före: `aldre/film-10-fore-rosa-dinon-pa-marken.js`.

**Läget 29/12 morgon: alla fem anteckningarna är gjorda.** Sanna 29/12: *"byt till "rosa dinon" i alla sju repliker, ta "En flygödla. En pteranodon!" vid 1:25 och spela in dem med Malin"*. De åtta replikerna är inspelade en gång var (343 tecken, filmen har använt 1 530 av 2 000), nivån jämnad mot första tagningen, tempot orört. `dinon-och-flygdinon-grov.mp4` är 3:25 med introt, QA utan anmärkning, −15,1 LUFS. I scenen med `c15` vänder ungen sig mot rosa dinon 0,25 s tidigare (`c15b` 1,5) och rosa dinons glada läte kommer efter repliken. Första tagningens åtta filer: `aldre/rost-tagning-1/`, förra filmen: `aldre/dinon-och-flygdinon-grov-rost-2.mp4`, koden före: `aldre/film-9-fore-rosa-dinon-replikerna.js`. Ingen människa har lyssnat. Väntar på Sannas ja; sedan byggs den riktiga filmen i fframes.

**Läget natten 28–29/12: tre av Sannas fem anteckningar på filmen med röst är gjorda i bilden.** `dinon-och-flygdinon-grov.mp4`, 3:18 med introt, samma 28 inspelade repliker. Hela listan med hennes ord står i [`manus.md`](manus.md).

- **Ny öppning (0:07):** scen 1 börjar i en närmare bild (`GA`) där rosa dinon går på ängen, hör ett pip (`p1`), stannar och lyssnar, hör ett till (`p2`) och går vidare; klippet till helbilden med boet ligger mitt i ett steg (`kl2`). Rattar: `gp1`, `gkl`, `gz0`, `gz1`, `gy`, `gz`, `gh`.
- **Rosas fötter vid boet (2:41):** `rosaP` har fått `upp` (meter): kroppen och fötternas mål lyfts lika mycket. (Ändrat 29/12, se ovan: `UPPV` är nu −0,02.) `UPPV` (ratten `ru`, 0,09) används i alla bilder där hon står uppe vid boet, eftersom kullens målade kant ligger högre än marken i 3D. Det lilla hoppet när marken skakar lyfter nu fötterna med kroppen (`gaRosa` har fått `lyft`); förr hoppades `gaRosa` över i hoppet, så att benen släppte till viloställningen. Det gäller hela filmen.
- **Skaltoppen (3:06):** `hatt(t, rz)` ersätter `hattPa` i de två sista scenerna. Ungen ruskar på huvudet (`rusk`), och vid `HATT_AV` flyger toppen av och landar vid bokanten (`HAV`, rattarna `haz`, `hay`, `har`; `hsk` är hur länge ungen ruskar före hoppet).
- **Väntar på Sannas ja:** *rosa dinon* i stället för *Rosa* (1:05) och arten vid 1:25. Förslagen med antal tecken står i `manus.md`, inget är inspelat och `rost.txt` är orörd.
- Förra filmen: `aldre/dinon-och-flygdinon-grov-rost-1.mp4`, koden före: `aldre/film-8-fore-sannas-fem-punkter.js`.

**Läget 28/12 kväll: Malins röst är inspelad och ligger i grovfilmen.** `dinon-och-flygdinon-grov.mp4`, 3:12 med introt (14 s kortare än utan röst, replikerna blev kortare än uppskattat). En tagning, 1 187 tecken av de 2 000, inga omtagningar; filerna i `rost/`, uppmätta längder i `rost-langd.json`. Räkneorden i `film.js` (`ord`) ligger på de uppmätta tiderna, och äggets pip kommer efter ordet. −15,3 LUFS (Dinoland 1: −14,8). Vad som är kontrollerat och vad Sanna bör lyssna på står överst i [`efter-inspelningen.md`](efter-inspelningen.md). Filmen utan röst ligger i `aldre/dinon-och-flygdinon-grov-utan-rost.mp4`, koden före i `aldre/film-7-fore-malins-rost.js`. Väntar på Sannas ja; sedan byggs den riktiga filmen i fframes.

**Läget 28/12 på dagen: Sannas fyra anteckningar på grovfilmen från 27/12.** Ny grovfilm `dinon-och-flygdinon-grov.mp4`, 3:26 med introt, utan röst. Samma 28 repliker. Den kommenterade filmen är `dinon-och-flygdinon-fotter.mp4`, koden till den `aldre/film-6-fore-sannas-fyra-punkter.js`.

| Hennes tid | Hennes ord | Gjort |
|---|---|---|
| 0:03 | *"lower sound of steps and start with intro"* | `rendera-grov.sh` lägger Dinolands intro (standardklippet i `../intro/rendera.mjs`, J5 = J4 med trollsländan rättad) först: **filmtid = scentid + 5,17 s**. Rosa dinons steg 10 dB lägre (`stegvol` 0,32 → 0,1): från lika starka som musiken till 10 dB under den. Äggets små tassteg 5 dB lägre (`tassvol`) |
| 2:16 | *"have mama look at egg and coo"* | när vingen tagit emot ägget vänder mamman huvudet ner mot det (`se`, rattarna `mv2`, `mn2`, `ml2`) och följer det hem. Efter Malins replik kuttrar hon tre mjuka stavelser (`ku`), och ägget piper till svar. Ljudet är `ljud/kutter-1.m4a`, gjort av `ljud/kutter.py` ur [Green Imperial Pigeon](https://freesound.org/people/TheKingOfGeeks360/sounds/855913/), TheKingOfGeeks360, CC0 |
| 3:00 | *"the legs loog very wonky, can egg at bottom hide more of legs"* | skalet sitter lågt från att ägget landat på bokanten: benen är 10 cm när det går och 7 cm när det står (`LK`, `LSITT`, förut 17). Knölarna på benen var modellens egna fötter som stack fram under skalet; ungen står nu högre inne i skalet |
| 3:02 | *"show when egg shell goes away"* | i närbilden, efter Malins replik: skalet sätter sig, fötterna dras in, det knackar två gånger och spricker uppifrån och ner (`HALV2`), halvorna faller åt var sitt håll (`halvor`): en i boet, en i sanden vid bokanten. Där ligger de kvar till slutet. Rosa dinon och mamman reser sig tvärs över klippet (`lutad`) |

**Läget 27/12, manus 6:** ägget får fötter vid 1:33, springer blint och hittar hem med Rosas hjälp (Sannas ord och hela handlingen i `manus.md`). Ny grovfilm: `dinon-och-flygdinon-fotter.mp4`, 26 scener, 3:16, utan röst. Den gamla (manus 5) ligger sedan 28/12 i `aldre/dinon-och-flygdinon-grov-manus-5.mp4` och dess kod ligger i `aldre/film-5-klacks-i-slutet.js`. Alla 28 repliker är godkända (d01–d03 av Sanna 27/12: *"ja, alla tre replikerna är godkända"*), inget är inspelat. Tiderna i avsnitten nedan från 1:24 och framåt gäller manus 5.

- **Ägget med fötter:** `benAgg` ritar ägget på två ben (`LB` benens höjd, `BB` fotens längd), `ga` låter det springa med fötter som står still i marken längs en bana av hela steg (`vag`), `tassLjud` lägger ljudet på stegen och `skarvor` är skalbitarna i sanden. Sprickorna nertill är `SPR`, den på mitten `SK`.
- **Djupet:** ägget är ett platt kort. `djup` flyttar det närmare eller längre från kameran utan att bilden ändras, så att det går framför rosa dinon men bakom bokanten.
- **Rosa dinons förvånade mun:** bara `forv`, inte `oppen`. Över 0,05 ger `oppen` den stora tuggmunnen med tänder.
- **`nfz`/`nfy`:** var på äggets skal nosen puttar när det går på fötter.

**Läget 25/12 (manus 5):** grovfilm till manus 5, 24 scener, 3:01, utan röst (replikerna som text i bild). Ungens utseende, handlingen och replikerna är godkända (25/12). Malin spelas in 28/12 (högst 2 000 tecken), inget är inspelat än. Mappen heter fortfarande `dinon-och-flygdinon`; i det som sägs heter figuren flygödlan.

```
node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon 5 55 73 101 117 145 --fraga text
node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon --tider
bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh
```

Stillbilder i `stills/`, tider och mått, och hela grovfilmen med effekter och musik (`dinon-och-flygdinon-grov.mp4`, går själv genom kön).

**Putsningen 25/12 sent** (Sanna: *"make sure all cuts are seamless and connected. Polish animations. maybe a forest to the right"*, *"remove counting animation"*). Samma längd, samma repliker och samma repliktider, så inspelningslistan gäller.

- **Skogen till höger.** Sandbacken ligger nu i skogsbrynet: dalens skogsvägg (`platser/langa-dalen/v3-lager/skog-vagg-2.png`, används där den ligger) står 3,5 m bakom boet med vänsterkanten vid z −3,2 och går ut genom bildens överkant och högerkant. Helbilderna är skog i högra 40 %, ängen där ägget rullar är öppen. Skog och inte berg: persikofärgad flygödla försvinner mot varm sten, men står klart mot mörkgrönt. Mått: `sgx`, `sgy`, `sgz`, `sgh`, dis `sgdis`; `&utanskog` stänger av den.
- **Ingen räkneanimation** (minnet *Dinoland: ingen räkneanimation*): klistermärkena, glorian runt äggen och plingen är borta. Mamman nuddar ägget med näbben, ägget vickar och piper. Räkningen hörs i Malins replik.
- **Klippen.** Förr fanns sju klipp mellan nästan lika utsnitt (0:57, 1:07, 2:01, 2:04, 2:10, 2:30, 2:52), och de såg ut som hack. Nu är varje klipp ett tydligt byte (minst 1,45 gånger större eller mindre, eller en annan plats), och där bilden inte behövde bytas är det en tagning:
  - 0:46–1:07 är en tagning (`KNA`), sedan närbilden.
  - 1:42–2:10: helbild när vingen når ner, boet när ägget rullas hem, sedan **tätt på äggen** (`AGGK`, 1,9 m) för *"Hemma i boet!"* och hela andra räkningen. Rosa dinon kliver in från vänster och tittar på.
  - 2:10–2:21 är en tagning i gruppbilden (`GRUPP`, 3,1 m): tacket näbb mot nos, mammans hopp runt och vingen om rosa dinon. Helbilden kommer först när stegen hörs (2:21), så att jättedinon syns komma, och sedan gruppbilden igen när alla hoppar.
  - 2:30–2:40: halvnära (1,9 m) på ägget som spricker med de tvås ansikten i bild, gruppbilden när fötterna kommer, närbilden på ungen.
  - 2:46 hej då-bilden är bredare (5,3 m), så att hela boet, skogen och ängen syns en sista gång.
- **Scener som börjar i rörelse.** 0:35 och 0:46 började med en stillastående dino efter ett tidshopp. Nu är hon redan på väg i första bildrutan. Före klippet 0:25 tar hon sista klivet fram och lägger nosen mot ägget, så att bilden uppifrån fortsätter i samma pose. Vid 1:39 börjar helbilden i räknebildens pose och mamman lyfter huvudet i bild.
- **Mamman vänder sig med ett litet hopp** (2:03 och 2:15), aldrig i ett klipp: förr stod hon i profil i en bild och rakt framifrån i nästa. Hon sätter sig i boet i bild (2:10) i stället för att sitta där efter klippet.
- **Skuggan och himlen hänger ihop** (1:14–1:24): skuggan glider från vänster till höger över ängen mot boet, mamman flyger åt samma håll i himmelsbilden och landar från höger.
- **Jättedinon.** Första gången går hon in från vänster, och medan vi är nära boet (0:13–0:15, där hon inte är i bild) har hon hunnit bakom skogen; i helbilden efteråt syns bara bakdel och svans försvinna in bland träden. Hon hoppar inte längre fram i något klipp där hon syns. Andra gången (2:15–2:34) är det en enda hel gång förbi (`JP2`), utan hopp.
- **`ryckkoll.mjs`** mäter det här: `node produktion/da2/dinon-och-flygdinon/ryckkoll.mjs [från till] [gräns]` listar varje kameraklipp med hur mycket utsnittet ändras (*NÄSTAN LIKA UTSNITT* under 1,4 gånger på samma plats) och varje bildruta där rosa dinons eller mammans huvud, ägget eller ungen flyttar sig mer än 60 px utan klipp. Ska sluta med *inga ryck över 60 px*. Posehopp i själva klippen syns inte där: titta på bildrutan före och efter varje klipp. Klippet 0:25 flaggas (1,3 gånger) men är ett byte från ögonhöjd till bilden uppifrån.

**Sannas anteckningar 25/12 kväll (åtgärdade i grovfilmen, samma längd och samma repliker):**

- **0:07–0:20, jättedinon** (*"big dino abrupt goes away"*): hon släcktes mitt i bilden vid 0:15. Nu går hon hela vägen: in till vänster, förbi bakom boet när ägget hoppar ur, och ut till höger med svansen sist. Samma sak 2:24–2:38, där hon förut försvann i klippet till ägget som knackar. `JPASS`: referenstid, z, slut, början (hur hon går i klippen står under putsningen ovan). Stegen är längre (`jd` 1,25), och farten mäts fortfarande på fötterna.
- **0:16–0:29, rosa dinon är orolig** (*"more worries look on face"*): oroliga bryn (`ORO_`, ritas av `brynR` som i avsnitt 2), sänkta ögonlock och vänd mun, från att ägget rullar tills hon hittar det bakom svansen.
- **Flygödlans ansikte i hela filmen** (*"mouth less happy and default and smaller eyes"*, 1:21): kortare och rakare mun (`mf`, `m0`, `m1`) och ögonen 72 % (`oga`). Hon är fortfarande glad med blundande ögon där handlingen kräver det. `flygdino.js` har fått valfria `ogonSkala` och `fran`; utan dem ser hon ut som förut, så Dinolands intro är oförändrat.
- **2:41–2:46, närbilden på ungen** (*"pink dino move down a bit"*): rosa dinons huvud kapades av överkanten. Hon lutar sig bakåt och böjer sig ner till ungen med tassarna kvar på bokanten, och utsnittet är 1,75 m i stället för 1,34. Tassarna får inte flyttas här: ett steg i den branta backen trycker tårna genom bröstet.
- **Flygödlans storlek** (24/12): 2,5 m mot rosa dinons 1,6 m, inget ändrat.

Saker i koden som inte syns på bilden men som behövs:

- **Skelettet uppdateras för hand** i `seek` (`skeleton.update()` före `r.render`). Three r160 uppdaterar benen en gång per bildruta i skuggpasset. I backen kastar rosa dinon ingen skugga, och då ritades kroppen med förra bildens ben medan ansiktet satt rätt.
- **Ägget ligger 7 cm ner i backen** (`aggLage`). Kullens målade kant ligger innanför bildens kant, annars svävar ägget.
- **Nosen följer ägget** (`nosFolj`): för varje putt räknas var rosa dinon ska stå och hur huvudet ska luta för att nosen ska ligga mot äggets baksida. Felet står i `--tider` (`nosfolj`, i mm) och ska vara högst 1 cm.
- **Mammans fötter hålls mot boets golv** i varje bildruta (`flygSta`), och näbbspetsen mäts (`nabbTill`), så att näbben når ägg 1 och 2 och rosa dinons nos. Felet står i `--tider` (`nabbfel`, i mm).
- **Äggets markskugga** (`aggSk`) är rosa dinons skuggfläck i halv storlek och visas bara på plan mark. Rosa dinons egen skuggfläck tonas bort de första 30 cm uppför backen i stället för att slockna i en bildruta.
- **Skriv aldrig `//` mitt i en rad i `film.js`.** Scenerna står på en rad var, och en kommentar stänger av resten av raden utan fel. Använd `/* … */`.
- **Rosa dinon sitter** med `rosaS` (`k` 0–1 = stå till sitta): platta tassar, ägget mot bröstet och hakan på ägget (`NIB`). Kroppen glider fram ca 20 cm medan hon sätter sig. Äggen är 72 cm höga (`agg` 0,36, Sanna 25/12), måtten till posen står i `knaprov-pose.md`.
- **Ägget framför rosa dinon** måste ritas efter henne (`over: 1`, ordning 12, hon har 11), annars hamnar det bakom benen.
- **Mammans vinge** i backen och om rosa dinon ställs med `vingV` (bara vingen till vänster i bild).
- **Rosa dinons ansikte ligger i ett eget lager överst**, så inget kan täcka det. Håll därför skalhatten och ägget fria från hennes mun, annars syns munnen ovanpå dem.
- **Ungen** läses ur `../../meshy-prov/da2-flygodleunge/` (filerna där ändras inte). `likMamma` förlänger näbben (`nabbl`) och kammen (`kaml`) när modellen laddas, ovanpå den förlängning som redan finns i `flygodleunge-rigg.glb` (`KAM` 0,6, `NABB` 0,15 i `bygg-rigg.py`). Summan är den unge Sanna godkände i filmen, så ändra inte det ena utan det andra. I fframes måste båda med. `stallU` ställer den efter posen.
- **Skalet** (`SK`) är äggets egen bild delad i sicksack: spricka, topp, botten och två ritade fötter.
- **Konturen** ritas av kritan i overlayen och fortsätter som kort (`bilder/agg-kontur.png`), så att boets kant kan ligga framför.

`index.html` läser avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`) och lägger in `film.js` sist. Three.js är bara till för att visa berättelsen före godkännandet. Den riktiga filmen byggs i fframes.

**Bilderna:** `python3 bilder/frilagg.py` gör kullen, sandryggen och äggen. `kjol` målar sanden runt kullarna (ljus sandfärg `SAND`, rundade tungor), `flackar` de lösa sandfläckarna, `pynta` gräs, kritstreck, småsten och ormbunkar. `tuva.*` och `bilder/tuva.py` används inte längre.

`inspelningslista.md` görs om med `python3 produktion/da2/dinon-och-flygdinon/inspelningslista.py` från repots rot.

**Äldre versioner** ligger i `aldre/`. Allt nedanför är proven till manus 1 (24/12): flygödlans kritlook, glid och landning därifrån används fortfarande.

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

**Kvar efter putsningen 25/12 (inte gjort):**

- **0:46, vändningen (provad 26/12, inte klar).** Koden låter nu rosa dinon hoppa runt mot ägget och börja gå ner före klippet (`vant` i `rosaP`, `tv`/`g0` i scen 7). Hoppet ser bra ut, framfötterna tar steg och `ryckkoll.mjs` hittar inga ryck över 60 px. Men från 0:45,8 till klippet 0:46,6 försvinner bakbenen in under magen, så hon ser ut att hasa ner. Mer lutning på kroppen (80 % av backen i stället för 40 %) och 6 cm högre kropp provades i stillbilder och räckte inte. Nästa försök: låt henne stå kvar vänd mot ägget utan att gå, eller lägg klippet direkt efter landningen (ca 0:45,6). Provet är `dinon-och-flygdinon-vandning-prov.mp4`, kortet har kvar filmen från 25/12 18:45 med tidshoppet. **Löst 2/1 2027:** hon vänder sig inte. Hon hoppar baklänges ner i fyra små hopp (`HN` i scen 7), lägger nosen mot ägget och scen 8 börjar i samma ställning (0:56 i filmen). Vid 0:45 backar hon förbi ägget före klippet (`bk` i scen 6).
- **Skogen står still.** Dalens vindmask (`puts-skog-vagg-2-vind.png`) är inte inkopplad här.
- **`--kontroll` (qa-3d) går inte på den här scenen:** sidan saknar `window.QA3D`. Genomskärningar är kontrollerade för ögat i stillbilder och täta bildremsor, inte räknade.
