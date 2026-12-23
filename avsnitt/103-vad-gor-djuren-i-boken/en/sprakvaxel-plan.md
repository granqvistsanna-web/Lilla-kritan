# Språkväxel för fframes-filmer, piloten 103

Plan 2026-12-23. Ingen kod är ändrad. Manuset ligger i [`rost.txt`](rost.txt).

## Kort svar

**Det mesta finns redan.** Rust-delen av 103 tar `--sprak en`, läser `data/rader-en.json`, byter röstmapp och byter djurljud. Det som saknas är att raderna räknas med Shannys längder (storyboarden är låst till svenska), ett skydd i exporten och en flagga i hopsättningen.

**Tre filer ändras:** `storyboard/rader.mjs`, `film/satt-ihop.sh` och den delade `produktion/fframes-bok/exportera.mjs`. Ingen Rust-fil behöver ändras för 103.

## Så hänger det ihop i dag

| Del | Var | Läge |
|---|---|---|
| Flaggan `--sprak` | `fframes/src/main.rs:19`, skickas vidare på rad 25 | finns |
| Radernas tider per språk | `fframes/src/video.rs:108–111` läser `data/rader-<sprak>.json` | finns, filen saknas |
| Röstmappen | `produktion/fframes-bok/src/ljud.rs:101` och `:107`: `roster/vad-gor-djuren-en/` | finns, mappen saknas |
| Djurljuden | `ljud.rs:81–89` (`pa_sprak`), anropas på `:110` | finns |
| Replikernas längder | `storyboard/rader.mjs:9` (`EN = false`) och `:11` (`ROST`) | **bara svenska** |
| Exporten till `rader-en.json` | `produktion/fframes-bok/exportera.mjs:11`, `:22`, `:27` | finns, men skriver om boken |
| Prenumerera-kortet | `film/satt-ihop.sh:14` och `:19` | **bara svenska** |
| Text i bild | – | ingen, varken på pärmen eller i scenen (kollat i filmen 0:01, 0:05 och 3:08) |

## Ändringarna

### 1. `storyboard/rader.mjs`: Shannys längder

Samma mönster som `avsnitt/077-*/storyboard/rader.mjs:19`, `:78` och `:269`.

- Rad 9: `EN` blir sann av `?en` i sidan eller `EN=1` i node.
- Rad 11: den svenska listan får heta `ROST_SV`, och `ROST = EN ? (await import('./rostdata-en.mjs')).ROST : ROST_SV`.
- Sist i filen: `for (const r of RADER) r.enPaus = (r.malin || []).some(([n]) => ROST[n - 1][1] < ROST_SV[n - 1][1]) ? 0.6 : 0;`

Den sista raden är 077:s regel: 0,6 s extra bara där Shanny är kortare än Malin. Utan den får alla 58 repliker 0,6 s (`PAUS_EN`, `produktion/three-rum/popupbok/uppslag.js:31–34`), och filmen blir ca 35 s längre.

`rostdata-en.mjs` skrivs av `node verktyg/rostdata.mjs avsnitt/103-vad-gor-djuren-i-boken` när rösten är inspelad. Alla 58 namn i `en/rost.txt` finns i `ROST`.

### 2. `produktion/fframes-bok/exportera.mjs:27`: rör inte den svenska boken

Med `--sprak en` skrivs i dag också `data/bok.glb` och `data/uppslag.json` om, alltså den godkända svenska filmens underlag. `bok.glb` ligger inte i git och går inte att återställa därifrån. Skriv de två filerna bara när `SPRAK` är tomt. Raden är delad, så det skyddar alla fframes-böcker.

### 3. `film/satt-ihop.sh`: `--en`

Som `avsnitt/077-*/film/satt-ihop.sh` (`X=-en`):

| Rad | I dag | Med `--en` |
|---|---|---|
| 8 | `scener/boken/boken.mp4`, `film/avsnitt-103.mp4` | `boken-en.mp4`, `avsnitt-103-en.mp4` |
| 14 | `prenumerera.mp4` | `prenumerera-en.mp4` (finns) |
| 19 | `prenumerera-effekter.wav` | `prenumerera-en-effekter.wav` (finns) |
| raden med `film/aldre/` | `avsnitt-103-<tid>.mp4` | eget namn, så att versionerna inte blandas |

Musiken i intro och slut (rad 22) räknas ur scenens längd och följer med.

## Det som inte behöver ändras

- **Ordtider:** 103 har inga (`ORD` saknas i `data/rader.json`). Varje verb har en egen rad, och bilden följer radens start och längd.
- **Kameran, gången, dansen och musiken** räknas ur raderna: `video.rs:117–121`, `djur.rs` (`Tid`).
- **Djurljuden:** `kanin-gullig-2`/`-3`, `fagelunge-pip`, `ba` och `ba-fniss` är läten, inte ord. Inget `hej` byts i 103. Så är det tänkt i `manus.md` (grind 4).

## Fasta tider att kontrollera mot de engelska längderna

Det här har fasta sekunder. I rad 27 och 35 hinner rörelsen inte klart före klippet om repliken är för kort.

