# Avsnitt 125 – Älgen dukar till fika

Piloten i **Kritans matte** ([`format/kritans-matte.md`](../../format/kritans-matte.md)), frågan *"Räcker det?"* (ett till ett). Älgen dukar till fika åt räven, grisen och sig själv och hämtar tre gånger: för få tallrikar, lagom många muggar och en bulle för mycket. Den sista bullen får en liten fågel. Ingen bok, ingen sång.

Idé: Sanna 2026-12-26 (*"very simple math … concept ett till ett also"*, *"need to include learning clear like counting, but also charm and fun"*, *"use another animal maybe fox + pig"*, *"all animals same size"*, och till sist *"Write the fika script"*). Handlingen, raderna och påhitten är Claudes förslag.

**Skissen:** rad två i [`oversikt.jpg`](../../produktion/kritans-matte/skiss/oversikt.jpg) visar filmens tre bilder: från sidan, uppifrån med två tallrikar och uppifrån när allt är dukat.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-26 (*"Approve, build stills"*). Förslagen under *Öppet* gäller tills Sanna säger annat | den här filen, [`rost.txt`](rost.txt) |
| 2 · Stillbilder | ✅ godkända av Sanna 2026-12-26 (*"Approve, build animatic"*). Tolv bilder i fframes. I bilden sitter två muggar på hornen och en på huvudet. Fågeln har ingen ledsen min än, den lutar bara | [stillbilder.jpg](stillbilder.jpg), `fframes/` (`bash fframes/prov.sh`) |
| 3 · Animatik | ✅ godkänd av Sanna 2026-12-26 (*"Approve, queue the voice"*): hela filmen i tid (4:04), utan röst, replikerna som textremsa, ljud ur ljudbanken och `gissa-glad-plockig` lågt. Slagets namn och tiden står uppe till höger. **Rättad igen samma kväll efter Claudes granskning** (Sanna: *"fix all"*), 4:10. **Rättad 2026-12-27 efter Sannas fyra kommentarer** (bära tallrikarna, lågt bord och underlägg i en färg, muggarna på hornen, ätandet), nu 4:14. Se *Animatiken* nedan | [film/animatik.mp4](film/animatik.mp4), [animatik-slag.jpg](animatik-slag.jpg), `fframes/` (`bash fframes/animatik.sh`, stillbilder ur slagen `bash fframes/prov.sh`) |
| 4 · Röst | 🟡 **inspelad 2026-12-28** (Sanna 2026-12-26: *"Approve, queue the voice"*): en tagning, 44 rader, delad vid pauserna och ligger i filmen. Räkneorden är röstbankens. **Sanna lyssnar:** maskinen hör rad 30 (*"En liten fågel!"*) som ”Det är en liten fågel” och rad 06 (*"Tre djur!"*) som ”Tringa djur!”. Omtagningar kräver ett nytt ja | [`rost.txt`](rost.txt), `assets/ljud/roster/algen-dukar-till-fika/` |
| 5 · Filmen | 🟡 **förhandsvisning med Malins röst 2026-12-28** (4:07, halv storlek), på kortet `125` under *Att granska*. **Väntar på Sannas granskning.** Se *Filmen* nedan | `film/algen-dukar-till-fika-snabb.mp4`, `fframes/` (`bash fframes/film.sh`) |

## Kort

| | |
|---|---|
| **Titel** | Älgen dukar till fika |
| **Figurer (max 3)** | älgen (värden), räven, grisen. Den lilla fågeln är en sak, se *Öppet* |
| **Platser (max 2)** | ett rum: solgul vägg, benvitt golv, ett lågt träbord på golvet |
| **Nya saker** | inga nya bilder. Underläggen, det låga bordet och fågelns lilla plats ritas i kod |
| **Kärna** | Tre djur ska fika. Räcker det till alla? |
| **Barnet övar på** | ett till ett (en till var och en), räkna till tre och fyra, *lika många* |
| **Känslan** | fågeln blir lite ledsen, sedan glad |
| **Mat, fordon, djur** | mat (bullar) och djur (fågeln) |

## Meningen som bär filmen

*"Tre djur. Två tallrikar. Räcker det?"* och svaret *"En till var och en!"*

