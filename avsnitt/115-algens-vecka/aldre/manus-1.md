# Avsnitt 115 – Älgens vecka

Piloten för **Veckodagarna** ([`format/veckodagar.md`](../../format/veckodagar.md)): älgen går längs sju väggar, en färg per dag, och gör en sak framför varje. Malin gissar vad älgen gör, ibland fel. Ingen bok, ingen sång. Förlagan är [109 Vad gör älgen?](../109-vad-gor-algen/manus.md), och orden är 109:s, så att dagen är det enda nya.

Idé: Sanna 2026-12-24 (*"plan learning weekdays recept"*, *"lets have similar style to älgen gör saker but with new wall color for each weekday"*, om stillbilden: *"i like it"*, *"Skriv pilotmanuset Älgens vecka med rost.txt"*). Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-24 (*"Godkänn manuset"*). Förslagen under *Öppet* gäller tills Sanna säger annat: *läser* på lördagen, *vilar* på söndagen, meningen med saken, *"Hej då, måndag!"* | den här filen, [`rost.txt`](rost.txt) |
| 2 · Stillbild | de sju väggarna med älgen: Sanna 2026-12-24 *"i like it"* (riktningen). Kvar att visa: märket mot sin egen vägg, väggens överkant, namnet på den gula väggen | [`produktion/veckodagar/stillbild/vaggar.jpg`](../../produktion/veckodagar/stillbild/vaggar.jpg) |
| 3 · Röst | – (kan spelas in tidigast 2026-12-28, som 112) | [`rost.txt`](rost.txt) |
| 4 · Ljud | förslag i kolumnen *Ljud*, allt ur 109:s genomgångna lista utom `bokblad` och `krita-ritar`. Ingen har lyssnat för den här filmen | *Rader* nedan |
| 5 · Animatik | – | – |
| 6 · Scenen | – (fframes, från 109:s `fframes/`) | – |

## Kort

| | |
|---|---|
| **Titel** | Älgens vecka (avsnitt 115) |
| **YouTube-titel (förslag)** | *Veckans dagar för små barn \| Älgens vecka \| Lilla Kritan* |
| **Figurer (2)** | **älgen** ([`algen-ella`](../../karaktarer/algen-ella.md)) bär filmen, **kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md)) gräver i sandlådan på onsdagen |
| **Plats (1)** | remsan med sju väggar och benvitt golv `#FAF8F2`. Papper utan vägg före måndagen och ovanför väggarna |
| **Dagarna (7)** | måndag gungar, tisdag äter, onsdag gräver, torsdag åker, fredag hoppar, lördag läser, söndag vilar |
| **Meningen** | *"På [dag] [gör] älgen [saken]."*, samma form alla sju dagarna |
| **Felgissningar (2)** | *Äter älgen?* (gräver), *Gräver älgen?* (hoppar). Båda felorden har filmen redan haft |
| **Klistermärken (7)** | älgen i dagens handling framför dagens vägg, en rund stillbild per dag |
| **Musik** | ingen ny: `gissa-glad-plockig` på 0,2 som i 109, halverad på söndagen |
| **Längd** | ca 3:30 före prenumerera-kortet och outrot (53 repliker mot 109:s 59). Räknas om ur röstfilerna |

## Saker framför väggarna

Allt finns utom boken i älgens klövar.

| Dag | Vägg | Sak | Bild | Älgens rörelse |
|---|---|---|---|---|
| måndag | solgul `#F2B53A` | gungan | `gungstallning` | `gunga` (109) |
| tisdag | korall `#F07A5F` | äpplet | `rekvisita/applet-rott` | `apple` (109) |
| onsdag | grön `#5DB85C` | den låga sandlådan, spaden, kaninen | `sandlada-lag`, `spade` | `grava` (109) |
| torsdag | teal `#2A8C7A` | rutschkanan med stege | `rutschkana-gul-v2` | `rutschkana` (109) |
| fredag | blå `#3F6EA6` | – | – | hoppet (109 rad 34) |
| lördag | lila `#8A6BBE` | bilderboken | `bilderbok` (från 112) | **ny:** sitter och läser, vänder blad |
| söndag | röd `#D9534A` | golvkudden | `rekvisita/golvkudde` | gäspar, lägger sig på sidan (109 rad 39–48) |

