# Plan: engelska versioner av alla filmer (Tiny Crayon TV)

Skriven 4 dec 2026. Bygger på `oversattning.md` (arbetsgången per sångavsnitt, beslut: svenska figurnamn, amerikansk engelska). Julkalendern (luckorna och 034–036, 038–045, 047, 048, 050, 051) togs inte med 4/12; **sedan 5/12 översätts julavsnitten också** (Sanna), bara godkända.

## Läget

- **Tiny Crayon TV:** 6 uppladdade: 005 Pink, 007 Brown, 014 Green (nov), 003 The Bus Goes Visiting, 004 Let's Go Swimming!, 006 The Orange Song (4 dec). Status per video i `publicera-en.md`.
- **Påbörjade:** 001 och 002 har `en/suno.md` (001 också `en/sang.m4a`).

## Vad som går bäst på lilla kritan (visningar 4 dec)

| Video | Visningar | Ålder | Typ |
|---|---|---|---|
| Färgsånger! (mix) | 1,7k | 2 v | mix av färgsånger |
| Sjung, lek och gissa! (mix) | 1,7k | 2 v | mix |
| 031 Borsta tänderna på bondgården | 1k | 13 d | sång |
| 004 Bussen ska bada | 682 | 4 v | sång (**EN klar**) |
| Stor mix: sjung, pussla och gissa | 471 | 8 d | mix |
| 007 Bruna sången | 456 | 3 v | sång (**EN uppe**) |
| 014 Gröna sången | 360 | 3 v | sång (**EN uppe**) |
| 003 Barnsång om bussen | 352 | 4 v | sång (**EN klar**) |
| 019 Rosa sången / 013 Röda sången | 258 / 257 | 3 v | sång |
| 033 Borsta tänderna med dinosaurier | 229 | 2 v | sång |
| Djuren hittar på! (10 sagor, mix) | 205 | 11 d | bilderböcker |
| 023 Björnen tvättar händerna | 196 | 3 v | bilderbok |
| 030 Borsta tänderna – sång | 194 | 2 v | sång |
| Kritans ABC D / E / C / B / A | 184 / 115 / 109 / 96 / 95 | 6 d | ABC (snabbast växande per dag efter mixarna) |
| Tittut med alla djuren (mix) | 172 | 11 d | tittut |
| 054 Lammet badar | 124 | 6 d | bilderbok |

Mönster: mixarna drar mest, sedan sångerna (tandborstning och färger). ABC och de nya bilderböckerna växer snabbt per dag.

## Tre sorters jobb, olika kostnad

1. **Sångavsnitt** – ny engelsk Suno-tagning, bilden tajmas om (`oversattning.md`). Dyrast: en Suno-tagning per avsnitt (se fråga 1) och mest omtajmning.
2. **Bilderböcker och Kritans bok** – ingen musik. Malins repliker på engelska i ElevenLabs v4 med en engelsk röst, `rader.json` tajmas efter de nya filerna, djurljuden är desamma. Billigast per minut.
3. **ABC** – orden måste börja på bokstaven på engelska. A Ape, B Bear, D Dino, E Elephant fungerar; C Citronen fungerar inte (Cat/Car behöver en ny teckning och ny berättelse).

Mixarna kostar nästan inget när avsnitten finns: samma mixbygge med de engelska filmerna.

## Beslut 5 dec: bara godkända avsnitt

Engelska versioner görs bara av avsnitt som är godkända på svenska: status live, schemalagd eller klar, eller godkänd i `videos.json` på grenen `data` (Sanna 5/12). 072 och 073 (granska) stoppades. Julkalendern är med (alla 24 luckor schemalagda = godkända).

## Beslut 4 dec: bilderböckerna först

Sanna valde bilderböckerna före sångerna (ingen ny Suno-musik behövs). Sångerna (våg 1 nedan) väntar.

### Recept: en bilderbok på engelska

Tiderna i bilderböckerna räknas ur röstfilernas längd (`storyboard/rader.mjs` mäter med ffprobe → `bygg.mjs` skriver `scener/<scen>/rader.json`), så bilden följer de engelska replikerna nästan av sig själv. Den svenska filmen rörs inte.