| Rad | Rörelse | Krav på repliken | Svensk längd |
|---|---|---|---|
| 27 | klättrar upp (åket börjar 3,9 s in, `djur.rs:321`) och åker 1,3 s (`:49`) | minst 2,1 s, eller 1,5 s om raden får 0,6 s paus | 2,47 |
| 35 | går bakom kanan och kikar fram till 4,1 s in (`djur.rs:375–382`) | minst 1,0 s | 1,23 |
| 10, 14, 22, 26, 30, 34, 38, 42 | djurljudet på slutet har fast tid, 1,4–1,9 s in (`rader.mjs:74–132`) | ligger redan i dag på replikens sista ord; blir den engelska repliken längre hörs ljudet mitt i den | 1,7–2,2 |
| 23–26 | radions låt är 18,5 s och tonas de sista 2,5 s (`video.rs:130`) | från låtens start till rad 27 högst ca 16 s | 14,0 |

Krockar ljudet i de åtta raderna, räkna det ur `L(…)` i stället (`0.3 + L(nr) + 0.1`), men bara när `EN`, så att den svenska filmen är orörd.

## Fallgropar

- **Saknad ljudfil stoppar inte renderingen:** `ljud.rs:27` skriver *"ljudet saknas, hoppas över"* och går vidare. Läs utskriften före renderingen.
- **En rendering i taget per avsnitt:** ljudmappen är tillfällig och heter bara efter paketet (`ljud.rs:47–50`, `video.rs:367`). Svenska och engelska samtidigt tar bort varandras ljud.
- **Exportera inte svenskan om i onödan.** `data/rader.json` stämmer i dag exakt med `rader.mjs` (59 rader, inga skillnader).

## Körordning efter Sannas ja till manuset

1. Klart 2026-12-23: Shanny, eleven_v4, 58 filer i `assets/ljud/roster/vad-gor-djuren-en/`. Rad 27 är 3,10 s och rad 35 1,51 s, båda räcker.
2. `node verktyg/rostdata.mjs avsnitt/103-vad-gor-djuren-i-boken`
3. Ändring 1–3. Kontrollera att svenskan är oförändrad: `RADER` ur `rader.mjs` mot `data/rader.json`.
4. `node produktion/fframes-bok/exportera.mjs avsnitt/103-vad-gor-djuren-i-boken --sprak en`
5. Tabellen med fasta tider mot `data/rader-en.json`.
6. Från `fframes/`: `bash ../../../verktyg/rendera-plats.sh cargo run --release -- --sprak en render -o ../scener/boken/boken-en.mp4`
7. `bash film/satt-ihop.sh --en`, sedan `bash verktyg/qa-film.sh` på filmen.

Tyska och polska går samma väg: `DE` och `PL` i `rader.mjs` som i 077, och `--de`/`--pl` i `satt-ihop.sh`. Korten `prenumerera-de` och `-pl` finns.

## Sedan: 099 och 091 kräver mer

De har ingen `--sprak` och räknar raderna på ett annat sätt.

| Vad | 099 | 091 |
|---|---|---|
| `Boken::new()` läser bara `rader.json` | `fframes/src/video.rs:174`, `:178` | `fframes/src/video.rs:152`, `:156` |
| Ljudlistan med `None` som språk | `video.rs:561` | `video.rs:402` |
| Raderna ur Malins filer | `fframes/rader-v2.mjs:14–15` | `fframes/rader-v2.mjs:15–16` |
| Rader som tas ur v1, med Malins längder i `d` och ljudens tider | `rader-v2.mjs:20`, ur `storyboard/rader.mjs:12` | `rader-v2.mjs:26`, ur `storyboard/rader.mjs:14` |
| Räkningen | `fframes/src/tider.rs:218` (fem tal), rad 24a är fast 3,5 s och jublet 1,6 s in i 24b (`storyboard/rader.mjs:96–98`) | `TAL` i `storyboard/rader.mjs:63`, läses ur `rader-v1.json` (`rader-v2.mjs:101–102`) |
| Andra ord | hoppljuden i rad 25 (`storyboard/rader.mjs:100`), boet i rad 30 (`video.rs:478`) | rad 06: `rader-v2.mjs:49`, `fframes/src/drom.rs:23`, `fframes/src/hund.rs:67`; hej då: `HEJDA` (`storyboard/rader.mjs:63`) |
| **Titeln i bild** | bokstäver bakade i `data/scen.glb` (`scener/boken/boken.js:27`) | samma (`scener/boken/boken.js:51`) |
| Djurljud med ord | inga | `vov-hej-1`, `vov-hej-4`, `vov-hejda-1`. Engelska finns för `vov-hej-3` och `vov-hejda-1`, men hunden saknas i `EN_FIL` (`ljud.rs:66`). 042 använder `vov-hej-en/vov-hej-3` för alla hej |

Titeln är det största jobbet. Minsta lösningen är en engelsk `scen-en.glb` ur samma three.js-scen med `?en`, sparad bredvid den svenska. Titlarna är valda (Sanna 2026-12-23): **The Dino and the Egg** (099) och **The Puppy Builds a Playground** (091, två rader i bild: "The Puppy Builds" / "a Playground"). Miniatyren för 103: **Learn 10 Action Words**.

`rostdata.mjs` passar inte 099 och 091 rakt av, eftersom den läser v1:s lista. Där räcker att `rader-v2.mjs` läser `en/rost.txt` och mappen med `-en`. I 099 saknas `01-en-bok` i det engelska manuset. Den spelas inte i filmen, men v1-listan slås upp på namn, så kontrollera att ingen rad pekar på den.
