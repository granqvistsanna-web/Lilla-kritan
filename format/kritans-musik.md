# Kritans musik – receptet för musikvideorna (utkast)

**Kritans musik** (namnet: Sanna 2026-12-13) är musikvideor i samma papper, krita och djup som [Kritans bok](kritans-bok.md), i neutralt dagsljus, men **utan bok i bild** och **utan berättare**. En sång, en figur, en sak som sången handlar om. Sången bestämmer allt: varje rörelse ligger på ett ord eller ett slag.

Receptet kommer ur [081 Lilla morot](../avsnitt/081-lilla-morot-i-boken/manus.md) och [082 Traktorn kör](../avsnitt/082-traktorn-kor-i-boken/manus.md), och ersätter `musikvideo-i-boken.md`.

**Så läses det:** det som har datum eller citat är Sannas beslut. *(förslag)* är slutsatser ur de två filmerna som hon inte har tagit ställning till. Ingen av filmerna är godkänd som film än (2026-12-13), så receptet är ett utkast tills en av dem är det.

## Receptet i korthet

1. Sången är färdig och hel innan något byggs. Den klipps aldrig.
2. Orden och slagen mäts först, och alla tider i filmen hämtas därifrån.
3. Filmen börjar **i himlen** och åker ner till figuren.
4. Varje rad har **en** handling, och den händer på ordet.
5. Refrängen har **samma koreografi varje gång**, men något i världen har förändrats.
6. I mellanspelet **dansar** de.
7. Filmen har **ett stort ögonblick** som barnet väntar på.
8. Slutet får ta tid: dans, vink, kritring till svart.

## Två sorter

Välj sort först. Den avgör kameran och vad som byggs.

| | **Saken växer** (081) | **Vi åker** (082) |
|---|---|---|
| Berättelsen | en sak förändras på samma plats | figuren tar sig från A till B och hem igen |
| Världen | landskapet står still, kameran rör sig | **landet rullar** åt vänster, fordonet står nästan still i bild |
| Det som förändras mellan refrängerna | moroten blir större | stallet kommer närmare, sedan är släpet tomt och hästen med |
| Kameran | glider hela tiden, inga klipp | klipper på sångraden i körningen, glider i intro, mellanspel och slut |
| Stora ögonblicket | moroten dras upp, kastas och snurrar i 3D | hästen får morötterna |
| Figurer | en | en, plus en vän som möts halvvägs |
| Passar för | så, baka, bygga, klä på, måla | traktor, tåg, båt, buss, cykel |

## Sången

- Sanna gör eller väljer sången. Skapa ingen ny musik utan att hon ber om det.
- **Formen som fungerar:** vers (gör i ordning) → refräng → vers (något händer på vägen) → refräng → mellanspel utan sång → avslutning → refräng eller sista rad → utklang.
- **Refrängens krok är ett ord som upprepas och går att göra med kroppen:** *väx, väx* · *kör, kör* · *brum, brum*.
- Verserna har konkreta verb: *så, täck, vattna, dra* · *lasta, hoppa, vinka, mata*. En rad utan något som går att visa är svår att göra bild till.
- **Mellanspelet** behövs, ca 20 s i båda. Där får bilden plats med dans utan ord.
- **Längd:** 2:06 (082) och 2:46 (081).
- Inga djurnamn (*"lilla häst"*). Sjunger kören ett ljud, som *brum*, läggs inte samma ljud som effekt.

## Filmens delar

| Del | Vad som händer | 081 (sångtid) | 082 (sångtid) |
|---|---|---|---|
| **Intro** | Himlen. Något leder kameran ner till figuren | titeln och 3D-moroten över gitarrintrot, 0–8 s | Fia fjäril, 4 s före sången |
| **Vers 1** | Gör i ordning, en handling per rad | gräver, sår, täcker, vattnar | lastar, hoppar upp, puttrar igång |
| **Refräng 1** | Koreografin, första gången | blasten börjar synas | kör förbi gården |
| **Vers 2** | Resan eller väntan, med en liten överraskning | sol, regn, dag för dag | backar, vattenpöl, plask |
| **Refräng 2** | Samma koreografi, något har förändrats | större, och dansande morötter | stallet kommer närmare |
| **Mellanspel** | Dans, ca 20 s | kaninen och 3D-morötterna, 1:28–1:47 | hästen äter och sedan dansar de, 1:14–1:33 |
| **Målet** | Det sången har byggt upp till | drar upp, kastar, fångar, äter | i 082 ligger det före mellanspelet: hästen möts och får sin morot |
| **Slutet** | Dans, vink, kritring | 2:26–2:46 | refräng 3, hem, 1:33–2:06 |