Varje varv har samma tre steg i bilden uppifrån: sakerna räknas, kritan drar ett streck från varje sak till sitt djur, och den som blev utan syns på att strecket saknas.

| Varv | Älgen hämtar | Svaret | Påhittet |
|---|---|---|---|
| 1 Tallrikarna | två | **för få:** *"Nej! Det räcker inte."* | Älgen räknade gästerna och glömde sig själv |
| 2 Muggarna | tre | **lagom:** *"Ja! En till var och en!"* | Muggarna hänger på hornen |
| 3 Bullarna | fyra | **en över:** *"Och en över!"* | Älgen tänker äta den sista, och då landar fågeln |

Vändningen knyter ihop det: i första varvet fanns det ett djur utan sak, i sista en sak utan djur. Fågeln får bullen, och då är det lika många igen.

## Figurer och bilder

| Roll | Vad |
|---|---|
| Älgen | riggen `algen-ella` (fframes, `kritan::ella`). Bär saker framför magen med en klöv på var sida, som i ABC väska B |
| Räven, grisen | v2-riggarna `raven-rut` och `grisen-greta` (`produktion/fframes-bok/figurer/`). Samma kroppshöjd som älgen, mätt från fötterna till hjässan |
| Fågeln | den röda småfågeln (`kritan::fagel`, kroppen ur `rekvisita/smafaglar`), liten, från sidan. Landar, hänger med huvudet, flyger ner, pickar |
| Sakerna | `tallrik`, `muggen`, `kanelbulle` (sägs *bulle*) ur `rekvisita/`. Bullarna kommer in på en fjärde tallrik som fat |
| Underläggen | rundade rutor i kod, **alla i samma turkos `#5DB8AC`** (Sanna 2026-12-27), på ett lågt träbord (`#F0CB95`). Fågelns är mindre, i samma färg, och kritan ritar det |
| Brickorna | djurets ansikte i en rund bricka ovanför sitt underlägg, bara i bilden uppifrån |
| Siffrorna | två klistermärken uppe till vänster, det övre för dem som fikar och det undre för sakerna (skillen `klistermarken`). I gisspausen är det undre vänt, med ett frågetecken |

**Från sidan:** räven står till vänster, grisen i mitten och älgens plats är till höger. Älgen springer ut och in till höger. Det låga bordet står på golvet framför dem, sett lite uppifrån, med underläggen på. Fötterna syns alltid ovanför bordets bakkant.

