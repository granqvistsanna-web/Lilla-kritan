# 070 Turkosa sången – drama och flyt (granskning 2026-12-02)

Granskat: `film/avsnitt-070-grovklipp.mp4` från 22:51 (nu `film/aldre/avsnitt-070-grovklipp-forra.mp4`). Under granskningen byggdes klippet om 22:55 med nytt ritintro och nytt disco. Klippen ligger på samma tider. I det nya discot blåser figurerna bubblorna med en rosa såpbubbelpinne ur en flaska (alpackan i 33–34, alla tre i 36), fiskarna i 35 är borta och scenen har effektljud. Arket `08` är gjort om från den nya filmen, och hoppklippen i F1 finns kvar där.

Alla tider är **filmtid** (= sångtid + 13,2). Ordtiderna kommer från `storyboard-v2/ordtider.json`. Granskningen bygger vidare på [`granskning-grovklipp.md`](granskning-grovklipp.md) och upprepar inte dess punkter. När en punkt här hänger ihop med en punkt där står "(förra #N)".

## Genomfört 2026-12-02 (kvällen)

Sanna: "implement please", och dessutom större ubåt i vattnet, ingen vattenstråle från elefanten, och leoparden ska inte hoppa i vattnet utan anledning.

- **Ubåten större i ytan:** `UB.k` 0,85 (förut 0,7) i `kit.js`; närbilderna utzoomade lika mycket (b04 2,0, b23 1,9, b25 2,3, b49 2,15).
- **Missödet nytt (D4):** en våg gungar ubåten, leoparden vinglar i luckan och glider av fören i vattnet, alla blir förvånade. Den turkosa papegojfisken kommer, knuffar leoparden tillbaka till ubåten och knipsar upp den i luckan (landar 94,2). Alla jublar ca 1,1 s före svepet. Elefanten sprutar inte. Inga ord (ohoh-ljudet borttaget).
- **Hej då (47):** elefanten blåser turkosa bubblor ur snabeln i stället för fontänen; bubblorna stiger mellan djuren, förbi ansiktena.
- **D1, D6:** märkena 3-2-1 är större (250 px) och syns, poppar på varje "blubb"; håll andan-slag före blubben; sista nedräkningen i helbild med kompisarna som vinkar, sedan halvnära lågt i ytan.
- **D2:** dyket syns (sats, nosen ner, stort plask) i refräng 1 och sista refrängen.
- **D3, F6:** långsamma glidningar i 03, 05, 11, 13, 16, 37, 37b och 46.
- **D5, F3:** kameran följer jättebubblan upp, sprickan syns i halvnära; klippet till helbilden flyttat till efter sprickan.
- **D7:** bubbelväggen till stranden är klar 157,9 (0,3 s före "Hej").
- **F1, F8:** discots hoppklipp 1 ↔ 1,12 borttagna; apans hopp lägre (120) och kameran högre.
- **F2:** leoparden har en enda väg i det nya missödet: luckan → av fören åt höger → flyter åt höger → fisken knuffar den tillbaka åt vänster. Dessutom bild 18: ubåten kommer genom valvets öppning, inte genom valvet.
- **F4:** platsljuden tonar på 0,05 s vid klippen i stället för 0,5–0,8 s, och strandens vågor är dubbelt så starka. Ett obrutet platsljud i `satt-ihop.sh` är inte gjort.
- **F7:** missödet landar och alla jublar 1,1 s före svepet. Discots slut är inte ändrat.
- **F5:** helbilden efter ritintrot står kvar (02 börjar 6,1). Fyllningen var redan 0,7 s i det nya ritintrot.

**Tecken:** **[gör]** = kan göras direkt (följer storyboarden, receptet eller ett minne). **[Sanna]** = behöver ditt beslut. Storlek: **S** liten, **M** mellan, **L** stor.

Arken ligger i [`granskning/drama/`](granskning/drama/): per scen 3 bilder/s, täta ark 9 bilder/s runt klipp, dyk, missödet, dansen och samlingen, och ett jämförelseark mot 013, 019 och 011.

## Mätt

