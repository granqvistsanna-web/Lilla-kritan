# Räkna-short 01 – Snögubbens knappar (prov)

Första provet av den nya räkneformen (Sanna 2026-12-05: *"current räkna is too boring, we need to rethink it"*): räkningen händer **inne i en liten berättelse** i stället för på en tom scen. Byggd på **Kritans bok** ([`format/kritans-bok.md`](../../../../../format/kritans-bok.md)): vinterboken, kaninen (vinter = kaninen) och snögubben av tre bollar från [064](../../../../../avsnitt/064-vintern-i-boken/manus.md). Liggande 16:9 (1920 × 1080, Sanna 5/12: *"should not be short standing up format"*), ca 110 s, sista bilden = första. Det som är godkänt står i [`format/rakna.md`](../../../../../format/rakna.md) under *Räkna i en berättelse*.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ⏳ väntar på Sanna | den här filen |
| 2 · Rekvisita | – inga nya bilder: knapparna ritas i kod, allt annat finns (064) | |
| 3 · Röst | Omgång 4 (5/12 natt, Sanna ja till replikerna): 26 *"Hur många fåglar?"* och 27 *"Och en till …"*, en fil per replik med `eleven-repliker.py` (v4, Malin), whisper hör *"Hur många fåglar?"* och *"Och en till."* ([`rost-4.txt`](rost-4.txt)). 15 repliker i tagning 1; tagning 2 (5/12, Sanna ja): 8 nya, intro och fåglarna, v4, delad vid pauserna (18, 22, 23 klippta för hand). Räkneorden för fåglarna är 02–06 igen. Omgång 3 (5/12 kväll): 24 "Hur många knappar ska snögubben få?" och 25 "Hej då, kaninen! Hej då, fåglarna!" (snöflingornas två repliker spelades in men togs bort med snöflingorna), en fil per replik med `eleven-repliker.py`, whisper rätt på alla fyra | [`rost.txt`](rost.txt), [`rost-2.txt`](rost-2.txt), [`rost-3.txt`](rost-3.txt), `produktion/ljud-original/roster/rakna-snogubbens-knappar/malin-tagning-2.mp3` |
| 4 · Ljud | – bara befintliga (kaninens familj, `pop`, `glimt`, `krita-ritar`, `vinterljud-2`) | |
| 6a · Stillbilder | omgång 4 kollade av Claude (se nedan). Omgång 3 (5/12 kväll): fåglarna landar och räknas i trädet (närbild), hej då med kaninen och fåglarna i bild, "Hur många knappar ska snögubben få?" före ritandet, närbilder i introt, snöhögen med knappen längre bort, lätt snöfall, fyra granar till. Snöflingorna att räkna provades och togs bort ("not very clear"). Omgång 2 (16:9, intro, räknaren, fåglarna) var godkänd | `scen/` |
| 6b · Förhandsvisning | ⏳ väntar på Sanna: omgång 12, `--snabb`, 194,3 s, med bokens musik (se *Omgång 12*). qa-film utan anmärkningar. Fnisset i `kul` gick över klippet till närbilden (flaggat 172,2 s): klippet väntar nu tills fnisset är slut (+1,4 s); bara `kul` till slutet renderades om (169,8 s–) och skarvades på, förra i `scen/aldre/scen-omgang12-fore-kul.mp4`. Omgång 11: 181,2 s. Tidigare: omgång 4, 16:9 `--snabb`, 110,3 s, första räkningen (rad `rita`) börjar 29,1 s. Förra versionen i `scen/aldre/scen-fore-ideer.mp4`. Omgång 3: ca 100 s, kaninens ljud ett i taget (aldrig ovanpå varandra eller under Malin). Omgång 2 (85,4 s) var godkänd | `scen/scen.mp4`, `scen/scen-qa.jpg` |

## Omgång 12 (7/12): musik, "Då är snögubben klar!", räkna fåglarna med en fråga

Sanna 7/12 (feedback på omgång 11): *"add music"* (0:02); *"maybe malin says, då är snögubben klar, kaninen skakar på huvudet, nähä vad saknas?"* och *"polish script"* (0:21); *"add something like vad många kompisar, hur många är de? vi räknar"* (2:23).

**Vad som ändras**

- **Musik:** Kritans boks musik (`assets/ljud/musik/kritans-bok.m4a`, samma som i alla böcker) med `produktion/three-rum/popupbok/musik.sh`: från första bilden, när boken öppnas, tonas ut ca 9 s in och sänks under Malin; slutet med sista tonen när pärmen slår igen. Ingen ny musik.
- **0:21, `har` → `saknas`:** efter *"Och två ögon."* klipp ut så att hela snögubben syns: *"Då är snögubben klar!"* Kaninen skakar på huvudet (öronen släpar efter) med ett frågande ljud. Närbild på kaninen: *"Nähä? Vad saknas då?"* (ersätter 46 *"Vad saknas?"*). Sedan som förut: kaninen pratar och pekar på magen, *"Vad sa du?"*, *"Just det! Knappar av stenar."*
- **2:23, `familj`:** när den blå fågeln har landat hos de andra: *"Vad många kompisar!"* (fåglarna kvittrar), *"Hur många fåglar?"* (alla fåglar tittar mot oss, 1 s paus), *"Vi räknar!"*, sedan *"En … Fem"* och *"Fem fåglar!"* som förut.
- Filmen blir ca 7 s längre (ca 188 s).

**Malins nya repliker (v4, en fil per replik med `eleven-repliker.py`)**

```
64-da-ar-snogubben-klar  [happy] Då är snögubben klar!
65-naha-vad-saknas  [curious] Nähä? Vad saknas då?
66-vad-manga-kompisar  [happy] Vad många kompisar!
67-hur-manga-faglar  [curious] Hur många fåglar?
68-vi-raknar  [happy] Vi räknar!
```

