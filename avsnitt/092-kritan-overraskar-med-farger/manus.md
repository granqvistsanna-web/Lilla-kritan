# Avsnitt 092 – Kritan överraskar med färger (v2: picknickkorgen)

**v2 2026-12-18** efter Sannas feedback på förhandsvisningen 17/12 (*"polish script and make new lines, more engaging"*, *"det blir lite repetitivt"*, *"make bunny larger"*, *"put drawn items in a basket"*, *"draw code basket"*, *"improve paper transition"*, *"better drawings"*, *"more visually stunning"*). Förslaget: [`forslag-v2.md`](forslag-v2.md), Sanna: *"Ja, kör v2"*. Version 1 (manus, rader, scen) ligger i [`v1/`](v1/), rösten v1 i `assets/ljud/roster/kritan-overraskar-med-farger/`.

## v2 i korthet

- **Berättelsen:** kaninen ska ha picknick men korgen är tom. Kritan ritar det som ska i korgen.
- **Övergången:** den färdiga teckningen lossnar som ett klistermärke och flyger i en båge ner i korgen (korg i kod). Inget blad rivs.
- **Fem sorters block:** vanlig (äpplet), fel färg (blå banan, grön nalle), kaninen gissar fel (en boll? → grodan, delarna avslöjar), kaninen vet redan (morotsblasten, moroten äts upp), smaka (tre blåbär, kaninen äter ett), bit för bit (glassen, druvorna).
- **Picknicken** ersätter *Minns du?*: papperet rullas upp, kaninen plockar upp sakerna (*Något rött!*), sist en regnbåge över hela väggen och kritan står med på golvet.
- **Bilden:** kaninen 1,25 × v1 (DS 0,9) och synlig medan kritan ritar, teckningar med 2–6 detaljstreck, färgsken på väggen när färgen kommer, solfläck på golvet.
- **Ingen filt (Sanna 2026-12-22, *"remove the blanket"*, *"blueberries"*):** det blå är tre blåbär. *"Tre små bär!"*, *"Vilken färg blir bären?"*, *"Blå! Blåbär!"*; ordet blåbär sägs först med färgen, annars avslöjar det svaret. Sedan flyger ett bär in i kaninens mun: *"Kaninen smakar ett. Mums!"*. Repliker ur `malin-v2-blabar-2.mp3`, bilden delad med `fframes/dela-bar.py`.
- **Feedback 2026-12-22:** alla teckningar omritade med skuggstreck och detaljer (`fframes/teckningar.py`), moroten äts bett för bett vid munnen, inget sticker ut under korgen, ägget har samma papper och vägg som de andra, musiken 6 dB lägre.
- **Rösten:** `assets/ljud/roster/kritan-overraskar-med-farger-v2/`, v4-tagning `produktion/ljud-original/roster/092/malin-v2-tagning-1.mp3`, rad 10, 23, 32, 50 och 75 ur `malin-v2-fix-1.mp3` (whisper hörde "äckle", "gyråvuda" i tagning 1). Alla ljud fanns redan (`korg`, `swoosh`, `landa-mjuk`, `prassel-tyg`, `kanin-ny-trumpen/-sniff/-fragande`).
- **Intro (Sanna 2026-12-23, *"new intro"*):** sångintro v2 (sol, kullar, kritan skriver bokstäverna), titeln på skylten: `intro/intro-v2.mp4` (`produktion/youtube/sang-intro-v2/fframes`, färg turkos), med jingeln och effekterna i samma fil. Nya prenumerera-kortet (22/12) är med. Sätts ihop med `bash verktyg/rendera-plats.sh bash avsnitt/092-kritan-overraskar-med-farger/film/satt-ihop.sh`; scenen är oförändrad. Förhandsvisningen före bytet: `film/aldre/`.
- **Engelska introt (Sanna 2026-12-29, *"make intro english just instrumental"*):** `intro/intro-v2-en.mp4` är det korta introt utan sång, 5,5 s: `render.sh turkos "Learn Colors with the Crayon" … --en --kort`. Titeln är lång och blev klar först när kritsvepet började, så i en tillfällig kopia av intro-craten kommer den snabbare: i `src/lib.rs` `i as f64 * 0.06 + j as f64 * 0.015` i stället för `0.2` och `0.035`. Den delade koden är oförändrad, så en ny rendering med skriptet får den långsamma titeln igen. Förra filmen: `film/aldre/avsnitt-092-en-sjungen-jingel.mp4`.
- **Nya kaninen och bildlyft (Sanna 2026-12-23, *"more visually engaging and stunning"*, *"update to latest kanel"*):** kaninen är nya stilen (`premium/cut-krita/`, knän, platta fötter, mjuka öron och svans, `kanel::rita_ny` i fframes). **Färgfältet:** när rätt färg kommer växer ett stort fält i sakens färg fram på väggen bakom papperet och ligger kvar tills saken flyger till korgen; fel färg och det vita ägget får inget fält. Väggen har svaga tapetprickar, ett snett ljusband och kaninens mjuka skugga. **Kaninen spelar med:** vid fel färg klipps det till en tvåbild där hon rycker till och blir skeptisk, vid bollgissningen är hon klurig, vid moroten mallig, och när färgen kommer blir hon överraskad och sedan jätteglad.
- **Tider:** `storyboard/rader.mjs` (v2, 80 rader, 6:23 scen). Animatiken i `storyboard/` är v1:s och inte omgjord.

