# Avsnitt 103 – Vad gör djuren? (i boken)

Den första filmen i **Kritans ord** ([`format/kritans-ord.md`](../../format/kritans-ord.md)): tio handlingsord i Kritans bok ([`format/kritans-bok.md`](../../format/kritans-bok.md)). Ett uppslag, lekplatsen från 091. Ingen sång. Närmast är [096 Motsatser i boken](../096-motsatser-i-boken/manus.md).

Idé: Sanna 2026-12-20 (*"plan video lilla kritan recept for focus on bigger vocubulary, like action words"*), förebilden är engelska ordfilmer för små barn, bara formatet lånas. Tio ord (*"lets do your idea 10 words"*), kort hej då (*"short goodbye is enough"*), *"Start film 1"*. Raderna är Claudes förslag.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänt av Sanna 2026-12-20 (*"ok"*), förslagen under Öppet gäller tills annat sägs | den här filen, [`rost.txt`](rost.txt) |
| 2 · Rekvisita | ingen ny sak (sandlådan, rutschkanan och spaden finns) | – |
| 3 · Röst | inspelad 2026-12-20 (Eleven v4, Malin, hela manuset i en tagning, 77 s), delad i 54 filer i `assets/ljud/roster/vad-gor-djuren/`. Whisper: alla rader stämmer, inga filer börjar eller slutar mitt i ett ord. ✅ godkänd av Sanna 2026-12-20 (*"Approve the voice"*) | `produktion/ljud-original/roster/vad-gor-djuren/tagning-1.mp3`, [`ljud/provlyssna-103-rost.m4a`](ljud/provlyssna-103-rost.m4a) |
| 4 · Ljud | föreslagen 2026-12-20: **allt finns i ljudbanken, inga nya ljud** (`glimt`, `prassel-tyg`, `pop`, `lekplatsljud`, `hopp-mjuk`, `landa-mjuk`, `boing`, `fagelunge-pip`, `kanin-gullig`, `ba`, `ba-fniss`, `smasteg`, `steg`, `wiii`, `klapp`, `visselpipa-upp`, `sand`, `grav`). Kaninens ljud är `kanin-gullig` (022), aldrig `kanin-hej`/`kanin-hejda` som säger ord. ✅ godkänd av Sanna 2026-12-20 (*"approve the sounds"*) | kolumnen *Ljud* under Rader |
| 5 · Animatik | ✅ godkänd av Sanna 2026-12-20 (*"Approve the animatic"*). Sedan samma kväll **097:s lekplats** (*"ny rutschkana"*, *"use scene of lekplatsen med elefant + chick"*): röda rutschkanan v2, staketet v2, träden, gungan, bollen och hinken; sandlådan på −0,62, rutschkanan på −0,12. Animatik 2 på feedbacksidan. Djuren är kvar: kaninen, kycklingen och lammet (Sanna 2026-12-20: *"Keep the three"*), inte elefanten. **Animatik 3** samma kväll: neutralt BONDGARD-ljus (*"looks a bit too warm"*), kritan ritar radion före *dansar* och radions låt under dansen, sandlådan på −0,74 (mer plats), förgrunden två sorter × 4. 57 bilder, 3:05.2. ✅ Animatik 3 godkänd av Sanna 2026-12-21 (*"Approve animatic 3"*). **Animatik 4** (21/12): kaninen gräver **i** sandlådan (sandlådans framkant som eget kort framför, *"bunny inside sandlåda"*), 091:s lilla trätraktor i 3D bredvid sandlådan (*"toy tractor like little 3d"*), alla tre djuren lika stora 0,22 (*"make all animals same size"*), längre hej då: *"Oj, vad mycket vi har gjort!"* – *"Bra jobbat, djuren!"* – *"Vi ses en annan gång. Hej då!"* (inspelad som en tagning, 54a–54c). 59 bilder, 3:13.0. ✅ Animatik 4 godkänd av Sanna 2026-12-21 (*"Approve animatic 4"*).