**Uppifrån:** bordsskivan i samma trä som från sidan. Underläggen ligger på rad i samma ordning som djuren står: räven, grisen, älgen. Saker som inte är utdelade ligger på en rad nedanför.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Taggen gäller hela repliken. Räkneorden i kursiv fetstil (***Ett. Två.***) är de färdiga filerna ur röstbanken, se *Rösten*.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Gul vägg, det låga bordet på golvet. Älgen springer in från höger, bromsar och vinkar | [happy] Hej, älgen! |
| `a2` | Räven och grisen kommer in från vänster med var sitt lilla hopp. Rävens ljud, grisens nöff | [happy] Hej, räven! Hej, grisen! |
| `a3` | Älgen ser på det tomma bordet och blir jätteglad | [happy] Nu blir det fika! · [warm] Älgen ska duka. |
| `a4` | Djuren hoppar på sitt ord, från vänster: räven, grisen, älgen. Siffran slås upp i hörnet, 1, 2, 3, och sitter kvar | [curious] Hur många ska fika? · ***Ett. Två. Tre.*** · [happy] Tre djur! |
| **1 Tallrikarna** `1a` | Älgen nickar mot räven, nickar mot grisen, får en klurig min och springer ut åt höger | [curious] Vad hämtar älgen? |
| `1b` | Räven och grisen ser efter älgen. Det skramlar och klirrar utanför bild, och de hoppar till | |
| `1c`–`1d` | Älgen kommer gående med **två** tallrikar i en stapel framför magen, en klöv på var sida, ända fram till sin plats. **Närbild** på tallrikarna | [happy] Tallrikar! |
| `1e` | Älgen ställer ner stapeln på bordet och skjuter iväg en tallrik i taget till var sitt underlägg, *klink*, *klink*. Räven och grisen blir glada. Älgen står mallig och nöjd, **2,5 s utan ord** | [warm] En tallrik till räven. En tallrik till grisen. |
| `1q` | **Klipp till bilden uppifrån.** Tre underlägg, tre brickor, två tallrikar. Älgens underlägg är tomt, med en svag siluett av en tallrik. Det undre märket är vänt. **Gisspaus 3 s** | [curious] Tre djur. Räcker tallrikarna? |
| `1r` | Tallrikarna hoppar på sitt ord och märket slås upp: 2. Kritan drar ett streck från rävens tallrik till räven och från grisens till grisen. Älgens bricka vickar, utan streck | ***Ett. Två.*** · [thoughtful] Två tallrikar. · [playful] Nej! Det räcker inte. |
| `1x` | Från sidan, **halvnära på grisen, älgen och det tomma underlägget**: älgen ser ner på det, blir förvånad, ser upp i kameran och fnissar. Grisen ser också ner på det och gör stora ögon | [surprised] Oj! Älgen har ingen tallrik. · [playful] Älgen glömde sig själv! |
| `1y` | Älgen springer ut, ett klirr, och kommer gående tillbaka med en tallrik framför magen. *Klink* på sitt underlägg | [happy] En tallrik till! |
| `1z` | Uppifrån: kritan drar det tredje strecket. Märket med 2 vänds bort och 3 slås upp, bredvid djurens 3 | [happy] Tre djur. Tre tallrikar. · [happy] Lika många! |
| `1f` | Från sidan: älgens glada dans | |
| **2 Muggarna** `2a` | Älgen nickar mot räven, mot grisen, ser ner på sig själv och nickar en tredje gång. Springer ut | [playful] Räven, grisen … och älgen! · [curious] Vad hämtar älgen nu? |
| `2b` | Skrammel, tre små *klink* utanför bild | |
| `2c`–`2d` | Älgen kommer in sakta och rak i ryggen: **tre muggar sitter upp och ner på hornens spetsar** och klingar för varje steg. **Närbild** på hornen | [surprised] Muggar! På hornen! |
| `2e` | **Halvnära.** Älgen bugar djupt. Muggarna hoppar av sin spets, en i taget, vänder sig rätt i en båge och landar på bordet mellan grisen och älgen och ställer sig på rad, *klink, klink, klink*. Grisen hoppar | |
| `2q` | **Uppifrån.** Tallrikarna ligger kvar på sina underlägg. Muggarna står på rad nedanför. Märket är vänt. **Gisspaus 3 s** | [curious] Räcker muggarna? |
| `2r` | Muggarna hoppar på sitt ord, märket slås upp: 3. Kritan drar ett streck från varje mugg till sitt underlägg, och muggen glider längs strecket till sin plats | ***Ett. Två. Tre.*** · [happy] Tre muggar! · [happy] Ja! En till var och en! |
| `2f` | Älgens glada dans. Räven och grisen hoppar med | |
| **3 Bullarna** `3a` | Älgen sniffar i luften, blundar, blir jätteglad och springer ut | [curious] Mmm. Vad luktar så gott? |
| `3b` | Räven och grisen sniffar också. Ett skrammel utanför bild | |
| `3c`–`3d` | Älgen kommer in med ett fat bullar framför magen, en klöv på var sida. Räven och grisen sträcker på sig. **Närbild** på fatet | [happy] Bullar! |
| `3q` | **Uppifrån.** Fatet med **fyra** bullar på rad ligger nedanför underläggen. Märket är vänt. **Gisspaus 4 s** | [curious] Räcker bullarna? |
| `3r` | Bullarna hoppar på sitt ord, märket slås upp: 4. Kritan drar tre streck och tre bullar glider till var sin tallrik. Den fjärde ligger kvar på fatet och vickar, utan streck | ***Ett. Två. Tre. Fyra.*** · [happy] Fyra bullar! · [happy] Ja! En till var och en! · [surprised] Och en över! |
| **Vändningen** `v1` | Från sidan, **halvnära** (grisen, älgen, fatet, platsen till höger). Älgen ser på den sista bullen på fatet, ser in i kameran, och bullen hoppar upp i klövarna. Älgen lyfter den mot munnen och gapar … | [playful] Vem ska ha den sista bullen? |
| `v2` | *Pip.* En liten fågel landar på älgens horn. Älgen stannar mitt i gapet, ser uppåt och sänker bullen | [surprised] En liten fågel! |
| `v3` | **Närbild på fågeln på hornet och älgen med bullen i klövarna:** fågeln ser på bullen och hänger med huvudet. Älgen ser på bullen och på fågeln | [warm] Fågeln har ingen bulle. · [warm] Fågeln blir lite ledsen. |
| `v4` | Halvnära. Älgen ser på bullen, ser på fågeln och blir glad. Älgen böjer sig och lägger bullen på bordet bredvid sitt underlägg, och fågeln flyger ner till den | [happy] Älgen ger bullen till fågeln. |
| `v5` | Bullen ligger direkt på bordet och fågeln står bakom den, utan plats. Kritan kommer in och ritar ett litet underlägg under bullen, och det fylls i med turkost. **Närbild på fågeln vid sin plats:** den hoppar till av glädje | [warm] Kritan ritar en plats till fågeln. · [happy] Tack, kritan! |
| `v6` | **Uppifrån.** Fyra underlägg, fyra brickor, fyra bullar. Kritan drar det fjärde strecket. Det övre märket byts från 3 till 4, bredvid bullarnas 4 | [happy] Fyra bullar. Fyra som fikar. · [happy] Lika många! |
| `v7` | Från sidan: alla äter. De håller bullen i klövarna, gapar, tar en tugga och tuggar med stängda ögon; det blir bett i bullen och några smulor. **Närbild på älgen**, en tugga till. **Närbild på fågeln**, som pickar hack i sin bulle | [happy] Mums! |
| **Arket** `s1` | Kameran glider upp till benvitt papper. Tre märken faller in i ordning, med siffran under: tre tallrikar, tre muggar, fyra bullar. Märkena studsar på sina ord | [happy] En gång till! · [warm] Tre tallrikar. Tre muggar. Fyra bullar. |
| `s2` | **Gisspaus 2,5 s.** Bullarnas märke studsar | [curious] Var är det fyra? · [happy] Där! Fyra bullar. |
| **Hej då** `h1` | Tillbaka till fikat. Alla tre vinkar, fågeln sitter på älgens horn och hoppar till på sitt hej då | [warm] Hej då, älgen! · [happy] Hej då, räven och grisen! · [happy] Hej då, lilla fågeln! |

