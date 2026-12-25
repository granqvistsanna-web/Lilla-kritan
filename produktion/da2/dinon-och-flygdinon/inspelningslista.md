# Inspelningslista: Dinoland 7, Dinon hittar ett bo

Skriven 25/12 ur `rost.txt` och grovfilmen (3:00,8). **Inget är inspelat än.** Replikerna är godkända (*"Ja, godkända"*), och Sanna valde Malin den 28 december, högst 2 000 tecken (*"Ja, med Malin"*, *"den 28e"*, 25/12). Tecknen ligger utanför de andra taken den dagen.

## Rösten

Malin, `zyfJspwEDo0sxPeFmtsn`, eleven_v4, svenska, stability 0,5: standard i `eleven-tagning.py`. Hon saktas aldrig ner och snabbas aldrig upp.

En tagning med alla 25 repliker är 1035 tecken (1071 före namnbytet 25/12: *rosa dinon* blev *Rosa* i sex repliker, så replikerna 7, 9, 14, 18, 24 och 25 blir lite kortare än längderna i tabellen). Det räcker till en tagning och omtagningar av enstaka repliker, inte till två hela tagningar. Finns tagningen redan: spela inte in igen.

```
mkdir -p produktion/ljud-original/roster/dinon-hittar-ett-bo
python3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3
python3 verktyg/dela-tagning.py produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3 produktion/da2/dinon-och-flygdinon/rost.txt produktion/da2/dinon-och-flygdinon/rost
```

När längderna är inskrivna: `LK_ROST=1 bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh` gör grovfilmen med Malin i stället för texten (provat med tonfiler 25/12).

Tagningen delas med `verktyg/dela-tagning.py`. De uppmätta längderna skrivs in i `rost-langd.json`: filmen räknar själv om bildernas längd efter dem, så en replik som blir längre än uppskattat skjuter resten framåt i stället för att gå in i nästa.

## Replikerna och var de ska landa

*Börjar* är tiden i grovfilmen. *Plats* är hur lång repliken får bli innan nästa replik eller nästa bild börjar, om bilden inte ska flyttas. *Efter* är det som ska ha hänt i bild när hon börjar tala (handlingen först, rösten 0,6–1,5 s efter).

