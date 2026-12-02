# Storyboard – Avsnitt 070 · Turkosa sången (godkänd av Sanna 2026-12-02)

Efter Sannas egen sång (`../sang.m4a`, 3:01,2, 117,5 bpm) och ordtiderna i [`../rader.txt`](../rader.txt). Formen är [`format/fargsang-v2.md`](../../../format/fargsang-v2.md), utsnitten [`format/bildutsnitt.md`](../../../format/bildutsnitt.md). Skisserna: [`skissark.jpg`](skissark.jpg), byggt av `node bygg.mjs` ur [`board.html`](board.html) och den här tabellen.

## Siffrorna

<!-- RAKNING -->
- **Hårda klipp:** 42 under sången (3:01,2) = **13,9 per minut**. Från ritintrot till kritirisen (185,7 s) 13,6 per minut. Målet är 8–14.
- **Övergångar som inte är klipp:** bubbelövergång 4, kritsvep 3, kritiris 1.
- **Längsta helbild:** 5,2 s (bild 35 och 01). Ingen helbild står still: ubåten, fiskarna eller dansarna rör sig hela tiden.
- **Bilder:** 49 i sången, 1 i ritintrot.
<!-- /RAKNING -->

## Tiderna

- **Sångtid** = tid i `sang.m4a`, som i `rader.txt`.
- **Avsnittstid = sångtid + 13,2**: sångintrot 8,7 s, sedan ritar kritan 9,7 s (som Lila 1/12), och sångens förspel börjar 4,5 s in i ritandet (som Lila, där förspelet går under ritandet). Papperet öppnas på sångtid 4,1, så stranden får 5,4 s av förspelet. Ändras ritintrot ändras talet, och då flyttas hela kolumnen.
- **Ordtiderna** i "på ordet" är mätta med whisper-cli (large-v3-turbo, DTW-ordtider, 2026-12-02; `storyboard-v2/ordtider.json`). Där ingen sjunger står **slag N,NN**: taktslaget (117,5 bpm, slaget 0,511 s, första slaget 0,51). DTW ligger ofta 0,1–0,3 s efter ordets början, så lägg handlingen på ordet eller strax före, och lyssna på dem som räknas (3-2-1 och klistermärkena) i `--snabb`.
- **`rader.txt` stämmer inte överallt:** "Vad är turkost?" sjungs 43,4 (inte 40,4), "Ska vi dyka?" 60,4 (inte 58,3) och "Nu ska vi dansa!" 101,5 (inte 96,2). Radstarterna där ligger i genomsnitt 0,6 s före orden. Bildgränserna följer de uppmätta orden.

## Utsnitten med ubåten

Ubåten med alpackan är "figuren" i ytan och på revet. Måtten följer `bildutsnitt.md` så gott det går för ett fordon:
- **helbild:** hela ubåten ca 40 % av bildhöjden, platsen runt om, på en tredjedelslinje;
- **halvnära:** ubåten fyller ca 60 % av höjden, båda fönstren tydliga;
- **närbild:** stora fönstret, alpackans ansikte med ögonen på övre tredjedelen (eller lilla fönstret med nallen);
- **detalj:** saken eller en del av ubåten (skrovet, tornet) fyller 40–60 % av höjden.

I discot och på stranden gäller måtten för figurerna (430 px kroppshöjd i helbild, alla djur lika stora).

## Bild för bild

`in` = hur bilden börjar: **klipp** (hårt klipp, kameran står still i bilden), **–** (fortsätter från bilden före), **bubbel** (bubbelövergång mellan ytan och revet, 1,2 s), **kritsvep** (1,6 s, skillen `kritovergang`), **iris** (kritirisen).

