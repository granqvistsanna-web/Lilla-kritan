# Avsnitt 066 – Kaninen och vanten i boken

Manusplan, version 1 · 2026-11-28. Recept: [Kritans bok](../../format/kritans-bok.md), [bilderboken](../../format/bilderbok.md) och projektets skill [bilderbok](../../.claude/skills/bilderbok/SKILL.md). Arbetsnumret 066 var ledigt när planen skapades.

## Status

| Grind | Status | Datum, underlag och Sannas ord |
|---|---|---|
| Idé och planering | Beställd | 2026-11-28: ”ok start plan”. Kaninen åker först pulka och tappar sedan vanten. Berättelsen måste fungera med bokens uppslag. Tillägg: ”maybe kritan draw varm choklad”, ”som fikapause” och ”and include a bird too”. |
| 1 · Manus | Utkast för genomläsning | Den här filen. Beställningen av planen är inte ett godkännande av alla repliker eller tider. |
| 2 · Rekvisita | Ej påbörjad | Befintligt material inventerat nedan; inga bilder eller konturer skapade. |
| 3 · Röst | Ej påbörjad | Replikförslag nedan; ingen röst beställd eller inspelad. |
| 4 · Ljud | Ej påbörjad | Befintliga ljud föreslås. |
| 5 · Animatik | Ej påbörjad | Bokens egen mall används efter föregående grindar. |
| 6a · Stillbilder ur scenen | Ej påbörjad | Särskilt viktigt: pulkans sittkontakt, glidvägen, vanten på grenen och pallen under tassen. |
| 6b · Rörelse och film | Ej påbörjad | Ingen scen kopierad, ändrad eller renderad. |

## Kärnan

Kritan ritar en pulka i ett redan snöigt uppslag. Kaninen glider en kort sträcka över sidan. När kaninen vinkar lossnar en vante och fastnar på en gren. En liten fågel piper i trädet, och barnet får syn på vanten. Kaninen når inte. Kritan ritar en pall, kaninen kliver upp och tar vanten. Efteråt ritar kritan en mugg varm choklad till en fikapaus på den stillastående pulkan. Fågeln är kvar som sällskap. Hej då, och boken stängs.

| Beslut | Planen |
|---|---|
| Titel | **Kaninen och vanten i boken**. Kort arbetsnamn: **Kaninen och vanten**. |
| Tema | Vinterlek och en varm fikapaus. Ett nytt äventyr i vinterboken, inte en ombyggnad av 064. |
| Pärm | Blå som vinterboken. **Pulkan** som siluett, eftersom den är första teckningen och avsnittets huvudsak. |
| Figurer | En riggad figur: **kaninen**. En befintlig liten **gul fågel** som statist, med pip och liten vingrörelse. Inga talade djurrepliker. |
| Plats | Ett enda snöigt pop-up-uppslag. Himlen på pärmens insida, kullkort längst bak, fritt snöfält framför och ett träd till höger. |
| Teckning 1 | Pulkan, nära marken till vänster. |
| Teckning 2 | Pallen, under grenen till höger. |
| Teckning 3 | Muggen med varm choklad, bredvid den parkerade pulkan. Sannas fikapaus är tillägget till receptets två teckningar. |
| Vantar | **Rosa tumvantar från 039**, i stället för den röda vante som nämndes under idéarbetet. Återanvändning av det godkända materialet är förslaget. |
| Fågelns roll | Sitter synlig i trädet från öppningen. Piper när kaninen saknar vanten, så kaninen tittar upp. Piper igen under fikapausen och får ett eget hej då. Den flyttar inte vanten. |
| Sista saken | Chokladmuggen är den sista överraskningen och fikapausen är avslutande lek. Ingen fjärde teckning eller extra slutfigur. |
| Ljud | Befintlig kaninfamilj, fågelpip, vintermatta, kritans ritljud, mjuka pop och bokljud. Ingen ny musik. |

## Uppslaget – placering och kort

Utgå från vinteruppslagets **uppbyggnad**, med ett luftigt nytt arrangemang. Kullarna är stående landskapskort, inte åkbara backar. Pulkan glider på den plana sidan efter ett synligt litet frånskjut med foten. Inga nya sluttningar, hål eller grävbara snödrivor behövs.

