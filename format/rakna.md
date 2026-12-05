# Räkna – så räknar vi i Lilla Kritan (utkast)

Gemensamma regler för allt där något räknas: serien **Kritans siffror** (en siffra per film, 1–10), shortsen **Hur många?**, nedräkningar och räknestunder i bilderböcker och Kritans bok. Vi räknar upp till 10 (Sanna 2026-12-05). Målet är att räkningen ser ut och låter likadant i varje film, så att barnet känner igen den och kan räkna med.

Första provet är gjort: räkna-shorten **Snögubbens knappar** (`produktion/youtube/shorts/rakna/01-snogubbens-knappar/`, 5/12). Det Sanna bestämde under provet står i avsnittet *Räkna i en berättelse* nedan och gäller före resten av filen där de krockar. Delarna om femramen, prickarna och fingrarna är fortfarande oprovade startvärden.

## Räkna i en berättelse (Snögubbens knappar, 2026-12-05)

Sanna: *"current räkna is too boring, we need to rethink it"*. Räkningen händer **inne i en liten berättelse** i Kritans bok (`format/kritans-bok.md`), med en figur som vill något, i stället för på en tom scen. Mallen är scenen i `produktion/youtube/shorts/rakna/01-snogubbens-knappar/scen/` (`rader.mjs` + `scen.js`, bokmotorn i `produktion/three-rum/popupbok/uppslag.js`).

**Formen**

- **Liggande 16:9**, inte en stående Short (*"should not be short standing up format"*). Ca 100 s.
- **Ett tal som tema**, som kommer igen flera gånger (*"a theme of a number, such as 5, and then 5 can repeat"*). I provet räknades fem tre gånger: knapparna som kritan ritar, knappen som sätts tillbaka, och fem fåglar.
- **Räkningarna är olika händelser**, aldrig samma räkning tre gånger: 1. saker **kommer** (kritan ritar dem en i taget); 2. något **händer** (en knapp ploppar av), Malin frågar *"Hur många knappar nu?"*, gisspaus 4 s, och vi räknar om; 3. saken **hämtas** och sätts tillbaka (*"Fem! Fem knappar!"*); 4. **en annan sak** med samma tal (*"Titta! Fåglar!"* … *"Fem fåglar!"*).

**Introt: prata med djuret först** (Sanna: *"hej kaninen, har du gjort en snögubbe. vad fin. vad sa du ska du sätta på knappar nu. ja bra idé"*):
*"Hej kaninen!"* (djuret vinkar och svarar) → *"Har du gjort en snögubbe?"* (visar, ett stolt skutt) → *"Vad fin!"* → problemet (*"Oj! Snögubben har inga knappar."*) → djuret pratar, *"Vad sa du?"* → *"Ska du sätta på knappar nu?"* → *"Ja, bra idé!"* → **fråga djuret om antalet före räkningen**: *"Hur många knappar ska snögubben få?"* (djuret funderar: mmm), och räkningen blir svaret.

**Räknaren i hörnet** (*"bigger number stickers, maybe one number changing on counting locked in top corner"*): **ett** stort klistermärke uppe till vänster, i 1920 × 1080 mitt i (185, 170), 230 px. Siffran byts på varje räkneord och slås upp igen på svaret (*"Fem knappar!"*). Inget märke mellan räkningarna och inget i gisspausen. Den ersätter små märken vid varje sak. Koden: `RAKNARE`, `serie()` och `marke()` i `scen.js`, `verktyg/klistermarke.js` (siffrorna 1–5 och 7 finns, 4 och 5 syns i den godkända räknaren).

**Sakerna som räknas**