1. **Repliker:** skrivs om enligt `engelska-manus.md` (anpassat, inte översatt, Sanna 4/12). `en/rost.txt`, samma namn och nummer som `rost.txt`, en engelsk replik per rad med v4-tagg ([happy], [curious], [warm] …, aldrig [excited]). Korta meningar, samma upprepning. Djuret heter "the lamb", "the bunny", aldrig namnet. "Tack, kritan!" blir "Thank you, Crayon!".
2. **Röst:** `python3 verktyg/eleven-repliker.py <avsnitt>/en/rost.txt assets/ljud/roster/<namn>-en` spelar in Shanny (eleven_v4) **en fil per replik** med grannraderna som sammanhang, trimmar och normaliserar till −3 dBFS. Dela inte en lång tagning: Shanny pausar för kort mellan raderna, så ordslut och suckar klipptes (Sanna 4/12). Kolla sedan med QA:s röstfilskoll (`SPRAK=en`). Korta repliker som slutar på "…" kan klippas av ElevenLabs: skriv "." eller ta repliken ur en hel tagning. "Brrr" kräver `[shivers] Brrrr…`. Fråga före krediter.
3. **Djurljuden** (Sanna 4/12): där djuret säger ett svenskt ord eller ett svenskt läte görs ett nytt engelskt ljud. Kör whisper på varje ljudfil avsnittet använder (`rader.json` → `ljud`), och flagga de som hörs som svenska. Kända:
   - svenska ord: `rav-gullig-1`/`-1b` ("hej!"), `rav-gullig-8..8d` ("hej då!"), `groda-hej`, `groda-hejda`, `kanin-tack`, `vov-ja`, `lamm-ja`, `doktor-hej`, `doktor-hejda`, `doktor-bra`, och `*-hej`/`*-hejda` för kaninen, musen, hunden och Olle (lyssna först);
   - svenska läten: grisens `noff-*` (nöff → oink), grodans `kvak`/`groda-*` (kvak → ribbit), lyssna på `mjau-*`, `vov-*`, `kvack-*` och `ba-*` (bä/baa ligger nära, kanske duger).
   Whisper på alla ljud (4/12) rättar listan: se *Bilderböcker: läget per avsnitt* (ändring 4).
   Nya ljud görs med samma ElevenLabs SFX-prompt som originalet (`kanslor.md`, README), med det engelska ordet ("Hi!", "Bye-bye!", "Thank you!", "Oink!", "Ribbit?"). De läggs i en egen mapp med `-en`: `effekter/rav-gullig-en/rav-gullig-en-1.m4a`, samma nummer, så att scenen bara byter mappnamn. Ljudkartan och README får raderna.
4. **Ordtider:** tider inne i replikerna (t.ex. 054:s `BORTA_T`, `SKUTT`) mäts om med whisper på de engelska filerna.
5. **Scenen** (054 är förlagan): ordtiderna samlas i `ORD` i `rader.mjs` (svenska och engelska), `EN=1 node …/storyboard/bygg.mjs` skriver bara `rader-en.json`. Förut: `rader.mjs`/`bygg.mjs` får `--en` (läser `en/rost.txt`, `roster/<avsnitt>-en/`, skriver `rader-en.json`); scenens `index.html` läser `rader-en.json`, de engelska röstfilerna och `-en`-ljuden när `?en` är satt. `scener/render.mjs --en` finns redan (filerna får `-en`). **Pauser (Sanna 4/12):** Shanny är snabbare än Malin, så den engelska rytmen får längre pauser bakom `EN`: ca 0,6 s efter varje replik och ett reaktionsslag (`SLAG`, 0,4–1,6 s) efter frågor och händelser, så att djurets svar hinner synas. Rösten saktas aldrig ner.
6. **Intro och slut:** engelska bilderboksintrot finns: `produktion/youtube/bilderbok-intro/intro-en.mp4` (*Animal Days!*, Shanny, `./render.sh en`). `prenumerera-en.mp4` finns. `film/satt-ihop.sh --en` → `film/avsnitt-NNN-en.mp4` (054 är förlagan).
7. **QA och feedback:** `--snabb` först, sedan `qa-film.sh`, upp på feedbacksidan, slutrendering i molnet på Sannas ja.
8. **Miniatyr och text:** `miniatyrer`-skillen (engelsk bild), `en/youtube.md`.

### Ordning (efter visningar per dag, julkalendern borta)

| # | Avsnitt | Visningar | Varför |
|---|---|---|---|
| 1 | **054 Lammet badar** (pilot) | 124 på 6 d | bäst per dag, nyaste koden (`rader.json`, `render.mjs --en`), lammets ljud är nästan ordlösa: receptet provas utan ljudbyten |
| 2 | 055 Räven borstar tänderna | 53 på 3 d | provar ljudbytet (rävens svenska "hej"/"hej då") |
| 3 | 060 Kaninen går på pottan | 47 på 3 d | `kanin-tack` |
| 4 | 052 Zebran klär på sig | 44 på 1 d | |
| 5 | 057 Katten tvättar händerna | 34 på 1 d | `mjau-*` |
| 6 | 059 Räven plockar blåbär | 41 på 3 d | rävljuden redan gjorda i nr 2 |
| 7 | 056 Räven går och lägger sig | 52 på 6 d | |
| 8 | 023 Björnen tvättar händerna | 196 på 3 v | äldre kod, kolla tajmningen först |
| 9 | 046 Kaninen går till doktorn | 64 på 11 d | doktorns ord |
| 10 | 020 Grisen badar | 64 på 3 v | `noff-*` → oink, äldst |
| sen | 053, 058, 061, 021, 022, 024, 026–029, Kritans bok 062–069 | | |

Mixen *Djuren hittar på!* (205 visningar) görs på engelska när de tio finns.