| Del | Placering och funktion | Underlag | Status |
|---|---|---|---|
| Himmel och moln | På pärmens insida. Molnen har fasta, åtskilda platser. | Befintliga vinterbilder och bokmodulen. | Finns; välj och ställ upp senare. |
| Snöiga kullar | Längst bak, utanför åkvägen. | `produktion/three-rum/popupbok/bilder/kulle-bak.png`, `kulle-fram.png`; snön från `064/kod/vinter.js`. | Finns. |
| Snömark | Ett sammanhängande plant fält, med utrymme för medarna, trädet och pallen. | Vinterbokens markfunktion. | Finns; layout ny. |
| Trädet | Till höger, framför kullarna. En fri gren sträcker sig in mot mitten. Vanten hänger längst ut; fågeln sitter närmare stammen på en annan gren. | `avsnitt/064-vintern-i-boken/prov/trad/trad.js`. | Finns; grenens höjd och placering provas i stillbild. |
| Fågeln | Sitter på en gren från början, tillräckligt långt från vanten för att båda ska vara tydliga. | `assets/rekvisita/smafaglar/cut/fagel-kropp-gul-kod.png`; befintligt fågelutseende från 043/064. | Finns. |
| Pulkan | Ritas till vänster. Pekar **åt höger** och glider till en fri stopplats strax till vänster om trädet. Står kvar där under resten av berättelsen. | `assets/rekvisita/pulka/cut/pulka.png`, `pulka-kontur.json`. | Finns; konturens tydlighet och kant kontrolleras i grind 2. |
| Kaninen | Börjar till vänster. Sitter på pulkan, kliver av till dess högra sida och går den korta vägen till pallen. Återvänder till pulkan för fikat. | Låst v2-rigg; sittpose och vantar har använts i 039. | Finns; ingen ändring av referensfiguren. |
| Vantarna | På tassarna från kaninens entré. En lossnar under vinkningen och stannar synlig på grenen tills kaninen tar den. | `assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-1.png`, `tumvante-rosa-2.png`. | Finns. |
| Pallen | Ritas **efter** att kaninen försökt nå. Två steg åt höger, direkt under vantens gren. | `assets/rekvisita/pall/cut/pall-tunn.png`, `pall-tunn-kontur.json`. | Finns. Två steg, inte en ny pall med ett steg. |
| Chokladmuggen | Ritas i en närmare vy bredvid den sittande kaninen, med fri yta runt konturen. Förs sedan till tassarna. | `assets/rekvisita/muggen/cut/muggen.png`. | Muggen finns. Kontur behöver göras; chokladyta och två svaga ångslingor provas i kod. |

**Fritt synfält:** inga extra granar, buskar, snögubbar eller snöbollar. Pallen och pulkan får inte skymma varandra. Fågeln och vanten ska båda synas i uppslagets helbild. Bokens ytterkanter och bordet syns bara i öppningen och stängningen.

### Rörelser som måste visas i stillbilder innan animation

1. **Sittkontakten:** kaninens kropp vilar på den målade pulksitsen. Benen framför kroppen, medarna på sidan. Inte en stående kanin ovanpå pulkan.
2. **Vantens väg:** den lossnar från den upplyfta tassen i en kort synlig båge och hakar i med mudden på grenen. Grenen måste ligga nära vinkhandens bana, samtidigt som vanten hamnar strax över kaninens stående räckvidd. Höjderna bestäms tillsammans; vanten får inte teleporteras till en hög gren.
3. **Räckvidden:** samma kameravinkel visar att tassen först inte når och sedan når från pallens översta steg. Inga längre kodarmar eller ändrade proportioner.
4. **Två stegytor:** fötterna landar ovanpå varje steg. Under upp- och nedstigning visas kaninen, pallen och grenen tillsammans.
5. **Fikat:** kaninen sitter stadigt på pulkan och kan föra muggens kant till munnen med befintliga raka armar. Vantarna är tillbaka på tassarna och muggen hålls framför kroppen.

## Gissa, lära, lugnt

**Fyra gisspauser, tre sekunder var:** pulkans kontur, vem som piper, pallens kontur och muggens kontur. Dessutom tre sekunder för barnet att titta efter den **synliga** vanten. Inget göms bakom ett kort för barnets sökande.

**Lära, kort och i bilden:** en gul fågel; en rosa vante; uppe på grenen och nere på marken; ett steg och två steg; en vante och två vantar. Alla ord får sina bilder. Färgerna sägs en gång var. Varm choklad markeras med den mjuka ångan, och kaninen blåser själv före första klunken. Ingen instruktion till barnet att blåsa eller röra kroppen.

