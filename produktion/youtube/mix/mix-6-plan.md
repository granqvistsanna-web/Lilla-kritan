# Mix 6 och mix 7 – plan (2026-11-28, omgjord 2026-11-30)

**Önskemål (Sanna 30/11):** en ny mix med **pussel**, **Gissa teckningen**, **Djuren hittar på!** och **Kritans bok**. Alla intron och outron bort, så att mixen bara har **ett intro och ett outro**, men **böckernas öppningar är kvar**. **Fina kritövergångar** mellan delarna.

Från 28/11 gäller fortfarande: ingen Tittut alls, sex nya pussel, inget från Skogen i Gissa. **Ändrat:** sångerna 006 och 014 är borta, eftersom de inte är med i listan 30/11. 055, 059 och 066 är nya i listan.

**Delad i två (Sanna 30/11):** utkastet på 72:20 var bra men för långt. **Mix 6 höst och vinter (44:37, från 37:55)** och **Mix 7 vår och sommar (39:08)**, nio Gissa i mix 6 och tretton i mix 7 (fler Gissa, Sanna 30/11; päron, majs, paprika och broccoli, Sanna 1/12). Motorn är `scenmix.sh`, delarna och klipptiderna står i `mix-6/delar.sh` och `mix-7/delar.sh`. Pusslen är omrenderade i 1080p. Mix 6 byggd 30/11, mix 7 byggd 1/12. Miniatyrerna godkända 30/11, YouTube-texterna i `mix-N/youtube.md`.

## Delarna

Längden är scenens längd i repot 30/11, före klippningen nedan.

| Serie | Del | Längd | Läge |
|---|---|---|---|
| Djuren hittar på! | 049 Kaninen går till tandläkaren | 4:22 | offentlig |
| | 052 Zebran klär på sig | 3:52 | offentlig |
| | 053 Leoparden städar | 3:28 | offentlig, ny film 28/11 |
| | 054 Lammet badar | 4:10 | offentlig, ny film 28/11 |
| | 055 Räven borstar tänderna | 3:29 | offentlig |
| | 056 Räven går och lägger sig | 3:12 | offentlig |
| | 057 Katten tvättar händerna | 3:50 | offentlig |
| | 058 Pandan leker ute | 5:04 | slutrenderad 30/11 (godkänd i förhandsvisningen), slutfilmen på feedbacksidan |
| | 059 Räven plockar blåbär | 3:08 | offentlig |
| | 060 Kaninen går på pottan | 3:54 | offentlig |
| | 061 Tvättbjörnen bygger i sanden | 3:35 | ny film 30/11, inte publicerad |
| Kritans bok | 062 Sommaren i boken | 4:30 | **kontrollera:** godkänd scen och ny `satt-ihop.sh` 30/11, men filmen är från 29/11 |
| | 063 Hösten i boken | 5:08 | ny film 30/11 |
| | 064 Vintern i boken | 5:18 | klar, godkänd 30/11 |
| | 065 Våren i boken | ca 4:38 | klar, godkänd 30/11 (scenen 30/11 20:27) |
| | 066 Kaninen och vanten i boken | 4:22 | godkänd 30/11 |
| Pussel | `pussel-mix-6`: badankan, paraplyet, tandborsten | 2:17 | renderad 28/11 |
| | `pussel-mix-6b`: vattenkannan, glassen, vanten | 2:13 | renderad 28/11 |
| Gissa | hund, katt, gris, häst, buss, tåg (`*-liggande-mix.mp4`, utan intro och hej då) | ca 2:15 | klara |
| | **nytt förslag:** blomman, glassen, lövet, snögubben (årstiderna, en till varje årstidsbok) | ca 1:25 | **väntar:** Sannas godkännande, och mixläget ska renderas (de färdiga slutar med flaggan) |

Utan 067–069: de är inte färdiga. Gissa årstidernas fågel har öppen feedback och är inte med.

## Ett intro och ett outro

- **Intro:** mixintrot, 9 s, Mix 5:s med ny titel: **"Mix · pussla, gissa och bläddra"** (förslag). Introt har inget eget svep: första delens kritövergång läggs över introts slut, som i alla andra skarvar (2026-12-01).
- **Outro:** sista berättelsen (056 i mix 6, 058 i mix 7) slutar som vanligt med *"Hej då! Vi ses snart!"* och kritirisen, sedan prenumerera-kortet och det vanliga outrot. Det är enda gången *"Vi ses snart!"*, kritirisen, kortet och outrot är med.

Delarna tas från **scenerna** (`scener/<scen>/<scen>.mp4` + `-effekter.wav`), inte från de färdiga filmerna. Då följer varken "djuren hittar på!"-kortet eller prenumerera-kortet med. Böckerna får bara intromusiken ur `musik.sh`, inte slutmusiken, som annars skulle klippas av när bokens stängning är borta.