Uppskattad längd ca 3:40 före prenumerera-kortet och outrot: öppning 25 s, varv 1 ca 55 s, varv 2 och 3 ca 35 s var, vändningen 40 s, arket 22 s, hej då 8 s. Tiderna räknas om ur rösten.

## Animatiken

Byggd 2026-12-26 i `fframes/src/main.rs`. Granskad i bilder ur filmen (var fjärde sekund och 6 bilder/s kring sex rörelser): 7 320 bildrutor, 244,0 s, ingen shadervarning i renderloggen. Ingen har lyssnat på ljudet; medelnivån är låg (−39,5 dB, topp −11,4 dB), så musiken kan vara för svag. `qa-film.sh` är inte körd på animatiken. Slagen och deras längder står i `SLAG`, replikernas tider i `TEXT` och ljuden i `LJUDEN`; `cargo run --release -- slag` skriver ut när varje slag börjar. Tiderna är uppskattade (0,6 s + 0,07 s per tecken per replik) och räknas om ur rösten.

Det som skiljer sig från uppslagen ovan, eller som bestämdes först i bygget (punkterna om duken, `BAR`, muggarna och `v7` är ändrade 2026-12-27, se *Rättat 2026-12-27* sist i listan):

- **Längden är 4:10**, inte 3:40 (4:04 före granskningen): varv 1 blev 67 s, varv 2 46 s, varv 3 37 s och vändningen 48 s. Den kortas först när rösten finns och tiderna räknas om.
- **`a2`: grisen kommer in före räven.** Båda kommer från vänster, och då går ingen genom den andra.
- **`1e`, `1y`: tallrikarna sjunker ner på duken bredvid älgen och glider längs duken** till sin plats. De flyger aldrig framför någons kropp. Älgen delar alltså ut dem som kort, den går inte runt med dem.
- **När älgen bär något högt i handen stannar den 330 px till höger om sin plats** (`BAR`, i `1c`–`1e`, `1y`, `2c`–`2e`, `3c`–`3d`), så att saken inte hamnar framför grisen, och kliver sedan fram till sin plats (`1e`, `1y`) eller står där efter klippet.
- **`2c`: älgen går in rakt framifrån** (inte vänd i färdriktningen), så att muggarna sitter still på hornen. Två muggar på hornen och en på huvudet, som i stillbilderna. I `2e` bugar älgen tydligt (trycker ihop sig 15 % och ser ner) och muggarna följer med hornen ner.
- **`2e`: muggarna ställer sig på rad längst fram på duken mellan grisen och älgen.** Alla tre glider ut över vänster hornspets och faller i luckan mellan grisens och älgens tassar. Uppifrån står de under var sitt underlägg.
- **`3r`: bullen glider först till sin tallrik, sedan drar kritan strecket** från bullen till djurets bricka (som tallrikarna i varv 1). Muggarna i `2r` får strecket först och glider längs det.
- **Fatet står längst fram på duken mellan grisen och älgen** från `v1` (i stillbilderna stod det till höger om älgen), framför raden med underlägg, där det som inte är utdelat står. Det står kvar tomt till slutet, också i `v6` uppifrån. Fågelns plats ligger till höger om älgens underlägg, så att ordningen från sidan är densamma som uppifrån: bullen på underlägget och fågeln bakom, som djuren bakom sina.
- **`v3`: fågeln lutar sig fram, kisar och får ett ledset ögonbryn** (ritat i filmens egen kod ovanpå `kritan::fagel`, som inte har några miner). Den är ledsen tills älgen ler mot den i `v4`.
- **`v1`–`v4`: älgen håller den sista bullen i klövarna** (som när djuren äter i `v7`): bullen hoppar upp från fatet i `v1`, älgen har den vid munnen när fågeln landar, och i `v4` böjer den sig och lägger bullen på duken till höger om sig.
- **`v7`: bullen hoppar upp från tallriken och djuren håller den med båda klövarna framför magen** (riggens pose `magen`, klövarna på var sin sida om bullen), lyfter den till munnen för två bett och tuggar (`mumsa`). Bullen ligger framför klövarna, inte mellan klöven och kroppen som i ABC väska B.
- **`s1`: arket glider ner över bilden** på 0,8 s i stället för att kameran glider upp.
- **Ljuden** är förslagen ur tabellen *Ljuden*, lagda på sina slag men inte provlyssnade ett och ett. Älgen har ljuden ur ABC väska B (`ooh`, `fniss`, `bett-saftigt`, `mmm`; se rättningen nedan om `gasp` och `fniss`) och alla som går har steg (`steg-1`–`4`). Musiken ligger på 0,2 och effekterna är höjda 1,6 gånger, mot nivåerna i ABC väska B.
- **Rättat 2026-12-26 kväll** (Sanna: *"Fix the rough spots"*): bugningen, fågelns min, klövarna om bullen, älgens ljud och ljudnivån. Bilder: [animatik-rattat.jpg](animatik-rattat.jpg). Omrenderad samma kväll (7 320 bildrutor, 244,0 s, ingen shadervarning; medelnivå −32,7 dB, topp −5,6 dB) och uppladdad på feedbacksidan. Den förra ligger i `film/aldre/`. Ingen har lyssnat på ljudet.
- **Rättat igen 2026-12-26 kväll efter Claudes granskning** (Sanna: *"fix all"*). Bilder ur den nya filmen: [animatik-rattat-2.jpg](animatik-rattat-2.jpg). Sanna har inte sett den här versionen.
  - **Vändningen närmare.** `v1`, `v2`, `v4` och början av `v5` är halvnära (`NARA`: grisen, älgen, fatet och fågelns plats; räven är utanför bild). `v3` är en tvåbild på fågeln på hornet och älgen med bullen. `v5` och `v7` slutar i närbild på fågeln vid sin plats (`FNARA`). Älgen håller bullen i klövarna från `v1` till `v4` och lägger den själv på duken; förut åkte bullen i en båge av sig själv.
  - **Älgen står till höger när den bär** (`BAR`, se ovan). Förut täckte tallrikarna, muggarna och fatet grisens ansikte.
  - **`2e` långsammare och närmare:** halvnära, en mugg i taget med 1,3–1,4 s mellan, ett *klink* per mugg när den landar, och bugningen hålls tills sista muggen står. Bara grisen jublar efteråt (räven är utanför bild).
  - **Hörnsiffran räknar med** uppifrån: frågetecknet står tills första räkneordet, sedan `1`, `2`, `3` (`4`), ett märke per ord. Varje tal sitter kvar tills nästa har landat ovanpå.
  - **Blickar och närbilder:** i `a3` ser räven och grisen på älgen och ner på duken, i `1x` syns det tomma blå underlägget och grisen reagerar också, i `3a` följer de älgen med blicken. `1d`, `2d` och `3d` är flyttade så att grisen inte sticker in i kanten.
  - **Mindre:** fågelns underlägg är turkost, sakerna hoppar större i bilden uppifrån (`ORD`), varv 1 uppifrån är 12 % större, muggmärket på arket är ljusblått, det tomma fatet står kvar i `v6`, fågeln hoppar till på sitt hej då i `h1`.
  - **Ljud:** `gasp-1/2` i ljudbanken är ett klick och sedan tystnad, så älgen har inget flämt (ett riktigt kostar ElevenLabs-kredit, Sannas beslut). `fniss-1`–`3` är platshållare; älgen fnissar med `fniss-6` (`1x`) och `fniss-8` (`v4`). `ooh` sänkt till 0,18 och kapat till 0,9 s, `mums-1` struken (tre läten låg på varandra i `v7`), `mmm-3` höjd till 0,6. `python3 fframes/ljudkrock.py` skriver ut djurljud som krockar med varandra eller med en replik (uppskattad längd); den är tom nu.
  - **Ny replik:** *"Hej då, lilla fågeln!"* (rad 44), i textremsan i `h1` och i inspelningskön. Godkänd: Sanna 27/12: *"Keep the line"*.
  - **Kontrollerat:** stillbilder och täta bilder (6/s) kring tallrikarna i `1e`/`1y`, muggarna i `2e`, bullen i `v1` och `v4`, fågelns flykt och räkningen i `1r` och `3r`: inget går genom något. Omrenderad: 7 500 bildrutor, 250,0 s, ingen shadervarning. `qa-film.sh`: alla rader tomma (−30,2 LUFS, topp −5,5 dBFS, line boil median 1,4 px/s). Den förra versionen ligger i `film/aldre/animatik-fore-granskning.mp4`. Uppladdad på feedbacksidan under Att granska (19:37).
  - **Inte gjort:** ingen har lyssnat på ljudet. Filmen blev 6 s längre, inte kortare. Muggarna är fortfarande korallröda mot dukens korallränder (de står nu i en egen rad, men färgen är densamma). Från sidan står fatet längst fram mellan grisen och älgen, uppifrån mitt under raden.
