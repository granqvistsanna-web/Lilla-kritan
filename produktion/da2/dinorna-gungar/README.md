# Dinoland 4: Dinorna gungar

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)), byggd 24/12 efter [bygge-3-6.md](../bygge-3-6.md). Manuset ligger i [manus.md](manus.md). Filmen är **`dinorna-gungar-snabb.mp4`** (960 × 540, 30 bilder/s): 3:19 + prenumerera-kortet.

| Fil | Vad |
|---|---|
| `film.js` | hela filmen: gungan, stenarna, tidslinjen, rörelserna, kamerorna, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`) med `film.js`. Inget i avsnitt 1 eller 2 är ändrat |
| `rost.txt`, `rost/`, `rost-langd.json` | Malins 33 repliker (en tagning, `rost/tagning-1.mp3`) och deras längder. Hela tidslinjen räknas ur längderna |
| `bilder/` | bilderna ur ElevenLabs (`original/`), `jobb.json` (prompterna) och `frilagg.py` (friläggningen). `jobb-plats.json` (Flow-prompterna), `utan_stock.py`, `platsen.py` och `stengrupp-v/h.webp` är platsen (omgång 3). `busk1–3.png` och `stenbacke-v/h.webp` används inte längre |
| `rendera-snabb.sh` | hela förhandsvisningen med röst, effekter och kort |
| `strip.mjs` | täta bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg" [kolumner] [bredd]` |
| `rorelsekoll.mjs`, `stillakoll.py` | rörelsekollen. Den som står på stocken mäts i stockens rum, så gunget räknas inte som glid |
| `prov/` | gunget i två takter, 8 s var, 30 bilder/s |
| `gung-prov.js`, `prov.html`, `stills/prov/` | stillbildsproven av gungan |

## Rattar (i `film.js`)

- `MAXV` = 7,4° är lutningen när en ände ligger i gräset. `VTAL` är lutningen efter sten 1, 2 och 3 (5°, 2,5°, 0°).
- `GF`, `GA`: gungets takt och utslag (0,5 Hz, 8,1°). `GA` är större än `MAXV`, så att änden når gräset i varje vändning. `konU` och `KON` ger ögonblicken då den gör det. `&takt=1` visar 1 Hz och 4°.
- `lut(t, v, typ, T)` lägger in en tippning: `duns` (faller och studsar lite), `sten` (fjädrar), `mjuk`, `klipp`.
- `VZ`, `VH4`: stenarnas platser och höjd. `VFORM`: varje stens egen form, vridning och ton. `BACKAR`: de två målade stengrupperna bakom gungan, `tuva(x, z, höjd, …)`: krittuvorna.
- `&rost` lägger på Malin, `&text` visar replikerna som text.

- `PLUMS`: när rosa dinon sätter sig (sätts i scen 9). `RP4`: hennes sittpose. `SITT_D`: hur mycket huvudet flyttar sig då, så att närbilderna följer med.

## Kommandon

```bash
LK_FPS=30 bash produktion/da2/dinorna-gungar/rendera-snabb.sh
```

## Val gjorda åt Sanna

- **Takten: 0,5 Hz**, och sedan omgång 2 hela vägen ner i gräset (±7,4°). I 1 Hz ryms bara ±4°, och då syns det knappt att de gungar i helbilden. Den lugna takten liknar en riktig gungbräda.
- **Ny närbild som inte står i manuset:** trollsländan på rosa dinons nos, och de tittar varandra i ögonen, innan gungan tippar. I helbilden var hon för liten för att skämtet skulle synas. Hon får också en egen bild på stockens mitt när alla tre gungar.
- **Stenarna** är 0,4 m höga och ligger 1,66, 1,14 och 0,62 m från mitten, så att de får plats bredvid lilla dinon.
- **Den gula blomman** är större än i proven och har en egen låg bild när rosa dinon lyfter.
- De svagt inspelade replikerna lyfts i mixen (sist i `film.js`). Tagningen är orörd.

## Putsomgången 24/12 (efter samordnarens granskning)

