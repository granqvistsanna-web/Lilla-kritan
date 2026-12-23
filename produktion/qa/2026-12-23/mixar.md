# QA: mixarna (sektion 5)

Granskat 2026-12-23, felen rättade samma kväll.

## Rättat
Alla fyra felen i listan är rättade 2026-12-23. Inget är committat och inga krediter är använda.

| Film | Ny mtime | Fel | Vad som ändrats |
|---|---|---|---|
| `youtube/mix/leka-mix/leka-mix-utkast-4.mp4` (43:29) | 12-23 21:08 | 0:14 och 37:18 *"Vad kan det vara?"* | `sandlada-liggande-mix.mp4` och `gunga-liggande-mix.mp4` omrenderade med dagens `gissa.js`, `kallor/sandlada-oppnad.mp4` omgjord. Whisper hör *"Vad blir det?"* på båda ställena. Bilder: `fix-leka-0m14.jpg`, `fix-leka-37m18.jpg` |
| samma | samma | 37:10 *Lila sångens* cirkel | Sista 5,2 s av scenen omrenderade utan cirkeln (`kallor/008-utan-iris.sh`), så bilden behöver inte frysas: hunden fnissar och blinkar tills sången klingat ut, sedan kommer svepet. 008:s egen film och scenkod är orörda. Bild: `fix-leka-37m09.jpg` |
| `youtube/mix/gissa-ljudet-hemma/gissa-ljudet-hemma.mp4` och `-en.mp4` | 12-23 20:52, 20:53 | 3:52 sv, 4:07 en, tom maskin med öppen lucka | Luckan stängs efter svaret, sedan stiger vattnet och en tröja och två strumpor snurrar medan Malin (Shanny) säger det och tills maskinen är ute ur bild. Siluetten är oförändrad. Lagren ligger i `tvatt/` (gjorda ur bilden som fanns, plus strumpan och pyjamaströjan ur `assets/rekvisita/`), koden i `fframes/src/lib.rs`. Bilder: `fix-gissa-hemma-3m52.jpg`, `fix-gissa-hemma-en-4m09.jpg` |
| `youtube/mix/gissa-ljudet-musikinstrument/*.srt` (sv och en) | srt 12-23 20:16, filmerna orörda | 5:35 sv, 5:51 en, sista undertexten | *"Tack för att du gissade! Hej då!"* / *"Thanks for guessing! Bye-bye!"* i filmernas och xylofonklippets `.srt` och i `fframes/src/lib.rs`. Ingen bild, felet syntes bara i texten |

**Kontrollerat**
- Leka: 6 bilder/s runt introt till sandlådan, slutet av *Lila sången* till gungan och 4 bilder/s från gungan till pandan. En bild var 25:e sekund i hela filmen. −14,3 LUFS som utkast 3, topp −1,2 dBFS (utkast 3: −2,1) i sandlådans sandljud vid 0:24. Filmen är 0,8 s kortare, eftersom *"Vad blir det?"* är en kortare replik. Ordningen är densamma och prenumerera-kortet är kvar.
- Hemma: 6 bilder/s (sv) och 3 bilder/s (en) runt tvättmaskinen. Jämfört med de gamla filmerna, 2 bilder/s, skiljer sig bara 3:50–3:57 (sv) och 4:05–4:13 (en). Samma längd, undertexter, kapitel och ljudnivå som förut.
- `qa-film.sh` på alla tre: inget svart utom slutet, inget fryst, tyst eller blandat färgomfång. Boil flaggas i samma sorts stilla siluetter som före rättningen i hemma (3:47 och 4:45 sv, 4:32 en), och i Leka vid 29:49–29:51 (*Leoparden bygger i sanden*, en del som inte är ändrad: bild för bild samma som i utkast 3). Röstflaggorna i Leka (20:45, 31:20, 31:27, 31:57) är desamma som i utkast 3 och är inga fel.

