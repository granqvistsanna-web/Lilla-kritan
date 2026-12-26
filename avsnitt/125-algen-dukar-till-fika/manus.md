# Avsnitt 125 – Älgen dukar till fika

Piloten i **Kritans matte** ([`format/kritans-matte.md`](../../format/kritans-matte.md)), frågan *"Räcker det?"* (ett till ett). Älgen dukar till fika åt räven, grisen och sig själv och hämtar tre gånger: för få tallrikar, lagom många muggar och en bulle för mycket. Den sista bullen får en liten fågel. Ingen bok, ingen sång.

Idé: Sanna 2026-12-26 (*"very simple math … concept ett till ett also"*, *"need to include learning clear like counting, but also charm and fun"*, *"use another animal maybe fox + pig"*, *"all animals same size"*, och till sist *"Write the fika script"*). Handlingen, raderna och påhitten är Claudes förslag.

**Skissen:** rad två i [`oversikt.jpg`](../../produktion/kritans-matte/skiss/oversikt.jpg) visar filmens tre bilder: från sidan, uppifrån med två tallrikar och uppifrån när allt är dukat.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-26 (*"Approve, build stills"*). Förslagen under *Öppet* gäller tills Sanna säger annat | den här filen, [`rost.txt`](rost.txt) |
| 2 · Stillbilder | ✅ godkända av Sanna 2026-12-26 (*"Approve, build animatic"*). Tolv bilder i fframes. I bilden sitter två muggar på hornen och en på huvudet. Fågeln har ingen ledsen min än, den lutar bara | [stillbilder.jpg](stillbilder.jpg), `fframes/` (`bash fframes/prov.sh`) |
| 3 · Animatik | ✅ godkänd av Sanna 2026-12-26 (*"Approve, queue the voice"*): hela filmen i tid (4:04), utan röst, replikerna som textremsa, ljud ur ljudbanken och `gissa-glad-plockig` lågt. Slagets namn och tiden står uppe till höger. Se *Animatiken* nedan | [film/animatik.mp4](film/animatik.mp4), [animatik-slag.jpg](animatik-slag.jpg), `fframes/` (`bash fframes/animatik.sh`, stillbilder ur slagen `bash fframes/prov.sh`) |
| 4 · Röst | i inspelningskön till 28/12 (Sanna 2026-12-26: *"Approve, queue the voice"*): en tagning, 43 rader, 1 308 tecken, sist i kön. Räkneorden tas ur röstbanken. Inget inspelat, ingen kredit använd. Omtagningar kräver ett nytt ja | [`rost.txt`](rost.txt), `produktion/youtube/inspelning-2026-12-28/alla.py` → `produktion/ljud-original/roster/algen-dukar-till-fika/tagning-1.mp3`, delas till `assets/ljud/roster/algen-dukar-till-fika/` |
| 5 · Filmen | – (fframes) | – |

## Kort

| | |
|---|---|
| **Titel** | Älgen dukar till fika |
| **Figurer (max 3)** | älgen (värden), räven, grisen. Den lilla fågeln är en sak, se *Öppet* |
| **Platser (max 2)** | ett rum: solgul vägg, benvitt golv, en randig duk på golvet |
| **Nya saker** | inga nya bilder. Underläggen, duken och fågelns lilla plats ritas i kod |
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
| Älgen | riggen `algen-ella` (fframes, `kritan::ella`). Bär saker högt i handen, armen bakom kroppen |
| Räven, grisen | v2-riggarna `raven-rut` och `grisen-greta` (`produktion/fframes-bok/figurer/`). Samma kroppshöjd som älgen, mätt från fötterna till hjässan |
| Fågeln | den röda småfågeln (`kritan::fagel`, kroppen ur `rekvisita/smafaglar`), liten, från sidan. Landar, hänger med huvudet, flyger ner, pickar |
| Sakerna | `tallrik`, `muggen`, `kanelbulle` (sägs *bulle*) ur `rekvisita/`. Bullarna kommer in på en fjärde tallrik som fat |
| Underläggen | rundade rutor i kod, en färg per djur: räven grön `#9CCB8E`, grisen lila `#C9B6EC`, älgen blå `#8CB7E0`. Fågelns är litet och gult, och kritan ritar det |
| Brickorna | djurets ansikte i en rund bricka ovanför sitt underlägg, bara i bilden uppifrån |
| Siffrorna | två klistermärken uppe till vänster, det övre för dem som fikar och det undre för sakerna (skillen `klistermarken`). I gisspausen är det undre vänt, med ett frågetecken |

