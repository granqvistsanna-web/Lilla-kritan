# ABC-mixen A–J – plan (2026-11-30)

Önskemål (Sanna 30/11): en mix med ABC-filmerna A–J, **alla outron och liknande bort, fina övergångar**. Ca **42:40**.

**Status 30/11 kväll:** ombyggd med slutrenderingarna av A–J (1080p, vaggande skiss i gissapauserna, F:s nya sång, A med `hej-a-4` (A-Dansen, 1/12), E med `hej-e` (nya E godkänd 30/11) och I utan "aj"; limitern 0,74, topp −2,0): `mix-abc-a-j/mix-abc-a-j.mp4`, 42:51, på feedbacksidan (mix-abc-a-j). Klossbytet och miniatyren (tre klossar) är godkända. Förra bygget ligger i `aldre/`. Kvar: Sannas godkännande, lyssna igenom, YouTube-text. Tiderna i tabellen nedan är från första bygget; de som gäller står i `satt-ihop.py`.

## Vad som klipps

ABC-filmerna har ingen titel och inget logga-outro. Det som upprepas är *"Hej hej!"* i början och *"Hej då! Vi ses!"*, bokstavens svar och uttoningen i slutet.

- **Början, B–J:** börjar på den tomma klossen, strax före *"Titta! Kritan ritar en bokstav."* *"Hej hej!"* sägs bara i A. Samtalet med bokstaven är kvar.
- **Slutet, A–I:** danssången spelas hel (klipps aldrig). Bokstäverna står kvar på klossarna 0,6 s efter sista tonen, sedan övergången. Ljudet klipps vid sångens slut, så *"Hej då"* hörs inte.
- **J:** behåller *"Hej då! Vi ses!"*, det enda hej då i mixen. Sedan prenumerera-kortet (6,7 s), som i Mix 5. Inget mixintro: A börjar direkt, som i kategorimixarna.

| Del | In (s) | Sången slutar (s) | Bilden ut (s) | Börjar i mixen ca |
|---|---|---|---|---|
| A apan | 0 | 252,48 | 253,1 | 0:00 |
| B björnen | 2,1 | 251,06 | 251,7 | 4:14 |
| C citronen | 2,1 | 244,79 | 245,4 | 8:24 |
| D dinon | 2,1 | 250,50 | 251,1 | 12:28 |
| E elefanten | 2,1 | ca 247,3 (se nedan) | 247,9 | 16:38 |
| F fjärilen | 2,1 | 260,86 | 261,5 | 20:45 |
| G grisen | 3,4 | 261,83 | 262,4 | 25:05 |
| H hunden | 2,1 | 256,99 | 257,6 | 29:25 |
| I igelkotten | 2,1 | 250,86 | 251,5 | 33:42 |
| J jordgubben | 2,1 | 276,18 | 281,8 (hela) | 37:52 |

Tiderna kommer ur scenernas kod 30/11. Räkna om dem ur `window.LJUD` när filmerna är slutrenderade.

## Övergången: klossen

Varje film börjar på en tom kloss med bokstavens färg på ramen. Övergången slutar exakt i den bilden, så att skarven inte syns (9 skarvar):

1. **0,0–1,0 s:** en tom kloss i nästa bokstavs färg glider in från sidan, framför bokstäverna, och växer. Varannan från höger, varannan från vänster.
2. **1,0–1,3 s:** klossens krämvita yta fyller bilden. Här är klippet.
3. **1,3–2,1 s:** kameran backar ut till nästa films första bild (2,1 s in i filmen, G 3,4 s, före kritan). Nästa films musikbädd börjar redan när klossen kommer in, i fas med filmen.

Skript: `mix-abc-a-j/klossbyte/klossbyte.mjs`. Klossens yta ligger på (917, 552) i alla filmer utom G vid 3,4 s (896, 553), där klossen fortfarande vrids.

Klossen snurrar inte och passerar framför klossarna och bokstäverna, aldrig genom dem. Ljud: `swoosh` lågt när den kommer, `pop` när kameran stannat. Musikbädden tonas in på 0,5 s. Återanvänder klossen i `alfabet/abc-e/klossar.js`. Bygg en skarv (A→B) först och visa Sanna.

Reserv: mixarnas vanliga kritsvep i nästa bokstavs färg.

## Att göra först

1. **E:** sången ligger kvar på full nivå vid `SANG.slut` 26,2 och tar slut vid ca 26,8, så Malins *"Hej då!"* börjar över sista tonen. Rätta till ca 26,8 i scenen. Annars klipps sången i mixen.
2. **Slutrendera A, B, C, D, E, I och J** (960×540, 15 bilder/s i dag). F, G och H är 1920×1080, 30 bilder/s.
3. **Sanna godkänner** alla tio nya versionerna (A–E fick danssången 30/11). De A–E som ligger på YouTube är de gamla.
4. **Ljudnivån:** A, E och J ligger på −22 LUFS, resten på ca −15. Alla till −15, topp under −1,5 dB.

