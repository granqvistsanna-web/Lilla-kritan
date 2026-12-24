# Dinoland 4: Dinorna gungar

Grov hel film (steg 2 i [format/dinoland.md](../../../format/dinoland.md)), byggd 24/12 efter [bygge-3-6.md](../bygge-3-6.md). Manuset ligger i [manus.md](manus.md). Filmen är **`dinorna-gungar-snabb.mp4`** (960 × 540, 30 bilder/s): 3:19 + prenumerera-kortet.

| Fil | Vad |
|---|---|
| `film.js` | hela filmen: gungan, stenarna, tidslinjen, rörelserna, kamerorna, kritan och ljuden |
| `index.html` | laddar avsnitt 2:s frusna scen (`../dinon-sitter-fast/bas.html`) med `film.js`. Inget i avsnitt 1 eller 2 är ändrat |
| `rost.txt`, `rost/`, `rost-langd.json` | Malins 33 repliker (en tagning, `rost/tagning-1.mp3`) och deras längder. Hela tidslinjen räknas ur längderna |
| `bilder/` | bilderna ur ElevenLabs (`original/`), `jobb.json` (prompterna) och `frilagg.py` (friläggningen). `busk1–3.png` är kopior ur avsnitt 3, så att ängen ser likadan ut |
| `rendera-snabb.sh` | hela förhandsvisningen med röst, effekter och kort |
| `strip.mjs` | täta bildremsor direkt ur scenen till `st/`: `node strip.mjs namn "a:b:steg" [kolumner] [bredd]` |
| `rorelsekoll.mjs`, `stillakoll.py` | rörelsekollen. Den som står på stocken mäts i stockens rum, så gunget räknas inte som glid |
| `prov/` | gunget i två takter, 8 s var, 30 bilder/s |
| `gung-prov.js`, `prov.html`, `stills/prov/` | stillbildsproven av gungan |

## Rattar (i `film.js`)

- `MAXV` = 7,4° är lutningen när en ände ligger i gräset. `VTAL` är lutningen efter sten 1, 2 och 3 (5°, 2,5°, 0°).
- `GF`, `GA`: gungets takt och utslag (0,5 Hz, 8,1°). `GA` är större än `MAXV`, så att änden når gräset i varje vändning. `konU` och `KON` ger ögonblicken då den gör det. `&takt=1` visar 1 Hz och 4°.
- `lut(t, v, typ, T)` lägger in en tippning: `duns` (faller och studsar lite), `sten` (fjädrar), `mjuk`, `klipp`.
- `VZ`, `VH4`: stenarnas platser och höjd. `VFORM`: varje stens egen form, vridning och ton. `BUSKAR`: buskarna bakom gungan.
- `&rost` lägger på Malin, `&text` visar replikerna som text.

- `PLUMS`: när rosa dinon sätter sig (sätts i scen 9). `RP4`: hennes sittpose. `SITT_D`: hur mycket huvudet flyttar sig då, så att närbilderna följer med.

## Kommandon

```bash
LK_FPS=30 bash produktion/da2/dinorna-gungar/rendera-snabb.sh
```

## Val gjorda åt Sanna

- **Takten: 0,5 Hz**, och sedan omgång 2 hela vägen ner i gräset (±7,4°). I 1 Hz ryms bara ±4°, och då syns det knappt att de gungar i helbilden. Den lugna takten liknar en riktig gungbräda.
- **Buskarna** kommer ur avsnitt 3 i stället för nya bilder: samma äng och inga krediter.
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
