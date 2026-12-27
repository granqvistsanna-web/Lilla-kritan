# Avsnitt 109 – Vad gör älgen?

Den första filmen i **Kritans ord på papperet** ([`format/kritans-ord-pa-papperet.md`](../../format/kritans-ord-pa-papperet.md)): en charad med nio handlingsord. Älgen går över ett rent, benvitt papper och hittar en sak i taget. Malin gissar vad älgen gör, ibland fel. Ingen bok, ingen sång. Föregångaren i boken är [103 Vad gör djuren?](../103-vad-gor-djuren-i-boken/manus.md).

Idé: Sanna 2026-12-23 (*"simpler approach"*, *"clean off white paper bg"*, *"kind of like charader where malin guess what animal does"*, *"Wrong sometimes"*, *"Animal doing it"*, *"Write the script"*). Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-23 (*"Approve, record"*). Förslagen under *Öppet* gäller tills Sanna säger annat | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | två nya saker efter Sannas feedback 2026-12-24: **golvkudden** (älgen sover på den) och en **låg sandlåda** (`sandlada-lag`), båda ur Google Flow | *Saker på papperet* nedan |
| 3 · Röst | inspelad 2026-12-23 (Eleven v4, Malin, hela manuset i en tagning, 84,4 s), delad i 59 filer i `assets/ljud/roster/vad-gor-algen/`, 80,2 s tal. Whisper och en fonemmodell: rätt ord i alla, ä-orden uttalas rätt (whisper skriver *Jesper* för *gäspar*, ljuden är rätt: *jespar*). Ingen fil börjar eller slutar mitt i ett ord. **Omgjorda med grannraderna:** 21 och 31 (otydliga i tagningen), 42 och 58 (nästan viskade). Tretton svaga rader är höjda 0,4–6 dB. Ingen har lyssnat: 57 *Gäspar.* är fortfarande luftig. **Väntar på Sanna** | `produktion/ljud-original/roster/vad-gor-algen/` (`tagning-1.mp3`, `omtagningar/`, `ersatta/`), [`ljud/provlyssna-109-rost.m4a`](ljud/provlyssna-109-rost.m4a) (2:19) |
| 4 · Ljud | genomgången 2026-12-23: **allt finns i ljudbanken, inga nya ljud**. Bytt ur första förslaget: `brum` (är bussens motor) → `brum-gullig-4b`, `gaspning-1` (tyst fil) → `gaspning-2`, `brum-glad-1`, `-3`, `-5` och `-6` (säger *hello* och *hej*) → bara `-2` och `-4`, `kanin-gullig` → bara `-2` och `-3b` (aldrig `kanin-hej`, `kanin-hejda`), `steg` på stegen → `tra-knarr`. **Musik (förslag):** `gissa-ljudet/glad/gissa-glad-plockig.m4a` lågt under hela filmen (4:13, 76 BPM, räcker utan skarv), halverad när älgen sover. **Väntar på Sanna** | kolumnen *Ljud* under Rader |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-23 (*"Godkänn animatiken"*). Byggd 2026-12-23, 3:41, 65 rader och 279 stillbilder ur riggarna, med Malin, ljuden och musiken (ca 18 dB under rösten). På feedbacksidan: [animatik 1](https://github.com/granqvistsanna-web/Lilla-kritan/releases/download/forhandsvisningar-2/109-1223-1321.mp4). Att veta inför grind 6: *gäspar* är en ny pose av delar som redan finns, sandhögen är lånad från 103, märkena har fem pastellfärger (gult, persika, mint, ljusblått, lila), äpplet ligger framför älgen så att den går fram till det. | [`storyboard/`](storyboard/storyboard.md) (`rader.mjs`, `bygg.mjs --animatik`, `animatik.mp4`, [`kontaktark.jpg`](storyboard/kontaktark.jpg)) |
| 6 · Scenen | byggd 2026-12-24 i **fframes** (Sanna: *"frrames"*, och rörelserna *"Flytta till Rust"*), 3:53. Sannas feedback på förhandsvisningen 13:23 (fem punkter och musiken) är åtgärdad, ✅ godkänd av Sanna 2026-12-24 (kortet 109 på feedbacksidan). Se *Scenen* och *Slutfilmen* nedan | [`fframes/`](fframes/) (Rust: `src/alg.rs`, `kaninen.rs`, `marken.rs`, `video.rs`, `kanin.rs`; älgen i `produktion/fframes-bok/src/ella.rs`), [`scener/papperet/`](scener/papperet/) (tiderna i `rader.json`, JS-scenen som facit) |

## Kort

| | |
|---|---|
| **Titel** | Vad gör älgen? (avsnitt 109) |
| **YouTube-titel (förslag)** | *Vad gör älgen? Går, äter, gungar \| Första orden för små barn \| Lilla Kritan* |
| **Figurer (2)** | **älgen** ([`algen-ella`](../../karaktarer/algen-ella.md)) bär filmen, **kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md)) gräver i sandlådan |
| **Plats (1)** | papperet: benvitt `#FAF8F2`, en tunn ljus kritlinje som mark, några grästuvor |
| **Orden (9)** | går, äter, klättrar, åker, gungar, gräver, hoppar, gäspar, sover |
| **Utbyggnaderna** | långsamt, ett äpple, upp, rutschkana, högt, i sanden, tillsammans, trött |
| **Felgissningar (3)** | *Äter älgen?* (klättrar), *Gungar kaninen?* (gräver), *Hoppar älgen?* (sover). Varje felord har filmen redan lärt ut |
| **Klistermärken (9)** | djuret i handlingen, en stillbild ur riggen per ord |
| **Musik** | ingen ny: `gissa-glad-plockig` under hela filmen. Höjd 2026-12-24 från 0,12 till 0,2 (`MUSIKVOL` i `scener/papperet/andra.mjs`, samma nivå som i ABC-filmerna), efter Sannas *"consider adding nice bg music"*: den låg ca 18 dB under rösten och hördes knappt |
| **Längd** | 3:53 före prenumerera-kortet och outrot (animatiken 3:41, se *Längden*) |