Namnet på väggen, väggens kant mot golvet och prickarna ton i ton ritas i kod.

## Rader

Slingan är receptets: älgen går in framför den nya väggen → dagens namn (skrivs på väggen) → älgen går fram till saken och börjar → frågan → **gisspaus 2,5 s** → Malins gissning → märket slås upp → meningen → älgens svar → hej då till dagen medan skarven glider genom bilden.

Handlingen kommer alltid före Malins replik. Namnet på väggen tonas bort när älgen går fram till saken.

| # | Bild | Malin säger | Ljud |
|---|---|---|---|
| – | Benvitt papper utan vägg. Titeln *Älgens vecka* står på papperet i 3 s och tonas bort | – | `glimt` |
| 01 | Älgen går in från vänster, stannar, vinkar (armen bakom kroppen) | Hej, älgen! | `steg`, `brum-glad-2` |
| 02 | Halvnära, älgen ser klurig ut och tittar åt höger | Vad gör älgen den här veckan? | – |
| | Älgen går åt höger. Den gula väggen glider in från höger | | `steg` |
| **Måndag · gungar** | | | |
| 03 | Älgen stannar framför den gula väggen och ser sig om. *Måndag* skrivs på väggen | Måndag! | `krita-ritar` |
| 04 | Älgen ser gungan, går dit, sätter sig och gungar, klövarna sticker ut. Gisspaus | Vad gör älgen på måndag? | `steg`, `gung-knarr` |
| 05 | Helbild. Märket *måndag* | Jag vet! Gungar! | `pop`, `gung-knarr` |
| 06 | Halvnära, gungan går lite högre, öronen släpar efter | På måndag gungar älgen. | `gung-knarr` |
| | Svar: älgen fnissar och hoppar av | | `brum-fniss-2`, `landa-mjuk` |
| 07 | Älgen tittar åt höger och går. Skarven glider genom bilden, gult ut, korall in | Hej då, måndag! | `steg` |
| **Tisdag · äter** | | | |
| 08 | Älgen stannar framför korallväggen, förvånad. *Tisdag* skrivs på väggen | Tisdag! | `krita-ritar` |
| 09 | Älgen ser äpplet på golvet, går dit, plockar upp det och tar en tugga. Gisspaus, en tugga till | Vad gör älgen på tisdag? | `steg`, `bett-saftigt`, `mums-6` |
| 10 | Halvnära. Märket *tisdag* | Jag vet! Äter! | `pop` |
| 11 | Närbild mulen, sista tuggan, äpplet är uppätet | På tisdag äter älgen ett äpple. | `bett-saftigt`, `mums-5` |
| | Svar: älgen klappar sig på magen | | `brum-gullig-4` |
| 12 | Älgen går åt höger. Skarven: korall ut, grönt in | Hej då, tisdag! | `steg` |
| **Onsdag · gräver** | | | |
| 13 | Älgen stannar framför den gröna väggen. *Onsdag* skrivs på väggen | Onsdag! | `krita-ritar` |
| 14 | Älgen hör något och tittar åt höger. Sandlådan glider in, kaninen sitter i sanden och gräver. Kaninen tittar upp, båda vinkar | Titta, kaninen! Hej, kaninen! | `sand`, `kanin-gullig-2` |
| 15 | Älgen tar en spade, ställer sig bredvid lådan och gräver bakom en sandhög. Båda gräver. Gisspaus | Vad gör älgen på onsdag? | `grav`, `sand` |
| 16 | Älgen stannar med spaden i luften och tittar på tittaren | Äter älgen? | – |
| 17 | Älgen ser skeptisk ut och vaggar nej, kaninen ruskar på öronen | Nej! | `brum-fniss-1`, `kanin-gullig-3b` |
| 18 | Båda gräver vidare. Märket *onsdag* | Gräver! | `pop`, `grav` |
| 19 | Närbild spaden och sanden, sedan helbild | På onsdag gräver älgen i sanden. | `grav`, `sand` |
| | Svar: de tittar på varandra och ler | | `brum-gullig-2b` |
| 20 | Älgen ställer ner spaden och vinkar, kaninen vinkar och stannar kvar | Hej då, kaninen! | `kanin-gullig-2` |
| 21 | Älgen går åt höger. Skarven: grönt ut, teal in | Hej då, onsdag! | `steg` |
| **Torsdag · åker** | | | |
| 22 | Älgen stannar framför tealväggen. *Torsdag* skrivs på väggen | Torsdag! | `krita-ritar` |
| 23 | Älgen ser rutschkanan och går dit. Helbild: den klättrar upp på stegen, sätter sig och åker ner, klövarna först. Gisspaus medan den sitter nere och ler | Vad gör älgen på torsdag? | `steg`, `tra-knarr`, `wiii`, `landa-mjuk` |
| 24 | Helbild. Märket *torsdag* | Jag vet! Åker! | `pop` |
| 25 | Klipp: älgen på toppen, åker en gång till | På torsdag åker älgen rutschkana. | `wiii`, `landa-mjuk` |
| | Svar: glada hoppet | | `hopp-mjuk`, `brum-glad-2`, `landa-mjuk` |
| 26 | Älgen går åt höger. Skarven: teal ut, blått in | Hej då, torsdag! | `steg` |
| **Fredag · hoppar** | | | |
| 27 | Älgen stannar framför den blå väggen. Ingen sak. Älgen ser sig om, klurig. *Fredag* skrivs på väggen | Fredag! | `krita-ritar` |
| 28 | Älgen laddar (hukar, armarna bakåt) och hoppar. Gisspaus, ett hopp till | Vad gör älgen på fredag? | `hopp-mjuk`, `landa-mjuk` |
| 29 | Älgen står still och tittar på tittaren | Gräver älgen? | – |
| 30 | Älgen vaggar nej och fnissar | Nej! | `brum-fniss-1` |
| 31 | Älgen hoppar igen. Helbild. Märket *fredag* | Hoppar! | `pop`, `hopp-mjuk`, `landa-mjuk` |
| 32 | Närbild klövarna som lämnar golvet, sedan halvnära | På fredag hoppar älgen. | `hopp-mjuk`, `landa-mjuk` |
| | Svar: älgen står mallig och pustar | | `brum-glad-4` |
| 33 | Älgen går åt höger. Skarven: blått ut, lila in | Hej då, fredag! | `steg` |
| **Lördag · läser** | | | |
| 34 | Älgen stannar framför den lila väggen. *Lördag* skrivs på väggen | Lördag! | `krita-ritar` |
| 35 | Älgen ser boken på golvet, går dit, sätter sig med klövarna framåt, slår upp boken och tittar i den. Den vänder blad. Gisspaus | Vad gör älgen på lördag? | `steg`, `landa-mjuk`, `bokblad` |
| 36 | Halvnära. Märket *lördag* | Jag vet! Läser! | `pop` |
| 37 | Närbild: älgens ögon går över sidan, ett blad till, den ler | På lördag läser älgen en bok. | `bokblad`, `brum-gullig-2b` |
| | Svar: älgen slår ihop boken, lägger den på golvet och reser sig | | `brum-gullig-4` |
| 38 | Älgen går åt höger, lite långsammare. Skarven: lila ut, rött in | Hej då, lördag! | `steg` |
| **Söndag · vilar** | | | |
| 39 | Älgen stannar framför den röda väggen och gäspar stort. *Söndag* skrivs på väggen | Söndag! | `gaspning-2`, `krita-ritar` |
| 40 | Älgen ser golvkudden, går dit, kliver upp, sätter sig och lägger sig på sidan med huvudet på armen. Den blundar. Gisspaus | Vad gör älgen på söndag? | `steg`, `lagga-sig` |
| 41 | Halvnära, älgen ligger stilla. Märket *söndag* faller in mjukt | Jag vet! Vilar. | `pop` |
| 42 | Närbild ansiktet, lugna andetag | På söndag vilar älgen. | `brum-gullig-4b` |
| 43 | Helbild, ett öra rycker till | Vila skönt, älgen. | – |
| **Klistermärkesarket** | | | |
| 44 | Kameran glider upp över väggens överkant till benvitt papper. Sju märken faller in, fyra över tre, i veckans ordning | En gång till! | `glimt`, `pop` |
| 45–51 | Ett märke i taget studsar till på sitt ord, ca 2,5 s var. De två sista lugnt | Måndag! Tisdag! Onsdag! Torsdag! Fredag! Lördag. Söndag. | handlingens ljud lågt |
| 52 | Alla sju märkena gungar till en gång tillsammans | En hel vecka! | `glimt` |
| **Hej då** | | | |
| 53 | Kameran glider ner till älgen som vilar på kudden | Hej då, älgen. Vi ses! | – |
| – | Prenumerera-kortet, outrot | – | – |