**Från sidan:** räven står till vänster, grisen i mitten och älgens plats är till höger. Älgen springer ut och in till höger. Duken är en randig oval på golvet under dem, med underläggen på. Fötterna syns alltid.

**Uppifrån:** en ljus ton av väggens gula med svaga ränder. Underläggen ligger på rad i samma ordning som djuren står: räven, grisen, älgen. Saker som inte är utdelade ligger på en rad nedanför.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Taggen gäller hela repliken. Räkneorden i kursiv fetstil (***Ett. Två.***) är de färdiga filerna ur röstbanken, se *Rösten*.

| Del | Bild | Malin |
|---|---|---|
| **Öppning** `a1` | Gul vägg, duken på golvet. Älgen springer in från höger, bromsar och vinkar | [happy] Hej, älgen! |
| `a2` | Räven och grisen kommer in från vänster med var sitt lilla hopp. Rävens ljud, grisens nöff | [happy] Hej, räven! Hej, grisen! |
| `a3` | Älgen ser på den tomma duken och blir jätteglad | [happy] Nu blir det fika! · [warm] Älgen ska duka. |
| `a4` | Djuren hoppar på sitt ord, från vänster: räven, grisen, älgen. Siffran slås upp i hörnet, 1, 2, 3, och sitter kvar | [curious] Hur många ska fika? · ***Ett. Två. Tre.*** · [happy] Tre djur! |
| **1 Tallrikarna** `1a` | Älgen nickar mot räven, nickar mot grisen, får en klurig min och springer ut åt höger | [curious] Vad hämtar älgen? |
| `1b` | Räven och grisen ser efter älgen. Det skramlar och klirrar utanför bild, och de hoppar till | |
| `1c`–`1d` | Älgen springer in med **två** tallrikar i en stapel högt i handen, bromsar, stapeln svajar. **Närbild** på tallrikarna | [happy] Tallrikar! |
| `1e` | Tallrikarna landar på var sitt underlägg, *klink*, *klink*. Räven och grisen blir glada. Älgen står mallig och nöjd, **2,5 s utan ord** | [warm] En tallrik till räven. En tallrik till grisen. |
| `1q` | **Klipp till bilden uppifrån.** Tre underlägg, tre brickor, två tallrikar. Älgens underlägg är tomt, med en svag siluett av en tallrik. Det undre märket är vänt. **Gisspaus 3 s** | [curious] Tre djur. Räcker tallrikarna? |
| `1r` | Tallrikarna hoppar på sitt ord och märket slås upp: 2. Kritan drar ett streck från rävens tallrik till räven och från grisens till grisen. Älgens bricka vickar, utan streck | ***Ett. Två.*** · [thoughtful] Två tallrikar. · [playful] Nej! Det räcker inte. |
| `1x` | Från sidan, **närbild på älgen**: ser ner på sitt tomma underlägg, blir förvånad, ser upp i kameran och fnissar | [surprised] Oj! Älgen har ingen tallrik. · [playful] Älgen glömde sig själv! |
| `1y` | Älgen springer ut, ett klirr, och är tillbaka direkt med en tallrik. *Klink* på det blå underlägget | [happy] En tallrik till! |
| `1z` | Uppifrån: kritan drar det tredje strecket. Märket med 2 vänds bort och 3 slås upp, bredvid djurens 3 | [happy] Tre djur. Tre tallrikar. · [happy] Lika många! |
| `1f` | Från sidan: älgens glada dans | |
| **2 Muggarna** `2a` | Älgen nickar mot räven, mot grisen, ser ner på sig själv och nickar en tredje gång. Springer ut | [playful] Räven, grisen … och älgen! · [curious] Vad hämtar älgen nu? |
| `2b` | Skrammel, tre små *klink* utanför bild | |
| `2c`–`2d` | Älgen kommer in sakta och rak i ryggen: **tre muggar hänger på hornen** och klingar för varje steg. **Närbild** på hornen | [surprised] Muggar! På hornen! |
| `2e` | Älgen bugar djupt. Muggarna glider av hornen en i taget och ställer sig på rad på duken, *klink, klink, klink*. Räven och grisen hoppar | |
| `2q` | **Uppifrån.** Tallrikarna ligger kvar på sina underlägg. Muggarna står på rad nedanför. Märket är vänt. **Gisspaus 3 s** | [curious] Räcker muggarna? |
| `2r` | Muggarna hoppar på sitt ord, märket slås upp: 3. Kritan drar ett streck från varje mugg till sitt underlägg, och muggen glider längs strecket till sin plats | ***Ett. Två. Tre.*** · [happy] Tre muggar! · [happy] Ja! En till var och en! |
| `2f` | Älgens glada dans. Räven och grisen hoppar med | |
| **3 Bullarna** `3a` | Älgen sniffar i luften, blundar, blir jätteglad och springer ut | [curious] Mmm. Vad luktar så gott? |
| `3b` | Räven och grisen sniffar också. Ett skrammel utanför bild | |
| `3c`–`3d` | Älgen kommer in med ett fat bullar högt i handen. Räven och grisen sträcker på sig. **Närbild** på fatet | [happy] Bullar! |
| `3q` | **Uppifrån.** Fatet med **fyra** bullar på rad ligger nedanför underläggen. Märket är vänt. **Gisspaus 4 s** | [curious] Räcker bullarna? |
| `3r` | Bullarna hoppar på sitt ord, märket slås upp: 4. Kritan drar tre streck och tre bullar glider till var sin tallrik. Den fjärde ligger kvar på fatet och vickar, utan streck | ***Ett. Två. Tre. Fyra.*** · [happy] Fyra bullar! · [happy] Ja! En till var och en! · [surprised] Och en över! |
| **Vändningen** `v1` | Från sidan. Älgen ser på den sista bullen, ser in i kameran, lutar sig fram och gapar … | [playful] Vem ska ha den sista bullen? |
| `v2` | *Pip.* En liten fågel landar på älgens horn. Älgen stannar mitt i gapet och ser uppåt | [surprised] En liten fågel! |
| `v3` | **Närbild på fågeln:** den ser på bullen och hänger med huvudet. 2–3 s | [warm] Fågeln har ingen bulle. · [warm] Fågeln blir lite ledsen. |
| `v4` | Älgen ser på bullen, ser på fågeln och blir glad. Fågeln flyger ner på duken, bredvid älgens underlägg. Bullen läggs framför den | [happy] Älgen ger bullen till fågeln. |
| `v5` | Fågeln står direkt på duken, utan plats. Kritan kommer in och ritar ett litet underlägg under fågeln, och det fylls i med gult | [warm] Kritan ritar en plats till fågeln. · [happy] Tack, kritan! |
| `v6` | **Uppifrån.** Fyra underlägg, fyra brickor, fyra bullar. Kritan drar det fjärde strecket. Det övre märket byts från 3 till 4, bredvid bullarnas 4 | [happy] Fyra bullar. Fyra som fikar. · [happy] Lika många! |
| `v7` | Från sidan: alla äter. **Närbild på älgen**, en tugga, älgen tuggar och blundar. Fågeln pickar på sin bulle | [happy] Mums! |
| **Arket** `s1` | Kameran glider upp till benvitt papper. Tre märken faller in i ordning, med siffran under: tre tallrikar, tre muggar, fyra bullar. Märkena studsar på sina ord | [happy] En gång till! · [warm] Tre tallrikar. Tre muggar. Fyra bullar. |
| `s2` | **Gisspaus 2,5 s.** Bullarnas märke studsar | [curious] Var är det fyra? · [happy] Där! Fyra bullar. |
| **Hej då** `h1` | Tillbaka till fikat. Alla tre vinkar, fågeln sitter på älgens horn | [warm] Hej då, älgen! · [happy] Hej då, räven och grisen! |

