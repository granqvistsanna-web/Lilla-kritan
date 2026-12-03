# Storyboard v3 – Avsnitt 070 · Turkosa sången, ny sång (förslag 2026-12-03, inte godkänt)

Efter den nya sången (`../sang-v2/sang-v2.mp3`, "Turkos ubåt", 2:34,6) och ordtiderna i [`../sang-v2/rader-v2.txt`](../sang-v2/rader-v2.txt). Bygger på den godkända [`../storyboard-v2/storyboard.md`](../storyboard-v2/storyboard.md): samma platser, utsnitt, regler och överraskningar, och kolumnen **skiss** säger vilken v2-bild som återanvänds (eller `ny…` för en ny skiss). Skisserna: [`skissark.jpg`](skissark.jpg), byggt av `node bygg.mjs`.

## Vad som ändrats mot v2

- **Ny vers: "Vad finns i bubblan?"** Fyra bubblor med en suddig turkos skugga inuti kommer fram till ubåten. Frågan får en tyst takt för barnet att gissa, sedan spricker bubblan på ordet och saken kommer ut: **fisken** (12), **maneten** (14), **snäckan** (20), **sjöhästen** (22). Bubblorna är en ny sak i kod (klar bubbla, vit kant, glans, skugga inuti).
- **Två nya saker:** [turkosa snäckan](../../../rekvisita/snacka-turkos.md) och [turkosa sjöhästen](../../../rekvisita/sjohast-turkos.md) (Flow 2026-12-03, urklippta med vit kant för ca 400 px höjd i bild).
- **Bara en 3-2-1**, i början (05). Sången har ingen före refräng 2 och 3.
- **Sista refrängen börjar direkt i revet** efter discot (29): kritsvep in i revet och ubåten glider ner uppifrån. Ingen strand och inget "En gång till!".
- **Missödet med nallen är borta** (Sanna 2026-12-03). Sången har inget mellanspel, och i det instrumentala slutet (38–40, 2:17,8–2:29,5) gungar alla i takt vid stranden som i v2 46–48. Scenen `missodet` används inte.
- **Samlingen har fyra märken** (35): fisken, maneten, snäckan, sjöhästen (ubåten är inte med).
- **Dansen:** "Huka dig ner", "Snurra runt" och "Vicka på rumpan" finns inte i den nya sången. Varv 1 är solon (simma, blåsa, hoppa), varv 2 alla tre. "Simma med armarna" sjungs två gånger i rad (27), andra gången byter simtagen håll.
- **Ritintrot och stranden i början** är oförändrade: förspelet är ca 8,5 s (v2: 9,5), så "Titta, en ubåt!" kommer nästan där "Titta på vår ubåt!" kom.

## Siffrorna

<!-- RAKNING -->
- **Hårda klipp:** 36 under sången (2:34,6) = **14,0 per minut**. Från ritintrot till kritirisen (159,1 s) 13,6 per minut. Målet är 8–14.
- **Övergångar som inte är klipp:** bubbelövergång 2, kritsvep 3, kritiris 1.
- **Längsta helbild:** 6,7 s (bild 37). Ingen helbild står still: ubåten, fiskarna eller dansarna rör sig hela tiden.
- **Bilder:** 41 i sången, 1 i ritintrot.
<!-- /RAKNING -->

## Tiderna

- **Sångtid** = tid i `sang-v2.mp3`. **Avsnittstid = sångtid + 13,2**, samma som v2 (sångintrot 8,7 s, sedan ritar kritan och förspelet går under ritandet).
- **Ordtiderna** är whisper-cli (large-v3-turbo, 2026-12-03), ca ±0,3 s. De är **inte kontrollerade i örat**. Osäkrast är introt (0–17 s) och 3-2-1 (whisper ger 17,2 · 18,0 · 19,0 eller 17,0 · 18,4 · 19,4), så lyssna in dem i `--snabb` innan klistermärkena läggs. Där ingen sjunger står "på slaget": taktslaget är inte uppmätt för den här sången än (ca 116–120 bpm efter blubbarna).

