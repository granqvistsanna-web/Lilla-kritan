# Nya mixar – plan 2026-12-17 (utkast)

> **18/12:** C (Lär dig) och F (Leka) är omgjorda i [`lara-och-leka-plan.md`](lara-och-leka-plan.md).

**Önskemål (Sanna 17/12):** fler mixar: alla färgsånger, fordon, lärande för små barn, borsta tänderna, godnatt, leka och räkna. Allt nedan är Claudes förslag tills Sanna har sagt ja.

Motorn är `scenmix.sh` (som Mix 6–9): ett intro, en kritövergång i varje skarv, prenumerera-kortet sist. Sångerna klipps aldrig. Böckerna tappar sin stängning och sitt "Vi ses snart!" utom i den sista boken. Gissa teckningen ligger aldrig efter en video där samma sak syns (då är gissningen redan avslöjad). Statusen kommer från `videos.json` 17/12. Längderna är räknade ur filerna och ska mätas om när mixen byggs.

| Mix | Förslag på namn | Ca längd | Klar att bygga? |
|---|---|---|---|
| A | Alla färgsångerna | 35 min | ja, allt är live eller schemalagt |
| B | Fordon | 24–27 min | nästan: 087 och 089 väntar på din granskning |
| C | Lär dig med Kritan | 20 min | nej: 086 Stor och liten finns bara som manus |
| D | Borsta tänderna | 18 min | ja |
| E | God natt | 18–22 min | ja, om 040 får vara med |
| F | Leka | 29 min | ja |
| G | Räkna | 20 min | ja, men tunn (se nedan) |

Förslag på ordning att bygga: **A, D, F** först (allt är klart), sedan **B** när 087 och 089 är godkända, **E**, och sist **C och G** när 086 finns.

---

## A. Alla färgsångerna (ca 40 min) – Mix 10

Alla tio färgsånger i v2 i en mix. **Sanna 17/12:** *"gissa teckningen eller pussel mellan låtar"* och *"ska ha koppling till färg"*. Före varje sång kommer en Gissa teckningen där saken har **sångens färg**: barnet ser en röd tomat ritas, och sedan kommer Röda sången. Mönstret är alltid teckning, sedan sång, också före den första. Gissa ur Bokstäver tas inte med (de säger bokstaven). Pusslen har ingen tydlig färg och tas därför inte med. Turkos sist med sitt hej då, som i Mix 8.

| # | Del | Färg | Läge |
|---|---|---|---|
| 1 | Intro "Alla färgsångerna", röd | | nytt, `mix-10/intro/` (kopia av Mix 8:s) |
| 2 | Gissa: tomaten | röd | finns i mixläget |
| 3 | Röda sången (013) | | live |
| 4 | Gissa: hinken | blå | finns i mixläget |
| 5 | Blå sången (012, `mix-8/bla-sangen.mp4`) | | schemalagd |
| 6 | Gissa: bananen | gul | finns i mixläget |
| 7 | Gula sången (011) | | live |
| 8 | Gissa: auberginen | lila | klar, **mixläget renderas** |
| 9 | Lila sången (008) | | live |
| 10 | Gissa: apelsinen | orange | finns i mixläget |
| 11 | Orangea sången (006 v2) | | live |
| 12 | Gissa: gurkan | grön | finns i mixläget |
| 13 | Gröna sången (014 v2) | | schemalagd |
| 14 | Gissa: grisen | rosa | finns i mixläget |
| 15 | Rosa, min favoritfärg (019) | | live |
| 16 | Gissa: raketen (silverraketen ur 071, *"Raketen är silver."*) | silver | ny 17/12, `fordon/raket/` |
| 17 | Silversången (071) | | live |
| 18 | Gissa: kanelbullen | brun | finns i mixläget |
| 19 | Bruna sången (007 v2) | | live |
| 20 | Gissa: påfågeln (*"Påfågeln är turkos."*; Sanna 17/12: inte krabban, krabbor är sällan turkos) | turkos | ny 17/12, `djur/pafagel/` |
| 21 | Turkosa sången (070), sist | | live |
| 22 | Prenumerera | | klart |

Reserver i samma färg: röd jordgubben, paprikan, brandbilen; blå ingen fler; gul bussen, majsen; lila druvorna; orange moroten, ekorren; grön broccolin, grodan; rosa glassen; brun potatisen, igelkotten, svampen.

Ca 35 min sång och 10 × 23 s Gissa, alltså ca 40 min. Klipptiderna för lila, grön, orange, blå, silver och turkos tas ur `mix-8/delar.sh`. Röd, gul, rosa och brun mäts: början där kritan börjar rita och filmens eget kritsvep har försvunnit, slutet där prenumerera-kortet börjar.

Utan: 005 Rosa bilen (v1; 019 är rosa i v2), 009 Svarta loket och 010 Vita ballongen (bara plan).

