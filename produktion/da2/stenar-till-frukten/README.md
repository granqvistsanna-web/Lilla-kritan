# DA-2: Stenar till frukten – scenen (steg 1, 2026-12-20)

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
- Stenarna och lilla dinon är oförändrade (platta). Jämförelsen: `akvarell/jamfor-nu-akvarell.jpg` (`python3 akvarell/jamfor.py`), stillbilderna i `akvarell/stills/`, filmen `akvarell/akvarell-prov.mp4`.
