# Motorn för ABC väska är klar

26/12. Motorn ligger i [`motor/`](motor/) och ger samma B som facit (`../packa-b/`): 49 + 123 bildrutor och hela ljudet jämförda, noll skillnad. [`b/`](b/) är B på motorn och det bästa exemplet att titta i. Du behöver inte läsa motorns kod: allt som en ny bokstav behöver står här.

**En bokstav är en liten egen mapp:** `abc-vaska/<bokstav>/`. Manus, `rost.txt` och läget ligger kvar i `../abc-vaska-<bokstav>/`.

## Så lägger du till en bokstav

Exemplet är S. Stå i `produktion/youtube/alfabet/abc-vaska/`, med cargo i PATH:

```bash
export PATH="$HOME/.cargo/bin:$PATH"
```

**1. Mappen.** Skapar `s/` med `Cargo.toml`, `src/main.rs` (rör inte dem), `src/film.rs` och `bilder.py`:

```bash
bash motor/ny.sh s
```

**2. Bokstaven.** Skriver `s/media/bokstav.png` ur S:s recept 3-film, och skriver ut färgen (`farg`) och ansiktets plats (`huvud`) till filmen:

```bash
node motor/bygg-bokstav.mjs s
```

**3. Bilderna.** Fyll i `s/bilder.py` (väskans färgmapp, plagget, de fem sakerna i slingornas ordning, det kritan ritar, platsens bilder). Överst i `motor/bygg-media.py` står allt som kan stå där. Skriptet krymper, lägger mörkare linje (`tonkant`), gör siluetter och konturer, ger varje bild ett eget mått och skriver `s/data/matt.json`. Det skriver aldrig i `assets/`:

```bash
uv run --with pillow --with numpy --with scipy --with opencv-python-headless motor/bygg-media.py s
```

- Plagget ska redan vara urklippt i dubbel upplösning, med `rigg_ruta` i en json-fil med samma namn bredvid (som `klader/pannlampa/cut/`, gjord av `klader/pannlampa/skript/klipp.py`).
- Titta på siluetterna och på `tonkant` en gång innan du går vidare.

**4. Filmen.** Fyll i `s/src/film.rs`: sakerna (`sak(…)` och `ting`), `SLAG` med replikerna ur manuset, färgerna, och skämten i krokarna nedan. Måtten (`wh`) tas ur `s/data/matt.json`. Stämmer de inte, eller fattas ett slag, stannar programmet och säger vilket.

**5. Greppet och handmåtten.** Först greppet (receptets *Greppet*): bara klöven ligger på saken, underarmen är fri. Ingen rendering behövs, raderna ska sluta med *ok*, och arket visar varje sak i handen:

```bash
uv run --with pillow --with numpy motor/qa-grepp.py s --foresla --ark /tmp/grepp
```

Sedan mäts `hand` och `slapp` för varje sak. Klistra in raderna i `ting`. Kör om båda när du har ändrat en saks grepp, vinkel eller storlek:

```bash
uv run --with pillow --with numpy motor/mat-hand.py s
```

**6. Titta på stillbilder** innan du renderar. Tiderna skrivs som slag + sekunder:

```bash
cd s && cargo run --release -q -- tid 1c+1.6 g4+2
```

Hela ljudlistan, en rad per ljud med fil, tid och styrka (för att se vad som ligger över Malins röst; tillagt 31/12 för Ä):

```bash
cd s && cargo run --release -q -- ljud
```

```bash
cd s && bash ../../../../../verktyg/rendera-plats.sh cargo run --release -q -- frame 33.5s,220.5s -o /tmp/s-prov
```

**7. Förhandsvisningen,** hela filmen utan röst med replikerna som textremsa, i halv upplösning:

```bash
cd s && bash ../../../../../verktyg/rendera-plats.sh cargo run --release -- render --draft -o film/abc-vaska-s-snabb.mp4
```

**8. QA:** raderna ska vara tomma efter kolon. Sedan täta bilder (6 per sekund) runt varje kast, landning, uttrycksbyte och skämt, och en oberoende granskning:

```bash
bash ../../../../verktyg/qa-film.sh s/film/abc-vaska-s-snabb.mp4
```

**9. Feedbacksidan,** från repots rot:

```bash
python3 verktyg/feedback.py video ABC-s4 produktion/youtube/alfabet/abc-vaska/s/film/abc-vaska-s-snabb.mp4 --namn "ABC väska S" --status granska
```

## Slagen: vad motorn gör själv

