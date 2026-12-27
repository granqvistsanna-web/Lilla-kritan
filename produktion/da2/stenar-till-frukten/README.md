# DA-2: Stenar till frukten – scenen (steg 1, 2026-12-20)

**Receptet för nästa avsnitt:** [`format/dinoland.md`](../../../format/dinoland.md). Hela filmen renderas med `rendera-hel.sh`.

Handlingen och replikerna står i [`plan.md`](plan.md). `index.html` är en kopia av [`../enkel-scen/index.html`](../enkel-scen/index.html) (Rosie i 2D-look, ansiktet, gångarna, riggtestet) med palmen och trappan tillagda längst ner.

- **Palmen:** [`produktion/sculta/da2-kottepalm/`](../../sculta/da2-kottepalm/), en kopia av DA-1-palmen med längre fruktstjälkar (1,05 m ut från toppen i stället för 0,62) och lägre krans som hänger mindre. Annars kommer stammen in i trappan och bladen når Rosies huvud. DA-1-palmen är orörd.
- **Stenarna:** [`produktion/sculta/da2-trappsten/`](../../sculta/da2-trappsten/), en enhetssten (1 × 1 m, platt ovansida) som skalas per steg: 0,95 m bred, 0,9 m djup (rymmer fötterna), 1,25 m mellan stenarnas mitt.
- **2D-looken på sakerna:** platt färg med tre svaga ljusband och en kontur i sakens mörkare ton, tjock lika mycket i bild oavsett skala.

## Platt 2D med Flow-bilder (standard, Sanna 20/12)

*"lets try flat 2d look and use tree from flow and stones from flow"*, *"make a bg we can use too"*. Palmen, stenarna och bakgrunden är Flow-bilder (Nano Banana 2.1, 0 krediter, projektet `da2-stenar-till-frukten`) i `flow/`:
- `palm.png` ur `palm3-flow-v2.jpg`: kort stam, klasarna direkt under kronan utan stjälk (Sanna 20/12: *"the fruit on gren looks odd, lower tree trunk and have no fruit on stck like that"*). Förut `palm2-flow-v1.jpg` (hög stam, klasen på lång stjälk) och `palm-flow-v1.jpg` (klasar lika stora som Rosie). `stenar-flow.jpg` → `sten1–3.png`. `bakgrund.jpg` (v2, lugnast). De andra tagningarna ligger bredvid.
- `python3 flow/matt.py palm3-flow-v2.jpg` friläggar (ingen vit kant, glipor mellan bladen genomskinliga) och skriver `flow/matt.json`: var den vänstra klasens underkant och stammens fot sitter i bilden.
- I scenen är palmen och stenarna platta bildskivor som vänder sig mot kameran och ritas bakom Rosie, som pappersfigurer i lager. Klasens underkant hamnar 2,50 m upp över nosen på sten 3; stenarna är 1,15 m breda och sträcks till 0,36 / 0,72 / 1,08 m. Bakgrunden täcker hela bilden och står still; 3D-marken är gömd, Rosies skugga och mjuka skuggor under stenarna och stammen ligger kvar.
- `?saker=3d` visar Sculta-palmen och Sculta-stenarna i stället.

## Måtten (palm i skala 1)

| | |
|---|---|
| Rosie | 0,72 × 1,56 × 1,90 m (b × h × l) |
| Nosen, sträckt hals | 1,44 m (i vila 1,20) |
| Klasens underkant | 2,50 m |
| Stenarna | 0,36 / 0,72 / 1,08 m, stegen 0,36 m (0,23 × Rosies höjd) |
| Nosen under frukten | marken 1,06 · sten 1: 0,70 · sten 2: 0,34 · sten 3: når (−0,02) |
| Stammens fot | 1,47 m från den tredje stenens mitt |

Den tredje stenens höjd räknas ur klasen och nosen, de andra är en och två tredjedelar av den. Byt palmens storlek med `?palm=0.8` så följer stenarna med.

## Kommandon

```bash
node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten 0 --fraga 'bild=hel'
```
`bild=hel|mark|sten1|sten2|sten3`, `&text` skriver måtten i bilden. `--tider` ger måtten som json, `&svep` provar palmen vriden −90…90° runt klasen och mäter närmaste blad till Rosie, `&vrid=…` vrider den. Stillbilderna (`stills/`) ligger inte i git.

## Steg 2: hoppet (`?film=hopp`)

Rosie hoppar från marken upp på sten 1, 2 och 3 och sträcker sig mot frukten mellan hoppen (12,3 s). Ett hopp tar 1,25 s: huk, avstamp, en båge (`&bage=0.3` m över raka linjen) som landar på nästa stens höjd, landning med fjädring. Kameran följer halvnära med 0,4 s eftersläp och lyfts med henne. `&koll` kontrollerar varje bildruta att ingen fot går in i en sten eller marken (`fotkoll` i `--tider`, 0 = inget).
```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --snabb --fraga 'film=hopp' --ut produktion/da2/stenar-till-frukten/hopp-prov.mp4
```

## Steg 3: kritan ritar stenarna (`?film=runda`)

Före varje hopp ritar kritan nästa sten (31 s, `runda-prov.mp4`): in uppifrån höger, konturen och de två glansfläckarna i ett `ritBana`-drag (första stenen 3,2 s, sedan 2,6 s), väntar, fyller stenen inifrån med gnistor, flyger ut; stenen blir riktig med en liten studs och får sin skugga. Rosie står och tittar på, sedan hoppet och sträckningen från steg 2. Teckningen ligger i SVG-lagret ovanpå bilden, på stenkortets plats i bild.
- Konturerna: `python3 verktyg/kontur.py flow/stenN.png flow/stenN-kontur.json --krymp 14 --mitt`, glansfläckarna som vridna ellipser: `python3 produktion/da2/stenar-till-frukten/flow/glans.py` (från scenmappen: `python3 flow/glans.py`).
- Kameran: halvnära (`&kamh=2.9`, bildens höjd i m); medan kritan ritar glider den så att Rosie och hela den nya stenen syns.
- Live-uppspelningen i sidan går bara utan `?film` (eller med `&live`); annars krockar den med renderns seek.
```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --snabb --fraga 'film=runda' --ut produktion/da2/stenar-till-frukten/runda-prov.mp4
```

## Steg 4: hela filmen utan röst (`?film=hel`)

63 s (`hel-prov.mp4`), samma delar som steg 2–3 med början och slut runt:
- **0–5,2 s** Rosie går in med hundgången (fasen ur sträckan, fötterna står still). **5,2–8,6** tittar upp mot frukten, nyfiken; kameran glider ut så att Rosie och frukten syns i samma bild. **8,6–15** sträcker sig, ett litet hopp på stället, når inte, ledsen.
- **15–44,6** de tre rundorna (kritan ritar, studs, hopp, sträcker sig).
- **44,6–50,6** närbild: hon når frukten, nappar och tuggar, glad, gnistor vid nosen. **50,6–55,6** tittar i kameran och nickar (tack). **55,6–63** glad, svansen viftar, kameran zoomar ut till hela trappan och palmen.
- Slutet (öppet i planen): Rosie stannar överst och äter där. Frukten är en del av palmbilden, så ingen klase plockas.
- Kamerans vyer står i `KAMVY` (segment, mål, bildens höjd i m), övergångarna är mjuka (1 s).
```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --snabb --fraga 'film=hel' --ut produktion/da2/stenar-till-frukten/hel-prov.mp4
```

## Bakgrunden följer kameran (Sanna 20/12)

*"the bg dont follow so it looks like the assets like stones and dino glide around"*: Flow-bakgrunden delas vid horisonten (`horisont` i `flow/matt.json`, mätt av `matt.py`). Himlen och kullarna är en fond oändligt långt bort (följer kamerans läge, nederkanten i ögonhöjd). Ängen är en riktig mark i ängens färger med få runda platta fläckar, och dimman i ängens färg möter fonden vid horisonten. Kameran står nästan i ögonhöjd (`&kamy=0.03`, förut 0,12), så horisonten ligger nära mitten som i bilden.

## Steg 5: röst, ljud och musik (20/12)

Malin i en tagning (v4, `rost.txt`, `ljud/tagning-1.mp3`), delad till `assets/ljud/roster/stenar-till-frukten/s01–s14`. Tiderna räknas ur segmenten i `?film=hel` (blocket `Steg 5` i `index.html`): dinons läte först, Malins replik 0,9–1,3 s efter handlingen. Ritljudet `krita-ritar` under varje teckning, `tindra` på fyllningen, `hopp-mjuk`/`landa-mjuk` på hoppen, `mums` när hon äter, `dino-natur` lågt under, dinotemat (`dino-jingel-b`, `dino-badd`, `dino-slut`) i bakgrunden. Rundorna fick längre svans (repliken före hoppet) och sträckningen 3 s, så filmen är 68,5 s.

Filmen med ljud: `render.mjs … --snabb --ut` ger en stum bild, `--bara-ljud` ger `stenar-till-frukten-effekter.wav`, sedan läggs de ihop med ffmpeg.

**Ätandet** (Sanna 20/12: *"we need better eating animation"*): munnen öppnas mot klasen, hon nappar ett bär (bäret syns i munnen, klasen gungar efter), sänker huvudet, tuggar fem gånger med putande kinder och glada ögon, sväljer och fnissar.

