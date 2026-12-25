# Inspelningslista: Dinoland 7, Dinon hittar ett bo

Skriven natten 24–25/12 ur `rost.txt` och grovfilmen (2:53,6). **Inget är inspelat.** Inspelningen kostar krediter och väntar på Sanna, som också väljer röst. Listan är gjord för båda.

## Rösten

| | Malin | Brage |
|---|---|---|
| Röst-id | `zyfJspwEDo0sxPeFmtsn` | `nEJYXtiAMFuP7hh9yoi4` |
| Modell | eleven_v4, svenska | eleven_v4, svenska |
| Stability | 0,5 | 0,4 |
| Efterarbete | som i Dinoland 1–6 | rå tagning, ingen EQ eller kompressor |
| Varför | Dinolands berättare enligt `format/dinoland.md` | berättaren i dinoäventyret (20/12), en äldre sagoröst |

En tagning med alla 24 repliker, en känslotagg var, ca 903 tecken. Kommandona nedan är **inte körda**:

```
python3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt assets/ljud/roster/dinon-och-flygdinon/tagning-malin.mp3
python3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt assets/ljud/roster/dinon-och-flygdinon/tagning-brage.mp3 --rost nEJYXtiAMFuP7hh9yoi4 --stabilitet 0.4
```

Tagningen delas med `verktyg/dela-tagning.py`. De uppmätta längderna skrivs in i `rost-langd.json`: filmen räknar själv om bildernas längd efter dem, så en replik som blir längre än uppskattat skjuter resten framåt i stället för att gå in i nästa.

## Replikerna och var de ska landa

*Börjar* är tiden i grovfilmen. *Plats* är hur lång repliken får bli innan nästa replik eller nästa bild börjar, om bilden inte ska flyttas. *Efter* är det som ska ha hänt i bild när hon börjar tala (handlingen först, rösten 0,6–1,5 s efter).

| Nr | Fil | Tagg | Replik | Börjar | Uppskattad | Plats | Efter |
|---|---|---|---|---|---|---|---|
| 1 | `a01-bo` | happy | Titta, ett bo! Med tre ägg. | 0:04,0 | 2,3 s | 2,5 s | klippet till boet nära, ett ägg vickar och piper |
| 2 | `a02-rullar-ivag` | surprised | Oj! Ett ägg vickar och rullar iväg! | 0:10,0 | 2,5 s | 2,5 s | ägget har tippat över kanten och rullar i backen |
| 3 | `a03-vill-hem` | warm | Hör! Ägget piper. Det vill hem till boet. | 0:14,2 | 3,5 s | 4,0 s | ägget ligger i gräset och har pipit två gånger; ett tredje pip kommer på "Ägget piper" |
| 4 | `a04-inte-rakt` | giggly | Haha! Ägget rullar inte rakt. | 0:26,8 | 2,4 s | 2,6 s | ägget har rullat i en båge och kommit tillbaka andra gången |
| 5 | `a05-puff` | happy | En liten puff i taget. Då går det! | 0:31,7 | 2,8 s | 3,5 s | rosa dinon har börjat putta med små puffar |
| 6 | `a06-ner-igen` | surprised | Nästan uppe! Men så rullar det ner igen. | 0:41,3 | 3,2 s | 4,8 s | hon är nästan uppe och pustar ut; ägget börjar rulla ca 1,0 s in i repliken, strax före "Men så" |
| 7 | `b01-svamp` | curious | Kritan ritar … en svamp! | 0:51,5 | 2,1 s | 9,8 s | kritan har kommit in och börjat rita |
| 8 | `b02-tar-emot` | happy | Svampen stoppar ägget! Nu kan rosa dinon vila. | 1:01,5 | 3,5 s | 4,0 s | ägget ligger mot svampens hatt och rosa dinon har släppt; närbilden kommer strax före repliken |
| 9 | `b03-en-till` | happy | En svamp till! | 1:08,0 | 1,5 s | 8,7 s | kritan ritar den andra svampen |
| 10 | `b04-snart-hemma` | warm | Mitt i backen. Snart hemma, lilla ägget. | 1:16,9 | 3,2 s | 6,2 s | ägget vilar mot den andra svampen |
| 11 | `b05-hogst-upp` | playful | Och en till, högst upp! | 1:25,5 | 2,1 s | 9,4 s | kritan ritar den tredje svampen |
| 12 | `b06-hemma` | proud | Hemma! Hemma i boet. | 1:39,5 | 1,9 s | 3,6 s | ägget har lyfts över kanten och ligger i boet |
| 13 | `b07-tack` | warm | Tack, kritan! | 1:43,4 | 1,4 s | 2,1 s | kritan har kommit in igen uppe till höger och svajar, rosa dinon ser på den |
| 14 | `c01-skugga` | curious | Titta, en skugga! En skugga med vingar. | 1:47,0 | 3,1 s | 3,3 s | skuggan har glidit in över gräset och rosa dinon tittar upp |
| 15 | `c02-mamma` | happy | Där kommer äggens mamma! En flygödla. | 1:51,5 | 3,1 s | 3,4 s | klippet till himlen, flygödlan syns hel |
| 16 | `c03-sa-stor` | surprised | Oj, så stor mamman är! | 1:59,8 | 2,0 s | 3,8 s | mamman har landat i boet och fällt vingarna. Efter repliken ler hon mot rosa dinon i 2 s |
| 17 | `c04-raknar` | curious | Mamman räknar. En. Två. Tre! | 2:04,8 | 4,8 s | 5,2 s | mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan |
| 18 | `c05-alla-tre` | happy | Alla tre! | 2:10,3 | 1,1 s | 1,7 s | den tredje siffran har visats och mamman ler |
| 19 | `c06-sin-mamma` | warm | Nu är ägget hos sin mamma. | 2:14,4 | 2,1 s | 2,6 s | mamman har lagt sig till rätta över boet |
| 20 | `c07-hej-da-agget` | warm | Hej då, lilla ägget. | 2:20,3 | 1,9 s | 3,5 s | närbilden: rosa dinon hänger med huvudet |
| 21 | `c08-saga-hej-da` | surprised | Oj! Ägget vill också säga hej då. | 2:27,9 | 2,7 s | 3,0 s | ägget har hoppat ut och ligger på svampen |
| 22 | `c09-tack-hjalpen` | warm | Tack för hjälpen, rosa dinon! | 2:37,8 | 2,5 s | 3,0 s | näbben nuddar rosa dinons nos |
| 23 | `c10-alla-vickar` | laughs | Haha! Nu vickar alla tre! | 2:42,1 | 2,2 s | 3,1 s | närbilden på de tre äggen som vickar |
| 24 | `c11-hej-da` | warm | Hej då, rosa dinon! Hej då, flygödlan! | 2:46,4 | 3,1 s | 3,4 s | helbilden, mamman har brett ut vingarna |