Slagen i `motor/mall/film.rs` ska finnas, i den ordningen, utom `b`, `c`, `d`, `4r`, `g2` och `g6`, som får strykas, och sedan 29/12 (P) även `2e`, `2i`, `4q`, `4e`, `4i`, `5q` och `5e`. Utan `e` svarar bokstaven ja 0,25 s efter att saken har landat i väskan. Kroken `siluett` (0–1 per sak) döljer siluetterna i facken: P visar bara pepparkakans, när Malin frågar, så att väskan inte avslöjar gissningarna. Standard är som förut, alla syns. Egna slag (`1x`, `g5`, `g7` …) läggs emellan: siffran först för en slinga, `g` för framme. Längden bestämmer du, men korta inte under tiden i tabellen.

| Slag | Motorn gör | Minst |
|---|---|---|
| `a1` | älgen springer in, bromsar, vinkar från 2,9 | 5,0 |
| `a2` | locket upp 1,9–2,7, älgen tittar ner i väskan | 5,0 |
| `a3` | arket ner, kritan ritar bokstaven, tonen vid 5,7 | 8,0 |
| `a4` | märket flyger till hörnet, tonen vid 2,3, älgen nickar | 5,0 |
| `a` | idén, och ut åt höger (`ut: 1`) eller vänster (`ut: -1`) | 2,3 |
| `b` | tom bild. Letandets ljud och det som flyger förbi är ditt | – |
| `c` | in från vänster med saken högt i handen, bromsar vid 1,7 | 2,5 |
| `d` | närbild på saken | 2,4 |
| `e` | visar saken för bokstaven, som svarar vid `ja_s` | `ja_s` + 1,2 |
| `f` | närbild på ansiktet, glad. I slinga 3 tveksam, och skakar på huvudet | 2,6 |
| `g` | kastet: släpper vid 0,6 och saken är framme vid 1,5. I slinga 3 måste du skriva hur saken stannar hemma | exakt 1,5 |
| `h` | väskan uppifrån, landar i facket vid 0,7, ordet vid 1,2 | 3,5 |
| `i` | glad. Använd `gladdans(s, t)` | 2,6 |
| `4q` `4r` `5q` | uppifrån, siluetterna vickar. `4r` och `5q` är närbild på det tomma facket | 4,4 |
| `f1` | sakerna poppar vid 2,4 · 3,6 · 4,8 · 6,0, tonen vid 7,5 | 9,0 |
| `f2` | locket ner 1,0–1,7 | 2,5 |
| `f3` | älgen går ut, väskan rullar efter | 4,4 |
| `g1` | kommer fram från vänster. `bonk: true`: väskan rullar in i älgen vid 3,3 | 5,2 |
| `g3` | kritan ritar 0,9–5,6 | 7,0 |
| `g4` | bilden fylls i, bokstaven svarar ja vid 0,3 | 5,0 |
| `h1` | arket, sakerna vid 2,2 och sedan var 1,2 s, tonen vid 0,9 och 8,9 | 10,5 |
| `h2` | älgen vinkar, tonen `hejda` vid 3,8 | 6,0 |

Motorn lägger också ljudet till allt i tabellen, stegen och musiken.

## Krokarna: ditt eget

Funktioner i `impl Bokstav`. Bara `film` och `ute_bak` måste skrivas. `t` är sekunden i filmen, `id` slaget och `s` sekunden i slaget. `m.t0("4c")` ger när ett slag börjar.

