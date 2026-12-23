# QA ABC del 1 (Å, Ä, Ö, Q, R, S), 2026-12-23

## Rättat

Alla fem felen i Ä, Ö, Q och S är rättade. Filmerna ligger på samma sökvägar (`produktion/youtube/alfabet/abc-<l>-recept-3/abc-<l>-recept-3.mp4`), med samma längd, upplösning, bildtakt och ljudnivå som förut. De förra versionerna är `aldre/abc-<l>-recept-3-fore-qa.mp4` och `aldre/index-fore-qa.html`. Tabellen och avsnitten längre ner gäller filmerna före rättningen.

| Film | Ny mtime | Fel | Ändrat | Omrenderat | Bild |
|---|---|---|---|---|---|
| Ö | 23/12 20:31 | 2:16 örnen flög stående | Den flyger med vingslag på båda vingarna, lutar kroppen framåt med indragna fötter, bromsar och fäller ihop vingarna när den landar. Den flaxar också när den tittar in i kanten (från 2:08) | 1:36–4:22 | `fix-abc-oe-2m17.jpg` |
| Ö | 23/12 20:31 | 2:01 tuvan såg ut som en fena | Tuvan är borttagen från ön i hela filmen: teckningen, ön, klossarna, discot och slutet. Kritan ritar konturen, sanden och trädet på samma tid som förut | samma | `fix-abc-oe-2m10.jpg` |
| S | 23/12 20:31 | 1:29–1:34 halvslutna ögon | Sälen tittar, gäspar och blundar sedan helt | 1:28,8–1:35,2 | `fix-abc-s-1m32.jpg` |
| Ä | 23/12 20:31 | 2:11 bilden stod still i 4,3 s | Äpplet vaggar lugnt tills det rullar in, lite mer vid ledtråden | 2:10,7–2:19 | `fix-abc-ae-2m13.jpg` |
| Q | 23/12 20:31 | 0:10 gnistan bakom klossen | Alla fyra gnistorna vid svansen ligger framför klossen | 0:08,8–0:12 | `fix-abc-q-0m10.jpg` |

**Filer:** `index.html` i de fyra filmernas mappar, `manus.md` för Ö och den nya mappen `abc-oe-recept-3/orn-flyg/` (örnens flygdelar och ön utan tuva, gjorda ur de befintliga bilderna med `delar.py`). Inga delade filer är ändrade, så inga andra filmer påverkas. Inget har kostat krediter.

**Kontrollerat:** `qa-film.sh` på alla fyra utan anmärkning, `krock.mjs` på Ö utan krockar, täta bilder (minst 6 per sekund) på varje rättat ställe. Utanför de omrenderade bitarna är bilden identisk med förut. Ljudet i Ä, Q och S är orört. I Ö skiljer det bara 1:44–1:47, där kritans ritljud följer de nya strecken. Prenumerera-kortet finns kvar.

**Inte kontrollerat:** jag kan inte höra, så vingljuden i Ö (samma ljud och tider som förut) är inte avlyssnade mot de nya vingslagen. Line boil i Ö, Q och S mäts först i 30 fps.

| Film | Omdöme | Fel |
|---|---|---|
| Å | **klar** | inga |
| Ä | **klar efter småfix** | 2:11 bilden fryser i 4,3 s |
| Ö | **behöver åtgärdas** | 2:01 tuvan blir en fena på ödlan, 2:16 örnen "flyger" stående |
| Q | **klar efter småfix** | 0:10 gnistan ligger bakom klossen |
| R | **klar** | inga |
| S | **klar efter småfix** | 1:29 och 1:32 halvslutna ögon |

**Granskat så här:** kopior av filmerna, kontaktark med 1 bild/s genom hela filmen, täta bilder vid rörelser och kontakter, whisper mot manus, `krock.mjs` och nivåerna ur scenernas ljudlistor. Jag kan inte höra, så allt om hur något låter är mätt eller misstänkt.

