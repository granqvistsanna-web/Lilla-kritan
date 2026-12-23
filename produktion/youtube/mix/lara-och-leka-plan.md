# Två nya mixar: Lär dig och Leka – plan 2026-12-18 (utkast)

**Önskemål (Sanna 18/12):** *"plan new mix focus on learning and new mix focus on play"*. Planen ersätter C och F i [`nya-mixar-plan.md`](nya-mixar-plan.md) (17/12). Sedan dess har det kommit nya avsnitt: 091, 092, 096, 097, 099, 100 och tittut med fordonen. Och 074 A till Ö är arkiverad, så den kan inte vara med. Allt nedan är Claudes förslag tills Sanna har sagt ja.

Motorn är `scenmix.sh` (som Mix 6–10): ett intro, en kritövergång i varje skarv och prenumerera-kortet sist. Sångerna klipps aldrig. Böckerna tappar stängningen och "Vi ses snart!", utom den sista boken. Statusen kommer från `videos.json` (grenen data) den 18/12. Längderna är filernas längder, mät om när mixen byggs.

**Gissa-regeln:** en Gissa teckningen ligger alltid före den första video där saken syns, aldrig efter. Annars är svaret redan avslöjat. Lekmixen är svår här, eftersom bollen, hinken och rutschkanan finns i nästan alla lekavsnitt (räknat ur manusen 18/12). Därför ligger lekmixens Gissa tidigt, och några lekplats-Gissa (spaden, rutschkanan) är inte med.

| Mix | Namn | Ca längd | Klar att bygga? |
|---|---|---|---|
| Leka | Leka med djuren | 36 min | nästan: 091 och tittut med fordonen väntar på din granskning |
| Lär dig | Lär dig med Kritan | 30 min | nej: 086 finns bara som stillbilder och 096 som animatik |

Förslag: bygg **Leka** först, och **Lär dig** när 086 och 096 är klara (cirka en vecka).

---

## 1. Leka med djuren (ca 36 min)

Djuren leker med bollen, i sanden, på lekplatsen och i boken. Böcker och en tittut-sång, med Gissa teckningen emellan. Två böcker med samma figur ligger aldrig bredvid varandra (hunden i 021 och 091, sanden i 028 och 061).

| # | Del | Längd | Läge 18/12 |
|---|---|---|---|
| 1 | Intro "Leka", gul | 0:09 | nytt, `leka-mix/intro/` (kopia av Mix 10:s) |
| 2 | Gissa: bollen | 0:22 | live |
| 3 | Hunden leker (021) | 3:34 | live |
| 4 | Gissa: hinken | 0:24 | live |
| 5 | Leoparden bygger i sanden (028) | 3:59 | live |
| 6 | Gissa: gungan | 0:23 | live |
| 7 | Grodan och badbollen i boken (067) | 4:28 | schemalagd |
| 8 | Gissa: gungbrädan | 0:23 | live |
| 9 | Kulan rullar i boken (100) | 2:00 | klar |
| 10 | Gissa: sandlådan | 0:20 | live |
| 11 | Tittut med fordonen i sandlådan | 2:15 | **granska** |
| 12 | Hunden bygger en lekplats (091) | 4:20 | **granska** |
| 13 | Gissa: cykeln | 0:22 | live |
| 14 | Pandan leker ute (058) | 6:05 | schemalagd |
| 15 | Gissa: båten | 0:24 | live |
| 16 | Tvättbjörnen bygger i sanden (061) | 3:45 | schemalagd |
| 17 | Sommaren i boken (062), sist med hej då | 4:22 | schemalagd |
| 18 | Prenumerera | 0:06 | klart |

Ca 37:40 med böckernas stängningar, och ca 36 min utan dem.

### Utkast 1 (18/12 kväll), med sånger

Sanna 18/12: *"also some play songs?"* och *"former och fordon är väl också lite leka?"*. In: Lila sången (008, efter Gissa cykeln), Fyrkant, trekant, cirkel (085), Frukten dansar (094) och Båten guppar (089, efter Gissa båten). Stor och liten (086, gungbrädan) läggs in när den är klar. Fler fordonssånger väntar till fordonsmixen. Ordningen i `leka-mix/delar.sh` gäller före tabellen ovan: bollen → 021 → hinken → 028 → cykeln → 008 → gungan → 067 → 085 → gungbrädan → 100 → sandlådan → tittut med fordonen → 058 → 094 → 091 → båten → 061 → 089 → 062 → prenumerera. Ca 48 min.

### Utkast 3 (23/12), nyast först

Sanna 23/12: *"place the newer videos first and old last. remove hunden leker. panda playing last."* Ordning och klipptider: `leka-mix/delar.sh`. Hunden leker (021), Gissa hinken och Gissa gungbrädan är ute: hinken och sandlådan syns båda redan i första filmen, bollen och gungbrädan båda i den andra. Sångintro v2, 43:30. Miniatyren: pandan med bollen ur 058.