**Blicken** (Sanna 20/12: *"looking up isnt actually looking at fruit"*): `sikta(mål, w)` vrider halsen och huvudet så att linjen ögon → nos pekar på målet: frukten när hon spanar och sträcker sig, stenen medan kritan ritar. Målet flyttas lite mot kameran så att ansiktet syns. På sten 3 bara till 55 %, eftersom klasen hänger rakt ovanför.

## Början, sista steget och ätandet (Sanna 20/12, kväll)

- **Spring och hopp i takt** (*"can rose run at start and maybe jump to music"*): springklippet `../enkel-scen/dog-run.json` 0–2 s (1,8 m/s, bromsar 0,9 s, fasen ur sträckan), sedan tre glada hopp som landar på jingelns basslag 2,64 / 3,32 / 4,0 s (`HOPP_LAND`, mätt ur `dino-jingel-b`: slag var 0,68 s).
- **Inte rakt under frukten** (*"dont stand with head directly under fruit"*): klasen hänger strax framför nosen i en halv sträckning snett framåt-uppåt (`NA_K`, `NA_FRAM`); stenhöjderna är oförändrade. `bett` och `bett_d` i `--tider` mäter nosen mot klasen i bettet (0,10 m).
- **Tänder** (*"show teeth in mouth on open mouth"*): öppen mun är mörk inuti med rosa tunga och två vita tänder upptill, större när hon äter.
- **Klasen före och efter** (*"this is fruit with and without 2 grapes"*): `flow/klase.py` gör `klase-hel.png`, `klase-utan2.png` och `palm-utan-klase.png` (palmens vänstra klase bortplockad) och skriver måtten till `matt.json`. Klasen är ett eget kort på klasens plats som byts när hon nappar; de två druvorna syns i munnen tills hon stänger den.
- **Enklare frukt** (*"use simpler fruit instead"*): `klase2-hel-orig.webp` (klasen) och `klase2-bit-orig.webp` (de tre druvorna hon nappar, på samma plats). `flow/klase.py` gör klasen efter bettet: den hela minus druvorna och det som då inte sitter fast, med mörk kontur i snittet. Druvorna ur bilden (`klase-bit.png`) ritas i munnen i halv storlek tills hon stänger den.
- **Introt putsat** (*"polish motion on intro"*): hon lutar sig bakåt och lyfter huvudet när hon bromsar, hoppen är olika höga (0,75 / 1 / 1,45, det sista på slutackordet) med huvudet uppsträckt i luften, mellan hoppen nickar hon i takt, och efteråt lugnar hon ner sig och svansen saktar in.
- **Jämn kamera** (*"intro run is a bit not smooth, maybe bc camera follows up and down"*): kameran följer nivån hon står på (`nivaY`: marken eller sten 1–3, mjukt mellan nivåerna i hoppen), inte kroppens studs.
- **Tid för reaktioner** (*"Have malin comment after dino sees food and kritan ritar … need more time for reactions"*): dinon reagerar först (läte, ansikte) och Malin kommer 1–1,5 s efter; `titta` 5 s, kritan ritar 1,8 s innan *"Kritan ritar något"*, 2,2 / 1,8 / 1,4 s mer efter varje sten, sträckningen 4,2 s. Filmen är 76,5 s.
- **Intro i Kritans musiks stil** (*"add intro in the style of kritans musik"*): 4,2 s i himlen (himlen ovanför bilden i dess översta färg), titeln *Stenar till frukten* bokstav för bokstav i en färg (fruktens röda, vit kant, Fredoka) mitt i bild med pop, sedan åker titeln ut uppåt och kameran ner till Rosie som springer in (`PITCH`). Ljud: ängen, fåglar, dinobädden tonar in, svisch. Hela filmen flyttas 4,2 s; `&utanintro` ger filmen utan introt.
- **Lång version, akt 1 och 2** (`?film=hel&lang`, manus-lang.md, Malins nya tagning i `assets/ljud/roster/stenar-till-frukten-lang/`): två hopp mot frukten, springer till palmen och puttar på stammen med pannan (palmen gungar, löv dalar), trollsländan (3D-modellen från 101, `produktion/sculta/da1-trollslanda`) kommer ur bladen och svävar framför henne, ingen frukt, hon vänder sig (förbi kameran, så ansiktet syns) och springer tillbaka. Stenarna i rött, gult och blått (`flow/farga-stenar.py`), siffrorna 1–3 som klistermärken på stenarna när Malin räknar. Fotkollen flaggar springet tillbaka över platsen där sten 3 ritas senare; stenen finns inte då.

## Akt 3: lilla dinon (`?film=hel&lang`, 21/12)

Efter *"Tack, kritan!"* (46,6 s, i stället för den gamla zoomen ut; filmen utan lång-flaggan är oförändrad):
- **Lilla dinon** är det gula syskonet (`../../meshy-prov/da1-syskon-gul/syskon-gul3-rigg.glb`) i skala 0,9, med samma platta stil (`plattTextur`, konturskal i `#b5651d`). Gången är syskonets IK-gång räknad i gruppens eget rum (`lillaIK`), så att samma IK också ger hoppen (fötterna på ytan i huken, indragna i luften) och fungerar när hon är vänd. `lillaSula` lyfter kroppen om en häl skulle gå under ytan.
- **Ansiktet** `ansikteLilla()` ur syskonets `ansikte.json` (allt i `neck1`): mörka ögon med glans, glad båge, blink, aprikosa kinder, mun och näsborrar i `#5a2e1a`, öppen mun när hon tuggar. Ingen ögonskugga, inga fransar.
- **Handlingen** (sekunder in i akten, `akt3()`): 0–7 hon går in, Rosie ser henne (*"Titta! Där kommer lilla dinon."*) · 7–12 hon tittar upp, sträcker sig, når inte, ledsen (*"Lilla dinon når inte."*) · 12–13,6 Rosie nyper en klase till · 13,6–17,3 vänder sig och hoppar ner 3 → 2 → 1 med druvorna i munnen · 17,3–21 nosarna möts vid `A3.MOTE` och druvorna går över, Rosie har kvar några (*"Dinon delar med sig."*) · 21–26 de tuggar (*"Mums! Nu äter de båda."*) · 26–31,4 Rosie upp på den gula stenen, lilla dinon fram och upp på den röda, båda vänder sig mot kameran · 31,4–38,4 dansen: små hopp på dinobäddens slag (0,357 s, vart fjärde slag var, vartannat mellan dem) med huk och svikt i klockkurvor (*"Nu dansar de på stenarna!"*) · 38,4–43,4 de vinkar med huvudet och svansen (*"Hej då, lilla dinon!"*, lilla dinon piper först, Rosie säger hej på sin nick) · 43,4–46,6 kritringen sluts runt Rosies ansikte till svart (Kritans musiks mjuka ring, iris 0 / 1,0 / 1,5 / 2,2 s). Slutmusiken (`dino-slut`) börjar vid vinket.
- **Ljud:** `pip-dino` och `pip-dino-trott` för lilla dinon, Rosies `dinon-*`, `mums`, mjuka hopp och landningar. Malin 0,6–1,4 s efter handlingen.
- **Kameran** i akten: `A3.kam` (helbild när hon kommer, halvnära när hon sträcker sig, närbild när Rosie nyper, tvåbild vid druvorna, sedan stenarna).
- **Kontroll:** `node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --tider --fraga 'film=hel&lang&koll'` ger `fotkoll.rosie_akt3`, `fotkoll.lilla` (sulorna mot stenarna och marken, 0 = inget) och `fotkoll.dinor` (närmaste hudpunkter när dinorna är nära, 9 = aldrig nära; `nosar` = nosarnas avstånd vid överlämningen, 0,43 m). 21/12: 0 / 0 / 9.
- **QA och fler vinklar (21/12):** `qa-film.sh` på långa versionen: bilden stod helt still 3–4 s två gånger (tittar upp, sträcker sig) → `andas()` (svansen svänger, bröstet andas) och darr på tå när hon sträcker sig; ljudet låg på −24 LUFS → normaliseras till −14 LUFS i ihopläggningen (`-af loudnorm=I=-14:TP=-1.5:LRA=11`); trollsländan kommer in framifrån, aldrig över hennes huvud. Nya vinklar i akt 3: Rosies blick ovanifrån på lilla dinon som kommer, och motbilden lågt bakom lilla dinon upp mot Rosie högst upp. Provat och borttaget: kritan över Rosies axel (kritans ritplan står mot kameran, ovanifrån hamnar stenen över hennes huvud) och hjältebild underifrån när hon når (hakan syns, munnen ser sur ut).

## Akvarellprovet (`&akvarell`, 21/12)