Uppskattad längd ca 3:40 före prenumerera-kortet och outrot: öppning 25 s, varv 1 ca 55 s, varv 2 och 3 ca 35 s var, vändningen 40 s, arket 22 s, hej då 8 s. Tiderna räknas om ur rösten.

## Animatiken

Byggd 2026-12-26 i `fframes/src/main.rs`. Granskad i bilder ur filmen (var fjärde sekund och 6 bilder/s kring sex rörelser): 7 320 bildrutor, 244,0 s, ingen shadervarning i renderloggen. Ingen har lyssnat på ljudet; medelnivån är låg (−39,5 dB, topp −11,4 dB), så musiken kan vara för svag. `qa-film.sh` är inte körd på animatiken. Slagen och deras längder står i `SLAG`, replikernas tider i `TEXT` och ljuden i `LJUDEN`; `cargo run --release -- slag` skriver ut när varje slag börjar. Tiderna är uppskattade (0,6 s + 0,07 s per tecken per replik) och räknas om ur rösten.

Det som skiljer sig från uppslagen ovan, eller som bestämdes först i bygget:

- **Längden är 4:04**, inte 3:40: varv 1 blev 66 s, varv 2 45 s, varv 3 37 s och vändningen 47 s.
- **`a2`: grisen kommer in före räven.** Båda kommer från vänster, och då går ingen genom den andra.
- **`1e`, `1y`, `2e`: tallrikar och muggar sjunker ner på duken bredvid älgen och glider längs duken** till sin plats. De flyger aldrig framför någons kropp. Älgen delar alltså ut dem som kort, den går inte runt med dem.
- **`2c`: älgen går in rakt framifrån** (inte vänd i färdriktningen), så att muggarna sitter still på hornen. Två muggar på hornen och en på huvudet, som i stillbilderna. I `2e` bugar älgen tydligt (trycker ihop sig 15 % och ser ner) och muggarna följer med hornen ner.
- **`2e`: muggarna ställer sig på rad mitt fram på duken.** Uppifrån står de under var sitt underlägg.
- **`3r`: bullen glider först till sin tallrik, sedan drar kritan strecket** från bullen till djurets bricka (som tallrikarna i varv 1). Muggarna i `2r` får strecket först och glider längs det.
- **Fatet står på duken mellan grisen och älgen** från `v1` (i stillbilderna stod det till höger om älgen). Fågelns plats ligger till höger om älgens underlägg, så att ordningen från sidan är densamma som uppifrån.
- **`v3`: fågeln lutar sig fram, kisar och får ett ledset ögonbryn** (ritat i filmens egen kod ovanpå `kritan::fagel`, som inte har några miner). Den är ledsen tills älgen ler mot den i `v4`.
- **`v4`: bullen åker i en båge från fatet till fågeln** när älgen lutar sig mot den. Älgen håller den inte i handen.
- **`v7`: bullen hoppar upp från tallriken och djuren håller den med båda klövarna framför magen** (riggens pose `magen`, klövarna på var sin sida om bullen), lyfter den till munnen för två bett och tuggar (`mumsa`). Bullen ligger framför klövarna, inte mellan klöven och kroppen som i ABC väska B.
- **`s1`: arket glider ner över bilden** på 0,8 s i stället för att kameran glider upp.
- **Ljuden** är förslagen ur tabellen *Ljuden*, lagda på sina slag men inte provlyssnade ett och ett. Älgen har ljuden ur ABC väska B (`ooh`, `gasp`, `fniss`, `bett-saftigt`, `mmm`) och alla som går har steg (`steg-1`–`4`). Musiken ligger på 0,2 och effekterna är höjda 1,6 gånger, mot nivåerna i ABC väska B.
- **Rättat 2026-12-26 kväll** (Sanna: *"Fix the rough spots"*): bugningen, fågelns min, klövarna om bullen, älgens ljud och ljudnivån. Bilder: [animatik-rattat.jpg](animatik-rattat.jpg). Omrenderad samma kväll (7 320 bildrutor, 244,0 s, ingen shadervarning; medelnivå −32,7 dB, topp −5,6 dB) och uppladdad på feedbacksidan. Den förra ligger i `film/aldre/`. Ingen har lyssnat på ljudet.