- **Rättat 2026-12-27 efter Sannas fyra kommentarer på animatiken.** Repliker och röstfiler är orörda, bara tiderna i textremsan är flyttade. Filmen är 253,9 s (förut 250,0).
  - **0:34 *"walk and carry plates beter"*:** älgen bär stapeln framför magen med en klöv på var sida, stegen följer sträckan så att fötterna inte glider, och den går ända fram till sin plats (`1c`), ställer ner stapeln och skjuter ut tallrikarna (`1e`). Samma gång och grepp i `1y` och med fatet i `3c`–`3d`. `BAR` (nu 400 px till höger, så att muggarna faller fritt mellan armarna) används bara i `2c`–`2e`.
  - **0:44 *"make underlägg for plates same color and set on low table"*:** duken är borta. Alla underlägg har samma turkos (`UNDERLAGG`) och ligger på ett lågt träbord (`bordet`) framför djuren. Bilden uppifrån visar samma bordsskiva.
  - **1:49 *"improve positions of muggar på hornen"*:** en mugg sitter upp och ner som en mössa på var och en av tre hornspetsar (`HORN`), ingen täcker ansiktet. Handtagen hänger inte på hornen: spetsarna är bredare än hålet i handtaget. I `2e` lyfts de rakt upp, vänder sig rätt i luften och landar i luckan mellan grisen och älgen.
  - **3:42 *"improve eating animaiton"*:** `ater`: djuret ser på bullen, lyfter den till munnen, gapar, biter och tuggar med stängda ögon. Bullen får riktiga bett och smulor. Fågeln pickar med stilla ben och gör tre hack. Samma runda gap i `v1`–`v2`.
  - **Kontrollerat:** bilder ur koden (6/s) kring varje ändring och bilder ur den färdiga filmen: inget går genom något. Omrenderad: 7 617 bildrutor, 253,9 s, ingen shadervarning, `ljudkrock.py` tom, `qa-film.sh` tom på alla rader (−30,2 LUFS, topp −5,5 dBFS, line boil median 1,5 px/s). Uppladdad på feedbacksidan under Att granska (15:45). Den förra filmen ligger i `film/aldre/animatik-fore-bordet.mp4`. Ingen har lyssnat på ljudet.