### Introt

- **Ingen bok, inget bord, ingen pärm, inget uppfällande** (Sanna: *"the style of kritans bok but no book"*, *"no need for normal book intro"*).
- Börja i himlen och åk ner (Sanna om 082: *"zooming down from sky, maybe follow fia butterfly"*). Det som leder blicken är sångens sak (081) eller Fia fjäril (082, alltid ur `cut-slat/`).
- Har sången ett eget instrumentalt intro ligger bilden över det (`FORE` 0,5 s i 081). Börjar sången direkt läggs ca 6 s före (`FORE` 6 i 082): titeln är klar efter ca 1,5 s, står till ca 2,8 s och åker sedan ut uppåt när kameran går ner.
- **Introt är aldrig tyst** (Sanna om 082, 2026-12-14: *"we need some music"*, *"some sound effect and music fade in"*). Börjar sången direkt tonar takterna ur sångens eget mellanspel in före den, lagda så att slagen går rakt in i sångens första slag (`intro-musik.m4a` i 082). Sången själv är orörd. Under ligger svaga effekter: fåglar, popp på bokstäverna, ett svisch när kameran åker ner.
- **Titeln** kommer bokstav för bokstav i himlen (081, Fredoka, `titeln()` i `flykt.js`). **Alla Kritans musik har titeln i himlen** (Sanna 2026-12-13: *"Ja, i alla"*). Det som flyger i introt går ovanför och bredvid titeln, aldrig framför bokstäverna, och molnen ligger inte bakom dem (082).
- **Titeln har en enda färg och står alltid mitt i bild** (Sanna 2026-12-13: *"one color song title not multiple"*, *"cleaner look, always center text"*). Alla bokstäver har samma kritfärg, med den vita kanten kvar. Mitten räknas i bildrutan, i sidled, på hela titelns bredd, och den hålls medan titeln står still. Det som flyger får plats runt titeln, titeln flyttas inte åt sidan för det. Det här gäller i stället för de olika bokstavsfärgerna i [intro-outro.md](intro-outro.md).
- *(förslag)* Färgen tas från sångens sak: moroten orange `#F58A2C` (081), traktorn röd `#EE4B3B` (082). Är saken blå som himlen väljs en annan stark färg som syns mot den.
- I koden: `titeln(scen, text, hojd, farg)` i `flykt.js`. Bokstävernas mitt ligger i x = 0, så sätt `TITEL.G.position.x` till samma x som himmelsvyn tittar på (0,1 i 081, −0,22 i 082). Inga moln bakom bokstäverna.

### Refrängens koreografi

Två till fyra rörelser, en per sångrad, i samma ordning varje gång. De ska gå att härma sittande i en soffa.

| | Rad | Rörelse |
|---|---|---|
| 081 | *Väx* (1) | hukar, liten |
| | *väx* (2) | växer |
| | sista ordet | sträcker sig högt |
| 082 | *Kör* (1) | lutar sig åt vänster |
| | *kör* (2) | lutar sig åt höger |
| | *Brum, brum* | en avgaspuff på varje |

### Mellanspelet och dansen

