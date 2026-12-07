# Kritans ABC F – recept 3: Fjärilen vill flyga ikapp

Påbörjad 2026-11-28 efter `format/abc-recept-3-kompisen-vill.md`. Scenen byggs av E (`../abc-e-recept-3/index.html`, med E:s riktning). **Status: replikerna godkända och inspelade 2026-11-28 (se Röster). Scenen byggd 2026-11-28 (`index.html`), förhandsvisning `--snabb`; väntar på Sannas granskning.**

**Ny danssång (30/11 kl. 20.35):** `hej-f-2.m4a` i stället för `hej-f.m4a` (som ligger kvar). 100 BPM, samma ord och ordning.


**Meningen:** Fjärilen vill flyga ikapp men har ingen att flyga med. Malin ber kritan rita en kompis på F. Kritan ritar fel (kon, som inte kan flyga, hej då!). Kritan ritar fågeln, och de flyger tillsammans. Vart ska de flyga? Kritan ritar en flagga, och båda flyger dit.

Filten gick bort (Sanna 2026-11-28): en filt över fjärilen är svår att animera, eftersom vingarna flaxar och fjärilen inte har armar eller ben. Nu rör sig alla med det de redan kan: fjärilen och fågeln flaxar, flaggan fladdrar.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | fjärilen `fjarilen-fia` (v2, ✅ referensark) | riggen med vingpar som flaxar (`fia-rigg.json`) |
| Kritan ritar fel | kon, B:s `rekvisita/ko-abc` | ja, med delar |
| Ord 2 | fågeln, den orange `rekvisita/fagel-orange-v2` (006 v2), från sidan, vingen flaxar i kod | ja. Behöver ett leende i kod (`smil`) och kontur ur `kontur-bild.py` |
| Ord 3 | flaggan, en liten flagga på en pinne | **nej: ny bild i Flow** (Nano Banana, 0 krediter), en fladdrande del (duken) och pinnen |

Fjärilen och fågeln flyger, så ingen går på golvet. Fjärilen svävar (lugnt upp och ner, ca 0,5 gånger/s) där E:s kompis står (`KOMPIS`, x 400). Mät fjärilens skala mot fågeln, så att de är ungefär lika stora (fågeln är en vanlig sak från sidan, fjärilen en figur framifrån).

## Uppslagen

Som i E. Rörelsen först, Malin efteråt. Märkets toner (`x-glad`, `x-halsar`, `x-ja`, `x-nej`, `x-undrar`) på samma ställen som i E.