**Andra filer**
- `leka-mix/delar.sh`, `kapitel.txt`, `skarvar.txt` och kapitlen i `youtube.md` följer utkast 4. Utkast 3 ligger kvar.
- De gamla hemma-filmerna ligger i `gissa-ljudet-hemma/aldre/*-fore-tvatten.mp4`, de gamla Gissa-klippen i `lekplatsen/<sak>/aldre/` (länkar till iCloud).
- **Påverkar andra mixar:** sandlådan och gungan är delade klipp. Mixar som byggs om får den nya repliken; färdiga filmer ändras inte.
- Inte gjort, som bestämt: kranen och boken. Ljudet är mätt och transkriberat, inte avlyssnat.

## Granskningen (före rättningen)
| Film | Omdöme | mtime |
|---|---|---|
| Gissa ljudet: hemma, sv | **behöver åtgärdas** (tvättmaskinen) | 12-23 12:35 |
| Gissa ljudet: hemma, en | **behöver åtgärdas** (samma fel) | 12-23 12:39 |
| Gissa ljudet: musikinstrument, sv | **klar efter småfix** (undertexten) | 12-23 12:30 |
| Gissa ljudet: musikinstrument, en | **klar efter småfix** (undertexten) | 12-23 12:32 |
| Gissa ljudet v2: djur och fordon, sv | **klar** | 12-23 12:46 |
| Gissa ljudet v2: djur och fordon, en | **klar** | 12-23 12:49 |
| Leka-mixen, utkast 3 | **behöver åtgärdas** (två repliker, ett slut) | 12-23 12:47 |
| God natt-mixen, utkast 4 | **klar efter småfix**, men ersätts av utkast 5 | 12-22 18:48 |

## Gissa ljudet: gemensamt för alla sex
- **Bild:** svenska filmerna i kontaktark med en bild i sekunden, engelska med en bild varannan sekund (hemma-en: början och slutet, resten via jämförelsen nedan). Täta bilder runt telefonen, kranen, tvättmaskinen, boken, trumman, fiolen, triangeln, xylofonen, biet, traktorn, bilen och slutet av v2. Inget går genom något.
- **Svenska mot engelska:** samma sak och samma ritning i alla 39 omgångar (jämfört maskinellt, 2 bilder/s runt varje svar). Intro, *Subscribe*-kort och outro är på engelska.
- **Siluetterna** har samma form som färgbilden och går att känna igen.
- **Gissningspausen** är 4,2–5,0 s i alla omgångar (krav: minst 4 s).
- **Repliker** (whisper mot undertexter): *vem/who* och *vad/what* stämmer, *"I wonder"* är borta, telefonen är en mobil. Sannas tre noter är alltså åtgärdade.
- **Mätvärden:**

| Film | Längd | LUFS | Topp | Ljuden över musiken (krav 12 dB) |
|---|---|---|---|---|
| Hemma sv | 5:09 | −17,0 | −2,7 | 11–19 dB, nycklarna 12,2 |
| Hemma en | 5:28 | −16,9 | −2,2 | 11–21 dB, nycklarna 11,5 |
| Musikinstrument sv | 5:50 | −16,2 | −2,7 | 17–25 dB |
| Musikinstrument en | 6:06 | −16,2 | −2,7 | 17–25 dB |
| v2 sv | 9:55 | −17,2 | −3,1 | 12–21 dB, cykeln 13,7 |
| v2 en | 10:26 | −17,3 | −2,8 | 12–21 dB, cykeln 14,5 |

  Ingen tystnad över 1,5 s. Gitarrens första ljud mättes till 15,0 / 12,5 dB, troligen för att mätfönstret är kortare än ljudet.

- **`qa-film.sh`** på alla sex: ingen svart eller fryst bild, ingen lång tystnad, inget blandat färgomfång. Den flaggar boil (6 mot gränsen 4) i fyra gissningspauser: tvättmaskinen 3:47 och sängen 4:45 (hemma sv), boken 4:32 (hemma en) och båten 8:32 (v2 sv). I täta bilder (6/s) står siluetterna stadigt, och samma ställen flaggas inte på det andra språket. Jag räknar det inte som ett fel, men titta gärna på dem i spelaren (finputs, mätt).