YouTube: `Alla färgsångerna! 🎨 Lär dig färgerna med sång och gissa teckningen | Lilla Kritan`. Miniatyr: regnbågsstrimma eller tio kritor i strimman, "40 min". Spellistan "Färgsånger – lär dig färgerna".

## B. Fordon (ca 24 min, 27 med bussen)

> **25/12: ny ordning av Sanna**, nyast först, med en Gissa teckningen i varje mellanrum. Den gäller i stället för tabellen nedan och står i [`fordon-mix/delar.sh`](fordon-mix/delar.sh): 098, tittut med fordonen, 089, 087, 083, 082, 071, 013, 012, 011. Släpps tidigast efter 20 januari 2027, när tittut med fordonen är ute, och 098 behöver också sin egen premiär.

Kritans musik om fordon plus färgsångerna med fordon, med Gissa teckningen: fordon emellan (alla sju är live). Varje Gissa ligger före videon med samma sak, aldrig efter.

| # | Del | Läge |
|---|---|---|
| 1 | Intro "Fordon", röd | nytt |
| 2 | Traktorn kör (082) | klar |
| 3 | Gissa: tåget | live |
| 4 | Gula helikoptern (011) | live |
| 5 | Gissa: brandbilen | live |
| 6 | Tåget går (083) | klar |
| 7 | Gissa: flygplanet | live |
| 8 | Röd brandbil (013) | live |
| 9 | Gissa: cykeln | live |
| 10 | Flygplanet (087) | **granska** |
| 11 | Gissa: bilen | live |
| 12 | Blå mopeden (012) | schemalagd |
| 13 | Gissa: båten | live |
| 14 | Silverraketen (071) | live |
| 15 | Gissa: bussen | live |
| 15b | *(fråga)* Bussen hälsar på (003) | live, men v1 |
| 16 | Båten guppar (089), sist | **granska** |
| 17 | Prenumerera | |

081–084 slutade med en svart kritiris som krockade med kritövergången. Kolla samma sak på 087 och 089, och rendera utan irisen eller frys sista bilden (som i Mix 9). Traktorn kör (082) och Tåget går (083) är redan med i Mix 9. Det gör inget i en temamix.

YouTube: `Fordon för barn 🚜 Traktorn, tåget, flygplanet och båten | Lilla Kritan`.

## C. Lär dig med Kritan (ca 20 min)

Kritans musik om att lära sig saker, en sak i taget: siffror, former, stor och liten, bokstäver och en färg. Samma gula "Lär dig …"-etikett som på miniatyrerna till 081–085.

| # | Del | Läge |
|---|---|---|
| 1 | Intro "Lär dig med Kritan" | nytt |
| 2 | Ett, två, tre (084) | klar |
| 3 | Pussel (3 bitar, `pussel-mix-6`) | live |
| 4 | Fyrkant, trekant, cirkel (085) | **granska** |
| 5 | Kritans ABC: A (ABC-a3) | live |
| 6 | Stor och liten (086) | **bara manus** |
| 7 | Rosa, min favoritfärg (019) | live |
| 8 | A till Ö (074), sist | slutrenderad 13/12 |
| 9 | Prenumerera | |

Utan 086 blir den ca 17 min. Vänta på 086, eller bygg nu och lägg till 086 i en senare version.

YouTube: `Lär dig siffror, former och färger 🔺 Barnsånger för små barn | Lilla Kritan`.

## D. Borsta tänderna (ca 18 min)

Tre borstsånger och två berättelser om tänderna. Bra för kvällsrutinen.

| # | Del | Läge |
|---|---|---|
| 1 | Intro "Borsta tänderna", blå | nytt |
| 2 | Borsta, borsta, gulliga djur (030) | på YouTube |
| 3 | Räven borstar tänderna (055) | live |
| 4 | Borsta, borsta bondgården (031) | live |
| 5 | Pussel med tandborsten (pusslet ur Mix 7: badankan, paraplyet, tandborsten) | live |
| 6 | Kaninen går till tandläkaren (049) | live |
| 7 | Borsta, borsta dinosaurier (033), sist | live |
| 8 | Prenumerera | |

Utan: Borsta, borsta jul (038), som är julig, och 025 Katten borstar tänderna och 032 Apan, som inte är gjorda än. När de finns blir mixen ca 24 min.

YouTube: `Borsta tänderna med djuren 🪥 Barnsånger om att borsta tänderna | Lilla Kritan`.

## E. God natt (ca 18–22 min)

Lugn kvällsmix: djur som lägger sig, stjärnor och en vaggvisa. Ingen Gissa teckningen (för pigg), mjukare övergångar (kritövergången utan gnistor, eller molnövergången), introt och kortet med lägre musik.

| # | Del | Läge |
|---|---|---|
| 1 | Intro "God natt", mörkblå | nytt |
| 2 | Zebran går och lägger sig (026) | live |
| 3 | Blinka lilla stjärna (016) | live |
| 4 | Räven går och lägger sig (056) | live |
| 5 | *(fråga)* Leoparden går och lägger sig (040) | lucka 21 i julkalendern, kolla om den är julig |
| 6 | Kaninen och stjärnorna i boken (073), med hej då | schemalagd |
| 7 | Kaninen sover, ca 3 min ur `sov-gott/kaninen-sover` med vaggvisan | finns |
| 8 | Prenumerera, tyst | |