## Saker på papperet

Från vänster till höger på remsan. Allt finns.

| Sak | Bild | Ord |
|---|---|---|
| Äpplet | `rekvisita/applet-rott`, älgens `apple` | äter |
| Rutschkanan med stege | `rutschkana-gul-v2`, älgens `rutschkana` | klättrar, åker |
| Gungan | `gungstallning`, älgens `gunga` | gungar |
| Sandlådan och spaden | `sandlada` (den låga, `cut/sandlada-lag.png`), `spade`, älgens `grava` | gräver |
| Golvkudden | `rekvisita/golvkudde` | gäspar, sover |
| Marklinjen, grästuvorna, sanden som stänker | kod | – |

Ny rörelse: **gäspar** (munnen öppen, handen mot mulen, ögonen kniper). Allt annat är godkänt i älgens rigg 2026-12-23.

## Rader

Slingan är receptets: handlingen först → frågan → **gisspaus 2,5 s** → Malins gissning → ordet (klistermärket slås upp) → meningen → utbyggnaden → älgens svar → älgen ser nästa sak och går dit.

| # | Bild | Malin säger | Ljud |
|---|---|---|---|
| – | Tomt papper. Titeln *Vad gör älgen?* står på papperet i 3 s och tonas bort | – | `glimt` |
| 01 | Älgen går in från vänster, stannar, vinkar (armen bakom kroppen) | Titta! En älg. Hej, älgen! | `steg`, `brum-glad-2` |
| 02 | Halvnära, älgen ser klurig ut | Vad gör älgen i dag? | – |
| **1 · går** | | | |
| 03 | Älgen går åt höger, kameran följer, grästuvorna glider förbi. Gisspaus | Vad gör älgen? | `steg` |
| 04 | Helbild. Märket *går* | Jag vet! Går! | `pop`, `steg` |
| 05 | Närbild klövarna | Älgen går. | `steg` |
| 06 | Långsamma, höga steg | Älgen går långsamt. | `steg` |
| | Svar: älgen nickar mallig. Den ser äpplet längre fram | | `brum-glad-4`, `steg` |
| **2 · äter** | | | |
| 07 | Älgen plockar upp äpplet och tar en tugga. Gisspaus | Vad gör älgen? | `bett-saftigt`, `mums-6` |
| 08 | Halvnära. Märket *äter* | Jag vet! Äter! | `pop` |
| 09 | Närbild mulen, en tugga till | Älgen äter. | `bett-saftigt`, `mums-5` |
| 10 | Älgen håller upp äpplet, sista tuggan | Älgen äter ett äpple! | `mums-7` |
| | Svar: älgen klappar sig på magen. Den ser rutschkanan | | `brum-gullig-4`, `steg` |
| **3 · klättrar** | | | |
| 11 | Helbild. Älgen klättrar på stegen, pinne för pinne. Gisspaus | Vad gör älgen? | `tra-knarr` |
| 12 | Älgen stannar på stegen och tittar på tittaren | Äter älgen? | – |
| 13 | Älgen ser skeptisk ut, vaggar nej, fnissar | Nej! | `brum-fniss-1` |
| 14 | Den klättrar vidare. Märket *klättrar* | Klättrar! | `pop`, `tra-knarr` |
| 15 | Närbild klövarna på pinnarna | Älgen klättrar. | `tra-knarr` |
| 16 | Kameran följer älgen upp till toppen | Älgen klättrar upp! | `tra-knarr`, `brum-gullig-2b` |
| **4 · åker** | | | |
| 17 | Älgen sätter sig och åker ner, klövarna först. Gisspaus medan den sitter nere och ler | Vad gör älgen? | `wiii`, `landa-mjuk` |
| 18 | Helbild. Märket *åker* | Jag vet! Åker! | `pop` |
| 19 | Halvnära, älgen sitter kvar nere | Älgen åker. | – |
| 20 | Älgen reser sig, ser tillbaka mot stegen och **går åt vänster** dit | Älgen åker rutschkana! | `steg` |
| 21 | Klipp: älgen på toppen, åker en gång till | Älgen åker igen! | `wiii`, `landa-mjuk` |
| | Svar: glada hoppet. Den ser gungan | | `hopp-mjuk`, `brum-glad-2`, `landa-mjuk`, `steg` |
| **5 · gungar** | | | |
| 22 | Helbild. Älgen sitter på gungan och gungar, klövarna sticker ut. Gisspaus | Vad gör älgen? | `gung-knarr` |
| 23 | Märket *gungar* | Jag vet! Gungar! | `pop`, `gung-knarr` |
| 24 | Halvnära | Älgen gungar. | `gung-knarr` |
| 25 | Gungan går högre, öronen släpar efter | Älgen gungar högt! | `gung-knarr`, `brum-fniss-2` |
| | Svar: älgen fnissar. Den hör något till höger och blir överraskad | | `brum-fniss-1`, `sand`, `steg` |
| **6 · gräver** | | | |
| 26 | Sandlådan glider in. Kaninen sitter i sanden och gräver. Älgen stannar i kanten | Titta, kaninen! Hej, kaninen! | `kanin-gullig-2` |
| 27 | Halvnära kaninen, den gräver. Gisspaus | Vad gör kaninen? | `grav`, `sand` |
| 28 | Kaninen stannar med spaden i luften | Gungar kaninen? | – |
| 29 | Kaninen ruskar på öronen, älgen fnissar | Nej! | `kanin-gullig-3b`, `brum-fniss-1` |
| 30 | Kaninen gräver vidare. Märket *gräver* | Gräver! | `pop`, `grav` |
| 31 | Närbild spaden och sanden | Kaninen gräver. | `sand` |
| 32 | Älgen tar en spade och gräver bredvid, uppe i sandlådan bakom en sandhög | Älgen gräver också! | `grav` |
| 33 | Helbild, båda gräver i takt | De gräver i sanden. | `grav`, `sand` |
| | Svar: de tittar på varandra och ler | | `brum-gullig-2b`, `kanin-gullig-3b` |
| **7 · hoppar** | | | |
| 34 | Båda står bredvid sandlådan. Älgen hoppar. Gisspaus | Och nu? Vad gör älgen? | `hopp-mjuk`, `landa-mjuk` |
| 35 | Helbild. Märket *hoppar* | Jag vet! Hoppar! | `pop`, `landa-mjuk` |
| 36 | Närbild klövarna som lämnar marken | Älgen hoppar. | `hopp-mjuk`, `landa-mjuk` |
| 37 | Båda hoppar, lugnt och i takt | Älgen och kaninen hoppar tillsammans! | `hopp-mjuk`, `landa-mjuk` |
| 38 | Kaninen vinkar och stannar kvar, älgen vinkar och går vidare åt höger | Hej då, kaninen! | `kanin-gullig-2`, `steg` |
| **8 · gäspar** | | | |
| 39 | Älgen går långsammare, stannar och gäspar stort. Gisspaus, en gäspning till | Vad gör älgen? | `steg`, `gaspning-2` |
| 40 | Halvnära. Märket *gäspar* | Jag vet! Gäspar! | `pop` |
| 41 | Närbild mulen, handen framför | Älgen gäspar. | `gaspning-2` |
| 42 | Tunga ögonlock, älgen sjunker ihop lite | Älgen är trött. | `brum-gullig-4b` |
| **9 · sover** | | | |
| 43 | Älgen lägger sig på sidan med huvudet på armen och blundar. Gisspaus | Vad gör älgen? | `lagga-sig` |
| 44 | Halvnära, älgen ligger stilla | Hoppar älgen? | – |
| 45 | Älgen svarar med en snarkning, ett öra rycker | Nej! | `snark-katt` |
| 46 | Märket *sover* faller in mjukt | Sover. | `pop` |
| 47 | Närbild ansiktet, lugna andetag | Älgen sover. | `snark-katt` |
| 48 | Helbild | Sov gott, älgen. | – |
| **Klistermärkesarket** | | | |
| 49 | Kameran glider upp till tomt papper. Nio märken faller in i två rader | En gång till! | `glimt`, `pop` |
| 50–58 | Ett märke i taget studsar till på sitt ord, ca 2,5 s var. De två sista lugnt | Går! Äter! Klättrar! Åker! Gungar! Gräver! Hoppar! Gäspar. Sover. | handlingens ljud lågt |
| **Hej då** | | | |
| 59 | Kameran glider ner till älgen som sover | Hej då, älgen. Vi ses! | `snark-katt` |
| – | Prenumerera-kortet, outrot | – | – |