1. **"Stor och tung", "liten och lätt" (1:13–1:18):** de två bilderna på bara kroppar är borta. Nu är det halvnära med ansiktet i bild. På "tung" studsar rosa dinon till och stocken dunsar i gräset, sedan guppar lilla dinon med och vickar på tårna.
2. **Gapet före "Trollsländan gjorde det igen!":** mindre mun och mildare ögon, halvnära i stället för närbild. Samma sak vid blomman (1:34) och första gången hon åker upp (2:24).
3. **Ljudet** är sänkt 1,5 dB och taket går vid −1,7 dBFS, även på kortet.
4. **Akt 3:** varje landning syns nära. Lilla och rosa dinon har egna halvnära bilder när trollsländan letar plats. Trollsländan är 1,4 gånger större i helbilderna än i närbilderna.
5. **Stockbiten i kanten (0:55)** är borta ur närbilden på lilla dinon. I bilden före syns en hel stockände, så att man ser vart hon är på väg.
6. **Hoppen** (0:13–0:15, 0:57–0:59) är genomgångna med 0,08–0,1 s mellan bilderna: hukning före, inget ben genom stocken, fötterna still efter. Klippet ligger lite tidigare, för rosa dinons huvud hann ut ur bild. Dammet över lilla dinons ben är borttaget.
7. **Rosa dinon sitter.** Posen är lånad ur avsnitt 6 (`sittR`). Hon plumsar ner på rumpan vid 1:01, precis före "Nu sitter det en på varje sida", och sitter sedan filmen ut. I gunget lutar hon sig framåt i stället för att böja benen. Sanna har inte sett posen här än.

## Omgång 2 (24/12, charm och rörelse)

1. **Fliken, trollsländan och skuggan:** konturstrecken i magvecket ritas inte längre när lilla dinon sitter, så magen är slät. Trollsländan är 1,8 gånger större i helbilderna (förut 1,4), och sitter 20 cm till vänster om mitten så att vingen går fri från stenen. Stockens skugga är mörk vid änden som ligger nära gräset och ljus vid den som är uppe, och byter sida när stocken tippar.
2. **Gungturen:** änden når gräset i varje vändning, studsar lite, dammar och dunsar tyst, och stenarna skakar till. Båda lutar sig bakåt på väg upp och framåt på väg ner, och svansarna släpar efter. Lilla dinons tår vickar mest på väg upp. Rosa dinon blundar och har öppen glad mun på väg upp. Samma rörelser finns när alla tre gungar (2:53). Fötterna står still.
3. **Viktstenarna** har tre egna former, vridningar och toner, med grövre kritstreck och tjockare, mörkare kontur. De är gjorda i kod ur samma bild, utan nya krediter, och kritan ritar varje stens egen form.
4. **Hej då-bilden:** gungan gungar sakta vidare. Rosa dinon, lilla dinon och trollsländan vänder sig mot barnet och hälsar en i taget när de nämns, och de andra tittar på den.
5. **Förhandsvisningen** är i 30 bilder/s (`LK_FPS=30`). `UT=<fil>` skriver till en annan fil, så att den gamla filmen ligger kvar tills den nya är kontrollerad.

## Omgång 3, bilden och platsen (24/12)

Efter Sannas ord om avsnitt 3 (*"make it look more intentianl composition"*) och reglerna i [format/dinoland.md](../../../format/dinoland.md), *Så byggs en bild*. Platsen på kartan är **Stenbacken**. Före och efter: `st/fore-efter.jpg`. Bredvid Dinoland 1: `st/bredvid-dinoland-1.jpg`. Alla kameror före: `st/fore1.jpg` och `st/fore2.jpg`, efter: `st/efter1.jpg` och `st/efter2.jpg`.

**Stilen är Dinoland 1:s** (Sanna 24/12: skogen i vattenfärg i avsnitt 3 *"looks bad"*). Rosa–persiko himmel, en låg rad mörkgröna kullar, slät äng och få saker i kraftig, mättad krita. Platsen är två målade grupper, inget mer, gjorda i Google Flow (Nano Banana 2.1) med Dinoland 1:s stenar och palm som referens. Prompterna ligger i `bilder/jobb-plats.json`, originalen i `bilder/original/`, och `bilder/platsen.py` frilägger dem utan dimma. I vänstra bilden låg först en stock som krockade med gungans ände och rosa dinons svans. `bilder/utan_stock.py` stryker den och lägger Dinoland 1:s låga sten där:

```bash
uv run --with opencv-python-headless --with numpy python produktion/da2/dinorna-gungar/bilder/platsen.py
```

Platsen uppifrån (x inåt i bilden, z åt höger, från gungans mitt):

| Lager | Vad | Var |
|---|---|---|
| Fond | himlen, kullarna och ängen (basen), stenblocken till vänster och den runda stenen till höger. Mitten är tom | x 5,6, z −9,6 till −4,4 och 5,2 till 9,6 |
| Scen | stocken, den runda stenen, trappsteget, viktstenarna, blomman, frukterna | x −1,2 till 0,5, z −3,5 till 3,5 |
| Förgrund | krittuvor vid gruppernas fot, runt stenarna, blomman, frukten och stockens ände, och några närmast kameran | x 5,4 till −2,5 |

Vad som var fel och vad som ändrades (scen.bild i `window.TIDER.scener`):