Arbetssätt: piloten görs först i en session och receptet rättas efter den. Sedan en session per avsnitt.

## Bilderböcker: läget per avsnitt

Kartlagt 4 dec 2026 (bara läst, inget spelat in eller renderat). En rapport per avsnitt, med fil:rad för varje ordtid, ligger utanför repot i `~/.claude/handovers/2026-12-04-engelska-bilderbocker-filer/NNN.md`; whisper på alla 296 djurljud i `ljud/whisper-alla.txt` där.

### Det viktigaste

- **Receptets "tiderna följer rösten av sig själv" stämmer bara för 052.** I 25 av 26 avsnitt är `ROST` (filnamn + längd) inskriven för hand i `rader.mjs`. Den engelska versionen behöver en liten gemensam kodbit som mäter de engelska filerna (recept-ändring 1).
- **Tre sorters kod:**
  - **B1** – scenen hämtar `rader.json` som 054, men ROST är handskriven: 046, 053, 055–061. Närmast 054.
  - **B2** – scenen importerar `rader.mjs` direkt i webbläsaren (ingen `rader.json`): 020–024, 026–029.
  - **Bok** – Kritans bok, den delade `three-rum/popupbok/uppslag.js` importerar `rader.mjs`: 062–069. Engelska görs en gång i den delade koden.
- **Ingen svensk text syns i bilden** i något avsnitt (sökt i koden; bokens pärm är bara en siluett). Bara prenumerera-kortet, som redan finns på engelska.
- **Djurljuden (whisper):** "hej då" hörs som svenska överallt ("Hey, door!", "Hey, dog!") och måste bytas. "Hej!" hör engelska whisper som "Hey!", men **Sanna 4/12: "hej"-ljuden görs också nya** ("Hi!"). "Ja"/"nej" hörs som "Yeah!"/"No!" och lyssnas på först. Grodans glada ljud säger **"Quack!"** (svenska grodor säger kvack, engelska *ribbit*) och byts. Doktorns "Bra!" byts. `kanin-tack` är ett fniss ("Tee-hee"), grisens `noff-*` hörs som "Oink"/grymtningar: inget byte (receptets lista rättas).
- **Zebran och björnen har redan engelska tagningar** (`gnagg-gullig-1/1b/8/8b`, `brum-gullig-1/1b`, README: "låter som engelska 'Hello!'"): de svenska c–f-tagningarna byts bara tillbaka, inga nya ljud. Leopardens engelska tagningar är raderade (README) och görs om.
- **Klart på svenska?** 067 och 069 har bara förhandsvisningar och väntar på Sannas godkännande: de görs på engelska sist. 068 och 069 slutar fortfarande med "Hej då! Vi ses snart!" (äldre slut).

### Tabell

Repliker = de som används i filmen. Tecken = talad text utan taggar (= ungefärliga ElevenLabs-tecken). Storlek: S en kort session, M en session, L en lång session.