| Del | Bild (en rörelse) | Malin | F-märket |
|---|---|---|---|
| 1 Introt | Kritan ritar F:et, det fylls i, puffar upp och får ansikte | Hej hej! · Titta, kritan ritar en bokstav. · Bokstaven F! · Hej, F! · Ska vi leka, F? · Ja! Vad kul! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Fjärilen | Kritan ritar fjärilens kontur, vingarna, antennerna och de stora ögonen | Hmm … · Vem är det? *(paus 3,3 s)* · Fjäril! · F, f, fjäril! · Ja! Fjäril börjar på bokstaven F. | `x-ja` |
| | Fjärilen flaxar åt vänster och svävar där | Hej, fjärilen! | |
| 3 Viljan | Närbild: fjärilen tittar mot höger, sedan ner (blyg) | Fjärilen vill flyga ikapp. · Men fjärilen har ingen att flyga med. | |
| | Hela bilden, kritan kommer fram | Kritan! Kan du rita en kompis? | |
| | Fjärilen flyger fram och "viskar", sedan flaxar den till: ja! | Vad sa du, fjärilen? · Måste kompisen börja på bokstaven F? · Kan du det, kritan? · Nu ritar kritan. | |
| 4 Kritan ritar fel | Kritan ritar kons kontur till höger | Hmm … · Vem är det? · Ko? · En ko! | `x-undrar`, `x-nej` |
| | Närbild: fjärilen förvånad, sedan skrattar den. Kon hoppar ett litet hopp och landar direkt igen | Ha ha! Busiga kritan! · Kon kan inte flyga! · Ko börjar inte på F. | |
| | Kon går ut åt höger, fjärilen vinkar med en vinge | Hej då, kon! | |
| 5 Fågeln | Kritan ritar fågelns kontur, fjärilen tittar nyfiket | En gång till! · En kompis på bokstaven F, tack! · Hmm … · Vem är det? · Fågel! · F, f, fågel! · Fågel börjar också på F! | `x-ja` |
| | Fågeln flaxar till sin plats bredvid | Hej, fågeln! · Vill du flyga ikapp med fjärilen? | |
| | Fågeln flyger en lov (ja!), fjärilen likadant, sedan båda | Fågeln flyger! · Fjärilen flyger! · Flaxa, flaxa, flaxa! | |
| 6 Flaggan | Båda svävar, tittar åt vänster och höger | Oj. Vart ska de flyga? · Kritan, rita något att flyga till! | |
| | Kritan ritar flaggan längst till höger, ståendes på golvet | Hmm … · Vad blir det? · Flagga! · En flagga! · Flagga börjar också på F! | `x-ja` |
| | Fjärilen och fågeln flyger sida vid sida till flaggan, flaggan fladdrar | Flyg till flaggan! · Båda är framme! | |
| | Närbild: fjärilen jublar | – | |
| 7 Leken | Som E: tre bildklossar, gömleken, muren; kritan smyger in kon (recept 3, 2026-12-06, som L) | Nu leker vi! · Titta noga. · Var är fjärilen? · Där är den! · Fjäril, fågel, flagga. · Oj! Vad gör kritan? · Ha ha! Kritan släppte ner kon! · Fjäril! · Fågel! · Flagga! · Ko? · Vilken börjar inte på F? *(paus)* · `x-nej` · Ko börjar inte på F. · Ha det bra, kon! | `x-nej` |
| 8 Disco och slut | Som E | Fjäril, fågel, flagga. · Alla börjar på bokstaven F. · Nu dansar vi! · Fjärilen dansar! · Fågeln snurrar! · Flaggan snurrar! · Det var allt för i dag. · Fjäril! · Fågel! · Flagga! · Vad kul det var att leka! · Hej då! | `x-ja`, `x-halsar` |

## Scenen (byggd 2026-11-28)

- **Fjärilen** är riggen `fjarilen-fia` (FIA = [1024, 1024, 675,84, 399,84] i teckningens mått). Från svaret svävar den 70 över marken och flaxar med riggens vingslag i 60 % fart (ca 1,8 slag/s). På klossplattan landar den. Kritan ritar konturen, de fyra gula prickarna, ögonen och munnen.
- **Fågeln** flaxar med vingen kring roten (vrids 28° och trycks ihop lite, 1,6 slag/s) och svävar också. **Flaggans** duk fladdrar bakom pinnen (skewY kring pinnens kant), mer en stund när den blir till och när de kommer fram.
- **Loven** är en lugn båge upp och runt (2,2 s). Figuren vänds aldrig.
- **Kapplöpningen:** fjärilen lyfter till startlinjen (330, högt), fågeln glider in lågt under den (470), *"Ett, två, tre … flyg!"*, och båda flyger 2,6 s sida vid sida till bredvid flaggan (fjärilen 1300 högt, fågeln 1370 lågt; pinnen börjar vid ca 1540). Ingen nuddar flaggan eller den andra.
- **Kon** försöker flyga på *"Kon kan ju inte flyga!"*: ett hopp och ner igen.
- Längd 4:29.

## Ingen vinner

De flyger ikapp, men båda kommer fram samtidigt (*"Båda är framme!"*). Ingen förlorar.

## Röster

- **Malin:** 60 repliker i `malin-f-recept-3.txt`, 55 nya. Sanna 2026-11-28: *"mix it up a bit so it isnt identical"*, så nästan alla repliker är omformulerade i stället för E:s klipp (*"Hej på dig!"*, *"Kritan busar!"*, *"Ett, två, tre … flyg!"*, *"Nu blir det disco!"*, slutet *"Tack för att du lekte med F!"* och *"Hej då! Vi ses!"* ur planens slut). Bara *"Hmm …"*, *"Vem är det?"*, *"Vad blir det?"*, *"Vilken kloss ska bort?"* är ny (Sanna 2026-11-28); (E) och *"Ko?"* (B) är klipp, eftersom de är lekens fasta frågor. Orden sägs *"F, fff, fjäril!"* (Sannas rad), likadant för fågel och flagga. Nya repliker taggas [happy], inte [excited]. Replikerna i tabellen ovan är den första versionen; filen gäller.
- **F-märket (Olivia):** fem toner med bokstavsnamnet *"Eff"*: *Eff!* (`x-glad`), *Eff-eff!* (`x-halsar`), *Eff! Eff!* (`x-ja`), *Eff-eff.* (`x-nej`), *Eff?* (`x-undrar`). Korta, inget utdraget *"Ffff"*.