- Dansen följer `lk-figur` 3c: tyngden landar **på** slaget, resten av kroppen följer efter. Fyra slag med armarna i tur och ordning, fyra slag med båda uppe och små skutt (`dansen()` i `landet.js`).
- **En scen med bara saken**, dansande på ren botten i en stark färg (Sanna: *"consider a scene with just dancing carrots on clean bg"*). 081: fem morötter på gult, rosa och blått. Saken gör **samma koreografi som figuren**. 082 har ingen sådan scen.
- **Platt blir 3D i bild** (Sanna om 081, 2026-12-13: *"connect the 3d version with the 2d version"*): saken växer, snurrar som ett kort och byts mot 3D-modellen strax innan kortet står på kant (`till3d()` i `boken.js`). Ett regn av samma sak i 3D, hängt framför kameran, täcker bilden på ett slag och är övergången till figuren (`regnet()`). *(väntar på Sannas ja)*
- **Flyt i dansen** (Sanna om 081: *"better fluid flow in dance"*): skutt och viktbyte i samma takt, ett per slag, aldrig skutt på vartannat slag när tyngden byter sida på varje. Vandringen i sidled är en lång våg på åtta slag, inte steg. Armarna ligger 0,34 slag efter kroppen. Bedöm dansen i 30 fps (`LK_FPS=30` med `--snabb`). *(väntar på Sannas ja)*
- **Rörelse till musiken före mönster** (Sanna om 081, 2026-12-15: *"skip pattern carrots here and focus more on motion to music"*): när flera likadana saker dansar gör de samma rörelse på samma slag, högst 0,05 slag mellan grannarna. Mät basens slag i mellanspelet och lägg de tunga landningarna och det stora hoppet där (`rosaDans()` och `BAS` i 081). Det stora hoppet ligger före nästa övergång, så att det syns.
- Kritringen går in i och ut ur dansen. I 081 ligger den halvöppen på ett slag.
- Händer något mer i mellanspelet (hästen äter) får det egna slag och minst 2 s per moment, så att det hinner synas.

### Det stora ögonblicket

Ett per film. I 081 kastas moroten upp, snurrar i 3D framför ljusstrålar och fångas på slaget (Sanna: *"carrot flies in the air in 3d spinning with beams of light behind it"*).

- Strålarna har himlens egen färg, bara ljusare (*"tone down shine … more tonal"*).
- Snurren är lugn, ungefär ett och ett halvt varv (*"spin slower"*).
- Saken går i en båge bredvid ansiktet, aldrig framför.
- Modellen görs i Sculta. Finns ingen 3D-modell räcker en stor närbild på slaget.

### Slutet

- Låt sången klinga ut (Sanna: *"have longer outro, dont cut it off"*). Figuren dansar, gör ett sista hopp eller skutt på slaget och vinkar ca 3 s.
- Kritringen sluter sig runt **figurens ansikte**, till svart, när sången tonat ut. Den ska vara mjuk och nästan rund (Sanna om 082: *"ouro a bit jagged, polish"*): `KAM.irisVid(…, { iris: [0, 1.1, 1.45, 2.2], len: true })`.
- Räcker inte sången förlängs bilden, aldrig ljudet (082: 0,9 s efter sången).
- Sedan prenumerera-kortet och outrot som i alla avsnitt.

## Takten

Allt ligger i `storyboard/takt.mjs`, i **sångens** tid. Filmtid = sångtid + `FORE`.

1. **Orden** (`ORD`) med whisper (mlx, large-v3-turbo) i korta fönster. Handlingarna följer `ORD`, inte undertexten i sångfilen: den låg upp till 1,5 s fel i 082.
2. **Slagen** med librosa. Tempot driver i båda sångerna, så använd aldrig en fast period. Antingen alla uppmätta slag (`SLAG`, 082) eller ett ankare var 16:e slag (`B()`, `slag()`, 081).
3. **Kontrollera mot slutet av sången också.** 081 låg ett halvt slag fel redan vid 0:40 innan den mättes om.
4. **Byts låten görs takten om från början**, och alla bilder med den.

Vad som ligger på vad:

| På ordet | På slaget |
|---|---|
| handlingen i raden (*plask*, *dra*, *mums*) | gungningen i figur, träd, blommor |
| en ny sak som nämns kommer i bild | skutt: både avstamp och landning |
| refrängens rörelser | en glidning **landar** (`narmast()`), kritringen är halvöppen |
| solen ler, blasten växer | kast, fångst, sista hoppet |

Lugnt ändå: gungan är liten, skutt bara på utvalda ord, inga studsar däremellan.

## Kameran

| Mätt 2026-12-13 | 081 | 082 |
|---|---|---|
| Bilder | 40 | 37 |
| Median per bild | 4,2 s | 2,9 s |
| Övergångar | 34 glid, 6 kritringar, **0 klipp** | 28 bilder in på klipp, 7 på glid, 2 på kritring |
| Glidningens längd | 1,1–2,7 s, oftast 1,2–1,6 | 1,5–2,7 s |