## Filmen

Byggd 2026-12-28 ur den godkända animatiken, samma kod (`fframes/src/main.rs`). Ingen människa har lyssnat på den än.

- **Tiderna följer rösten.** Slagen är omräknade efter röstfilernas längd: 4:07 (animatiken 4:14). Rösten är inte klippt och tempot är orört. Gisspauserna är kvar: 3 s, bullarna 4 s, arket 2,5 s.
- **Räkneorden** kommer med 1 s mellan i varv 1 och 0,9 s i varv 2 och 3. Hoppen, siffran i hörnet och märkena på arket landar på Malins ord.
- **`v5`:** *"Kritan ritar en plats till fågeln"* sägs medan kritan ritar.
- **Älgens egna ljud** ur `verktyg/algljud.json`, sju i filmen, ca 2 dB under Malins vanliga nivå och aldrig under en replik: `ooo` när den ser bordet (`a3`), `hmm` när den blir klurig (`1a`), `hihi` när den ser upp (`1x`), `mums` åt den sista bullen (`v1`), `oj` när fågeln landar (`v2`), `aha` när den kommer på att ge bort bullen (`v4`) och `mums` i närbilden (`v7`). De ersätter `ooh`, `fniss` och `mmm`. Sanna har lyssnat på ljuden för sig och tycker att de låter bra (28/12, via huvudsessionen), men inte i filmen.
- **Musiken** räcker hela filmen (252,6 s), så den loopas inte.
- **Textremsan** och slagets namn är borta. `animatik.sh` är spärrad så att den godkända `film/animatik.mp4` inte skrivs över; `film.sh` gör filmen.
- **Kontrollerat:** `ljudkrock.py` tom, `qa-film.sh` utan anmärkningar (−20,7 LUFS, omastrad). Täta bilder (6/s) från 0:34 till 0:50 och 0:56 till 3:45, början (2/s) och slutet (4/s): inget går genom något. `kolla-rutor.py`: 58 korta följder, alla är vanlig rörelse.
- **Kvar till slutfilmen:** full storlek, prenumerera-kortet och mastringen (se *Ljudnivån*).

