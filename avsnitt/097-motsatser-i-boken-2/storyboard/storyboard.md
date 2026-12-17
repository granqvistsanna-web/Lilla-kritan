# Storyboard – Avsnitt 097 Motsatser i boken 2 (grind 5)

En stillbild per rad i [`manus.md`](../manus.md) (20b är åket i rutschkanan), ett uppslag, inga sidvändningar. Ritade i three.js-boken av `bygg.mjs` (`scen.js`, `uppslaget.js`), byggd som 096:s animatik (samma bok, uppslag och figurer). Elefanten och kycklingen är platta kort ur de riktiga v2-riggarna (`kort.html`), en liten tablå per kort med glassen (`glass-rosa`), frostångan, värmen, fartstrecken, sanden och skuggan i kod. Rörelserna kommer i grind 6.

Kycklingen Pip: v2-riggen godkänd som referensark 2026-12-17.

**Feedback 2026-12-17 (animatiken 19:10), fixad i uppslaget.js:** ny rutschkana i v2 (`rutschkana-gul-v2`, Flow tagning 3, vald av Sanna 2026-12-17, se `rekvisita/rutschkana-gul-v2.md`) i stället för den tunna kritteckningen (0:07). Fältbandet (`faltlang`) är borta, sandlådan och rutschkanan flyttade åt vänster så att figurerna får luft (1:58). Fyra träd i stället för ett, rötterna sänkta i gräset så att de står plant, och leksaker: röd boll, gul hink och röd spade på gräset till vänster om sandlådan, den blå gungan till höger (2:21, 2:22).

**Feedback 2 (2026-12-17 kväll):** sandlådan en bit från rutschkanan (sandlådan i x −0,62). Rutschkanan **röd** (rännan färgad om; en blå finns också). Ny **gungställning** (Flow tagning 2) och nytt långt **staket v2** (Flow tagning 2), alla tre godkända av Sanna 2026-12-17, i stället för bitarna som låg omlott. Leksakerna: **badbollen** framför sandlådan, **blå hinken** och **spaden** med träskaft bredvid (rekvisita som fanns; nya leksaker i Flow gick inte, Flows dagsgräns). Obs: kycklingen landar nu på gräset vid rännans slut, inte i sandlådan (rad 21–22 säger sanden).

**Längd:** 2:59.6 utan outro (ingen logga) (räknat av bygg.mjs ur raderna).

**Uppslaget är 091:s lekplats som den står nu.** 091 är inte godkänd (grind 5 ⏳). Ändras lekplatsen där, ändras den här också (via 096:s/097:s `uppslaget.js`). Pärmen är rosa med glassen i siluett (öppet 4).

**Solen:** solen på pärmens himmel är avslagen tills kritan har ritat den (rad 05 visar kritans kontur ur `sol-bok-kontur.json`, rad 06 den fyllda solen). Från rad 06 är ljuset lite varmare.

**Tider:** `GLES` 1,1 s, gisspauser 3 s (05, 09, 14, 21). Kroppen först, repliken sedan. Rösten är Malins tagning (2026-12-17), ljuden de i grind 4 (`slurp-3`, `mums-5`, `smasteg-2`, `tass-1`, `flakt-1` de första 3 s), mattan `lekplatsljud-1` på 0,25.

**Manus v2 (2026-12-17 kväll):** 40 stillbilder efter det nya manuset (38 repliker, tagning 3). Kritan är den riktiga ur `verktyg/kritan-ritar.js` (Sanna *"use correct crayon"*). Ett stort träd bakom platsen där de vilar ger skuggan (*"need to add something that creates shade"*), spaden står snett i sandlådan, tre blomgrupper i förgrunden (`blomgrupper/cut/`). Kycklingen glider ner för snabeln (rad 30): Elsas snabel är kort och sitter på ansiktet, så kycklingen landar på snabelns spets under ansiktet.

## Öppet