**Grind 6 (2026-12-21):** scenen i fframes (`fframes/src/djur.rs` handlingarna per kort, `video.rs` boken, kameran, radion, spaden, dammet, sanden, noterna). Djuren ur kritan-riggarna (kanel, ludde, pip), alla 0,22 höga; kycklingen åker längs kanans uppmätta kant; radion på x 0,72 (inte i kaninen som dansar). Platsljudet hade fel sökväg i animatikerna (`platsljud/…`), nu `lekplatsljud/lekplatsljud-1` 0,45. `scener/boken/boken.mp4` 3:13, QA utan anmärkning. ✅ Scenen godkänd av Sanna 2026-12-21 (*"Approve the scene"*).

**Hela avsnittet (2026-12-21):** `film/satt-ihop.sh` (kopia av 099:s) sätter ihop scenen och prenumerera-kortet med bokens musik i introt och slutet, −14 LUFS. Stängningsraden 55 kortad 7,75 → 3,75 s (det var 4,8 s svart efter att boken slagit igen). `film/avsnitt-103.mp4` 3:16, QA utan anmärkning. Väntar på Sanna. **Feedback 1 (Sanna 2026-12-21):** kameran högre i alla nära vyer (mid, bred, fig, fot, sand, radio), ljuset mindre blekt (hemisfären 1,95, solen 2,5, mättnad 1,1 och lite kontrast i ramen), kontaktskuggan ligger kvar under hoppen, kaninen 1,1 gånger större så att kroppen är lika stor som de andras (öronen räknades in i höjden), fniss (`fniss-3`) och skrattansikte efter det höga hoppet (rad 06), lammets armar hänger och pendlar i gången (riggen saknade gång), dansen flytande med fasförskjutning (huvud, armar, öron, svans efter slaget), kaninen i dansen 0,02 närmare lammet (inte vid radion). Samma kväll (*"try the animals at different spots with camera moves"*, *"the shadow is being clipped"*): **varje djur har sin plats** (`djur.rs` KANIN_X, KYC, LAMM_GANG): kaninen framför trädet (x 0,3), kycklingen vid gungan (0,8), lammet går från stegen (0,02) till mitten (0,42) och dansar där med radion till höger (0,64) och kaninen som hoppar in från vänster; i rad 10 hoppar kaninen från trädet bort till kycklingen. Kameran ställer in sig på djurens x mitt i raden och **glider** (0,8–1,1 s) när djuret eller platsen byts, i stället för att klippa. Kontaktskuggorna klipptes av kortet (halvan bakom kortet syntes inte): bakkanten ligger nu vid kortet, och radions skugga likaså. Första versionen: 55 stillbilder i three.js-boken (091:s lekplats, grön pärm med kaninen), 2:54.5 utan intro och outro, med Malins röst, ljuden och lekplatsljudet. Byggd ur 096:s storyboard; korten ur riggarna i `storyboard/kort.html` | [`storyboard/storyboard.md`](storyboard/storyboard.md), [kontaktark](storyboard/kontaktark.jpg), `storyboard/animatik.mp4`, feedbacksidan #103 |
| 6 · Scenen | i fframes, se Grind 6 ovan. **Feedback 6 (Sanna 2026-12-22):** sandlådan (*"sandbox still looks bad, and bunny placement inside looks bad"*, 1:56) är en enda bild i stället för två, kaninen sitter på sanden bakom en sandhög (`storyboard/sandhog.py`) och gräver med spaden rätt väg. *"Yes, all four"*: **sitter** (kycklingen på kanten med låren framför och fötterna dinglande, också i åket), **gömmer sig** (en buske ur `stiltest-premium` under kanan, bara örat och ullen syns, ett kik under gisspausen), **springer** (längre väg med två vändningar, kameran följer, dammet blir kvar där det föddes), **går** (längre väg från kanans slut, högre steg, halva farten i *långsamt*). Väntar på Sanna | `fframes/src/djur.rs`, `video.rs` |

## Kort