| Avsnitt | Kod | Repliker / tecken | Svenska djurljud att byta | Ordtider att mäta om (urval) | Storlek | Hinder / att fråga |
|---|---|---|---|---|---|---|
| 052 Zebran klär på sig | A | 49 / 1 305 | `gnagg-gullig-8c` → engelska 8/8b; `gnagg-mjuk-hejda` (ny eller 8/8b); hej `gnagg-gullig-1c` → engelska 1/1b, `gnagg-mjuk-hej`/`-hej-b` ny | 6 uppmätta + 9 bråkdelar av repliker, dubblerade i scenen | M | – |
| 055 Räven borstar tänderna | B1 | 42 / 1 167 | `rav-gullig-8`, `-8b`; hej `rav-gullig-1` | `RAKNA` ett-två-tre ×3, `PLUTT`, liten/jättestor/lagom i scen '9' | M | "lagom" → *just right*; ROST har nr 43–50 som saknas i `rost.txt` |
| 056 Räven går och lägger sig | B1 | 44 / 1 133 | `rav-gullig-8`; hej `rav-gullig-1` | fyra "Klick" i `KLICK()` | S | "Klick" ska ligga kvar först i repliken |
| 057 Katten tvättar händerna | B1 | 45 / 1 306 | `mjau-gullig-8`; hej `mjau-gullig-1` | `BORTA`, `FARG`, skum-utropet 2,42 s och klippet 2,0 s dubblerade i scenen | M | "Ska vi säga tack?" |
| 058 Pandan leker ute | B1 | 66 / 1 762 | lyssna: `brum-gullig-8`/`8b` ("Brum brum"), `brum-fniss-4–6`; hej `brum-gullig-1c` → engelska 1/1b | `DAR`, `GUNG`, rad 20 (fem fasta tider), rad 21 fast 4,77 s | **L** | "gung/gungande" ordlek; `satt-ihop.sh` tar `$1` som utfil |
| 059 Räven plockar blåbär | B1 | 43 / 1 304 | `rav-gullig-8`, `-8b`; hej `rav-gullig-1` | 9 ordtidsgrupper, dubblerade som tal i scen och rader | M | – |
| 060 Kaninen går på pottan | B1 | 47 / ca 1 250 | `kanin-hejda-2`; lyssna `kanin-hejda-1`; hej `kanin-hej-4` | hopp-landningar `[3.7, 4.25, 4.9, 5.35]` gjorda för svenska L(10) | M | – |
| 061 Tvättbjörnen bygger i sanden | B1 | 45 / 1 344 | `tvattbjorn-gullig-8`, `-8b`; hej `tvattbjorn-gullig-1` | `VATTEN`, `GNUGG`, `RINNER`, `PLASK`; rad 9 fast 3,2–5,5 s | M | "du är en riktig tvättbjörn" går inte på engelska; filnummer 46–53 i fel ordning |
| 046 Kaninen går till doktorn | B1 | 51 / 1 378 | `doktor-hejda-1`, `doktor-bra-1`; lyssna `kanin-hejda-1`, `doktor-oj-2`; hej `doktor-hej-2`, `kanin-hej-1` | nio ordlägen som procent av repliken (två dubblerade) | M | tack-frågor ×2; längder ur handskriven fil |
| 053 Leoparden städar | C | 45 / 1 172 | `spinn-gullig-8c`, `-8e`; hej `spinn-gullig-1d` | offset-formler dubblerade i scenen | M | `rader.json` är den riktiga källan, `rader.mjs` ligger efter |
| 023 Björnen tvättar händerna | B2 | 33 / 850 | inga nya: `brum-gullig-1c/1d` → engelska 1/1b, hej då → engelsk tagning | `REN` ×3, `TASSDROPP`; klappen `[0.40, 0.77, 1.14]` bara i scenen (två ställen) | M | tack-fråga, "Kan du klappa?" |
| 020 Grisen badar | B2 | 34 / 871 | inga säkra (grymtningar) | `BORTA` ×3, hoppstegen, bubblan, "Plask" | **L** | eget intro med titelkort (har `?en` men ingen engelsk render), egen `satt-ihop`; "Vad säger man?" |
| 021 Hunden leker | B2 | 32 / 810 | `vov-hejda-1`, `-2`; lyssna `vov-ja-1–4` (hörs "Yeah!"), `vov-fniss-3`; hej `vov-hej-3` | `DAR`, `HOPP`, `LEK`, `KLIV`, dubblerade i scenen | M | tack-fråga |
| 022 Kaninen äter frukost | B2 | 29 / 650 | `kanin-hejda-2`; hej `kanin-hej-4` | `ORD` (tugga, mums, klunk) redan samlat | M | fyra svenska röstfiler i `gamla/` saknas (rör bara svenska omrenderingar) |
| 024 Lammet klär på sig | B2 | 28 / 640 | hej `ba-gullig-1`; lyssna `ba-gullig-7` | `PA` ×3, `DRA` ×6, stampen = tredjedelar av svenska L(26) på tre ställen | M | tack-fråga, "Kan du stampa?" |
| 026 Zebran går och lägger sig | B2 | 35 / 750 | inga nya: `gnagg-gullig-1c–1f`/`8c–8f` → engelska 1/1b/8/8b | `ORD` gäsp/natt (lampan släcks, månen tänds) | M | tack-fråga; "Kan du också gäspa?" |
| 027 Zebran plockar undan | B2 | 34 / 816 | som 026 + lyssna `gnagg-nej-3`, `gnagg-mjuk` | `ORD` + räkningen i egna filer (32–37), `BAR/B0` | **L** | radiomusiken byggs ur replikernas tider (`radio.mjs`) och måste byggas om; använder 026:s `rum.js` |
| 028 Leoparden bygger i sanden | B2 | 34 / 823 | `spinn-gullig-8c`; hej `spinn-gullig-1c–1f` (de engelska tagningarna är raderade) | `MATT` (rasar, klapp, där, hopp) | M | "Kan du också hoppa?"; rad 29–34 finns bara i `rader.mjs`, inte i `rost.txt` |
| 029 Leoparden plockar äpplen | B2 | 35 / 818 | som 028 | `MATT`, `MK` (korgen 0,1 s efter äpplet) | M | "Vips", "Tittut!"; rad 30–35 bara i `rader.mjs` |
| 062 Sommaren i boken | Bok | 61 / 1 341 | `groda-hejda-2`; "Quack" → ribbit: `groda-fortjust-1–3`, `groda-nyfiken-1`, `-3`; hej `groda-hej-2` | `GLIMT`, `UPP_SLOTT`, blomfärgerna; `ROST_DB` (volym per replik) | **L** | – |
| 063 Hösten i boken | Bok | 64 / 1 566 | `rav-gullig-8c`; lyssna `rav-fniss-2`; hej `rav-gullig-1`, `-1b` | ekollonräkningen dubblerad (rader.mjs och boken.js med olika värden), "Så där", stövlarna, plasket | **L** | intromusiken 9,05 s mot första teckningen ca 9 s |
| 064 Vintern i boken | Bok | 55 / 1 285 | `kanin-hejda-3`; hej `kanin-hej-4`, `kanin-ny-hej-2` | `ORD` med 25 nycklar dubblerad i rader.mjs och boken.js | **L** | "du"-repliker i berättelsen |
| 065 Våren i boken | Bok | 56 / 1 312 | `mus-hejda-3`; hej `mus-hej-1–3` | spridda `ORD(...)` i boken.js; tre rader med fasta offset | M | replik 54–55 lånade från 043:s röstmapp |
| 066 Kaninen och vanten | Bok | 76 / 1 841 | lyssna `kanin-hejda-1`; hej `kanin-hej-4` | ca 15 i boken.js ("åk", "En vante. Två vantar.") | M–L | "fikapaus" ×3; publicerad 4/12 |
| 067 Grodan och badbollen | Bok | 53 / 1 348 | `groda-hejda-1`, `groda-fortjust-1`, `groda-nyfiken-1`; hej `groda-hej-1` | ca 12 i boken.js + ca 45 fasta ljudtider i rader.mjs | M | **svenska inte godkänd än** |
| 068 Musen och moroten | Bok | 53 / 1 286 | `mus-hejda-1`, `-3`; hej `mus-hej-1–3` | ca 30, mest från replikstart/-slut | M | gammalt slut "Hej då! Vi ses snart!" |
| 069 Räven och äpplena | Bok | 48 / 1 293 | `rav-gullig-8`, `-8b`; hej `rav-gullig-1`, `-1b` | `LOVN` (räkning) + ca 25 fasta tider | M | **svenska inte godkänd än**; gammalt slut |