*"Hur många fåglar?"* finns redan (26, tagning från 5/12), men spelas in igen i samma omgång så att de tre replikerna låter likadant. Används inte längre: 46.

**Inspelad 7/12 (Sanna: "Ja, spela in"):** 5 repliker i [`rost-12.txt`](rost-12.txt), v4, Malin, whisper rätt på alla (65 hörs som *"Nähe, vad saknas då?"*), längderna i `tider.json`. **Byggd:** ny rad `klar` (4,5 s, vyn `nara`): kaninen skakar på huvudet två varv på 1,8 s (riggens `skak`, öronen släpar) med `kanin-ny-mmm-3`. I `familj` kommer de tre replikerna efter att den blå landat, ett pip efter *"Vad många kompisar!"*. Fåglarna vänder sig inte mot oss (urklippen vänds inte). Musiken läggs på efter renderingen med `musik.sh`.

## Omgång 11 (6/12): nytt ledset kaninljud, putsning efter djup QA

Sanna 6/12 (feedback på omgång 10, 1:20): *"improve sad sound, create new sad bunny sound"*, och djup QA med putsning.

- **Nytt ledset ljud:** `kanin-ledsen-1` är nu genererat i ElevenLabs (4 tagningar, prompt i `assets/ljud/effekter/README.md`): ett mjukt "aww" i kaninens röst som sjunker, 0,8 s, i stället för det sänkta *mmm*. Det kommer när kaninen nickar (0,25 s senare än förut), volym 0,55.
- **Öronen hänger** när kaninen är ledsen med fågeln (manuset sa hängande öron, men de stod upp).
- **Pipan försvann en kort stund** i början av närbilden där kaninen blåser: tassen gömde sig bakom kroppen när den bytte till framsidan (riggens byte), vilket syntes i närbilden. Nu börjar närbilden med tassen redan framför kroppen och för pipan till munnen, och ingen glidning från förra raden över klippet.
- QA: `qa-film.sh` och `qa-scen.py` utan anmärkningar på omgång 10 (inget svart, fruset, tyst, ingen avklippt röst).

## Omgång 10 (6/12): ledset ljud, chockad kanin, pipan i tassen, tydligare pip

Sanna 6/12 (feedback på omgång 9): ledset ljud för kaninen (1:20), kaninen ser chockad ut (1:42), bättre grepp om pipan och blåsmun (1:56), tydligare fågelljud (2:03).

- **Ledset ljud:** när kaninen blir ledsen med fågeln hörs ett litet ledset *mmm* (`kanin-ledsen/kanin-ledsen-1`, gjort ur `kanin-ny-mmm-2`: sänkt och fallande, lite vibrato; inget genererat).
- **Chockad:** på *"Kan du pipa, kaninen?"* blir kaninen chockad (jag?!) i 1,4 s: stora ögon, höjda bryn, o-mun, öronen upp, ett litet ryck och tassarna mot magen, med kaninens frågande ljud (`kanin-ny-fragande-2`). Sedan försöket som förut.
- **Pipan i tassen:** när kaninen tagit pipan sitter den i tassen som riggens sak (som muggen i 022): tassen kommer fram framför kroppen och håller pipan underifrån, så att den röda kroppen syns, och förs till munnen. Blåsmun: liten rund mun, kniptade ögon och kinderna blåses upp på varje pip. Efteråt håller kaninen pipan framför magen.
- **Pipen långt bort:** klara `fagel-pip-1` och `-2`, starkare, i stället för det svaga `fagel-pip-4`.
- Filmen blir 1,4 s längre.

## Omgång 9 (6/12): kaninen bryr sig om fågeln, mjukare rörelser

Sanna 6/12 (feedback på omgång 8, 1:47): *"improve bunny rig overall a bit more fluid and also show compassion for bird"*.

- **Kaninen blir ledsen med fågeln:** efter tåren klipp ut (`nara`) till kaninen och fågeln, 2,8 s: kaninen får ledsna bryn och hängande öron, tittar på fågeln, lutar sig mot den med tassarna mot magen och nickar sakta. Sedan det tomma trädet som förut.
- **Kaninen tröstar fågeln:** i början av raden `kanin`, före *"Kan du pipa, kaninen?"* (2,4 s): kaninen lutar sig mot fågeln, sträcker fram tassen mot den och ler varmt; fågeln lyfter huvudet lite. Sedan försöker kaninen pipa, så hjälpen kommer ur omtanken.
- **Mjukare kanin i hela filmen:** byten mellan raderna glider över 0,45 s i stället för att hoppa, och ett lugnt liv ligger ovanpå allt: kroppen gungar från fötterna, huvudet följer efter, öronen och lediga armar sist (receptet i lk-figur 3c, i fas, ingen fjäder). Svagare när kaninen är ledsen eller blåser i pipan, inget armgung när en arm pekar, vinkar eller klappar.
- Inga nya repliker eller ljud. Filmen blir 5,2 s längre.

## Omgång 8 (6/12): en tår och ett nytt slut

Sanna 6/12 (feedback på omgång 7): en liten tår från ögat (1:17); bättre outro där Malin bygger upp hej då, t.ex. *"Vilken kul dag!"*, *"Vad sa du, kaninen? Ska du gå in och värma tassarna?"*, *"Bra idé!"* (2:26). Sanna: "fixa resten". Noterna från omgång 6 bockades av, omgång 7 hade redan fixat dem.