## Bild för bild

`in` = **klipp**, **–** (fortsätter), **bubbel** (bubbelövergång 1,2 s), **kritsvep** (1,6 s, `kritovergang`), **iris** (kritirisen). **skiss** = v2-bildens nummer eller en ny skiss.

| id | sångtid | avsnittstid | in | plats · utsnitt | sjungs | på ordet | i bild | ljud i klippet | skiss |
|---|---|---|---|---|---|---|---|---|---|
| 00 | – | 0:00.0–0:08.7 | – | Sångintrot (fast) | – | – | Gemensamma sångintrot, hela jingeln, 8,7 s | jingeln | 00 |
| 00a | – | 0:08.7–0:13.2 | kritsvep | Papper · detalj | Malin: *"Titta!"* | kritan börjar: konturen i ett drag | Kritan ritar ubåtens kontur (som v2 00a) | vågsus in 1,2 s, kritan på papperet | 00a |
| 01 | 0:00.0–0:05.2 | 0:13.2–0:18.4 | – | Papper → Stranden · detalj → helbild | *(förspelet börjar under ritandet)* Malin: *"En ubåt!"* | som v2: detaljstreck, bilden fylls i och Malin säger "En ubåt!", papperet öppnas i en cirkel runt ubåten mot stranden | Som v2 01, oförändrad | pling, vågsus | 01 |
| 02 | 0:05.2–0:08.4 | 0:18.4–0:21.6 | klipp | Stranden · halvnära elefanten och apan | *(förspel)* | på slaget: vinkar 0,25 s isär | Som v2 02 | kort lågt elefanttrumpet, vågsus | 02 |
| 03 | 0:08.4–0:13.4 | 0:21.6–0:26.6 | klipp | Stranden · halvnära ubåten | Titta, en ubåt! Den är turkos! | "ubåt" ca 9,7: gupp och gnistor runt ubåten "turkos" ca 12,2: krit-gnistor över skrovet | Ubåten i ytan, alpackan i stora fönstret, nallen i det lilla (som v2 03) Som v2 04 | vågsus, pling | 03 |
| 04 | 0:13.4–0:17.0 | 0:26.6–0:30.2 | klipp | Stranden · halvnära ubåten | Kliv in, kliv in! Är ni redo? | "in" 14,0: alpackan vinkar åt barnet att komma (armen snett ut, en arm); "in" 14,8: nallen kikar upp i lilla fönstret; "redo" 16,0: propellern snurrar igång och alpackan tar tag i fönsterringen | **Nytt:** "Kliv in" är en inbjudan till barnet, ingen kliver i (alpackan sitter redan i). Skum bakom propellern | lågt propellersurr | 05 |
| 05 | 0:17.0–0:19.6 | 0:30.2–0:32.8 | klipp | Stranden · helbild | Tre, två, ett! | 3 ca 17,2 · 2 ca 18,2 · 1 ca 19,2 (whisper osäker, lyssna in): ett klistermärke per siffra, ubåten sjunker ett steg per siffra | Vattnet når fönstren, elefanten och apan vinkar vid kanten (som v2 06) | litet plask per siffra | 06 |
| 06 | 0:19.6–0:21.0 | 0:32.8–0:34.2 | klipp | Ytan · halvnära ubåten | Ner, ner, ner i vattnet! | ett steg ner per "ner" (ca 0,35 s isär); "vattnet" ca 21,0: nosen tippar ner | Vattenlinjen går upp över skrovet | plask | 07 |
| 07 | 0:21.0–0:24.0 | 0:34.2–0:37.2 | bubbel | Ytan → Revet · helbild | Blubb, blubb, blubb, blubb! | bubblorna täcker bytet; blubbarna 21,8 · 22,3 · 22,8 · 23,3: en bubbla ur periskopet per blubb (fyra här) | Ubåten glider ner i revet uppifrån, ljusstrålarna (som v2 08) | bubbelsus under övergången | 08 |
| 08 | 0:24.0–0:28.3 | 0:37.2–0:41.5 | klipp | Revet · halvnära ubåten | Runt vår ubåt! Ner, ner, ner i vattnet! Blubb, blubb, blubb! | "runt" 24,1: bubblorna går i en ring runt ubåten; "ner" 25,2–25,9: ubåten glider ett steg djupare per ner 26,8 · 27,3 · 27,8: o-mun på varje blubb, bubblor glider förbi glaset | Korallerna bakom | bubbelsus lågt | 11 |
| 09 | 0:28.3–0:30.1 | 0:41.5–0:43.3 | klipp | Revet · helbild | Turkos ubåt! | "turkos" 28,4: glitter runt ubåten; "ubåt" 29,1: ubåten glider genom bågen | **Överraskning 1 (liten):** småfiskarna simmar ihop till en båge (som v2 09) | – | 09 |
| 10 | 0:30.1–0:36.2 | 0:43.3–0:49.4 | klipp | Revet · halvnära ubåten | En bubbla kommer! *(kommer …)* | "bubbla" 30,9: en stor klar bubbla stiger upp underifrån och glider mot stora fönstret "kommer" 33,4: alpackan följer bubblan med blicken; slag: hon lutar sig mot glaset | **Nytt: bubblan med något i.** Klar bubbla med en suddig turkos skugga inuti, vit kant och glans som de andra bubblorna Bubblan svävar förbi glaset, skuggan inuti rör sig | bubbelsus | nyB1 |
| 11 | 0:36.2–0:38.3 | 0:49.4–0:51.5 | klipp | Revet · detalj bubblan | Vad finns i bubblan? | "bubblan" 37,2: skuggan inuti vickar; tyst takt 37,6–38,3 för barnet att gissa | Bubblan fyller halva bilden, fönsterringen i kanten | – | nyB3 |
| 12 | 0:38.3–0:42.8 | 0:51.5–0:56.0 | klipp | Revet · helbild | En fisk! En turkos fisk! | "fisk" 38,6: bubblan spricker med gnistor och papegojfisken simmar ut; "turkos" 39,6: glitter runt fisken | Fisken simmar förbi stora fönstret och ut till vänster utan att vända (som v2 12). Alpackan jublar | plopp på "fisk", pling på "turkos" | 12 |
| 13 | 0:42.8–0:46.9 | 0:56.0–1:00.1 | klipp | Revet · halvnära ubåten | En bubbla till! Vad finns i bubblan? | "till" 43,1: en ny bubbla kommer ner uppifrån över tornet "bubblan" 45,4: nallen tittar upp mot bubblan; tyst takt till 46,9 | Skuggan inuti är lång och smal (maneten) Reaktionsslaget hos nallen | bubbelsus | nyB1 |
| 14 | 0:46.9–0:52.1 | 1:00.1–1:05.3 | klipp | Revet · halvnära maneten över tornet | En manet! En turkos manet! *(instrumentalt)* | "manet" 47,4: bubblan spricker och maneten guppar ut; "turkos" 49,0: glitter; ett gupp på "manet" 50,0 slag: alpackan jublar mot barnet | Tornet och nallens fönster nertill (som v2 14) Reaktionsslag | plopp, pling, alpackans glada läte | 14 |
| 15 | 0:52.1–0:56.5 | 1:05.3–1:09.7 | klipp | Revet · halvnära ubåten | Ner, ner, ner i vattnet! Blubb, blubb, blubb! Bubbla runt vår ubåt! | "ner" 52,2: nosen tippar ner, ett steg per ner, ljuset blir blåare; 53,2 · 53,7 · 54,3: tre stora bubblor ur periskopet "runt" 55,4: bubblor går i en ring förbi glaset, nallen blinkar | Refräng 2: samma handlingar, nya utsnitt, blåare ljus | – | nyNer |
| 16 | 0:56.5–1:00.0 | 1:09.7–1:13.2 | klipp | Djupare rev · helbild | Ner, ner, ner i vattnet! Blubb, blubb, blubb! | "vattnet" 57,6: ubåten glider genom korallbågen; 58,3 · 58,7 · 59,2: en bubbla per blubb | **Överraskning 2:** den stora korallbågen. Sjöstjärnan på botten (som v2 18) | – | 18 |
| 17 | 1:00.0–1:01.4 | 1:13.2–1:14.6 | klipp | Djupare rev · närbild alpackan | Turkos ubåt! | "turkos" 60,1: glitter runt fönsterringen; "ubåt" 60,7: jublar, kawaiiögon (1 av 3) | – | – | 21 |
| 18 | 1:01.4–1:05.7 | 1:14.6–1:18.9 | klipp | Djupare rev · helbild | *(instrumentalt)* | på slaget: fisken och maneten simmar med ubåten i ett led, sjöstjärnan blinkar | Fisken och maneten har samma fart och riktning som när de kom ut ur bubblorna (som v2 20) | – | 20 |
| 19 | 1:05.7–1:09.5 | 1:18.9–1:22.7 | klipp | Djupare rev · halvnära ubåten | En stor, stor bubbla! Vad finns i bubblan? | "stor" 65,8 och 65,8+: bubblan växer ett steg per "stor"; "bubblan" 68,4: skuggan inuti (rund solfjäder); tyst takt till 69,5 | Den största av de fyra bubblorna, nästan lika hög som ubåten | bubbelsus | nyB4 |
| 20 | 1:09.5–1:14.7 | 1:22.7–1:27.9 | klipp | Djupare rev · detalj botten | En snäcka! En turkos snäcka! *(instrumentalt)* | "snäcka" 69,8: bubblan spricker och snäckan dalar ner på sanden bredvid sjöstjärnan; "turkos" 71,6: glitter runt snäckan slag: o-mun, sedan ett leende mot barnet | **Ny sak:** `rekvisita/snacka-turkos.md` Reaktionsslag | plopp, pling | nyS |
| 21 | 1:14.7–1:17.9 | 1:27.9–1:31.1 | klipp | Djupare rev · detalj stora fönstret | En liten bubbla! Vad finns i bubblan? | "liten" 74,8: en pytteliten bubbla svävar upp framför glaset; "bubblan" 77,0: alpackan kisar och tittar nära | Kontrasten mot den stora bubblan: detalj så att den lilla syns | – | nyB5 |
| 22 | 1:17.9–1:23.2 | 1:31.1–1:36.4 | klipp | Djupare rev · halvnära | En sjöhäst! En turkos sjöhäst! | "sjöhäst" 78,4: bubblan spricker och sjöhästen guppar fram upprätt; "turkos" 80,6: glitter; slag: den guppar runt fönstret | **Ny sak:** `rekvisita/sjohast-turkos.md`, ögat i kod. Simmar upprätt med små gupp, vänds aldrig | plopp, pling | nyH |
| 23 | 1:23.2–1:26.3 | 1:36.4–1:39.5 | kritsvep | Discot · helbild | Nu ska vi dansa! | svepet öppnar 84,8; "dansa" 85,1: alla tre sträcker upp armarna | Alpackan, elefanten och apan på rad, nallen vid kanten. Discoljuset och dansmärket som i v2 | discoljuset | 29 |
| 24 | 1:26.3–1:29.3 | 1:39.5–1:42.5 | klipp | Discot · halvnära alpackan (solo) | Simma med armarna! | "simma" 86,4 och "armarna" 87,6: två simtag | Varv 1: en dansare per rörelse, solot i ett mjukt ljus | – | 30 |
| 25 | 1:29.3–1:30.8 | 1:42.5–1:44.0 | klipp | Discot · närbild elefanten (solo) | Blås en bubbla! | "bubbla" 89,8: en turkos bubbla växer ur ringen, kawaiiögon (2 av 3) | Såpbubbelflaska och pinne i kod (som v2) | – | 33 |
| 26 | 1:30.8–1:32.4 | 1:44.0–1:45.6 | klipp | Discot · halvnära apan (solo) | Hoppa upp! | "upp" 91,7: hoppar och landar mjukt | Bubblan från 32 svävar över | – | 32 |
| 27 | 1:32.4–1:38.0 | 1:45.6–1:51.2 | klipp | Discot · helbild | Simma med armarna! | "simma" 93,5 och "armarna" 94,0: alla tre tar två simtag "simma" 96,1 och "armarna" 96,7: simtag åt andra hållet | Varv 2: alla gör samma Den extra raden: nytt utsnitt så att det inte står still | – | 28 |
| 28 | 1:38.0–1:40.9 | 1:51.2–1:54.1 | klipp | Discot · halvnära alla tre | Blås en bubbla! Hoppa upp! | "bubbla" 98,6: tre turkosa bubblor; "upp" 100,5: alla hoppar och bubblorna poppar med gnistor | – | plopp | 36 |
| 29 | 1:40.9–1:44.7 | 1:54.1–1:57.9 | kritsvep | Revet · helbild | Ner, ner, ner, ner i vattnet! | svepet öppnar 102,5; "ner" 103,4–104,0: ubåten glider ner uppifrån, ett steg per ner | Sista refrängen börjar direkt i revet (ingen strand och 3-2-1 här, sången har ingen) | bubbelsus | 38 |
| 30 | 1:44.7–1:47.8 | 1:57.9–2:01.0 | klipp | Revet · halvnära ubåten | Blubb, blubb, blubb, blubb runt vår ubåt! | 105,0 · 105,7 · 106,5 · 107,1: en bubbla per blubb; "runt" 107,3: bubblorna går i en ring runt ubåten | Fisken, maneten, snäckan och sjöhästen syns runt om | – | 40 |
| 31 | 1:47.8–1:52.3 | 2:01.0–2:05.5 | klipp | Revet · närbild alpackan | Ner, ner, ner i vattnet! Blubb, blubb, blubb! Turkos ubåt! | "ner" 107,9–108,7: alpackan nickar på varje ner; 109,6 · 110,1 · 110,6: o-mun på varje blubb "turkos" 111,2: glitter runt skrovet | Det turkosa skrovet med den gula randen | pling | 39 |
| 32 | 1:52.3–1:56.6 | 2:05.5–2:09.8 | klipp | Revet · helbild | Ner, ner, ner i vattnet! Turkos ubåt! Blubb, blubb runt vår ubåt! | "ner" 112,4–113,1: ett steg ner per ner; "turkos" 114,0: alla fyra sakerna glittrar "runt" 115,5: bubblorna går i en ring förbi glaset, nallen blinkar | Alla fyra sakerna simmar med i ett led | – | 42 |
| 33 | 1:56.6–1:58.2 | 2:09.8–2:11.4 | klipp | Revet · halvnära ubåten | Ner, ner, ner i vattnet! | "ner" 116,8–117,5: ubåten sjunker ner till sanden, en liten sandpuff när den landar | Snäckan och sjöstjärnan på botten | mjukt dunk | nyNer |
| 34 | 1:58.2–2:01.3 | 2:11.4–2:14.5 | klipp | Revet · halvnära ubåten i jättebubblan | Turkos ubåt! | "turkos" 118,3: jättebubblan sluter sig runt ubåten; "ubåt" 120,2: den lyfter mjukt mot ljuset, alpackan jublar med kawaiiögon (3 av 3) | **Överraskning 3 (störst):** jättebubblan (som v2 41) | – | 41 |
| 35 | 2:01.3–2:09.9 | 2:14.5–2:23.1 | klipp | Revet · halvnära ubåten | En turkos fisk! En turkos manet! En turkos snäcka! En turkos sjöhäst! | bubblan spricker med glitter 121,3; "fisk" 121,7 · "manet" 123,3 · "snäcka" 125,9 · "sjöhäst" 128,0: klistermärket slås upp stort mitt i bild och flyger till raden överst, den riktiga saken simmar in med märket | Samlingen, fyra märken. Alpackan och nallen tittar upp mot varje märke | pling per märke | 43 |
| 36 | 2:09.9–2:11.1 | 2:23.1–2:24.3 | klipp | Revet · helbild | Nu åker vi upp! | "upp" 131,1: ubåten stiger, bubblorna börjar | – | bubbelsus | 44 |
| 37 | 2:11.1–2:17.8 | 2:24.3–2:31.0 | bubbel | Revet → Stranden · helbild | Hej då, havet! Blubb, blubb, blubb! | "hej" 131,5 under övergången; "då" 132,6: alla vinkar, 0,25 s isär; "havet" 133,6 134,5 · 135,0 · 136,3: turkosa bubblor stiger ur havet och poppar, en per blubb; nynnandet till ca 137,5 | Hemma igen. Vinkningen med `vinkV` och `armHojd` ur 008:s kit.js, vänster arm, bort från svansen (som v2 45) | vågsus | 45 |
| 38 | 2:17.8–2:21.8 | 2:31.0–2:35.0 | klipp | Stranden · halvnära elefanten och apan | *(instrumentalt slut)* | från slaget: gungar i takt, tyngden på slaget; elefanten sprutar en liten fontän | Som v2 47 | lågt trumpet | 47 |
| 39 | 2:21.8–2:25.6 | 2:35.0–2:38.8 | klipp | Stranden · halvnära ubåten | *(instrumentalt slut)* | ubåten guppar kort på slaget; alpackan och nallen gungar i fönstren; några turkosa bubblor stiger och poppar | Som v2 46 utan blubb | vågsus | 46 |
| 40 | 2:25.6–2:29.5 | 2:38.8–2:42.7 | klipp | Stranden · helbild | *(instrumentalt slut)* | alla gungar i takt | Ubåten guppar vid stranden, elefanten och apan på sanden (som v2 48) | vågsus | 48 |
| 41 | 2:29.5–2:34.6 | 2:42.7–2:47.8 | klipp | Stranden · närbild alpackan | *(sista ackordet, tyst från ca 152,9)* | kritirisen sluter sig runt alpackans ansikte och är stängd när ljudet tar slut, stjärnglimt | Alpackan ler mot barnet (som v2 49) | sångens svans | 49 |
| 42 | – | 2:47.8–2:49.3 | iris | Svart | – | – | Högst 1,5 s svart | – | 50 |
| 43 | – | 2:49.3– | – | Prenumerera-kortet | – | – | `produktion/youtube/prenumerera/` | – | 51 |
| 44 | – | efter kortet | – | Outrot (fast) | – | – | `format/intro-outro.md` | – | 52 |

## Reglerna, en och en

Samma som i v2 ("Reglerna, en och en" i [`../storyboard-v2/storyboard.md`](../storyboard-v2/storyboard.md)), med de här tilläggen:
- **Bilden på orden:** "bubbla" = en bubbla i bild, "stor, stor" = bubblan växer ett steg per ord, "liten" = en pytteliten bubbla i detalj, "runt" = bubblorna går i en ring runt ubåten, "ner, ner, ner" = ett steg ner per ord.
- **Reaktionstid för små barn:** varje "Vad finns i bubblan?" får en tyst takt (11, 13, 19, 21) innan bubblan spricker, och alpackan reagerar i samma bild som saken kommer ut (12, 14, 20).
- **Kawaiiögon tre gånger:** 17, 25 och 34.
- **En överraskning per refräng, större varje gång:** fiskbågen (09), korallbågen (16), jättebubblan (34).
- **Figurerna vänds aldrig:** sjöhästen simmar upprätt med små gupp, fisken simmar höger → vänster.
- **Inga djurnamn** i det som sjungs eller sägs.

## Öppna frågor

1. **Tiderna i introt och 3-2-1** lyssnas in innan scenerna byggs om.