| Grind v2 | Datum | Sanna |
|---|---|---|
| Förslag och manus | 2026-12-18 | ✅ *"Ja, kör v2"* |
| Rösten | 2026-12-18 | ⏳ |
| Förhandsvisning | 2026-12-18, ny 2026-12-22 | ⏳ |

---

# Version 1 (17/12)


Nytt slags avsnitt: **en gissningslek med färger**. Kritan ritar konturen av en sak, barnet gissar först vad det blir och sedan vilken färg, och kritan fyller i. Idén kommer från USA-researchen 17/12 (`produktion/youtube/kanal-en/usa-research-2026-12-17.md`, del 2), där färger som avslöjas med en överraskning är nischens största tema. Vi lånar bara formatet. Kaninen tittar på med barnet och reagerar. Längre fram kommer en engelsk version för Tiny Crayon TV, "Learn Colors with the Crayon".

Rösten, figurens ljud och klistermärkena görs som i bilderboken (`format/bilderbok.md`), kritan med `verktyg/kritan-ritar.js` och färgklickarna med `verktyg/klistermarke.js`.

## Status

| Grind | Datum | Sanna | Fil |
|---|---|---|---|
| 0 · Variant | 2026-12-17 | valde C, *"kaninen vid blocket"* (A: bara kritan, B: i boken) | – |
| 1 · Manus | 2026-12-17 | ✅ *"Ja, kör"*: replikerna och de fyra avstegen nedan | `rost.txt` |
| 2 · Saker | 2026-12-17 | ✅ ritytan: *"Papper på väggen"* (i kod, ingen ny sak); sakerna och konturerna: *"Ja, sakerna är bra"* (ABC-grodan, nalle-v2-ljus-tunn) | `bildlista.md`, `grind2/` |
| 3 · Rösten | 2026-12-17 | ✅ *"Ja, rösten är bra"*: tagning 1 (v4, 2:05) delad i 79 filer, inga avklippta ord | `produktion/ljud-original/roster/092/malin-tagning-1.mp3` → `assets/ljud/roster/kritan-overraskar-med-farger/`, alla i följd: `ljud/provlyssna-rost.m4a` |
| 4 · Figurens ljud | 2026-12-17 | ✅ *"Ja, ljuden är bra"*: bara befintliga ljud | `ljud-effekter.md`, `ljud/provlyssna-ljud.m4a` |
| 5 · Animatiken | 2026-12-17 | ⏳ (Sanna 17/12 kväll: snögubben → ägget, ny tagning `produktion/ljud-original/roster/092/malin-tagning-2-agg.mp3` för 55–59; blåare vägg `#A3CDEE`, honungsgult golv `#F1D7A6`; Sanna: *"Ja, bra"*) 92 stillbilder, 6:37 med sångintrot (utan prenumerera och outro, ca 6:55 med dem) | `storyboard/animatik.mp4`, `storyboard/kontaktark.jpg`, `storyboard/index.html` |
| 6 · Förhandsvisning | 2026-12-18 | ⏳ feedback på v2 (musiken lägre, bättre äppelteckning, inget tickande, märket stort först, mycket större korg med sakerna i): scenen ombyggd i Rust (fframes) – Sanna: *"rebuild in rust"* | `fframes/` → `scener/rummet/rummet.mp4`, JS-versionen i `scener/rummet/aldre/` |