| id | sångtid | avsnittstid | in | plats · utsnitt | sjungs | på ordet | i bild | ljud i klippet |
|---|---|---|---|---|---|---|---|---|
| 00 | – | 0:00.0–0:08.7 | – | Sångintrot (fast) | – | – | Gemensamma sångintrot, hela jingeln, 8,7 s | jingeln |
| 00a | – | 0:08.7–0:13.2 | kritsvep | Papper · detalj | Malin: *"Titta!"* | kritan börjar: konturen i ett drag | Kritan ritar **ubåtens** kontur i ett drag (Lila 1/12: fordonet ritas, inte saken), lugnt | vågsus in 1,2 s, kritan på papperet |
| 01 | 0:00.0–0:05.2 | 0:13.2–0:18.4 | – | Papper → Stranden · detalj → helbild | *(förspelet börjar under ritandet)* Malin: *"En ubåt!"* | slag 1,02: detaljstreck (fönstren, tornet, propellern); slag 2,55: bilden fylls i inifrån och Malin säger "En ubåt!"; slag 4,08: papperet öppnas i en cirkel runt ubåten mot stranden | Den riktiga ubåten fylls i, gnistor, kritan flyger ut uppe till höger. Cirkeln växer och ubåten ligger i ytan, elefanten och apan på sanden | pling, vågsus |
| 02 | 0:05.2–0:09.5 | 0:18.4–0:22.7 | klipp | Stranden · halvnära elefanten och apan | *(förspel)* | slag 6,64 och 6,89: vinkar 0,25 s isär | Elefanten och apan vinkar mot ubåten, elefanten lyfter snabeln | kort lågt elefanttrumpet, vågsus |
| 03 | 0:09.5–0:15.1 | 0:22.7–0:28.3 | klipp | Stranden · halvnära ubåten | Titta på vår ubåt! Vilken färg har den? | "ubåt" 12,26: gupp och gnistor; "färg" 13,46: alpackan tittar ner mot skrovet | Ubåten i ytan, alpackan i stora fönstret, nallen i det lilla | vågsus |
| 04 | 0:15.1–0:16.9 | 0:28.3–0:30.1 | klipp | Stranden · detalj skrovet | Den är turkos! | "turkos" 15,96: krit-gnistor över skrovet | Det turkosa skrovet med den gula randen | pling |
| 05 | 0:16.9–0:22.9 | 0:30.1–0:36.1 | klipp | Stranden · halvnära ubåten | Kom, nu åker vi! Är ni redo? Håll i er! | "åker" 17,68: propellern snurrar igång; "redo" 20,38: nallen blinkar mot barnet; "er" 22,34: alpackan tar tag i fönsterringen | Skum bakom propellern | lågt propellersurr |
| 06 | 0:22.9–0:25.7 | 0:36.1–0:38.9 | klipp | Stranden · helbild | Tre, två, ett … | 3 23,34 · 2 24,32 · 1 25,50: ett klistermärke per siffra, ubåten sjunker ett steg per siffra | Vattnet når fönstren, elefanten och apan vinkar vid kanten | litet plask per siffra |
| 07 | 0:25.7–0:28.7 | 0:38.9–0:41.9 | klipp | Ytan · halvnära ubåten | Blubb, blubb, blubb! | 27,36 · 27,94 · 28,42: en bubbla poppar per blubb | Ubåten ligger djupt i ytan, vattnet upp till fönstrens underkant | inget (sångens blubb räcker) |
| 08 | 0:28.7–0:32.8 | 0:41.9–0:46.0 | bubbel | Ytan → Revet · helbild | Ner i havet! Blubb, blubb, blubb! | "havet" 30,38: nosen tippar ner och bubblorna täcker bytet; blubbarna 31,52 · 32,04 · 32,54: tre bubblor ur periskopet | Ubåten glider ner i revet uppifrån, ljusstrålarna | plask, bubbelsus under övergången |
| 09 | 0:32.8–0:35.0 | 0:46.0–0:48.2 | klipp | Revet · halvnära ubåten | Simma med mig! | "simma" 33,50: små gula och orange fiskar simmar in och följer med | Korallerna bakom. **Överraskning 1 (liten):** småfiskarna simmar ihop till en båge och ubåten glider igenom på "mig" | bubbelsus lågt (platsljud under vattnet) |
| 10 | 0:35.0–0:40.4 | 0:48.2–0:53.6 | klipp | Revet · närbild stora fönstret | Turkos, turkos, vilken härlig färg! | "turkos" 35,76 och 36,80: glitter runt fönsterringen; "färg" 39,54: alpackan jublar | Alpackan i plommonfönstret, korall i glaset | – |
| 11 | 0:40.4–0:46.0 | 0:53.6–0:59.2 | klipp | Revet · halvnära ubåten | Vad är turkost? Titta här! | "turkost" 44,00: alpackan tittar åt vänster, nallen åt höger (tyst takt); "här" 45,76: alpackan pekar åt höger | Revet runt om, inget turkost i bild än | – |
| 12 | 0:46.0–0:50.1 | 0:59.2–1:03.3 | klipp | Revet · helbild | En liten fisk som simmar förbi. | "fisk" 47,94: papegojfisken mitt i bild, glittrar; "förbi" 49,58: förbi stora fönstret och ut till vänster | Fisken simmar in från höger, alpackan följer den med blicken. Fisken simmar vidare i samma fart över klippet till 13, inga hopp (Lila 1/12) | pling på "fisk" |
| 13 | 0:50.1–0:54.5 | 1:03.3–1:07.7 | klipp | Revet · halvnära ubåten | Vad är turkost? Titta där! | "turkost" 52,22: båda tittar runt; "där" 54,12: nallen tittar upp | – | – |
| 14 | 0:54.5–0:58.3 | 1:07.7–1:11.5 | klipp | Revet · halvnära maneten över tornet | En liten manet som guppar så. | "manet" 55,76: maneten guppar ner i bild och glittrar; "guppar" 57,20 och "så" 58,04: ett gupp per ord | Tornet och nallens fönster nertill | pling på "manet" |
| 15 | 0:58.3–1:02.2 | 1:11.5–1:15.4 | klipp | Revet · närbild alpackan | Ska vi dyka? | "dyka" 61,14: alpackan nickar mot barnet och väntar | – | alpackans glada läte i pausen |
| 16 | 1:02.2–1:06.7 | 1:15.4–1:19.9 | klipp | Revet · halvnära ubåten | Håll i er! Tre, två, ett … | "er" 63,48: nosen tippar ner; 3 64,46 · 2 65,44 · 1 66,62: klistermärken, ubåten sjunker ett steg per siffra och ljuset blir blåare | – | – |
| 17 | 1:06.7–1:09.8 | 1:19.9–1:23.0 | klipp | Djupare rev · detalj tornet | Blubb, blubb, blubb! | 68,50 · 69,02 · 69,52: tre stora bubblor ur periskopet | Refräng 2: samma handlingar, nya utsnitt, blåare ljus | – |
| 18 | 1:09.8–1:12.0 | 1:23.0–1:25.2 | klipp | Djupare rev · helbild | Ner i havet! | "havet" 71,44: ubåten glider ner förbi korallerna, sanden kommer upp | Sjöstjärnan ligger på botten. **Överraskning 2:** ubåten glider genom en stor korallbåge på "havet" | – |
| 19 | 1:12.0–1:13.9 | 1:25.2–1:27.1 | klipp | Djupare rev · närbild lilla fönstret | Blubb, blubb, blubb! | 72,60 · 73,14 · 73,64: nallen blinkar på varje blubb, bubblor glider förbi glaset | – | – |
| 20 | 1:13.9–1:18.6 | 1:27.1–1:31.8 | klipp | Djupare rev · helbild | Simma med mig! Turkos, turkos, | "simma" 74,50: fisken, maneten och småfiskarna simmar med i ett led; "turkos" 76,68: fisken glittrar, 77,86: maneten glittrar | Fisken och maneten har samma plats och fart som i 12 och 14 | – |
| 21 | 1:18.6–1:21.2 | 1:31.8–1:34.4 | klipp | Djupare rev · närbild alpackan | vilken härlig färg! | "färg" 80,64: jublar, kawaiiögon (1 av 3) | – | – |
| 22 | 1:21.2–1:24.0 | 1:34.4–1:37.2 | bubbel | Revet → Stranden · helbild | *(Blubb … utdraget)* | slag 81,76: ubåten stiger, bubblorna täcker bytet; slag 83,29: den poppar upp i ytan | Mellanspelet (missödet) börjar | plopp |
| 23 | 1:24.0–1:28.0 | 1:37.2–1:41.2 | klipp | Stranden · halvnära tornet | *(mellanspel)* | slag 84,31: luckan öppnas och nallen kikar upp; slag 86,36: nallen tippar framåt och trillar i | Alpackan ser det genom fönstret | lucka, plask |
| 24 | 1:28.0–1:30.4 | 1:41.2–1:43.6 | klipp | Stranden · helbild | *(mellanspel)* | – | Nallen flyter iväg på vågorna mot stranden, alpackan i fönstret tittar efter | vågsus |
| 25 | 1:30.4–1:32.0 | 1:43.6–1:45.2 | klipp | Stranden · närbild alpackan | *(mellanspel)* | reaktionsslag: ledsen, öronen sjunker | – | litet ledset alpackaläte |
| 26 | 1:32.0–1:34.0 | 1:45.2–1:47.2 | klipp | Stranden · halvnära elefanten | *(mellanspel)* | slag 93,00: elefanten sprutar | Elefanten ser nallen, sänker snabeln i vattnet och sprutar | elefanttrumpet, vattenstråle |
| 27 | 1:34.0–1:36.2 | 1:47.2–1:49.4 | klipp | Stranden · helbild | *(mellanspel)* | slag 95,05: nallen landar i tornet | Nallen far i en båge på strålen och landar i tornet. Alpackan sträcker upp armarna, apan klappar över magen | plopp |
| 28 | 1:36.2–1:41.3 | 1:49.4–1:54.5 | kritsvep | Discot · helbild | *(instrumentalt)* | slag 96,58 (svepet öppnar): dansarna gungar in i takt, en på varje slag | Alpackan, elefanten och apan på rad, lika stora, gungar i takt. Nallen sitter vid kanten (instrumentalt till 1:41,5). **Discoljuset** (Röda och Lila): väggen mörknar när kulan kommer ner, käglor och färgfläckar, glimtar på slaget, alltid bakom figurerna | discoljuset |
| 29 | 1:41.3–1:42.9 | 1:54.5–1:56.1 | klipp | Discot · halvnära alla tre | Nu ska vi dansa! | "dansa" 102,48: alla tre sträcker upp armarna | Alla tre i bild, armarna upp på "dansa" | – |
| 30 | 1:42.9–1:44.9 | 1:56.1–1:58.1 | klipp | Discot · halvnära alpackan (solo) | Simma med armarna! | "simma" 103,48 och "armarna" 104,48: två simtag | Varv 1: en dansare per rörelse, solot kliver fram i ett mjukt ljus. **Dansmärket** uppe till höger (`dansmarke.js`, Lila), dansen flytande som 006 v2 | – |
| 31 | 1:44.9–1:46.8 | 1:58.1–2:00.0 | klipp | Discot · halvnära elefanten (solo) | Huka dig ner! | "ner" 106,54: hukar | – | – |
| 32 | 1:46.8–1:47.7 | 2:00.0–2:00.9 | klipp | Discot · halvnära apan (solo) | Hoppa upp! | "upp" 107,46: hoppar | – | – |
| 33 | 1:47.7–1:52.6 | 2:00.9–2:05.8 | klipp | Discot · närbild alpackan | Blås en bubbla! *(Blubb, blubb …)* | "Blås": pinnen kommer upp ur flaskan till munnen; "bubbla" 108,62: o-mun, en turkos bubbla växer ur ringen (överraskningen), kawaiiögon (3 av 3); slag 110,38: den lossnar | – | – |
| 34 | 1:52.6–1:56.2 | 2:05.8–2:09.4 | klipp | Discot · halvnära alla tre | *(instrumentalt)* | slag 114,97: bubblan poppar med gnistor | Bubblan svävar över dem, alla tittar upp | plopp |
| 35 | 1:56.2–2:01.4 | 2:09.4–2:14.6 | klipp | Discot · helbild | Snurra runt! *(Snurra runt!)* Vicka på rumpan! | "runt" 118,68: alla hoppar runt i en liten ring på stället, ansiktet framåt hela tiden (inga fiskar, Sanna 2026-12-02); "rumpan" 120,62: höfterna och svansarna vickar | Varv 2: alla gör samma | – |
| 36 | 2:01.4–2:05.5 | 2:14.6–2:18.7 | klipp | Discot · halvnära alla tre | Hoppa upp! Blås en bubbla! | "upp" 122,52: alla hoppar; "Blås": alla tre lyfter pinnen ur flaskan; "bubbla" 124,86: tre turkosa bubblor växer ur ringarna (såpbubbelflaska och pinne i kod, Sanna 2026-12-02) | – | – |
| 37 | 2:05.5–2:12.1 | 2:18.7–2:25.3 | kritsvep | Stranden · halvnära ubåten | En gång till! Är ni redo? Tre, två, ett … | "till" 126,68: alpackan sträcker upp armarna; "redo" 128,84: nallen blinkar; 3 129,76 · 2 130,74 · 1 131,98: klistermärken, ubåten sjunker | – | litet plask per siffra |
| 38 | 2:12.1–2:17.2 | 2:25.3–2:30.4 | bubbel | Revet · helbild | Blubb, blubb, blubb! Ner i havet! | 133,76 · 134,28 · 134,76: tre stora bubblor; "havet" 136,70: ubåten glider ner mitt i revet | Sista refrängen, största bilden | bubbelsus |
| 39 | 2:17.2–2:19.2 | 2:30.4–2:32.4 | klipp | Revet · närbild alpackan | Blubb, blubb, blubb! | 137,80 · 138,32 · 138,80: o-mun på varje blubb, bubblor förbi glaset | – | – |
| 40 | 2:19.2–2:23.8 | 2:32.4–2:37.0 | klipp | Revet · helbild | Simma med mig! Turkos, turkos, | "simma" 139,74: alla fiskar, maneten och småfiskarna simmar med; glitter på "turkos" 141,84 och 142,98 | – | – |
| 41 | 2:23.8–2:26.6 | 2:37.0–2:39.8 | klipp | Revet · halvnära ubåten i jättebubblan | vilken härlig färg! | "härlig" 145,08: bubblan sluter sig; "färg" 145,74: den lyfter, alpackan jublar med kawaiiögon (2 av 3) | **Överraskning 3 (störst):** en jättestor turkos bubbla sluter sig runt ubåten på "härlig" och lyfter den mjukt mot ljuset på "färg" | – |
| 42 | 2:26.6–2:29.3 | 2:39.8–2:42.5 | klipp | Revet · helbild | *(färgen hålls)* | slag 147,68: jättebubblan spricker med glitter och ubåten sjunker mjukt tillbaka | – | – |
| 43 | 2:29.3–2:35.8 | 2:42.5–2:49.0 | klipp | Revet · halvnära ubåten | En turkos fisk! En turkos manet! En turkos ubåt! | "fisk" 150,94 · "manet" 152,82 · "ubåt" 155,38: klistermärket slås upp stort mitt i bild och flyger till raden överst | Samlingen. Alpackan och nallen tittar upp mot varje märke. Den riktiga saken simmar in med varje märke (fisken, maneten, en liten ubåt), som i Lila 1/12 | pling per märke |
| 44 | 2:35.8–2:37.6 | 2:49.0–2:50.8 | klipp | Revet · helbild | Nu åker vi upp! | "upp" 157,12: ubåten stiger, bubblorna börjar | – | bubbelsus |
| 45 | 2:37.6–2:41.7 | 2:50.8–2:54.9 | bubbel | Stranden · helbild | Hej då, havet! | "hej" 158,18 · "då" 159,18: alla vinkar, 0,25 s isär; "havet" 160,72 | Hemma igen: alpackan i fönstret, elefanten och apan på sanden. Vinkningen med `vinkV` och `armHojd` ur 008:s kit.js, vänster arm, bort från svansen | vågsus |
| 46 | 2:41.7–2:47.5 | 2:54.9–3:00.7 | klipp | Stranden · halvnära ubåten | Blubb, blubb, blubb! | 162,08 · 162,62 · 163,12 och 166,14 · 166,68 · 167,14: turkosa bubblor stiger ur havet och poppar, en per blubb | – | – |
| 47 | 2:47.5–2:52.0 | 3:00.7–3:05.2 | klipp | Stranden · halvnära elefanten och apan | *(instrumentalt slut)* | från slag 168,12: gungar i takt, elefanten sprutar en liten fontän | – | lågt trumpet |
| 48 | 2:52.0–2:56.0 | 3:05.2–3:09.2 | klipp | Stranden · helbild | *(instrumentalt slut)* | – | Ubåten guppar vid stranden, alla gungar i takt | vågsus |
| 49 | 2:56.0–3:01.2 | 3:09.2–3:14.4 | klipp | Stranden · närbild alpackan | *(sista ackordet 2:57,8–3:00,4)* | slag 177,83 till 180,35 (sista ackordet, sedan tyst): kritirisen sluter sig runt alpackans ansikte, stjärnglimt när ackordet tar slut | Alpackan ler mot barnet | sångens svans tonas ut |
| 50 | – | 3:18.2–3:19.7 | iris | Svart | – | – | Högst 1,5 s svart | – |
| 51 | – | 3:19.7– | – | Prenumerera-kortet | – | – | `produktion/youtube/prenumerera/` | – |
| 52 | – | efter kortet | – | Outrot (fast) | – | – | `format/intro-outro.md` | – |