### Inspelat 2026-11-28 (Sanna: "Approved, record them")

- **Malin:** ElevenLabs, Malin – Professional Swedish Narration, Eleven v4, stability 0,5, similarity 0,75 (som B–D). En körning med de 56 nya raderna gav två tagningar: `produktion/ljud-original/roster/abc-f-recept-3/tagning-1.mp3` och `tagning-2.mp3` (`lista.txt`, `text.txt`). 1 747 krediter. Delad med `verktyg/dela-tagning.py` till `assets/ljud/roster/alfabet/abc-f-recept-3/`, **tagning 2** utom fyra rader ur tagning 1 där whisper hörde tagning 2 fel: `n-vad-sa-du` (*"fiskar"*), `n-ko-flyga` (*"Korn"*), `n-var-ar-fjarilen` (*"gömmer sig i"*) och `p-flagga` (frågande). Hela tagning 1 delad ligger i `tagning-1/` i samma mapp. Klippen `p-hmm`, `p-vem`, `p-vad-blir` (E) och `p-ko` (B) är kopierade dit, så scenen har en röstmapp.
- **"F, fff, …":** fågel och flagga blev precis *"Eff, fff, fågel!"*. Fjäril fick ett väs för mycket i båda tagningarna; det andra väset och pausen före (0,80–1,35 s) är bortklippt ur tagning 2.
- **F-märket:** Olivia – Bright, Youthful and Engaging, Eleven v3, `[happy] F! ... [warm] F-f! ... [happy] F! F! ... [gently] F-f. ... [curious] F?` (som B). Två tagningar, `olivia-1.mp3` och `olivia-2.mp3`; olivia-1 sa delvis bara väsljud. Klippt ur **olivia-2** efter tonhöjden: `x-glad` 0,10–0,60 (340 → 327 Hz), `x-halsar` 1,58–2,25 (två stavelser, hög), `x-ja` 2,36–2,76 + 3,21–3,64 med 0,12 s emellan, `x-nej` 4,79–5,26 (271 → 178 Hz, faller lågt), `x-undrar` 5,82–6,53 (239 → 364 Hz, stiger).
- Whisper hör alla rader rätt utom de som nämns ovan. Ingen har lyssnat på dem än.

## Regelkoll

- Inga djurnamn (fjärilen, fågeln, kon), inga utdragna ord, ingen *"Lyssna!"*, inget *"Säg du"*, aldrig *"Vad kan det vara?"*.
- *"Vem är det?"* för djuren, *"Vad blir det?"* för flaggan.
- Alla tre orden har f-ljudet, även *fj*. Inget ord där F låter annorlunda.
- Högst två djur samtidigt i berättelsen.
- Inget går genom något: flaggans pinne står på golvet, fjärilen och fågeln landar inte på flaggan utan svävar bredvid den.

### Olivias nya tagning 2026-11-30

`x-halsar`, `x-nej` och `x-undrar` var tysta filer (fel i klippningen 28/11). Ny tagning från Sanna (v4): `olivia-3.mp3`: `x-glad` 0,06–0,75, `x-ja` 3,32–4,55, `x-undrar` 6,68–7,25, `p-f-f-fjaril` 7,50–9,45, `p-f-f-fagel` 9,70–11,56, `p-f-f-flagga` 11,83–13,66 (Olivia i stället för Malin). Den nya tagningens hälsning och nej var mest väsljud, så `x-halsar` (1,58–2,25) och `x-nej` (4,79–5,26) är omklippta ur `olivia-2.mp3`. Ny lokal förhandsvisning renderad 2026-11-30; ljudet höjt till cirka −15 LUFS.