1. **Elefantens storlek:** elefanten 0,36 och kycklingen 0,12, alltså **3 gånger** (förslag, som 086:s godkända stillbilder). 096:s animatik har 2 gånger (0,34 och 0,17) och godkändes så 2026-12-17, men storleken står fortfarande som öppen där. De två böckerna bör ha samma: väljer Sanna 2 gånger byts `EH`/`CH` i `kort.html` till 0,34/0,17 och skuggan kan ligga under rutschkanan igen.
2. **091 först:** uppslaget följer 091:s lekplats, som inte är godkänd än.
3. **Skuggan** (rad 30–31, 34–35): med elefanten 3 gånger kycklingen är den högre än rutschkanan och får inte plats under. De sätter sig i rutschkanans skugga bredvid den. (Ändra repliken? *"Ska ni sitta i skuggan nu?"* stämmer fortfarande.)
4. **Elefanten springer** (rad 19): kort och lugnt studsigt, ett par steg (manusets förslag).

<!-- tabell -->
| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Ljud |
|---|---|---|---|---|---|---|
| [01](frames/01.jpg) | 0:00.0 | 2.0 s | Skrivbordet, helbild | *"En bok!"* (0:00.5) | Den stängda rosa boken med glassen i siluett på pärmen | glimt-1, musik E |
| [02](frames/02.jpg) | 0:02.0 | 5.0 s | Uppslaget, kameran glider in | *"Titta, lekplatsen igen!"* (0:03.7) | Pärmen slås upp, lekplatsen fälls upp. Himlen är tom, ingen sol | prassel-tyg-1, pop-1, lekplatsljud lågt |
| [03](frames/03.jpg) | 0:07.0 | 4.6 s | Elefanten, halvbild | *"Här kommer elefanten! Hej, elefanten!"* (0:07.9) | Elefanten kliver in från höger, skuttar upp och vinkar **först** | elefant-trut-1 |
| [04](frames/04.jpg) | 0:11.5 | 4.6 s | Elefanten och kycklingen, halvbild | *"Och här kommer kycklingen! Hej, kycklingen!"* (0:12.4) | Kycklingen tultar in bredvid och vinkar | fagelunge-pip-1 |
| [05](frames/05.jpg) | 0:16.2 | 3.3 s | Elefanten och kycklingen | *"Ska vi leka?"* (0:16.6) | ✱ *Pausen:* elefanten trutar och kycklingen piper, båda nickar | elefant-trut-2, fagelunge-pip-2 |
| [06](frames/06.jpg) | 0:19.5 | 2.9 s | Elefanten och kycklingen | *"Ja, det gör vi!"* (0:19.9) | De skuttar glatt, armarna upp | jippi-4 |
| [07](frames/07.jpg) | 0:22.4 | 7.3 s | Himlen, kameran åker upp | *"Oj, himlen är tom. Var är solen?"* (0:23.8) | De tittar upp. Kameran åker upp till den tomma blå himlen. Kritan ritar solen. **Gisspaus 3 s** | krita-ritar-2, -3 |
| [08](frames/08.jpg) | 0:29.7 | 4.0 s | Solen | *"Solen! Nu blir det varmt."* (0:30.3) | Solen fylls i och ler, ljuset blir lite varmare | tindra-1 |
| [09](frames/09.jpg) | 0:33.7 | 5.6 s | Elefanten och kycklingen, halvbild | *"Elefanten fläktar med öronen. Fläkt, fläkt!"* (0:35.1) | Elefanten fläktar med öronen **först**, värmen darrar svagt | flakt-1 (3 s) |
| [10](frames/10.jpg) | 0:39.3 | 5.0 s | Kycklingen, halvbild | *"Vad sa du, kycklingen? Är du varm?"* (0:40.3) | ✱ Kycklingen flämtar **först**. *Pausen:* pip och nick | flamt-1, fagelunge-pip-2 |
| [11](frames/11.jpg) | 0:44.3 | 6.7 s | Gräset, kritan ritar | *"Kritan ritar något till kycklingen. Vad blir det?"* (0:45.1) | Kritan ritar glassen på gräset. **Gisspaus 3 s** | krita-ritar-4 |
| [12](frames/12.jpg) | 0:51.1 | 4.0 s | Glassen | *"En glass! Varsågod, kycklingen."* (0:51.7) | Glassen fylls i och poppar upp, kritan räcker fram den | pop-2, glitter-1 |
| [13](frames/13.jpg) | 0:55.1 | 2.5 s | Kycklingen och glassen | *"Tack, kritan!"* (0:55.4) | Kycklingen tar glassen i vingen | fagelunge-pip-3 |
| [14](frames/14.jpg) | 0:57.6 | 5.1 s | Kycklingen, närbild | *"Oj! Glassen är kall!"* (0:59.6) | Kycklingen smakar. Stora ögon, **paus 1 s** **före** repliken. Frostånga | slurp-3 |
| [15](frames/15.jpg) | 1:02.6 | 2.3 s | Kycklingen, närbild | *"Brr!"* (1:03.0) | Rysning, tofsen reser sig, frostånga | brr-1 |
| [16](frames/16.jpg) | 1:04.9 | 5.5 s | Glassen, närbild | *"Är glassen varm eller kall?"* (1:05.5) | Närbild på glassen i vingen, stilla, frostångan. **Gisspaus 3 s** | – |
| [17](frames/17.jpg) | 1:10.5 | 2.1 s | Kycklingen | *"Kall!"* (1:10.9) | Kycklingen nickar glatt | fagelunge-pip-1 |
| [18](frames/18.jpg) | 1:12.6 | 4.1 s | Elefanten och kycklingen | *"Kycklingen delar med elefanten."* (1:13.6) | Kycklingen räcker fram glassen **först**, elefanten sträcker fram snabeln | – |
| [19](frames/19.jpg) | 1:16.7 | 4.1 s | Elefanten och kycklingen | *"Mums! Kall och god."* (1:17.1) | Elefanten smakar med snabeln (rör inte glassen), båda glada | mums-5, elefant-trut-2 |
| [20](frames/20.jpg) | 1:20.8 | 4.4 s | Helbild: solen, sedan glassen | *"Solen är varm. Glassen är kall."* (1:21.4) | Kameran från solen till glassen | tindra-2 |
| [21](frames/21.jpg) | 1:25.2 | 3.8 s | Elefanten och kycklingen | *"Nu vill kycklingen åka rutschkana!"* (1:25.8) | Kycklingen tittar mot rutschkanan och hoppar till | fagelunge-pip-3 |
| [22](frames/22.jpg) | 1:28.9 | 5.1 s | Gräset, kameran följer | *"Kycklingen springer snabbt. Tipp, tipp, tipp!"* (1:30.1) | Kycklingen springer **först**, små snabba steg fram till stegen. Elefanten står kvar | smasteg-2 |
| [22b](frames/22b.jpg) | 1:34.0 | 3.2 s | Rutschkanan | – | Kycklingen klättrar upp och åker ner snabbt, landar i gräset vid rännans slut **innan** frågan | wiii-1, sand-1 |
| [23](frames/23.jpg) | 1:37.3 | 6.1 s | Kycklingen, närbild | *"Åkte kycklingen snabbt eller långsamt?"* (1:37.8) | Kycklingen sitter stilla vid rännans slut. **Gisspaus 3 s** | – |
| [24](frames/24.jpg) | 1:43.4 | 3.3 s | Kycklingen | *"Snabbt! Vad kul!"* (1:43.8) | Kycklingen jublar, vingarna upp | fagelunge-pip-1 |
| [25](frames/25.jpg) | 1:46.7 | 6.7 s | Elefanten, kameran glider sakta | *"Och här kommer elefanten. Långsamt … långsamt."* (1:48.1) | Elefanten kommer efter, stora långsamma kliv **först**, ett kliv per *långsamt* | steg-1, steg-2 (ett per kliv) |
| [26](frames/26.jpg) | 1:53.4 | 6.1 s | Elefanten vid rutschkanan | *"Vad sa du, elefanten? Vill du också åka?"* (1:55.0) | ✱ Elefanten tittar upp på rutschkanan **först**. *Pausen:* trut och nick | elefant-trut-1 |
| [27](frames/27.jpg) | 1:59.5 | 5.6 s | Elefanten och rutschkanan | *"Oj! Elefanten är stor. Rutschkanan är liten."* (2:00.1) | Elefanten bredvid den lilla rutschkanan, stora ögon: den är för stor | – |
| [28](frames/28.jpg) | 2:05.2 | 3.5 s | Elefanten och kycklingen, halvbild | *"Elefanten har en idé!"* (2:06.0) | Elefanten lyser upp och pekar på sitt huvud **först** | elefant-trut-3 |
| [29](frames/29.jpg) | 2:08.6 | 4.7 s | Kycklingen på huvudet | *"Kycklingen är liten. Upp på huvudet!"* (2:09.6) | Kycklingen hoppar upp **på** elefantens huvud (086) **först** | hopp-mjuk-1 |
| [30](frames/30.jpg) | 2:13.3 | 4.5 s | Elefanten, halvbild | *"Och ner för snabeln. Vad kul!"* (2:14.5) | Kycklingen glider från huvudet ner längs elefantens framsida, över snabeln, och landar i gräset **först**. Elefanten skrattar | wiii-1, fniss-1 |
| [31](frames/31.jpg) | 2:17.8 | 4.9 s | Elefanten och kycklingen | *"Stor och liten. Två kompisar!"* (2:18.8) | De står bredvid varandra och jublar, stor och liten | jippi-4 |
| [32](frames/32.jpg) | 2:22.7 | 3.6 s | Helbild | *"Åh, vilken varm dag!"* (2:23.3) | Allt i solen, värmen flimrar svagt | – |
| [33](frames/33.jpg) | 2:26.3 | 6.4 s | Elefanten och kycklingen, halvbild | *"Vad sa du, kycklingen? Ska ni vila i skuggan nu?"* (2:27.9) | ✱ Kycklingen pekar på rutschkanans skugga **först**. *Pausen:* pip och nick | fagelunge-pip-2, -3 |
| [34](frames/34.jpg) | 2:32.7 | 3.6 s | Skuggan vid rutschkanan | *"Ja, bra idé!"* (2:33.7) | De går dit och sätter sig i rutschkanans skugga, bredvid den | steg-1 |
| [35](frames/35.jpg) | 2:36.3 | 2.5 s | Kameran glider ut | *"Då säger vi hej då."* (2:36.8) | Hela uppslaget | – |
| [36](frames/36.jpg) | 2:38.8 | 5.1 s | Solen, glassen, rutschkanan | *"Hej då, solen! Hej då, glassen! Hej då, rutschkanan!"* (2:39.1) | Solen, glassen, rutschkanan, en i taget, var och en studsar och glimtar | glimt-1, glimt-2, glimt-1 |
| [37](frames/37.jpg) | 2:43.9 | 2.6 s | Kycklingen | *"Hej då, kycklingen!"* (2:44.2) | Kycklingen vinkar | fagelunge-pip-3 |
| [38](frames/38.jpg) | 2:46.5 | 5.4 s | Elefanten | *"Och hej då, elefanten! Vi ses!"* (2:47.1) | Elefanten vinkar | elefant-trut-2 |
| [39](frames/39.jpg) | 2:51.9 | 7.8 s | Boken stängs | – | Korten ner, pärmen stängs, kritirisen | prassel-tyg-1, landa-mjuk-1, musik E |
<!-- /tabell -->