**Att kolla när mixen byggs:**
- 021 nämner sandlådan en gång och rutschkanan fyra gånger. Syns sandlådan i bild, flytta Gissa sandlådan till plats 2 och bollen till plats 4. Hinken tas då bort.
- Tittut med fordonen visar en lila hink. Det gör inget, eftersom Gissa hinken ligger långt före.
- Kritans musik slutade förut med en svart kritiris som krockade med kritövergången. Tittut med fordonen har fått Kritans musiks slut (kritringen, 18/12), så kolla skarven och frys den sista bilden om det behövs, som i Mix 9.
- 067 och 062 ligger redan i Mix 9 och ABC-mixen. Det gör inget i en temamix.

**Reserver:** Gissa spaden och Gissa rutschkanan. De syns i 021, 028 och 100, så de måste ligga först om de ska vara med.

**YouTube:** `Leka med djuren ⚽ Bollen, sandlådan och lekplatsen – barnprogram för små barn | Lilla Kritan`. Miniatyr: gul strimma, hunden med bollen, "36 min". Spellistor: Mixar – långa stunder med Lilla Kritan, Kritans bok.

---

## 2. Lär dig med Kritan (ca 30 min)

En sak att lära sig i varje del: siffror, former, motsatser, färger, bokstäver, och sist räkning i en berättelse. Sånger och böcker turas om, så det blir aldrig två sånger eller två böcker i rad. Elefanten och kycklingen finns i 086, 096 och 097. De ligger utspridda (plats 5, 8 och 11), och 097 kommer sist, eftersom den slutar med stor och liten igen och knyter ihop alla tre.

Sannas regel 6/12 (*räkning invävd*): bara en räknesång (084). I 099 räknas dinosaurieungarna en gång, inne i berättelsen.

| # | Del | Lär sig | Längd | Läge 18/12 |
|---|---|---|---|---|
| 1 | Intro "Lär dig med Kritan", gul | | 0:09 | nytt |
| 2 | Ett, två, tre (084) | siffror | 2:20 | schemalagd |
| 3 | Gissa: solen | rund, som cirkeln | 0:22 | klar (`GA-sol-16x9`) |
| 4 | Fyrkant, trekant, cirkel (085) | former | 2:40 | schemalagd |
| 5 | Motsatser i boken (096) | motsatser | 3:16 | **animatik** (pågår) |
| 6 | Pussel (`pussel-mix-6b`) | former, passa i | 1:52 | live |
| 7 | Kritan överraskar med färger (092) | färger | ca 6:18 (v2 kan bli annan) | **granska**, v2 pågår |
| 8 | Stor och liten (086) | stor och liten | 1:51 | **bara stillbilder** |
| 9 | Kritans ABC: A (ABC-a3) | bokstäver | 4:26 | live |
| 10 | Dinon och ägget (099) | räkna till fem | 4:15 | **granska** |
| 11 | Motsatser i boken 2 (097), sist med hej då | motsatser | 3:57 | **granska** |
| 12 | Prenumerera | | 0:06 | klart |

Ca 31:30 med böckernas stängningar, och ca 30 min utan dem.

**Att kolla:**
- Ingen Gissa före 092: där ritar kritan själv, och en Gissa teckningen före blir dubbelt.
- 084, 085 och 086 är Kritans musik och kan ha kritirisen sist. Frys den sista bilden som i Mix 9.
- Pusslet: kolla att `pussel-mix-6b` inte har något som 096 eller 092 visar precis efter. Annars tar vi `pussel-mix-6`.

**Reserver:** Räkna 01: Snögubbens knappar (`rakna-01`, 3:14, schemalagd 19/12, men vintrig), Fruktsallad (095, räkna till tio, pågår), Kulan rullar i boken (100, räknar och visar färger, ligger nu i lekmixen), Rosa, min favoritfärg (019).

**YouTube:** `Lär dig med Kritan 🔺 Siffror, former, färger och motsatser för små barn | Lilla Kritan`. Miniatyr: den gula "Lär dig …"-etiketten som på 081–085:s miniatyrer, elefanten och kycklingen, "30 min". Spellistor: Mixar – långa stunder med Lilla Kritan, Barnsånger för de minsta – sjung med.

---

## Att bestämma (Sanna)

1. Ordningen och delarna i båda mixarna.
2. Kulan rullar (100): i lekmixen (förslaget) eller i lärmixen?
3. Leka: är tittut med fordonen med, fast den är en sång och inte en bok?
4. Lär dig: vänta på 086 och 096, eller bygga nu utan dem (ca 25 min) och byta in dem senare?

## Steg

1. Sanna säger ja till ordningen.
2. Leka: intro och `delar.sh` i `leka-mix/`, klipptider för böckerna (öppningen kvar, stängningen bort utom i 062), utkast lokalt med `--snabb`.
3. Sanna granskar 091 och tittut med fordonen, slutbygget efteråt.
4. Lär dig: samma sak när 086, 096, 092 v2, 097 och 099 är godkända.
5. Ladda upp först när alla delarna har haft premiär som egna videor (som Mix 8 och 9).