**Lugnt:** en huvudhändelse åt gången. Kaninen blinkar och andas under pauserna. Fågeln väntar medan kaninen når, kliver eller dricker. Inga snabba panoreringar, fartstreck, studskedjor, speglingar eller snurr. Högst två små fniss: snön på nosen och fågelns svar under fikat.

**Återkommande fras:** ”Klara, färdiga … åk!” används för första glidningen. Ingen andra pulkatur har lagts till bara för att fylla tid. De två pallstegen och de två vantarna ger den naturliga upprepningen.

## Manus – en bild och en huvudrörelse per rad

Replikerna är förslag för grind 1. Taggarna beskriver Malins röst. Pauserna är regianvisningar, inte text som ska läsas. Rörelsen börjar normalt 0,4–0,8 s före beskrivande tal; frågor kommer först.

| # | Bild och huvudrörelse | Malin säger | Kaninen och ljudet |
|---|---|---|---|
| 01 | Blå bok öppnas. Snön, trädet och fågeln står redan i uppslaget. Kameran glider in. | [warmly] Titta, en bok. Det är vinter i boken. | Bokprassel, vintermatta. |
| 02 | Kaninen kommer in från vänster och vinkar. Båda vantarna på. | [warmly] Hej, kaninen! Hej, hej! | Hej-pip, en vinkning. |
| 03 | Kaninen tittar mot det fria snöfältet och svarar med ett förtjust pip. | [curious] Vill du åka pulka? | Nick efter frågan. |
| 04 | **Teckning 1:** pulkans kontur. Kritan väntar, **gisspaus 3 s**. | [curious] Hm … vad blir det nu? | Ritslinga, kaninen väntar. |
| 05 | Pulkan fylls i på ordet och står på snön. | [warmly] En pulka! Varsågod, kaninen. | Mjuk glimt. |
| 06 | Kaninen nickar mot kritan. | [warmly] Tack, kritan! | Tack-pip. |
| 07 | Kaninen sätter sig på sitsen. | [softly] Kaninen sätter sig på pulkan. | Liten sittreaktion. |
| 08 | Ett litet frånskjut med foten. Pulkan börjar röra sig på ”åk”. | [playfully] Klara, färdiga … åk! | Mjukt glidljud. |
| 09 | Kort glid åt höger. Kaninen vinkar; vanten lossnar och fastnar på grenen. Det sker i samma breda bild. | — | Ingen replik över själva upptäckten. |
| 10 | Pulkan har stannat. Kaninen kliver av och tittar på den bara tassen. | [surprised] Oj, en vante saknas. | Frågande pip, öronen sjunker lite. |
| 11 | Närmare på kaninen. Ett pip från trädet; öronen riktas dit. **Gisspaus 3 s.** | [curious] Vem är det som piper? | Fågelpip före frågan, ett litet pip i pausen. |
| 12 | Kameran glider till fågelns gren. | [warmly] En gul fågel. | Fågeln lyfter vingen lite. |
| 13 | Hela uppslaget syns, med vanten fri mot himlen. **Tittpaus 3 s**, ingen glimt förrän svaret. | [curious] Ser du den rosa vanten? | Kaninen tittar upp. |
| 14 | Närmare på vanten, samma gren och plats. | [warmly] Där, uppe på grenen. | En svag glimt på vanten. |
| 15 | Kaninen går fram och sträcker en tass. Tassen når inte. | [softly] Du når inte riktigt. | Ett mjukt frågande pip, ingen upprepad kamp. |
| 16 | **Teckning 2:** kritan ritar pallen i fri yta under grenen. **Gisspaus 3 s.** | [curious] Titta, kritan ritar något. | Ritslinga. |
| 17 | Pallen fylls i på sitt ord. | [warmly] En pall! Varsågod, kaninen. | Mjukt pop. |
| 18 | Kaninen nickar. | [warmly] Tack för pallen, kritan! | Tack-pip. |
| 19 | Ett lugnt kliv/skutt till det lägre steget. | [softly] Ett steg. | Mjuk landning på stegytan. |
| 20 | Ett lugnt kliv/skutt till det högre steget. | [softly] Två steg. | Mjuk landning. |
| 21 | Tassen når vanten och tar den från grenen. | [warmly] Nu når du vanten. | Förtjust pip. |
| 22 | En liten snötuss lossnar från samma gren och landar på nosen. | [chuckles] Hoppsan. Snö på nosen. | Kort fniss. Snön skakas av efteråt. |
| 23 | Kaninen kliver ner, ett steg i taget. Vanten följer tassen. | — | Två mjuka steg, fågeln väntar. |
| 24 | Kaninen sätter tillbaka vanten på den bara tassen. | [softly] Vanten är på igen. | Mjuk nöjd reaktion. |
| 25 | Kaninen visar en tass i taget; motsvarande vante lyfts på sitt tal. | [warmly] En vante. Två vantar. | Glimt på varje tal. |
| 26 | Kaninen går den korta vägen tillbaka och sätter sig på den parkerade pulkan. | [warmly] Nu passar det med en fikapaus. | Mysigt pip. |
| 27 | **Teckning 3:** kritan ritar muggens kontur nära kaninen. **Gisspaus 3 s.** | [curious] Kritan ritar igen. | Ritslinga, kritan svajar i pausen. |
| 28 | Muggen fylls i. Chokladytan och den mjuka ångan syns. | [warmly] En mugg varm choklad. Varsågod, kaninen. | Liten glimt. |
| 29 | Kaninen nickar och tar muggen. | [warmly] Tack, kritan! | Tack-pip. |
| 30 | Kaninen håller muggen under nosen och blåser en gång. | [softly] Kaninen blåser lite. | Mjukt blås; ingen uppmaning till barnet. |
| 31 | Kaninen tar en liten klunk och sänker muggen. | [softly] Mmm. Gott med varm choklad. | Nöjd suck. |
| 32 | Fågeln piper från sin gren. Kaninen tittar upp mot den och ler. | — | Ett pip och ett kort svarspip från kaninen. |
| 33 | Kort bild på fågeln. | [warmly] Hej då, fågeln. | Liten vingrörelse. |
| 34 | Kort bild på muggen, som kaninen nu ställt på snön bredvid pulkan. | [softly] Hej då, chokladen. | Svag glimt. |
| 35 | Kort bild på den tomma pallen. | [warmly] Hej då, pallen. | Svag glimt. |
| 36 | Trädet, grenen nu utan vante. | [warmly] Hej då, trädet. | Svag glimt. |
| 37 | Pulkan med kaninen sittande. | [warmly] Hej då, pulkan. | Svag glimt. |
| 38 | Närmare på kaninen. Båda vantarna syns, muggen är nedställd. | [warmly] Hej då, kaninen! Hej då! Vi ses snart! | Tydlig vinkning, hej då-pip. |
| 39 | Kameran glider ut. Korten fälls ner, boken slås igen och kritirisen sluts. | — | Delad bokstängning och befintliga bokljud. |