**Stämmer i alla sex:**
- **Orden** börjar på bokstaven och är naturlig svenska: åsna/åra/ål, älg/ägg/äpple, ödla/ö/örn, quokka/quilt/quetzal, räv/rockring/ren, säl/sol/svan. Quilt förklaras som lapptäcke.
- **Felsakerna** är olika: pulka, ballong, badboll, kudde, halsduk, måne.
- **Bokstavsmärket** säger bara sin bokstav.
- **Musiken** ligger ca 14 dB under rösten (röst −13 dB, musik −28 dB), discot på −20 dB (räknat ur ljudlistorna).
- **Talet** följer manus, inga djurnamn, inga repliker överlappar.
- **Klossar, disco, bokstäver och prenumerera-kort** finns och ser rätt ut.

## Å (ABC-aa3)
**Klar.** Filen ändrad 23/12 14:43:00 (förhandsvisning). Mätt: 275,1 s, −15,2 LUFS, peak −2,1, inget fryst, svart bara mellan film och kort, inga krockar. Bilden granskades i scenfilmen från 14:41:21, den färdiga filmen är kollad i översikt och prenumerera-kortet är med.

**Sannas två noter är åtgärdade:** båten har skorsten och rök och läses som en ångbåt (från 0:42, även 1:51). Ålen syns i hel kropp i vattnet (2:20–2:33), i hoppet (2:34–2:36), i båten (2:36–2:47) och på klossen.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 1:10 | Kritan är delvis utanför högerkanten när den ritar pulkan. | Flytta teckningen lite åt vänster. | finputs | sett |
| 1:18–1:37 | Pulkans snöre syns knappt mot golvet. | Lite mörkare snöre. | finputs | sett |

## Ä (ABC-ae3)
**Klar efter småfix.** Filen ändrad 23/12 12:03:30. Mätt: 268,0 s, −15,2 LUFS, peak −2,0, line boil 0, fryst 4,3 s från 2:10,9, svart bara mellan film och kort, inga krockar.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 2:11–2:15 | Bilden står helt stilla i 4,3 s i gissningspausen: ägget, rutschkanan och äpplet vid kanten. [Bild](abc-1-ae3-2m12.jpg) | Låt äpplet vagga eller kameran glida långsamt. | fel | mätt och sett |
| 2:10 | "Vad blir det?" efter "Vad rullar där?", fast inget ritas och äpplet redan syns tydligt. | Ta bort "Vad blir det?". | förbättring | sett, whisper |
| 1:28–1:35 | Ballongen är borta ca 1:28, men "Hej då, ballongen!" och "Ballong börjar inte på Ä" kommer efteråt. | Låt ballongen flyga iväg på "Hej då". | förbättring | sett, whisper |
| 1:08–1:10 | Kritan skärs av överkanten när den ritar ballongen. | Sänk teckningen lite. | finputs | sett |
| 2:11 | Ägget är blekt mot golvet. | Lite varmare ton. | finputs | sett |

## Ö (ABC-oe3)
**Behöver åtgärdas.** Filen ändrad 23/12 13:20:44 (förhandsvisning, 15 bilder/s). Mätt: 268,9 s, −15,2 LUFS, peak −2,1, inget fryst, svart bara mellan film och kort, inga krockar. Line boil mäts inte i 15 bilder/s. Sannas not 0:41 är åtgärdad: den nya ödlan på fyra ben läses direkt som en ödla.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 2:01–2:33 | Grästuvan på ön sticker upp precis bakom ödlans rygg och ser ut som en grön fena. [Bild](abc-1-oe3-2m06.jpg) | Flytta tuvan eller ta bort den. | fel | sett |
| 2:16–2:19 | "Örnen flyger över havet", men örnen står upprätt med stängda vingar och raka ben och glider in. Samma sak som Sanna påpekade på Q:s fågel. [Bild](abc-1-oe3-2m17.jpg) | Ge örnen vingslag som Q:s quetzal. | fel | sett |
| 2:08–2:16 | Örnen hänger stilla halvt i bild i ca 8 s medan Malin säger att någon flyger där. | Låt den flyga förbi eller gunga i luften. | förbättring | sett |
| 2:19–2:35 | Örnen landar framför trädet, så att en grön båge syns bakom huvudet. | Landa bredvid trädet. | finputs | sett |
| 2:01–2:33 | Ödlan står på öns vänsterkant med svansen utanför. | Flytta den lite åt höger. | finputs | sett |

