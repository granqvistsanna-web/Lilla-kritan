# Dinoland 7: Dinon hittar ett bo

Rosa dinon hittar ett bo med tre ägg. Ett hoppar ur när en jättedino går förbi, och rosa dinon blir själv ett bo åt det tills äggens mamma, en stor flygödla, kommer hem. Till sist kläcks ägget. Handlingen, replikerna och Sannas ord står i [`manus.md`](manus.md).

**Läget 25/12:** grovfilm till manus 5, 24 scener, 3:01, utan röst (replikerna som text i bild). Ungens utseende, handlingen och replikerna är godkända (25/12). Malin spelas in 28/12 (högst 2 000 tecken), inget är inspelat än. Mappen heter fortfarande `dinon-och-flygdinon`; i det som sägs heter figuren flygödlan.

```
node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon 5 55 73 101 117 145 --fraga text
node produktion/three-rum/render.mjs produktion/da2/dinon-och-flygdinon --tider
bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh
```

Stillbilder i `stills/`, tider och mått, och hela grovfilmen med effekter och musik (`dinon-och-flygdinon-grov.mp4`, går själv genom kön).

**Sannas anteckningar 25/12 kväll (åtgärdade i grovfilmen, samma längd och samma repliker):**

- **0:07–0:20, jättedinon** (*"big dino abrupt goes away"*): hon släcktes mitt i bilden vid 0:15. Nu går hon hela vägen: in till vänster, förbi bakom boet när ägget hoppar ur, och ut till höger med svansen sist. Samma sak 2:24–2:38, där hon förut försvann i klippet till ägget som knackar. Vid varje klipp har hon kommit en bit längre (`JPASS`: referenstid, z, slut, början). Stegen är längre (`jd` 1,25), och farten mäts fortfarande på fötterna.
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
