# Räkna – så räknar vi i Lilla Kritan (utkast)

Gemensamma regler för allt där något räknas: serien **Kritans siffror** (en siffra per film, 1–10), shortsen **Hur många?**, nedräkningar och räknestunder i bilderböcker och Kritans bok. Vi räknar upp till 10 (Sanna 2026-12-05). Målet är att räkningen ser ut och låter likadant i varje film, så att barnet känner igen den och kan räkna med.

Utkast: inget prov är gjort än. Talen nedan är startvärden som justeras efter första provet.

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

- `verktyg/klistermarke.js` har bara siffrorna 1–3 (`MARKE_SIFFROR`). Siffrorna 4–10 behöver ritas som banor i samma 100 × 140-ruta, och 10 behöver ett bredare märke.
- Femramen finns inte i kod än. Den ska bli delad kod i `verktyg/`, så att den ser likadan ut överallt.
- Inget prov av tempot är gjort. Gör ett kort prov med 7 och lyssna innan serien spelas in.

## Checklista

- [ ] Sak, prickar och siffra kommer i den ordningen, och siffran är aldrig ensam.
- [ ] 6–10 ligger som fem uppe och resten nere till vänster, både saker och prickar.
- [ ] Varje räkning slutar med antalet och saken: *"Sju äpplen!"*
- [ ] Saken hoppar på sitt ord (whisper-tider), och toppen ligger på ordet.
- [ ] Tempot följer tabellen, med en extra paus efter fem.
- [ ] Malins repliker kommer ur tabellen, med taggar, hela tagningar och inga utdragna ord.
- [ ] Varje tal räknas tre gånger.
- [ ] Inget går genom något: saker som läggs i rad krockar inte (`qa-film.sh`).