## Räkningen i filmen

| Var | Vad räknas | Ord | Varför här |
|---|---|---|---|
| `a4` | djuren | ett, två, tre | första räkningen, den som resten jämförs med |
| `1r` | tallrikarna | ett, två | älgen har just delat ut dem, och en plats är tom |
| `2r` | muggarna | ett, två, tre | de har just glidit av hornen |
| `3r` | bullarna | ett, två, tre, fyra | fatet har just kommit in |

Fyra räkningar på tretton ord, ingen längre än fyra ord och alltid av något nytt. Efter `1y` och i `v6` sägs bara antalet (*"Tre tallrikar."*, *"Fyra bullar."*), eftersom barnet just har sett vad som kom till.

## Rösten

- **44 rader** i [`rost.txt`](rost.txt), en hel tagning med v4 som delas vid pauserna. Rad 44 (*"Hej då, lilla fågeln!"*) lades till efter granskningen den 26/12, så att fågeln också får sitt hej då.
- **Räkneorden spelas inte in:** `02-ett`, `03-tva`, `04-tre` och `05-fyra` i `assets/ljud/roster/rakna-snogubbens-knappar/`, som i [rakna.md](../../format/rakna.md). Ett ord i sekunden första gången, 0,8 s sedan.
- **Två rader används två gånger:** *"Lika många!"* (`1z`, `v6`) och *"Ja! En till var och en!"* (`2r`, `3r`). De är seriens fasta repliker och kan användas i nästa film.
- Inga djurnamn, inget *du* om djuren, inga repliker som hejar på medan något händer.