- **Tåren:** i närbilden på den ledsna fågeln, direkt efter nicken, växer en liten ljusblå droppe med vit kant fram under ögat, rinner ner över kinden och tonas bort (1,6 s), före klippet till det tomma trädet.
- **Ny rad `kul` före `hejda`:** alla i bild, *"Vilken kul dag!"*, kaninen fnissar. Klipp till närbild: kaninen huttrar, *brr* (`kanin-ny-brr-1`), och gnider tassarna framför magen. *"Vad sa du, kaninen?"* *"Ska du gå in och värma tassarna?"* Kaninen svarar ja och skuttar. *"Ja, bra idé!"* (21). Sedan klipp ut till alla: *"Hej då, snögubben!"* direkt (fnisset i början av `hejda` borta), *"Hej då, kaninen! Hej då, fåglarna!"*.

**Malins nya repliker (v4, en fil per replik, [`rost-8.txt`](rost-8.txt)), whisper rätt på alla tre**

```
61-vilken-kul-dag  [happy] Vilken kul dag!
62-vad-sa-du-kaninen  [curious] Vad sa du, kaninen?
63-varma-tassarna  [warm] Ska du gå in och värma tassarna?
```

Förra filmen i `scen/aldre/scen-omgang7.mp4`.

## Omgång 7 (förslag 6/12): lugnare tempo, vinden tar en knapp, fågeln hittar den

Sanna 6/12 (feedback på omgång 6): gnistorna på snögubben är för mycket, kameran ska röra sig lite och långsammare (0:13); putsa manuset (0:15); *"Sen är snögubben klar"* låter fortfarande konstigt (0:33); vinden kan blåsa bort sista knappen (0:50); fågeln tydligare ledsen (1:02) och svara *piip* (1:08); tydligare manus (1:26); bättre animation när kaninen håller och blåser i pipan, närmare bild, och ljudet syns från pipan (1:32–1:33); tempot för snabbt, mer tid för reaktioner (1:36); tydligare att någon svarar (1:42); ingen stor studs när fåglarna landar (1:44); räkna *"en"*, inte *"ett"* (1:53); upprepa fem fåglar och fem knappar (2:01); *"Nu är fågeln med sina kompisar"* (2:04).

**Vad som ändras**

- **Inga glimtar på snögubben.** Kameran glider långsamt till varje sak när den sägs (halsduken, armarna, moroten, ögonen) och stannar en stund. Armarna vickar och ögonen blinkar som förut.
- **"Sen är snögubben klar" bort.** *"Just det! Knappar av stenar."* och sedan direkt *"Hur många knappar ska snögubben få?"*.
- **Räkningen med "en":** *"En. Två. Tre. Fyra. Fem."* både för knapparna och fåglarna (en knapp, en fågel). Ny fil för *"En."*.
- **Vinden tar den femte knappen, fågeln kommer med den.** Efter *"Fem knappar!"* blåser en vindpust (snö yr), den femte knappen lossnar och rullar bort ut ur bild, snögubben ser förvånad ut. *"Oj! Knappen blåste bort!"* Paus. Fågeln flyger in med knappen i näbben, *"Oj, vem är det?"*, sätter dit den och landar på armen. *"Fågeln hittade knappen! Tack, fågeln!"* Kaninen klappar. Då har fågeln ett skäl att vara där, och knapparna räknas inte om.
- **Fågeln tydligt ledsen:** huvudet ner, vingarna hänger, ögonen halvslutna med ledsna bryn, den sjunker ihop längre och sitter stilla. På *"Är fågeln ledsen?"* nickar den och svarar med ett litet ledset *piip*.
- **Fågeln kan inte pipa, tydligare:** på *"Ska du ropa på dem?"* försöker den pipa men det spricker till ett hest *krr*, två gånger.
- **Kaninen försöker pipa:** *"Kan du pipa, kaninen?"* (i stället för *"Kan kaninen låta som en fågel?"*). Kaninen tar tassarna till munnen och försöker, det blir kaninens eget ljud.
- **Pipan i närbild:** kaninen håller pipan med båda tassarna, kinderna blåses upp, pipan skakar lite på varje pip och små kritstreck (ljudbågar) går ut från pipan.
- **Någon svarar, tydligare:** tyst, sedan två pip långt bort med små ljudbågar från trädet i kanten av bilden. Kaninen spetsar öronen, fågeln vänder sig mot ljudet, sedan *"Oj! Någon svarar!"*.
- **Mjuk landning:** fåglarna landar utan stor studs, en liten sättning i grenen.
- **Slutet:** när alla firar visas hela bilden: *"Fem fåglar och fem knappar!"* (fåglarna hoppar, knapparna glimtar), sedan *"Nu är fågeln med sina kompisar."* (i stället för *"inte ensam"*).
- **Tempot:** 0,9 s luft mellan replikerna i stället för 0,6, och ett reaktionsslag (1–1,5 s) efter varje händelse: vindpusten, fågeln som kommer, krr, kaninens försök, pipan, svaret. Filmen blir ca 150–160 s.