## Så rör det sig

| Moment | Utförande i boken |
|---|---|
| Pulkan börjar glida | Ett synligt litet frånskjut, sedan en enda kort förflyttning åt höger med mjuk inbromsning. Kaninen och pulkan följer samma grupp; kroppen behåller sin sittkontakt. Inget landskap scrollar förbi. |
| Vanten lossnar | Samma urklipp på tassen, i luften, på grenen och tillbaka på tassen. Synlig kontaktövergång, ingen dubbel vante. Den andra vanten sitter kvar. |
| Kaninen stiger av | Pulkan står helt still först. Befintlig sittpose övergår till stående bredvid sitsen. Fötterna får kontakt med marken; kroppen går inte genom sitskortet. |
| Pallen blir användbar | Står upprätt och stadigt när fyllningen är klar. Två separata steg, utan rotation eller spegling av kaninen. Kontaktskuggan följer den stegyta som kaninen står på. |
| Vanten hämtas | Tassen möter mudden, som lossnar från grenen först vid kontakt. Kaninen håller vanten genom nedstigningen och tar på den på marken. |
| Snön på nosen | En liten tuss faller från den använda grenen efter att vanten lossnat. Landar utan att täcka ögonen. Kaninen skakar av den lugnt; den lägger sig på sidan. |
| Chokladmuggen | Kritans kontur är stående mot kameran, inte platt på sidan. Färdig mugg förs till tassen med synlig kontakt. Handtagets hål förblir genomskinligt. Tass framför muggen där greppet möts. Kanten når munnen; ingen mugg genom ansiktet. |
| Fågeln | Befintligt litet pappersdjur med pip, blinkning och en liten vingrörelse. Sitter kvar på samma gren. Ingen flygtur eller extra figurentré. |
| Slutet | Muggen står på snön innan kaninen vinkar. Boken fyller bilden fram till utglidningen. Korten ner före pärmen, enligt den delade bokmodulen. |