| | |
|---|---|
| **Titel** | Vad gör djuren? (avsnitt 103) |
| **YouTube-titel (förslag)** | *Vad gör djuren? Hoppar, går, dansar \| Första orden för små barn \| Lilla Kritan* |
| **Pärm och siluett** | **grön** pärm (förslag), siluetten är **kaninen mitt i ett hopp** |
| **Figurer (3)** | **kaninen** ([`kaninen-kanel`](../../karaktarer/kaninen-kanel.md)), **kycklingen** ([`kycklingen-pip`](../../karaktarer/kycklingen-pip.md)), **lammet** ([`lammet-ludde`](../../karaktarer/lammet-ludde.md)), alla v2-riggar |
| **Plats (1)** | **lekplatsen** som i 097 (Sanna 2026-12-20): röda rutschkanan v2, sandlådan, gungan, träden, staketet v2 |
| **Orden (10)** | hoppar, vinkar, går, springer, klappar, dansar, åker, gräver, gömmer sig, sitter |
| **Kritans teckningar** | **radion** före *dansar* (Sanna 2026-12-20: *"put on radio and dance to musik, kritan ritar"*), `rekvisita/radio` med kontur |
| **Kärna** | Djuren leker på lekplatsen och gör en sak i taget. Malin frågar vad de gör, barnet gissar, och sedan kommer ordet, meningen och ett nytt ord som bygger ut |
| **Musik** | ingen ny. Bokens E i intro och slut (`kritans-bok.m4a`), radions låt `stada-radion.m4a` under dansen |
| **Längd** | 3:05 i animatik 3 |
| **Miniatyr** | [`thumbnail/flow/miniatyr-bok.png`](thumbnail/flow/miniatyr-bok.png): Flow-hjälten (kaninen hoppar, kycklingen åker rutschkana, lammet vinkar), "Lär dig 10 verb", vald av Sanna 2026-12-22 |

## Så skiljer den sig

| Avsnitt | Det som fanns där | Här |
|---|---|---|
| 096, 097 Motsatser | en berättelse som bär sex ord, kritan ritar hjälpsaker | ingen berättelse: tio ordslingor i samma ordning, ingen teckning |
| 091 Lekplatsen | lekplatsen byggs | lekplatsen är klar och används: rutschkanan (åker, gömmer sig, sitter), sandlådan (gräver) |
| alla böcker | långt hej då till varje sak | en replik: *"Hej då! Vi ses!"* |

## Uppslaget – korten

| Kort | Bild | Finns? |
|---|---|---|
| Himlen, kullarna, solen, molnen, staketet | 091:s uppslag | finns |
| Gräsplätten | kod (091) | kod |
| **Sandlådan** | `sandlada` (091) | finns |
| **Rutschkanan** | `rutschkana-gul` (091) | finns |
| **Spaden** i sandlådan | `spade-rod` (rekvisita) | finns |
| **Radion**, kritans teckning | `radio` (027), kontur `radio-kontur.json` | finns |
| Förgrunden: två sorter, fyra gånger | `blomgrupper/lag-gul`, `grastuvor/tuva-bred` (Sanna 2026-12-20: *"only use 2 fg assets x4"*) | finns |
| Dammet när kaninen springer, sanden som stänker | kod | kod |
| Kaninen, kycklingen, lammet | v2-riggarna på var sitt kort | finns |

## Ordslingan

Samma ordning för alla tio ([`format/kritans-ord.md`](../../format/kritans-ord.md)): klipp till djuret → handlingen börjar → **frågan** (0,6 s in) → **gisspaus 2,5 s**, handlingen fortsätter → **ordet** i helbild → **närbild** på det som rör sig → **meningen** → handlingen en gång till → **utbyggnaden** → reaktionsslag, djuret tittar glatt på barnet. Ca 14 s per ord.

Djuren turas om: kaninen 1, 4, 8 · kycklingen 2, 5, 7, 10 · lammet 3, 6, 9. Utbyggnaderna är olika slag: *hur* (högt, långsamt, fort), *med vem / till vem* (till kaninen, med kaninen), *med vad* (med vingarna), *vad / var* (rutschkana, i sandlådan, bakom rutschkanan, på rutschkanan).

## Så rör det sig

