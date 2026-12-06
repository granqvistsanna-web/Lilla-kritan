# QA – avsnitt-041-en.mp4 (Kaninen badar varmt, engelska)

Granskat 2026-12-06, `--snabb`-förhandsvisningen från 6 dec 09:17 (4:43). Fixarna är gjorda och filmen är ihopsatt igen 2026-12-06 (den förra ligger i `film/aldre/avsnitt-041-en-fore-qa.mp4`). Alla fixar är tider i `scener/badet/rader-en.json` och påverkar bara ljudet (ingen av de flyttade replikerna eller ljuden styr bilden), så bara effektspåret byggdes om (`render.mjs badet --en --bara-ljud`); scenens bild är orörd. Den svenska versionen är orörd.

**Klar för slutrenderingen i molnet: ja, när Sanna har tagit ställning till två saker i scenkoden** (line boil 5/zoom i stället för 2,5, och egen krit-kod i stället för `kritan-ritar.js`, se avsnitt 1). Allt i ljudet som bör fixas är fixat. Resten är noteringar och tre språkförslag.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:51,7 | "Not yet. Let's wait a little." började mitt i kaninens svar (kanin-gullig-5, 0:50,8–0:52,5), 0,7 s krock. **Fixat:** #09 i rad 5 flyttad 3,86 → 5,0 s (börjar nu 0,4 s efter kaninen), kaninens nästa ljud (kanin-gullig-6) 6,25 → 7,55 s så att det kommer 0,4 s efter repliken. Ryms i raden. | bör fixas → fixat |
| 2:08,5 | "Hmm… what should we play?" låg över kaninens jollrande (ja-babbel-2, 2:07,8–2:09,4). **Fixat:** #23 i rad 15 flyttad 2,54 → 3,9 s (0,44 s efter jollret). | bör fixas → fixat |
| 2:30,6 | "Thank you, crayon!" (#48) låg helt över kaninens glada ljud (kanin-gullig-5, 2:30,1–2:31,7). **Fixat:** ljudet flyttat från början av rad 17 till slutet av rad 16c (3,15 s), så kaninen jublar över båten direkt efter "A boat! Here you go, little bunny." och tacket kommer 0,9 s efter. Nicken och kanin-gullig-2 efter tacket är oförändrade. | bör fixas → fixat |
| 3:03,9 | "Hmm… what can we do?" började mitt i kaninens trumpna ljud (kanin-gullig-6b, 3:03,0–3:04,6). **Fixat:** #32 i rad 23 flyttad 4,36 → 5,5 s (0,4 s efter kaninen). | bör fixas → fixat |
| 3:58,9 | "A little chilly." låg över kaninens huttring (huttra-1, 3:58,7–3:59,7). **Fixat:** #42 i rad 29 flyttad 5,72 → 6,75 s: kaninen huttrar först, sedan säger Shanny att det är lite kallt. | bör fixas → fixat |
| 1:25,3 | Bara 0,54 s mellan "Look, the snow is melting!" och "First, the ears…" (gränsen är 0,6 s). Inte flyttad: snöns smältning på öronen styrs av replikens tid, så en flytt kräver omrendering av rad 10. 0,06 s under gränsen, det hörs som en naturlig fortsättning. | notering |
| 0:30,9 | Kaninens huttring (huttra-1, kroppsljud, ingen röst) ligger under början av "Oh my! You're so cold!" (0,4 s). Samma som på svenska; huttringen hör till bilden och är inget djurljud som tävlar med rösten. | notering |
| 2:38,9 | Båtens tuta (bat-tut-1) tutar samtidigt som Shanny säger "Toot-toot!". Samma som på svenska och avsiktligt (tutan på ordet, *bilden på orden*). Rösten hörs. | notering |
| 4:14 | "Time for gingerbread cookies. Yum!" – inga pepparkakor syns i bild när det sägs (de svävade in genom dörren i 3:46, sedan står kaninen vid dörren). Samma som på svenska. | notering |

## 1. qa-film.sh

Körd på den nya filmen (efter fixarna).

- Längd 282,7 s (4:43), I −14,6 LUFS, true peak −1,5 dBFS.
- svart: 4:34,7–4:36,1 (kritirisen + svart före prenumerera-kortet) och 4:41,9–4:42,6 (slutet). Båda avsiktliga.
- fryst >3s, tyst >3s, färgomfång, röst filer, röst tvärt vid klipp (15 klipp): tomma.
- **boil kod: `5/zoom > 2.5`.** Scenkoden (`scener/badet/index.html`, delad med den svenska luckan 9) har line boil 5 delat med zoom, dubbelt så starkt som regeln från 21/11 (2,5). Scenen gjordes 18/11, före regeln. Inte ändrad här: det är en ändring i bilden och i koden som den svenska versionen också använder. **Förslag:** byt `5 / zoom` till `2.5 / zoom` i `kamera()` innan slutrenderingen i molnet (påverkar bara nya renderingar, den svenska filmen är redan klar).
- **krita kod: egen krita.** Avsnittet är äldre än 052 och ritar med egen kritkod, inte `verktyg/kritan-ritar.js`. Enligt regeln rättas äldre avsnitt när de renderas om, och slutrenderingen är en omrendering. Det är ett större ingrepp (tre ritningar: snöflingan, båten, fläkten) och ändrar hur kritan ser ut; **förslag** att Sanna avgör om det görs före slutrenderingen eller om 041-en får gå som den är.
- röst rader: gäller den svenska `rader.json` (qa-scen läser bara den): Malins "Först öronen" går in i "Och nosen" och "Hej då, kaninen" 0,1 s in i "Hej då! Vi ses snart!". Inte den engelska versionen; för engelskan har jag mätt varje replik mot `rader-en.json` och röstfilerna (avsnitt 3), där ingen replik överlappar en annan.
- boil film: median 0,0 px/s, eftersom det är `--snabb` (960×540, 15 fps). Mäts på riktigt först i slutrenderingen.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 43 repliker i `en/rost.txt` finns i filmen, i rätt ordning och med rätt text (whisper på hela filmen och på var och en av Shannys 43 filer i `assets/ljud/roster/kaninen-badar-varmt-en/`). Inga saknas, inga är extra.
- Inget är avklippt i början eller slutet: varje fil whisprar till hela repliken, och röstfilernas längd stämmer med `ROST` i `rader-en.json` (±0,05 s).
- Whisper hör "drying again" i filmen vid 3:08 men "drawing again" i röstfilen: det är fläktens surr under, inte Shanny. Whisper tappar också "Mmm…" i #14, sucken finns där.
- Kaninens hej och hej då är de engelska ljuden (`kanin-gullig-en/kanin-hej-4` "Hi!", `kanin-hejda-2` "Bye-bye!"). Inga svenska ord eller ljud.

## 3. Tempo

- Efter fixarna är kortaste pausen mellan två Shanny-repliker 0,54 s (1:25,3, se tabellen); alla andra är minst 0,99 s. Varje djurljud slutar minst 0,4 s före nästa replik.
- Långa pauser: ritintrot (5,5 och 4,7 s, kritan ritar snöflingan), kranen som fyller karet (7,7 s, vattnet rinner och kaninen väntar och huttrar), barnets tittpaus "Can you see the snow?" (6,7 s, snön skimrar efter 3 s), kritan som ritar båten och fläkten (8,6 s var, ritljud) och "Gingerbread cookies!" → "Now you want to get out!" (6,7 s, kaninen hoppar ur karet). Alla har handling och ljud.

## 4. Bild (kontaktark 1/s över hela filmen, 6 bilder/s runt skutten, båten, uppstigningen och handduken)

- Introt *Little Animal Stories!* med kaninen i bokens fönster är rätt och slutar 5,2 s. Det engelska prenumerera-kortet är sist, efter kritirisen.
- Ritintrot (snöflingan), zoomen in i snöflingan, kaninen som kommer in med snö på öronen och huvudet, kranen och skummet som stiger ser bra ut.
- Skutten upp på pallen och ner i karet (1:09–1:13) landar på "one hop… two hops… splash!"; fötterna landar på stegen och kaninen går ner bakom karets kant, inte genom den.
- Snön smälter på "melt, melt… all gone!" (öronen, nosen, huvudet) och syns när den nämns; barnets tittpaus visar snön på huvudet i närbild.
- Båten (2:41–2:51): kaninen sjunker ner bakom skummet och kommer upp med båten på huvudet, inget går genom karet. Uppstigningen (3:53–3:56): skutt över kanten, pallen, golvet. Handduken lägger sig om kaninen och glider tillbaka till kroken.
- Inga tjocka vita kanter, ingen fryst bild, ingen figur som snurrar.

## 5. Ljud

- Shanny ligger tydligt över badrumsmattan, kranen och fläkten i hela filmen.
- Krockarna mellan Shanny och kaninens ljud är fixade (tabellen). Kvar under rösten är bara mjuka effekter på orden: glitter när saker blir klara, droppar och tindra när snön smälter, tassar och plask på skutten, tygprassel på "The towel!". Inget av dem tar över rösten.

## 6. Språk (`en/rost.txt` mot `rost.txt`)

Naturlig amerikansk engelska för små barn, korta meningar och fritt anpassad (inte rakt översatt). Inga djurnamn sägs, inget "What can it be?", ingen tack-fråga ("Thank you, crayon!" direkt). Det som sägs stämmer med bilden. Tre förslag, inte gjorda (kräver nya tagningar och nya ordtider för smältningen):

- **#16, #17, #21 "Melt, melt… all gone!"** låter lite stelt på engelska. Förslag: "Melting, melting… all gone!" Svenskans "Smälter, smälter" är verbformen; "melting" är det naturliga. Kräver tre nya tagningar och nya `ORD.smalt`/`BORTA_T` (smältningen följer orden), alltså omrendering av rad 10, 11 och 14.
- **#42 "[shivers] A little chilly."** är en halv mening, och svenskans "Brr …" kom inte med (v4 gjorde ingen huttring av taggen). Förslag: "Brr! A little chilly." Huttringen hörs nu före repliken, så den nuvarande fungerar också.
- **#46 "Merry Christmas! See you soon!"** Svenskans sista rad är "Hej då! Vi ses snart!". Julhälsningen passar till snön och pepparkakorna, men gör den fristående engelska filmen säsongsbunden. Om filmen ska ligga uppe året runt: "Bye-bye! See you soon!".
- Små saker som kan stå kvar: #20 "Right on top of the head!" (naturligare vore "Right on top of its head!", men "its" om kaninen låter kallt; som det är fungerar det), #01 "Here comes the crayon." (svenskans "Kritan ritar …" säger vad som händer; den engelska introducerar kritan, bra).
