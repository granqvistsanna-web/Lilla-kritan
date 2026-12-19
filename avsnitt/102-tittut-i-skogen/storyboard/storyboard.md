# Storyboard – Avsnitt 102 Tittut i skogen (grind 5)

En stillbild per rad i [`manus.md`](../manus.md) (13b egen bild, 31 är kritringen). Skogen ur skogsprovet i [`skog.js`](skog.js) (samma träd, färger och mark som `produktion/three-rum/skogen-prov/skogen.js`). Lammet är sin v2-rigg på ett kort som i provet, med uttryck och pose per bild. Fågeln är gula fågeln ur 087 (kropp, två vingar, öga, ben). Paraplyet är svampparaplyet (`rekvisita/paraply-skog.md`). Regnet och regnbågen ritas i kod.

**Längd:** 2:27.0 utan outro (ingen logga) (räknat av bygg.mjs ur raderna).

**Avvikelser från manus:** rad 09: lammets armar når inte ögonen, så lammet blundar glatt i stället för att hålla för ögonen. Rad 13: lammet gömmer sig bakom det stora trädet, inte det låga (det lågas stam är smalare än lammet och kronan börjar i lammets höjd), med en bit av lammet utanför stammen. Rad 27: regnbågen är dold i närbilden på kronan, där den annars ser ut att ligga på marken.

**Ändrat 2026-12-19 (Sanna):** himlen är ljusblå `#CDE7F4` i stället för papper (*"make sky light blue"*, `skog.js`). regnbågsbilderna (21, 22, 28) har en kamera längre bak, så att trädet till vänster blir litet (*"mindre träd till vänster"*). Paraplyet är det nya **svampparaplyet** (`rekvisita/paraply-skog.md`, nr 1), och lammet håller det i högra tassen som en sak i riggen (`sakIn`), lutat in över huvudet (*"hold paraply better"*). Lammets kort har en större ruta, så att paraplyet får plats.

**Ändrat 2026-12-19 (Sanna), omgång 2:** enstaka svampar i stället för klasen; två retbilder i tittut-leken (02b, 03b); örat och tassen syns bakom stammen (02, 03b, 26); lammet står **under** paraplyet (greppet längre ner på skaftet, armen högre); och de åtta kamerarörelserna i 3D ur kameraprovet (`kamera-prov/`, `KAMERA` i rader.mjs, *"alla åtta"*). Animatiken visar varje rörelse i 10 steg och stillbilden slutläget; `rader.json` har `kam` (start, slut) till grind 6 i fframes.

**Längden:** filmen är kortare än manusets uppskattning (3–3,5 min), men reaktioner och ansatser i grind 6 brukar lägga till 15–30 s.

**Tider:** `GLES` 1,1 s, gisspauser 3 s (02, 06, 10, 16) och 3,5 s (13). Handlingen först, repliken sedan, som i manuset. Rösten är Malins tagning (2026-12-18, godkänd 2026-12-19), ljuden ur banken, mattan `skog-lugn-1-sus` på 0,12.

**Bygg:** `node avsnitt/102-tittut-i-skogen/storyboard/bygg.mjs --animatik` från repots rot (inga krediter).

