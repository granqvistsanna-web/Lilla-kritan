# Inspelningslista: Dinoland 7, Dinon hittar ett bo

Skriven 28/12 ur `rost.txt` och grovfilmen (3:18,2 med introt). **Inspelat 28/12 kl. 17.06** av kön (`alla.py`): en tagning, 1187 tecken av de 2 000, inga omtagningar. Delad till `rost/` (28 filer), längderna i `rost-langd.json` är uppmätta och grovfilmen har Malins röst. Replikerna är godkända (*"Ja, godkända"* 25/12, *"ja, alla tre replikerna är godkända"* om d01–d03 27/12), och Sanna valde Malin den 28 december, högst 2 000 tecken (*"Ja, med Malin"*, *"den 28e"*, 25/12). Tecknen ligger utanför de andra taken den dagen.

## Rösten

Malin, `zyfJspwEDo0sxPeFmtsn`, eleven_v4, svenska, stability 0,5: standard i `eleven-tagning.py`. Hon saktas aldrig ner och snabbas aldrig upp.

En tagning med alla 28 repliker är 1187 tecken. Kvar av taket: 813 tecken, alltså bara omtagningar av enstaka repliker (`verktyg/eleven-repliker.py`), inte en hel tagning till. Tagningen finns: spela inte in igen.

```
mkdir -p produktion/ljud-original/roster/dinon-hittar-ett-bo
python3 verktyg/eleven-tagning.py produktion/da2/dinon-och-flygdinon/rost.txt produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3
python3 verktyg/dela-tagning.py produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3 produktion/da2/dinon-och-flygdinon/rost.txt produktion/da2/dinon-och-flygdinon/rost
```

När längderna är inskrivna: `LK_ROST=1 bash produktion/da2/dinon-och-flygdinon/rendera-grov.sh` gör grovfilmen med Malin i stället för texten (provat med tonfiler 25/12).

Tagningen delas med `verktyg/dela-tagning.py`. De uppmätta längderna skrivs in i `rost-langd.json`: filmen räknar själv om bildernas längd efter dem, så en replik som blir längre än uppskattat skjuter resten framåt i stället för att gå in i nästa.

## Replikerna och var de ska landa

*Börjar* är tiden i grovfilmen, med introt (5,17 s) först. `--tider` och stillbilderna räknar utan introt: dra bort 5,17 s. *Plats* är hur lång repliken får bli innan nästa replik eller nästa bild börjar, om bilden inte ska flyttas. *Efter* är det som ska ha hänt i bild när hon börjar tala (handlingen först, rösten 0,6–1,5 s efter).