Sanna 21/12: *"try creating new bg and tree and dino texture in water color style we tried in test"* (101:s akvarellprov, arkiverat i `avsnitt/101-var-ar-mamma/ARKIV.md`). Med `&akvarell` hämtas bilderna ur `akvarell/` i stället för `flow/`; utan flaggan är allt som förut.
- **Bakgrunden och palmen** är Flow-bilder (Nano Banana 2.1, 0 krediter): `bakgrund-flow.jpg` (dagens bakgrund för kompositionen, 101:s `3-dalen-hel.jpg` för stilen) och `palm-flow.jpg` (`palm3-flow-v2.jpg` + 101:s `2-trad.jpg`). `python3 akvarell/bygg.py` friläggs palmen (alfa ur avståndet till vitt, färgen räknad tillbaka från papperet), gör `palm-utan-klase.png` och klasen (hel, efter bettet, biten = tre hela druvor framme nere till vänster, cirklarna mätta för hand) ur palmen själv, tonar himlens översta rader mot en jämn färg (ingen skarv i låga vinklar), mäter horisonten (tuschlinjen), ängens färger och himlens färg, gör marktexturen `ang-tex.jpg` (en speglad bit av ängen) och skriver `akvarell/matt.json`.
- **Rosies textur** `akvarell/dino-tex-akvarell.png` (`python3 akvarell/dino-tex.py`): samma UV som `dino-tex-krita.png`, prickarna bort, kornet utslätat, mjukare färg, svaga lavyrpölar och papperskorn (101:s `farg/dino-akv.py`). Konturen är en tunn mörkbrun tusch (`#5a3a2e`, 0,009).
- Jämförelsen med första provet: `akvarell/jamfor-nu-akvarell.jpg` (`python3 akvarell/jamfor.py`).

**Omgång 2 (Sanna 21/12: *"try creating watercolor version of bg and assets for this video and apply watercolor effect on characters too"*).** Bakgrunden och palmen ur omgång 1 behölls (de passade redan).
- **Stenarna** (bara `&lang`, de färgade): `akvarell/stenar-flow.jpg` är en Flow-bild (Nano Banana 2.1, 0 krediter, 2K) med `flow/stenar-flow-v2.jpg` för formerna och `palm-flow.jpg` för stilen: röd, gul och blå lavyr, tunn brun tusch, två glansovaler. `python3 akvarell/stenar.py` friläggs dem som palmen (bara det tuschlinjen omsluter, så att lavyren som blött ut under botten försvinner), skriver `sten1-rod.png`, `sten2-gul.png`, `sten3-bla.png`, kritans konturer `stenN-kontur.json` (`verktyg/kontur.py --krymp 14 --mitt`) och måtten under `stenar` i `akvarell/matt.json`. Glansovalerna (kritans detaljstreck) är **mätta för hand** i `GLANS` överst i skriptet: lavyrens ljusa fläckar är lika ljusa som glansen, så ljusheten räcker inte. `index.html` läser stenarna ur `STEN_DIR` (`akvarell/` med `&akvarell&lang`, annars `flow/`).
- **Figurerna** får `akvMat()` (i `index.html`, bara med `&akvarell`): samma lavyr på alla tre. Färgen får mjuka pölar ur ett brus i kroppens eget vilorum (sitter fast på kroppen, rör sig inte, inga UV-sömmar), lite mot papperets färg, och pigmentet samlas djupare mot konturen (torkkanten, där ytan vänder sig bort från kameran). Inget rörligt korn, ingen boil.
  - Rosie: akvarelltexturen ovan + `akvMat` (pölar 0,05). Tusch `#5a3a2e`, 0,009.
  - Lilla dinon: hennes platta fält (`plattTextur`) med mjuka gränser (`akvSkikt`, färgerna flyter i varandra) + `akvMat` (pölar 0,09, papper 0,1). Tusch `#6e4426` (i stället för `#b5651d`), lika tunn som Rosies. Torkkantsringar provades och togs bort: de blev små maskar på kroppen.
  - Trollsländan: `akvMat` på kroppen, tunnare och mörkare tusch (`#2f3a52`, 0,006 i stället för `#2C5A86`, 0,009).
  - **Papperskorn** över hela bilden: ett fast lager (multiply, 10 %), som papperet i rum2, inte korn per sak. Figurerna står på samma papper som bakgrunden.
  - Rattar i adressen: `akvpol` (Rosies pölar, 0,05), `akvkant` (torkkanten, 0,12), `akvkorn` (papperet, 0,1; 0 stänger av).
- Stillbilderna i `akvarell/stills/`, filmen `akvarell/akvarell-prov.mp4` (förra: `akvarell-prov-forra.mp4`):

```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --snabb --fraga 'film=hel&lang&akvarell' --ut produktion/da2/stenar-till-frukten/akvarell/akvarell-prov.mp4
```

**Feedback på omgång 2 (Sanna 21/12, gäller akvarellprovet och långa versionen):**
- **Kritgräs** (0:09, *"make tree more blended with some small crayon grass strokes as bottom … crayon details strokes at grass all over, not overdone"*): `python3 akvarell/gras.py` (körs sist i `bygg.py`) ritar små tuvor i vaxkrita och en svag grön lavyr vid stammens fot i `palm.png`/`palm-utan-klase.png` (utgår från `*-utan-gras.png`, så att den kan köras om), och gör `gras-1..6.png`. I scenen (bara `&akvarell`) står 46 glesa tuvor som kort på ängen, inte på Rosies väg (x = 0) eller vid palmen.
- **Charm och humor** (0:58): hon vinglar till när hon landar på varje sten (bröstet gungar, svansen svänger för balansen, stora ögon); på sten 2 stampar hon med framfoten och putar med kinderna när hon inte når.
- **Blick i kameran** (1:00): på sten 1 tittar hon i kameran när hon inte når, i stället för upp (`KAMBLICK`).
- **Svävade** (1:49): motbilden bakom lilla dinon tittade längs Rosies kropp underifrån, så de platta stenkorten syntes; nu från sidan i ögonhöjd.
- **Överlämningen putsad** (1:57): förberedelse, bugning fram, en liten puff nos mot nos, efterstudsning, sedan vickar hon på huvudet och svansen viftar; lilla dinon putar med kinderna och gör ett litet glädjeskutt.
- **Dansen borttagen** (2:07): efter klättringen vänder de sig mot kameran och vinkar direkt (akt 3 är 39,6 s, förut 46,6). Malins *"Nu dansar de på stenarna!"* ligger inte med. Koden för dansen (`a3dans`) finns kvar.

**Mer djup (Sanna 21/12: *"to akvarell look for oppotunities to add some more depth, maybe a bit mre saturated tree, hills, shadows"*):**
- **Palmen och klasarna** mättare (1,3) och lite mer kontrast, **kullarna och buskarna** vid horisonten mättare (1,7). De främre gröna kullarna blir mest mättade och lite mörkare, och de bortre lila mindre, så att avståndet syns (luftperspektiv). Ängen och himlen är orörda. Det görs av `python3 akvarell/djup.py [--palm 1.3] [--kullar 1.7]`, som alltid läser de orörda bilderna i `akvarell/utan-djup/`, så att flera körningar inte lägger på varandra. `bygg.py` kör den sist med `--ny`. Kör den med `--ny` också efter `gras.py` ensam, eftersom `gras.py` skriver om `palm.png`.
- **Skuggorna** (bara `&akvarell`, `akvPolRita` i `index.html`): Rosies och lilla dinons fotskuggor, stenarnas och stammens skuggor är en sval blågrön lavyr (`#2c5462`) med en svag torkkant i stället för den gröna gradienten. De är mörkare, så att de syns mot den varma ängen. Solskuggan på marken är också blågrön och starkare (0,4 i stället för 0,3). Ratt i adressen: `akvskugga` (0,4).

## Feedback 21/12 (långa versionen): Dinoland, akt 1 omgjord

- **Titeln** är *Dinoland* med *Avsnitt 1* under (`&avsnitt=…` byter raden), och **jingeln börjar vid 0:00** i introt. Dinobädden börjar när jingeln tagit slut (`BADD.start` 2,4 s in i filmen, 6,0 med `&utanintro`); dansen i akt 3 räknar slagen därifrån.
- **Inga hopp i början:** hon springer in med öppna ögon (`UT.glad` 0,45 = leende med öppna ögon) och stannar och andas (`stopp`).
- **Grodperspektivet** står ovanför marken (kameran låg under marken, så fötterna stod i luften).
- **Längtan** (titta 3,6–6 s, närbild): stirrar på frukten, trampar med framfötterna, slickar sig om munnen (`slick`), svansen viftar, ett längtande läte.
- **Hoppen under frukten** (`hoppar`, `HJ`): hon springer till palmen först. Förberedelse (huken byggs upp, huvudet gungar), två hopp, och i det andra reser hon sig på bakbenen. Efter landningen står hon en stund på bakbenen och sträcker sig (`resa(a)` vrider framdelen upp runt bakfötterna), sedan blir hon ledsen.
- **Trollsländan** (`trollBana`/`trollLage`) kommer 3,4 s in i `skaka` och pilar rakt och snabbt mellan sex svävpunkter runt kronan. Kroppen är vågrät, och den ritas framför bladen när den är närmare kameran än kronan, annars bakom dem. Sedan svävar den framför Rosie och flyger bort. Kameran visar kronan (Rosies huvud nere i bild) och sedan en närbild. Det surrar (`trollslanda-surr`). Rosie säger *oj* först och Malin säger repliken när trollsländan har synts en stund.
- **Inget spring tillbaka:** hon vänder sig och bilden klipper till frukten (`tillbaka`, 1,6 s). När kritan kommer står hon redan på sin plats.

## Kritprovet (`&kritig`, 21/12)