<!-- tabell -->
| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Ljud |
|---|---|---|---|---|---|---|
| [01](frames/01.jpg) | 0:00.0 | 8.0 s | Trädtopparna, kameran åker ner och in | – | Titeln *Tittut i skogen* kommer bokstav för bokstav i den ljusblå himlen, i lövgrönt. Kameran står bland trädtopparna och åker sedan ner och in mellan stammarna (provets `topp` → `inne`) | pop på bokstäverna, fågelkvitter långt bort, prassel |
| [02](frames/02.jpg) | 0:08.0 | 6.3 s | Framför det stora trädet, kamera: kranen ner | *"Vem gömmer sig bakom trädet?"* (0:09.2) | Kameran landar framför det stora trädet. Ett vitt öra och en tass sticker ut bakom stammen och vickar. Frågan när öronen står stilla. **Gisspaus 3 s**. **Kameran:** kameran sjunker ner från kronorna i en båge (−28° → −6°) och landar framför det stora trädet. Mer djup än rakt ner. | prassel-lov |
| [02b](frames/02b.jpg) | 0:14.3 | 1.8 s | Nästan! | – | Retas: lammet sticker ut halva huvudet till vänster, fnissar och drar sig snabbt tillbaka. Öronen vickar kvar | prassel-buske, lamm-hihi (fniss) |
| [03](frames/03.jpg) | 0:16.1 | 3.6 s | Lammet tittar fram | *"Tittut! Det är lammet!"* (0:16.7) | Lammet lutar sig ut från stammen (provets `fram1`), jätteglad, vinkar | pop, lamm-hihi |
| [03b](frames/03b.jpg) | 0:19.7 | 1.7 s | Öronen till vänster igen | – | Retas: lammet gömmer sig (`in1`). Örat och tassen sticker ut till vänster igen och vickar, som om lammet ska komma där | prassel-lov |
| [04](frames/04.jpg) | 0:21.4 | 3.4 s | På andra sidan stammen, kamera: båge runt stammen | *"Och … tittut!"* (0:22.4) | Örat försvinner, och lammet tittar fram på **andra** sidan om stammen i stället. **Kameran:** när öronen syns till vänster glider kameran runt stammen (−24° → +24°), och lammet dyker upp på andra sidan. Stammen sveper förbi i förgrunden. | pop |
| [05](frames/05.jpg) | 0:24.8 | 4.2 s | Lammet kliver ut, halvnära | *"Hej, lammet!"* (0:26.4) | Lammet kliver ut med två små skutt och vinkar (`ut`, `vink`) | hopp-mjuk ×2, lamm-ja |
| [06](frames/06.jpg) | 0:29.0 | 5.8 s | Lammet tittar upp, kamera: grodperspektiv | *"Vem är det som piper?"* (0:30.4) | Ett pip uppifrån. Lammet tittar upp i kronan. Kameran står still. Frågan, sedan **gisspaus 3 s**. **Kameran:** kameran nere i mossan och tittar upp förbi lammet mot kronan när det piper, och tiltar upp. | fagel-pip |
| [07](frames/07.jpg) | 0:34.8 | 3.6 s | Kronan, kameran glider upp, kamera: uppför stammen | *"Det är en liten fågel!"* (0:35.8) | En liten gul fågel hoppar ut på kanten av kronan och piper igen. Kameran glider upp till den. **Kameran:** kameran åker uppför stammen och svänger in mot kronan där fågeln sitter. | fagel-pip |
| [08](frames/08.jpg) | 0:38.4 | 5.3 s | Fågeln på svampen bredvid lammet | *"Fågeln vill också leka."* (0:40.8) | Fågeln flyger ner och landar på en röd svamp bredvid lammet. Lammet böjer sig fram, fågeln piper | fagelkvitter |
| [09](frames/09.jpg) | 0:43.7 | 5.9 s | Helbild, de tre träden, kamera: sidled med fågeln | *"Ett träd. Två träd. Tre träd!"* (0:45.5) | Lammet blundar (armarna når inte ögonen, så det blundar glatt). Fågeln flyger bort mellan de tre träden i mitten. Kameran glider ut till helbild. Varje träd vickar på sitt tal, räknaren visar 1, 2, 3. **Kameran:** kameran åker i sidled med fågeln förbi de tre träden, och de nära träden glider förbi snabbare (parallax). | pop ×3 |
| [10](frames/10.jpg) | 0:49.6 | 5.4 s | Helbild, lammet letar, kamera: genom träden | *"Var är fågeln?"* (0:50.8) | Ett pip bakom ett av träden. Lammet tittar upp och vrider på huvudet. Frågan, sedan **gisspaus 3 s**. **Kameran:** kameran smyger in mellan de nära stammarna mot lammet som letar, som om vi letar med. | fagel-pip |
| [11](frames/11.jpg) | 0:55.0 | 4.8 s | Vid fel träd | *"Inte där!"* (0:57.6) | Lammet går till fel träd och tittar bakom: där är bara en röd svamp. Lammet ser snopet ut, öronen åker ner och upp | prassel-buske |
| [12](frames/12.jpg) | 0:59.7 | 3.9 s | Vid det låga trädet | *"Där! Tittut, fågeln!"* (1:00.7) | Pip igen, bakom det låga trädet. Fågeln hoppar fram ur bladen. Lammet jätteglad | fagel-pip, lamm-hihi |
| [13](frames/13.jpg) | 1:03.7 | 6.4 s | Lammet gömmer sig, halvbild, kamera: från sidan | *"Ser du lammet?"* (1:05.5) | Fågeln blundar med vingen. Lammet smyger bakom det stora trädet (i manus det låga, men bara det stora trädets stam är bredare än lammet), men svansen och ena örat sticker ut. Kameran står still i halvbild. Frågan, sedan **gisspaus 3,5 s**. **Kameran:** kameran glider åt sidan runt det stora trädet tills svansen och örat syns tydligt. | prassel-lov |
| [13b](frames/13b.jpg) | 1:10.1 | 5.1 s | Lammet hoppar fram | *"Där är lammet! Svansen syntes!"* (1:11.7) | Svansen viftar. Fågeln flyger dit och piper. Lammet hoppar fram, jätteglad | fagel-pip, lamm-jippi |
| [14](frames/14.jpg) | 1:15.2 | 5.4 s | Lammet, närbild, den första droppen | *"Oj. Det regnar."* (1:17.8) | En droppe faller (synlig 0,8 s) och landar på lammets nos. Lammet blinkar. Paus 1 s. Fler droppar, glest. Lammet skakar ullen, öronen hänger | regn-borjan, droppar |
| [15](frames/15.jpg) | 1:20.6 | 3.8 s | Lammet, lite blött | *"Är du blöt, lammet?"* (1:21.4) | Lammet tittar upp mot regnet och sedan på oss, lite blött. Fågeln kurar på svampen | regn-droppar, lamm-ooo (som ett ja) |
| [16](frames/16.jpg) | 1:24.4 | 5.9 s | Kritan ritar ovanför lammet | *"Vad ritar kritan?"* (1:26.0) | Kritan kommer in uppe till höger och ritar en kupol med uddar ovanför lammet. Frågan när konturen är halvklar, sedan **gisspaus 3 s** medan kritan ritar klart | krita-ritar-2, regn-droppar |
| [17](frames/17.jpg) | 1:30.3 | 4.3 s | Paraplyet i lammets tass | *"Ett paraply! Tack, kritan!"* (1:31.3) | Bilden fylls inifrån, paraplyet landar i lammets tass. Dropparna rinner av duken | pop, regn-paraply |
| [18](frames/18.jpg) | 1:34.6 | 5.9 s | Fågeln i regnet | *"Ska fågeln också vara under paraplyet?"* (1:36.2) | Fågeln sitter kvar i regnet på svampen och skakar sig. Lammet ser den och tittar på oss. Frågan, sedan 2 s | regn-droppar |
| [19](frames/19.jpg) | 1:40.5 | 5.6 s | Lammet delar | *"Lammet delar. Vad snällt!"* (1:42.5) | Lammet tar två steg och håller paraplyet över fågeln också. Fågeln hoppar upp på lammets huvud mellan öronen och piper | hopp-mjuk, fagelkvitter, regn-paraply |
| [20](frames/20.jpg) | 1:46.1 | 3.0 s | Halvnära under paraplyet | – | De två under paraplyet, regnet trummar på duken. Lammet och fågeln tittar på varandra. 2 s tyst | regn-paraply |
| [21](frames/21.jpg) | 1:49.1 | 6.1 s | Regnbågen ritas, kamera: lyft till regnbågen | *"Regnet är slut! Och kritan ritar …"* (1:50.7) | Regnet glesnar och slutar. Ljuset blir lite ljusare. Kritan ritar en båge över skogen, **färg för färg**. **Kameran:** från paraplyet lyfter kameran bakåt och uppåt och svänger in (−14° → +4°) tills regnbågen står över kronorna. | krita-ritar-3 |
| [22](frames/22.jpg) | 1:55.2 | 3.0 s | Regnbågen klar | *"En regnbåge!"* (1:55.6) | Regnbågen klar över trädtopparna. Lammet fäller ihop paraplyet, fågeln lyfter | pop, glitter, lamm-jippi |
| [23](frames/23.jpg) | 1:58.1 | 3.8 s | Helbild över skogen | *"Åh, vilken härlig skogsdag!"* (1:58.5) | Helbild över skogen med regnbågen | skog-lugn |
| [24](frames/24.jpg) | 2:01.9 | 5.5 s | Lammet vid det stora trädet | *"Vad sa du, lammet? Ska du leka tittut en gång till?"* (2:03.1) | Lammet tittar mot det stora trädet och sedan på oss. I pausen: *ja* och en nick | lamm-ja, nick |
| [25](frames/25.jpg) | 2:07.4 | 2.7 s | Lammet skuttar bakom trädet | *"Ja, gör det!"* (2:08.2) | Lammet skuttar bakom det stora trädet (provets rörelse baklänges) | hopp-mjuk |
| [26](frames/26.jpg) | 2:10.1 | 2.4 s | Helbild, öronen bakom stammen | *"Då säger vi hej då."* (2:10.7) | Kameran glider ut till helbild över skogen, bara örat och tassen syns bakom stammen | skog-lugn |
| [27](frames/27.jpg) | 2:12.5 | 2.3 s | Fågeln flyger upp i kronan | *"Hej då, fågeln!"* (2:13.1) | Fågeln flyger upp i kronan och piper | fagel-pip |
| [28](frames/28.jpg) | 2:14.8 | 2.3 s | Regnbågen glimtar | *"Hej då, regnbågen!"* (2:15.2) | Regnbågen glimtar | glimt |
| [29](frames/29.jpg) | 2:17.1 | 2.5 s | Träden vajar | *"Hej då, skogen!"* (2:17.5) | Träden vajar lite | prassel-lov |
| [30](frames/30.jpg) | 2:19.6 | 4.4 s | Lammet tittar fram en sista gång | *"Tittut! Hej då, lammet! Vi ses!"* (2:20.4) | Lammet tittar fram bakom stammen en sista gång, jätteglad, och vinkar | pop, lamm-hihi |
| [31](frames/31.jpg) | 2:24.0 | 3.0 s | Kritringen | – | **Kritringen** sluter sig runt lammets ansikte. Sedan prenumerera-kortet och outrot | lamm-hihi |
<!-- /tabell -->
