# Storyboard – Avsnitt 097 Motsatser i boken 2 (grind 5)

En stillbild per rad i [`manus.md`](../manus.md) (20b är åket i rutschkanan), ett uppslag, inga sidvändningar. Ritade i three.js-boken av `bygg.mjs` (`scen.js`, `uppslaget.js`), byggd som 096:s animatik (samma bok, uppslag och figurer). Elefanten och kycklingen är platta kort ur de riktiga v2-riggarna (`kort.html`), en liten tablå per kort med glassen (`glass-rosa`), frostångan, värmen, fartstrecken, sanden och skuggan i kod. Rörelserna kommer i grind 6.

Kycklingen Pip: v2-riggen godkänd som referensark 2026-12-17.

**Feedback 2026-12-17 (animatiken 19:10), fixad i uppslaget.js:** ny rutschkana i v2 (`rutschkana-gul-v2`, Flow tagning 3, vald av Sanna 2026-12-17, se `rekvisita/rutschkana-gul-v2.md`) i stället för den tunna kritteckningen (0:07). Fältbandet (`faltlang`) är borta, sandlådan och rutschkanan flyttade åt vänster så att figurerna får luft (1:58). Fyra träd i stället för ett, rötterna sänkta i gräset så att de står plant, och leksaker: röd boll, gul hink och röd spade på gräset till vänster om sandlådan, den blå gungan till höger (2:21, 2:22).

**Feedback 2 (2026-12-17 kväll):** sandlådan en bit från rutschkanan (sandlådan i x −0,62). Rutschkanan **röd** (rännan färgad om; en blå finns också). Ny **gungställning** (Flow tagning 2) och nytt långt **staket v2** (Flow tagning 2), alla tre godkända av Sanna 2026-12-17, i stället för bitarna som låg omlott. Leksakerna: **badbollen** framför sandlådan, **blå hinken** och **spaden** med träskaft bredvid (rekvisita som fanns; nya leksaker i Flow gick inte, Flows dagsgräns). Obs: kycklingen landar nu på gräset vid rännans slut, inte i sandlådan (rad 21–22 säger sanden).

**Längd:** 2:40.5 utan outro (ingen logga) (räknat av bygg.mjs ur raderna).

**Uppslaget är 091:s lekplats som den står nu.** 091 är inte godkänd (grind 5 ⏳). Ändras lekplatsen där, ändras den här också (via 096:s/097:s `uppslaget.js`). Pärmen är rosa med glassen i siluett (öppet 4).

**Solen:** solen på pärmens himmel är avslagen tills kritan har ritat den (rad 05 visar kritans kontur ur `sol-bok-kontur.json`, rad 06 den fyllda solen). Från rad 06 är ljuset lite varmare.

**Tider:** `GLES` 1,1 s, gisspauser 3 s (05, 09, 14, 21). Kroppen först, repliken sedan. Rösten är Malins tagning (2026-12-17), ljuden de i grind 4 (`slurp-3`, `mums-5`, `smasteg-2`, `tass-1`, `flakt-1` de första 3 s), mattan `lekplatsljud-1` på 0,25.

## Öppet

1. **Elefantens storlek:** elefanten 0,36 och kycklingen 0,12, alltså **3 gånger** (förslag, som 086:s godkända stillbilder). 096:s animatik har 2 gånger (0,34 och 0,17) och godkändes så 2026-12-17, men storleken står fortfarande som öppen där. De två böckerna bör ha samma: väljer Sanna 2 gånger byts `EH`/`CH` i `kort.html` till 0,34/0,17 och skuggan kan ligga under rutschkanan igen.
2. **091 först:** uppslaget följer 091:s lekplats, som inte är godkänd än.
3. **Skuggan** (rad 30–31, 34–35): med elefanten 3 gånger kycklingen är den högre än rutschkanan och får inte plats under. De sätter sig i rutschkanans skugga bredvid den. (Ändra repliken? *"Ska ni sitta i skuggan nu?"* stämmer fortfarande.)
4. **Elefanten springer** (rad 19): kort och lugnt studsigt, ett par steg (manusets förslag).