| Serie | Början | Slut |
|---|---|---|
| Djuren hittar på! | kritan börjar rita (scenens början). Ritningen är kvar: den är berättelsens första händelse, som i Mix 5 | efter *"Hej då, räven! Hej då, tandborstarna!"*; *"Hej då! Vi ses snart!"* och kritirisen bort |
| Kritans bok | från scenens början: boken ligger stängd, *"Titta! En bok"* och **boken öppnas, i alla fem** (Sanna 30/11: "keep book openings"). Bokens intromusik är kvar (0–9 s) | efter det sista hejet till en sak (*"Hej då, dammen!"*); *"Vi ses snart!"*, boken som stängs och kritirisen bort |
| Gissa | mixläget: kritan börjar rita direkt | mixläget: djuret lämnar bilden, ingen flagga, inget hej då |
| Pussel | båda filmerna från början; kontrollera att bara den första säger *"Ska vi lägga ett pussel?"* | efter sista svaret; *"Så fint! Hej då!"* bort om det finns |

Klipptiderna mäts i bygget (undertexterna finns för 055 och 057–066, resten ur scenernas `rader.json`). Ljudet tonas ut de sista 0,5 s, aldrig mitt i ett ord. Alla delar läggs på samma nivå (−15 LUFS).

## Kritövergångarna

**Godkänd 30/11** (Sanna: "much better"): skillen `kritovergang`, tre varianter (a klotter, b snurra, c regnbåge), `verktyg/kritovergang/`. Provet är `mix-6/svep-prov.sh`.

- **Varje skarv får en övergång**, 2,1 s, också mellan två Gissa och före och efter pusslen (i Mix 5 klipptes Gissa-paren rakt).
- **a** är grunden, **b** in i varje bok (öppnas mitt på pärmen), **c** in i de två pusslen och in i ett par delar till, aldrig tätare än var femte skarv.
- **Färgen hör till nästa del:** bokpärmens färg till böckerna (062 orange, 063 brun, 064 blå, 065 grön, 066 blå), rummets eller huvudsakens färg till Djuren hittar på!, teckningens färg till Gissa. Aldrig samma färg två gånger i rad.
- **Vartannat går åt andra hållet** (`-h`).

## Ordning

Långa berättelser blandas med korta lekar, samma figur är aldrig med i två berättelser i rad, och vantpusslet kommer före vantboken. Gissa gungan, hinken och sandlådan är inte med: de säger "Vad kan det vara?".

**Mix 6, höst och vinter**

**Sångerna (Sanna 1/12):** Lila sången (008) och Blå sången (012) är tillagda, hela och oklippta (44:37). De börjar vid kritans ritande. Lila slutar i sin egen kritiris, Blås instrumentala slut får hejdå-bilderna en gång till (`mix-6/bla-sangen.sh`). Introt är rött som miniatyren.

1. Intro
2. Zebran klär på sig
3. Gissa teckningen: snögubben
4. Vintern i boken
5. Gissa teckningen: hunden
6. Räven borstar tänderna
7. Gissa teckningen: grisen
8. Leoparden städar
9. Gissa teckningen: bilen
10. Lila sången
11. Gissa teckningen: fåret
12. Hösten i boken
13. Gissa teckningen: lövet
14. Lammet badar
15. Gissa teckningen: hästen
16. Blå sången
17. Gissa teckningen: hönan
18. Pussel: vattenkannan, glassen, vanten
19. Kaninen och vanten i boken
20. Gissa teckningen: flygplanet
21. Räven går och lägger sig
22. Prenumerera

**Mix 7, vår och sommar**

1. Intro
2. Räven plockar blåbär
3. Gissa teckningen: blomman
4. Gissa teckningen: päronet
5. Våren i boken
6. Gissa teckningen: katten
7. Gissa teckningen: ankan
8. Kaninen går på pottan
9. Pussel: badankan, paraplyet, tandborsten
10. Gissa teckningen: majsen
11. Tvättbjörnen bygger i sanden
12. Gissa teckningen: spaden
13. Gissa teckningen: paprikan
14. Katten tvättar händerna
15. Gissa teckningen: bussen
16. Gissa teckningen: tåget
17. Sommaren i boken
18. Gissa teckningen: glassen
19. Gissa teckningen: cykeln
20. Kaninen går till tandläkaren
21. Gissa teckningen: båten
22. Gissa teckningen: broccolin
23. Pandan leker ute
24. Prenumerera

## Kvar


1. Sanna godkänner mix 6 och mix 7 på feedbacksidan.
2. Uppladdning på YouTube (`youtube.md`), sedan filmerna till iCloud `Mixar/` med länkar tillbaka.
3. `mix-6/mix-6-forra.mp4` (utkastet på 72:20) raderas när båda är godkända.