### Feedback 2026-11-30 (åtta punkter från Sanna, 4:37)

- **0:27** Kritan ritar också insidan: kroppen, vecket mellan vingarna och kinderna.
- **0:39** Fjärilens kanter är släta: `cut-slat/` ur `slata-kanter.py` (de vita kritstrecken i vingkanten hade blivit hål). Bara F använder dem; riggens `cut/` är orörd.
- **0:42 och 0:51** Vingslagen är små och lugna (1,1 slag/s), kroppen, blicken och lutningen följer efter i fas. Vingarna går aldrig mer än ca 20° upp (annars stack undervingen ut). Dansen gungar i takt utan snabba slag. Ersätter vingslagen i avsnittet Scenen.
- **0:55** Fjärilens röst är kompisljuden (`effekter/kanslor.md`): hej-babbel, ledsen, ooh, oj-oj, olle-fniss, doktor-hmm, jippi.
- **1:46** Ny fågel: den blå småfågeln (`rekvisita/smafaglar.md`) ritad av 043:s `fagel.js`, 1,5 slag/s, kroppen lyfts av nedslaget, näbben öppnas på pip. `fagel-abc` används inte längre.
- **2:20** Kritan finns i flaggan, på en gul cirkel (`flagga-abc-krita*`), och ritas också av kritan.
- **2:40** Fågeln är vänd mot flaggan: den flyger ut åt vänster medan Malin undrar *"Men vart ska de flyga?"* och kommer in vänd åt höger, på startlinjen innan flaggan ritas. Den vänds aldrig i bild.
- Fjärilens skugga ligger kvar på golvet när den flyger högt, och flaggans skugga under pinnen.

## Danssången 2026-11-30

Discot har sången *Hej Eff* (Sannas tagning ur ElevenLabs Music, `assets/ljud/musik/abc-sang/hej-f.m4a`, 26 s) i stället för `disco-funkig.m4a`. Den spelas hel och oklippt, och dansen följer orden (`SANG` i `index.html`).

- **In i sången:** lekmusiken har tonat ut när Malin säger *"Nu blir det disco!"*, ett skimmer (`glimt-2`) sväller medan kulan kommer ner. Lekslingan går inte om längre (skarven lät grumlig). Klossarna hoppar på *"Fjäril, fågel, flagga"* i den ordningen.
- **Intro (0–4,4 s, utan sång):** ljusen tänds på första slaget, fjärilen hoppar ut och Malin säger *"Titta, fjärilen dansar!"*. Flaggans kloss hoppar upp på fjärilens.
- **Bokstaven dansar (`FDANS`), två långa bilder:** gult på *"Nu kommer Eff"* och *"Hej på dig, Eff"* (F skuttar in, lilla f poppar upp på svaret), och lila från *"Bokstaven Eff"* till slutet. Fler korta klipp blev för flashigt (Sanna 2026-11-30).
- **Discot emellan (8,6–20 s):** närbild på fjärilen på *"vi gungar hit, vi gungar dit"*, klossarna snurrar en i taget och hoppar på första *"hopp"*, fjärilen hoppar in i sin kloss på andra, pyramiden står klar på tredje.
- **Slutet:** i den lila bilden, efter sista tonen: *"Hej då! Vi ses!"*, F svarar jätteglatt *"F! F!"* (`x-hejda`, Olivia v4, ur `olivia-glad-4.mp3` 0,03–0,42 + 0,60–1,12, texten `[cheerful] Eff! Eff!`), båda hoppar på varje F och bilden tonar ut. Ingen musik efter sången.
- Prenumerera-kortet ligger sist sedan 2026-11-30 (`../satt-ihop.sh`).
- Borta ur filmen: Malins två snurr-repliker, *"Nu är vi klara för i dag."*, de tre orden en gång till, märkets *"F! F!"*, *"Tack för att du lekte med F!"* och utrullningen. Filmen är 4:26.

## Genomgång 2026-11-30 (eftermiddag, hela filmen)