- **Tydliga mot bakgrunden.** Svarta knappar mot den vita snögubben (*"stones should be black"*). Fem vita snöflingor på en snöig gran provades och togs bort: *"snowflakes are not very clear, lets skip it"*. Välj saker med stark kontrast mot det de ligger på.
- **Sitter still när de räknas.** Fåglarna landar på trädets grenar och räknas där de sitter, de svävar inte i luften (*"maybe birds sitting in tree and not fly in spot"*). Var och en hoppar och piper på sitt ord.
- **Närbild när de räknas** (*"zoom in more on birds"*): kameran går in på saken som räknas, ut igen efteråt.
- **En i taget.** Nästa sak syns inte förrän den förra är räknad. Tre flingor i luften när Malin säger *"Ett"* går inte att räkna med.
- **Inget flyger genom något annat.** Saker som kommer in gör det från sin egen sida och i olika höjd, så att de inte korsar varandra, en stam eller en annan sak. En 2D-sak vänder sig aldrig: den sitter åt det håll den kom ifrån.
- **Det som letas efter ligger en bit bort** från figuren (*"place stone further away for better composition"*): figuren till vänster, saken till höger, och figuren går dit.

**Bild och ljud**

- **Närbilder i introt**: klipp mellan helbild, snögubben och kaninen. 25 s i samma helbild blev stillastående.
- **Uppslaget lever**: lätt snöfall över hela bilden (*"add light falling snow"*) och fler träd i bakgrunden (*"more green trees to bg"*), ute vid sidorna, aldrig bakom figurerna.
- **Djurets ljud ett i taget** (*"lots of overlapping bunny sound effects"*): aldrig två ovanpå varandra och aldrig under Malin. Kaninens filer (`kanin-ny`) låter ca 1,3 s, så nästa ljud eller replik kommer tidigast 1,4 s efter.
- **Hej då till alla som är med** (*"hej då bunny and birds too"*): *"Hej då, snögubben!"*, *"Hej då, kaninen! Hej då, fåglarna!"*, alla i samma bild, djuret svarar hej.
- **Nya repliker en fil i taget** med `verktyg/eleven-repliker.py` (v4, grannarnas text som sammanhang). När en tagning delades med `dela-tagning.py` klipptes tre av åtta repliker fel och fick göras för hand.

**Kontroll**: `qa-film.sh`, whisper på hela filmen (alla repliker i ordning), täta bilder (6/s) där saker landar, flyger in eller tas upp, och en lista över djurets ljud mot Malins repliker (inga överlapp).

## Kritans siffror och *Hur många?* (utkast, inte provat)

Resten av filen är det första utkastet för serien med en siffra per film. Talen är startvärden som justeras efter ett prov.

## Vad barnet ska lära sig

| Steg | Vad det betyder | Hur det syns hos oss |
|---|---|---|
| Ramsan | Orden i rätt ordning | Malin räknar alltid likadant, i samma tempo |
| Ett ord per sak | Varje sak räknas en gång | Saken hoppar till och lyser exakt på sitt ord |
| Sista ordet är svaret | "… sju. Sju äpplen!" | Varje räkning slutar med antalet och saken |
| Allt går att räkna | Saker, hopp, klapp, ljud | Ibland räknas hopp eller tutningar i stället för saker |
| Ordningen spelar ingen roll | Man kan börja var som helst | Vi räknar alltid från vänster ändå, så att barnet hänger med. Ordningen varieras först när barnet kan talet |

Det viktigaste är steg 3. En räkning utan antalet på slutet är bara en ramsa.

## Ordningen: sak – prickar – siffra

Varje tal visas i tre steg, alltid i den här ordningen. Siffran kommer **sist** och står bredvid sakerna och prickarna, aldrig ensam.

1. **Sakerna.** Kritan ritar sakerna en i taget, eller så kommer de in en i taget. Sedan räknar Malin dem: *"Ett, två, tre … sju. Sju äpplen!"*
2. **Prickarna.** Lika många prickar läggs i femramen bredvid, en per ord, i samma ordning som sakerna. Malin räknar igen, lite fortare: *"Fem … och två till. Sju!"*
3. **Siffran.** Kritan ritar siffran, och den blir ett klistermärke (skillen `klistermarken`) som slås upp på ordet: *"Och så här ser sju ut. Sju!"*