| Ord | Djur | Rörelsen | Utbyggnaden visas så | Finns? |
|---|---|---|---|---|
| hoppar | kaninen | riggens lugna hopp, två gånger | tredje hoppet är högre, öronen släpar efter | ✅ |
| vinkar | kycklingen | vingen vinkar, bakom kroppen men högt | kaninen kommer in i kanten och vinkar tillbaka | ✅ |
| går | lammet | gången, från vänster mot sandlådan | stegen blir långsammare, huvudet gungar | ✅ |
| springer | kaninen | snabbare gång, små dammoln bakom | ett varv runt sandlådan, kameran följer | nästan (dammet i kod) |
| klappar | kycklingen | vingarna möts **framför** kroppen (lk-figur: klapp som syns) | närbild på vingarna | ✅ |
| dansar | lammet | dansen ur lk-figur 3c, lugn | kaninen hoppar in och dansar bredvid, i fas | ✅ (lammet klappar inte, klövarna är för korta) |
| åker | kycklingen | klättrar upp för stegen, åker ner, landar i sanden | som 096 rad 07–08, utan *"upp, upp"* | 096 |
| gräver | kaninen | spaden framför tassen, sand stänker åt sidan | närbild på gropen som växer | spaden finns, sanden i kod |
| gömmer sig | lammet | går bakom rutschkanan, bara öronen och svansen syns | samma, kameran glider så att rutschkanan står i mitten | tittut-mönstret |
| sitter | kycklingen | sätter sig på rutschkanans topp | den sitter kvar och tittar ut över lekplatsen | sittpose (096) |

Inget går genom något: spaden ligger framför tassen, kycklingen sitter **på** rutschkanan, lammet står **bakom** den. Ingen figur vänder sig eller snurrar.

## Rader

| # | Bild | Malin säger | Ljud (förslag, grind 4) |
|---|---|---|---|
| 01 | Den stängda gröna boken, kaninens siluett på pärmen | Titta! En bok. | `glimt` |
| 02 | Pärmen slås upp, korten fälls upp, djuren poppar upp och vinkar | Vad gör djuren i dag? | `prassel-tyg`, `pop` × 3, lekplatsljud lågt |
| **1 · hoppar** | | | |
| 03 | Kaninen hoppar **först**. Gisspaus 2,5 s | Vad gör kaninen? | `hopp-mjuk` × 2 |
| 04 | Helbild, landar | Hoppar! | `landa-mjuk` |
| 05 | Närbild fötterna, sedan halvnära | Kaninen hoppar. | `hopp-mjuk` |
| 06 | Det höga hoppet | Kaninen hoppar högt! | `boing` lågt, `landa-mjuk` |
| **2 · vinkar** | | | |
| 07 | Kycklingen vinkar **först**. Gisspaus | Vad gör kycklingen? | `fagelunge-pip` |
| 08 | Helbild | Vinkar! | – |
| 09 | Närbild vingen | Kycklingen vinkar. | – |
| 10 | Kaninen vinkar tillbaka i kanten | Kycklingen vinkar till kaninen! | `fagelunge-pip`, `kanin-gullig-2` |
| **3 · går** | | | |
| 11 | Lammet går **först**. Gisspaus | Vad gör lammet? | `smasteg` |
| 12 | Helbild | Går! | `smasteg` |
| 13 | Närbild klövarna | Lammet går. | `smasteg` |
| 14 | Långsamma steg | Lammet går långsamt. | `steg` glest, `ba` |
| **4 · springer** | | | |
| 15 | Kaninen springer **först**, damm. Gisspaus | Och kaninen? Vad gör kaninen? | `smasteg` tätt |
| 16 | Helbild | Springer! | – |
| 17 | Närbild fötterna, dammet | Kaninen springer. | `smasteg` tätt |
| 18 | Varvet runt sandlådan | Kaninen springer fort! | `wiii` lågt |
| **5 · klappar** | | | |
| 19 | Kycklingen klappar **först**. Gisspaus | Vad gör kycklingen? | `klapp` × 3 |
| 20 | Helbild | Klappar! | `klapp` |
| 21 | Halvnära | Kycklingen klappar. | `klapp` × 2 |
| 22 | Närbild vingarna | Kycklingen klappar med vingarna! | `klapp`, `fagelunge-pip` |
| **6 · dansar** | | | |
| 22a | Lammet står och tittar. Kritan ritar radions kontur på gräset bredvid. **Gisspaus 2,5 s** | Kritan ritar något. Vad blir det? | `krita-ritar-2`, `-3` |
| 22b | Radion fylls i och poppar upp, ett klick, noter, musiken börjar | En radio! Nu blir det musik. | `pop-2`, `lampa-klick-1`, `stada-radion` under dansen (ca 17 s) |
| 23 | Lammet dansar **först** till radion. Gisspaus | Vad gör lammet? | radions låt |
| 24 | Helbild | Dansar! | – |
| 25 | Halvnära | Lammet dansar. | – |
| 26 | Kaninen hoppar in och dansar bredvid | Lammet dansar med kaninen! | `ba`, `kanin-gullig-3` |
| **7 · åker** | | | |
| 27 | Kycklingen klättrar upp **först**, åker ner under pausen | Och kycklingen? Vad gör kycklingen? | `smasteg`, `visselpipa-upp`, `wiii` |
| 28 | Landar i sanden | Åker! | `sand` |
| 29 | Andra åket, närbild i toppen | Kycklingen åker. | `wiii` |
| 30 | Helbild, landar | Kycklingen åker rutschkana! | `sand`, `fagelunge-pip` |
| **8 · gräver** | | | |
| 31 | Kaninen gräver **först**. Gisspaus | Vad gör kaninen? | `grav` |
| 32 | Helbild | Gräver! | `sand` |
| 33 | Närbild spaden och gropen | Kaninen gräver. | `grav` |
| 34 | Hela sandlådan, sanden stänker | Kaninen gräver i sandlådan! | `sand` |
| **9 · gömmer sig** | | | |
| 35 | Lammet går bakom rutschkanan **först**, öronen sticker upp. Gisspaus | Vad gör lammet? | `smasteg` |
| 36 | Bara öronen syns | Gömmer sig! | – |
| 37 | Svansen vickar | Lammet gömmer sig. | `ba` lågt |
| 38 | Kameran glider, rutschkanan i mitten. Lammet tittar fram efter repliken | Lammet gömmer sig bakom rutschkanan! | `ba-fniss` |
| **10 · sitter** | | | |
| 39 | Kycklingen sätter sig på toppen **först**. Gisspaus | Vad gör kycklingen? | `landa-mjuk` |
| 40 | Helbild | Sitter! | – |
| 41 | Närbild | Kycklingen sitter. | – |
| 42 | Halvnära, den tittar ut över lekplatsen | Kycklingen sitter på rutschkanan. | `fagelunge-pip` |
| **En gång till** | | | |
| 43 | Hela uppslaget | En gång till! | `glimt` |
| 44–53 | Samma bilder i samma ordning, ca 2,5 s var, ordet på handlingen | Hoppar! Vinkar! Går! Springer! Klappar! Dansar! Åker! Gräver! Gömmer sig! Sitter! | handlingens ljud |
| **Hej då** | | | |
| 54a–c | Alla tre vinkar | Hej då! Vi ses! | `kanin-gullig-2`, `fagelunge-pip`, `ba` |
| 55 | Korten ner, pärmen stängs, kritirisen | – | `prassel-tyg`, `landa-mjuk` |