| | 070 | Jämförelse |
|---|---|---|
| Hårda klipp | 46 på 3:20 (13,8/min), median 4,0 s | 008: 15/min, 2,9 s · 012: 12,6/min, 3,1 s · 013: 4,8/min · 019: 1,4/min · 011: 0,5/min |
| Kamerarörelse inne i bilderna | ingen, alla bilder har låst kamera | 013, 019 och 011 glider in mot hjältens ansikte före toppen (ark `00`) |
| Hjältens ansikte i "halvnära" | apan ca 10 % av höjden, ubåten ca 30 % | 013: kaninen 40–60 % · 019: musen 50–70 % · 011: lejonet 30–50 % |
| "Ett!" i nedräkningen | 0:38,70 · 1:19,82 · 2:25,18 | ettan **syns aldrig**, se D1 |
| Sångens hållna slag efter "ett" | 1,9 s (38,7 → 40,56), 1,9 s (79,8 → 81,7), 1,8 s (145,2 → 146,96) | det största spänningsslaget i sången |
| "havet" (dyket) | 0:43,58 · 1:24,64 · 2:29,90 | dyket syns inte någon gång, se D2 |
| Platsljudet under vattnet vid klipp inom revet | −32 dB → −68 dB på 0,1 s, tillbaka efter 0,5 s (0:53,6, 1:20,0, 1:34,5) | ska ligga jämnt |
| Strandljudet | median −52 dB (revet −33 dB) | vågorna hörs knappt |

## Drama, i ordning