## Rösten

Malin, Eleven v4, en tagg per replik: `[happy]`, `[curious]`, `[warm]`, `[playful]`. Hela manuset i en tagning, delat vid pauserna.

**De fasta replikerna** används i alla veckofilmer och flyttas efter godkännandet till en egen mapp (`assets/ljud/roster/veckodagar/`): de sju namnen (03, 08, 13, 22, 27, 34, 39), de sex hej då (07, 12, 21, 26, 33, 38), arkets ramsa (45–51), *En gång till!* (44) och *En hel vecka!* (52). Nästa film spelar bara in sina egna 31 repliker.

## Skillnader mot receptet

- **Onsdagen frågar om älgen, inte om kaninen.** Receptets pilottabell hade *"Äter kaninen?"* och *"Älgen gräver också."*. Här gräver älgen bredvid kaninen från början, så att frågan och meningen har samma form alla sju dagarna. Receptet är ändrat.
- **Meningen får saken med** där det finns en: *ett äpple*, *i sanden*, *rutschkana*, *en bok* ([[tydliga-repliker]]). Måndag, fredag och söndag har bara handlingen.
- **Filmen börjar på papper utan vägg**, som 109. Veckan börjar när den gula väggen glider in.
- **Väggen har en överkant**, så att kameran kan glida upp till papperet för arket.