Sanna 21/12: *"lets try a subtle crayon texture instead of akvarell"*. Samma recept som akvarellprovet, i mjuk vaxkrita: med `&kritig` hämtas bilderna ur `kritig/` i stället för `flow/` (stenarna bara med `&lang`, som akvarellens). `&akvarell` vinner om båda står i adressen; utan flaggan är allt som förut.
- **Bilderna** är Flow-bilder (Nano Banana 2.1, 0 krediter, projektet `da2-stenar-till-frukten`, 2K), dagens platta bild för formen och `assets/bakgrunder/angen/angen-v4.png` (den mjuka kritängen) för stilen: `bakgrund-flow.jpg` (`flow/bakgrund.jpg`), `palm-flow.jpg` (`flow/palm3-flow-v2.jpg`), `stenar-flow.jpg` (`flow/stenar-flow-v2.jpg`, röd / gul / blå, tunn kritlinje i stenens mörkare ton, två glansovaler).
- `python3 kritig/stenar.py` och sedan `python3 kritig/bygg.py` (kopior av akvarellens skript) friläggs, mäter och skriver `kritig/matt.json`, palmen, klasen (hel, efter bettet, biten), bakgrunden, `ang-tex.jpg`, stenarna och kritans konturer `stenN-kontur.json` (`verktyg/kontur.py --krymp 14 --mitt`). Två ändringar mot akvarellen: i kanten räknas alfa ur pappret i ett band på 4 px (annars blev papperets vita prickar en ljus kant runt palmen och druvorna), och vita prickar i ytan dras 60 % mot omgivningen (subtilare korn). Akvarellens steg som tog bort lavyr utanför tuschlinjen behövs inte. **För hand:** de tre druvorna i biten (`DRUVOR` i `bygg.py`) och glansovalerna (`GLANS` i `stenar.py`): kritans glans är svag och kornig, så ljusheten räcker inte.
- **Figurerna** behåller sina platta fält. Korn och textur per sak (även kritdrag som följer saken) har avvisats två gånger (6/12, 074 och 049), så kritkänslan kommer bara från två saker som inte sitter på figuren:
  - **Kritpapper** över hela bilden: ett fast lager (multiply, 12 %, blocket efter akvarellens papperskorn i `index.html`), fint korn plus papperets tänder (korta ljusa snedstreck). Samma mönster som akvarellens papper: det står still, figurerna och bakgrunden ligger på samma papper.
  - **Mjuk kritig kontur:** `konturMaterial` med `&kritig`: lite mörkare och tunnare (`#8e2f52`, 0,011 i stället för 0,013), tjockleken varierar ±8 % fast på kroppen (ingen boil), och linjen bryts av papperets tänder (ljusa prickar fasta i bilden, 30 %). Lilla dinons kontur (`#b5651d`) får samma brytning; trollsländan är orörd.
  - Ingen line boil, inget rörligt korn, Rosies och lilla dinons texturer är oförändrade.
  - **Kritskuggning på kroppen** (Sanna 21/12: *"can we paint some crayon shading on some parts"*, alltså korn per sak igen, på hennes begäran): `kritKropp()` lägger mörkare snedstreck i kroppens egen färg på undersidan (hake, hals, mage, ben) och svagt mot konturen, ojämnt pålagda och brutna av papperets tänder. Strecken räknas i kroppens vilorum, så de sitter fast och boilar inte. Rosie och lilla dinon, inte trollsländan. Ratt `kritskugga` (0,7, vald av Sanna 21/12; 0 stänger av). Jämförelse 0 / 0,35 / 0,7: `kritig/jamfor-kritskugga.jpg`. Filmen `kritig-prov.mp4` har den (0,7); förra filmen utan skuggning: `kritig-prov-forra.mp4`.
  - **Kritljus** (Sanna 21/12: *"try krit highlights too on dinos"*): ljusare snedstreck åt andra hållet på ovansidan (rygg, huvud, nos), i samma `kritKropp()`. Ratt `kritljus` (0,5; 0 stänger av).