**Summa:** 27 avsnitt (054 klart), ca **31 400 tecken** engelska repliker. Med omtagningar räknas ca 40 000 ElevenLabs-tecken. Storlek: 5 L, 21 M, 1 S.

### Engelska djurljud att göra först (fas 0)

Samma ElevenLabs SFX-prompt som originalet (`kanslor.md`, README), engelskt ord, mapp med `-en` och samma nummer (receptet steg 3). Ca 45 filer (hej och hej då, Sanna 4/12).

| Familj | Filer | Engelska | Används i |
|---|---|---|---|
| `rav-gullig-en` | 1, 1b; 8, 8b, 8c | "Hi!", "Bye-bye!" | 055, 056, 059, 063, 069 |
| `groda-*-en` | hej-1, -2; hejda-1, -2; fortjust-1–3; nyfiken-1, -3 | "Hi!", "Bye-bye!", "Ribbit!", "Ribbit?" | 062, 067 |
| `kanin-*-en` | hej-1, hej-4, ny-hej-2; hejda-2, -3 (+1 om den låter svensk) | "Hi!", "Bye-bye!" | 022, 046, 060, 064, 066 |
| `mus-*-en` | hej-1–3; hejda-1, -3 | "Hi!", "Bye-bye!" | 065, 068 |
| `spinn-gullig-en` | 1c–1f; 8c, 8e | "Hi!", "Bye-bye!" | 028, 029, 053 |
| `vov-*-en` | hej-3; hejda-1, -2 | "Hi!", "Bye-bye!" | 021 |
| `doktor-*-en` | hej-2, hejda-1, bra-1 | "Hi!", "Bye-bye!", "Good!" | 046 |
| `mjau-gullig-en` | 1, 8 | "Hi!", "Bye-bye!" | 057 |
| `tvattbjorn-gullig-en` | 1; 8, 8b | "Hi!", "Bye-bye!" | 061 |
| `gnagg-mjuk-en` | hej, hej-b, hejda | "Hi!", "Bye-bye!" (eller zebrans engelska 1/1b, 8/8b) | 052 |
| `ba-gullig-en` | 1 | "Hi!" | 024, 054 (054-en byts när den nya finns) |

Zebran (`gnagg-gullig`) och björnen/pandan (`brum-gullig`) använder sina befintliga engelska tagningar 1/1b och 8/8b. Lammets `ba-gullig-1` ("Hej"/"Yay") får också en ny "Hi!".

Lyssnas först (Sanna, ca 5 min, listan i whisper-filen): `vov-ja`, `gnagg-nej`, `kanin-hejda-1`, `rav-fniss-2/-3`, `rav-gullig-6/-7b/-7d`, `brum-gullig-8/8b`, `doktor-oj-2`, `ba-gullig-1/-7`, `fniss-anka-1`.

### Ändringar i receptet

