# Räkna – så räknar vi i Lilla Kritan (utkast)

Gemensamma regler för allt där något räknas: serien **Kritans siffror** (en siffra per film, 1–10), shortsen **Hur många?**, nedräkningar och räknestunder i bilderböcker och Kritans bok. Vi räknar upp till 10 (Sanna 2026-12-05). Målet är att räkningen ser ut och låter likadant i varje film, så att barnet känner igen den och kan räkna med.

Första provet är gjort: räknefilmen **Snögubbens knappar** (`produktion/youtube/shorts/rakna/01-snogubbens-knappar/`, 5/12, talet fem). Det Sanna bestämde under provet står i avsnittet *Räkna i en berättelse* nedan och gäller före resten av filen där de krockar. Delarna om femramen, prickarna och fingrarna är fortfarande oprovade startvärden.

Talen ett till fyra är planerade i samma form (`produktion/youtube/shorts/rakna/plan-tal-1-4.md`, förslag 5/12), se *Serien* nedan.

## Berättelsen först (Sanna 2026-12-06)

Sanna: *"videos with too much focus on counting my child loose interest, i think the counting need to be woven in with the kritans bok"*. Det här gäller före allt annat i filen:

- **Räkningen vävs in i en riktig berättelse**, med ett problem som inte handlar om att räkna (en fågel som är ensam och har ont i halsen). Räkningen är en del av handlingen, inte handlingen.
- **En räkning ord för ord per film**, högst två. Andra gånger talet kommer sägs det i förbifarten: saker kommer en i taget (*"En till!"*) och antalet sägs en gång (*"Fem fåglar!"*). Inga gisspauser och omräkningar i rad.
- Räknaren i hörnet bara under räkningen ord för ord.
- Vill vi räkna mer kan det bli en **egen ramsa**, eller en befintlig sång med räkning (ingen ny musik): en egen text, aldrig en känd ramsa med nya ord.
- Stommen och serien nedan (omgång 4 och planen för 02–05) är för räknetunga och görs om efter omgång 5 av Snögubbens knappar (manus.md).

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

**Omgång 4 (5/12 natt)**: Sanna valde sju av åtta idéer efter förhandsvisningen (*"1–6 and 8"*; handen med fingrar valdes bort). Förhandsvisningen med dem väntar på hennes ja.

- **Sakerna i närbild när de kommer.** Kameran glider in när kritan kommer, och raden med saker fyller ca 60 % av bildens höjd. Ingen figur i den bilden: en figur som tittar in blir en halv figur i kanten. Gnistorna mäts mot sakens storlek i bild.
- **Långsam omräkning.** Efter gisspausen räknas det ett ord i sekunden, med ett räkneord per fil (*"Ett." "Två." "Tre." "Fyra."*), sedan antalet och saken. En ramsa i en enda tagning gick för fort.
- **Klipp till närbilden på frågan.** *"Hur många knappar nu?"* kommer efter ett klipp, kameran glider inte under frågan.
- **Den andra saken gissas också.** *"Titta! Fåglar!"*, *"Hur många fåglar?"*, gisspaus 4 s utan räknare, sedan räkningen. Klipp dit i stället för att glida (glidningen skar figurens huvud).
- ***"Och en till …"*** När figuren är tillbaka med saken slår räknaren upp talet före (4). Malin säger *"Och en till …"* medan figuren sträcker fram saken, och den sätts dit när repliken är slut. Sedan talet (5) på *"Fem!"*.
- **Händelsen i närbild, och alla reagerar.** Saken vickar först lite. Klipp till närbilden när det händer. Klipp tillbaka till en bild där både figuren och den andra (snögubben) reagerar, med 1 s utan ord före *"Hoppsan!"*.
- **Ekot.** Före hej då händer samma sak en gång till, men nu håller det: knappen vickar … och sitter kvar.
- **Kortare intro.** Djuret pratar en gång. Första räkningen börjar ca 29 s in.

**Kontroll**: `qa-film.sh`, whisper på hela filmen (alla repliker i ordning), täta bilder (6/s) där saker landar, flyger in eller tas upp, och en lista över djurets ljud mot Malins repliker (inga överlapp).

### Stommen

Raderna i 01 (`scen/rader.mjs`) är stommen för nästa film. Det som byts är talet, sakerna, problemet och händelsen.