## Längden

54 repliker, ca 1,1 s var (60 s), `GLES` 1,0 s × 54 (54 s), tio gisspauser à 2,5 s (25 s), handlingen före varje fråga ca 1 s (10 s), samlingen ca 25 s, öppningen och stängningen ca 12 s: **ca 3:05**.

## Gissa, lära, lugnt

- **Gissa (tio gånger, 2,5 s):** frågan kommer medan handlingen pågår, och svaret är det barnet ser.
- **Lära:** tio handlingsord och tio utbyggnadsord (högt, långsamt, fort, till, med, vingarna, rutschkana, sandlådan, bakom, på). Varje handlingsord hörs fyra gånger.
- **Visa, vänta, säg:** handlingen först, Malin efter.
- **Lugnt:** hoppen och dansen lugna, inget går genom något, ingen rörelsefråga till barnet, inga stödrepliker.

## Öppet

1. **Gisspausen 2,5 s** (receptet) eller 3 s som i 096.
2. **Pärmen:** grön med kaninen i ett hopp, eller som 096 en sak (rutschkanan är 091:s siluett).
3. ~~Kritan ritar inget~~: kritan ritar radion före *dansar* (Sanna 2026-12-20).
4. ~~Dansmusik~~: radions låt `stada-radion.m4a` (Sanna 2026-12-20).