1. **Röstlängderna mäts, skrivs inte för hand** (gjort 4/12). `node verktyg/rostdata.mjs avsnitt/NNN-namn --mall` skriver `en/rost-mall.txt` med ROST:s namn i rätt ordning och den svenska texten att skriva om; spara som `en/rost.txt`. Efter inspelningen skriver `node verktyg/rostdata.mjs avsnitt/NNN-namn` filen `storyboard/rostdata-en.mjs` (`export const ROST`, mätt med ffprobe i `roster/<mapp>-en/`, samma tupelform som avsnittets svenska ROST). I `rader.mjs` (fungerar både i node och webbläsaren):
   `const EN = globalThis.process?.env.EN === '1' || new URLSearchParams(globalThis.location?.search).has('en');`
   `export const ROST = EN ? (await import('./rostdata-en.mjs')).ROST : [ …svenska… ];`
   Den svenska ROST rörs inte. Provat på 054: samma längder som 054:s egen engelska version.
2. **ROST:s ordning gäller, inte `rost.txt`.** Raderna slås upp på plats i listan, och ROST skiljer sig ofta från `rost.txt` (055: nr 43–50 ur en annan omgång, 028/029: rad 29–35 finns bara i `rader.mjs`, 061 och 068/069 i annan ordning). Verktyget lägger utfilen i ROST:s ordning; repliker som inte används får utelämnas ur `en/rost.txt` (de blir längd 0 och listas). Namn som inte finns i ROST och saknade filer stoppar verktyget.
3. **Alla tider inne i en replik samlas i `ORD` (sv + en)** – också bråkdelar av replikens längd (046, 052, 024), tal som står två gånger i rader och scen (057, 059, 021, 023, 063, 064) och rader med fast längd gjorda för en svensk replik (058 rad 20–21, 060 rad 4b, 061 rad 9, 062 rad 22c, 063 rad 23c, 065 rad 24e–g). Scenen läser bara `ORD`.
4. **Djurljud (rättar steg 3):** "hej" och "hej då" byts alltid (Sanna 4/12, fast whisper hör "hej" som "Hey!"). "Ja" och "nej" hörs som engelska och lyssnas på först. Grodans "kvack" byts mot *ribbit*. Zebran och björnen byter tillbaka till sina engelska tagningar. `kanin-tack` och grisens ljud byts inte.
5. **Kritans bok (en gång för alla åtta, gjort 4/12):** `produktion/three-rum/render.mjs --en` ger sidan `?en` och skriver `boken-en.mp4`, `boken-en-effekter.wav`, `stills-en/`; `uppslag.js` tar då Malins filer ur `<röstmapp>-en/`. 065 lånar replik 54–55 ur `grisen-matar-faglarna`: på engelska spelas de in i `varen-i-boken-en/` och `rost`-funktionen i 065:s `boken.js` lånar bara på svenska. Inget engelskt intro behövs (boken är introt). Kolla att första teckningen inte hamnar efter intromusiken (`musik.sh` 9,05 s). 062:s `ROST_DB` (volym per replik) får en engelsk tabell.
6. **Prenumerera-kortet:** 020–029 och 062 saknar kortet på svenska. De engelska versionerna får `prenumerera-en.mp4` före slutet, som regeln säger.
7. **Manus:** tack-frågorna ("Ska vi säga tack?", "Vad säger man?") blir direkt "Thank you, crayon!", och "Kan du hoppa/klappa/stampa/gäspa?" skrivs om (minnesreglerna för bilderböcker). Repliker som är lika i flera avsnitt (kritan ritar, "Hm … vad blir det nu?", hej då-paret) får samma engelska text överallt.
8. **`satt-ihop.sh --en`** kopieras från 054 i varje avsnitt (058 tar redan `$1` som utfil: byt till 054:s mönster). 020 har eget intro: rendera det med `?en` eller byt till *Animal Days!*-introt (fråga 4). 027:s radiomusik byggs om för engelska tider.

### Arbetsgång: flikflöde och parallella sessioner

**Fas 0 – en session (Opus styr, Sonnet gör koden):**
- `verktyg/rostdata.mjs` (ändring 1–2) och `--en` i Kritans boks delade render/uppslag (ändring 5), provat på ett avsnitt var.
- Fliken **Engelska** på feedbacksidan, som Jul-fliken: alla `NNN-en`, steg för steg (manus → röst → förhandsvisning → klar). Manuset visas svenska | engelska sida vid sida; `feedback.py manus NNN-en` lägger `en/rost.txt` på grenen `data` så att sidan kan visa den och Sanna godkänner i fliken.
- Sanna lyssnar på listan ovan, sedan görs de ca 45 engelska djurljuden (krediter: fråga först).

**Fas 1 – manus (Opus, två sessioner parallellt):** en för bilderböckerna, en för Kritans bok. Alla engelska manus skrivs enligt `engelska-manus.md`, granskas av Opus och läggs i fliken. Sanna godkänner i omgångar. Ingen inspelning före ja.

**Fas 2 – en session per avsnitt, fyra åt gången:** varje session rör bara `avsnitt/NNN-*/` och `assets/ljud/roster/<namn>-en/`, committar bara sina sökvägar, spelar in (efter ja), mäter, `--snabb` lokalt (högst två renderingar åt gången på datorn), `qa-film.sh`, upp i fliken. Delade filer (`effekter/`, README, feedback-data) ändras bara i fas 0 eller via `feedback.py`. Slutrendering i molnet (`molnrender.sh`) på Sannas ja.