| Nr | Fil | Tagg | Replik | Börjar | Uppskattad | Plats | Efter |
|---|---|---|---|---|---|---|---|
| 1 | `a01-bo` | happy | Titta, ett bo! Med tre ägg. | 0:04,0 | 2,3 s | 2,5 s | klippet till boet nära, ett ägg vickar och piper |
| 2 | `a02-jatten` | surprised | Marken skakar! Där går en jättedino. | 0:09,3 | 3,4 s | 3,4 s | marken har skakat två gånger och jättedinon syns bakom palmerna |
| 3 | `a03-hoppade-ur` | surprised | Oj! Ett ägg hoppade ur boet. | 0:16,5 | 2,7 s | 2,7 s | ägget har studsat över kanten och rullar i backen |
| 4 | `a04-vill-hem` | warm | Hör! Ägget piper. Det vill hem till boet. | 0:20,9 | 3,5 s | 4,0 s | ägget ligger i gräset och har pipit två gånger; ett tredje pip kommer på "Ägget piper" |
| 5 | `a05-svansen` | giggly | Haha! Där är det, bakom svansen. | 0:31,3 | 3,1 s | 3,4 s | ägget har pipit bakom henne och hon har vänt sig om |
| 6 | `a06-ner-igen` | surprised | Nästan uppe! Men så rullade det ner igen. | 0:42,2 | 3,8 s | 4,2 s | ägget har börjat rulla ner |
| 7 | `b01-rakt-ner` | surprised | Hoppsan! Rakt ner till Rosa! | 0:53,2 | 3,4 s | 3,7 s | ägget har stannat mot hennes bröst |
| 8 | `b02-ligga-kvar` | giggly | Ägget vill ligga kvar! | 1:04,7 | 2,2 s | 2,6 s | hon har rest sig två gånger och satt sig igen, ägget är tyst |
| 9 | `b03-ett-bo` | warm | Då blir Rosa ett bo. | 1:09,3 | 2,6 s | 4,9 s | hon har böjt halsen över ägget |
| 10 | `c01-skugga` | curious | Titta, en skugga! En skugga med vingar. | 1:15,8 | 3,1 s | 3,3 s | skuggan har glidit in över gräset |
| 11 | `c02-mamma` | happy | Där kommer äggens mamma! En flygödla. | 1:20,2 | 3,1 s | 3,4 s | klippet till himlen, flygödlan syns hel |
| 12 | `c03-raknar` | curious | Mamman räknar. En. Två. | 1:30,7 | 3,4 s | 5,3 s | mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan |
| 13 | `c04-saknas` | curious | Ett ägg saknas! Var är det? | 1:36,2 | 2,7 s | 2,6 s | kritan har börjat rita konturen på den tomma platsen |
| 14 | `c05-dar` | happy | Där! Hos Rosa. | 1:44,8 | 2,1 s | 2,7 s | mamman har sett dem och bilden har klippt till ägget hos rosa dinon |
| 15 | `c06-vingen` | happy | Mammans vinge stoppar ägget! Nu rullar det inte ner. | 1:54,6 | 4,6 s | 7,8 s | vingen har stoppat ägget |
| 16 | `c07-hemma` | proud | Hemma i boet! | 2:02,7 | 1,6 s | 2,0 s | ägget har landat i boet |
| 17 | `c08-alla-tre` | happy | En. Två. Tre! Alla är hemma. | 2:05,8 | 3,9 s | 4,5 s | mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan |
| 18 | `c09-tack-hjalpen` | warm | Tack för hjälpen, Rosa! | 2:12,1 | 2,5 s | 3,1 s | näbben nuddar rosa dinons nos |
| 19 | `c10-plats` | warm | Under vingen finns det plats för en till. | 2:17,0 | 3,8 s | 7,2 s | mamman har lagt vingen om rosa dinon |
| 20 | `c11-alla-hoppar` | laughs | Haha! Alla hoppar, men ingen ramlar ur. | 2:24,5 | 3,6 s | 5,4 s | närbilden, alla har hoppat till |
| 21 | `c12-spricker` | surprised | Knack, knack! Ägget spricker! | 2:31,7 | 2,8 s | 4,0 s | ägget har knackat tre gånger och fått en spricka |
| 22 | `c13-fotter` | giggly | Två små fötter! Ägget kan gå! | 2:35,9 | 2,9 s | 3,7 s | två fötter har kommit ut och ägget står på bokanten |
| 23 | `c14-unge` | happy | En liten unge! Hej, lilla unge! | 2:42,1 | 3,0 s | 3,5 s | toppen har lyft och ungen har öppnat ögonen |
| 24 | `c15-tittar` | warm | Där är mamma. Och där är Rosa. | 2:46,9 | 3,5 s | 5,5 s | ungen tittar upp på mamman, sedan på rosa dinon |
| 25 | `c16-hej-da` | warm | Hej då, Rosa! Hej då, lilla unge! | 2:53,6 | 3,1 s | 3,4 s | helbilden, rosa dinon vickar på huvudet |

## De två räkningarna

Siffran visas när ordet sägs. Orden ska ligga så här, räknat från replikens början:

| Replik | Ord | Från början | I filmen |
|---|---|---|---|
| `c03-raknar` | *En.* | 1,70 s | 1:32,4 |
| `c03-raknar` | *Två.* | 2,75 s | 1:33,4 |
| `c08-alla-tre` | *En.* | 0,15 s | 2:06,0 |
| `c08-alla-tre` | *Två.* | 1,00 s | 2:06,8 |
| `c08-alla-tre` | *Tre!* | 1,85 s | 2:07,7 |
| `c08-alla-tre` | *Alla är hemma.* | 2,60 s | 2:08,4 |

Skriv orden som egna stycken i tagningen och lägg varje ord på sin tid. Låter en tagning bra med tätare ord, flytta siffrorna i `film.js` (`ord` i scen 14 och 17) i stället.

## Före inspelningen

- Läs alla repliker i följd utan bild: flyt, att de hänger ihop, och att samma ord inte kommer hela tiden (`format/dinoland.md`, Malins repliker).
- *Flygödla* sägs en gång (replik 11). Lyssna på uttalet i första tagningen: betoningen ska ligga på *flyg*.
- Ingen replik får ligga på ett tydligt läte: äggets pip, rosa dinons *oj* och suck, vingslagen. Undantaget är pipet på orden *"Ägget piper"* i replik 4, som ligger lågt med flit.
- Efter inspelningen: mät längderna, skriv in dem i `rost-langd.json`, kör `--tider` och kontrollera att ingen replik går in i nästa.