**Inspelad 6/12 (Sanna: "Ja, spela in"):** 6 repliker i [`rost-7.txt`](rost-7.txt), v4, Malin, whisper rätt på 56–60, `qa-scen.py --rost` utan fel, längderna i `tider.json`. *"En."* ensamt hörs som *"N"*/*"M"* av whisper (en bokstav), så fyra tagningar prövades före *"två, tre"*: tagning C hörs som *"En, två, tre"* och ligger i filmen, den första som *"1, 2, 3"* (`alt/55-en-tagning-a.m4a`). [`provlyssna-7.m4a`](provlyssna-7.m4a) har de nya replikerna med grannarna i filmens ordning, 0,9 s mellan (68,4 s). Scenen är inte ombyggd än.

**Byggd 6/12 (Sanna: "Ja, bygg"), `--snabb`, 162,9 s.** Ny rad `vind` (pusten, vindstreck, snön yr, knappen vickar, lossnar och flyger ut till vänster, snögubben med o-mun tills knappen sitter igen). I `fagel` kommer fågeln med knappen under fötterna, trycker dit den (glimt) och hoppar upp på armen. *"Hej, fågeln!"* (29) används inte längre: kaninen vinkar och säger hej efter *"Tack, fågeln!"*. Den ledsna fågeln: huvudet mer ner, mer hopsjunken, halvslutna ögon och ledsna bryn, nickar två gånger och svarar med `fagel-ledsen-1`. Försöken att ropa är `fagel-sprucket-1` (ett pip som spricker till krr). Ljudbågar från pipan och från trädet i bildens kant. Fåglarna landar utan studs (grenen sätter sig lite) och hoppar mindre. Räknaren visar 5 tills knappen blåser bort. Förra filmen i `scen/aldre/scen-omgang6.mp4`, koden i git.

**Malins nya repliker (v4, en fil per replik, `rost-7.txt`)**

```
55-en  [warm] En.
56-knappen-blaste-bort  [surprised] Oj! Knappen blåste bort!
57-fageln-hittade-knappen  [happy] Fågeln hittade knappen! [warm] Tack, fågeln!
58-kan-du-pipa  [curious] Kan du pipa, kaninen?
59-fem-faglar-fem-knappar  [happy] Fem fåglar och fem knappar!
60-med-sina-kompisar  [warm] Nu är fågeln med sina kompisar.
```

Används inte längre: 02 (*"Ett."*), 41, 48, 53.

**Nya ljud (ur befintliga, inget genererat):** vindpust (Openverse CC0 eller `vind` om det finns), fågelns ledsna *piip* (`fagel-pip` sänkt och långsammare), det spruckna pipet (ett kort pip som går över i `fagel-hes-1`).

## Omgång 6 (förslag 6/12): kaninen kommer på knapparna, fåglarna räknas

**Inspelad 6/12 (Sanna: "Ja, spela in"):** 13 repliker i [`rost-6.txt`](rost-6.txt), v4, Malin (`--rost zyfJspwEDo0sxPeFmtsn --sprak sv`), whisper rätt på alla, `qa-scen.py --rost` utan fel, längderna i `tider.json`. [`provlyssna-6.m4a`](provlyssna-6.m4a) har alla repliker i filmens ordning med 0,6 s mellan (93,5 s). Scenen är inte ombyggd än.

**48 omgjord 6/12** (Sanna: *"sen is oddly spoken need new take"*): tagning A ligger i filmen, B i `assets/ljud/roster/rakna-snogubbens-knappar/alt/48-tagning-b.m4a`, båda i [`provlyssna-48.m4a`](provlyssna-48.m4a) efter 47.

**Byggd 6/12 (Sanna: "Ja, bygg"), `--snabb`, 135,7 s.** Nya rader `har`, `saknas`, `hurmanga` (i stället för `inga`, `prat`, `bra`); `ropa` med två krr (det andra svagare, fågeln sträcker sig mindre); `kanin` med Malins fråga först och tassen vid munnen; `familj` med *"Där kommer kompisarna!"*, räkning från vänster i trädet (varje fågel hoppar på sitt ord) och räknaren i hörnet. Glimtar på halsduken, armarna (som vickar), moroten och ögonen (som blinkar). Förra filmen i `scen/aldre/scen-omgang5.mp4`, koden i git.

Valt utan att fråga: kaninen har inga korta ljud, så den räcker upp tassen med ett *ja* (`kanin-ny-ja-3`) i stället för fem små ljud. Knapparna var redan svarta stenar (Sanna 5/12), så *"Knappar av stenar"* stämmer med bilden.

Sanna 6/12 (feedback på omgång 5): *"first malin should not suggest knappar, bunny should say it. maybe first note what snögubbe has, a red halsduk, arms, nose carrot eyes. whats missing. right, knappar av stenar sen är den klar. hur många knappar ska den ha då? kaninen föreslår fem … gör det mer tydligt att fågeln inte kan göra läten. och att kaninen försöker låta som en fågel och räkna fåglarna istället för en till en till flera gånger. och kalla fågelns familj kompisar istället."*

**Vad som ändras**

- **Snögubben gås igenom först.** Efter *"Vad fin!"* pekar Malin ut det snögubben har, en sak i taget med en kort glimt på saken när den sägs (bilden på orden): halsduken, armarna, moroten, ögonen. Sedan *"Vad saknas?"* och kaninen pratar och pekar på magen. Malin föreslår aldrig knappar (01 och 20 används inte längre).
- **Kaninen föreslår fem.** *"Hur många knappar ska snögubben få?"*, kaninen funderar (mmm) och räcker upp tassen med ett ja, Malin: *"Fem? Ja, fem knappar!"*. Sedan räkningen som förut.
- **Fågeln kan inte pipa, tydligare.** Fågeln försöker två gånger: ett hest *krr*, sedan ett ännu mindre. *"Oj! Fågeln kan inte pipa."* · *"Den har ont i halsen."*
- **Kaninen försöker låta som en fågel.** Malin frågar, kaninen sätter tassarna vid munnen och blåser, det blir kaninens eget ljud. *"Det låter som en kanin!"* (34, som förut).
- **Kompisar, inte familj.** 31 spelas in igen med *"kompisar"*. *"Hela familjen!"* (40) och *"Där kommer en fågel!"* / *"En till!"* (38, 39) används inte.
- **Fåglarna räknas.** Fyra fåglar landar i trädet en i taget (var och en piper, inga ord), den lilla fågeln flyger dit, *"Där kommer kompisarna!"* kommer när den första landar, och när alla fem sitter: *"Ett. Två. Tre. Fyra. Fem."* (02–06) med räknaren i hörnet, *"Fem fåglar!"* (23).

**Så går det till**

| Rad | Bild | Malin |
|---|---|---|
| oppna, hej, gjort, fin | Som omgång 5 | Hej kaninen! · Har du gjort en snögubbe? · Vad fin! |
| har | `nara`, glimt på varje sak när den sägs | Snögubben har en röd halsduk. · Och två armar. · En morot till näsa. · Och två ögon. |
| saknas | Kaninen tittar, funderar, pratar och pekar på magen | Vad saknas? · Vad sa du? · Just det! Knappar av stenar. · Sen är snögubben klar. |
| hurmanga | Närbild på kaninen: funderar (mmm), räcker upp tassen och svarar | Hur många knappar ska snögubben få? · Fem? Ja, fem knappar! |
| rita, fem | Som omgång 5 | Ett … Fem. · Fem knappar! |
| fagel | Som omgång 5 | Oj, vem är det? · Hej, fågeln! |
| ledsen | Som omgång 5 | Är fågeln ledsen? · Fågeln är ensam. Den vill ha sina kompisar. |
| ropa | Fågeln öppnar näbben: *krr*. Försöker igen: ännu mindre *krr* | Ska du ropa på dem? · Oj! Fågeln kan inte pipa. · Den har ont i halsen. |
| kanin | Kaninen tittar upp, tassarna vid munnen, blåser: kaninljud. Fågeln tittar förvånat | Kan kaninen låta som en fågel? · Det låter som en kanin! |
| pipa, blasa, svar | Som omgång 5 | Kritan ritar en pipa! · Pip-pip! Den låter som en fågel! · Oj! Någon svarar! |
| kompisar | Klipp till trädet. Fyra fåglar landar en i taget och piper, den lilla flyger dit. Räknaren 1–5 | Där kommer kompisarna! · Ett … Fem. · Fem fåglar! |
| fira, hejda, stang | Som omgång 5 | Nu är fågeln inte ensam. · Hej då, snögubben! · Hej då, kaninen! Hej då, fåglarna! |

**Malins nya repliker (v4, en fil per replik, [`rost-6.txt`](rost-6.txt))**

```
42-rod-halsduk  [happy] Snögubben har en röd halsduk.
43-tva-armar  [happy] Och två armar.
44-morot-nasa  [happy] En morot till näsa.
45-tva-ogon  [happy] Och två ögon.
46-vad-saknas  [curious] Vad saknas?
47-knappar-av-stenar  [happy] Just det! Knappar av stenar.
48-sen-ar-den-klar  [warm] Sen är snögubben klar.
49-fem-ja-fem  [curious] Fem? [happy] Ja, fem knappar!
50-ensam-kompisar  [warm] Fågeln är ensam. Den vill ha sina kompisar.
51-kan-inte-pipa  [surprised] Oj! Fågeln kan inte pipa.
52-ont-i-halsen  [warm] Den har ont i halsen.
53-lata-som-fagel  [curious] Kan kaninen låta som en fågel?
54-dar-kommer-kompisarna  [happy] Där kommer kompisarna!
```

Återanvänds: 02–07, 15–19, 23, 24, 25, 28, 29, 30, 32, 34–37, 41. Används inte längre: 01, 20, 21, 31, 33, 38, 39, 40.


## Omgång 5 (förslag 6/12): mindre räkning, mer berättelse

**Byggd 6/12 (Sanna: "Yes, record and build").** Rösten: 14 nya repliker i [`rost-5.txt`](rost-5.txt), v4, Malin, whisper rätt på alla (38 ändrad till *"Där kommer en fågel!"*: *"Där kommer en!"* hördes som *"Där kommer den!"*). Fågelns hesa krr är `fagel-hes/fagel-hes-1` (ur `fagel-pip-4`, sänkt, tremolo, filtrerad). Scenen: raderna `hurmanga`, `hopp`, `hoppsan`, `gissa`, `fyra`, `var`, `dar`, `fem2`, `faglar`, `igen` och snöhögen är borta; nya rader `fagel`, `ledsen`, `ropa`, `kanin`, `pipa`, `blasa`, `svar`, `familj`, `fira`. 110,8 s. Förra filmen i `scen/aldre/scen-omgang4.mp4`, koden i git.

Valt utan att fråga (ändras om Sanna vill): **pipan** är en vanlig röd visselpipa (munstycke, rund kropp, mörkt fönster) i halsdukens röda, ritad i kod; **titeln** är kvar; **ploppet och ekot** är borta helt.

Sanna 6/12: *"videos with too much focus on counting my child loose interest … tone down counting and add more plot lines. maybe bird feels lonely and need to call family but has a sore throat so kritan draws something that makes bird noise so 4 more birds come and bunny celebrate"*.

**Vad som ändras.** Knapparna räknas **en gång** (kritan ritar dem, räknaren i hörnet). Ploppet, gisspausen, omräkningen till fyra och hämtningen av knappen (raderna `hurmanga`, `hopp`, `hoppsan`, `gissa`, `fyra`, `var`, `dar`, `fem2`, ca 50 s) tas bort. I stället kommer **fågelns berättelse**: en liten fågel är ensam, vill ropa på sin familj men har ont i halsen, kritan ritar en pipa som låter som en fågel, fyra fåglar kommer och alla firar. Fåglarna räknas inte ord för ord: de kommer en i taget (*"En till!"*) och talet sägs en gång på slutet (*"Fem fåglar!"*). Räknaren i hörnet syns bara för knapparna.

**Kärnan**

| | |
|---|---|
| **Figurer** | kaninen, den lilla blå fågeln (2 figurer), snögubben (sak), fyra fåglar till (flocken, som i omgång 4) |
| **Problem 1 (litet)** | snögubben har inga knappar → kritan ritar fem, vi räknar en gång |
| **Problem 2 (berättelsen)** | fågeln är ensam och kan inte ropa, den har ont i halsen |
| **Kritan hjälper** | ritar en liten pipa, kaninen blåser, det låter som en fågel |
| **Det roliga** | kaninen försöker ropa själv men låter som en kanin; fågelns hesa lilla pip |
| **Talet** | fem, men som en del av berättelsen: fem knappar, fem fåglar |

**Så går det till (ca 100 s, tiderna räknas ur raderna)**

| Rad | Bild | Malin |
|---|---|---|
| oppna | Boken öppnas | – |
| hej, gjort, fin | Som omgång 4 | Hej kaninen! · Har du gjort en snögubbe? · Vad fin! |
| inga, prat, bra | Som omgång 4 | Oj! Snögubben har inga knappar. · Vad sa du? … Ska du sätta på knappar nu? · Ja, bra idé! |
| rita, fem | Kritan kommer direkt (ingen fråga om antalet), ritar fem knappar, räknaren 1–5 | Ett. Två. Tre. Fyra. Fem. · Fem knappar! |
| fagel | Den lilla blå fågeln landar på snögubbens pinnarm. Kaninen och snögubben tittar | **Oj, vem är det?** · **Hej, fågeln!** |
| ledsen | Närbild: fågeln sitter hopkrupen och tittar mot det tomma trädet | **Är fågeln ledsen?** … **Fågeln är ensam. Den vill ha sin familj.** |
| ropa | Fågeln öppnar näbben: bara ett litet hest *krr* | **Ska du ropa på dem?** … (krr) … **Oj! Fågeln har ont i halsen.** |
| kanin | Kaninen sträcker på sig och ropar: ett kaninljud. Fågeln tittar förvånat | **Det låter som en kanin!** |
| pipa | Kaninen tittar upp, kritan kommer och ritar en liten pipa (kritan-ritar.js), kaninen tar den | **Kritan ritar en pipa!** |
| blasa | Kaninen blåser: *pip-pip!* Fågeln piggnar till | **Pip-pip! Den låter som en fågel!** |
| svar | Tyst en stund … ett pip långt borta. Alla tittar mot trädet | **Oj! Någon svarar!** |
| familj | Klipp till trädet. Fyra fåglar landar en i taget, var och en piper, den lilla fågeln hoppar gladare för varje | **Där kommer en!** · **En till!** · **En till!** · **En till!** · **Hela familjen!** · Fem fåglar! |
| fira | Den lilla fågeln flyger till de andra. Kaninen skuttar och klappar, fåglarna kvittrar och viftar, snögubben blinkar. Knappen vickar men sitter kvar (ekot) | **Nu är fågeln inte ensam.** |
| hejda, stang | Alla i bild | Hej då, snögubben! · Hej då, kaninen! Hej då, fåglarna! |

**Malins nya repliker (v4, en fil per replik med `eleven-repliker.py`)**

```
28-vem-ar-det  [curious] Oj, vem är det?
29-hej-fageln  [warm] Hej, fågeln!
30-ar-fageln-ledsen  [curious] Är fågeln ledsen?
31-fageln-ar-ensam  [warm] Fågeln är ensam. Den vill ha sin familj.
32-ska-du-ropa  [curious] Ska du ropa på dem?
33-ont-i-halsen  [surprised] Oj! Fågeln har ont i halsen.
34-later-som-en-kanin  [happy] Det låter som en kanin!
35-kritan-ritar-pipa  [happy] Kritan ritar en pipa!
36-later-som-en-fagel  [happy] Pip-pip! Den låter som en fågel!
37-nagon-svarar  [surprised] Oj! Någon svarar!
38-dar-kommer-en  [happy] Där kommer en!
39-en-till  [happy] En till!
40-hela-familjen  [happy] Hela familjen!
41-inte-ensam  [warm] Nu är fågeln inte ensam.
```

Återanvänds: 01, 02–07, 15–21, 23, 25. Används inte längre: 08–14, 22, 24, 26, 27 (filerna ligger kvar).

**Ljud:** fågelns hesa *krr* (`fagelunge-pip` sänkt och dämpat, annars en ny effekt), pipan (`pip`), svaret långt borta (`fagel-pip` lågt), flocken (`fagel-pip`, `fagelkvitter`), kaninens rop ur kaninens egna ljud. Ett ljud i taget, aldrig under Malin.

**Öppet (Sannas val)**

1. **Pipan** är ny rekvisita: en liten visselpipa som kritan ritar i kod. Vanlig visselpipa, eller formad som en liten fågel?
2. **Titel**: behålla *Snögubbens knappar*, eller *Fågeln som var ensam* / *Snögubben och fåglarna*, nu när fåglarna är berättelsen?
3. Ska ploppet (knappen som ramlar av) bort helt, eller vara kvar som ett kort skämt utan omräkning?

**Sannas ändringar 5/12 kväll (omgång 3):** *"lots of overlapping bunny sound effects"* → ett kaninljud i taget, efter Malin; *"zoom in more on birds … birds sitting in tree and not fly in spot"* → fåglarna landar på grenarna och räknas i en närbild på trädet; *"hej då bunny and birds too"* → Malin säger *"Hej då, kaninen! Hej då, fåglarna!"*, alla i bild, fåglarna viftar med vingarna; *"ask bunny how many knappar ska snögubben få?"* → ny rad före kritan; *"another counting element?"* → fem snöflingor på granen, sedan bort igen (*"snowflakes are not very clear, lets skip it"*); *"place stone further away for better composition"* → snöhögen med knappen längre till höger, kaninen går dit; *"add light falling snow"* → 70 flingor över hela uppslaget; *"more green trees to bg"* → fyra granar till, två vid varje sida. Kontaktarket en bild per rad (`kontaktark-rader.jpg`) är från omgång 2.

**Omgång 4 (5/12 natt), Sannas val *"1–6 and 8"*** av huvudsessionens åtta idéer efter förhandsvisningen (7, handen med fingrar, valdes bort):

1. **Knapparna i närbild:** ny vy `mage`, knappraden fyller ca 60 % av bildhöjden, flyttad åt vänster så att ingen kanin syns i kanten. Kameran glider in från `nara` när kritan kommer (rad `rita`) och stannar under *"Fem knappar!"*; klipp till `mage` på *"Hur många knappar nu?"* (ingen glidning under frågan). Gnistorna mäts mot knappens storlek i bild, och 064:s krympta gnistor (0,55) är borta. Den tredje räkningen (*"Fem! Fem knappar!"*) stannar i `nara`, med större studs och gnistor på den femte knappen.
2. **Långsam omräkning:** *"Ett." "Två." "Tre." "Fyra."* ett ord i sekunden (filerna 02–05, som fåglarna), sedan *"Fyra knappar!"*. Fil 10 används inte längre.
3. **Gissa fåglarna:** klipp till trädet (glidningen skar kaninens huvud), *"Titta! Fåglar!"*, *"Hur många fåglar?"*, gisspaus 4 s utan räknare (den blå piper en gång), sedan räkningen.
4. **"Och en till …":** när kaninen är tillbaka vid snögubben slår räknaren upp 4, Malin säger *"Och en till …"* medan kaninen sträcker fram knappen, och knappen flyger dit när repliken är slut. Sedan 5 på *"Fem!"*.
5. **Ploppet i närbild, snögubben reagerar:** kaninen skuttar i `nara`, knappen vickar lite på första landningen; på den andra klipp till `mage`: knappen vickar mer, ploppar av (växer lite när den lossnar) och faller ut ur bild; klipp tillbaka (vyn `oj`, lite högre än `nara` så att knappen på marken syns): snögubben med stora ögon, höjda bryn, liten o-mun och armarna uppe, kaninen följer knappen som rullar förbi framför den. Armarna sjunker lugnt under *"Hoppsan!"*.
6. **Knappen håller:** ny rad `igen` (3,3 s) efter *"Fem fåglar!"*: kaninen gör samma två skutt, klipp till `mage`, knappen vickar … saktar in … och sitter kvar, snögubbens armar åker upp lite och ner igen. Hej då börjar med att kaninen fnissar och snögubben blinkar; *"Hej då, snögubben!"* 1,6 s in.
8. **Kortare intro:** raderna *prat* och *knappar* blev en: kaninen pratar en gång och pekar på magen, *"Vad sa du?"*, 0,6 s, *"Ska du sätta på knappar nu?"*. Kaninens *mmm* efter *"Hur många knappar ska snögubben få?"* hörs medan kritan kommer in. Första räkningen börjar 29,1 s (förut 31,35 s).

Kaninen står hemma igen (ingen gång) när kameran är i trädet, så att skutten i `igen` och hej då sker bredvid snögubben. I närbilden på knapparna finns ingen kanin: en kanin som tittar in vore en halv figur i kanten.

Grind 5 (animatiken) hoppas över: filmen är så kort att stillbilderna i 6a visar samma sak.

## Kärnan

| | |
|---|---|
| **Talet** | fem (räknas 1–5, sedan 4, sedan 5 igen) |
| **Figur, plats** | kaninen med pannbandet, vinteruppslaget i boken |
| **Någon vill något** | snögubben har inga knappar |
| **Tre räkningar, tre olika händelser** | 1. **Kommer:** kritan ritar knapparna en i taget, ett ord per knapp. 2. **Kollar:** kaninen hoppar av glädje, en knapp ploppar av, *"Hur många knappar nu?"* och vi räknar om: fyra. 3. **Används:** kaninen hämtar knappen i snön och sätter tillbaka den: fem |
| **Siffran** | en gång, som poäng i slutet: klistermärket **5** slås upp på *"Fem!"* |
| **Barnet** | räknar med tre gånger, gissar en gång (4 s), hittar knappen som ligger synlig i snön |
| **Det roliga** | knappen som ploppar av när kaninen hoppar, och snögubben som blinkar på slutet |

Borta jämfört med `rakna.md` och provet med sju äpplen: den tomma scenen, femramen med prickar, samma räkning tre gånger och *"Och så här ser sju ut"*.

## Så går det till (omgång 4, 110,3 s)

Raderna och tiderna står i `scen/rader.mjs` (längderna ur röstfilerna). Tiderna nedan är från den.

| Rad | Tid | Bild (16:9) | Malin |
|---|---|---|---|
| oppna | 0–2,6 | Boken öppnas, korten reser sig, kameran glider in | – |
| hej | 2,6–5,7 | Halvbild, kaninen vinkar och svarar hej | Hej kaninen! |
| gjort | 5,7–9,7 | Kaninen visar snögubben, stolt skutt | Har du gjort en snögubbe? |
| fin | 9,7–12,5 | Snögubben (`nara`), kaninen fnissar, snögubben blinkar | Vad fin! |
| inga | 12,5–16,5 | Kaninen pekar på magen | Oj! Snögubben har inga knappar. |
| prat | 16,5–21,8 | Närbild på kaninen: pratar och pekar på magen | Vad sa du? … Ska du sätta på knappar nu? |
| bra | 21,8–25,5 | Ja! Två glada skutt | Ja, bra idé! |
| hurmanga | 25,5–29,1 | `nara`, kaninen funderar (mmm), kritan kommer in | Hur många knappar ska snögubben få? |
| rita | 29,1–36,6 | Glider in till `mage`. Kritan ritar fem knappar, räknaren 1–5 | Ett. Två. Tre. Fyra. Fem. |
| fem | 36,6–39,1 | Alla fem studsar och glimtar | Fem knappar! |
| hopp | 39,1–45,0 | `nara`: två skutt. `mage`: knappen vickar, ploppar av. `oj`: snögubben och kaninen förvånade, knappen rullar till snöhögen. 1 s utan ord | – |
| hoppsan | 45,0–48,5 | Samma, armarna sjunker | Hoppsan! En knapp ramlade av. |
| gissa | 48,5–54,2 | Klipp till `mage`, gisspaus 4 s | Hur många knappar nu? |
| fyra | 54,2–60,5 | Ett ord i sekunden, räknaren 1–4 | Ett. Två. Tre. Fyra. Fyra knappar! |
| var | 60,5–64,4 | Snöhögen, knappen skimrar | Var är knappen? |
| dar | 64,4–75,0 | Kaninen hämtar knappen, räknaren 4, sätter dit den | Där är den! … Och en till … |
| fem2 | 75,0–78,9 | `nara`: femte knappen studsar, räknaren 5, kaninen klappar | Fem! Fem knappar! |
| faglar | 78,9–96,0 | Klipp till trädet, fyra fåglar landar, gisspaus 4 s, räkning | Titta! Fåglar! Hur många fåglar? … Ett … Fem. Fem fåglar! |
| igen | 96,0–99,3 | `nara`: samma skutt, `mage`: knappen vickar men sitter kvar | – |
| hejda | 99,3–107,5 | Alla i bild, kaninen fnissar, vinkar | Hej då, snögubben! Hej då, kaninen! Hej då, fåglarna! |
| stang | 107,5–110,3 | Korten ner, pärmen igen, samma bild som den första | – |

## Malins repliker

Omgång 4 ([`rost-4.txt`](rost-4.txt), en fil per replik, v4):

```
26-hur-manga-faglar  [curious] Hur många fåglar?
27-och-en-till  [curious] Och en till …
```

Tagning 1 (`rost.txt`, numreringen i filen är från grind 1; filerna heter 01–15 i `assets/ljud/roster/rakna-snogubbens-knappar/`):

```
01-inga-knappar  [surprised] Oj! Snögubben har inga knappar.
02-ett-till-fem  [warmly] Ett … två … tre … fyra … fem.
03-fem-knappar  [happy] Fem knappar!
04-ramlade-av  [playfully] Hoppsan! En knapp ramlade av.
05-hur-manga-nu  [curious] Hur många knappar nu?
06-ett-till-fyra  [warmly] Ett, två, tre, fyra.
07-fyra-knappar  [happy] Fyra knappar!
08-var-ar-knappen  [curious] Var är knappen?
09-dar-ar-den  [happy] Där är den!
10-fem-fem-knappar  [happy] Fem! Fem knappar!
11-hej-da-snogubben  [warmly] Hej då, snögubben!
```

## Knapparna (i kod, ingen ny rekvisita)

Fem runda **röda** knappar (`#D9382E`, samma röda som halsduken) med två hål, kritkorn och en svag mörkare kant, ritade i kod som 064:s stenar. Röda i stället för kolbitar: de syns tydligt mot den vita snön i mobilstorlek och går att räkna på håll. Tre sitter på mellanbollen och två på den stora bollen, i en rak rad uppifrån och ner. Kritan ritar dem genom `verktyg/kritan-ritar.js` (ring + två hål, linjen i mörkrött).

## Regelkoll

- [x] Inga djurnamn: *kaninen*, *snögubben*.
- [x] 1 figur, 1 plats. Snögubben är en sak utan rigg (blinkar bara, som i 064).
- [x] Aldrig *"Vad kan det vara?"*, inga utdragna ord, inget tomt beröm, inget *"du"* i berättelsen.
- [x] Malin efter handlingen: talet kommer när knappen är ritad, *"Hoppsan!"* efter pausen.
- [x] Varje räkning slutar med antalet och saken: *"Fem knappar!"*, *"Fyra knappar!"*.
- [x] Barnet letar inte efter något gömt: knappen ligger synlig i snön hela tiden och skimrar.
- [x] Saker flyttar sig inte själva: kaninen går, böjer sig, tar knappen och sätter dit den.
- [x] Anticipation före skutten, chock och paus efter ploppet.
- [x] Ingen ny musik, inga nya bilder, inga nya ljud.
- [x] Ingen jul i bilden (snögubben har bara halsduk), så Shorten håller hela vintern.

**Avsteg, medvetna:**

- Boken öppnas på 2,5 s (avsnitten: ca 10 s) och det finns inget *"Hej, kaninen!"*. En Short behöver börja direkt.
- Kritan ritar fem små saker utan gisspaus. Regeln om minst 15 % av bildhöjden gäller teckningar som ska gissas; här är poängen att räkna dem.
- Inget prenumerera-kort och inget outro (som Gissa teckningen).
- Ramsan säger *"ett"* och antalet *"en knapp"*, som i `rakna.md`.

## Teknik

- Ny liten scen i den här mappen, som importerar bokmotorn (`produktion/three-rum/popupbok/uppslag.js`) och lånar 064:s vinteruppslag och snögubbe. 064 ändras inte.
- Motorn får ett stående läge (`?short`, 1080 × 1920) som inte påverkar avsnitten. Kontrolleras med stillbilder före och efter i ett bokavsnitt (skillnaden ska vara 0).
- Siffran **5** finns inte i `verktyg/klistermarke.js` än (bara 1, 2, 3 och 7). Den läggs till som en bana i samma 100 × 140-ruta.
- Inget viktigt under 75 % av höjden (Shorts-knapparna).

## Öppet (Sannas val i grind 1)

1. **Fem** som första tal, eller ett lägre (tre) för allra första provet?
2. **Röda knappar** i stället för kolbitar?
3. Det är **kaninens glada skutt** som får knappen att ploppa av. Alternativet är att kritan busar och ritar en för lite.
