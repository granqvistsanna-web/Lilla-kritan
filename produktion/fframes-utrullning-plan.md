# fframes för alla framtida videor – utrullningsplan

Sanna 2026-12-18: *"this rust workflow is great, lets implement it in the future for all videos"*. Det här är planen för hur det görs. **Läge 2026-12-18:** steg 0–2 är gjorda (se loggen i `produktion/fframes-bok/PLAN.md` och receptet i `format/fframes.md`); nästa är steg 3–4 med första nya bokavsnittet. **Sanna 2026-12-18:** första fframes-videon blir **094 Frukten dansar** (Kritans musik, steg 7 före steg 3–6), med en ny sång, och fframes-versionen publiceras (avsteg från princip 2, 094 var bara förhandsvisad).

**Läget:** 072 Kaninen och isen i boken finns i fframes (Rust, GPU, `avsnitt/072-…/fframes/`) med det delade biblioteket `kritan` (`produktion/fframes-bok/`). Hela filmen (3:17) renderas på ca 2 min lokalt. three.js tar 50–60 min lokalt eller 1–4 h i molnet. Sanna godkände utseendet efter skärpefixen (e018a9e9f). Jämförelsen ligger i `avsnitt/072-…/fframes/film/jamforelse-threejs-fframes.mp4`.

## Principer

1. **Publicerat får vara.** Inget som är live, schemalagt eller godkänt renderas om. fframes gäller nya videor.
2. **Ett avsnitt som redan är påbörjat i three.js görs klart i three.js**, med feedbackrundor och språkversioner. Bara nya avsnitt börjar i fframes.
3. **Nya avsnitt skrivs direkt i Rust, utan en JS-tvilling.** 072 portades mot ett facit ur JS. Det arbetssättet behövs bara när en *delad* del flyttas (en gång per del), inte för varje nytt avsnitt.
4. **Boken byggs fortfarande i three.js och sparas som GLB** (`storyboard/uppslaget.js` → `produktion/fframes-bok/exportera.mjs` → `data/bok.glb`, `uppslag.json`, `rader.json`). Det är en modell som byggs en gång, inte animation. Att också bygga uppslaget i Rust kan vänta (se steg 12).
5. **Bara det som nästa avsnitt behöver flyttas** (ponytail). En effekt flyttas till `kritan` när ett andra avsnitt använder den likadant, samma regel som för `uppslag.js`.
6. **three.js är reserven.** Om fframes inte kan göra något, stanna och säg vad som saknas (regeln i skillen `fframes-video`), och gör den scenen i three.js tills det är löst.

## 1. Vilka videotyper, och i vilken ordning

De senaste 40 avsnitten är nästan alla three.js-scener (062–100: bokscenerna, 082 landet, 083 spåret, 084–087, 089 havet, 093 gården, 094–095, 098 hagen). Bara 070, 071, 074 och 092 är 2D-SVG. Ordningen följer därför vad som görs mest och hur nära 072 det ligger.

| # | Typ | Idag | Vad som saknas i Rust | Börjar med |
|---|---|---|---|---|
| 1 | **Kritans bok** (3D-pop-up-boken) | three.js, `popupbok/uppslag.js` | figurer utöver kaninen, flera uppslag och sidvändningen (075), djur på fyra ben, temats effekter (vatten, löv, regn), fler ljus (`neutralt-ljus`, BONDGARD) | nästa nya bokavsnitt efter 100 |
| 2 | **Kritans musik** och andra 3D-scener utan bok (081, 082, 085, 087, 089, 094, 095, 098) | three.js-scener, `kamera3d.mjs` | sången som klocka (slag och takter ur `sang.m4a`), glidande kamera, ren botten, raka klipp på slaget, dansande saker, landet som rullar | en pilot: port av en kort befintlig scen (089 havet eller 094 frukten), bara för jämförelse, sedan nästa nya musikvideo |
| 3 | **Gissa teckningen** (shorts, 9:16) | prov pågår (`produktion/fframes-prov/apple/`, skillen säger "try fframes first") | flytta provets kod till `kritan` (kritan ritar finns redan där) | nästa Gissa-short |
| 4 | **Prenumerera-kortet, kritövergången, molnövergången, kritsvepet, kritirisen** | three.js/SVG, renderade en gång per språk | små 2D/SVG-scener, passar fframes bra | när steg 1–2 är klara |
| 5 | **Bilderböcker i 2D** (bilderbok-skillen, som 020) och **2D cut-out-sånger** (färgsånger, fordonssånger, 070, 071) | SVG i Playwright, `rigg-motor.js` (1 097 rader) | 2D-riggen: gången, riktningsposen, munnen, sakerna i handen, dansen i takt | när nästa 2D-avsnitt planeras; fframes ritar SVG direkt, så det är enklare än 3D men riggen är stor |
| 6 | **ABC** (074, `produktion/youtube/alfabet/`) | SVG i Playwright | klossarna, bokstavsmärkena (klistermärken bortom siffrorna 1–3), discot | när nästa ABC-film görs |
| 7 | **Mixar** | ffmpeg skarvar färdiga filmer | inget: mixen renderas inte om, den skarvas. Bara kritövergångarna mellan delarna kommer ur Rust (punkt 4) | – |