| Del | Rader i 01 | Vad som händer | Tid i 01 |
|---|---|---|---|
| Boken öppnas | `oppna` | pärmen slås upp, korten reser sig, kameran glider in | 2,6 s |
| Prata med djuret | `hej`, `gjort`, `fin`, `inga`, `prat`, `bra` | hej → vad djuret gör → problemet → *"Vad sa du?"* → *"Ja, bra idé!"*, med närbilder | 23 s |
| Fråga om antalet | `hurmanga` | *"Hur många … ska … få?"*, djuret funderar, kritan kommer in | 3,6 s |
| Räkning 1: sakerna kommer | `rita`, `fem` | närbild, en sak i taget, räknaren, sedan antalet och saken | 10 s |
| Händelsen | `hopp`, `hoppsan` | något händer med **en** av sakerna, i närbild. Reaktion, 1 s utan ord, sedan säger Malin vad som hände | 9,4 s |
| Räkning 2: hur många nu? | `gissa`, `fyra` | klipp till närbilden, frågan, gisspaus 4 s, ett ord i sekunden | 12 s |
| Räkning 3: tillbaka till talet | `var`, `dar`, `fem2` | saken syns en bit bort, figuren hämtar den, *"Och en till …"*, talet, klapp | 18,4 s |
| Räkning 4: en annan sak | `faglar` | klipp, *"Titta! …"*, *"Hur många …?"*, gisspaus 4 s, räkning i närbild | 17,1 s |
| Ekot | `igen` | händelsen en gång till, men nu håller det | 3,3 s |
| Hej då | `hejda`, `stang` | alla i bild, hej då till var och en, boken stängs | 11 s |

### Talet styr (förslag 5/12, inte provat)

- **Längden följer talet.** Ett räkneord tar ca 1 s och varje film har tre–fyra räkningar. Räkna med ca 75 s för ett, 90 s för två, 100 s för tre, 105 s för fyra och 110 s för fem. Den riktiga längden räknas ur raderna.
- **Låga tal räknas fler gånger.** I ett och två är varje räkning kort, så filmen får en räkning till (två blad, två hopp, två ankungar) i stället för längre pauser.
- **Också det som inte är saker kan räknas**: hopp, pip, plask. Ett hopp per räkneord.
- **Talet ett:** när den enda saken försvinner blir svaret *"Inget. Inget löv."*, och räknaren visar ingenting. Välj **ett-ord** (ett löv, ett ägg, ett äpple, ett ekollon), så att räkneordet och antalet är samma ord: *"Ett. Ett löv!"*
- ***"Och en till …"*** följer saken: *"Och ett till …"* för ett blad.
- **Händelsen är en ny sort i varje film**, som problemen i bilderböckerna (minnet *Leta, inte göra*): ploppar av (01), blåser bort, flyter iväg, kläcks, ges bort. Räkning 3 kan då vara att saken hämtas, att kritan ritar en ny eller att sakerna blir något annat med samma tal (tre ägg blir tre fåglar).
- **Den andra saken visar själv vilka som är räknade** när det går: fåglarna hoppar, granarna skakar av sig snön och blir gröna.
- **Varje årstid sitt djur** (minnet *Vinter = kaninen*): räven på hösten, grodan på sommaren, musen på våren, kaninen på vintern. Uppslaget lånas från årstidens bokavsnitt (062–065), som 01 lånar 064.

### Rösterna

- **Räkneorden är samma filer i alla filmer**: `02-ett` … `06-fem` i `assets/ljud/roster/rakna-snogubbens-knappar/`. Nya räkneord (sex till tio) spelas in en fil per ord, när de behövs.
- Också *"Vad sa du?"* (19), *"Ja, bra idé!"* (21), *"Där är den!"* (13), *"Och en till …"* (27), *"Titta! Fåglar!"* (22) och *"Hur många fåglar?"* (26) kan användas igen. Peka på filerna där de ligger, flytta dem inte.
- Det som är nytt per film är ca 12–16 repliker: hej, problemet, frågorna om antalet, antalet och saken (*"Fyra morötter!"*), händelsen och hej då.

### Serien

| Nr | Tal | Film | Årstid, figur | Status |
|---|---|---|---|---|
| 01 | fem | Snögubbens knappar | vinter, kaninen | omgång 5 (berättelsen först) byggd 6/12 |
| 02 | fyra | Fyra morötter | vinter, kaninen | manus i formen *berättelsen först* godkänt 6/12, rösten inspelad (väntar på lyssning): `produktion/youtube/shorts/rakna/02-fyra-morotter/manus.md` |
| – | ett | Ett löv | höst, räven | plan i den gamla, räknetunga formen (5/12). Görs om |
| – | två | Två blad | sommar, grodan | plan i den gamla formen (5/12). Görs om |
| – | tre | Tre ägg | vår, musen | plan i den gamla formen (5/12). Görs om |

Filmerna numreras i den ordning de görs.

Sex till tio är inte planerade. De behöver siffrorna 6, 8, 9 och 10 som klistermärken och nya räkneord.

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

- `verktyg/klistermarke.js` har siffrorna 1–5 och 7 (`MARKE_SIFFROR`). 4, 5 och 7 står som inte godkända än i koden. 6, 8, 9 och 10 behöver ritas som banor i samma 100 × 140-ruta, och 10 behöver ett bredare märke.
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
- [ ] Händelsen är en annan sort än i de förra filmerna, sker i närbild och får en reaktion.
- [ ] Omräkningen går ett ord i sekunden, med samma räkneordsfiler som i 01.
- [ ] Båda gisspauserna är 4 s, utan räknare, efter ett klipp.
- [ ] Ekot före hej då: samma sak händer igen, men nu håller det.
- [ ] Talet ett (förslag): ett-ord, och *"Inget …"* när saken är borta.