- **0:25** *"Vem är det?"* om fjärilen kommer när prickarna ritas (`fragaVid`), inte 6 s tidigare. Svarets tid är oförändrad.
- **0:54** Fjärilen är ledsen tills kritan kommer fram (log mitt i utzoomningen förut).
- **1:24** Kritan hänger högre på sitt korta besök (`KBESOK`): den nuddade kons horn när kon hoppade.
- **2:51** Flaggan far i en båge över fågeln till sin kloss (`paBage`), inte genom den.
- **3:08** Fnisset kommer efter *"Där! Där är fjärilen!"*, inte samtidigt.
- **3:10** Kameran är ute medan fjärilens kloss hoppar till muren och hoppet är lägre (båge 230): klossen klipptes av bildens kant.
- **Ljud:** skimret före discot (`maansken-1`) var en tyst fil, nu `glimt-2`. Flaggans fladder (`fladder-1`/`2`) hördes inte, nu `klad-sus-3` och `prassel-tyg-1`. Fjärilens jubel i discot kommer i hoppet, före *"Titta, fjärilen dansar!"*, och den repliken är 3 dB högre. 15 tysta repliker lyfta 2–6 dB (`LYFT_DB`).

**Gömleken (Sanna 2026-11-30):** kompisens kloss slutar till höger, inte i mitten som i A–E. Tiderna är oförändrade.

### Andra rundan ("try all", Sanna 2026-11-30)

Ersätter det som står ovan om skimret och flaggans ljud.

- **Frågorna** ställs när en tydlig del ritas (`fragaVid`): fjärilen 0:25, fågeln 1:11, flaggan 1:41, kon 2:21. Svarens tider är oförändrade.
- **0:57** kameran går närmare när fjärilen viskar och tillbaka efter nicken.
- **2:15** fjärilen tittar åt vänster och höger när den är ensam; fågeln är borta ca 1 s.
- **3:20–3:34 muren:** F-märket växer och tittar på klossen Malin säger (`A.blick`), också i tänkpausen.
- **3:54 discokulan snurrar** (Sanna: "disco ball should spin"): rutorna ligger på en kodad sfär (`kulaSnurr`), ett varv på 18 slag (10 s). Den platta bilden vrids aldrig.
- **4:20 slutet:** de tre f-klossarna åker upp som en scen och F och f står på dem (`vannerRita`, `vanStart`). Ersätter små vänner vid kanterna, som Sanna inte såg tydligt.
- **Ljud gjorda till filmen:** `disco-skimmer-1` före discot och `flagg-fladder-1` som flaggans läte (ElevenLabs, 84 krediter med två tagningar av varje). Ännu ej lyssnade.

**Slutrendering 2026-11-30:** 1920 × 1080, 30 fps, 7977 bildrutor, 265,9 s, med ljudet lyft till −15 LUFS. `qa-film.sh` utan anmärkning. Den förra (förhandsvisningen 13:35) ligger i `aldre/abc-f-recept-3-202611301429.mp4`.

## Ny mur och disco på instrumentalen 2026-12-06 (som L)

Receptets *Muren, replik för replik* och *Discot på instrumentalen* (förlaga L, godkänd av Sanna 2026-12-06).

- **Muren:** Malin säger *"Fjäril, fågel, flagga."* när muren står (klossarna hoppar på sina ord). Kritan glider in bredvid den tomma platsen uppe till höger (`KVISA` med plats), *"Oj! Vad gör kritan?"*, kritan hoppar till och kons kloss faller, fjärilen blir förvånad, och *"Ha ha! Kritan släppte ner kon!"* (`n-kritan-kon`, ny, Malin v4) medan kritan vickar blygt. `p-entill` och `p-vilken` är borta: bara *"Vilken börjar inte på F?"*, pausen, och F svarar först med ett glatt och förvånat `x-nej` (ny, Olivia v4, `[surprised] Eff-eff!`, den gamla i röstmappens `aldre/`). *"En ko!"* sägs inte längre i muren. Den nya `x-nej` hörs också i del 4.
- **Discot:** `disco-funkig.m4a` i stället för danssången `hej-f-2.m4a` (som ligger kvar), en bild utan klipp, inget gult mellanstycke. Fjärilen hoppar ur sin kloss på första slaget och dansar ett nytt steg per fras (`DANS_STEG`): gung, huk, klapp (vingarna slår ihop på slaget i stället för händer) och upp (båda vingarna högt). Märket hoppar men sjunger inte. Bokstäverna kommer i lila från fjärde frasen och klossarna åker upp på sista slaget (`VAN_T = SANG.sist`). Discot slås på rakt på första slaget och bokstäverna gungar hälften så mycket, som i L.
- **Tom plats i `FDANS`:** `[-1e9, -1e9, …]` i stället för L:s `[-2, -1, …]`, som visade en gul cirkel i ca 1 s medan Malin säger *"Nu blir det disco!"*.