## Tid – arbetsbudget, inte uppmätt film

Den tidiga diskussionen utgick från cirka två minuter. **Med tre teckningar, fågeln och fikapausen är första arbetsbudgeten cirka 2:30 för själva bokscenen.** Den korta glidningen och sökandet ska inte dras ut för att fylla tid.

| Del | Rader | Budget, sekunder |
|---|---|---:|
| Öppna, hälsa och vilja åka | 01–03 | 12 |
| Kritan ritar pulkan, varsågod och tack | 04–06 | 16 |
| Sitta, glida och upptäcka den bara tassen | 07–10 | 18 |
| Fågeln, barnet ser vanten och kaninen når inte | 11–15 | 24 |
| Kritan ritar pallen, varsågod och tack | 16–18 | 15 |
| Upp, hämta, snön på nosen, ner och båda vantarna på | 19–25 | 23 |
| Sitta för fika, rita muggen, blåsa och dricka | 26–31 | 23 |
| Fågelns svar och hej då till sakerna och kaninen | 32–38 | 18 |
| Bokens stängning | 39 | 3.05 |
| **Summa, bokscenens arbetsbudget** | **01–39** | **152.05** |

Budgeten innehåller de fem pauserna på 3 s, ritandet, reaktionsluften och rörelserna. De läggs **inte till en gång till**. Ingen röstlängd är uppmätt. I grind 3 ersätts anslagen med varje röstfils verkliga längd; därefter räknas radernas tal, `GLES` cirka 1,0 s, pauser och handlingar utan dubbelräkning. Tyst rörelse får sin egen tid när den inte ryms under repliken.

Prenumerera-kortet på 6,7 s och det befintliga outrot ligger **utanför** de 152,05 sekunderna. Först när deras faktiska filer och den nya rösten är mätta finns filmens totallängd. Om två minuter visar sig vara ett absolut tak behöver manusets omfång väljas om före röstbeställningen; gisspauserna ska inte kortas och uppläsningen ska inte pressas.

## Avsteg och regelkoll

- [x] En riggad figur och en plats. Den befintliga gula småfågeln är en statist som i 064.
- [x] Inga djurnamn i replikerna. Kaninen svarar med pip och kroppsspråk, aldrig ord.
- [x] Tydligt hej, varsågod, tack och hej då. Alla Malins repliker har en rösttagg; ingen `[excited]`.
- [x] Vanten syns från att den fastnar och ligger kvar på samma plats tills den tas. Barnets fråga handlar inte om något gömt.
- [x] Fyra gisspauser och en tittpaus på 3 s. Få pedagogiska ord, med bilden på ordet.
- [x] Inga nya figurer, ingen ny musik och inga nya rekvisitabilder föreslås. Nya konturer och anpassningar inventeras i grind 2.
- [x] Kaninen speglas och snurrar inte; armarna förblir raka. Inga nya bakgrundsplatser eller åkbara kullkort.
- [x] Fast boköppning och bokstängning. Inget separat ritintro eller logotypintro.
- [x] **Avsteg på Sannas begäran:** pulkan ritas först och ett borttappat föremål ger problemet, i stället för årstidsreceptets sak på himlen och temperaturproblem. Första teckningen sker därför på uppslagets marknivå.
- [x] **Avsteg för fikapausen:** tre teckningar i stället för två. Muggen får en egen gissning och blir sista saken.
- [x] **Kortare berättelseform:** ingen ny stor slutfigur och ingen lek som görs tre gånger. Berättelsen har en pulkglidning, två steg, två vantar och fikapaus.
- [ ] Kontakter, räckvidder och fria siktlinjer verifierade i bokstills.
- [ ] Längden uppmätt ur riktiga röstfiler och ljud.
- [ ] Manus och avsteg genomlästa och godkända av Sanna.

## Nästa arbetssteg

Grind 1: läs igenom berättelsen och replikerna, särskilt fikapausens plats och den längre arbetsbudgeten. Efter godkänt manus görs `bildlista.md` med kontroller av pulka, pall, rosa vantar, mugg och fågel. Därefter följer rösten, ljuden, animatiken och stillbilder ur den riktiga boken enligt receptets grindar. Scenens layout ska byggas en gång från bokmallen och återanvändas av storyboard och film; 064:s befintliga avsnitt ändras inte.