**Stannar i three.js tills vidare:**
- allt som är publicerat, schemalagt eller godkänt, och avsnitt som är påbörjade i three.js (093–100 och det som är i feedback nu);
- engelska, tyska och polska versioner av three.js-avsnitt (de är samma bild med ny röst, så de renderas med samma `--en`/`--de`/`--pl` som förut);
- miniatyrerna (`miniatyr-render.mjs`, stillbilder, ingen vinst);
- storyboardens stillbilder (grind 5) för det första fframes-avsnittet. Från det andra görs de med fframes `frame`/`strip` i samma crate (se steg 5).

**Språkversioner av nya avsnitt:** ett binärprogram per avsnitt med en flagga för språket: `--sprak en|de|pl` (svenska utan flagga) läser `data/rader-<sprak>.json` och röstmappen för språket, räknar tiderna om (repliken är olika lång) och skriver `boken-en.mp4` och `boken-en-effekter.wav`. Då fungerar `satt-ihop.sh --en` som förut. Reglerna gäller som idag: bara godkända avsnitt översätts, tyskan går genom `tysk-putsning` och `tysk-ljudkoll` (som läser den färdiga mp4:n och inte bryr sig om vad som renderade den).

## 2. Delad Rust-kod i `produktion/fframes-bok` (crate `kritan`)

Finns redan: `rigg` (blanda, blandaPose, nicka, vila, klappa, blinka, renaOgon), `kanel` (kaninens `rita()` som SVG med kant och boil), `kamera` (vy, glid, oppning, stangning, slutet, aktiv, fovJustera, en del av kamera3d), `bok` (pärmen, fallning), `fagel`, `klistermarke` (siffrorna 1–3), `kritan_ritar` (teckning, rita, glimt, RIT).

Ska lyftas ut ur 072 (det mesta ligger nu i `video.rs`, `tider.rs`, `effekter.rs`, `korten.rs`):