## Scenen (grind 6)

**Så är den byggd.** Hela filmen räknas och ritas i fframes (Rust, `fframes/src/`): rörelserna i `alg.rs` (älgen rad för rad, kameran, världen, ljudlistan med stegen och hoppen ur rörelsen), `kaninen.rs` och `marken.rs` (titeln, märkena, arket), bilden i `video.rs`, tiderna och rösten ur `scener/papperet/rader.json`. Riggarnas gemensamma rörelser (steg, vila, vinka, liv, hoppa) ligger i `produktion/fframes-bok/src/rigg.rs`, älgens tal i `figurer/algen-ella.json`. **Rörelser ändras i Rust** och renderas om (`cd fframes && bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../scener/papperet/papperet.mp4`, ca 2 min).

**Facit.** Rörelserna skrevs först i JS (`scener/papperet/`: alg.js och kanin.js inne i älgens och kaninens `uttryck.html`) och flyttades till Rust den 24/12. JS-scenen finns kvar som facit: `node avsnitt/109-vad-gor-algen/fframes/exportera.mjs` sparar dess tal för varje bildruta (`fframes/data/lagen.json`, 16 MB, inte i git) och `cd fframes && cargo test --release` jämför Rust med dem. Vid flytten stämde alla 6 957 bildrutor (älgen, kaninen, kameran, märkena; största avvikelse 0,00005, facits avrundning) och alla 235 ljud. Efter feedbackändringarna samma dag: 6 990 bildrutor och 237 ljud, alla stämmer. Ändras en rörelse i Rust slår testet fel på den raden, tills JS-scenen ändras likadant eller testet för raden tas bort. Älgens och kaninens ritning är provad mot riggsidorna bild för bild (älgen 99 fall, medelfel 0,02 av 255; kaninen 37 fall, 0,09).