- **Glid är normalläget** (Sanna: *"more smooth transitions and variations … nice flow and pacing"*). Vidare ner i jorden, upp till solen, tillbaka till figuren.
- **Klipp går bra i körningen**, på radens början, när traktorn är kvar på samma ställe i bilden och bara utsnittet ändras: helbild → hjulet → föraren → helbild.
- **Aldrig ett klipp där figurerna har bytt plats.** Det var de två skarvar Sanna bad om bättre övergång på i 082 (1:16 och 1:33). Låt dem gå dit i bild med kameran efter, eller ta kritringen.
- **Till och från ren botten: raka klipp på slaget, ingen kritring** (Sanna om 085, 2026-12-15: *"dont use circle transitions, just more simple cuts"*). Kritringen är kvar i filmens sista bild.
- **Molnen står nästan still i bild** även när kameran går i en båge (Sanna om 085, 2026-12-15: *"have clouds move less in the sky"*): `HDX` i 085:s `angen.js`.
- **Byter figuren sak i tassen:** zooma in tills figuren är utanför bild, byt där, zooma ut (081 vattenkannan, Sanna: *"maybe zoom in and out"*).
- Blanda hel, halvnära och nära, och gå hellre närmare än längre bort (Sanna: *"closer crop"*).
- **Rörlig men lugn** (Sanna om 089, 2026-12-17, efter en kamera som i 087 åkte runt båten och klippte på varje rad: *"a bit more calm"*): högst tre bilder per refräng, varv runt figuren på högst ca 10°, och en lång glidning hellre än ett ryck på varje ord (`LUGN` och `refr()` i 089:s `havet.js`). *(väntar på Sannas ja)*
- `kamera(cam, VY, { fovGlid: true })`, `KAM.glid()`, `KAM.vy()` och `KAM.irisVid()` ur `uppslag.js`.

## Världen

**Gemensamt:** papperskorten, de vita kanterna, himlen, kullarna, solen med ansikte och djupet ur `produktion/three-rum/popupbok/`. Landskapet är helt uppfällt från första bilden.

- **Neutralt dagsljus, inte bokens varma ljus** (Sanna om 082, 2026-12-13: *"looks a bit too yellow"*, *"update recept so not all get this yellow glow"*): `ljuset(scen, DAGSLJUS)`, båda ur `uppslag.js`. Bara `ljuset(scen)` ger bokens persikofärgade sol, som gör vitt beige och himlen turkos. Koll: moln, vita kanter och kaninens mage ska se vita ut, inte gräddgula, och himlen blå. Varmt ljus bara när sången handlar om kväll, och då bara i den delen.
- **En skugga per sak** (Sanna om 082, 2026-12-13: *"shadows are a bit double, both under object and cast to the side"*): behåll den mjuka, ljusa kontaktskuggan under saken (`KSKUGGA`, täckning 0,34 utan svart kärna, Sanna 2026-12-14: *"soften shadows"*) och låt inte mark, väg, kullar, himmel eller pölar ta emot solens skugga (ingen `receiveShadow` på dem). Saker som görs utan `kort()` (korg, fordon, djur) behöver en egen kontaktskugga, annars svävar de.

- **Rena linjer i bakgrunden** (Sanna om 089, 2026-12-17: *"more minimal clean lines in bg"*): en eller två rader kullar i långa linjer, inga lager vars vita kanter korsar varandra, inga täta små streck i vatten eller mark. Vatten får ha kurvor, men långa och stora, inte många små vågor (*"water can be curved but less small curves waves"*, *"a bit too much going on"*). Kullarna får vara höga (*"bg hill should be a bit higher"*).
- **Väder görs av vädret, inte av figuren** (Sanna om 089: *"maybe wind is blowing sail not mouth"*): vinden är vita kritstreck med en lock, figuren reagerar.
- **Inga gnistor** (Sanna: *"no sparkles"*).
- Solen lyser svagt (*"more subtle shine of sun"*).
- Vita kanter tunna: kaninens var för tjock i 081. Se skillen `vita-kanter`.
- Ingen skugga under en figur som sitter på marken.

### När landet rullar (082)