### Hemma (sv + en)
| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 3:52 sv, 4:07 en | *"Tvätten snurrar runt i vattnet"* / *"The clothes spin around in the water"*, men maskinen är tom, luckan står öppen och papperet syns rakt igenom. Bild: `mixar-gissa-hemma-3m52.jpg` | Lägg tvätt och vatten som snurrar i hålet när färgbilden kommer, helst med stängd lucka. Annars en ny replik | fel | sett (sv och en) |
| 2:53–2:58 sv, ca 3:05 en | *"Först droppar det, sedan rinner vattnet"*, men droppen hänger still och inget vatten rinner | Låt droppen falla och sedan en stråle rinna i takt med ljudet | förbättring | sett (sv) |
| 4:20–4:25 sv, 4:38–4:43 en | *"Sidorna prasslar när vi bläddrar"*, men sidorna är tomma och ingen vänds | Vänd ett blad på ljudet, gärna med en enkel teckning på sidan | förbättring | sett (sv och en) |
| 1:24 sv, 1:29 en | Nycklarnas ljud är svagast över musiken | Höj ljudet 2–3 dB | finputs | mätt |

### Musikinstrument (sv + en)
| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 5:35 sv, 5:51 en | Undertexten säger *"Hej då! Vi ses snart."* / *"Bye-bye! See you soon!"*, men rösten säger *"Tack för att du gissade! Hej då!"* / *"Thanks for guessing! Bye-bye!"* (två whispermodeller, samma svar). Ingen bild, felet finns bara i `.srt` | Texten är hårdkodad i `fframes/src/lib.rs:334`, tagningen väljs på rad 226. Rätta `.srt` på båda språken; filmen behöver inte renderas om | fel | mätt |
| 4:52 sv | *"Dragspelet drar ut och in"* är inte korrekt svenska | *"Dragspelet dras ut och in"*, kräver ny inspelning | förbättring | mätt (whisper och undertext) |
| 5:31–5:33 sv | *"Tonerna klättrar högre och högre"*, men klubborna slår växelvis på den längsta staven och till höger | Låt klubborna gå stav för stav åt höger, en per ton | förbättring | sett (sv) |

### v2: djur och fordon (sv + en)
| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 3:05 och 4:32 sv | Ankan och grodan säger båda *"kvack"* | Byt grodans replik och kontrollera att lätena skiljer sig. Engelskan har redan *quack* och *ribbit* | förbättring | mätt (repliken), lätena behöver lyssnas på |

## Leka-mixen, utkast 3
**Mätvärden:** 43:30, 1920×1080, −14,3 LUFS, topp −2,1 dBFS. Delarna ligger mellan −13,9 och −16,0 LUFS, största hopp mellan två delar 1,6 dB. Prenumerera-kortet −31,7.

**Kontrollerat:** alla 18 skarvar (4 bilder/s), en bild var femte sekund, de fem Gissa-delarna med en bild i sekunden, whisper på hela filmen. Nya introt och nya prenumerera-kortet ligger rätt. Inga djurnamn, inga upprepade *"Vi ses snart!"* mitt i mixen. Teckningarna i Gissa-delarna har samma form som bilden de blir. `qa.log`-flaggorna för avklippt röst (20:45,7, 31:19,9, 31:27,5, 31:57,6) är inga fel: whisper hör replikerna hela.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:14 och 37:18 | Gissa-delarna sandlådan och gungan frågar *"Vad kan det vara?"*. Den repliken ska aldrig användas (Sanna 8/11), och `gissa.js:215` har bytt till *"Vad blir det?"*. Mixen använder filmer från före bytet; de andra Gissa-delarna är rätt. Bara ljud, ingen bild | Rendera om `sandlada-` och `gunga-liggande-mix.mp4` med dagens `gissa.js`, gör om `kallor/sandlada-oppnad.mp4` och bygg om mixen | fel | mätt (två whispermodeller) |
| 37:10–37:12 | *Lila sångens* eget slut är kvar: hunden i en cirkel på mörklila botten (fjärilen mitt på nosen), cirkeln krymper bort och bilden är tom innan det orange svepet kommer. Bild: `mixar-leka-37m10.jpg` | Låt bilden sluta före cirkeln i `delar.sh` (008 har 225,0 i dag) och låt sången spela klart, som för 085 och 089 | fel | sett |
| 26:16–33:28 | Två strandavsnitt i rad med samma upplägg: bygga i sanden, kritan ritar en gul hink, något är borta, *"Kan du hjälpa …?"* | Byt plats så att *Lila sången* hamnar mellan dem. Ordningen nyast först är Sannas, så det är Sannas val | förbättring | sett |
| 21:54,5–21:56,5, 12:43–12:45, 3:19–3:20 | Tomt papper 1–2 s efter att tåget, båten och bollen åkt ut | Börja kritövergången när saken är ute ur bild | finputs | sett |
| `youtube.md` | Taggen *"1 år"* finns med | Kontrollera mot åldern i de andra texterna | finputs | sett |