## Engelska (Tiny Crayon TV, 2026-12-06, som L)

`index.html?en` (`render.mjs … --snabb --en` → `abc-f-recept-3-en.mp4`), svenska filmen orörd. Manus i `en/rost.txt` (Shanny, eleven_v4, en fil per replik i `assets/ljud/roster/alfabet/abc-f-recept-3-en/`, 39 nya repliker), de delade raderna ur `abc-en-fast/`, `n-vad-gor-kritan` är L:s fil. Bokstavens toner (`x-*`) är Clara som säger "Eff!" (originalet `produktion/ljud-original/roster/abc-f-en-2026-12-06/clara-f.mp3`, klippt med `klipp-toner.py`).

- **Orden:** **firefly**, **finch**, flag. *Butterfly* och *bird* börjar inte på F. Fjärilen blir en eldfluga (Sanna 2026-12-06): `rekvisita/eldfluga-abc`, ny Flow-bild med Fia som mall, bara i `if (EN)`. Den ligger pixel för pixel som Fia, så riggen, vingslagen, ansiktet och alla platser är oförändrade (`FIA_DELAR` byter bara bilderna). Kritan ritar konturen, kroppen, lyktans ljusa mitt (`fragaVid: 'lykta'`, i stället för prickarna) och ansiktet. Fågeln är samma blå småfågel, kallad *finch*.
- **Replikerna:** "The letter F. · Hi, F! · Do you want to play, F?" · "A firefly! · F, f, firefly! · Yes! Firefly starts with F! · Hello, little firefly!" · "The firefly wants to have a race. · But the firefly is all alone. · Crayon, can you draw a friend for the firefly?" · "What's that, little firefly? · Oh! The friend has to start with F?" · "A cow? · It's a cow! · The cow can't fly! · Cow doesn't start with F. · Bye, cow!" · "A friend that starts with F, please!" · "A finch! · F, f, finch! · Finch starts with F, too! Just like firefly! · Hello, little finch! · Do you want to race the firefly?" · "First the finch! · Now the firefly! · Flap, flap, flap!" · "But where should they fly? · Crayon, draw something to fly to!" · "A flag! · F, f, flag! · Flag starts with F, too!" · "One, two, three... fly! · They both made it!" · "Where's the firefly?" · "Dance, firefly, dance!"
- **Muren:** "Firefly, finch, flag." (klossarna hoppar på 0,05 / 1,31 / 2,29 s; före discot 0,12 / 1,4 / 2,4), "Uh-oh! What's the crayon doing?", "Ha-ha! The crayon dropped the cow!", "Which one doesn't start with F?", Claras `x-nej`, "Cow doesn't start with F.", "Bye, cow!". "They all start with F!"
- **Discot:** instrumentalen som på svenska, samma tider. Hej då-munnen mätt i Claras `x-hejda` (0,13–0,48 och 0,67–1,1 s efter `p-hej-da-slut`).
- **Skenet** (Sanna 2026-12-06, *"add glow to firefly"*): ett mjukt gult sken kring lyktan i kod (`glod()`): ett stort bakom vingarna på väggen, ett mindre under kroppen och en ljus mitt i lyktan, som andas lugnt (0,5 gånger/s, inget blinkar). Också på eldflugan i slutet på klossarna.
- **Förhandsvisning 2026-12-06:** `--snabb --en`, med prenumerera-kortet (`satt-ihop.sh --en`), 4:36. `qa-film.sh` utan anmärkning (−15,1 LUFS, topp −1,6). Whisper `-l en` hör muren rätt ("Firefly! Finch! Flag!", "Uh-oh! What's the crayon doing?", "Ha-ha! The crayon dropped the cow!", "Which one doesn't start with F?", "Cow doesn't start with F!"). Uppladdad som `ABC-f3-en` (granska).