**Omgångar:**

| Omgång | Avsnitt | Varför |
|---|---|---|
| 1 | 055, 060, 052, 057 | B1/A, mest sedda per dag; provar rävens, kaninens, zebrans och kattens ljud |
| 2 | 059, 056, 046, 053 | B1, ljuden redan gjorda |
| 3 | 023, 021, 022, 020 | B2; 020 sist i omgången (eget intro, L) |
| 4 | 024, 058, 061, 026+027 (en session, delar `rum.js`) | 058 är L |
| 5 | 028+029 (en session, delar leoparden), 062, 063, 064 | Kritans bok efter fas 0:s gemensamma kod. **028 + 029 (5/12):** manus godkända, Shanny inspelad, `--snabb`-förhandsvisningar (4:26, 4:41) i Engelska-fliken; hej/hej då ur `spinn-gullig-en` (053), tack-pausen 1,0 s (`TACK_P`), 028:s hopp-paus 2,2 s (`HOPP_P`) |
| 6 | 065, 066, 068, sedan 067 och 069 när de svenska är godkända | |

Mixen (motsvarar *Djuren hittar på!*, namnet följer det nya introt: *Little Animal Stories!*) byggs när omgång 1–3 är klara.

### Läget 4/12 kväll

- **Omgång 1–3 klara:** 020–023, 046, 052–057, 059, 060 slutrenderade, med miniatyrer och `en/youtube.md` (se `publicera-en.md`). Uppladdning till Tiny Crayon TV väntar på att Claude in Chrome kopplas in igen: 021, 022, 046, 053, 055, 059, 060 är klara att ladda upp; 020, 023, 054, 057 (badrumsljudet borta) och 056 (stjärnorna) väntar på Sannas granskning. Kapitlen börjar på 0:00 med kritan (YouTube kräver minst 10 s per kapitel).
- **Omgång 4:** manus för 024, 058, 061, 026 och 027 godkända av Sanna 4/12; inspelning och förhandsvisningar pågår, en session per avsnitt (026 + 027 i en).
- **Kritans bok:** 065 och 068 har engelska filmer; 062, 063, 064, 066 har röster, förhandsvisningar pågår; 067 och 069 väntar på svenska godkännandet.

### Läget och lärdomar efter omgång 1 (4/12)

**Läget:** manus för omgång 1–3 (12 avsnitt) godkända. Omgång 1 (055, 060, 052, 057) inspelad med Shanny, EN-växeln inkopplad och `--snabb`-förhandsvisningar i fliken. Sanna: *"overall the english förhandsvisningar look and sound great"*. Kvar: längre pauser (pågår), nytt intro, slutrendering i molnet.

**Manus**
- Malin pratar med djuret i stunden, berättar inte (`engelska-manus.md`, "Prata med djuret"). Första utkasten berättade i tredje person ("The bunny goes to …") och fick skrivas om.
- En session per avsnitt med `rostdata.mjs --mall` + `feedback.py manus NNN-en`, Opus granskar alla fyra före Sanna. Ett ändrat ord nollställer godkännandet: säg det till Sanna.

**Röst (Shanny, `eleven-repliker.py`)**
- Repliker som slutar på "…" klipps tvärt ("Here comes the crayon…", "One more time…"): skriv "." i stället.
- 01 "Here comes the crayon…" är samma i alla avsnitt: använd 054:s godkända `lammet-badar-en/01-kritan-ritar.m4a` i stället för att spela in den igen.
- Shanny säger inte "Hee-hee": skriv `[laughs] Ha-ha!`.
- Fyra sessioner spelade in samtidigt utan problem (ca 45–50 anrop per avsnitt plus några omtagningar).

**Scen och film**
- Shanny är snabbare än Malin (052: 114,5 s mot 131,6 s). Sanna 4/12: *"too fast … in between lines need pauses and time for reactions"*. Rösten saktas aldrig ner (ingen atempo, ingen ny inspelning i lägre fart): längre pauser och `SLAG` bakom `EN` (recept steg 5).
- Renderplatser när flera sessioner renderar: `until mkdir /tmp/lk-render-plats-1 2>/dev/null || mkdir /tmp/lk-render-plats-2 2>/dev/null; do sleep 20; done`, `rmdir` efteråt. Högst två åt gången.
- Säg i briefen att sessionen väntar klart på QA innan turen slutar: två sessioner stannade med renderingen i bakgrunden och fick knuffas.
- `qa-film.sh`:s röstfilskoll läser bara den svenska `rader.json`; kolla Shannys filer med whisper i inspelningssteget.