## Längden

Uppskattning ca 3:30 (207 s): början 12 s, måndag 22 s, tisdag 21 s, onsdag 30 s, torsdag 26 s, fredag 24 s, lördag 22 s, söndag 20 s, arket 24 s, hej då 6 s. Räknas om ur röstfilerna och igen när rörelserna har fått sin tid (109 växte 12 s där).

## Gissa, lära, lugnt

- **Gissa (sju gånger, 2,5 s):** frågan kommer medan handlingen pågår.
- **Lära:** sju dagar, var och en fem gånger (namnet, frågan, meningen, hej då, arket; söndagen fyra, utan hej då). Handlingsorden är 109:s utom *läser* (112) och *vilar*.
- **Visa, vänta, säg:** handlingen först, Malin efter. Hoppet på fredagen laddas.
- **Lugnt:** lugna hopp, inget går genom något (älgen gräver bakom en sandhög, äpplet och boken går framför kroppen), ingen figur vänds runt, klövarna syns alltid, inga stödrepliker, ingen rörelsefråga till barnet, söndagen slutar stilla.

## Öppet

1. **Dagarna och handlingarna:** godkänn eller byt.
2. **Lördagen:** *läser* kräver en ny liten rörelse (sitter med boken, vänder blad). Alternativ som finns: *klättrar* på en egen stege.
3. **Söndagen:** *vilar* (förslaget, det är vilodagen) eller *sover* (109:s ord, enklare)?
4. **Meningen:** med saken (*"På tisdag äter älgen ett äpple."*, förslaget) eller alltid bara handlingen (*"På tisdag äter älgen."*)?
5. **Märket mot sin egen vägg:** märkets platta har dagens färg, så mot väggen syns bara den vita kanten. Visas i en stillbild före animatiken.
6. ***"Hej då, måndag!"*** sex gånger: behåll, eller låt väggbytet tala för sig självt?
7. Receptets öppna punkter (väggfärgerna, prickarna, namnet på väggen, natten) gäller också här.