| # | Tid | Scen (`kit.js`) | Vad som händer nu | Ändra | Varför det hjälper ett litet barn | Storlek | |
|---|---|---|---|---|---|---|---|
| D1 | 0:36,5–0:40,6 · 1:17,7–1:21,7 · 2:23,0–2:27,0 | `stranden` (06–07), `vers2` (16), `sista-refrangen` (37); `tre21()` och `verktyg/klistermarke.js` | **Ettan syns aldrig.** Märket landar som en tom skiva och siffran ritas 0,4 s efter ordet, men bilden klipps (0:38,9, 1:20,0) eller bubblorna täcker den (2:25,0) innan "1" hinner synas. Märkena är små (170 px) uppe i hörnet. Efter "ett" håller sången andan i 1,9 s, men bilden är då en stilla ubåt under ytan. | Låt märket landa 0,2 s före ordet och rita siffran på 0,25 s (`ritFran`, `ritSek`), och låt raden 3-2-1 stå kvar över klippet (`t1` = första "Blubb"). Gör det hållna slaget till ett "håll andan"-slag: ubåten ligger still i ytan, nosen tippar upp lite, apan gör o-mun. På första "Blubb" dyker den. Märkena kan gärna vara större och sitta över ubåten. | Barn räknar med, och "ett" är målet. Om ettan uteblir faller hela uppbyggnaden. Ett stilla slag före smällen är den tydligaste spänning en ettåring kan följa. | M | [gör] att ettan syns och slaget hålls · **[Sanna]** större märken mitt över ubåten (som i samlingen) |
| D2 | 0:41,9–0:46,0 · 1:23,0–1:25,2 · 2:25,0–2:27,0 | `stranden` (07), `refrang1` (08), `refrang2` (18), `sista-refrangen` (37–38, `BYT38`); `bubbelvagg()` | **Dyket syns aldrig.** I refräng 1 ligger ubåten redan under ytan från 0:38,9 och bubbelövergången täcker "havet" (0:43,2–0:43,9). I refräng 3 startar bubblorna redan 2:24,97, före "ett" (2:25,18) och 2 s före första "Blubb", så att ubåten är på revet innan någon sjungit "Blubb". | Visa dyket: ett litet tag bakåt (nosen upp, 0,3 s), sedan nosen ner, ett plask med ring och droppar, och bubblorna börjar på "havet", inte före. I sista refrängen flyttas `BYT38` så att bubblorna börjar efter "Blubb" 2:26,96. | Förväntan → handling → belöning, tre gånger. Barnet ska se att det som räknades ner faktiskt händer. | M | [gör] |
| D3 | 0:22,7–0:36,1 · 0:53,6–0:59,2 · 1:03,3–1:07,7 · 1:15,4–1:19,9 · 2:20,4–2:25,0 | `stranden`, `vers2`, `sista-refrangen`; `glid()`, `kam()` | **Hjälten är för liten för att man ska känna med den, och vyn står helt still.** Apans ansikte är ca 10 % av höjden. 013, 019 och 011 glider in mot ansiktet inför toppen (ark `00`). | Låt kameran glida långsamt in mot stora fönstret under frågorna och "Håll i er!" (t.ex. 0:53,6–0:59,2 från helbild till närbild på apan som tittar åt sidan), så att toppen landar i ett ansikte. Bygger på förra #1 (halvnära ska vara halvnära), men som en glidning i stället för fler klipp. | Små barn läser känslan i ett ansikte. En lugn inzoomning bygger förväntan utan tempo och ger reaktionstid utan nytt klipp. | M–L | [gör] |
| D4 | 1:37,2–1:49,4 | `missodet` (23–27) | **Missödet har ingen uppbyggnad och ingen reaktion.** Leoparden dyker upp på tornet från ingenstans (1:39,3, ingen lucka), far upp ur bild (1:39,9–1:40,2) och ligger sedan i vattnet. Apans ansikte ändras inte. Elefanten sprutar direkt, utan ett "aha"-slag. Leoparden landar 1:48,3 och svepet börjar 1:48,6, så att glädjen syns i 0,3 s. | Vingligt slag först: leoparden kikar upp ur luckan och vinglar två slag, sedan plask. Apan i närbild med o-mun (reaktionsslaget). Elefanten får ett idéslag (öronen upp, 0,5 s) innan den sprutar. Allas jubel syns minst 1 s före svepet (förra #4, #5). | Liten fara → ledsen → hjälp → glad är hela berättelsen för ett barn. Varje steg behöver ett eget slag som syns. | M | [gör] |
| D5 | 2:37,0–2:42,5 | `sista-refrangen` (41–42) | **Den största överraskningen tappar toppen.** Jättebubblan sluter sig fint (2:37,8–2:38,2), men bilden klipps mitt i lyftet (2:39,9) till en helbild där bubblan är liten, och sprickan 2:41,0 är några små gnistor. Kawaiiögonen (2 av 3) syns inte. | Stanna i halvnära genom sprickan (2:40,9, slag 147,68) med en glittring i bubblans form. Klipp sedan till helbild när ubåten sjunker tillbaka, eller lägg in en närbild på apans jubel. | Överraskningen behöver en tydlig upplösning. Om sprickan bara syns i liten skala märks inte slutet på det roliga. | S–M | [gör] |
| D6 | 2:18,7–2:25,0 | `sista-refrangen` (37) | **Sista nedräkningen ser ut som den första.** Det är samma små vy, bara ubåten, och elefanten och alpackan är inte med. Storyboarden kallar sista refrängen "största bilden". | Gör den sista nedräkningen störst: elefanten och alpackan på stranden räknar med (vinkar på varje siffra) och kameran glider in till ubåten mot "ett". | Kontrast: barnet känner igen nedräkningen och får mer den sista gången. | S–M | **[Sanna]** (storyboarden säger halvnära ubåten) |
| D7 | 2:50,8–2:54,9 | `hejda` (45) | "Hej" (2:51,38) kommer just när bubbelövergången är slut (2:51,4), och vinken är för liten för att synas. | Bubblorna klara 0,4 s före "Hej", och vinken (`vinkV`, förra #16) i halvnära. | Hejdåt är filmens känslosammaste ögonblick för små barn, och de vinkar gärna tillbaka. | S | [gör] |

Samlingen (2:42,5–2:49,0) väntar fortfarande på ditt beslut (förra #8). Arket `10-samlingen.jpg` visar hur den ser ut nu: små märken till höger, med fisken och maneten simmande runt dem.

## Flyt, i ordning

| # | Tid | Scen (`kit.js`) | Vad som händer nu | Ändra | Varför det hjälper ett litet barn | Storlek | |
|---|---|---|---|---|---|---|---|
| F1 | 1:54,5 · 2:09,4 · 2:14,6 | `discot` (28→29, 34→35, 35→36) | **Hoppklipp:** discot klipper mellan nästan samma utsnitt, ca 10 % större eller mindre, med figurerna på samma platser. Det ser ut som ett ryck, inte som en ny bild. | Byt antingen till ett riktigt nytt utsnitt (minst 1,5 gånger större) eller ta bort klippet och låt kameran glida in långsamt över två slag. | Ett hopp utan ny information stör blicken. Barnet tappar figuren en kort stund. | S | [gör] |
| F2 | 1:37,2–1:47,5 | `missodet` (23, 24, 27) | **Leoparden byter plats mellan bilderna.** Det lilla fönstret är tomt redan från 1:37,3, innan leoparden kommer ut. I 24 ligger den till höger om ubåten (1:40,3–1:43,6), men i strålbilden (1:47,3) börjar den i luften till vänster om ubåten, mellan elefanten och ubåten. | Leoparden syns i fönstret tills den klättrar ut. I 24 flyter den mot stranden, som storyboarden säger ("flyter iväg mot stranden"), så att strålen tar upp den där den syntes senast. | Små barn följer *var* saken är. Om den byter plats blir det en ny leopard. | S–M | [gör] |
| F3 | 2:39,9 | `sista-refrangen` (41→42) | Jättebubblan är uppe till höger i halvnära, och efter klippet är den liten till vänster om mitten (skala och plats hoppar samtidigt). | Lägg ubåten på samma tredjedel i båda bilderna, eller klipp när bubblan är mitt i bild (eller gör D5, som tar bort klippet). | Ögat ska inte behöva leta efter hjälten efter klippet. | S | [gör] |
| F4 | 0:17,3 · 0:53,6 · 1:20,0 · 1:34,5 · hela stranden | alla scenernas `*-effekter.wav`, `film/satt-ihop.sh` | **Platsljudet startar om vid varje klipp.** Varje scen tonar in sitt ljud från tystnad, så att undervattensljudet dyker 35 dB i 0,1–0,5 s vid klipp inom revet. Stranden ligger 20 dB under revet (−52 mot −33 dB), så vågorna hörs knappt. | Lägg ett obrutet platsljud per plats i `satt-ihop.sh` (stranden 0:17,3–0:43,2, revet 0:43,9–1:35,4 osv.) i stället för en intoning per scen, och höj stranden till ungefär revets nivå. | Jämnt ljud under klippen gör att bildbytena känns mjuka. Ett hål i ljudet hörs som ett ryck. | S | [gör] |
| F5 | 0:17,6–0:18,4 och 0:16,0 | `ritintro`, `stranden` (01→02) | Papperet öppnas i cirkeln och klipper till elefanten och alpackan 0,1 s efter att cirkeln fyllt bilden, så att helbilden aldrig hinner ses (två byten på 0,8 s). Bilden fylls i på 0,2 s (0:16,0–0:16,1) och blir ett litet hopp. | Låt helbilden stå ca 1 s (klippet till 02 ca 0:19,4, så att vinken ligger kvar på slagen 6,64/6,89). Fyll ubåten på ca 0,5 s (`kritan-ritar.js`). | Barnet behöver se *var* vi är innan det klipps till detaljer, och teckningen ska hinna bli den riktiga ubåten. | S | [gör] |
| F6 | 0:22,7–0:28,3 · 0:30,1–0:36,1 · 0:53,6–0:59,2 · 1:03,3–1:07,7 · 2:20,4–2:25,0 | samma som D3; `glid()` | Långa bilder med låst kamera och nästan stilla ubåt (5–6 s). Det känns stillastående, och de upprepade vyerna gör klippen mellan dem till hopp. | Lägg en svag glidning (1–3 % per sekund) i bilder över 4 s, åt olika håll i de upprepade vyerna. Görs tillsammans med D3. | Lugn rörelse håller kvar blicken utan att det blir hektiskt (013 och 019 gör så). | M | [gör] |
| F7 | 1:48,3–1:48,6 · 2:18,4 | `missodet` → svepet, `discot` → svepet | Svepen börjar mitt i en rörelse: leoparden har precis landat, och den sista bubblan i discot har just kommit. | Låt rörelsen landa och stå ett slag innan svepet börjar (samma justering som D4). | Ett avslut före övergången ger en tydlig paus mellan delarna. | S | [gör] |
| F8 | 2:00,1–2:00,9 | `discot` (32) | Apans hopp når nästan överkanten och huvudet nuddar bildkanten. | Lite lägre hopp eller lite lägre kamera. | Ansiktet ska inte klippas av. | S | [gör] |

## Det som redan fungerar

- Skärmriktningen håller hela filmen: ubåten pekar åt höger, fisken simmar höger → vänster och ingen vänder sig.
- Bubbelövergången är mjuk och passar temat.
- Glittret på "turkos" och "färg" i närbilderna landar på orden (t.ex. 0:52,9).
- Jättebubblan som sluter sig är filmens finaste ögonblick och behöver bara en upplösning (D5).
- Ljudnivån och irisen på sista ackordet är rätt.

## Kontaktark (`granskning/drama/`)

| Ark | Visar |
|---|---|
| `00-jamfor-push-in.jpg` | 013, 019 och 011 glider in mot ansiktet; 070 har samma låsta vy (D3, F6) |
| `01`–`03` | ettan syns aldrig, alla tre nedräkningarna (D1), och bubblorna före "ett" (D2) |
| `04-dyket-syns-inte.jpg` | refräng 1: ubåten under ytan före "Blubb", bubblorna täcker "havet" (D2) |
| `05-leoparden-trillar.jpg`, `06-stralen-jublet-och-svepet.jpg` | missödet: tomt fönster, leoparden ut ur bild, jublet 0,3 s (D4, F2, F7) |
| `07-jattebubblan-hopp-och-liten-spricka.jpg` | hoppet vid 2:39,9 och den lilla sprickan (D5, F3) |
| `08-discot-hoppklipp-och-svaga-rorelser.jpg` | hoppklippet 1:54,5 och solona (F1, F8) |
| `09-papperet-oppnas-helbilden-hinns-inte.jpg` | cirkeln och klippet 0,1 s senare (F5) |
| `10-samlingen.jpg` | samlingen i dag (väntar på ditt beslut) |
| `11-vers2-stilla-vy.jpg` | frågeleken i samma stilla vy (D3, F6) |