<!-- tabell -->
| Bild | Tid | Längd | Plats, kamera | Malin säger (start) | I bild | Ljud |
|---|---|---|---|---|---|---|
| [01](frames/01.jpg) | 0:00.0 | 2.0 s | Skrivbordet, helbild | *"En bok!"* (0:00.5) | Den stängda rosa boken med glassen i siluett på pärmen | glimt-1, musik E |
| [02](frames/02.jpg) | 0:02.0 | 4.8 s | Uppslaget, kameran glider in | *"Titta, lekplatsen igen!"* (0:03.7) | Pärmen slås upp, lekplatsen fälls upp. Himlen är tom, ingen sol | prassel-tyg-1, pop-1, lekplatsljud lågt |
| [03](frames/03.jpg) | 0:06.8 | 3.3 s | Elefanten, halvbild | *"Hej, elefanten!"* (0:07.6) | Elefanten skuttar upp på sitt kort och vinkar **först** | elefant-trut-1 |
| [04](frames/04.jpg) | 0:10.1 | 3.2 s | Elefanten och kycklingen, halvbild | *"Hej, kycklingen!"* (0:10.9) | Kycklingen poppar upp bredvid och vinkar | fagelunge-pip-1 |
| [05](frames/05.jpg) | 0:13.3 | 7.3 s | Himlen, kameran åker upp | *"Himlen är blå. Men var är solen?"* (0:14.7) | De tittar upp. Kameran åker upp till den tomma blå himlen. Kritan ritar solen. **Gisspaus 3 s** | krita-ritar-2, -3 |
| [06](frames/06.jpg) | 0:20.6 | 2.8 s | Solen | *"Solen!"* (0:21.2) | Solen fylls i och lyser, ljuset blir varmare | tindra-1 |
| [07](frames/07.jpg) | 0:23.4 | 5.7 s | Elefanten och kycklingen, halvbild | *"Elefanten fläktar med öronen. Fläkt, fläkt!"* (0:24.8) | Elefanten fläktar med öronen **först**, värmen darrar svagt | flakt-1 (3 s) |
| [08](frames/08.jpg) | 0:29.1 | 5.2 s | Kycklingen, halvbild | *"Vad sa du, kycklingen? Är du varm?"* (0:30.1) | ✱ Kycklingen flämtar **först**. *Pausen:* pip och nick | flamt-1, fagelunge-pip-2 |
| [09](frames/09.jpg) | 0:34.2 | 6.3 s | Gräset, kritan ritar | *"Kritan ritar något. Vad blir det?"* (0:35.0) | Kritan ritar glassen på gräset. **Gisspaus 3 s** | krita-ritar-4 |
| [10](frames/10.jpg) | 0:40.5 | 4.0 s | Glassen | *"En glass! Varsågod, kycklingen."* (0:41.1) | Glassen fylls i och poppar upp, kritan räcker fram den | pop-2, glitter-1 |
| [11](frames/11.jpg) | 0:44.5 | 2.5 s | Kycklingen och glassen | *"Tack, kritan!"* (0:44.8) | Kycklingen tar glassen | fagelunge-pip-3 |
| [12](frames/12.jpg) | 0:47.0 | 6.0 s | Kycklingen, närbild | *"Kycklingen smakar. Glassen är kall!"* (0:49.0) | Kycklingen smakar. Stora ögon, **paus 1 s** **före** repliken. Frostånga | slurp-3 |
| [13](frames/13.jpg) | 0:53.1 | 2.4 s | Kycklingen, närbild | *"Brr!"* (0:53.5) | Rysning, tofsen reser sig, frostånga | brr-1 |
| [14](frames/14.jpg) | 0:55.5 | 5.5 s | Glassen, närbild | *"Är glassen varm eller kall?"* (0:56.1) | Närbild på glassen, stilla, frostångan. **Gisspaus 3 s** | – |
| [15](frames/15.jpg) | 1:01.0 | 3.6 s | Elefanten och kycklingen | *"Kall! Mums."* (1:01.4) | Kycklingen smakar igen, glad. Elefanten får smaka med snabeln (rör inte glassen) | mums-5, elefant-trut-2 |
| [16](frames/16.jpg) | 1:04.6 | 4.4 s | Helbild: solen, sedan glassen | *"Solen är varm. Glassen är kall."* (1:05.2) | Kameran från solen till glassen | tindra-2 |
| [17](frames/17.jpg) | 1:09.0 | 5.2 s | Gräset, kameran följer | *"Kycklingen springer. Snabbt, snabbt, snabbt!"* (1:10.2) | Kycklingen springer **först**, fram och tillbaka, tre gånger | smasteg-2 |
| [18](frames/18.jpg) | 1:14.1 | 6.8 s | Elefanten, kameran glider sakta | *"Elefanten går. Långsamt … långsamt …"* (1:15.5) | Elefanten kliver långsamt **först**, ett kliv per *långsamt* | steg-1, steg-2 (ett per kliv) |
| [19](frames/19.jpg) | 1:20.9 | 4.5 s | Elefanten springer | *"Oj! Nu springer elefanten snabbt!"* (1:21.7) | Elefanten börjar springa, kort och lugnt studsigt **först** | steg-3, fniss-1 |
| [20](frames/20.jpg) | 1:25.5 | 4.1 s | Kycklingen går | *"Och kycklingen går långsamt."* (1:26.5) | Kycklingen går långsamt och vickar | tass-1 (ett per kliv) |
| [20b](frames/20b.jpg) | 1:29.6 | 3.2 s | Rutschkanan | – | Kycklingen klättrar upp och åker ner snabbt, landar i sanden **innan** frågan | wiii-1, sand-1 |
| [21](frames/21.jpg) | 1:32.8 | 6.1 s | Kycklingen i sanden, närbild | *"Åkte kycklingen snabbt eller långsamt?"* (1:33.4) | Kycklingen sitter stilla i sanden. **Gisspaus 3 s** | – |
| [22](frames/22.jpg) | 1:38.8 | 3.7 s | Kycklingen i sanden | *"Snabbt! Det gick fort!"* (1:39.2) | Kycklingen fnissar och skakar sanden ur fjädrarna | fagelunge-pip-1 |
| [23](frames/23.jpg) | 1:42.5 | 3.4 s | Elefanten och kycklingen, halvbild | *"Elefanten är stor."* (1:43.3) | Elefanten sträcker på sig, armarna upp **först** | elefant-trut-3 |
| [24](frames/24.jpg) | 1:45.9 | 3.7 s | Elefanten och kycklingen | *"Kycklingen är liten."* (1:46.7) | Kycklingen hukar | fagelunge-pip-2 |
| [25](frames/25.jpg) | 1:49.6 | 4.7 s | Kycklingen på huvudet | *"Stor och liten. Två kompisar!"* (1:50.6) | De står bredvid varandra, kycklingen hoppar upp **på** elefantens huvud (086) | hopp-mjuk-1, jippi-4 |
| [26](frames/26.jpg) | 1:54.3 | 2.7 s | Solen och glassen | *"Varm och kall!"* (1:54.6) | Solen, sedan glassen | glimt-1 |
| [27](frames/27.jpg) | 1:57.1 | 3.1 s | Gräset | *"Snabb och långsam!"* (1:57.4) | Kycklingen springer, elefanten går | smasteg-2 |
| [28](frames/28.jpg) | 2:00.1 | 3.2 s | Elefanten och kycklingen | *"Stor och liten!"* (2:00.4) | De två bredvid varandra | glimt-2 |
| [29](frames/29.jpg) | 2:03.3 | 3.6 s | Helbild | *"Åh, vilken varm dag!"* (2:03.9) | Allt i solen, värmen flimrar svagt | – |
| [30](frames/30.jpg) | 2:06.9 | 6.4 s | Elefanten och kycklingen, halvbild | *"Vad sa du, elefanten? Ska ni sitta i skuggan nu?"* (2:08.5) | ✱ Elefanten pekar på skuggan under rutschkanan **först**. *Pausen:* trut och nick | elefant-trut-1 × 2 |
| [31](frames/31.jpg) | 2:13.3 | 3.8 s | Skuggan under rutschkanan | *"Ja, bra idé!"* (2:14.3) | De går dit och sätter sig i rutschkanans skugga, bredvid den (elefanten är för stor för att få plats under) | steg-1 |
| [32](frames/32.jpg) | 2:17.0 | 2.5 s | Kameran glider ut | *"Då säger vi hej då."* (2:17.5) | Hela uppslaget | – |
| [33](frames/33.jpg) | 2:19.5 | 5.1 s | Solen, glassen, rutschkanan | *"Hej då, solen! Hej då, glassen! Hej då, rutschkanan!"* (2:19.8) | Solen, glassen, rutschkanan, en i taget, var och en studsar och glimtar | glimt-1, glimt-2, glimt-1 |
| [34](frames/34.jpg) | 2:24.6 | 2.6 s | Kycklingen | *"Hej då, kycklingen!"* (2:24.9) | Kycklingen vinkar | fagelunge-pip-3 |
| [35](frames/35.jpg) | 2:27.3 | 5.5 s | Elefanten | *"Och hej då, elefanten! Vi ses!"* (2:27.9) | Elefanten vinkar | elefant-trut-2 |
| [36](frames/36.jpg) | 2:32.7 | 7.8 s | Boken stängs | – | Korten ner, pärmen stängs, kritirisen | prassel-tyg-1, landa-mjuk-1, musik E |
<!-- /tabell -->