**Skillnader mot animatiken:**

- **3:53** (233,0 s) i stället för 3:41. Sju rader är längre så att rörelsen hinner klart (`scener/papperet/andra.mjs`): 01 (går in) 6,5 s, 06s (går till äpplet) 6,8 s, 07 5,6 s, 10s (klappar magen och går till stegen) 7,5 s, 21s (hoppar av kanan) 7,7 s, 25s (går till sandlådan) 7,1 s, 39 (går och blir trött) 5,6 s med Malin 2,5 s in.
- Platserna ligger så långt isär att nästa sak inte syns i förväg, men äpplet, kanan och gungan så nära varandra att älgen kan gå hela vägen (`window.S` i `index.html`).
- Älgen äter upp hela äpplet (tre tuggor), sandlådan och sandhögarna står kvar, älgen står bredvid lådan och gräver i den efter ett klipp, kaninen hoppar i takt med älgen.
- Stegen och hoppens ljud räknas ur rörelsen (foten i marken), övriga ljud är animatikens.

**Efter Sannas feedback på förhandsvisningen 13:23 (2026-12-24):**

- **0:49 och 1:33, *"more seamless transition"*:** inga klipp där längre. Älgen går hela vägen från äpplet till stegen (rad 10s) och från kanan till gungan (rad 21s), och kameran glider med. Klippen till sandlådan (rad 25s) och till slutet (rad 38) är kvar.
- **1:16, *"angle body a bit more so they better match feet"*:** kroppen lutar 13° bakåt nere på kanan, så att den följer benen som pekar framåt (`BAK` i `alg.js`).
- **2:02, *"lower sandlådam make new one flow"*:** ny låg sandlåda ur Google Flow (`assets/rekvisita/sandlada/cut/sandlada-lag.png`), en bräda hög och sedd lite uppifrån. Sandens yta ligger 164 px över marken i stället för 315 (`window.SANDY`), och älgen står fritt bredvid lådans hörn.
- **3:18, *"better position legs sleeping, maybe sleep on big pillow"*:** älgen hoppar upp på en stor blå golvkudde (ny sak, `rekvisita/golvkudde`), sätter sig och lägger sig på sidan med benen vilande mot kudden (`sover`, `sovY`, `LIGGBEN` i `alg.js`). Märket *sover* är nytaget ur scenen, med kudden.
- **Musiken** höjd, se *Musik* överst.