- Vägen, ängen och sakerna vid vägen går lika fort som hjulen rullar, kullarna långsammare ju längre bort, himlen nästan still.
- Marken och kullarna är remsor där bilden speglas i varje skarv (`MirroredRepeatWrapping`), så att de kan rulla hur länge som helst.
- Farten är en lista (`FART`), och summan av den styr vägen, hjulen och allt vid vägkanten. Då slirar inget, och det går att sakta in på *"sakta ner"*.
- I backar lutar fordonet och släpet var för sig, och släpet följer efter 0,09 s senare.
- Avgaspuffen går rakt upp, ovanför taket, och driver bakåt först där. Den ligger bakom hela traktorn (Sanna: *"smoke from tractor overlaps weird"*).
- Rata saker som stör: ratten togs bort (Sanna: *"remove ratt"*).

### När vi tittar ner i jorden (081)

Sanna: *"can we have just ground and look inside ground instead?"* och *"only show underground when zoom in there not all the time"*.

- Marken är vanligt gräs med ett brunt land, ingen odlingslåda och ingen lucka. Under finns ett snitt genom jorden med frö, rot och morot, täckt av en gräsbacke (`marken()` i `uppslaget.js`).
- Backen öppnar sig i en vinglig rundel med kritkant **när kameran redan är nära**, så att den dyker genom jorden till en stor närbild (`rotN`) och sedan drar sig ut (`rot`). Sanna: *"more cinematic transition"*. Öppningen börjar i landet, inte i gräset, och sluter sig tidigt på vägen upp (`underjord()`, `OPPNING`).
- Ingen vit kant där ovansidan möter snittet, den går tvärs över fötterna. En svag skugga räcker.
- Det som dras upp går rakt upp tills det är helt ute och vrids först sedan i famnen.
- Det som gungar på marken lyfts lite, så att hörnen inte går ner i gräset.

### När vi flyger (087) *(förslag, väntar på Sanna)*

En liten rund jord i 3D rullar under planet och kameran åker runt det, se `avsnitt/087-flygplanet/storyboard/varlden.js` (`jorden`, `saker`, `molnhav`, `molnbank`, `rok`, `fallskarm`, `regnbage`). Få saker, en färg per sak, kritstreck i mark och vatten men en ren, slät himmel utan krita (Sanna 2026-12-15: *"odd texture to blue sky"*, *"too cluttered"*).

### När vi åker in i skogen (prov 2026-12-18)

Sanna 2026-12-18 om provet: *"love this"*. Det är ett prov på 19 s utan sång, inte en färdig film.

Kameran börjar bland trädtopparna mot en pappersvit himmel och åker ner och **in mellan stammarna**, i djupled, fram till ett stort träd där figuren tittar fram. Träden är klubbträd i kod (tre klumpar på en stam), gulgröna nära, gröna i mitten och tealfärgade längst bak, med två rader dis-skog utan vit kant bakom. Gången i mitten hålls fri för kameran, och kameran står lägre än figurens huvud så att träden reser sig och himlen får plats. Färgerna följer utgångsläget i `stil/art-direction-v2.md`. Se `produktion/three-rum/skogen-prov/skogen.js`.

## Figurerna

- **En huvudfigur**, och högst en vän som kommer in halvvägs.
- **Armarna:** i vila hänger de och följer efter takten. Lyfta pekar de snett utåt (80–115°) och skjuts in lite, så att roten sitter bakom kroppen utan glipa (Sanna: *"polish rig and arms of bunny"*).
- **Det figuren håller sitter i tassen** och följer den i varje bildruta. Det hänger aldrig framför ansiktet.
- **Att äta** byggs i steg: sträcker sig fram, en tugga på varje *mums* eller slag, saken blir kortare, tuggar, smulor, det sista bladet sist.
- **Ett djur på fyra ben som springer galopperar** (Sanna 2026-12-14, två förlagor): bakben, bakben, framben, framben, och sedan svävar det med benen samlade under sig. Kroppen gungar. Benen ritas i kod som mjukt böjda ben med knän (Sanna: *"use knee rig"*, *"polish horse legs"*), och hoven har en plats på vägen så att den inte glider (`benen()` och `travet()` i `landet.js`). Korta kliv går i diagonala par.
- **En glad rad får en stor reaktion** (Sanna: *"hurra reaction bunny"*): båda armarna upp, och ett par skutt på slaget.
- **Ta bort vännen ur bild när raden handlar om något annat** (Sanna om *"Sakta ner"*: *"no horse here"*). Låt den gå ut själv i god tid.