## Räkningen (replik 17)

Mammans näbb går till ett ägg i taget och siffran visas när ordet sägs. Orden ska därför ligga så här, räknat från replikens början (2:04,8):

| Ord | Från replikens början | I filmen | I bild |
|---|---|---|---|
| *Mamman räknar.* | 0,0 s | 2:04,8 | mamman tittar ner på äggen |
| *En.* | 1,7 s | 2:06,5 | näbben vid ägg 1, siffran 1 visas |
| *Två.* | 2,9 s | 2:07,8 | näbben vid ägg 2, siffran 2 visas |
| *Tre!* | 4,1 s | 2:08,9 | näbben nickar ovanför ägg 3, siffran 3 visas |

Det är 1,2 s mellan orden, längre än rösten gör av sig själv. Skriv därför orden som egna stycken i tagningen (*Mamman räknar.* / *En.* / *Två.* / *Tre!*), dela dem vid pauserna och lägg varje ord på sin tid. Blir orden tätare än 1,2 s i en tagning som ändå låter bra, flytta siffrorna i `film.js` (`ord` i scen 13) till de uppmätta tiderna i stället.

## Före inspelningen

- Läs alla repliker i följd utan bild: flyt, att de hänger ihop, och att samma ord inte kommer hela tiden (`format/dinoland.md`, Malins repliker).
- *Flygödlan* sägs två gånger (replik 15 och 24). Lyssna på uttalet i första tagningen: betoningen ska ligga på *flyg*.
- Ingen replik får ligga på ett tydligt läte: äggets pip, rosa dinons *oj* och suck, vingslagen. Undantaget är pipet på orden *"Ägget piper"* i replik 3, som ligger lågt med flit.
- Nio repliker ändrades natten 24–25/12 efter en ny läsning av texten. Den tidigare lydelsen står i `manus.md`.
- Efter inspelningen: mät längderna, skriv in dem i `rost-langd.json`, kör `--tider` och kontrollera att ingen replik går in i nästa.