## Kort

| | |
|---|---|
| **Titelkort** | Avsnitt 92 · Kritan överraskar med färger |
| **Figurer (max 3)** | kaninen ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md), v2-rigg klar). Kritan är en sak |
| **Platser (max 2)** | ett enkelt rum i kod: bara ljusblå vägg och vitt golv (Sanna 2026-12-17; vardagsrummet v2 kasserat), en enda plats |
| **Nya saker (max 2)** | regnbågen (i kod). Ritytan är ett stort papper fasttejpat på väggen, ritat i kod (pynt) |
| **Saker som finns** | applet-rott, banan (v2), groda-abc, morot, hink-bla, glass-rosa, druvor, nalle, agg-abc |
| **Nya poser** | kaninen kramar nallen (avsnittets enda nya pose); resten är standard: titta, hoppa, glad, förvånad, vinka, nosa |
| **Kärna (en mening)** | Kritan ritar tio saker, barnet gissar vad de blir och vilken färg de får, kaninen blir glad av varje, och till sist ritar kritan en regnbåge med alla färger. |
| **Barnet övar på** | färger (röd, gul, grön, orange, blå, rosa, lila, brun, vit), saker, att gissa och vänta, minnas |
| **Längd** | animatiken 6:37 + prenumerera och outro ≈ 6:55 (uppskattat 9:30 i grind 1; se storyboard) |
| **Musik** | sångintrots jingel (8,7 s) och sedan `assets/ljud/musik/abc-bad-lang.m4a` lågt under allt (Kritans ABC-bädden). Ingen ny musik |

## Avsteg (godkända 2026-12-17)

1. **Längden blir ca 9:30**, inte 3–4 min (`regler.md`): filmen ska kunna gå för sig och i en färgmix. Varje färg är ett eget block, så att den går att dela upp.
2. **Kritans linje är neutral `#3a2c28`**, inte sakens mörka ton (`kritan-ritar`): annars avslöjar linjen färgen. Ge inte `farg` till `ritBana`; `qa-scen.py` säger då inget, och det är rätt här.
3. **20 frågor till tittaren** i stället för en (`regler.md`): frågorna är formatet. Pausen efter varje är 3 s (vad) och 4 s (färg).
4. **Ägget ritas på ett ljusblått blad**, annars försvinner den vita mot krämvitt (minnet om ljusa saker: färgad platta).

## Varje färg, ca 38 s, alltid samma ordning

| # | Bild | Ljud |
|---|---|---|
| 1 | Helbild: kaninen vid ritytan på vänster tredjedel. Inledningsrepliken | – |
| 2 | Detalj på ritytan: kritan kommer in uppe till höger och ritar konturen + 2–6 detaljstreck (ca 4 s) | `krita-ritar`, `hmm-N` en tredjedel in |
| 3 | Kritan till väntplatsen. **"Vad blir det?"** 3 s paus, kameran kryper in +12 % | bädden lågt |
| 4 | Närbild kaninen som lutar huvudet → detalj: **"Ett äpple!"** | `kanin-gullig` |
| 5 | **"Vilken färg blir äpplet?"** 4 s paus, kritan svajar | – |
| 6 | Fyllningen inifrån (0,7 s), gnistor. **"Röd!"**: färgklicken slås upp som klistermärke (`klistermarke.js`, plattan i färgen) | `pling`, `klistra` |
| 7 | **"Ett rött äpple!"** saken hoppar lätt på sin botten | – |
| 8 | Reaktionsslaget: halvnära eller närbild på kaninen och saken, rörelsen först och Malin efter | sakens ljud |
| 9 | Klistermärket flyger upp i raden längst upp; bladet rivs av, ett nytt blad är under | `ritsch` |

