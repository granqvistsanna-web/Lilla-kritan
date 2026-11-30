# Kritans ABC F – recept 3: Fjärilen vill flyga ikapp

Påbörjad 2026-11-28 efter `format/abc-recept-3-kompisen-vill.md`. Scenen byggs av E (`../abc-e-recept-3/index.html`, med E:s riktning). **Status: replikerna godkända och inspelade 2026-11-28 (se Röster). Scenen byggd 2026-11-28 (`index.html`), förhandsvisning `--snabb`; väntar på Sannas granskning.**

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
| 7 Leken | Som E: tre bildklossar, gömleken, muren med kon som den udda | Nu leker vi! · Titta noga. · Var är fjärilen? · Där är den! · Titta! En till. · Fjäril! · Fågel! · Flagga! · Ko? · Vilken ska bort? · Vilken börjar inte på F? *(paus)* · En ko! · Ko börjar inte på F. · Hej då, kon! | `x-nej` |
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

### Feedback 2026-11-30 (åtta punkter från Sanna, 4:37)

- **0:27** Kritan ritar också insidan: kroppen, vecket mellan vingarna och kinderna.
- **0:39** Fjärilens kanter är släta: `cut-slat/` ur `slata-kanter.py` (de vita kritstrecken i vingkanten hade blivit hål). Bara F använder dem; riggens `cut/` är orörd.
- **0:42 och 0:51** Vingslagen är små och lugna (1,1 slag/s), kroppen, blicken och lutningen följer efter i fas. Vingarna går aldrig mer än ca 20° upp (annars stack undervingen ut). Dansen gungar i takt utan snabba slag. Ersätter vingslagen i avsnittet Scenen.
- **0:55** Fjärilens röst är kompisljuden (`effekter/kanslor.md`): hej-babbel, ledsen, ooh, oj-oj, olle-fniss, doktor-hmm, jippi.
- **1:46** Ny fågel: den blå småfågeln (`rekvisita/smafaglar.md`) ritad av 043:s `fagel.js`, 1,5 slag/s, kroppen lyfts av nedslaget, näbben öppnas på pip. `fagel-abc` används inte längre.
- **2:20** Kritan finns i flaggan, på en gul cirkel (`flagga-abc-krita*`), och ritas också av kritan.
- **2:40** Fågeln är vänd mot flaggan: den flyger ut åt vänster medan Malin undrar *"Men vart ska de flyga?"* och kommer in vänd åt höger, på startlinjen innan flaggan ritas. Den vänds aldrig i bild.
- Fjärilens skugga ligger kvar på golvet när den flyger högt, och flaggans skugga under pinnen.

**Gömleken (Sanna 2026-11-30):** kompisens kloss slutar till höger, inte i mitten som i A–E. Tiderna är oförändrade.