| Modul | Vad | Ur |
|---|---|---|
| `kritan::rader` | radernas tider: `RAD`, `S(id)`, `LN`, `MAL`, `SVAR`, `rad(t)`, `DURATION` ur `data/rader*.json` | den allmänna delen av `tider.rs` (072:s vägar stannar) |
| `kritan::uppslag` | ladda `bok.glb` + `uppslag.json`: material till metall 0, grovhet 1, `skugga` per kort, korten med fallning, `FAST`, flikarna | `video.rs` `new()`, `korten.rs` |
| `kritan::ljud` | `Ljud`, ljudmappen med länkar, `probe`, AudioMap med samma nivåer som `render.mjs` (vol · 0,4 / 0,95, mono · 0,707, slingor som bitar, `LJUD_SENT`), och **ljudlistan ur raderna** (port av `uppslag.js` `starta()`: Malin, effekterna, kritans ritslinga, mattan), så att nya avsnitt inte behöver `window.LJUD` ur JS | `video.rs`, `facit.mjs` |
| `kritan::ljus` | ljuset och skuggorna som förinställningar (sommar, vinter, BONDGARD/neutralt, kväll), **var och en med sin passade GRADERING-matris** | `video.rs` `GRADERING`, `passa.py` |
| `kritan::bild` | standarden för en bild: `Renderer` med `SKALA` 1,5, linjär tonmappning, papperet (#E9D9C2), vinjetten (0,12, högst 0,14), graderingsfiltret runt 3D-bilden | `video.rs` `render_frame` |
| `kritan::skarpa` | skärpedjupet: fokus som glider till figuren, `bokeh(fokus, ap · 1,8, blur · 1,5)` | `video.rs` `bild()` |
| `kritan::figur` | **en figur på ett kort, för alla figurer:** riggens SVG → textur varje bildruta, fot och topp, `fig2varld`, nick, vink, figurens färgton (`KANIN_TON` blir ett fält i figurens JSON), FrontSide och baksidan som syns när kortet fallit | `kanel.rs` + `video.rs` |
| `kritan::boil` | line boil på ett ställe: `feDisplacementMap` 2,5 delat med zoomen, ny brusbild 6 gånger/s, och ett "av" för avsnitt som 076 | `kanel.rs`, kritirisen |
| `kritan::kant` | vita kanten (3 px + 1 % av höjden i bild) som `verktyg/kant.js` | `kanel.rs` |
| `kritan::effekter` | det varje bok har: kontaktskuggorna, glansen, kritirisen. Spår, ring och snö stannar i 072 tills ett andra avsnitt vill ha dem | `effekter.rs` |
| `kritan::kamera` (utökad) | resten av `kamera3d.mjs`: push, settle, hold, klipp, dissolve, kritsvep, moln, zoom in/ut, och `utsnitt.js` (helbild 40 %, halvnära 60 %, kroppshöjd 430 px) | `verktyg/kamera3d.mjs`, `utsnitt.js` |
| `kritan::overgang` | kritövergången (klotter, snurra, regnbåge), molnövergången, kritsvepet (`kritsvep-korn.png`, 1,6 s) | `verktyg/kritovergang/` |
| `kritan::klistermarke` (utökad) | siffrorna 1–10, bokstäverna, ord, som `verktyg/klistermarke.js` | `klistermarke.js` |
| `kritan::takt` | för Kritans musik: slagen ur sången (BPM och första slaget, mätta en gång och skrivna som konstanter), `pa_slaget(t)` | ny, efter `format/kritans-musik.md` |
| `kritan::qa` | inget går genom något (port av `qa-3d.js`: kort genom kort, kameran för nära, figur stilla 2 s), som binär `kontroll_3d` i varje avsnitt | `verktyg/qa-3d.js` |

**Figurerna.** Riggtalen finns i en källa: `assets/karaktarer/*/premium/uttryck.html`. `produktion/fframes-bok/figurer/hamta.mjs` läser dem till `figurer/<figur>.json`, och Rust läser JSON:en. Så finns det aldrig två kopior av en låst figur att hålla lika. `kanel.rs` görs om till `kritan::figur` + `figurer/kaninen-kanel.json`. Varje ny figur (leoparden, räven, grodan, musen, kon, lammet, dinosaurierna, djuren på fyra ben ur `djur_rund.py`) får samma riggprov som kaninen: 16 poser i JS och Rust, medelfel under 0,5 av 255.

**Mallen för ett nytt avsnitt:** `avsnitt/_mall-kritans-bok/fframes/`, kopierad från 072 men bantad:
- `Cargo.toml` med `kritan` och `[patch.crates-io]` till vendor-lapparna, `build.rs`, `.gitignore` (`target/`, `data/bok.glb`, `prov/`, `facit/`);
- `src/main.rs` med `--sprak`;
- `src/video.rs` som bara har det som är temat: vyerna, figurens platser och rörelser per rad, det som händer i bilden;
- `media/` med figurens delar och avsnittets bilder;
- `README.md` med kommandona: `F frame`, `F strip`, `F preview`, `F render -o ../scener/boken/boken.mp4` och `F audio render -o ../scener/boken/boken-effekter.wav`. Det är samma filnamn som three.js-scenen ger, så `satt-ihop.sh`, `qa-film.sh` och feedbacksidan fungerar utan ändring.

**Byggkatalogen:** fframes-byggena tar 2,3–6,3 GB var (072: 2,8 GB, `fframes-bok`: 6,3 GB, de två proven 4,9 GB), och disken har 44 GB ledigt (96 % full). En gemensam `target-dir` för alla crates (`.cargo/config.toml` i repots rot) delar beroendena, och provens byggen kan tas bort.

## 3. Vad som ska uppdateras, fil för fil

| Fil | Ändring | Steg |
|---|---|---|
| `CLAUDE.md` (repot) | Produktion: nya videor görs i fframes (`format/fframes.md`, crate `kritan`, mallen), three.js bara för äldre avsnitt och påbörjade. Renderingsreglerna: fframes-render går också genom `rendera-plats.sh` (den tar GPU:n). `render-delat.mjs` och `molnrender.sh` gäller bara three.js. Kontroll: `kontroll_3d` i stället för `--kontroll` i 3D-scenerna. Line boil-regeln pekar på `kritan::boil`. | 5 |
| `format/fframes.md` (ny) | receptet: mallen, kommandona, `kritan`-modulerna, vendor-lapparna, fallgroparna i avsnitt 4 här, hur en delad del flyttas (facit och kontroll) | 2 |
| `format/kritans-bok.md` | *Filerna*, *Rendera* och *Den delade modulen* skrivs för fframes; three.js-texten blir "avsnitt 062–100" | 5 |
| `format/kritans-musik.md`, `kritans-fordon.md` | renderingen och takten i Rust | 7 |
| `format/bilderbok.md`, `bildutsnitt.md` | `utsnitt.js` → `kritan::kamera`; 2D-delen när steg 10 görs | 5, 10 |
| `format/intro-outro.md` | prenumerera-kortet ur Rust (samma filnamn per språk) | 9 |
| `.claude/skills/bilderbok` | Kritans bok-delen: grind 6 i fframes, kommandona, `--sprak` | 5 |
| `.claude/skills/lk-figur` | ny figur: riggen i `uttryck.html` som förut, sedan `hamta.mjs` → JSON och riggprovet i Rust | 3 |
| `.claude/skills/kritan-ritar` | `kritan_ritar.rs` är tvillingen till `kritan-ritar.js`: samma tal i båda så länge three.js används; nya scener anropar Rust | 1 |
| `.claude/skills/kritovergang` | Rust-versionen (`kritan::overgang`) | 9 |
| `.claude/skills/klistermarken` | `kritan::klistermarke` | 1, 10 |
| `.claude/skills/vita-kanter` | `kritan::kant` | 1 |
| `.claude/skills/gissa-teckningen` | från "prova fframes först" till fframes som standard, med `kritan`; `render.mjs` som reserv | 8 |
| `.claude/skills/sculta` | GLB ur Sculta laddas med `fframes::three_d`: kontrollera axlarna (Sculta Z upp, three.js Y upp) och att `rigg.json` ger vridpunkterna | 3 |
| `.claude/skills/tysk-ljudkoll`, `sang-oversattning`, `tysk-putsning`, `miniatyrer` | ingen ändring (läser ljud, text och mp4) | – |
| `~/.claude/skills/fframes-video` | allmän skill, används också utanför Lilla Kritan: inga LK-regler där. Bara allmänna fynd i `references/3d.md` (urklipp med alfa, skugga genom alfa, alltid UV, glTF-skillnaderna) | 2 |
| `verktyg/qa-scen.py` | `boil kod` och `krita kod` läser JS. Lägg till samma kontroller för `.rs`: boil bara genom `kritan::boil`, kritan bara genom `kritan_ritar`. `boil film` och röstkontrollerna läser mp4 och wav och fungerar som de är. Kontrollera var den letar efter `rader.json` | 6 |
| `verktyg/qa-3d.js` | portas till `kritan::qa` / `kontroll_3d` | 6 |
| `verktyg/qa-film.sh` | ingen ändring | – |
| `verktyg/rendera-plats.sh` | ingen ändring: `bash verktyg/rendera-plats.sh cargo run --release -- render …` | – |
| `verktyg/render-delat.mjs`, `verktyg/molnrender.sh`, `.github/workflows/render.yml` | ingen ändring; används bara för three.js | – |
| `avsnitt/*/film/satt-ihop.sh` | ingen ändring så länge fframes skriver `boken.mp4` + `boken-effekter.wav` | – |
| `verktyg/feedback.py` och feedbacksidan | ingen ändring (läser filmen). Prova fframes `preview` med kommentarer (högerklick på en bildruta) för snabba rundor, om Sanna vill | 4 |
| `produktion/fframes-bok/PLAN.md` | logg och länk hit | alla |
| `avsnitt/_mall-kritans-bok/` | `fframes/` läggs till | 2 |

**Behövs molnet?** Inte för fframes. Med ca 2 min för en hel film är det snabbare lokalt än att committa, pusha och vänta på 16 maskiner. GitHub-maskinerna har ingen GPU, och `main.rs` är byggd för Metal. `molnrender.sh` finns kvar för three.js-avsnitten. Om tio filmer ska renderas på en gång går de genom `rendera-plats.sh`, två åt gången, ca 10 min.

## 4. Fallgropar från 072 (och lösningarna)

| Fallgrop | Lösning |
|---|---|
| Urklipp (glTF MASK) blandades utan alfagräns, så den genomskinliga delen skrev djup och skar hål i kort bakom | vendor-lapp 1: alfa under 0,5 kastas, som three.js `alphaTest` |
| Urklipp kastade ingen skugga | vendor-lapp 2: skuggpass med alfa. Avsnittet väljer vilka som kastar: kort med FrontSide kastar inte i three.js (072:s kanin), DoubleSide gör (fågeln) |
| Skärpedjupet såg annorlunda ut än BokehPass | vendor-lapp 3: `Camera::bokeh` med three.js-talen (aperture · 1,8, maxblur · 1,5) |
| Kaninen blev suddig och blek framför den suddiga granen | vendor-lapp 4: urklippen skriver djupnyckeln som skärpedjupet läser |
| fframes har bara PBR: en svag vit glans även på matt material | `GRADERING`-matris på 3D-bilden, passad med `passa.py` mot three.js. **En matris per ljus:** provets matris (varmt ljus) gav fel 5 i vinterljuset; 072 fick en egen (1–2,7 av 255) |
| Figuren fick fel färg efter graderingen | en egen tonmatris per figur (`KANIN_TON`, fel 4,5 → 1,6), passad på figurens bildpunkter |
| Kaninen och kritkornet var mjuka | rendera i 1,5 × storleken och skala ner (`SKALA`, som three.js pixelRatio 1,5) |
| En geometri utan UV gav fel bild på ett annat kort | ge alltid UV, även nollor |
| glTF tappar saker ur three.js | `receiveShadow` → `skugga` i uppslag.json; BackSide → vänd baksidorna; `KHR_texture_transform` → bakas in i uv; `emissiveIntensity` under 1 → bakas in i färgen; Lambert blir metall 0,5 → sätt metall 0, grovhet 1 i Rust; dolda saker exporteras synliga och döljs i Rust |
| Kritans streck blev 0,6 px korta | kurvorna mäts som Chrome (delade till 0,001 px) i `kritan_ritar.rs` |
| `mixv` blandade inte hela objekt, så blandningen av ansikten gjorde ingenting | lagat i `rigg.rs`; hittades bara tack vare `kontroll_pose` |
| Ljudet | vol · 0,4 / 0,95 (limiterns nivå), monofiler · 0,707, slingor som bitar efter varandra, 5 ms förskjutning (`LJUD_SENT`), ljudmappen med länkar eftersom `MediaDirectory` läser en platt mapp |
| `render_frame` körs på flera trådar | inga filläsningar eller panik där: allt (ffprobe, JSON, GLB) läses i `new()` |
| `bok.glb` är 41 MB och inte i git | exportera om med `exportera.mjs` på en ny dator; dokumentera det i mallen |
| fframes är låst till `=1.5.0` med en lappad `fframes_three_d` | en uppgradering kräver att lapparna läggs på igen. Alternativ: föreslå lapparna för fframes själv (bara om Sanna vill) |

**Facit-metoden** (när en delad del flyttas från JS): `facit.mjs` sparar three.js-scenens kamera, alla kort, figurens (f, p), kritans `#ov` och ljudlistan var 0,5 s; `kontroll`-binärerna jämför talen (072: vägar under 1 mm, kameran hela filmen, poserna 1,9e-11); bilderna jämförs med medelfel per 255 (`prov/`, `jamfor.py`); och sist en sida vid sida-film (`jamforelse-threejs-fframes.mp4`) som Sanna tittar på.

## 5. Risker och hur varje port kontrolleras

| Risk | Vad vi gör |
|---|---|
| JS och Rust glider isär under övergången (kritan ritar, kanten, boilen, riggen) | en ändring i den ena görs i den andra i samma commit, med provet som jämför dem; när sista three.js-avsnittet är godkänt fryses JS-sidan (steg 13) |
| En låst figur ser annorlunda ut i Rust | riggtalen ur samma `uttryck.html` (JSON), riggprovet med 16 poser per figur innan den används |
| Färgen skiljer | en matris per ljus och figur, passad en gång; sida vid sida-bilder vid 10–15 tider |
| Något går inte i fframes | stanna och säg det; den scenen görs i three.js, felet läggs i `format/fframes.md` |
| Disken (96 % full) | gemensam `target-dir`, ta bort provens byggen, `prov/` och `facit/` utanför git |
| Rust tar längre tid att skriva än JS | 072 tog en dag för porten; ett nytt avsnitt med mallen ska ta ungefär som idag. Mät det på första avsnittet och skriv in det i `format/fframes.md` |
| Feedbackrundor blir annorlunda | `boken.mp4` på samma plats; en ändring renderas om hela på ca 2 min, så "rendera bara korta bitar" behövs inte längre för fframes |

**Kontroll per sorts port:**
- *En delad del* (figur, kritan, övergång): facit ur JS och en `kontroll`-binär (talen) plus ett pixelprov (medelfel under 0,5 av 255).
- *Första avsnittet av varje videotyp* (bok, musik, 2D, ABC, Gissa): en pilot som portar en befintlig scen och visar en sida vid sida-film mot three.js och en bildskillnad var 0,5 s. Piloten publiceras inte.
- *Varje nytt avsnitt*: `qa-film.sh` (längd, LUFS, svart, fryst, boil i filmen, röst), `kontroll_3d` (inget går genom något), täta bilder runt varje rörelse där något rör något, och Sannas feedback.

## 6. Steg för steg, med ungefärlig insats

| Steg | Vad | Insats |
|---|---|---|
| 0 | Städa: gemensam `target-dir`, ta bort provens byggen | ½ h |
| 1 | Lyft ut 072:s allmänna delar till `kritan` (rader, uppslag, ljud, ljus, bild, skärpa, boil, kant, effekter, figur). 072 ska ge **samma bild** efteråt: bildskillnad 0 var 0,5 s före och efter | 1 dag |
| 2 | Mallen `_mall-kritans-bok/fframes/`, `--sprak`, utfilerna som three.js, `format/fframes.md`, allmänna fynd till `fframes-video/references/3d.md` | ½ dag |
| 3 | Figurerna: `kritan::figur` ur JSON, riggprov per figur. Den eller de figurer nästa bokavsnitt behöver först, resten när de används | 2–4 h per figur, djur på fyra ben mer |
| 4 | **Första nya Kritans bok-avsnittet i fframes**, alla grindar. Storyboarden (grind 5) får göras i three.js den här gången | ett vanligt avsnitt + ca 30 % |
| 5 | Uppdatera `CLAUDE.md`, `format/kritans-bok.md`, skillen `bilderbok` efter det som fungerade i steg 4. Från andra avsnittet görs storyboarden med `F frame`/`F strip` | 2–3 h |
| 6 | QA: `kontroll_3d` i Rust, `.rs`-kontrollerna i `qa-scen.py` | ½ dag |
| 7 | Kritans musik: `kritan::takt` och resten av kamera3d, piloten (089 eller 094) sida vid sida, sedan nästa nya musikvideo | 1–2 dagar |
| 8 | Gissa teckningen: provet blir standard, koden till `kritan`, skillen uppdaterad | ½ dag |
| 9 | Prenumerera-kortet (fyra språk), kritövergången, molnövergången, kritsvepet | ½ dag |
| 10 | 2D: riggen ur `rigg-motor.js` för SVG-scener (bilderböcker i 2D och cut-out-sånger), med pilot | 2–3 dagar, när nästa 2D-avsnitt planeras |
| 11 | ABC: klossarna, bokstavsmärkena, discot | 1–2 dagar, när nästa ABC-film görs |
| 12 | (Kanske) bygg uppslaget i Rust i stället för GLB-exporten, om exportsteget blir i vägen | avgörs efter 3–4 bokavsnitt |
| 13 | När sista three.js-avsnittet är godkänt: JS-verktygen märks "bara äldre avsnitt" och fryses | 1 h |

Steg 0–2 och 4–6 behövs innan fframes är standard för Kritans bok, alltså ca 3 dagar arbete plus avsnittet. Steg 7–11 görs när den videotypen står på tur.

## Öppna frågor till Sanna

1. ~~Vilket avsnitt blir det första nya i fframes?~~ 094 Frukten dansar (Sanna 2026-12-18).
2. Ska storyboarden (grind 5) göras i fframes från andra avsnittet, eller stanna i three.js?
3. Vill du prova fframes förhandsvisning med kommentarer direkt i bilden som komplement till feedbacksidan?
4. Får vendor-lapparna föreslås för fframes, så att framtida uppgraderingar blir enklare? Det betyder att skicka kod till ett externt projekt.