Saken som kritan fyllt flyttas till golvet eller bordet bredvid kaninen och står kvar resten av filmen (allt syns i slutet).

### Saker och reaktioner

| Färg | Sak | Reaktion (rörelsen först) | Ljud |
|---|---|---|---|
| röd | äpple | kaninen tar en tugga | `nom`, `mums` |
| gul | banan | bananen vickar fram och tillbaka på papperet | `vick` |
| grön | groda | grodan hoppar ner på golvet, kaninen hoppar efter | `kvak`, `hopp-mjuk` |
| orange | morot | kritan "ger" moroten (den glider till kaninens tass), *Varsågod* – *Tack, kritan!* | `knaper-morot`, `kanin-tack` |
| blå | hink | kaninen trummar två gånger på hinken | `hink-dunk` |
| rosa | glass | kaninen smakar, ögonen sluts av njutning | `slick` |
| lila | druvor | tre druvor lyser upp en i taget, klistermärkena 1–2–3 (filmens enda räkning) | `plopp` |
| brun | nalle | kaninen kramar nallen (nya posen), Malin: *precis som kaninen* | `nalle-hopp` |
| vit | ägg | kaninen klappar ägget försiktigt | `tass-klapp`, `fniss` |
| alla | regnbåge (kod) | båge i fem kritfärger fylls i från vänster, glitter, kaninen hoppar jätteglad | `glitter`, `jippi-4` |

## Formen

| Del | Rader | Ca |
|---|---|---|
| Intro | sångintro v2 (8,7 s), titelkort | 0:00–0:12 |
| Hej | 01–04: kaninen hoppar in till ritytan | 0:12–0:25 |
| Tio färger … nio saker | 05–59 (röd → vit) | 0:25–6:10 |
| Minns du? | 60–69: kameran åker längs klistermärkesraden; "Vad var rött?" 3 s, sedan saken i närbild och dess svarsrad igen (09, 16, 22, 28, 36, 42, 47, 52, 58) | 6:10–7:50 |
| Regnbågen | 70–74 | 7:50–8:35 |
| Hej då | 75–79, i bokens ordning: fråga till djuret, svar, *Ja, bra idé!*, hej då. Kaninen tar en krita och ritar en liten egen klick | 8:35–9:05 |
| Prenumerera, kritirisen, outro | – | 9:05–9:30 |

Rad 05 *Vad blir det?* används före varje sak (samma tagning eller `roster/vad-blir-det-1`), liksom `hmm-1…7`. Inledningarna (12, 18, 24, 32, 38) växlar, och saker utan egen rad (druvor, nalle, ägg) tar en av dem igen.

## Gissa, lära, lugnt

- **Gissa:** konturen ska gå att känna igen när frågan kommer: detaljstrecken (bladet på äpplet, skaftet på bananen, grodans ögon) ritas före frågan. Färgen ska gå att gissa på de första fyra (de är "självklara"), sedan kommer överraskningarna.
- **Lära:** färgordet sägs ensamt först (*Röd!*), sedan ihop med saken (*Ett rött äpple!*), och klicken syns precis på ordet. Raden med tio klickar är repetitionen i *Minns du?*.
- **Lugnt:** en sak rör sig i taget, kaninen står still medan kritan ritar, kameran byter med klipp och kryper bara i pauserna. Bädden ligger stilla och lågt.