**Introt (Sanna 4/12): *Little Animal Stories!*, bokomslaget**
- "Animal Days!" (tunna kritbokstäver i alla färger på krämpapper) föll bort: *"i dont love the title or intro"*, *"polish font and styling"*, *"polish transition too"*.
- Vald riktning ur tre skisser (`produktion/youtube/bilderbok-intro/skiss-en/`, `tre-riktningar.jpg`): **3 · Storybook cover**. En bilderbok faller in på en persikovägg med trägolv; titeln poppar fram på omslaget i kanalbannerns tjocka bokstäver med vit kant, **alla i samma turkos som standardintrot (`#2FB5A8`) med kritkorn, utan glans** (Sanna: *"less saturated letters, all letters same color as the default lilla kritan intro"*); avsnittets djur vinkar i ett fönster på omslaget; omslaget slår upp från ryggen och kameran glider in i krämsidan, samma papper som avsnittet börjar på (`overgang.jpg`).
- Djuren tas ur sina riggar som genomskinliga PNG med `verktyg/figur-png.mjs` (glada, neutral pose).
- Kvar: bygga det i `bilderbok-intro/index.html?en` (fönstret tar avsnittets djur, så introt blir ett per avsnitt eller ett med `?djur=`), Shanny läser "Little Animal Stories!" (en replik, krediter), ljud till omslaget som slår upp, rendera och sätta ihop omgång 1 igen.

### Frågor till Sanna (bilderböckerna)

1. ~~Får "Hej!" ligga kvar?~~ **Beslutat 4/12: nej, "hej"-ljuden görs nya** ("Hi!"), ca 45 nya ljud.
2. 068 och 069 slutar med "Hej då! Vi ses snart!": ska de svenska sluten göras om först, eller räcker det att det engelska slutet följer dagens regel?
3. Ska 049 Kaninen går till tandläkaren med?
4. 020: eget intro på engelska, eller *Little Animal Stories!*-introt som de andra?

## Ordning för resten

**Våg 0 – gratis, nu**
- ~~Ladda upp 003, 004 och 006 på Tiny Crayon TV~~ gjort 4 dec.

**Våg 1 – det som går bäst + första engelska mixen**
- 031 Brush Your Teeth on the Farm, 030 Brush Your Teeth, 033 Brush Your Teeth with Dinosaurs → mix *Brush Your Teeth Songs*.
- 013 The Red Song, 011 The Yellow Song, 019 (rosa favoritfärg) → med 005, 006, 007, 014 blir det mixen *Color Songs* (motsvarar 1,7k-mixen).

**Våg 2 – bilderböcker (ingen musik)**
- 023 Bear Washes His Hands, 054 Lamb Takes a Bath, 055 Fox Brushes Teeth, 046 Bunny Goes to the Doctor, 020 Pig Takes a Bath, 052, 056, 057, 059, 060 → mix motsvarande *Djuren hittar på!*.
- Ordet "bunny", "lamb" osv., aldrig namnen (regeln gäller engelska också).

**Våg 3 – ABC** (planen i `abc-en.md`, 5/12)
- A, B, D, E på engelska; C görs om (ny bokstav-berättelse).

**Våg 4 – resten**
- Kritans bok (062–069), tittut, övriga färgsånger (008, 012, 070, 071), 021, 022, 024, 026–029, 053, 058, 061.
- 015 Bä, bä vita lamm, 016 Blinka lilla stjärna och 017 Mors lilla Olle sist eller inte alls: svenska visor, och egna nya texter till kända melodier går emot reglerna.

## Arbetssätt

- En session per avsnitt (som förut). Den svenska filmen rörs aldrig; engelska ligger i `en/` och `*-en.mp4`.
- Varje avsnitt: engelsk text/repliker → (Suno eller ElevenLabs) → `en/rader` → `--snabb` → feedbacksidan → slutrendering i molnet → miniatyr (`miniatyrer`-skillen, `-en`) → `en/youtube.md` → uppladdning.

## Frågor till Sanna

1. ~~Suno-kostnaden.~~ **Beslutat 4/12: bilderböckerna först**, sångerna väntar.
2. ~~Engelsk röst.~~ **Beslutat 4/12: Shanny** (`qlnUbSLa6XkXV9pK52QP`, Shanny - Kids American Storyteller), eleven_v4, stability 0,5, similarity 0,75. Proven med Clara och Gabby ligger i `rost-prov/`. Shanny tappade "Mmm" i provet: kolla ljud som "Mmm", "Ooh" och "Brrr" i varje tagning.
4. ~~Serienamnet på engelska.~~ **Beslutat 4/12: *Animal Days!*** (förut *The Animals Get Busy!*, för lång) (bilderboksintrot och mixen motsvarande *Djuren hittar på!*).
3. **Samma kanal eller Tiny Crayon TV?** (4/12: flerspråkigt ljud går inte, de engelska filmerna är omtajmade och bilden skiljer sig från den svenska; se `publicera-en.md`.) Tiny Crayon TV har nästan inga visningar. Alternativet är engelska ljudspår på de svenska videorna (YouTubes flerspråkiga ljud), om det går att slå på för kanalen – inte kollat än.