## Slutfilmen (2026-12-27)

`film/avsnitt-109.mp4`, 4:00 (240,2 s), 1920×1080, 30 bilder/s, −15,0 LUFS (103: −14,9). Görs med `bash verktyg/rendera-plats.sh bash avsnitt/109-vad-gor-algen/film/satt-ihop.sh`. Väntar på Sanna.

- **Scenen är den godkända filmen**, inte omrenderad: `papperet.mp4` är en full rendering i 1080p. Den gjordes med `MaxPerformance`, som kan ge enstaka felritade rutor, så alla 68 ställen som `kolla-rutor.py` flaggade är granskade: bara rörelser, klipp och studsande märken.
- **Inget intro**, som 103: titeln står på papperet. **Outrot är prenumerera-kortet** (Sanna 2026-12-22), sommarversionen.
- **Skarven:** scenen slutar på vitt papper och kortet öppnar ur svart. Scenens sista bildruta står kvar 0,5 s och tonas till svart. Scenens egna 233,0 s är orörda.
- **Ljudet:** samma höjning hela vägen (+11,6 dB) och en limiter på topparna, i stället för 103:s loudnorm, som höjde de tysta gisspauserna (med musiken) mycket mer än Malin. Ingen har lyssnat på slutfilmen.
- **Filmkontrollen** (`qa-film.sh`) är ren på alla rader.
- **Undertexter:** `film/avsnitt-109.sv.srt`, 59 rader.
- **Miniatyr:** `thumbnail/miniatyr.png` (`node thumbnail/render.mjs`), etiketten och titeln som 103:s, älgen i gungan ur storyboardens bild. Förslag, inte sett av Sanna.

## Avvikelser från receptet

- **Älgen vinkar inte i slutet.** Den sover, så hej då sägs lugnt över den sovande älgen. Det ger ett lugnt slut i stället för ett uppvaknande.
- **Felgissningen på *sover*** besvaras med en snarkning, inte med det skeptiska ansiktet.

## Längden

**Scenen (grind 6) är 3:53** (233,0 s), se *Scenen*. Animatiken var **3:41** (220,9 s) före prenumerera-kortet och outrot, räknat ur de 59 röstfilerna (80,2 s tal) och pauserna i animatiken: början 12,2 s, går 16,7 s, äter 17,4 s, klättrar 18,4 s, åker 23,5 s, gungar 18,4 s, gräver 28,7 s, hoppar 19,4 s, gäspar 14,0 s, sover 20,4 s, arket 26,3 s, hej då 5,4 s. Uppskattningen före inspelningen var ca 3:40.

## Gissa, lära, lugnt

- **Gissa (nio gånger, 2,5 s):** frågan kommer medan handlingen pågår.
- **Lära:** nio handlingsord, vart och ett fyra gånger (ordet, meningen, utbyggnaden, arket) och åtta utbyggnadsord. Felgissningarna repeterar *äter*, *gungar* och *hoppar*.
- **Visa, vänta, säg:** handlingen först, Malin efter.
- **Lugnt:** lugna hopp, inget går genom något (älgen gräver bakom en sandhög, äpplet går framför kroppen), ingen figur vänds runt, klövarna syns alltid, inga stödrepliker, ingen rörelsefråga till barnet.

## Öppet

1. **Orden och ordningen:** godkänn eller byt.
2. ***"Jag vet!"*** före varje rätt gissning (sex gånger): behåll, eller bara ordet?
3. **Åket en gång till** (rad 20–21) är filmens enda vandring åt vänster. Behåll eller stryk (−8 s)?
4. **Slutet:** älgen sover kvar (förslaget), eller vaknar och vinkar?
5. **Musik:** förslaget är `gissa-glad-plockig` lågt under, som i animatiken. Godkänn eller välj ett annat befintligt spår.