| Krok | Till vad |
|---|---|
| `algen` | älgen i skämten. `Some(Some((x, (ansikte, pose), sak)))`, `Some(None)` när älgen är utanför bild, `None` för motorns steg |
| `hemma` | det som finns hemma utöver älgen och väskan, i lagren `bak`, `i_vaskan`, `mellan` (bakom älgen), `fram` |
| `pa_vaggen` | något på väggen, bakom allt |
| `ute_bak`, `ute` | platsen: bakgrunden, och det som står där i samma lager som `hemma` |
| `over` | över hela bilden men under bokstaven (natt, snö) |
| `kamera` | eget utsnitt `[mitten x, y, zoom]` för ett slag. Alltid raka klipp |
| `plagget` | rör plagget (en `<g transform>` runt det, i riggens mått) eller lägg något på det |
| `vaskan`, `vaskan_x`, `lock`, `glip` | väskans extra `[vinkel, lyft]`, plats, lock (0–1) och glipa (0–1) |
| `sakens_ror` | en sak som har hoppat ur väskan rör sig: `[x, y, grader]` |
| `small` | tider då något smäller: väskan skakar och bokstaven hoppar till |
| `toner`, `market` | extra toner från bokstaven, och dess blick, hopp, vick, kisande och blundande |
| `pa_market` | något som har landat på bokstavens märke (popcorn, stänk), i märkets egna mått: mitten 0, 0, radien 105 |
| `kast` | sakens egen bana i luften, utöver motorns båge: `[x, y, grader]` för u 0–1. Låt den vara 0 vid 0 och 1 |
| `i_facket` | en liten rörelse när saken har landat i facket (s från landningen): `[x, y, grader]` |
| `hel_arm` | hela armen ligger framför saken i handen, klippt vid kroppens kant, i stället för en klöv som tonar ut mitt i saken (Sanna 30/12). Standard `true` för alla bokstäver; `false` ger bilden som i B-facit |
| `tyst` | filmens bakgrundsmusik är tyst mellan tiderna, `vec![[från, till]]` i sekunder i filmen (radion i R spelar sin egen musik). Tonas ut 0,15 s och in 0,4 s, och låten börjar om från början, på en taktstart. Tom lista som standard: då är ljudet oförändrat |
| `landljud` | sakens eget ljud efter landningen i stället för motorns ton: `Some(("ding-1", 0.5))` |
| `rost` | Malins röst när den är inspelad och delad: `("alfabet/abc-vaska-s", ROST)`, mappen under `assets/ljud/roster/` och en fil per replik i slagens text, i filmens ordning. `python3 motor/rost-tider.py s` skriver listan och visar var rösten inte får plats (under 0,6 s till nästa replik, eller slut efter slaget). Med röst tas textremsan bort och ljudet dubblas inte längre. Tom som standard: då är allt som förut (B) |
| `algljud` | Älgens stämningsljud bredvid rösten: `(slag, sekunder in, "alg-aha/alg-aha-2", volym)`, filen under `assets/ljud/effekter/`. `motor/rost-tider.py` föreslår listan (`const ALG`) ur `verktyg/algljud.json`, minst 0,3 s från Malins röst och aldrig samma fil två gånger i rad. Läggs bara när `rost` har filer. Tom som standard (B) |
| `ljud` | egna ljud: `fx("boing-1", tid, styrka)` och `matta("effekter/…/….m4a", från, till, styrka, tona in, tona ut)` |

**Humor och charm (receptets avsnitt), det motorn gör med `charm: true`:**

- Älgens lilla dans (1,4 s, samma i alla filmer) i varje `i`-slag efter landningen.
- Bokstaven darrar till i en halv sekund före varje svar.
- En ton per sak när den landar (xylofon C, D, E, G, musikens tonart), och alla fyra i följd när locket är stängt i `f2`.
- `bonk: true` är egen: väskan rullar in i älgen när den stannar framme, och älgen tar ett skutt. `false` när väskan har ett eget skämt där (T).

Det här skriver du själv: **öppningen** med plagget är `a1` och `a2` i kroken `algen`, och *"Vart ska älgen?"* med 2 s paus är två tider i `a2`:s text (gör slaget längre och flytta `Väskan är tom.` efter 1,9 s, då locket börjar öppnas). **Två saker efter varandra** (sandalerna): `kast` flyttar den ena, den andra ritar du i `hemma` och släpper i `i_vaskan` efter halva banan. `k/src/film.rs` visar `kast`, `i_facket`, `landljud` och `kisar` i bruk.

**`f1` får vara något annat än uppräkningen.** Är `f1` från sidan eller kortare än 9 s lägger motorn inte in uppräkningens plopp och ton (`raknar()` i `lib.rs`, 29/12). Uppifrån och minst 9 s är som förut. T låter någon vinka ur väskan i stället (`t/src/film.rs`, `f1`).

**Byggstenar:** `star_fp(riktning, [blick x, y], t)` står · `min(fp, "overraskad", k)` byter uttryck · `springer`, `gang`, `fard` förflyttning · `haller(fp, höjd, 1., vinkel)` saken i vänster hand · `fram_haller(fp, [y, y uppe], upp, båda händerna)` framför magen · `satta_sig`, `lagga_sig`, `gladhopp`, `gladdans`, `mallig`, `klurig`, `fniss`, `vinka`, `ata_del` · `e(s, a, b)` mjukt 0→1, `stund(s, a, b, d)` upp och ner igen, `puls(s, a, b)` en puckel · `bild`, `star_bild` (står på marken), `sakbild`, `vajar`, `m.skugga`. Uttryck: `glad`, `jatteglad`, `overraskad`, `skeptisk`, `ledsen`, `klurig`, `sover`. B:s `src/film.rs` visar alla i bruk.

**Mått:** golvet `MARK` (912), älgen står på `HEMMA` (1250), väskan på `VX` (520), utanför bild `UTE_H` och `UTE_V`. Älgen är 0,85 av riggen (`ES`).

## Slutet: övergång, kritiris och prenumerera-kortet

När scenen är renderad (förhandsvisning eller full) läggs slutet på med ett kommando, från `abc-vaska/`:

```bash
bash ../../../../verktyg/rendera-plats.sh bash avslut.sh t t/film/scenen.mp4 --mitt 660,610
```

Det lägger kritövergången (regnbågen, `verktyg/kritovergang`) över klippet till kalaset eller platsen framme (`g1`), en kritiris som stannar runt älgen och sluter sig i slutet av `h2`, och prenumerera-kortet, som är outrot. Ljudet hamnar på −15 LUFS. Resultatet blir `…-klar.mp4` bredvid, originalet rörs inte.

- `--mitt x,y` är älgens mitt i sista bilden (1920 × 1080). `--typ a-f28d3c` byter övergång. `--ring 500` gör kritcirkeln större (350 som standard), när älgen sitter på något som ska synas (ankan i A).
- Tiderna läses ur programmet, så bygg inte om mellan renderingen och slutet. Stämmer inte längden stannar skriptet.
- Låt `h2` vara minst ca 6,4 s: irisen tar de sista 2,4 s och ska inte ligga över *"Hej då"*.
- Låt älgen vara ute ur bild högst 1 s innan `f3` tar slut, annars står rummet tomt före övergången.

## Fällor

- Uttryck byts på ca 0,15 s (`min` gör det). En långsam blandning ger två munnar.
- Uttryck har sin egen blick och skriver över den du satt. Sätt blicken **efter** `min(...)` (K:s `ser`), annars tittar älgen rakt fram när magen kurrar.
- Med `charm: true` kommer älgen tillbaka från samma håll som den sprang ut åt (`Ting.ut`). Skriver du ett eget `c`-steg, gör likadant.
- En sak framme ska vara minst 160 px bred i världen, annars ser små barn inte vad det är.
- Älgen på något högt: `p.golv = [höjd, skuggans höjd, skuggans styrka]` i riggpx. Utan skuggans höjd blir skuggan en mörk fläck nere på framsidan.
- Tomma armar: `R.satt(f, p, arm, höjd, k)` göms bakom kroppen mellan ca −11 och 43 grader. Håll dig över 48 eller låt armen vila. En hand på en punkt: `p.rack[0]` och `p.mal[0]` (K:s `f2`).
- Handen hålls över ca 38 grader, annars hamnar saken över ansiktet.
- Armen som håller saken ritas ovanpå den (`hel_arm`, på för alla bokstäver sedan 30/12). Lägg aldrig en sak över armen i egen kod, och ge varje ny `SakTal` ett grepp i sakens nedre kant (`motor/qa-grepp.py`).
- Framme: väskan till vänster, älgen i mitten, det kritan ritar till höger. Tomt bakom teckningen.
- `Hopp.hojd` är bågens höjd när en sak hoppar ur väskan framme: 330 räcker när den landar mellan väskan och älgen, 800 när den ska över älgens horn.
- Mycket ljusa saker (kartan): sätt `VITKANT` i `bilder.py`, annars hamnar den mörkare linjen inne i saken. Titta alltid på siluetternas färg, `SILUETT` byter den.
- Ljuden är olika starka: `fniss-2`, `fniss-3` och `fagelkvitter-1`–`4` är nästan ohörbara (topp under −23 dB). Använd `fniss-4`–`8` och `fagelkvitter-1-stark`, och mät nya ljud med `ffmpeg -af volumedetect`.
- Kasten: en sak som hoppar ur väskan klipps av framväggen (`i_vaskan`) bara den första biten, sedan ligger den framför.
- Bilderna ligger inne i programmet. Efter `bygg-media.py` byggs det om av sig själv.

## Det här får inte ändras utan att säga till

- **`motor/src/`, tabellens tider och motorns mått.** De gäller alla filmer.
- **`../packa-b/fframes`**, som är facit, och `b-facit/` (B på motorn som den var till 29/12, bara för `jamfor.py`; delar bilder med `b/`). Själva filmen `b/` är sedan dess omgjord och får ändras.
- **`produktion/fframes-bok/`** (älgens rigg) delas med många andra filmer.

**Räcker krokarna inte?** Lägg till en ny krok i `trait Bokstav` med ett standardvärde som inte gör någonting, eller ett nytt uttryckligt fält i `Film`, och anropa den på ett ställe. Ändra inget som finns. Kör sedan kontrollen, som ska sluta med *18 av 18 lika* (ca 2 min på en lugn dator), och skriv i din rapport vad du lade till:

```bash
uv run --with pillow --with numpy jamfor.py
```

**Två byggen samtidigt:** alla fframes-program delar `target-rust/`, så ett bygge kan vänta på ett annat. Varje bokstav har sitt eget namn (`abc_vaska_s`), så de skriver aldrig över varandra.