- **Marken brunare** (Sanna 21/12: *"make the ground more brownish and green less teal"*): `bygg.py` flyttar ängen under horisonten från sin turkosa mediefärg till en varm olivgrön (`ANG_MAL`, #a6ae76) med samma avvikelse per pixel, så kornet och fläckarna blir kvar. Marktexturen och ängens färger i `matt.json` följer med.
- **Palmen starkare** (*"make tree a bit stronger color too"*): mättnaden 1,3 gånger och lite djupare ton i `bygg.py`; klasen tas ur samma bild.
- **Kritgräset från akvarellen** (*"add in edits frm akvarell video invl the little crayon grass"*): `kritig/gras.py` (kopia av `akvarell/gras.py`, körs sist i `bygg.py`) i ängens olivgröna toner; tuvorna på ängen och vid palmens fot gäller nu `&akvarell` och `&kritig`. Akvarellens övriga feedback (vinglet, blicken, överlämningen, dansen borttagen) ligger i den gemensamma tidslinjen och var redan med.
- **Ätandet, större mun och fler tänder** (Sanna 21/12: *"improve eating animation, bigger mouth and more teeth"*, gäller alla versioner): Rosies mun när hon äter är 2,3 gånger (förut 1,7) och bredare, med fyra tänder upptill och två små nertill; lilla dinons öppna mun är större (0,068) och får två tänder upptill och två nertill när hon tuggar.
- **Skuggor och djup** (*"add some shadows and depth"*, bara `&kritig`): mjuk volymton på kropparna under kritstrecken (`kritvolym`, 1; mörkare undertill och mot konturen, ljusare upptill), djupare olivbruna slagskuggor och skuggor under stenarna, stammen och dinorna, svag vinjett 0,12 och lite mörkare nedre kant (`kritdjup`, 1; 0 stänger av). Före/efter: `kritig/jamfor-djup.jpg`.
- **Stammen djupare brun, kullarna mörkgröna** (*"make tree trunk color a bit deeper brown"*, *"make hills dark green"*): i `kritig/bygg.py`, bara de bruna pixlarna i palmen; kullarna flyttas till `KUL_MAL` #56744e med kritkornet kvar.
- **Grå stenar med riktig stenform, alla versioner** (*"make stones look like stone ... make just gray stones"*, sedan *"Ja, nya stenformer"*): nya Flow-bilder (Nano Banana 2.1, 0 krediter, scene-16/17/18) med tre grå stenar med platt topp i varje stil, `flow/`, `kritig/` och `akvarell/stenar-gra-flow.jpg`. `python3 nya-stenar.py flow akvarell kritig` friläggar dem (bilden förstoras 2× först, Flow ger 1376 px), skriver `stenN-gra.png`, måtten i `matt.json` och kritans kontur; detaljstrecken är stenens egna sprickor och kanter (de mörka linjerna inuti, högst fyra per sten). Malin säger inga färgord längre: *"En sten!"* (`s04-en-sten`), *"En större sten!"* (`s07-storre`) och *"Den är större!"* (`l11b-storre`, slutet av `l11-gul`), förut röd/gul/blå.
- **Stenen ritas i luften och faller med en duns** (*"draw them a bit up and drop down on ground with a thud"*): kritan ritar stenen `STEN_UPP` 1,25 m upp (ovanför Rosies huvud, annars ritas linjen över ansiktet), den faller 0,35 s med tyngd, trycks ihop och studsar; `sten-gras-1` + `duns-N`. Studsen kommer 0,5 s senare än förut.
- **Räkna igen i slutet** (*"repeat counting"*, Sanna valde i slutet): när båda står på stenarna, före vinket, åker kameran ut så alla tre stenarna syns, och Malin räknar *"En. Två. Tre!"* (`s05`/`s08`/`s10`, långa tagningarna) med samma klistermärken i hörnet; stenen gungar till på sitt tal. Akt 3 är 3,4 s längre (`R3`).
- **Saftdroppar och mer personlighet när de äter** (*"add some drops juice on eat and make the animation more personality"*, alla versioner): `saft()` ritar röda droppar som sprutar ur munnen i bettet och ett par på varje tugga (Rosie och lilla dinon); huvudet gungar från sida till sida en tugga åt varje håll, Rosie guppar på tuggorna och skakar nöjt på sig efter sväljet, svansarna viftar fortare.
- ~~**Mjuk kamera, inga klipp**~~ (*"polish sceens and camera and remove jagged animation and cuts"*): `kamGlatt()` blandade kamerans vyer över ±0,72 s, så varje rakt klipp blev en åkning på ca 1 s. **Ersatt samma dag** av raka klipp (se *Feedback 21/12 kväll*): Sanna ville ha *"less zooms and more cuts"*. Det hackiga var förhandsvisningen i 15 bilder/s, inte klippen. Utjämningen finns kvar, men bara inom ett och samma bildutsnitt. `&klipp` stänger av den helt.
  - Rattar i adressen: `kritkorn` (papperet, 0,12; 0 stänger av), `kritlinje` (brytningen i konturen, 0,3). Starkare (0,25 / 0,6) gav nästan ingen skillnad på kropparna, bara gråare bild och glittrig kontur (`kritig/jamfor-rattar.jpg`).
- Stillbilderna renderas via symlänkmappen `produktion/da2/.krit-stills` (huvudsessionens `stills/` skrivs inte över); filmen har sitt eget ljud ur renderingen, normaliserat till −14 LUFS (`-af loudnorm=I=-14:TP=-1.5:LRA=11`). Filmen `kritig/kritig-prov.mp4`:

```bash
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --snabb --fraga 'film=hel&lang&kritig' --ut produktion/da2/stenar-till-frukten/kritig/kritig-prov.mp4
```

## Bråket i akt 3 (`?film=hel&lang`, 21/12)

Sanna 21/12: *"improve the story and make it longer, maybe the yellow and pink start a little fight"*. Manuset i `manus-lang.md` (akt 3, 12–21), Malins nya tagning i `assets/ljud/roster/stenar-till-frukten-lang-3/` (hela långa versionen läser den nu; `l11b-storre` är klippt ur den nya `l11-gul`). Akt 3 är 21,1 s längre (`D3`), allt efter bråket ligger lika långt senare, och `gam3()` räknar om de gamla tiderna.
- **Tidslinjen** (`F3`, `BR` i `index.html`, sekunder in i bråket): Rosie bär en hel klase ner (`BAR_KLASE`, `KLASE_IMG` ritad i `ritaBrak()`) · 1,4 lilla dinon nappar andra änden · 1,5–4,9 dragkamp (`drag3`: växelvis, sist båda bakåt; den som dras framåt rör sig bara 35 %, så att nosarna aldrig möts) · 4,9 klasen går av: knyck bakåt, Rosie skuttar på stenen, lilla dinon tar ett steg bakåt och sjunker ihop, fyra druvklasar flyger ut, studsar och rullar mot kameran (`DRUVOR3`, `druva3()`), var och en har kvar druvor i munnen · 6,5–7,4 de vänder ryggen åt varandra (profil bort från varandra) · 7,4–11,7 sura: nosen i vädret, putande kinder, Rosie kastar med huvudet och stampar, lilla dinon stampar · 11,7 trollsländan kommer tillbaka (`troll3()`), 13,4 landar på en druva och fäller vingarna · 12,2 de kikar · 14,6 ser varandra · 15,1 fniss · 16,0 vänder sig tillbaka · 16,9 nos mot nos (`GE3`) Rosie ger (som förut) · `FA3` lilla dinon ger tillbaka (`a3fa`, `lillaBrak`) · `AT3` de äter (som förut).
- **Kameran:** tvåbild i dragkampen, vidare när klasen går av, närbild på lilla dinon och sedan Rosie när de är sura, helbild när trollsländan kommer, närbild när den landar på druvan, tvåbild när de fnissar och blir sams.
- **Ljud:** `pop` när klasen går av, `plopp` när druvorna landar, Rosies `dinon-*` och lilla dinons `pip-dino`/`pip-dino-trott` i dragkampen och när de är sura, surret när trollsländan kommer och går, `dinon-fniss` + `pip-dino` i fnisset. Malin l21–l27 0,5–1,3 s efter handlingen.
- **Akt 2:** i slutet av sträckningen på sten 2 tittar Rosie hoppfullt upp åt höger, dit kritan kommer (manus 10). Lilla dinons svans bakom den första stenen (manus 9) är **borttagen** (Sanna 21/12: *"remove wagging tail here 1.12"*); lilla dinon syns första gången i akt 3.
- **Kontroll** (`--tider --fraga 'film=hel&lang&koll'`): `dinor` 3,6 cm närmast i dragkampen (förut 3 mm, innan framåtdraget minskades), `rosie_akt3` och `lilla` 0.
- Stillbilder och förhandsvisning renderas via symlänkmappen `produktion/da2/.brak-stills`.

## Feedback 21/12 kväll: kameran, bakgrunden, fruktdelarna

- **Svansen bakom stenen borttagen** (1:12), se *Bråket i akt 3*.
- **Rött över bilden vid 1:42:** kameran gled genom Rosies kropp på väg till en vy ovanifrån (*Rosies blick*); det röda var hennes kropp inifrån, det mörka strecket hennes kontur. Vyn ovanifrån (1:45) visade dessutom ängens fläckar som jättelika skuggor. Båda borta: akt 3 börjar i ögonhöjd (följer lilla dinon in 3,6–7 s, närbild när hon tittar upp mot Rosie 7–9,2 s, tvåbild 9,2–11,8 s).
- **Raka klipp, inte zoomar** (*"less zooms and more cuts and intentional camera angles"*): `kamGlatt()` räknar bara prov som hör till samma bildutsnitt (målet högst 0,25 m bort, bildhöjden inom 10 %, riktningen inom 6°), så varje byte är ett rakt klipp och bara följningens små ryck jämnas ut. Vyerna (`KAMVY`), kritans ritande och akt 3 byter med raka klipp, och den långsamma åkningen in när hon sträcker sig är borta.
- **Akt 2, egna bildutsnitt per sten** (förut en följning i 27 s): stenen landar, lågt vid marken på dunsen (vidare för de högre stenarna så att Rosie syns) · närbild på hennes reaktion när det finns tid före hoppet · hoppet (följningen) · när hon inte når (sten 1 och 2): grodperspektiv bakom henne upp mot frukten, sedan närbild på ansiktet.
- **Ny bakgrund** (*"prehistoric big grass field with hills and forest in horisont, no clouds"*): Flow (Nano Banana 2.1, 0 krediter, projektet `da2-bakgrund-forntid`, gamla `kritig/bakgrund-flow.jpg` som förlaga), variant 2 (skogen längs hela horisonten). `python3 kritig/bygg.py` mätte horisonten (757, förut 769) och ängens färger igen; palmen, klasen och stenarna blev oförändrade. Gamla bilden: `kritig/bakgrund-flow-forra.jpg`.
- **Fruktdelar att plocka isär** (*"more fruit assets that can be picked apart"*): Flow-arket `kritig/frukt/frukt-flow.jpg` (`kritig/klase-hel.png` som förlaga) klipps med `python3 kritig/frukt.py` till 17 bilder i `kritig/frukt/`: `klase`, `stjalk`, `tre-1..3` (små klasar med tre druvor) och `druva-1..12`, med lägen och storlekar i `frukt.json`. Alfa ur avståndet till papperets färg och färgen räknad tillbaka från papperet, så ingen ljus kant på ängen. Inte inkopplade i scenen än.
- **Förhandsvisningarna är 15 bilder/s** (`--snabb`): åkningar ser hackiga ut där. Bedöm rörelse i en kort bit i 30 bilder/s (utan `--snabb`, `--fran/--till`), som `kritig/akt2-klipp.mp4` och `kritig/akt3-in-30fps.mp4`.


## Feedback prov 5 (21/12 kväll): akt 1 lugnare, teckningen fri från huvudet, dinor och fåglar vid horisonten

- **Savannbruset** (0:05 *"lower bg white noise"*): `dino-natur` 0,2 i stället för 0,5, i filmen och i introt.
- **Färre klipp i akt 1** (0:15 *"too many cuts"*, 0:25 *"more focused simple approach"*): grodperspektivet och närbilden på längtan möts direkt (förut blixtrade helbilden 0,2 s emellan), ingen närbild i slutet av försöket, och helbilden (`KAMVY` titta) står kvar genom försöket och springet till palmen. Närbilden när hon är ledsen efter hoppen går ända till `skaka` (förut 0,4 s helbild emellan).
- **Försöket utan ryck** (0:17–0:18 *"jerks back head abruptly"*): förut gick hon från full sträckning rakt in i hoppet och från landningen rakt upp i sträckningen igen. Nu sänker hon halsen före hoppet, blicken stannar på frukten genom hoppet, och efter landningen står hon kvar och tittar upp innan hon blir ledsen.
- **Långsammare spring** till palmen (0:22): `T_PALM` 3,4 s (förut 2,4). Allt efter flyttas med.
- **Prassel och trollsländan** (0:31, 0:38, 0:42): `skaka` är 21,6 s (förut 14,4). Hon backar och laddar före den första puffen (puffar 0,9 och 1,8 s), sedan prasslar kronan två gånger av sig själv (`PRASSEL`, palmen darrar, ett löv faller, `prassel-lov`, hon undrar). Trollsländan kikar fram ur bladen långsamt (5,8–7,2), kameran stannar på den (närbild 7,0–8,6), tre lugnare flygningar runt kronan (0,9 s), ner till nosen (12,8–14,0), svävar till 16,0 och flyger bort på 2,4 s (`trollBana`). Kronans bild står stilla (ingen långsam åkning).
- **Teckningen över huvudet** (0:49 *"try to not overlap head on drawing"*): kritan ritade stenen 1,25 m upp på alla tre stenarna, mitt i hennes huvud eftersom hon står högre för varje sten. Nu `stenLyft(i)` = 1,25 m + stegets höjd, och stenen ritas `STEN_FRAM` 0,6 m längre fram; den glider ner på sin plats när den faller. Hon tittar på teckningen och följer den ner (`STEN_MAL(i, t)`), och kameran ramar in henne och hela teckningen. Rattar `&stenupp`, `&stenfram`.
- **Dinor vid horisonten** (Sanna: *"add some other dinos in the faraway horisont like a back drop"*): först Flow-kort (`kritig/horisont/`, `python3 kritig/horisont.py`, används inte längre), nu gående 3D-dinor, se *Manus 4* nedan.
- **Fåglar** (*"kanske fåglar som flyer"*): fyra små kritfåglar (ett v i kritstreck) glider över himlen på fonden med lugna vingslag (`FAGLAR`, flyttas i `vandKort()`). `&faglar=0` stänger av.
- `fotkoll.rosie` visar 1,08 m vid 18,6 s: springet till palmen går över platsen där den tredje stenen kommer att stå, men stenarna finns inte än. Kontrollen vet inte om det; inget fel i bild.

**Manus 4** (`manus-lang-4.md`, `rost-lang-4.txt`, godkänt av Sanna 21/12): *rosa dinosaurien* och *gula dinosaurien*, räkna igen när alla tre stenarna är ritade, och en ny akt 3 (den gula hoppar upp, den rosa ramlar ner, den gula äter, den rosa är ledsen, förlåt och dela).
- **Malin** i en tagning (v4, stability 0,5): `ljud/tagning-lang-4.mp3` (55,8 s), delad till `assets/ljud/roster/stenar-till-frukten-lang-4/m01–m28` (inga avklippta ord; whisper hör *"M."* för `m09-en` och *"2"* för `m12-tva`, korta ord, lyssna). Akt 1 och 2 läser den nya tagningen (`NY`, `RO2`); akt 3 läser de gamla `l19–l29` ur `lang-3` (`RO3`) tills den är ombyggd.
- **Räkna igen** (`rakna`, `RAK_L` 5,0 s, `RAK_M` 0,9, `RAK_ORD` = orden i `m15-raknar`): efter *"Den är störst!"* visar kameran alla tre stenarna, Malin säger *"Nu räknar vi. En. Två. Tre!"*, stenarna gungar på talen och klistermärkena 1, 2, 3 kommer bredvid varandra i hörnet. Inget *"Tre!"* och inget märke 3 på det sista hoppet, och akt 3 räknar inte igen.
- **Dinorna vid horisonten, gående 3D** (Sanna 21/12: *"bring dinos … closer"*, sedan *"put dinos further back at horisont and max 3"* och *"dinorna should have walking so maybe need the 3d models? like mom and trip"*): Flow-korten är ersatta av tre av DA-1:s 3D-dinor med Meshys inbakade gång: mamman (`meshy-prov/da1-mamma/mamma-dog-walk.glb`, 3,4 m), triceratopsen Trip (`da1-triceratops/triceratops-cow-walk.glb`, 2,5 m) och långhalsen (`da1-langhals/langhals-cow-walk.glb`, 6 m). Platt färg ur deras texturer, ingen dimma, 62 % täckning så att kullarna lyser igenom som dis. De går långsamt i profil 75–85 m bort (mamman och Trip åt ett håll, långhalsen åt andra) och börjar om utanför bild (`HDINOR`, `vandKort()`). Höjden mäts i gångposen (i den origgade modellen sjönk de ner i marken). **Avstängda 21/12** (Sanna: *"remove them for now"*), liksom fåglarna: `&horisontdinor=1` och `&faglar=1` slår på dem igen.
- Förhandsvisning: `kritig/akt12-prov6.mp4` (0:00–1:52, 30 bilder/s, med Malins nya röst).

## Klipp 19 och 20 (Sanna 22/12): överhoppat hopp och ett riktigt fall

- **Rosies vändning och hopp upp visas inte** (*"motion here is not great … can it be skipped in the story"*): rakt klipp från ätandet (26,0 s in i akt 3) till hela trappan, där rosa dinon redan står överst och ropar och lilla dinon står vid den lilla stenen. Repliken *"Dinon hoppar högt upp."* är borttagen, eftersom hoppet inte syns. `O3` flyttar allt efter gråten (nu 6,8).
- **Fallet** (*"doesnt look like dino fall and maybe they fall on the second stone on jump"*, `NY3F`, `forsokK()`, `lillaForsok()`): lilla dinon klarar den lilla stenen, hoppar mot den andra och får bara upp framtassarna. Första gången ramlar hon baklänges och landar på rumpan på den lilla stenen (*"Oj, nästan!"*, *"Upp på stenen, en gång till!"* (`n17`, lekfullare, Sanna 22/12)). Andra gången studsar hon på rumpan över kanten och ner i gräset (*"Hoppsan!"*), sitter kvar och gråter.
- Kroppen lutar bakåt (`p`), benen fladdrar i luften, svansen böjs uppåt (`SVX`) så att hon landar på rumpan, och kroppen lyfts så att inget går genom stenen eller marken (`ytan3`).
- Kameran står stilla i helbild genom hoppet och fallet. Närbild när hon bestämmer sig och när hon gråter.
- **Pausen före gråten** (*"a bit more pause before cry"*): 1,2 s längre (`NY3.grat`), hon sitter förvånad i gräset innan ögonen blir ledsna.
- **Damm** (*"maybe some dust from ground on fall"*, `damm()`): sandfärgade moln och några grässtrån när hon landar i gräset, lite mindre på stenen.
- **Gråten byggs upp** (*"polish crying and add some more build up"*, `GR`, `gratFas()`): häpen, tittar upp mot rosa dinon och frukten, tittar ner, blanka ögon, läppen darrar och en tår väller upp, drar efter andan, gråter i två omgångar med hopknipna ögon, huvudet sjunker och hon lugnar sig medan Malin talar. Nytt i `ansikteLilla()`: `knip`, `darr`, `vata`, `valla`, `bryn`. Klipp 20 är nu 150,95–166,85.
- **Sittande** (*"front feet be more planted on ground"*): lutning 0,3, kroppen 14 cm lägre, sulorna platta (`fotVrid`).
- **Svansens takt är fast efter 26 s i akt 3:** när takten ändrades mitt i sprang fasen i väg och svansen skakade (klipp 19 v2).
- **Inga repliker går i varandra** (*"avoid overlapping lines"*): från 144 s ligger ingen replik på en annan replik eller på ett dinoläte.

## Klipp 21 och 22 (godkända av Sanna 22/12)

- Rosa dinon är ledsen med lilla dinon och nickar sedan uppmuntrande. Klipp till lilla dinon (`NY3.titt`): tårarna slutar, hon tittar på den lilla stenen, ler och reser sig. *"Först den lilla stenen."* är borttagen, eftersom hon redan har klarat den.
- På den andra stenen står hon 9 cm bakåt (`Z_TVA`) och rosa dinon tittar rakt fram, så att nosarna inte går i varandra.
- `UTL.leende`: en tydlig båge även rakt framifrån, där munnen annars blev ett streck. Öppna ögon innan de vinkar.
- Ett vink med framtassen provades och togs bort (såg ut som en stump); de vinkar med huvudet.

## Slutputs (Sanna 22/12)

- **Bredare stenar** (*"make all stones wider so the dinos fit well on them"*, `STEN_BRED`, `STEN_MITT`): 1,45 / 1,42 / 1,62 m (förut 1,15 / 1,15 / 1,44), höjden som förut. Sten 1 och 2 växer mest åt vänster, sten 3 åt höger, så att de inte går in i varandra. Kritteckningen, skuggan och `ytan3()` följer med.
- **Rosa dinon kastar upp klasen, fångar den med munnen och sväljer** (*"throw berries in the air and swallow them on end with mouth"*, `NY3.kast`, `KA`): efter *"Nu är lilla dinon också högt upp!"*, före vinket. Lilla dinon följer klasen med blicken, gapar och skuttar när den är nedsvald. `UT.leende` ger rosa dinon ett tydligt leende framifrån.
- Tuggljuden (7 s långa filer) kapas när scenen klipper: förut hördes de i klipp 19.

## Klipp 18–19 v6 (Sanna 22/12, efter hela filmen)

- **Ingen överlappning** (*"move yellow back a bit"*): lilla dinon står kvar 0,3 m bakåt när rosa dinon hoppar ner (`GANG_L`), och ögonen och munnen syns hela tiden.
- **Lugnare och mjukare**: delningen är 17,3–25 s in i akten (`DELA3`, `GLAD3`, `ATA3`), tuggorna 1,35 per sekund (`TUGG3`), och svansen har fast takt (när takten ändrades mitt i ryckte den till).
- **Glad gul dino** (*"show more clear happy yellow dino when malin comments"*): närbild på *"Lilla dinon blir glad!"*, huvudet lite mot kameran, blundande glada ögon, leende och ett litet skutt.
- **Hur rosa dinon kommer upp** (*"how did the pink dino get up from 1 to rock 3?"*): bred bild där hon hoppar 1 → 2 → 3 (`UPP3`) till *"Dinon hoppar högt upp."* (n15), sedan närbild på lilla dinon som ser upp (`NAR3`). Vändningen ligger bakom klippen.
- **Mer sats** (*"mer sats innan hopp"*, `satsHopp`, `SATS`): lilla dinon sjunker ner, vickar till och skjuter ifrån, 0,7 s före varje hopp, även i de två försöken.
- Allt efter ätandet flyttas med `D4`. Filmen är 202,85 s.

## Slutputs 2 (Sanna 22/12)

- **Introt** (*"have text start directly when music start", "can camera pan down on motion start"*): första bokstaven är på väg i första bilden (`POP0`) och kameran går neråt från första tonen (`DRIFT`), rakt in i den stora rörelsen.
- **Damm vid stammen** (0:36, *"slight dust puff to the tree on head puff"*): `damm()` vriden 90°, vid båda puttarna.
- **Stenarna lyser när de räknas** (*"highlight stones more on counting segment"*, `LYS`, `lysTider`): gul kritkant bakom stenen, stenen blir ljusare, sten 1 och 3 växer till på ordet. Även på *"En."* och *"Två."*.
- **1:51** (*"make more smooth"*): en lugn gungning efter sväljet i stället för skakningen, och huvudet hoppar inte tillbaka när ätandet går över i tacket.
- **2:20** (*"polish far eye, and avoid it fading in and out"*): lilla dinon tittar rakt mot kameran hela närbilden, båda ögonen syns.
- **Manuset putsat** (*"nice flow, make sense together, is clear and with some charm"*, `rost-lang-10.txt`, p01–p11): "högt upp" upprepas inte, dinorna heter alltid rosa dinon och lilla dinon, *"En sten i taget, lilla dinon."* förklarar varför det går till slut, och en ny replik när klasen landar i munnen.

**Hela filmen godkänd av Sanna 2026-12-22** (202,85 s, `kritig/dinoland-stenar-till-frukten.mp4`).

**Nytt ljus** (Sanna 22/12: *"explore color tweaks of light … more visually premium"*, *"Gör till standard"*): frisk grön äng, morgonsol uppe till vänster och en ljuspöl vid stenarna, se *Ljuset och färgen* i `format/dinoland.md`. Hela filmen är renderad om med det nya ljuset och godkänd (Sanna 22/12: *"Godkänd, ersätt"*): `kritig/dinoland-stenar-till-frukten.mp4`. Proven: `stills/ljus/`, `kritig/ljus-prov.mp4`.

**Prenumerera-kortet** (Sanna 22/12 *"Add the card"*): `kritig/dinoland-stenar-till-frukten.mp4` är filmen till 202,2 s (0,6 s svart efter irisen) och sedan `produktion/youtube/prenumerera/prenumerera.mp4` med effekterna +10 dB, 208,9 s. Filmen utan kortet ligger som `kritig/dinoland-stenar-till-frukten-utan-kort.mp4`.

**Uteljudet halverat** (Sanna 22/12: *"lower outside noise soundtrack"*): `dino-natur` 0,1 i stället för 0,2, i filmen och i introt (ca 6 dB lägre; röst, effekter och musik är oförändrade). Bara ljudet är gjort om, bilden är densamma. Filmen med kortet har kvar uttoningen 201,7–202,2 s före kortet.

**Titeln lägre** (Sanna 22/12, 0:00: *"place text a bit lower"*): 70 px ner, mitt i bild (`cy0 - 20` i introt, förut `- 90`). Bara 0–5,2 s är omrenderat och infogat i båda filmerna, resten är orört.

**Fler stenar** (Sanna 22/12, 3:01: *"maybe kritan draw a bunch of stones which then jump around on"*, *"Bygg den"*, *"space stones a bit more apart"*, *"change colors slightly"*, *"consider making stones in google flow"*): när lilla dinon har rest sig ritar kritan tre stenar i ett svep, hon hoppar ut på dem, kritan ritar en hög sten där hon stod, hon hoppar tillbaka upp på den och sedan uppför trappan. Filmen blir 20,8 s längre (`FL.L`).
- **Stenarna:** Flow (0 krediter), `kritig/stenar-fler-flow.jpeg` → `python3 fler-stenar.py` → `kritig/sten-fler-N.png` + `sten-fler.json`. Alla 1,45 m breda, höga 0,25 / 0,62 / 0,38 / 0,8 m, ca 0,4 m mellanrum, svagt olika gråton. Ligger i `FLER`, inte i `KORT`.
- **Tiderna** (`FL`, sekunder efter att hon rest sig): ritandet, fallen, hoppen, kameran och ljudet räknas därifrån. Kameran står still, raka klipp.
- **Rösten:** `rost-lang-11.txt`, `assets/ljud/roster/stenar-till-frukten-lang-11/`. *"Hopp!"* är klippta ur en tagning (`ljud/tagning-lang-11b.mp3`).

**Räkningen 1–6 och hoppen** (Sanna 22/12, 3:13: *"start counting here instead of 1 2"*, 3:16: *"polish jump animation"*): räkningen börjar på den platta stenen där lilla dinon vänder och går över alla sex stenarna, även de två i trappan (`RAKNA_FL`). Siffra, ord och gul kant på varje sten.
- **Rösten:** *"En! … Sex!"* i en tagning (`rost-lang-12.txt`, `…-lang-12/`). *"En sten i taget, lilla dinon."* ligger nu före hoppen (3:04), så att "En" inte hörs mitt i räkningen.
- **Hoppen** (`flerHopp`, alla tio i `FL.h`): jämn fart i luften, kroppen lutar uppåt i avstampet och nedåt mot landningen, benen släpar och sträcks fram, landningen fjädrar in i nästa sats, huvudet och svansen följer efter. Längden är oförändrad.
- Bara 181,2–208 s är omrenderat och infogat. **Godkänd av Sanna 2026-12-22.**

**Miniatyren:** Dinoland har en egen mall (`verktyg/miniatyr-dinoland.html`, skillen `miniatyrer`). Sanna valde B, ryggtaggarna (22/12): `thumbnail/miniatyr-dinoland.png`. Skisserna A–C ligger i `thumbnail/skiss/`, Flow-hjälten i `thumbnail/flow/`.

**Avsnittets titel: "Dinon vill ha frukt"** (Sanna 22/12; "Stenar till frukten" är bara mappnamnet nu). Titlar i Dinoland säger vem som gör eller vill vad, kort och enkelt.

**Miniatyren godkänd av Sanna 2026-12-22** (`thumbnail/miniatyr-dinoland.png`). YouTube-texten ligger i `youtube.md`. Inte uppladdad än.

**Nytt ljud, godkänt** (Sanna 22/12: *"Sound first"*): `kritig/dinoland-stenar-till-frukten-nytt-ljud.mp4`, samma bild som den godkända filmen, bara ljudet är nytt (kortet från 3:41 är orört). Den godkända filmen ligger kvar.
- **Fel rättade:** tuggandet hördes inte eller låg kvar i 10 s (`mums-1–4` har toppen 1,5–3 s in, nu `mums-5–8`, som börjar direkt), dunsen på tredje stenen kom 0,45 s för sent (`duns-3`), snyftningarna, bären som faller och två poppar i titeln var för tysta. Lilla dinons läten låg på *"En!"* och *"Vad …"* i räkningen.
- **Nytt:** fotsteg när fötterna landar (`fotsteg()` räknar ur gångcykeln, uppmätt på sulorna), pannan mot stammen, olika prassel, stenar som blir djupare (`sten-mark-1–4`), tyngre hopp för den rosa, sten under fötterna, ett saftigt bett, kastet, och egna läten för den gula (`lilla-*`).
- Exporten: `--bara-ljud`, sedan samma mixkedja som i `rendera-hel.sh`.

**Bilden putsad, godkänd** (Sanna 22/12: *"Yes, fix the picture"*, *"Yes, approved"*): `kritig/dinoland-stenar-till-frukten.mp4` är nu den putsade filmen med det nya ljudet och kortet, 229,7 s. Den förra ligger som `kritig/dinoland-stenar-till-frukten-forra.mp4`. `…-utan-kort.mp4` har kvar den gamla bilden och det gamla ljudet.
- **Huvuden som hoppade:** vid ca 15 byten vreds ett huvud 10–45° på en bildruta (värst 1:47, 2:11, 2:36 och 3:28). `mjukaByten()` tar skillnaden vid bytet och tonar bort den på 0,35–0,4 s; bara hals och huvud, så fötterna rörs inte. Lilla dinons tider (`LILLA_BYTEN`) är mätta i filmtid: ändras tidslinjen ska de mätas om med `huvudkoll.mjs`. I Rosies hopp släpper huvudet huken mjukt.
- **Stenarna svävade:** skuggan låg framför stenens mitt men kortet står bakom den. Nu ligger den under kortets nederkant.
- **Den tredje stenen** ritas 0,6 m lägre, under klasen i stället för över den.
- **Kameran** följer Rosie jämnt genom hela hoppet. Utsnitten 1:58 och 2:07 är vidare, så att båda dinorna får plats.
- **Saften** vid fångsten syns först när dropparna lämnat ansiktet. **Kritringen** i slutet sluts runt båda.
- **Stillbilden på 1:34:** när sten 3 ritas lägre blev bilden för ritandet och bilden för fallet nästan lika, och kameran hackade mellan dem. Nu är det en stilla bild tills stenen landat, sedan ett rakt klipp.

## Feedback 23/12: hopp i stället för snurr, ny slutring och nytt prenumerera-kort

- **3:28 (207,6–210,0 s)**, Sanna: *"yellow dino dont glide o turn jump or walk"*. Lilla dinon gör ett litet hopp runt mot kameran på den sista stenen (en rad till i `FL.h`, med sats och landning), förut vreds hon runt med fötterna kvar.
- **Kritringen (220,4–223,0 s)** siktar mitt emellan huvudenas ytterkanter (`cx0 + 40`, `cy0 - 20`, mätt i bild), är 460 px i stället för 440 och står 0,1 s längre.
- **Prenumerera-kortet** (*"update outro"*) är det nya (22/12: sol, kullar, blommor), effekterna +10 dB, från 223,0 s.
- **Ljudet** är blandat om med samma kedja. Nytt är bara hoppets avstamp och landning.
- **Infogningen:** filmen har en nyckelbild var 0,4 s och samma kodare som `render.mjs`, så bitar som börjar och slutar på jämna 0,4 s läggs in med `-c copy`. Resten av bilden är exakt den godkända. Förra filmen: `kritig/dinoland-stenar-till-frukten-forra.mp4`.
- `glidkoll.mjs` + `glidkoll.py` listar glidande fötter och kroppar som vrids på marken (se `format/dinoland.md`).

## Uttrycksarket (26/12, förslag, väntar på Sannas val)

Sanna: *"how can animation be more beutiful and engaging? maybe a bit more charm to face expressions"*, och tre inspirationsbilder med ögonbryn, halva ögonlock, blinkning med ett öga och öppna skrattmunnar. Granskningen: rosa dinon hade i praktiken tre ansikten (rak mun, glada bågar, O-mun), inga bryn och ingen blick.

- **Nya reglage i `ansikte()` och `ansikteLilla()`** (`NYA` i `index.html`): bryn (`bA`, `bH`, `bV`, `bEn`), blick (`bx`, `by`), ögonlock som hållen form (`lock`, `lockV`), blinkning med ett öga (`vink` 1|2), större glans (`gnista`), öppen glad mun (`skratt`), tunga, snett leende (`sned`), tydligare kinder på rosa dinon (`kind`). Negativt `leende` ger en ledsen mun framifrån. Allt är 0 i filmen: stillbilderna vid 72 s och 142 s är bildpunkt för bildpunkt desamma som före ändringen.
- **Uttrycken står i `uttryck.json`**, 16 per dino, med huvudets lutning (`luta`, `nick`, `vrid`). `&ark=rosa|lilla` ritar uttryck i med `seek(1000 + i)` i filmens närbild (`t`) och `seek(2000 + i)` från sidan (`t2`).
- **Arket:** `stills/uttryck/ark-rosa.jpg` och `ark-lilla.jpg`. Görs om så (via `.krit-stills`, så att `stills/` inte skrivs över; flytta bara `1000`–`1015.jpg` och `2001`, `2004`, `2008`, `2011.jpg`, mappen har andra sessioners bilder):

```bash
node produktion/three-rum/render.mjs produktion/da2/.krit-stills $(seq 1000 1015) 2001 2004 2008 2011 --fraga 'film=hel&lang&kritig&ark=rosa'
python3 produktion/da2/stenar-till-frukten/uttrycksark.py <stillmapp> produktion/da2/stenar-till-frukten/uttryck.json rosa ark-rosa.jpg 850 500 600 1020 500 560
```

  Lilla dinon: `ark=lilla` och utsnitten `1300 430 600 1030 215 400`.
- **Sannas svar på första arket (26/12):** *"some look a bit angry such as jätteglad"*, *"tweak eyebrows"*, *"make vila more neutral"*, *"visa innan du lägger in"*. Brynen följer nu huvudets uppåt (`huvUpp`, medel av ögonens axlar) i stället för varje ögas egen axel, som lutade dem inåt-nedåt, och är tunnare bågar. Glada uttryck har `bV` 0,12 (inre änden en aning upp). Ny vila är bara ett svagt leende, utan snedhet och lutning. Bestämd har inga lutande lock. Inget läggs in i filmen förrän Sanna sett arket och sagt ja.
- **Andra omgången (26/12):** *"no jätteglad still look a bit evil"*, *"softer eyebrows and kinder overall"*, *"pink dino 6 mouth is too low"*, *"4 mouth is a bit too low"*. Skrattmunnen (`skrattMun`) är nu smal (0,66 av munlinjen), rund med runda hörn, ljusare inuti, med större tunga, och lyft 0,4 × djupet så att den öppnas kring munlinjen i stället för att hänga mot hakan: en bred mun med spetsiga hörn och mörkt gap såg elak ut. Brynen är korta, tunna, jämna bågar i en svag ton (80 %), glada uttryck har `bV` 0,22. Nytt reglage `mh` lyfter munnen (rosa dinons 6 och 7: 0,14). Sanna stoppade inläggningen i filmen ("stop"): fortfarande inget infört.
- **I filmen bakom `&uttryck` (26/12, Sanna: *"Ja, lägg in dem"*):** `uttrFilm(t)` i `index.html`, anropad i `hoppFilm` efter `lillaPose`. Utan flaggan är filmen orörd (stillbilderna vid 72 s och 142 s är bildpunkt för bildpunkt desamma som före). Två lager:
  1. *Känslolägen:* bryn, rosa dinons kinder och vilans svaga leende följer filmens egna reglage (glad, förvånad, ledsen). Lilla dinon får sina egna ledsna bryn (`bryn`) när hon är ledsen.
  2. *Särskilda uttryck* i tabellen `UTTR_T`, `[från, till, vem, reglage]` i filmens tid med introt: rosa dinon Vill ha! 12,0 och 105,2, Bestämd 35,0, Nyfiken 44,2 och 64,7, Fnissar 48,6, Tittar upp 59,5, Orolig 71,8, Glad 77,0, Mums 112,0, Skrattar 114,2, Stolt 116,6, Jätteglad 214,8, Blinkar 218,2; lilla dinon Vill ha! 125,8, Mums 141,3, Bestämd 150,6, Orolig 166,2, Nyfiken 181,8, Tittar upp 193,0, Skrattar 199,2, Stolt 209,6, Jätteglad 216,6, Fnissar 218,4. `glad` och `vink` sätts tvärt, huvudet tonas 0,4 s, resten 0,25 s.
  - Rosa dinons Stolt har inget ögonlock i filmen: från sidan såg locket slugt ut. Hakan upp bär uttrycket.
  - Granskat i stillbilder (`stills/uttryck/film-1` till `film-4`), och i två provklipp med filmens eget ljud (`stills/uttryck/prov-a.mp4` 107–118,4 s och `prov-b.mp4` 209,4–220,4 s, 26/12). Dinoland 1 är schemalagd på YouTube 8/1 i den godkända versionen, utan uttrycken.
  - **Svaga kinder** (Sanna 26/12, om provklippen: *"make pink dino cheek color more subtle, very faint"*): med `&uttryck` är `UT.kind` −0,7, alltså ljusare färg och täckning 0,21 i stället för filmens 0,42 (provklippen hade +1, starkare). Arkets `kind` i `uttryck.json` är också −0,7; arkbilderna är inte gjorda om.
  - **Skarven mot introt:** Flygturen visar Rosa med filmens gamla ansikte till 8,0 s. Kinderna och vilo-leendet tonas därför in 8,0–9,2 s (`in0` i `uttrFilm`), bilden vid 8,0 s är densamma som i J5.
  - **Hela filmen med uttrycken** (Sanna 26/12: *"Rendera hela filmen"*): `kritig/dinoland-stenar-till-frukten-uttryck.mp4`. Bilden 8,0–223,0 s är ny (`film=hel&lang&kritig&uttryck`), introt 0–8 s, kortet från 223,0 s och hela ljudet är tagna ur `…-j5-kort.mp4`, som är orörd. Klar 26/12 kl. 18.18: 229,7 s, 6891 rutor som J5; intro och kort lika med J5 (PSNR 53–54 dB, bara omkodning), ljudet lika bit för bit. Uppladdad 26/12 kl. 18.50 på Sannas *"Ja, byt ut"*: https://youtu.be/2kR4SfnXRjk, schemalagd 8/1 kl. 12:00; J5-filmen (OVCs3nMFlUQ) är privat. Se `youtube.md`.
  - **Engelska filmen med uttrycken** (Sanna 26/12: *"Rendera den engelska Dinoland 1 … med uttrycken också, till en ny fil, och visa den innan något laddas upp"*): `kritig/dinoland-stenar-till-frukten-en-uttryck.mp4`, 241,4 s, 7242 rutor som `…-en-j5.mp4`. Bilden 8,0–234,7 s är ny (`--en`, `film=hel&lang&kritig&uttryck`); uttrycken följer bilden genom tidskartan (`verktyg/en-tid.mjs`), så `UTTR_T` behöver inga engelska tider. Introt 0–8 s, det engelska kortet från 234,7 s och hela ljudet är tagna ur `…-en-j5.mp4`, som är orörd. Uppladdad på Tiny Crayon TV 27/12 kl. 06.55 på Sannas *"Ja, ladda upp"*: https://youtu.be/YWsLYdUQo54, schemalagd 18/1 kl. 09:00. Se `en/youtube.md`.
  - Stillbilder: `node produktion/three-rum/render.mjs produktion/da2/.krit-stills <tider> --fraga 'film=hel&lang&kritig&uttryck'`.
- **Att tänka på:** rosa dinons ögon sitter högt, så hennes bryn har negativt `bH` (−0,3 till −1,0), annars hamnar de på eller utanför hjässans kant. Blicken syns svagt i helsvarta ögon: huvudets riktning bär den. Rosa dinons kinder sitter på huvudets sidor och syns mest i trekvart. Inget är infört i filmen, och uttrycken finns inte i fframes-craten.