079 Leoparden säger god natt i boken är pausad och tas inte med.

YouTube: `God natt-mix 🌙 Djuren går och lägger sig | Lilla Kritan`. Beskrivningen kallar inte sångerna "lugna" (Sannas regel), men den får säga "för kvällen".

## F. Leka (ca 29 min)

Djuren leker ute, i sanden och med bollen, med Gissa teckningen: lekplatsen emellan (alla sju live). De två sandböckerna (028 och 061) ligger långt ifrån varandra. Gissa sandlådan, hinken och spaden kommer före dem.

| # | Del | Läge |
|---|---|---|
| 1 | Intro "Leka", gul | nytt |
| 2 | Hunden leker (021) | live |
| 3 | Gissa: sandlådan | live |
| 4 | Leoparden bygger i sanden (028) | live |
| 5 | Gissa: gungan | live |
| 6 | Grodan och badbollen i boken (067) | schemalagd |
| 7 | Gissa: rutschkanan | live |
| 8 | Pandan leker ute (058) | schemalagd |
| 9 | Gissa: hinken | live |
| 10 | Gissa: spaden | live |
| 11 | Tvättbjörnen bygger i sanden (061) | schemalagd |
| 12 | Gissa: gungbrädan | live |
| 13 | Gissa: bollen | live |
| 14 | Sommaren i boken (062), sist med hej då | schemalagd |
| 15 | Prenumerera | |

YouTube: `Leka med djuren ⚽ Barnprogram om att leka ute | Lilla Kritan`.

## G. Räkna (ca 20 min) – tunn

Det finns bara en räknesång (084). Sannas regel 6/12: mycket räkning gör att barnet tappar intresset, så räkningen vävs in i berättelser, en räkning per film. Den här mixen är därför böcker där djuren räknar en gång, med 084 i mitten. Låga tal först, och till tio sist.

| # | Del | Räknar |
|---|---|---|
| 1 | Intro "Räkna med Kritan" | |
| 2 | Räven borstar tänderna (055) | ett, två, tre |
| 3 | Båten guppar (089) | **granska** |
| 4 | Räven och äpplena i boken (069) | äpplena |
| 5 | Ett, två, tre (084) | sången |
| 6 | Hösten i boken (063) | |
| 7 | Fyrkant, trekant, cirkel (085) | hörnen, **granska** |
| 8 | Leoparden matar djuren i boken (075), sist | djuren |
| 9 | Prenumerera | |

Problem: 075, 067, 065 och 084 är redan med i Mix 9, och 084 och 085 är också med i C. **Förslag:** slå ihop G med C till en "Lär dig"-mix nu, och gör en egen räknemix först när det finns en sång till (till exempel 086 eller en räknesång till tio).

### G2. Räkna och matte (skiss 2026-12-27, inget bestämt)

Sanna 2026-12-27: *"i would like to do a counting and math mix at some point"*. De sex korta mattefilmerna ([`korta/manus.md`](../../kritans-matte/korta/manus.md)) löser det som gjorde G tunn: de ligger mellan filmerna, en i varje mellanrum. Ordningen är Claudes förslag.

| Film | Matten | Inslaget efter |
|---|---|---|
| Ett, två, tre (084) | sången | Älgens äpplen |
| Dinon och ägget (099) | räkna till fem | Ankungarna |
| Älgen dukar till fika (125) | räcker det? | Lastbilen på guppet |
| Fyrkant, trekant, cirkel (085) | former | En banan till två |
| Snögubbens knappar (räkna 01) | räkna till fem | Tåget |
| Räven och äpplena i boken (069) | äpplena | Glasstornet |
| Fruktsallad (095), sist | räkna till tio | prenumerera och outro |

- Uppskattad längd ca 25–30 min. Inte uträknad: inslagen och 125 är inte klara.
- Samma fråga ligger aldrig två gånger i rad, och äppelinslaget ligger långt från 069.
- Snögubben är vintrig. På sommaren byts den mot en annan räknebok.
- Mycket räkning i rad kan trötta barnet (Sannas regel 6/12). Mixregeln om 2–3 sorters inslag per mellanrum (25/12) talar för att blanda in Gissa ljudet eller ett pussel också.
- Kontrollera före bygget att 085, 095 och 099 är godkända, och vilka som redan ligger i andra mixar (084 är med i Mix 9).

---

## Att bestämma (Sanna)

1. Vilka mixar först (förslaget: A, D, F).
2. B, D och E: får äldre avsnitt vara med (003 bussen, 030 borsta, 016 blinka)? Mix 6–9 har bara v2.
3. E: är 040 Leoparden går och lägger sig julig?
4. G: egen räknemix, eller ihop med C?