| Nr | Fil | Tagg | Replik | Börjar | Längd (uppmätt) | Plats | Efter |
|---|---|---|---|---|---|---|---|
| 1 | `a01-bo` | happy | Titta, ett bo! Med tre ägg. | 0:14,5 | 2,9 s | 3,1 s | klippet till boet nära, ett ägg vickar och piper |
| 2 | `a02-jatten` | surprised | Marken skakar! Där går en jättedino. | 0:20,3 | 3,3 s | 3,3 s | marken har skakat två gånger och jättedinon syns bakom palmerna |
| 3 | `a03-hoppade-ur` | surprised | Oj! Ett ägg hoppade ur boet. | 0:27,5 | 2,4 s | 2,4 s | ägget har studsat över kanten och rullar i backen |
| 4 | `a04-vill-hem` | warm | Hör! Ägget piper. Det vill hem till boet. | 0:31,6 | 3,2 s | 3,7 s | ägget ligger i gräset och har pipit två gånger; ett tredje pip kommer på "Ägget piper" |
| 5 | `a05-svansen` | giggly | Haha! Där är det, bakom svansen. | 0:41,8 | 2,6 s | 2,9 s | ägget har pipit bakom henne och hon har vänt sig om |
| 6 | `a06-ner-igen` | surprised | Nästan uppe! Men så rullade det ner igen. | 0:52,2 | 3,1 s | 3,5 s | ägget har börjat rulla ner |
| 7 | `b01-rakt-ner` | surprised | Hoppsan! Rakt ner till Rosa! | 1:02,6 | 2,3 s | 2,6 s | ägget har stannat mot hennes bröst |
| 8 | `b02-ligga-kvar` | giggly | Ägget vill ligga kvar! | 1:12,9 | 2,3 s | 2,7 s | hon har rest sig två gånger och satt sig igen, ägget är tyst |
| 9 | `b03-ett-bo` | warm | Då blir Rosa ett bo. | 1:17,6 | 1,7 s | 4,0 s | hon har böjt halsen över ägget |
| 10 | `c01-skugga` | curious | Titta, en skugga! En skugga med vingar. | 1:23,2 | 3,3 s | 3,5 s | skuggan har glidit in över gräset |
| 11 | `c02-mamma` | happy | Där kommer äggens mamma! En flygödla. | 1:27,9 | 2,9 s | 3,4 s | klippet till himlen, flygödlan syns hel |
| 12 | `c12-spricker` | surprised | Knack, knack! Ägget spricker! | 1:37,9 | 2,2 s | 3,3 s | ägget har knackat, hoppat upp på höjden och fått en spricka nertill |
| 13 | `c13-fotter` | giggly | Två små fötter! Ägget kan gå! | 1:41,5 | 3,2 s | 3,3 s | två fötter har kommit ut och ägget står på dem i sanden |
| 14 | `d01-ser-inget` | giggly | Haha! Ägget springer, men det ser ingenting! | 1:46,6 | 4,0 s | 7,4 s | ägget har börjat springa |
| 15 | `c03-raknar` | curious | Mamman räknar. En. Två. | 1:55,0 | 3,0 s | 4,9 s | mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan |
| 16 | `c04-saknas` | curious | Ett ägg saknas! Var är det? | 2:00,2 | 2,3 s | 2,2 s | kritan har börjat rita konturen på den tomma platsen |
| 17 | `c05-dar` | happy | Där! Hos Rosa. | 2:09,0 | 1,5 s | 2,0 s | mamman har sett dem och bilden har klippt till ägget hos rosa dinon |
| 18 | `d02-visar-vagen` | warm | Rosa visar vägen hem. Ett steg i taget. | 2:12,5 | 3,2 s | 5,2 s | rosa dinon har lagt nosen mot ägget |
| 19 | `c06-vingen` | happy | Mammans vinge stoppar ägget! Nu rullar det inte ner. | 2:18,0 | 3,5 s | 8,8 s | vingen har stoppat ägget |
| 20 | `c07-hemma` | proud | Hemma i boet! | 2:27,1 | 1,4 s | 1,8 s | ägget har landat i boet |
| 21 | `c08-alla-tre` | happy | En. Två. Tre! Alla är hemma. | 2:30,2 | 3,4 s | 4,0 s | mamman tittar ner på äggen. Orden ska ligga på siffrorna, se nedan |
| 22 | `c09-tack-hjalpen` | warm | Tack för hjälpen, Rosa! | 2:36,0 | 1,5 s | 2,1 s | näbben nuddar rosa dinons nos |
| 23 | `c10-plats` | warm | Under vingen finns det plats för en till. | 2:39,8 | 2,1 s | 5,6 s | mamman har lagt vingen om rosa dinon |
| 24 | `c11-alla-hoppar` | laughs | Haha! Alla hoppar, men ingen ramlar ur. | 2:45,7 | 3,2 s | 4,0 s | närbilden, alla har hoppat till |
| 25 | `d03-titta-ut` | curious | Knack, knack! Nu vill någon titta ut. | 2:51,3 | 2,4 s | 5,0 s | det har knackat igen i boet och sprickan på mitten växer |
| 26 | `c14-unge` | happy | En liten unge! Hej, lilla unge! | 2:58,8 | 2,5 s | 5,7 s | toppen har lyft och ungen har öppnat ögonen |
| 27 | `c15-tittar` | warm | Där är mamma. Och där är Rosa. | 3:05,8 | 2,2 s | 4,9 s | ungen tittar upp på mamman, sedan på rosa dinon |
| 28 | `c16-hej-da` | warm | Hej då, Rosa! Hej då, lilla unge! | 3:11,8 | 2,3 s | 2,6 s | helbilden, rosa dinon vickar på huvudet |

## De två räkningarna

Näbben nuddar ägget när ordet sägs, och ägget piper 0,4 s efter att ordet börjat, så att pipet inte ligger på ordet. Så här ligger orden i tagningen (uppmätt 28/12), räknat från replikens början; samma tal står i `ord` i `film.js`:

| Replik | Ord | Från början | I filmen |
|---|---|---|---|
| `c03-raknar` | *En.* | 1,54 s | 1:56,5 |
| `c03-raknar` | *Två.* | 2,60 s | 1:57,6 |
| `c08-alla-tre` | *En.* | 0,08 s | 2:30,3 |
| `c08-alla-tre` | *Två.* | 0,94 s | 2:31,1 |
| `c08-alla-tre` | *Tre!* | 1,56 s | 2:31,7 |
| `c08-alla-tre` | *Alla är hemma.* | 2,34 s | 2:32,5 |

Tas en räknereplik om: mät orden på nytt och flytta talen i `film.js` (`ord` i scenerna med `c03` och `c08`). Kopian före ändringen 28/12 är `aldre/film-7-fore-malins-rost.js`.

## Att lyssna på

- Läs alla repliker i följd utan bild: flyt, att de hänger ihop, och att samma ord inte kommer hela tiden (`format/dinoland.md`, Malins repliker).
- *Flygödla* sägs en gång (replik 11). Lyssna på uttalet i första tagningen: betoningen ska ligga på *flyg*.
- Ingen replik får ligga på ett tydligt läte: äggets pip, rosa dinons *oj* och suck, vingslagen. Undantaget är pipet på orden *"Ägget piper"* i replik 4, som ligger lågt med flit.
- Gjort 28/12: längderna är mätta och inskrivna i `rost-langd.json`, `--tider` ger `nabbfel` 0, `nosfolj` högst 7 mm och ingen replik går in i nästa.
- `c04-saknas`: whisper hör *"Vad är det?"* i stället för *"Var är det?"*. `c11-alla-hoppar`: skrattet först hörs inte av whisper men finns i ljudet (två korta stötar före *"Alla"*). Lyssna på båda.