**Slutbilden** har alla tre bredvid varandra: sakerna, prickarna och siffran. Malin räknar en tredje gång och sakerna hoppar på orden. Bilden står kvar ca 2 s och kan användas som miniatyr.

I **Hur många?** gäller samma ordning, men siffran visas bara i svaret: sakerna, frågan, pausen, svaret och sist siffran som klistermärke.

## Raderna och femramen

### Sakerna

- **1–5:** en rad från vänster till höger, jämnt utspridd och centrerad.
- **6–10:** en hel rad med fem överst. Resten läggs på raden under, med start från **vänster**, rakt under de första. Sju är alltså fem uppe och två nere till vänster, aldrig utspridda.
- Alla saker i ett tal är **samma sak** och **lika stora**, och de är vända åt samma håll. De överlappar aldrig.
- Varje sak är en vanlig, känd sak med enkel form (äpple, boll, stjärna, ballong). Det är aldrig en figur, eftersom ett avsnitt har högst 3 figurer (`regler.md`).
- Startvärden i 1920 × 1080: sakerna är ca 200 px med 60 px mellan, så att en rad med fem blir ca 1240 px. Med två rader ligger mittlinjerna ca 250 px isär. Allt ryms i helbild (`bildutsnitt.md`) med luft till kanterna.

### Femramen (prickarna)

- **Två rader med fem rundade rutor**, ritade med krita i en ljus ton med vit kant (`verktyg/kant.js`).
- **1–5:** bara den övre raden visas. **6–10:** den undre raden glider fram när talet går över fem, alltså när den sjätte pricken ska läggas.
- Prickarna är fyllda cirklar i avsnittets färg, en per ruta, och läggs från vänster till höger, uppe först.
- Femramen är alltid likadan, i alla avsnitt och shorts. Då blir "fem och två till" en form som barnet känner igen utan att räkna.

### Siffran

- Ett klistermärke enligt skillen `klistermarken` (`verktyg/klistermarke.js`), till höger om prickarna.
- **10** är ett märke med båda siffrorna, inte två märken.

## Tempot

| Vad | Tid |
|---|---|
| Mellan räkneorden, första räkningen | 1,0 s |
| Mellan räkneorden, andra och tredje räkningen | 0,8 s (aldrig under 0,7 s) |
| Extra paus efter "fem" (6–10) | 0,3 s, så att femgruppen hörs |
| Paus efter sista räkneordet, före antalet | 0,4 s |
| Paus mellan Malins repliker | 0,6 s (Malins röst saktas aldrig ner, pauserna läggs mellan) |
| Gisspaus i *Hur många?* | 4 s för 1–5, 5 s för 6–10 |

- **Saken på ordet.** Saken hoppar och lyser med toppen precis på räkneordet. Sätt starten ca 0,1 s före ordet. Orden tidsätts med whisper ur tagningen och läggs i `ORD`, som i Godnattsagan (`shorts.md`). Tiderna räknas aldrig ut för hand.
- **Rörelsen först.** En sak landar eller läggs till, och Malin säger talet 0,4–0,8 s in (minnet *Malin efter handlingen*).
- **Tre gånger per tal:** sakerna, prickarna och slutbilden. Samma ord varje gång, så att barnet kan räkna med andra gången.
- Rörelserna är lugna: ett litet hopp och ett kort sken, inga stora studsar och inga ljusstrålar.

## Malins fasta repliker

Repliken är densamma i varje film, och bara talet och saken byts. Malin spelas in med ElevenLabs v4 och får en känslotagg per replik: `[happy]`, `[curious]` och `[warm]`, aldrig `[excited]`, `[softly]` eller `[gently]`. Hela räkningen spelas in i en tagning och delas vid pauserna (`verktyg/dela-tagning.py`).

Talen skrivs med bokstäver i manus: *sju*, inte *7*.