## God natt-mixen, utkast 4
**Ny version finns:** `godnatt-mix-utkast-5.mp4` byggdes under granskningen av sessionen "Godnatt intro/outro and video updates" (nytt intro, nytt prenumerera-kort, 105 i 1080p) och har egen QA där. Den är **inte granskad här**. Raderna nedan gäller utkast 4 och behöver stämmas av mot utkast 5.

**Mätvärden:** 25:56, −14,5 LUFS, topp −1,7 dBFS. Delarna ligger mellan −13,9 och −15,4 utom ett pussel (nedan). Prenumerera-kortet −31,6.

**Kontrollerat:** alla 16 skarvar (4 bilder/s), en bild var femte sekund, Gissa-delarna med en bild i sekunden, whisper på hela filmen. Delarnas egna slut är bortklippta. Inga djurnamn, Gissa-delarna säger *"Vad blir det?"*. `qa.log`-flaggorna för avklippt röst (20:05,9, 20:40,1, 21:25,8) är inga fel: whisper hör replikerna hela. Den frysta bilden 13:28 är avsiktlig (sången spelar klart).

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 22:57–25:49 | *Blunda, blunda* är en 960×540-förhandsvisning. Kanterna är mjuka och taggiga jämfört med delarna i 1080p. Syns i full storlek, knappast på en telefon | Byt till 1080p-renderingen (planerat i utkast 5) | förbättring | sett |
| 16:55 | Räven hinner bara ligga och sova ca 0,3 s innan regnbågssvepet börjar | Låt den sovande räven synas 1–2 s före svepet | förbättring | sett |
| 0:09–0:54 | Två Gissa i rad i början (badkaret och pyjamasen), innan första berättelsen | Flytta pyjamasen till efter bondgården | förbättring | sett |
| 16:56–18:42 | Pusslet med fåret, hönan och kycklingen ligger på −17,1 LUFS, 2,9 dB under rävens del | Höj delen ca 2 dB | finputs | mätt |
| 0:27,6 | Badkaret står helt still ca 3 s | Korta, eller låt det guppa svagt | finputs | sett |

## Mönster i flera filmer
1. **Repliken beskriver en rörelse som inte syns.** Tvättmaskinen, kranen, boken och xylofonen: det som sägs ska hända i bild.
2. **Mixarna ärver gamla filmer.** *"Vad kan det vara?"*, *Lila sångens* cirkel och Blunda-förhandsvisningen kommer alla från en äldre källa. Kontrollera källans datum och slut i `delar.sh` före bygget.
3. **Prenumerera-kortet är ca 17 dB tystare än mixarna** (43:23 i Leka, 25:49 i God natt). Källfilen ligger på −32,7 LUFS, så det gäller alla mixar som använder kortet. Om det inte är meningen: höj källan en gång. Behöver lyssnas på.

## De tre viktigaste åtgärderna
1. **Leka-mixen:** byt de två Gissa-delarna som säger *"Vad kan det vara?"* och klipp *Lila sången* före cirkeln. Ett ombygge löser båda.
2. **Gissa ljudet hemma, sv + en:** tvätt och vatten som snurrar i maskinen. Ta kranen och boken i samma rendering.
3. **Musikinstrument, sv + en:** rätta sista undertexten i `.srt`.

Ljudens karaktär, uttal och hur naturliga rösterna låter är bara mätt och transkriberat, och behöver lyssnas på.

KLAR