## Bygget

1. Prov på övergången A→B → Sanna.
2. `mix-abc-a-j/satt-ihop.sh` ur `kategori-mix.sh`, med klossen i stället för kritsvepet.
3. Koll: täta bilder runt alla 9 skarvar, `verktyg/qa-film.sh`, lyssna på skarvarna.
4. `youtube.md` med kapitel per bokstav och prenumerera-raden, miniatyr med "42 min" (skillen `miniatyrer`).

## Innan ombygget (30/11 kväll)

ABC-sessionen sätter ihop alla tio filmer på nytt (ordning b c d e g h i j f a): A med `hej-a-2` (nu `hej-a-4`), E:s hej då vid 26,8 s, F med `hej-f-2`, hel `jippi-4`, kritiris och **prenumerera-kortet sist i varje film**. Därför i `satt-ihop.py`:
- Mät om längd, in och sångens slut för alla tio (skriptet stoppar annars på längden). A byter till `film('a')`, E:s `svans` tas bort.
- **J:** klipp efter kritirisen, före filmens eget prenumerera-kort, annars kommer kortet två gånger.
- Sänk slutnivån lite: provklippets topp är −1,4 dB, gränsen −1,5.

## Ombygget 8/12: gissa mellan bokstäverna, pussel och A till Ö sist

Sanna 2026-12-08: bygg om mixen med dagens A–J (alla omrenderade 8/12), och lägg till:

1. **Gissa teckningen mellan bokstäverna** (16:9, `--liggande`, utan flagga). Saken börjar på bokstaven vi **nyss** lärt oss och finns inte i bokstavens film. Efter svaret och sagoraden kommer bokstavsmärket ("A!"), sedan Malin: *"Ankunge börjar på A!"* (ny rad per bokstav, **ingen** "A, a, ankunge", 6/12-regeln gäller). Ordning: A-filmen → kritövergång → gissa A → klossbytet → B-filmen.
   | Efter | Sak | Finns |
   |---|---|---|
   | A | ankunge | ✓ Short |
   | B | badanka | ✓ Short |
   | C | cykelhjälm | ✓ Short |
   | D | drake | ✓ Short |
   | E | eka | ✓ Short |
   | F | fisk (förslag) | bild `fisk-orange-v2` ✓, ny Short |
   | G | giraff (förslag) | ny bild |
   | H | helikopter (förslag) | bild `helikopter-gul` ✓, ny Short |
   | I | isbjörn (förslag) | ny bild |
   `MARKE_BOKSTAVER` har bara A–E: F–I behöver banor. (F–I fanns redan, från 074:s prov.)

   **Gissa-filmerna klara 8/12, godkända av Sanna** (16:9, `render.mjs <mapp> --liggande --mix`: ingen intro-replik och inget "Hej då", kritan poppar fram efter kritsvepet, ingen flagga). Efter sagoraden: bokstavsmärket, bokstavsrösten och Malins rad *"X börjar på X!"* (`bokstav.rad`, `<mapp>/rad.m4a`, bara i `?mix`; D och E har märket bara i mixen, `bokstav.mix`). Shortsen renderas som förut.
   | Bokstav | Film | Längd |
   |---|---|---|
   | A | `produktion/youtube/shorts/gissa/bokstaver/ankunge/ankunge-liggande-mix.mp4` (ny svensk "A!") | 25,5 s |
   | B | `…/bokstaver/buss/buss-liggande-mix.mp4` (Sanna 9/12, mix-abc-a-d 7:59: badankan liknade ankungen i Gissa A; bussen ur fordon/buss, Malins rad "Buss börjar på B!" i ElevenLabs v4. Badankan kvar i `badanka/`) | – |
   | C | `…/bokstaver/cykelhjalm/cykelhjalm-liggande-mix.mp4` | 25,5 s |
   | D | `…/bokstaver/drake-gron/drake-gron-liggande-mix.mp4` (Sanna 8/12: en drake, inte pappersdraken; Flow-bild drake-gron, flyger ut; pappersdraken kvar i `drake/`) | 33,5 s |
   | E | `…/bokstaver/eka/eka-liggande-mix.mp4` | 26,4 s |
   | F | `…/bokstaver/fisk/fisk-liggande-mix.mp4` (fisk-orange-v2, simmar ut) | 29,1 s |
   | G | `…/bokstaver/gurka/gurka-liggande-mix.mp4` (Sanna 8/12: giraff har mjukt G; gurkan från frukt och grönsaker) | 26,2 s |
   | H | `…/bokstaver/helikopter/helikopter-liggande-mix.mp4` (helikopter-gul, rotorn i kod, lyfter och flyger ut; jämnare teckning och ny H-ton "Hå!" 8/12) | 29,6 s |
   | I | `…/bokstaver/isbjorn/isbjorn-liggande-mix.mp4` (ny Flow-bild isbjorn-vit, lunkar ut) | 28,6 s |
   Sammanlagt ca 4 min 12 s. Olivias H-ton (`abc-h-recept-3/x-glad.m4a`) byttes 8/12 till "Hå!" (den gamla i `aldre/ha-fore-8-12/`). F–I ritas på bilden som frukt och grönsaker (`mjuk: true`, konturer i `bokstaver/bilder/konturer.js`, benen i `bilder/benrigg.py`).