| Bilder | Fel | Nu |
|---|---|---|
| Alla helbilder (2.1, 7.3, 7.5, 9.2, 11.2, 12.2, 13.2, 14.1, 14.3, 14.5, 15.1–2, 15.4, 17.1, 17.3, 18.1, 18.4, 18.6, 19.1, 19.3, 20.2, 20.4, 21.1) | stockens ändar i bildkanten, svansen avklippt, fem lösa buskar, nästan lika utsnitt efter varandra (hack) | samma helbild överallt, 4,85 m hög, med luft runt stocken. Stenarna ramar in, mitten är öppen |
| 1.1, 1.3, 4.2 (inspringet och hoppen) | tom äng, lösa buskar | stenarna i kanterna, utsnitten orörda |
| 1.2, 4.1 (hon tittar på gungan) | ensam palm i kanten, busken bakom halsen | stenblocken bakom ryggen, tom himmel framför henne och över gungan |
| 1.4 (bakom ryggen) | tom äng | den runda stenen till höger om stocken, huvudet mot himlen |
| 2.2, 5.1, 7.2, 8.1, 8.4, 14.4, 15.5, 17.2, 18.3, 20.5 (rosa dinon nära) | avklippt palmkrona uppe till vänster, busken bakom halsen | palmen är borta (den hör till Stora ängen), stenblocken bakom ryggen, luft i blickens riktning |
| 3.1 (frukten på stocken) | grön frukt mot grön buske | frukten syns mot ängen |
| 6.1 (lilla dinon kommer) | busken bakom kroppen | hon kommer in förbi den runda stenen, ny gång |
| 6.2 (lilla dinon stannar) | trångt, fötterna avklippta | hela hon syns, utan stockbit i kanten |
| 7.1 (trappsteget), 9.1, 11.1, 13.1 (kritan ritar), 10.1 (låg bild), 12.1, 14.2, 15.3, 17.4, 18.2, 20.3 | lösa buskar | ny fond, utsnitten orörda. Bakom teckningen är himlen tom |
| 7.4 (pluffet) | busk på var sida om kroppen | ny fond, utsnittet orört |
| 8.3 (ledsen) och 16.1 (trollsländan på huvudet) | huvudet och trollsländan i överkanten | lite vidare, luft över huvudet |
| 18.5, 19.2 (trollsländan på stocken) | busken bakom stenarna | lugn äng bakom |
| 20.1 (hon hovrar vid nosen) | blomman avklippt i nederkanten | vidare och lägre, hela blomman syns |
| 20.6 ("igen!") | helbild precis före hej då-bilden, nästan samma utsnitt | halvbild på lilla dinon med trollsländan på huvudet |

Rörelsen: lilla dinon går in med avsnitt 3:s nya gång (`gaFot`). Hon springer aldrig här, så `spr` används inte. Båda har lite tydligare andning i huvudet när de sitter. Vid 2:16 glider blicken från kritan till trollsländan, för där är det inte längre ett klipp. Tider, repliker, ljud och händelser är orörda.

**Krediter:** 0. Flow kostar inget för bilder, och ElevenLabs används inte till dem längre.

**Kontrollerat:**
- **Hela filmen** (30 bilder/s, 206,1 s, lika lång som förra): `qa-film.sh` har inget fryst, inget tyst och ingen avklippt röst. Ljudet −14,4 LUFS, topp −1,5 dBFS, som förra. Den flaggar 185–186 s som "boil" (två klipp tätt och gunget) och svart vid 198,5 s (toningen till prenumerera-kortet). Båda fanns i förra versionen.
- **Glid (`rorelsekoll.mjs`, `glidkoll.py`):** bara 0:03.47 och 0:04.07 för rosa dinon, när hon är utanför bild. Inget för lilla dinon.
- **Huvudryck (`huvudkoll.py`):** små vridningar i hoppen (högst 4° för rosa dinon), och för lilla dinon vid 0:55, 0:57 och 0:59. Vid 0:59 flyttas hon upp på stocken utanför bild. Samma rader som före omgången.
- **Stillhet (`stillakoll.py`):** tom för båda.
- **Ljudplanen:** 279 ljud, repliker och längd lika som före omgången.
- **Bilden:** alla 61 kameror i stillbild, och täta bilder (6/s) runt lilla dinons entré och hopp till trappsteget.

## Omgång 4: dalen (24/12)

Sedan 24/12 står gungan vid **klippans kant** i den långa dalen (`../platser/README-dalen.md`), vid 43,5 m. Sanna valde platsen bland tre: Stenbacken, mitt framför grottan och klippans kant. Dammen och vassen ligger bakom rosa dinon, klippan bakom lilla, och himlen är öppen där kritan ritar.

Dalen är standard. `&utandal` i adressen visar den gamla platsen, för jämförelse.

**Utbytt:** avsnittets två stengrupper, de lösa tuvorna, himlen och horisonten är dalens. De små tuvorna vid stenarna under gungan står kvar men har dalens gräsbilder.
**Orört:** gungan, trappstegsstenen, viktstenarna, blomman, dinorna, kritan, alla tider, repliker och ljud. Ingen kamera är flyttad, utom starten i introt.