## Q (ABC-q3)
**Klar efter småfix.** Filen ändrad 23/12 14:20:47 (förhandsvisning). Mätt: 273,1 s, −15,3 LUFS, peak −2,1, inget fryst, svart bara mellan film och kort, inga krockar. Sannas not 2:41 är åtgärdad: vingarna slår och svansen släpar efter (2:34–2:38).

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:10–0:11 | Gnistan som ska peka ut Q:ets svans ligger bakom klossens högra hörn. [Bild](abc-1-q3-0m10.jpg) | Lägg den framför klossen, vid svansen. | fel | sett |
| 2:03–2:05 | Quokkan glider upp på täcket, fötterna rör sig knappt. | Två tydliga steg eller ett hopp. | förbättring | sett |
| 2:05–2:49 | Fötterna syns knappt när quokkan sitter. | Dra fram dem lite. | finputs | sett |
| – | `x-nej` är inspelad som [gently], de andra bokstäverna som [surprised]. Behöver lyssnas på. | Ny tagning bara om det låter fel. | finputs | misstänkt |

## R (ABC-r3)
**Klar.** Filen ändrad 23/12 14:18:24 (förhandsvisning). Mätt: 283,6 s, −15,2 LUFS, peak −2,0, inget fryst, svart bara mellan film och kort, inga krockar. Renens nya gång (2:30–2:32) ser bra ut: benen växlar och hovarna glider inte synligt i 6 bilder/s. Halsduken och rockringen ligger rätt framför och bakom.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 2:42–2:45 | Räven är halvt utanför vänsterkanten medan kameran flyttar sig. | Börja kameran lite längre åt vänster. | finputs | sett |

## S (ABC-s3)
**Klar efter småfix.** Filen ändrad 23/12 11:23:14. Mätt: 278,1 s, −15,2 LUFS, peak −2,0, inget fryst, svart bara mellan film och kort, inga krockar.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 1:29 och 1:32–1:34 | Sälens ögon är halvslutna, som avskurna, i ca 2,5 s i närbild. Bryter mot regeln om halva blundande uttryck. [Bild](abc-1-s3-1m33.jpg) | Blunda helt som 1:30–1:31, eller öppna ögonen. | fel | sett |
| 2:25–2:27 | Svanen glider in med nästan stilla fötter. | Några tydliga steg. | förbättring | sett |
| 2:17–2:52 | Svanen är gräddvit mot gräddvit vägg. | Lite mer ton bakom eller i kanten. | förbättring | sett |
| 1:30–1:34 | Bara en flik av månen syns när Malin pratar om natten. | Lite vidare utsnitt. | finputs | sett |
| 0:56–1:01, 2:16–2:25 | Kritan och sedan solen är avskurna av kanten. | Flytta in dem. | finputs | sett |

## Mönster
1. **Djur som glider in i stället för att gå eller flyga:** örnen, svanen, quokkan. Renen och quetzalen visar att det går att lösa.
2. **Saker och kritan skärs av bildkanten** när kameran går nära eller när kritan ritar till höger (Å, Ä, R, S).
3. **Djurläten som whisper hör som "Hello!"** i Ä (2:01, 3:01, 3:21) och Q (0:34, 0:57, 1:49, 3:05, 3:09), i Ä vid `brum-glad-1`. Kan vara läten som låter som ett ord. Behöver lyssnas på.

## Viktigast
1. **Ö 2:16:** ge örnen riktiga vingslag.
2. **Ö 2:01:** ta bort eller flytta grästuvan bakom ödlan.
3. **S 1:29–1:34:** låt sälen blunda helt eller titta.

## Inte kontrollerat
- Hur något låter: läten, betoning och känsla.
- Line boil i Ö, Q, R, S och Å: mäts bara i 30 bilder/s, så det görs på slutrenderingen.
- Talet i nya Å är kontrollerat i den förra versionen (11:40), inte i den nya.
- `qa-film.sh` kördes hel på Ä och Ö. För Q, R och S kördes samma mätningar var för sig, eftersom kön till de tunga platserna stod still. Röstfilerna för alla sex är kollade för avklippta början och slut: inga träffar.

KLAR