## Ljuden

Förslag ur ljudbanken (`assets/ljud/effekter/`, alla finns där), inget är provlyssnat mot bilden.

| När | Ljud |
|---|---|
| Älgen letar utanför bild | `skrammel-1`, `skrammel-2`, `glas-klirr-1` |
| Tallrik och mugg landar | `mugg-klink` |
| Bullarna luktar | `nos-1`, `mmm-1` (som i ABC väska B) |
| Räven | `rav-gullig`, `rav-fniss` |
| Grisen | `noff-glad`, `noff-titta`, `noff-mums` |
| Fågeln | `fagel-pip` när den landar, `fagel-ledsen` i närbilden |
| Alla äter | `bett-saftigt` och `mmm` (älgen), `noff-mums` (grisen) |
| Kritan | `krita-ritar` |

Älgens egna ljud tas ur ABC väska B. Musik: `gissa-glad-plockig` lågt under hela filmen, ingen ny musik.

## Reglerna i bygget

- **Uppifrån kommer alltid efter ett klipp**, och kameran står still under frågan och svaret.
- **Det undre märket är vänt i gisspausen.** Annars står svaret i hörnet.
- **Strecken** ritas med `kritan-ritar`, ett i taget, från saken till djurets bricka. Den som blev utan får inget streck och vickar i stället.
- **Inget går genom något:** tallrikarna landar ovanpå underläggen, muggarna sitter utanpå hornens spetsar och lyfts rakt upp från dem, bullarna glider ovanpå bordet. Fågeln landar på hornets översida.
- **Armarna är raka.** När djuren bär eller äter kommer armarna in från sidorna framför magen och klövarna ligger på sakens kant, som i ABC väska B.
- **Fågeln flyger i en båge**, den vänds inte runt.
- **Högst två vid samma fat:** alla har eget underlägg och egen tallrik.
- Raka klipp, närbilder på saken och på ansiktet. Line boil 2,5 px delat med zoomen.

## Öppet (väntar på Sanna)

1. **Fågeln.** Den gör mer än en statist brukar: landar, blir ledsen, flyger ner och äter. Är det för mycket bredvid tre figurer? Annars kan grisen få den sista bullen, men då försvinner *"lika många"* i slutet.
2. **Vem blir utan i första varvet?** Här är det älgen själv, och det blir ett skämt. Ska det i stället vara grisen, med en ledsen stund redan där?
3. **Räkneorden:** de färdiga filerna (förslaget, som i `rakna.md`), eller nya i samma tagning som resten så att rösten låter likadan? *Kön den 28/12 går på förslaget: räkneorden spelas inte in. Sanna har inte svarat på frågan.*
4. **Två märken i hörnet** (de som fikar, sakerna). Räcker det med ett?
5. **Längden.** Ca 3:40 med tre varv. Varv 1 är längst, eftersom älgen hämtar två gånger.
6. **Lilla röda bilen** är inte gömd i filmen. Ska den stå bakom bordet?
7. **Titeln:** *Älgen dukar till fika*.

## Ljudnivån (förslag 27/12)

**Orsak:** inget spår är fel. Animatiken (−30,2 LUFS, topp −5,5 dBFS) saknar Malin och är inte mastrad. Musiken (−20,1 LUFS × `MUSIK` 0,2 = ca −34) är golvet (median korttid i filmen −33,7) och effekterna lyfter helheten till −30. Färdiga filmer mastras till −14 i slutsteget (109: −15,0). Förhandsvisningar utan mastring: 133 −28,7, 114 utan röst −32,8.

**Förslag:**
- Behåll `MUSIK` 0.2 och `FX` 1.6.
- När rösten läggs in i `fframes/src/main.rs`: vol **0.74** per replik, utan `FX` (motsvarar 2,5 i `ljud::las` för monofiler). Lyssna sedan.
- Mastra slutfilmen med `avsnitt/114-kaninens-dag/satt-ihop.sh` (−14 LUFS, −1,5 dBTP). Lyft inte animatiken (+16 dB skulle trycka topparna hårt i begränsaren).
- Sidofynd: musikfilen är 252,6 s och filmen 253,9 s. Loopa den som i 133, annars saknas musik sista 1,3 s.