### Val (i `film.js`, blocket `if (window.DALEN)`)

- **Vassen** är flyttad 6 m åt vänster, så att den slutar bakom rosa dinons rygg och inte står bakom ansiktet. Dammen ligger kvar.
- **Gömt:** slänterna och Stenbacken (de syns bara bakifrån i 1.4, på kant, som spetsiga toppar) och de rosa blommorna vid trappstegsstenen.
- **En ormbunke på klippans avsats** är suddad ur bilden när scenen laddas, eftersom den såg ut att sväva. Den delade bilden är orörd.
- **Introt börjar 5° högre upp** i himlen (`PMAX` 31° i stället för 26°). Annars stack klippan upp bakom titeln, och ett moln gled framför den.
- **Stocken** är lite mörkare och rödare än förut, eftersom solens sken inte längre läggs över den.

### Kommandon

```bash
LK_FPS=30 UT=produktion/da2/dinorna-gungar/dinorna-gungar-dalen.mp4 bash produktion/da2/dinorna-gungar/rendera-snabb.sh
```

Från repots rot. `dinorna-gungar-snabb.mp4` är filmen med den gamla platsen.

### Kontroller

- **Med `&utandal`:** sex jämförda bilder är exakt lika filmen före omgången.
- **`dinorna-gungar-dalen.mp4`:** samma längd (3:26) och exakt samma ljud som `dinorna-gungar-snabb.mp4`. `qa-film.sh` flaggar bara den svarta bilden före prenumerera-kortet och kortets slut, som ska vara där.
- **Bilden:** alla 61 kameror bredvid den gamla platsen (`st/dal-fore-efter-1.jpg` till `-3.jpg`). Täta bilder på introt, 1.4, lilla dinons entré och slutet.

**Inte kontrollerat:** vinden och vattnet är inte sedda uppspelade, och filmen är inte sedd i 1920 × 1080.

## Lilla dinons gränser (mätta 24/12)

| Led | Går bra | Här slutar det |
|---|---|---|
| `neck_01`, framåt och bakåt | ±20° | vid ±40° trycks huvudet mot rygg och bröst |
| `neck1`, framåt och bakåt | ±40° | |
| `neck1`, åt sidan | ±60° | |
| `chest` | ±10° | vid ±20° lyfter eller glider framfötterna (`framStill()` håller dem kvar när hon lutar sig) |
| `hips` | ±10° | vid ±20° tippar hela kroppen |
| benens nedre led | ±60° | |

## Krediter (ElevenLabs)

| Körning | Krediter |
|---|---|
| Malin, en tagning, 1 510 tecken | ca 1 510 |
| Sex bilder à ca 250 (rund sten 2 ggr, viktsten, blomma, bark, trä) | ca 1 500 |
| **Summa** | **ca 3 000 av 6 000** |

Räknat ur tecken och bilder. Nyckeln får inte läsa saldot.

## Kontroller 24/12 (omgång 2, 30 bilder/s)

- **`qa-film.sh`:** två rader. Den svarta bilden mellan kritringen och prenumerera-kortet (och kortets sista bilder) ska vara där. `boil film` flaggar 185–186 s, men det är stocken som tippar fort precis före ett klipp. Dinorna har ingen line boil, medianen är 0,0 px/s.
- **Glid:** inget med fötterna i bild. Två rader vid 0:03–0:04 gäller språnget innan rosa dinon syns.
- **Huvudryck:** satserna och landningarna i hoppen (0:14, 0:25, 0:39, 0:55, 0:57), lilla dinon utanför bild (0:59) och 3 cm runt klippet vid 2:59.
- **Stillhet (`stillakoll.py`):** sex pass på 3 s där huvudet rör sig under 2° (0:15 och 1:03 för rosa dinon, 1:01, 1:04, 1:26 och 1:54 för lilla). Då andas de, och svansen och ansiktet rör sig.
- **Repliker:** alla 33 hörs när whisper lyssnar på den färdiga mixen, även med gungets nya ljud.
- **Täta bildremsor:** gungturen, vändningarna i gräset, hej då-bilden och trollsländans platser är genomgångna med 0,1–0,33 s mellan bilderna.

**Inte kontrollerat:** ingen har lyssnat på mixen, bara mätt den (−14,4 LUFS som avsnitt 2, topp −1,5 dBFS). Filmen är inte sedd i 1920 × 1080, och rörelsen är granskad i bildremsor, inte uppspelad.

## Att putsa härnäst

1. Lyssna på mixen, särskilt om de tysta dunsarna i gungturen (2:00–2:16) känns lagom.
2. Se filmen i 1920 × 1080 före slutrenderingen, särskilt viktstenarnas kontur i närbild.