2. **J** klipps som de andra (hej då flyttar till slutet).
3. **Några bokstavspussel** efter J (format/pussel.md, 5 bitar). Vad pusslen föreställer: se frågan nedan.
   **Klar och godkänd av Sanna 8/12 (v2):** `pussel/pussel-abc-mix.mp4`, **1:58,7** (118,7 s, 1920×1080). Sanna 8/12: nya saker, inget som redan finns i mixen: ambulansen (A), bananen (B), delfinen (D) (druvorna bort: man säger vindruvor; den versionen i `pussel/aldre/`). Bit 2 och 4 tysta (färre kommentarer). Efter svaret landar bokstavsmärket uppe till höger om brickan och säger bokstaven (*"A! A!"*), sedan Malin *"Ambulans börjar på A!"* och saken blir levande. Öppnar med *"Ska vi lägga ett pussel?"*, inget hej då sist. Data i `pussel/pusseldata.py` (`pussel-abc-mix`).
4. **074 A till Ö** sist (hela sången), sedan Malins hej då och prenumerera-kortet. 074 är inte klar (förhandsvisning 8/12); mixen väntar på den.

Ny längd ca 53 min (42 + 9 × 30 s gissa + ca 3 min pussel + 2:46 sång).

Sångslut ur `LJUD` 8/12 (sista dansljud före hej då; `x-hejda`/`p-hej-da-slut`): A 248,47 (hej då), B 244,88, C 237,96, D 246,95, E 245,24, F 253,92, G 254,00, H 273,75, I 251,53, J 282,36.

**Beslut 8/12 (Sanna):** F–I = fisk, giraff, helikopter, isbjörn. Pusslen: tre pussel av kompisar ur filmerna (t.ex. apan, björnen, jordgubben), svaret *"En apa!"* och sedan bokstavsmärket som säger *"A!"*. Krediter för ElevenLabs v4 och två Flow-bilder (giraff, isbjörn) godkända; visa varje sak innan den går in.

**Bygget 8/12:** `mix-abc-a-j/satt-ihop.py` är omskrivet. A–J med dagens filmer (längder och sångslut ovan; första bilderna B–J kollade, alla på den tomma klossen). Efter A–I: kritövergång (typ A klotter i bokstavens färg) in i `bokstaver/<ord>/<ord>-liggande-mix.mp4`, filmen till 1,1 s före slutet, sedan klossbytet ut till nästa bokstav. Efter J: kritövergång till `pussel/pussel-abc-mix.mp4`, kritövergång till 074 (`SANG` i skriptet: sätt filmen och `ut` när 074 är klar), prenumerera-kortet. Det som saknas hoppas över. `PROV=1` bygger bara A → ankungen → B till `prov-a-b.mp4`.
Obs: i E, I och J tonas sången under Malins hej då; klippet vid hej då tar de sista 0,3–0,8 s av uttoningen (som i 5/12-bygget).

## Delat i mixar på ca 20 min (Sanna 2026-12-08: "49 min is a bit too long … maybe 20 min")

Fyra bokstäver per mix (ca 4:30 per bokstav med gissa och klossbyte). `python3 mix-abc-a-j/satt-ihop.py <spann>` bygger `mix-abc-<spann>/`.
- **Mix 1, A–D:** A–D, gissa A–D, pusslen (ambulansen, bananen, delfinen, alla på A–D) och prenumerera-kortet. Ca 20:05. Byggs 8/12.
- **Mix 2, E–H:** gissa E–H finns; pusslen enhörningen (E), fåret (F) och hönan (H) i `pussel/pussel-abc-e-h.mp4` (9/12).
- **Mix 3, I–L:** behöver gissa på J, K, L och pussel. K och L är klara filmer. Plan 25/12: [`mix-abc-i-l-plan.md`](mix-abc-i-l-plan.md).
- **Varje mix slutar med 074 A till Ö** (hela sången, Malins hej då, det enda i mixen), sedan prenumerera-kortet (Sanna 9/12: *"incl it and remember this mix structure"*). Sätt `ut` i `SANG` när 074 är klar och bygg om alla mixar. Ca 2:50 längre.
