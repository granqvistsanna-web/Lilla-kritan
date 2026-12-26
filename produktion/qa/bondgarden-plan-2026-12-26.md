# QA-plan: bondgårdsvideorna

2026-12-26. **Status:** plan, inget är startat.

**Mål (Sanna):** hitta fel, förbättringar och finputs. Riktigt fina animationer, mjukt, tydligt och en bild som imponerar. En egen session per video.

## Videorna och ordningen

Ordningen följer publiceringsdatumen. YouTube kan inte byta fil i en uppladdad video, så en rättad film måste laddas upp på nytt och schemaläggas före sitt datum. Den får då en ny länk.

| Omgång | Session | Går ut | Läge | Sannas tidigare noter (alla rättade) |
|---|---|---|---|---|
| 1 | 076 Leoparden hälsar på djuren | **29 dec** | uppladdad | 76 |
| 1 | 077 Leoparden mjölkar kon | **30 dec** | uppladdad | 32 |
| 1 | 075 Leoparden matar djuren | **31 dec** | uppladdad | 86 |
| 1 | 080 Leoparden odlar morötter | **1 jan** | uppladdad | 24 |
| 2 | Mix på bondgården, utkast 11 | **5 jan** (en äldre version är uppladdad) | att granska | 5 |
| 3 | 090 Leoparden städar stallet | 10 jan | uppladdad | 30 |
| 3 | 093 God natt, bondgården | 16 jan | uppladdad | 12 |
| 3 | Tittut med fordonen: `tittut-fordon` och 121 (nytt utseende) | 20 jan | uppladdad / att granska | 20 |
| 3 | 116 Borsta tänderna på bondgården | 24 jan | klar, inte uppladdad | 3 |
| 4 | 108 Bussen till bondgården | 30 jan | uppladdad | 6 |
| 4 | 098 Traktorn drar loss vagnen | 1 feb (förslag) | klar, miniatyr saknas | 20 |

Det blir 11 sessioner, högst fyra samtidigt. Mixen tas efter omgång 1, eftersom 075, 076 och 077 ingår i den.

**122 Bussen till hagen** får ingen ny session. Den har redan en ("Animals 122 design and animation"), som får checklistan nedan.

**Redan publicerade, bara på begäran:** 014, 015, 031 och 082. De byts inte ut på YouTube. 015, 082 och 116 ses ändå i mixen, och ett fel där kan rättas i mixens kopia.

**Språkversioner:** engelska, tyska och polska delar scenkod med den svenska. Varje session listar vilka språk som har samma fel. De renderas om först när Sanna sagt ja, och de som redan är publika lämnas.

**Inte med:** 091 och 103 (lekplatsen), 054 (badet) och Gissa teckningen-shortsen. De har bondgårdsdjur men utspelar sig inte på bondgården, eller är egna korta format.

## Så arbetar varje session

1. **Läs först:** `manus.md`, seriens format, `format/regler.md`, `format/bildutsnitt.md` och **alla Sannas noter på videon** (`feedback.json` på grenen `data`). Det hon har valt eller avvisat ändras inte tillbaka.
2. **Mät:** `bash verktyg/qa-film.sh`, `python3 verktyg/qa-blixt.py` (enstaka felritade rutor) och för böckerna `render.mjs … --snabb --kontroll` (kort som skär genom något, kameran för nära, figurer som står still).
3. **Titta på hela filmen:** 1 bild/s rakt igenom, och 6 bilder/s runt varje hopp, grepp, gång, klipp och sak som byter plats.
4. **Skriv rapporten** i `produktion/qa/bondgarden/<nr>.md`: tid, vad, förslag, sort, sett eller misstänkt, bild. Det som bara går att höra märks *"behöver lyssnas på"*.
5. **Rätta** fel och finputs direkt. **Förbättringar** som ändrar något Sanna godkänt visas först som kort före/efter-klipp, högst fem per video, det som ger mest först.
6. **Rendera bara de ändrade bitarna**, kontrollera skarvarna och kör `qa-film.sh` igen.
7. **Lägg filmen på feedbacksidan** under Att granska, med tiderna som ändrats. Inget laddas upp och ingen schemaläggning ändras utan Sannas ja.

## Tre sorter

| Sort | Betyder | Vad händer |
|---|---|---|
| **Fel** | något är trasigt: går genom något, svävar, flimrar, försvinner, fel ord mot bild, klippt röst | rättas direkt |
| **Finputs** | litet och osynligt som ändring: mjukare start och stopp, skugga, kant, ljudnivå | rättas direkt |
| **Förbättring** | syns som en ändring: nytt utsnitt, ny rörelse, rikare bild, ny replik | visas som klipp, Sanna väljer |

## Checklista

**Rörelsen (viktigast)**
- Mjuk start och mjukt stopp, inga hopp mellan två lägen. Tyngden först, öron och svans efter.
- Fötterna glider inte. Figuren har landat minst 0,5 s före ett klipp och byter inte ställning i klippet.
- Tassen ligger på det den håller, hela vägen. Inget går genom väggar, golv, kanter eller andra figurer.
- Ingen står död: blinkning, andning och blick även när någon annan agerar. Djuren reagerar på det som händer.
- Fint betyder inte mer rörelse: inga större studsar, snurrande figurer eller böjda kodarmar.