## Räkningen i filmen

| Var | Vad räknas | Ord | Varför här |
|---|---|---|---|
| `a4` | djuren | ett, två, tre | första räkningen, den som resten jämförs med |
| `1r` | tallrikarna | ett, två | älgen har just delat ut dem, och en plats är tom |
| `2r` | muggarna | ett, två, tre | de har just glidit av hornen |
| `3r` | bullarna | ett, två, tre, fyra | fatet har just kommit in |

Fyra räkningar på tretton ord, ingen längre än fyra ord och alltid av något nytt. Efter `1y` och i `v6` sägs bara antalet (*"Tre tallrikar."*, *"Fyra bullar."*), eftersom barnet just har sett vad som kom till.

## Rösten

- **43 rader** i [`rost.txt`](rost.txt), en hel tagning med v4 som delas vid pauserna.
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
| Alla äter | `mums` |
| Kritan | `krita-ritar` |

Älgens egna ljud tas ur ABC väska B. Musik: `gissa-glad-plockig` lågt under hela filmen, ingen ny musik.

## Reglerna i bygget

- **Uppifrån kommer alltid efter ett klipp**, och kameran står still under frågan och svaret.
- **Det undre märket är vänt i gisspausen.** Annars står svaret i hörnet.
- **Strecken** ritas med `kritan-ritar`, ett i taget, från saken till djurets bricka. Den som blev utan får inget streck och vickar i stället.
- **Inget går genom något:** tallrikarna landar ovanpå underläggen, muggarna glider över hornens spetsar och ner, bullarna glider ovanpå duken. Fågeln landar på hornets översida.
- **Armarna är raka.** Älgen bär högt i handen med armen bakom kroppen. När älgen äter håller båda klövarna bullen framför magen, som i ABC väska B.
- **Fågeln flyger i en båge**, den vänds inte runt.
- **Högst två vid samma fat:** alla har eget underlägg och egen tallrik.
- Raka klipp, närbilder på saken och på ansiktet. Line boil 2,5 px delat med zoomen.

## Öppet (väntar på Sanna)

1. **Fågeln.** Den gör mer än en statist brukar: landar, blir ledsen, flyger ner och äter. Är det för mycket bredvid tre figurer? Annars kan grisen få den sista bullen, men då försvinner *"lika många"* i slutet.
2. **Vem blir utan i första varvet?** Här är det älgen själv, och det blir ett skämt. Ska det i stället vara grisen, med en ledsen stund redan där?
3. **Räkneorden:** de färdiga filerna (förslaget, som i `rakna.md`), eller nya i samma tagning som resten så att rösten låter likadan? *Kön den 28/12 går på förslaget: räkneorden spelas inte in. Sanna har inte svarat på frågan.*
4. **Två märken i hörnet** (de som fikar, sakerna). Räcker det med ett?
5. **Längden.** Ca 3:40 med tre varv. Varv 1 är längst, eftersom älgen hämtar två gånger.
6. **Lilla röda bilen** är inte gömd i filmen. Ska den stå bakom duken?
7. **Titeln:** *Älgen dukar till fika*.
