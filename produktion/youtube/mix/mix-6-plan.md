# Mix 6 – plan (2026-11-28, omgjord 2026-11-30)

**Önskemål (Sanna 30/11):** en ny mix med **pussel**, **Gissa teckningen**, **Djuren hittar på!** och **Kritans bok**. Alla intron och outron bort, så att mixen bara har **ett intro och ett outro**, men **böckernas öppningar är kvar**. **Fina kritövergångar** mellan delarna.

Från 28/11 gäller fortfarande: ingen Tittut alls, sex nya pussel, inget från Skogen i Gissa. **Ändrat:** sångerna 006 och 014 är borta, eftersom de inte är med i listan 30/11. 055, 059 och 066 är nya i listan.

**72:20** (Mix 5 är 68:47). Första bygget 30/11: `mix-6/satt-ihop.sh` → `mix-6/mix-6.mp4`, på feedbacksidan (mix-6).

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
| | 058 Pandan leker ute | 4:54 | slutrenderad 30/11 (godkänd i förhandsvisningen), slutfilmen på feedbacksidan |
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

- **Intro:** mixintrot, 9 s, Mix 5:s med ny titel: **"Mix · pussla, gissa och bläddra"** (förslag). Första delen börjar under introts eget kritsvep.
- **Outro:** 056 slutar som vanligt med *"Hej då! Vi ses snart!"* och kritirisen, sedan prenumerera-kortet och det vanliga outrot. Det är enda gången *"Vi ses snart!"*, kritirisen, kortet och outrot är med.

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

Längre berättelser blandas med korta lekar, samma figur är aldrig med i två berättelser i rad, vantpusslet kommer före vantboken och mixen slutar med läggdags.

1. Mixintro
2. 052 Zebran klär på sig
3. Gissa: katten
4. 065 Våren i boken
5. Gissa: blomman
6. 060 Kaninen går på pottan
7. **Pussel 1** (badankan, paraplyet, tandborsten)
8. 057 Katten tvättar händerna
9. 055 Räven borstar tänderna
10. Gissa: bussen + tåget
11. 062 Sommaren i boken
12. Gissa: glassen
13. 049 Kaninen går till tandläkaren
14. 058 Pandan leker ute
15. Gissa: hunden
16. 059 Räven plockar blåbär
17. 061 Tvättbjörnen bygger i sanden
18. 064 Vintern i boken
19. Gissa: snögubben
20. 053 Leoparden städar
21. 063 Hösten i boken
22. Gissa: lövet
23. 054 Lammet badar
24. Gissa: grisen + hästen
25. **Pussel 2** (vattenkannan, glassen, vanten)
26. 066 Kaninen och vanten i boken
27. 056 Räven går och lägger sig
28. Prenumerera + outro

## Steg

1. Sanna svarar på frågorna nedan och godkänner 058, 064, 065 och Gissa årstider på feedbacksidan.
2. ✅ Övergångsprovet (24 s), `mix-6/svep-prov.mp4`.
3. Gissa årstiderna i mixläget, slutrenderingar som saknas (molnet).
4. `mix-6/satt-ihop.sh` ur Mix 5:s, snabb version för granskning.
5. `qa-film.sh`, täta bilder och lyssning vid varje skarv.
6. Slutbygge, kapitel, miniatyr, YouTube-text med prenumerera-raden. Filmen flyttas till iCloud `Mixar/`. Datorn har ca 17 GB ledigt, så bygg en version i taget.

## Att bestämma (Sanna)

- **Sångerna 006 och 014:** bort, som planen säger?
- **Gissa årstider:** med, om de blir godkända?