## Reglerna, en och en

- **Varje sjungen rad har en bild och en handling, saken på ordet:** se kolumnen "på ordet". Fisken (12), maneten (14) och ubåten (03, 04) syns på sina ord; klistermärkena 3-2-1 och samlingen landar på sina ord.
- **Bilden på orden** (minnet): "blubb" = en bubbla i bild per blubb, "turkos" = glitter, "simma med mig" = fiskar simmar in, "huka", "hoppa", "blås en bubbla" syns på ordet.
- **Reaktionstid för små barn** (minnet): reaktionsslag med närbild efter frågorna (11, 13), när nallen trillar i (24 → 25) och när den kommer tillbaka (27). Frågorna "Vad är turkost?" får den tysta takten i bild, utan klipp.
- **Dansen i två varv:** varv 1 en dansare per rörelse (30–33), varv 2 alla (35–36).
- **Klistermärkena vid 2:29:** 43, en sak per rad: fisken, maneten, ubåten.
- **Kritirisen** på sista tonen (49), **prenumerera-kortet** före outrot (51).
- **Lugn rörelse:** guppen är små och mjuka, inga stora studsar. Hoppen i dansen landar mjukt.
- **Figurerna vänds aldrig:** ubåten pekar åt höger hela filmen, fisken simmar höger → vänster utan att vända, "Snurra runt" är hopp i en ring med ansiktet framåt (Sanna 2026-12-02). "Vicka på rumpan" görs framifrån: höfterna och svansen vickar, ingen vänder ryggen till.
- **Inga djurnamn** i något som sägs eller sjungs: bara Malins repliker i ritintrot ("En fisk! En turkos fisk!").
- **Kawaiiögon** tre gånger: 21, 33 och 41.
- **Lärdomar från Röda (013) och Lila (008, Sannas feedback 1/12):**
  - ritintrot ritar fordonet (ubåten), inget "Nu kör vi!", förspelet går under ritandet och papperet öppnas i en cirkel runt teckningen;
  - en överraskning per refräng, större varje gång (09 bågen av fiskar, 18 korallbågen, 41 jättebubblan);
  - den riktiga saken kommer in med varje klistermärke i samlingen (43);
  - inga hackiga klipp: fisken och maneten simmar vidare utan hopp, och den som flyger iväg rör sig inte plötsligt;
  - discoljuset och dansmärket i discot, dansen som 006 v2;
  - ubåten guppar med ett kort gupp på slaget och ligger stilla däremellan (brandbilen i Röda, 27/11), inte i en jämn våg;
  - glittret sitter i en ring runt sakens egen form;
  - vinkningen som i Lila: `vinkV` och `armHojd`, vänster arm, bort från svansen.
- **Kontinuitet runt klipp:** samma plats har samma koraller och samma ubåtsläge före och efter klippet. Se bildparen i skissarket.

## Öppna frågor

Se "Öppet efter storyboarden" i [`../plan.md`](../plan.md).