| När | Replik | Tagg |
|---|---|---|
| Start | *Nu räknar vi!* | `[happy]` |
| Räkneramsan | *Ett, två, tre, fyra, fem … sex, sju.* | `[warm]` |
| Antalet | *Sju äpplen!* | `[happy]` |
| Före prickarna | *Och prickarna?* | `[curious]` |
| Prickarna, 6–10 | *Fem … och två till. Sju!* | `[happy]` |
| Prickarna, 1–5 | *Ett, två, tre. Tre!* | `[happy]` |
| Siffran | *Och så här ser sju ut. Sju!* | `[warm]` |
| Slutbilden | *Räkna med! Ett, två … sju. Sju äpplen!* | `[warm]` |
| En till | *Och en till …* (paus) *Åtta!* | `[curious]`, sedan `[happy]` |
| Frågan (*Hur många?*) | *Hur många äpplen?* (gisspaus) | `[curious]` |
| Svaret | *Sju! Sju äpplen!* | `[happy]` |
| Nedräkningen | *Tio, nio, åtta … ett. Noll! Inga bubblor kvar.* (sedan något glatt) | `[warm]`, slutet `[happy]` |

**Ramsan heter "ett, två, tre"**, så som man räknar på svenska. Antalet följer saken: *ett äpple*, *en boll*. 049 räknar *"En, två, tre"* och rättas bara om det avsnittet görs om.

**Aldrig:**
- utdragna ord: *"Sjuuu!"*, *"Treee!"* (minnet *Inga utdragna ord*);
- *"Säg du"*, *"Lyssna!"*, *"Kan du …?"* och *"Vad kan det vara?"*;
- tomma berömord som *"Bra räknat!"*. Malin upprepar svaret glatt i stället: *"Ja! Sju!"*;
- djurnamn. Djur räknas som det de är: *"Tre kaniner!"*.

## Fingrarna (förslag, inte provat)

Att räkna på fingrarna hjälper små barn. Vi har inga böjda kodarmar (minnena *Inga böjda armar* och *Armar i en bit*), så fingrarna visas som ett eget klistermärke med en hand som kritan ritar, ett finger i taget, bredvid femramen. Malin säger *"Räkna på fingrarna!"*. Det här behöver ett prov och Sannas godkännande innan det används.

## Till de vuxna

YouTube-beskrivningen för räknefilmer får en rad före prenumerera-raden: *"Räkna med ditt barn på fingrarna!"* Barn under två år lär sig nästan bara när en vuxen tittar med dem. Skriv "små barn", aldrig "bebisar".

## Det som saknas innan första filmen

- `verktyg/klistermarke.js` har siffrorna 1–5 och 7 (`MARKE_SIFFROR`). 6, 8, 9 och 10 behöver ritas som banor i samma 100 × 140-ruta, och 10 behöver ett bredare märke.
- Femramen finns inte i kod än. Den ska bli delad kod i `verktyg/`, så att den ser likadan ut överallt.
- Tempot är provat i Snögubbens knappar (räkneorden 1,0–1,2 s isär, gisspaus 4 s). Sak – prickar – siffra är inte provat.

## Checklista

- [ ] Sak, prickar och siffra kommer i den ordningen, och siffran är aldrig ensam.
- [ ] 6–10 ligger som fem uppe och resten nere till vänster, både saker och prickar.
- [ ] Varje räkning slutar med antalet och saken: *"Sju äpplen!"*
- [ ] Saken hoppar på sitt ord (whisper-tider), och toppen ligger på ordet.
- [ ] Tempot följer tabellen, med en extra paus efter fem.
- [ ] Malins repliker kommer ur tabellen, med taggar, hela tagningar och inga utdragna ord.
- [ ] Varje tal räknas tre gånger.
- [ ] Inget går genom något: saker som läggs i rad krockar inte (`qa-film.sh`).
- [ ] Berättelse: 16:9, ett tal som tema, olika händelser, introt pratar med djuret och frågar om antalet.
- [ ] En räknare i hörnet, siffran byts på varje ord.
- [ ] Sakerna syns tydligt, sitter still, kommer en i taget och räknas i närbild.
- [ ] Djurets ljud ett i taget, aldrig under Malin. Hej då till alla som är med.