## Ljudet

**Sången läggs på en enda gång.** Om scenen har sången i `extra` ligger den redan i scenfilmens ljud. Lägger man på `sang.m4a` en gång till låter sången konstigt och burkig (087, Sanna 2026-12-15: *"song sounds odd"*).

Sången, oförändrad och hel, är alltid starkast. Effekterna är få och svaga (0,2–0,5 i 082) och ligger på handlingen: plask, knaper, hopp, ett *jippi-4*. Olika sånger är olika starkt inspelade, så ställ volymen per sång och mät slutfilmen (−14 LUFS, topp högst −1,5 dBFS).

## Filerna

Kopiera från den sort som passar: **081** när världen står still, **082** när landet rullar.

| Fil | Vad |
|---|---|
| `manus.md` | status per grind, kort, bild för bild med sångens tid, refrängens koreografi |
| `sang.m4a` | sången, oförändrad. Byts den heter den gamla `sang-forra.m4a` |
| `storyboard/takt.mjs` | `FORE`, `SANG`, `ORD`, slagen (och i 081 alla vyer) |
| `storyboard/uppslaget.js` | 081: landskapet, marken och scenen med bara saken |
| `storyboard/flykt.js` | 081: titeln, strålarna och saken i 3D |
| `scener/<scen>/<scen>.js` | scenen. 081: `boken/boken.js`. 082: `landet/landet.js` |
| `scener/render.mjs` | pekar på den delade renderaren |

`scener/stills.sh` i 081 tar stillbilder på sångtider i stället för filmtider.

## Grindar

| Grind | Vad Sanna får se |
|---|---|
| **0 · Plan** | sorten, figuren, refrängens koreografi, det stora ögonblicket, nya saker |
| **1 · Stillbilder** | en per sångrad. Rullar landet: först ett körprov på ca 10 s av refräng 1 |
| **2 · Förhandsvisning** | hela sången med `--snabb`, efter att `--kontroll` är ren. Läggs på feedbacksidan |
| **3 · Slutrendering** | i molnet. Sedan prenumerera-kort, outro, miniatyr och YouTube-text |

Byts låten efter grind 2 börjar den om på grind 1.

## Mall för nästa

```
Sång:               … (längd, slag per minut)
Sort:               saken växer / vi åker
Figur:              …          Vän: … (eller ingen)
Saken:              …
Refrängens krok:    "…, …"
Koreografin:        rad 1 → …   rad 2 → …   sista ordet → …
Det som förändras:  refräng 1 …   refräng 2 …   sista …
Mellanspelet:       vem dansar, vilken bottenfärg
Stora ögonblicket:  … på ordet "…"
Intro:              vad leder kameran ner från himlen
Titelns färg:       … (en enda)
Nytt att göra:      högst 2 saker
```

## Checklista före förhandsvisningen

- [ ] Titeln kommer bokstav för bokstav i himlen, i en enda färg och mitt i bild
- [ ] Sången är hel och oförändrad, och slagen stämmer i början, mitten och slutet
- [ ] Varje rad har en handling, och den händer på ordet
- [ ] Refrängens rörelser är exakt lika varje gång, och något i världen är nytt
- [ ] Inget klipp där någon har bytt plats
- [ ] Glidningar, skutt och kast landar på slag
- [ ] Ingen bok, inga gnistor, inga djurnamn
- [ ] Vitt är vitt och himlen blå, ingen gul ton (`DAGSLJUS`)
- [ ] En skugga per sak, under den, ingen åt sidan eller på kullarna
- [ ] Det som hålls sitter i tassen, inget framför ansiktet
- [ ] Hjul och hovar glider inte
- [ ] Dans, vink och mjuk kritring i slutet, inget avhugget
- [ ] `--kontroll` ren, och täta bilder (6 per sekund) runt allt som rör vid något

## Inte avgjort

- **Scen med bara saken:** finns i 081, inte i 082. *(förslag)* ett fast inslag i serien.
- **Seriens namn utåt:** om *Kritans musik* också ska stå i YouTube-titlar och på miniatyren.