**Kameran**
- Jämna glidningar i böckerna, inga ryck. Vyn landar före klippet, och kameran följer handlingen.
- Närbild på det som sägs. Bilden visar saken när ordet kommer.

**Bilden**
- Man ser direkt vad som är viktigt: figuren stor, tydlig mot bakgrunden, inget avskuret.
- Neutralt dagsljus, mjuka skuggor, djup i bilden, rena kanter utan rutor eller flimmer.
- Vita kanter enligt `vita-kanter`. Samma lada, kläder och djurstorlek i alla bondgårdsvideor.

**Berättelsen och ljudet**
- Malin efter handlingen, inga klippta ord, tid att svara. *"Lada"*, aldrig *"ladugård"*. Inga djurnamn.
- Rätt läte till rätt djur, inga långa tysta partier, ca −14 LUFS och topp högst −1,5 dBFS.
- Rätt intro, prenumerera-kort från 22/12 och rätt outro för serien.

**Extra per video**
- **075, 076, 077, 080:** jämför sida vid sida, de ska se ut som samma bok. 076 ska inte ha line boil.
- **Mixen:** varje skarv i 6 bilder/s, jämn ljudnivå mellan delarna, kapiteltiderna.
- **093:** lugnt, men inga vilor över ca 4 s utan en liten händelse.
- **Tittut:** granska båda utseendena. Sanna väljer om 121 ska ersätta den schemalagda.
- **108:** samma nalle, melodi och lada som i resten av resorna.
- **098:** hjulen snurrar i takt med farten, och linan är spänd när traktorn drar.

## Så att sessionerna inte krockar

- Varje session ändrar bara i sin egen avsnittsmapp.
- **Delade filer** (`verktyg/`, den gemensamma boken i `produktion/three-rum/popupbok/`, gemensamma figurer) rörs inte. Ett fel där skrivs i rapporten under *Delat*. Huvudsessionen rättar det en gång och säger till de andra.
- Högst två tunga jobb på datorn, genom `verktyg/rendera-plats.sh`. Fixbitar lokalt, hela filmer i molnet. Molnet kräver att scenen är committad och pushad, och då bara sessionens egna filer.
- Inga nya krediter (Flow, ElevenLabs, Suno) utan Sannas ja. Nya repliker av Malin samlas till inspelningen 28/12.
- Sessionerna körs på Opus. Rendering och mätning kan de lämna till Sonnet.

## Uppdaterade riggar (avgjort 26/12)

**Beslut (Sanna 26/12): 090 behåller den gamla riggen.** Provet är gjort och arkiverat, se `avsnitt/090-leoparden-stadar-stallet-i-boken/scener/boken-nyrigg-prov/ANTECKNINGAR.md`. Texten nedan är förslaget som det såg ut före provet.

Sanna: *"maybe updated rigs to characters in farm videos too"*.

- **Leoparden:** böckerna 075, 076, 077, 080 och 090 laddar den gamla riggen (`v2-rigg.js`). Den nya stilen (`verktyg/rigg-nystil.js`, leoparden godkänd 23/12) ger knän som böjs, fötter som står platt, handleder, mjuka öron och svans och fler uttryck. Samma utseende, samma API.
- **Kaninen** i 098 har också den gamla riggen. Den nya är byggd, men kolla att Sanna godkänt kaninen i den innan den används.
- **Inte provat:** den nya riggen i en 3D-bok, och med bondgårdskläderna.
- **Djuren på fyra ben** (kon, grisen, lammet, hästen, hönan, hunden, katten) ingår inte i den nya stilen. Där är det gången, andningen och ätandet som förbättras, inte ett riggbyte.
- **Prov först:** leoparden i 090 (går ut 10 jan), ett kort klipp med gång och grepp, gammal och ny bredvid varandra. Säger Sanna ja används den i hela 090. Kaninen i 098 provas sedan på samma sätt.
- **Omgång 1 behåller sina riggar.** Alla fyra går ut 29 dec–1 jan, och ett riggbyte ändrar leoparden i hela filmen.

## Tidsplan

| När | Vad |
|---|---|
| 26 dec | Omgång 1 startar: 076, 077, 075, 080 |
| 27 dec | Sanna väljer bland förbättringarna i omgång 1 |
| 28 dec | Rättade filmer klara, 076 först. Ersättare laddas upp om Sanna säger ja |
| 29 dec–3 jan | Mixen, klar för uppladdning senast 4 jan |
| Från 29 dec | Omgång 3, sedan omgång 4 |

**Risken är omgång 1.** 40 andra uppladdningar är planerade 26–28 december, och gränsen kom senast efter tio filmer på en dag. Hinner en film inte bli klar går den ut som den är om den bara har finputs kvar. Har den ett tydligt fel föreslår sessionen att datumet flyttas.

## Klart när

- Varje video har en rapport, inga fel kvar och ett ja från Sanna på den nya versionen.
- Delade fel är rättade på ett ställe, och språkversioner med samma fel står i en lista.
- Lärdomar som gäller fler videor är inskrivna i `format/kritans-bok.md` eller seriens format.
