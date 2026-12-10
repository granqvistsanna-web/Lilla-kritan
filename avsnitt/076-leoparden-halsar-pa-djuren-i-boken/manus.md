# Avsnitt 076 – Leoparden hälsar på djuren i boken (plan)

Den andra bondgårdsboken i **Kritans bok** ([`format/kritans-bok.md`](../../format/kritans-bok.md)), temat *djur på en plats*. Ingen sång. Leoparden går runt på gården och hälsar på katten och kattungarna, hunden, hästen och åsnan. Malin pratar med leoparden, och leoparden svarar med sitt spinn, öronen och små skutt. Fortsätter i 077, där leoparden mjölkar kon och ger katten mjölk.

Idé: Sanna 2026-12-08 (*"another kritans bok video on bondgård where leo visits animal such as cat with kittens, dog, horse, donkey"*). Planen godkänd för grind 1 samma dag (*"Yes, write 076"*). **Nya djur på fyra ben** (Sanna 2026-12-08: *"need new cat, dog, horse"*, *"that works for this kind of video animals on all four legs"*): katten, kattungarna, hunden, hästen och åsnan görs i det runda receptet som 075:s ko och gris.

## Sannas ändringar 8/12

- *"katten bor i ladan i en lucka i dörren"*: katten och kattungarna bor i ladugården och kommer ut genom en kattlucka i dörren (förut en korg).
- *"hunden bor i en hundkoja"*: hunden tittar ut ur sin hundkoja (förut sprang den in).
- *"jag tror inte det går att göra bra rid animation"*: ingen ridning. Hästen travar ett varv med åsnan och hunden efter, och leoparden hejar vid staketet. Rad 32 är *"Vill du springa, hästen?"*.

- *"but no animated noise effect"*, *"remove line boil from the film too"*: ingen line boil och inget rörligt brus i hela 076, varken på djuren, leoparden eller boken. Krittexturen ligger still och följer med delen. Avsteg från line boil-regeln i `CLAUDE.md`.

## Status

| Grind | Status | Underlag |
|---|---|---|
| 1 · Manus | ✅ godkänd av Sanna 2026-12-08 (*"Yes, gate 2"*), med ändringarna under *Sannas ändringar 8/12* | den här filen |
| 2 · Rekvisita | pågår. **Djuren byggs i kod** (Sanna 2026-12-08: *"try to create animals in code first"*), en session per djur, skisser i `grind2/djur-kod/` (`katt.html`, `hund.html`, `asna.html`, `hast.html`). **Katten ✅ ok** (Sanna 2026-12-08: *"cat is ok"*): huvud A, kritstrukturen som 075:s urklipp (receptet i `katt.html`), ingen halssöm. **Katten, hunden och åsnan ✅ godkända** (Sanna 2026-12-08, statusfilmen `grind2/djur-kod/djur-status.mp4`: *"Godkänn alla"*): Flow-katten (`katt.html` vy 6) och Flow-kattungarna (vy 7), Flow-hunden raggig (`hund.html` vy 5), Flow-åsnan (`asna.html` vy 4). **Hästen görs om** (Sanna 2026-12-08: *"alla flow djur bra, need new horse"*): ny häst i lammets stil som åsnan, ur `hast-flow/som-lammet/`. Stallet, hundkojan och kattluckan i Flow | djuren i det runda receptet (en session per djur när förlagan är vald), se *Nya saker* |
| 3 · Röst | väntar på Sannas lyssning | Tagning 2 (Eleven v4, Malin, 2026-12-08, `produktion/ljud-original/roster/076/malin-tagning-2.mp3`) med 075:s lärdomar (Sanna *"look at learnings from 075"*, *"Ja, tagning 2"*), delad i 48 filer i `assets/ljud/roster/leoparden-halsar-pa-djuren-i-boken/`, normaliserad till −18 LUFS, topp −3 (osorterade i `…/076/delat-fore-normalisering/`). 87,6 s röst, längder i `…/076/langder.txt`, provlyssning `ljud/provlyssna-076-rost.m4a`. Lyssna på 28 (whisper hör *"Oj, hur blev …"*), 34 (*"åsnaren"*), 37 (*"klippity"*), 26 (pausen i *"Kasta … hämta"*). Tagning 1 (före lärdomarna) används inte |
| 4 · Ljud | valda av Claude (Sanna 2026-12-08: *"Du väljer"*), se *Ljud (grind 4)* | ElevenLabs SFX 2026-12-08 (Sanna: *"create new sound effects using eleven labs"*), `ljud/provlyssna-076-djurljud.m4a` |
| 5 · Animatik | väntar på Sanna. **3:56** utan outro, 47 rader, alla repliker (tagning 2) och ljud på sina tider, inget saknas. Stillbilder i three.js-boken, djuren som platta kort ur de godkända versionerna (`storyboard/kort/`, `kort.mjs`); riggarna i grind 6 | [`storyboard/animatik.mp4`](storyboard/animatik.mp4), [`storyboard/kontaktark.jpg`](storyboard/kontaktark.jpg), [`storyboard/index.html`](storyboard/index.html), [`storyboard/storyboard.md`](storyboard/storyboard.md) |
| 6 · Förhandsvisning | 6a byggd (2026-12-09) | Scenen i `scener/boken/` (kopia av 075 fix 8, utan kärra, mat, ägg, kycklingar och äppelträd). Alla djur är riggarna på fyra ben (inga platta kort), höjderna i `storyboard/uppslaget.js` DJUR. Ingen line boil, inget rörligt kritkorn. En stillbild per rad: `scener/boken/stills/sheet.jpg`; liggandet i rad 37 och 43: `scener/boken/stills-fore-vink/ligg/`. **6b (2026-12-09):** Sanna: *"dt have leo laying down like that just wave goodbye"*: rad 36 och 37 (replik 41 *"Ska du vila i höet nu?"* och 42 *"Ja, vad skönt!"*) borttagna, leoparden står kvar vid staketet och vinkar hej då i rad 43 (vy `leo4`). `film/forhandsvisning-076-6b.mp4` (snabb, ca 3:45). |

## Kort

| | |
|---|---|
| **Titel** | Leoparden hälsar på djuren i boken (avsnitt 76) |
| **Pärm och siluett** | **gul** pärm (förslag `#F2C14E`), siluetten är **stallet** |
| **Figurer (1)** | **Leoparden** ([`leoparden-lova`](../../karaktarer/leoparden-lova.md), ✅ rörs inte), v2-riggen i 075:s bondgårdskläder (hängselbyxor och halmhatt, `klader/lova-klader-lager.png`). Ljuden: `spinn-gullig`-familjen |
| **Statister (5 nya)** | **katten**, **tre kattungar**, **hunden**, **hästen** och **åsnan**, alla nya gårdsdjur på fyra ben i det runda receptet (`verktyg/djur_rund.py`, som `ko-fyra` och `gris-fyra`): ett Flow-dockark per djur, ben, svans, ögon, kinder och mun i kod. Kattungarna är ett eget ark (mindre, rundare, tre färger), inte katten förminskad. Ett ljud och en rörelse var |
| **Plats (1)** | 075:s sommarbondgård i Kritans bok, fyra uppslag med tre sidvändningar (075:s vändning, 1,8 s) |
| **Kritans två teckningar** | 1) **stallet** (det som saknas, pärmens siluett) · 2) **pinnen**, när hunden vill leka men inte har något att leka med |
| **Barnet** | gissar fyra gånger (stallet, ladugården på ljudet, pinnen, stallet på ljudet), lär sig vad katten, hunden, hästen och åsnan säger, att kattungar är kattens ungar, räknar till tre |
| **Kärna** | Boken öppnas på bondgården, men en plats är tom. Kritan ritar ett stall. Leoparden kommer upp och ska hälsa på djuren. Bakom ladugårdens dörr låter det *pip-mjau*: katten kommer ut genom kattluckan, och sedan tumlar tre kattungar ut. Hunden tittar ut ur sin hundkoja men har inget att leka med, så kritan ritar en pinne: *"Kasta … hämta!"* tre gånger, och tredje gången landar pinnen i tråget. Vid stallet gnäggar det: hästen. Åsnan säger *i-a* men vill inte komma ut, tills hunden skäller glatt. Hästen travar ett varv runt hagen med åsnan och hunden efter medan leoparden hejar, katterna kommer och tittar, leoparden vilar i höet, hej då |
| **Favoriter** | 🐆 leopard · 🐈 katt · 🐕 hund · 🐴 häst · 🫏 åsna |

**Så skiljer den sig från 075:** djuren gissas inte alla på ljudet, de gör olika saker (tumlar ut genom kattluckan, leker, vill inte, travar), och varje djur har sitt hus: ladugården, hundkojan, stallet, och problemet löses av en kompis: hunden lockar ut åsnan.

## Uppslagen och korten

| Uppslag | Plats | Kort (bakifrån och fram) | Rader |
|---|---|---|---|
| **1 Gården** | 075:s gård | himlen, solen, molnen, kullarna (`kulle-*-075`), ladugården ute till höger (mindre än i 075), staketet, **en tom plats mitt bak** där stallet ritas, träden vid kanterna | 01–09 |
| *sidan vänds* | | leoparden går ut till höger, bladet vänds, hon kommer in från vänster | |
| **2 Vid ladugården** | ladugårdsknuten | **ladugårdens dörr** stor till höger, med **kattluckan** nere i dörren (eget kort på ett gångjärn upptill, hålet bakom mörkt i kod), halmbalen (`halmbal.png`), solrosorna. Katten och kattungarna är inne i ladugården | 10–16 |
| *sidan vänds* | | | |
| **3 Gräsplanen** | öppet gräs | **hundkojan** till höger, ett träd, **tråget med vatten** (`trag.png`, vattnet i kod), en buske. Hunden är inne i kojan | 17–25 |
| *sidan vänds* | | hunden följer med, bredvid leoparden | |
| **4 Hagen** | hagen vid stallet | **stallet** till vänster (samma kort som på uppslag 1, större), staketet runt hagen, grinden (`grind.png`), höstacken (`hostack.png`) till höger. Stallets dörrar stängda | 26–44 |

**Inget gömt:** ladugården, hundkojan, stallet och tråget står synliga hela tiden. Det barnet gissar är vem som låter, inte var något är.

## Så rör det sig

| Rörelse | Hur |
|---|---|
| Stallet ritas | kritan ritar konturen (väggar, tak), sedan de två halvdörrarna och hästskon över dem som detaljstreck, fyllningen inifrån. Dörrarna stängda |
| Ett djur låter (ladugården, stallet) | som 075: Malin *"Hör du?"*, 0,6 s tyst, ljudet två gånger med 0,8 s mellan, små ljudkrumelurer i krita stiger ur kattluckan/stallet. Inget rör sig. Sedan frågan och **gisspausen 3 s**, stilla |
| Katten kommer ut | kattluckan vickar (ansats 0,3 s), svängs upp utåt på gångjärnet, kattens huvud syns i hålet, sedan kliver hon ut och luckan slår igen bakom henne med ett litet `klonk`. Katten ligger bakom dörrens lager tills hela kroppen är ute, så inget går genom dörren. Blinkar, nickar |
| Kattungarna tumlar ut | luckan svängs upp igen, en kattunge i taget tumlar ut genom luckan och landar mjukt i gräset, och luckan slår igen efter varje. Var och en skuttar på sitt tal med en siffra i krita (klistermärke, `verktyg/klistermarke.js`) |
| Kattungarna leker med svansen | leopardens svans viftar, en kattunge hukar (ansats) och hoppar på svansspetsen, leoparden tittar bakåt och fnissar |
| Hunden kommer ut | *vov* inifrån kojan, hundens huvud tittar ut ur öppningen, sedan kliver hunden ut (bakom kojans framkant tills den är ute), stannar framför leoparden, svansen viftar |
| Hunden vill leka | hunden tittar sig omkring, sedan på leoparden, puttar henne försiktigt med nosen, ett litet pip **före** Malins replik |
| Kasta … hämta | leoparden tittar ut mot gräset, lyfter armen med pinnen bakåt (ansats), kastar. Pinnen flyger i en båge och syns i luften minst 0,8 s. Hunden springer efter, tar den i munnen, travar tillbaka och lägger den vid leopardens fötter. Malin säger *"Kasta …"* på kastet och *"hämta!"* när hunden springer |
| Pinnen i tråget | tredje kastet: pinnen landar i tråget, `plask`, stänk. Hunden stannar och tittar. **Paus 1,2 s utan ord.** Hunden doppar nosen, kommer upp med pinnen och skakar sig, droppar stänker på leoparden. Leoparden stora ögon, blink, sedan fniss. Sedan Malin |
| Hästen kommer ut | övre halvdörren slås upp, hästens huvud tittar ut, gnägg, sedan öppnas nedre dörren och hästen kliver ut i hagen |
| Åsnan vill inte | den andra dörren öppnas på glänt, åsnans öron syns. Åsnan skakar på huvudet, *i-a* surt, och backar in. Öronen syns kvar i springan |
| Hunden hjälper | hunden går fram till dörren, viftar och skäller glatt två gånger. Öronen reser sig, åsnan tittar ut, kliver fram och nickar. **Malin kommenterar efter** |
| Hästen travar | Malin frågar först. Hästen nickar, hukar lite (ansats) och travar ett lugnt varv runt hagen, kameran glider ut, åsnan och hunden travar efter. Leoparden står kvar vid staketet och klappar i händerna (riggens klapp) och skuttar lite. Ingen ridning (Sanna 2026-12-08: *"jag tror inte det går att göra bra rid animation"*) |
| Katten kommer | katten och kattungarna går in från vänster längs staketet och sätter sig och tittar |
| Leoparden vilar | leoparden går till höstacken och lägger sig på sidan i höet (aldrig stående), blundar halvt, spinner |

## Rader

| # | Bild (en rörelse) | Malin säger | Svar, ljud |
|---|---|---|---|
| **Uppslag 1** | | | |
| 01 | Helbild, skrivbordet: den stängda gula boken med stallet i siluett | Titta! En bok. | matta lågt, `glimt`, musik E |
| 02 | Pärmen slås upp, korten fälls upp. Kameran glider in | Oj, en bondgård! | `prassel-tyg` |
| 03 | Kameran glider till den tomma platsen mitt bak | Men här är det alldeles tomt. | – |
| 04 | Kritan kommer in och ritar en stor kontur: väggar och tak. Repliken 0,5 s in | Titta, kritan ritar ett hus. | `krita-ritar` |
| 05 | De två halvdörrarna och hästskon. Kritan svajar. **Gisspaus 3 s** | Vad blir det nu? | `krita-ritar` |
| 06 | Stallet fylls i, hästskon glimtar | Ett stall! | `glitter` |
| 07 | Leopardens kort fälls upp framför stallet, hon vinkar | Titta, där är leoparden! Hej, leoparden! Hej, hej! | `pop`, `spinn-gullig-2` |
| 08 ✱ | Halvbild: leoparden tittar ut över gården **först**. *Pausen:* nick, spinn | Ska du hälsa på djuren, leoparden? | `spinn-gullig` |
| 09 | Leoparden går ut till höger, bladet vänds | Ja! Kom, vi går och hälsar på fler djur! *(fix 13)* | `prassel-tyg` |
| **Uppslag 2** | | | |
| 10 | Halvbild mot ladugårdsdörren med kattluckan, stilla. Malin frågar, 0,6 s tyst, *pip-mjau* två gånger med krumelurer | Hör du? | `pip-mjau` × 2 |
| 11 | Samma, stilla. **Gisspaus 3 s** | Vem bor i ladugården? | – |
| 12 | Kattluckan svängs upp, katten kliver ut, luckan slår igen. Hon blinkar och nickar | En katt! Hej, katten! | `mjau-gullig-1`, `klonk` |
| 13 | *Pip* bakom luckan igen. Katten tittar på luckan. Den första kattungen tumlar ut genom luckan. Paus 0,8 s | Oj! En kattunge! | `pip-mjau`, `hopp-mjuk` |
| 14 | Två till tumlar ut genom luckan. Alla tre skuttar på sitt tal, siffran som klistermärke | En, två, tre kattungar! | `pip-mjau` × 3, `pop` |
| 15 | Leopardens svans viftar, en kattunge hukar och hoppar på spetsen, leoparden tittar bakåt och fnissar | Kattungarna vill leka med svansen! | `spinn-fniss` |
| 16 | Leoparden vinkar till katterna och går ut till höger, bladet vänds | Kom, vi går till nästa djur! | `mjau-gullig-8`, `prassel-tyg` |
| **Uppslag 3** | | | |
| 17 | *Vov* inifrån hundkojan, hunden tittar ut och kliver ut, stannar framför leoparden, viftar och skäller **först** | En hund! Hej, hunden! | `vov-hej` |
| 18 | Hunden tittar sig omkring, puttar leoparden med nosen, ett litet pip **före** repliken | Hunden vill leka. Men vad ska vi leka med? | `vov-pip` |
| 19 | Kritan ritar en lång, smal kontur bredvid leoparden, sedan en liten kvist och ett löv som detaljstreck. **Gisspaus 3 s** | Kritan ritar något långt och smalt. Vad blir det? | `krita-ritar` |
| 20 | Pinnen fylls i och landar i leopardens tass | En pinne! Varsågod, leoparden. | `glitter`, `pop` |
| 21 | Närbild, leoparden nickar | Tack, kritan! | `spinn-gullig-2b` |
| 22 | Ansats, kast, hunden springer och hämtar | Kasta! … Hämta! *(två rop, fix 13)* | `swoosh`, `vov-ja` |
| 23 | Samma igen, lite längre kast *(rad 22:s tagning)* | Kasta! … Hämta! | `swoosh`, `vov-ja` |
| 24 | Tredje kastet: pinnen i tråget, plask. **Paus 1,2 s.** Hunden doppar nosen, kommer upp med pinnen, skakar sig, droppar på leoparden. Leoparden stora ögon, fniss | Oj! Nu blev leoparden blöt! | `plask`, `vov-fniss`, `spinn-fniss` |
| 25 | Hunden lägger pinnen vid leopardens fötter. Leoparden och hunden går ut till höger tillsammans, bladet vänds | Kom, hunden! Vi går till stallet. | `vov-gullig`, `prassel-tyg` |
| **Uppslag 4** | | | |
| 26 | Halvbild mot stallets stängda dörrar, stilla. *Gnägg* två gånger med krumelurer | Hör du? *(rad 10:s tagning)* | `gnagg` × 2 |
| 27 | Samma, stilla. **Gisspaus 3 s** | Vem bor i stallet? | – |
| 28 | Övre halvdörren slås upp, hästen tittar ut, kliver ut i hagen och nickar | En häst! Hej, hästen! | `gnagg`, `trav` |
| 29 | *I-a* bakom den andra dörren. Dörren öppnas på glänt, åsnans öron syns | Oj! Där är åsnan! | `i-a` |
| 30 | Åsnan skakar på huvudet, *i-a* surt, backar in. Öronen kvar i springan | Vill åsnan inte komma ut? | `i-a` surt |
| 31 | Hunden går till dörren, viftar och skäller glatt två gånger. Öronen reser sig, åsnan kliver ut och nickar **först** | Hunden hjälpte till! Hej, åsnan! | `vov-ja` × 2, `i-a` glatt |
| 32 | Hästen tittar ut över hagen och skrapar med hoven | Vill du springa, hästen? | `gnagg` |
| 33 | Hästen nickar, ansats, travar ett varv runt hagen, kameran glider ut, åsnan och hunden efter. Leoparden klappar i händerna vid staketet | Klippeti-klopp, klippeti-klopp! | `trav`, `spinn-fniss` |
| 34 | Katten och kattungarna går in längs staketet och sätter sig **först** | Titta, katten och kattungarna kom också! | `mjau-gullig`, `pip-mjau` |
| 35 | Helbild: alla djuren i hagen, solen, stallet | Vad kul det var att hälsa på djuren! *(fix 13)* | – |
| 36 ✱ | Halvbild: leoparden gäspar vid staketet. *Pausen:* nick, spinn | Vad sa du, leoparden? Ska du vila i höet nu? | `spinn-gullig-5b` |
| 37 | Leoparden går till höstacken och lägger sig på sidan | Ja, vad skönt! | `prassel-ho`, `spinn` |
| 38 | Kameran glider ut till hela uppslaget | Det får vi göra om snart. Men nu är det dags att säga hej då. *(fix 13)* | – |
| 39 | Stallet, hästskon glimtar | Hej då, stallet! | `glimt` |
| 40 | Hästen och åsnan, var sin nick | Hej då, hästen! Hej då, åsnan! | `gnagg`, `i-a` |
| 41 | Hunden viftar | Hej då, hunden! | `vov-hejda` |
| 42 | Katten och kattungarna, var sin nick | Hej då, katten! Hej då, kattungarna! | `mjau-gullig`, `pip-mjau` |
| 43 | Halvbild, leoparden sätter sig upp i höet och vinkar | Och hej då, leoparden! Vi ses! | `spinn-gullig-7` |
| 44 | 075:s slut: korten fälls ner, pärmen slås igen, kameran sänks till bordet, leoparden skuttar in framför boken, vinkar, kritirisen (`UT_T`) | – | `prassel-tyg`, `landa-mjuk`, musik E |

## Gissa, lära, lugnt

- **Gissa:** fyra gisspauser på 3 s: stallet (*"ett hus"*), ladugården (*pip-mjau*), pinnen (*"något långt och smalt"*) och stallet på ljudet (*gnägg*). Hunden och åsnan gissas inte: hunden tittar ut ur kojan direkt efter sitt *vov*, och åsnans *i-a* kommer direkt efter hästen.
- **Lära, en gång var:** vad katten, hunden, hästen och åsnan säger (10–31), att kattungar är kattens ungar (13–14), räkna till tre (14, filmens enda räkning), var djuren bor: katten i ladugården, hunden i hundkojan, hästen och åsnan i stallet (10–29), långt och smalt (19).
- **Lugnt:** `GLES` 1,1 s. Djuren rör sig bara när de låter, kommer fram och leker. Hästen travar lugnt, inget galopperar.
- **Visa, vänta, säg:** hunden skäller före *"En hund!"*, puttar före *"vill leka"*, kattungen tumlar ut före *"En kattunge!"*, åsnan kliver ut före *"Hunden hjälpte till!"*, katterna sitter före *"kom också!"*. Pausen efter plasket (24) och efter den första kattungen (13).
- **Upprepning:** *"Kasta … hämta!"* tre gånger, och tredje gången bryts mönstret i tråget. *"Hör du?"* och *"Vem bor i …?"* två gånger.
- **Kompisar hjälper:** hunden lockar ut åsnan.

## Malins repliker att klistra in (ElevenLabs)

Malin – Professional Swedish Narration, **Eleven v4** (`eleven_v4`, språk sv), stability 0,5, similarity 0,75. Ett block, en tagning (`rost.txt`, `verktyg/eleven-tagning.py`). 48 repliker; *"Kasta … hämta!"* (26) används vid alla tre kasten, *"Hör du?"* (11) också vid stallet.

**Ändrat efter 075:s lärdomar (Sanna 2026-12-08, tagning 2):** introt som 075 fix 5 (*"En bok!"*, *"Titta, en bondgård!"* när uppslaget står uppe); Malin säger vad som finns på varje nytt uppslag (10, 19, 30); djurets ljud före *"Hör du?"*; Malin frågar hunden (21) och hunden svarar innan *"Men vi har inget att leka med."* (22); *"Åh, vad söta!"* efter kattungarna (16); *"En gång till!"* före andra kastet (27); *"Titta, alla djuren!"* (39), djuren hoppar ett i taget med sitt ljud, före sommardagen.

```
01-en-bok  [warm] En bok!
02-titta-en-bondgard  [happy] Titta, en bondgård!
03-alldeles-tomt  [curious] Men här är det alldeles tomt.
04-kritan-ritar-hus  [warm] Titta, kritan ritar ett hus.
05-vad-blir-det  [curious] Vad blir det nu?
06-ett-stall  [happy] Ett stall!
07-hej-leoparden  [happy] Titta, där är leoparden! Hej, leoparden! Hej, hej!
08-halsa-pa-djuren  [curious] Ska du hälsa på djuren, leoparden?
09-kom-vi-halsar  [happy] Kom, vi går och hälsar!
10-stor-ladugard  [happy] Titta, en stor ladugård!
11-hor-du  [curious] Hör du?
12-vem-bor-i-ladugarden  [curious] Vem bor i ladugården?
13-hej-katten  [happy] En katt! Hej, katten!
14-en-kattunge  [surprised] Oj! En kattunge!
15-tre-kattungar  [happy] En, två, tre kattungar!
16-vad-sota  [warm] Åh, vad söta!
17-leka-med-svansen  [playful] Kattungarna vill leka med svansen!
18-nasta-djur  [happy] Kom, vi går till nästa djur!
19-en-hundkoja  [happy] Titta, en hundkoja!
20-hej-hunden  [happy] En hund! Hej, hunden!
21-vill-du-leka  [curious] Vill du leka, hunden?
83-vad-ska-vi-leka-med  [curious] Men vad ska vi leka med?
23-langt-och-smalt  [curious] Kritan ritar något långt och smalt. Vad blir det?
24-en-pinne  [happy] En pinne! Varsågod, leoparden.
25-tack-kritan  [happy] Tack, kritan!
26-kasta-hamta  [playful] Kasta … hämta!
27-en-gang-till  [playful] En gång till!
28-leoparden-blot  [surprised] Oj! Nu blev leoparden blöt!
29-till-stallet  [happy] Kom, hunden! Vi går till stallet.
30-stor-hage  [happy] Titta, en stor hage!
31-vem-bor-i-stallet  [curious] Vem bor i stallet?
32-hej-hasten  [happy] En häst! Hej, hästen!
33-dar-ar-asnan  [surprised] Oj! Där är åsnan!
34-asnan-komma-ut  [curious] Vill åsnan inte komma ut?
35-hunden-hjalpte  [happy] Hunden hjälpte till! Hej, åsnan!
36-vill-du-springa  [curious] Vill du springa, hästen?
37-klippeti-klopp  [playful] Klippeti-klopp, klippeti-klopp!
38-katterna-kom  [happy] Titta, katten och kattungarna kom också!
39-alla-djuren  [happy] Titta, alla djuren!
40-harlig-sommardag  [warm] Åh, vilken härlig sommardag!
41-vila-i-hoet  [curious] Vad sa du, leoparden? Ska du vila i höet nu?
42-ja-vad-skont  [happy] Ja, vad skönt!
43-da-sager-vi-hej-da  [warm] Då säger vi hej då.
44-hej-da-stallet  [warm] Hej då, stallet!
45-hej-da-hasten-asnan  [warm] Hej då, hästen! Hej då, åsnan!
46-hej-da-hunden  [warm] Hej då, hunden!
47-hej-da-katterna  [warm] Hej då, katten! Hej då, kattungarna!
48-hej-da-leoparden  [happy] Och hej då, leoparden! Vi ses!
```

## Nya saker (grind 2)

| Sak | Hur | Finns? |
|---|---|---|
| **Katten** | runt recept, dockark i Flow, `assets/rekvisita/katt-fyra/` | **ny** (ersätter `katt-orange` här) |
| **Kattungarna** | runt recept, ett ark med tre ungar i tre färger, `assets/rekvisita/kattunge-tre/` | **ny** |
| **Hunden** | runt recept, `assets/rekvisita/hund-fyra/` | **ny** (ersätter `hund-brun` här) |
| **Hästen** | runt recept, `assets/rekvisita/hast-fyra/` | **ny** (ersätter `hast-brun` här) |
| **Åsnan** | runt recept, `assets/rekvisita/asna-fyra/`, färgerna ur `karaktarer/asnan-ake.md` (gråbrun, gräddvit mule, långa öron med rosa insida) | **ny** |
| **Stallet** | ljusbrunt stall med två halvdörrar som öppnas (egna urklipp, övre och nedre), hästsko över dörren, i 075:s ladugårdsstil. Måste skilja sig från ladugården | ✅ tagning 3, [`rekvisita/stall`](../../rekvisita/stall.md) |
| **Hundkojan** | blå koja med rött tak och en rundad mörk öppning, hunden kliver ut bakom framkanten | ✅ tagning 1, [`rekvisita/hundkoja`](../../rekvisita/hundkoja.md) |
| **Kattluckan** | liten röd lucka med vit ram på ladugårdens dörr, svängs upp på ett gångjärn upptill; hålet bakom mörkt i kod | ✅ tagning 1, [`rekvisita/kattlucka`](../../rekvisita/kattlucka.md) |
| **Ladugården med större dörr** | slät nederdel så att kattluckan ryms (uppslag 1 och 2, i stället för 075:s) | ✅ tagning 1, [`rekvisita/ladugard-lucka`](../../rekvisita/ladugard-lucka.md) |
| Pinnen | `rekvisita/kvist` | finns |
| Tråget, halmbalen, höstacken, grinden, staketet, solrosorna | 075:s kort | finns |
| Vattnet i tråget, stänken, ljudkrumelurerna, siffrorna | kod och `klistermarke.js` | kod |

En session per djur, som minnet om det runda receptet säger: riggtest och jämförelse sida vid sida innan något läggs in.

## Ljud (grind 4)

Åsnans och kattungarnas ljud är nya (ElevenLabs SFX 2026-12-08; åsnan omgjord samma kväll till svenskt *i-a* utan ord, Sanna: *"dont have english i dont want to"*, *"en version innehåll ordet i dont want"*; `assets/ljud/effekter/i-a/` och `pip-mjau/`). Sanna lät Claude välja (*"Du väljer"*). Valet bygger på uppmätt tonhöjd och klarhet (`tonande`/autokorrelation): ren ton, rätt riktning på tonen, inget brus.

| Ljud | Fil | Var | Varför |
|---|---|---|---|
| Leoparden | `spinn-gullig`, `spinn-fniss` (finns) | | |
| Katten | `mjau-gullig` (finns) | 12, 16, 34 | |
| Kattungarna, *pip-mjau* | `pip-mjau-2` bakom luckan, `pip-mjau-1`, `-3`, `-4` en per kattunge | 10, 13, 14, 34, 42 | högst (700–900 Hz) och nästan helt tonande; samma familj, så de tre låter som syskon |
| Hunden | `vov-hej`, `vov-pip`, `vov-ja`, `vov-fniss`, `vov-gullig`, `vov-hejda` (finns) | | |
| Hästen | `gnagg` (en riktig häst, finns), `trav` | 26, 28, 32, 40 | |
| Åsnan glad | `i-a-glad-4` (reserv `-1`) | 29, 31 | svenskt *i-a*, klarast med en hög topp i mitten |
| Åsnan sur | `i-a-sur-1` (reserv `-4`) | 30 | närmast *i-a* (whisper hör *"Eegah!"*), klar ton |
| Åsnan nyfiken | `i-a-nyfiken-1` | när öronen syns i springan (29) | klarast, stiger lite på slutet |
| Åsnan hej då | `i-a-hejda-1` (reserv `-4`) | 40 | två långa stavelser, lugn och lite fallande |
| Pinnen | `swoosh`, `plask` (finns) | 22–24 | |

Två riktiga åsnor från Openverse (CC0) ligger i `produktion/ljud-original/effekter/i-a/` om de tecknade låter fel. Kattens `mjau-gullig` en kvint upp är andra valet för kattungarna (8 och 2 var klarast).

## Längd, uppskattad

41 repliker (ca 85 s röst) + luft 1,1 s × 44 rader (48 s) + fyra gisspauser (12 s) + två ljud före frågorna (ca 4 s) + rörelser, leken, travet och reaktionerna (ca 70 s) + tre sidvändningar (ca 6 s) + öppning och stängning (ca 15 s) ≈ **4:00**, före prenumerera-kortet och outrot. 075 växte från 3:40 i planen till 6:25 genom feedbacken, så korta hellre väntan där inget händer än reaktionerna.

## Regelkoll

- [x] En riggad figur (låst, bara riggens poser), en plats (bondgården, fyra uppslag som i 075)
- [x] Två kritteckningar, båda saker, aldrig en figur. Stallet är både det som saknas och siluetten
- [x] Inga djurnamn i repliker eller filnamn: katten, kattungarna, hunden, hästen, åsnan, leoparden
- [x] Alla 41 repliker har v4-tagg, ingen `[excited]`, `[softly]` eller `[gently]`
- [x] Aldrig *"Vad kan det vara?"*, *"Vad säger man?"*, *"Ska vi säga tack?"*. *"Varsågod"* och *"Tack, kritan!"* direkt
- [x] Inget gömt: ladugården, hundkojan och stallet står synliga, barnet gissar vem som låter
- [x] Fras tre gånger: *"Kasta … hämta!"*, och tredje gången blir en överraskning
- [x] Räkning invävd, en gång (tre kattungar), avslutas med antalet
- [x] Hej då i receptets ordning (2026-12-02), en bild per sak
- [x] Problemet löses av en kompis (hunden och åsnan)
- [x] Sovande/vilande figur ligger ner (leoparden i höet)
- [x] Raka armar i ett stycke, ingen spegling, ingen snurr
- [ ] **Avsteg: fem nya statister** (katten, kattungarna, hunden, hästen, åsnan). `format/regler.md` tillåter högst två. Sanna har bett om nya djur på fyra ben (2026-12-08), men det är fem riggar att göra före animatiken

## Öppet (förslag i parentes)

1. **Stallets färg:** rött som ladugården eller ljusbrunt trä. (Ljusbrunt, så att barnet ser att det är ett annat hus än ladugården.)
2. **Fem nya djur eller färre:** åsnan kunde strykas (hunden hjälper då hästen ut i stället), då blir det fyra. (Behåll åsnan, den sura *i-a* och hunden som hjälper är filmens lilla problem.)
3. **Hundkojan:** en gissning till (*"Vem bor i hundkojan?"*) ger fem gisspauser och avslöjar svaret i ordet. (Ingen gissning, hunden tittar ut direkt.)
4. **Kattungarna i 077:** samma tre ungar dricker mjölk i nästa bok, så de görs en gång här.


## Fix 7 (Sanna 2026-12-09, feedback på 6b)
- 0:28 "hälsa på" ny tagning (fix 7, tagning 2; alternativet "Ska du säga hej till djuren" ligger i röstbanken som 08b); kameran åker rakt in i stället för i sidled, så att leoparden inte ser ut att glida.
- 0:42 *lada* i stället för ladugård (rad 10 och 12, nya repliker).
- 0:46 nytt kattungemjau ur ElevenLabs SFX (`assets/ljud/effekter/kattunge-mjau/`, prompter i `produktion/ljud-original/effekter/kattunge-mjau/`), i rad 10, 13 och räkningen.
- 1:11 kattungen sitter lägre på svansen.
- 1:27 hunden skäller två gånger inne i kojan, tittar ut, skäller, kommer ut sedan; en röd vattenskål vid kojan.
- 1:34 bara skall (vov-ja-4 i stället för vov-pip).
- 1:44 hunden nosar i gräset och flämtar sedan med tungan ute (rad 20–22).
- 2:05–2:07 en liten damm i stället för tråget; pinnen flyter, ringar på vattnet, hunden står på stranden.
- 2:15 inga djur syns utanför boken (katterna väntade till vänster om boken under sidvändningen).
- 2:19 figurerna går in långsammare (ING 2,2 → 3,2 s). 2:37 hästen går ut långsammare (0,8 → 1,7 s).
- 2:42 åsnan: dörren vickar, *"Vem är det?"*, paus, sedan öppnas dörren.
- 2:51 hunden 0,145, åsnan 0,3, hästen 0,42.
- 3:02 inget "Klippeti-klopp" (varvet är kvar).
- 3:08 ny rad 34m: leoparden tar morötter ur en korg och matar hästen och åsnan (*"Titta, en korg med morötter!"*, *"Varsågod, hästen!"*, *"Varsågod, åsnan!"*, *"Mums, vad gott!"*).
- 3:14 räkningen: *"Ska vi räkna djuren?"*, alla sju djuren hoppar på sitt tal med en siffra (1–7), *"Sju djur!"*. Siffran 6 är ny i `verktyg/klistermarke.js`.

## Fix 9 (Sanna 2026-12-09, feedback på fix 8)
- 0:31 hästen bor i stallet som kritan ritar: stallet på uppslag 1 är lika stort som i hagen (0,75) med samma dörrar. Gnägg, *"Hör du?"*, *"Vem bor i stallet?"*, hästen tittar ut och går till korgen, *"Titta, en korg med morötter!"*, *"Varsågod, hästen!"*, *"Mums, vad gott!"*, sedan ny replik 59 *"Ska du hälsa på fler djur, leoparden?"* (ersätter 08). Leoparden vinkar till hästen och går.
- 0:57 mjau-gullig-1 sa *"Hey, Meow!"* (whisper): bytt mot mjau-gullig-6 överallt.
- 1:09 kattungarnas svans sitter 60 px lägre på ryggen (bara i 076).
- 1:20 svansleken (replik 17) borttagen. Nya rader 15a–15d: *"Kattungarna säger mjau!"* (en i taget), *"En brun, en grå och en svart."* (var och en skuttar på sin färg), den svarta smyger bakom höbalen (flyttad till x 0,2), *"Oj! Var är den svarta kattungen?"*, *"Kan du hitta den?"*, gisspaus med svansspetsen som ledtråd, *"Tittut! Där är den!"*
- Uppslag 4: *"Hör du?"* med i-a, bara åsnan i stallet. Hästen springer inte längre ut och in; den travar in från höger till höstacken (*"Klippeti-klopp, klippeti-klopp!"*, ny replik 60 *"Titta, hästen kom också!"*), så att ingen korsar någon.
- Repliker 59–65 i `ljud/fix9/` (tagning 2), normaliserade till −18,5 LUFS. Utgått: 08, 17, 36, 58.

## Fix 10 (Sanna 2026-12-09, feedback på fix 9)
- 0:15 rad 04 säger *"Titta, kritan ritar något."* (ny replik 66) i stället för *"… ritar ett hus"*, så att stallet inte avslöjas före gissningen.
- 0:19 staketet på uppslag 1 flyttat åt vänster (x −1,17 och −0,95), det slutar före stallets vänstra kant (−0,80) i stället för att gå in i det.
- 0:23 korgen: fem morötter i en solfjäder, nere i korgen ända till främre kanten (förut klipptes de vid den bakre kanten och såg ut att stå på kanten).
- 0:25 leoparden bär korgen i vänster tass när hon går (in på uppslag 1 och mellan alla uppslag), ställer ner den bredvid sig när hon kommit fram och tar upp den innan hon går; hon vinkar med höger. På uppslag 3 behåller hon korgen i vänster tass (pinnen tar och kastar hon med höger), så att den aldrig står framför hunden.
- 0:42 ny rad 08 efter *"Hej, leoparden!"*: *"Ska du hälsa på djuren, leoparden?"* (08), hon nickar och spinner, *"Ja, vad kul!"* (ny replik 67) och skuttar till.
- 1:06 ny rad 28s efter matningen: *"Vad säger hästen?"* (68), paus, hästen lyfter huvudet och gnäggar, *"Ja, den gnäggar!"* (69).
- 2:05 tittut: rad 15c är en närbild på leoparden som klappar i händerna och fnissar medan den svarta kattungen smyger till höbalen utanför bild, sedan *"Oj! Vart tog den svarta kattungen vägen?"* (70) och *"Den har gömt sig. Den är borta!"* (71). Rad 15e zoomar ut till höbalen, *"Kan du hitta den?"*, gisspaus med svansspetsen, sedan tittut som förut. Utgått: 63.
- 4:15 kattungen som sätter sig: baken ner på marken, kroppen upprätt (32°), frambenen in under bröstet, bakbenen vikta under baken.
- Repliker 66–71 i `ljud/fix10/` (tagning 1, Eleven v4), normaliserade till −18,5 LUFS. Filmen blir ca 5:15 före prenumerera-kortet.

## Fix 11 (Sanna 2026-12-09, feedback på fix 10)
- 0:06 en liten fjäril i krita (gul, rosa prickar, vit kant) fladdrar på uppslag 1 från korten fälls upp tills leoparden har kommit in: in från vänster, till den tomma platsen, lågt över gräset till vänster medan kritan ritar (inte i teckningen), över leopardens hatt och ut till höger. Ritad i kod (`fjaril()` i `boken.js`).
- 0:13 *"Men här är det alldeles tomt."* (03) borttagen; rad 03 är bara glidet till den tomma platsen (1,8 s).
- 0:26 leoparden går med längre steg (ca 3 steg/s, förut 8, så att hon trippade och såg ut att glida) och korgen gungar en gång per stegpar.
- 0:51 hästen går först åt höger längs väggen tills bakdelen är i dörrhålet, och kliver sedan fram till korgen, så att inget av den syns genom väggen. Leoparden och korgen på uppslag 1 står 0,12 längre åt höger (`LEO1` x 0,1), så att hästen inte behöver backa till moroten. Vyerna `hast1` och `mata1` följer med.
- 0:58 morötterna syns nere i korgen: klippet för korgens framsida använde den bakre bågen, så korgen täckte hela öppningen och bara blasten syntes bakom kanten.
- 2:18 på *"Den har gömt sig. Den är borta!"* glider kameran ut från närbilden (vyn `saknas`) så att man ser katten och två kattungar utan den svarta. Under tiden sitter den orange kattungen, och katten andas lugnt och går några steg.
- 4:33 den sittande kattungens svans pekar upp längs ryggen i stället för ner under kanten där den klipptes.
- 4:44 räkningen går från vänster till höger: katten, de tre kattungarna, hunden, åsnan och hästen (`RAKNA_ORDNING`).
- Mammakattens mjau lät argt: `mjau-gullig-6` är bytt mot `mjau-trill-1` (hälsningarna, räkningen) och `mjau-gullig-3` mot `mjau-ooo-1` (vad söta).
- Animationsförslagen i `film/animation-forslag-fix10.md` (pinnen, katternas och hundens vägar, åsnan i dörren, öronen, vyerna) kom in i koden efter fix 10:s rendering och syns först i den här.

## Fix 12 (QA 2026-12-09, Sanna "fix top 7" och "fix all your recommendations")
Tider i förhandsvisning 11 → 12. Allt i `scener/boken/boken.js` och `storyboard/rader.mjs` (inga ändringar i `karaktarer/`).

**De sju**
- 3:20 dammen (rad 24): pinnen landar inne i dammen (P3 0,08 längre åt vänster, så att hunden vid stranden går fri från korgen), lägre båge så att den stannar i bild; kameran `trag` (dammen och hunden hela), `damm` för plasket, och i stället för närbilden `naraBlot` en tvåbild `blot` med leoparden blöt och hunden hela. Större plask, fler ringar, stora droppar när hunden skakar sig. Hundens väg framför hennes fötter till dammen är kvar (fix 8).
- 2:17 tittut (15e/15d): kattungen reser sig bakom balen (öronspetsar och svans som viftar syns över balen, `LYFT_GOM` 0,065), vyn `gomma` längre bort med smal vinkel så att ledtråden och platsen för tittut är i bild; kattungen hoppar fram framför balens vänstra hörn, mitt i bild, och glittrar till på "Tittut!". Katten går bara ett par steg i 15c.
- Den första kattungen är brun överallt (förut orange som katten).
- "Hör du?" (08h, 10, 26): dörren/luckan skakar till på varje ljud, ljudkrumelurerna stiger ur dörren själv, leoparden vänder sig mot dörren och lyssnar. **Avsteg från `format/kritans-bok.md` ("Inget rör sig … under Hör du?"):** nu rör sig dörren och leoparden; bakgrundslivet (fjärilen, höstråna, svajet) tonas bort under blocken. Regeln behöver uppdateras om Sanna godkänner.
- Hästen och katten tittar ut 1–1,5 s (blink, öronryck, ljud) innan de kliver ut.
- Ny replik 72 *"Vem mer bor i stallet?"* (rad 27) i stället för samma *"Vem bor i stallet?"* två gånger (tagning 2 i `ljud/fix12`).
- 4:44 räkningen (39b): kameran stannar vid varje djur från strax före skuttet till strax efter (siffran syns) och glider lugnt emellan; klistermärkena är större. Den andra sessionens ändring av `U.VY.alla` gäller bara helbilden före och efter.

**Utsnitt**
- 0:52–1:17 hästen och leoparden: kameran glider in till `mataNara` vid tuggorna (28m) och ut till `mata1` igen i början av 28s, så att hästen är hel på "Vad säger hästen?"; 08n står kvar i `mata1` med en liten push (halvbilden `halv1` skar hästens ansikte).
- 1:39–2:07: närbilden `kattungarNara` på de tre kattungarna i 15a och 15b (den bruna står 0,04 längre åt höger).
- 2:45 `hund` vidare: leoparden, hatten, korgen och hunden hela; 3:05 `nara3` tätt på ansiktet och pinnen; 18 → 19 glider nu (1,2 s) ut till den nya `pinne`.
- 3:16 andra pinnen landar längre in (P2), och när hunden tar pinnen klipper kameran till närbilden `hamta1`/`hamta2` som glider tillbaka till `hund`.
- 3:52 `asna` lyft och närmare, åsnan mitt i bild.
- 4:27 rad 34 klipp i stället för det snabba glidet.
- Hej då: `hej-katter` (rad 34 och 42) bara katterna, alla fyra hela; `hej-stall` stallets övre del; `hej-hund` nära på hunden; `leo4` leoparden mellan åsnan och hästen, alla tre hela. Hundens plats på slutet (`P4.HM`) är 0,08 längre åt höger, fri från kattungarna.

**Animation**
- Svansen stod i en kommentar sedan fix 11, så ingen stillastående svans rörde sig. Nu: svansen ±9°, huvudet vrids och sänks lite, två öronryck i olika takt, vikten flyttas. När ett djur kommit fram gungar det till, tittar upp och rycker på svansen och ett öra.
- Djuren tittar på leoparden (ögonen), hunden på kritan när den ritar pinnen och på åsnan när den kommer ut, åsnan på hunden, kattungarna på den som mjauar, och alla på barnet under räkningen och hej då. Hunden lutar huvudet, spetsar öronen och viftar medan kritan ritar, och blir glad när pinnen fylls i.
- Leoparden: armarna vilar lägre (−22°) och hon vänder sig lite (riktningsposen och lutningen) mot det hon har att göra med; vinkningen är lika hög som förut.
- Moroten: syns från att tassen når ner i korgen, ligger bakom tassen med spetsen åt vänster (förut 40 px ovanför tassen).
- Pinnen: kritan ritar den på fri mark till höger om hunden (kritan går aldrig över något djur), större i bild; leoparden sträcker fram tassen och tar emot den. Vid fötterna går tassen ner (0,4 s), tar tag och lyfts med pinnen; pinnen ligger bakom tassen. Kasten har en ansats (armen ner och in, hon lutar bakåt) och ett snabbt kast upp och ut.
- Kattungarna 2 och 3 tumlar ut en i taget (den tredje när den andra har landat); rad 14 börjar räkna 0,4 s senare.
- Vägar: på uppslag 2 backar leoparden bakom balen och går ut längs ladans vägg, bakom katterna. På uppslag 3 travar hunden efter henne, till vänster om henne. På uppslag 4 följer hunden med leoparden in och stannar mitt på sidan (`P4.H0`, i bild, utanför stallbilderna under "Hör du?"), travar till åsnans dörr i rad 31 och står längre från dörren (`P4.HD`), fri från åsnans ben; `asna` står lite längre bort så att hunden är hel.
- Kvar som förut: pinnen ligger kvar i gräset på uppslag 3. Hästen travar in från höger utanför boken, som alla djur kommer in på uppslagen (fix 7: inga djur syns utanför boken när de inte är på väg in).

**Liv på uppslagen**
- Molnen driver långsamt, träden, solrosorna och buskarna svajar lugnt, en fjäril i egen färg på varje uppslag (fladdrar kring en plats bakom djuren, i bild i uppslagets vida bilder), glitter på dammen, höstrån som lossnar vid balen och höstacken. Allt tonas bort under "Hör du?"-blocken och gisspausen vid balen.
- Glitter på "Tittut!" och när åsnan kommer ut.

## Fix 13 (Sanna 2026-12-09, feedback på förhandsvisning 12)
Tider i förhandsvisning 12. Allt i `scener/boken/boken.js` och `storyboard/rader.mjs`.

- 0:11 fjärilen: fladdrar in från vänster till den tomma platsen (kameran följer efter), och när kritan kommer flyger den till staketet och sätter sig, liten och stilla med vingar som öppnas och stängs långsamt. Borta vid klippet till leoparden (rad 08).
- 0:31, 1:24, 1:41, 2:35, 4:51: fjärilarna på varje uppslag (fix 12) är borta. Kvar av livet: trädens svaj, molnen, glittret på dammen, höstråna.
- 1:12 hästens svans: 45 px in mot kroppen (`SVANS_IN` i scenen, riggens filer orörda), så att taglet börjar vid länden. Förut stack den ljusa roten ut som en pinne.
- 1:16 klippet: kameran glider ut (1,5 s) från hästen och leoparden till uppslaget i stället för att klippa rakt bakåt. Leoparden går ut i lugnare fart (den nya repliken är längre).
- 1:19 ny replik 73 *"Ja! Kom, vi går och hälsar på fler djur!"* (09 utgår).
- 3:08 `nara3` (*"Tack, kritan!"*): leoparden nästan hel med pinnen, korgen och hundens ansikte hela. Förut var ansiktet kapat vid munnen.
- 3:17 *"Kasta!"* (74) och *"Hämta!"* (75) är två rop med ca 0,7 s luft emellan (`ROP`); *"Hämta!"* kommer när pinnen landar. Vid dammen 0,2 s tidigare, så att ropet är klart före plasket. 26 utgår.
- 4:46 räkningen: kortare stopp vid varje djur (0,24 s, förut 0,55), längre och mjukare glid emellan, och de små djuren lite vidare så att bilden ändrar storlek mindre.
- 4:57 nytt slut: 76 *"Vad kul det var att hälsa på djuren!"*, 77 *"Det får vi göra om snart. Men nu är det dags att säga hej då."*, och hela hej då-blocket i samma tagning (78–82 ersätter 44–48). 40 och 43 utgår.
- Slutet (rad 35 och 38, 8,5 s) står kvar i räkningens helbild `alla`, där alla sju djuren är hela. Vyn `uppslag` skar katten i vänsterkanten, och med de längre replikerna hade den legat kvar i 8 s.
- Repliker 73–82 i `ljud/fix13/` (tagning 2, Eleven v4), normaliserade till −18,5 LUFS. *"Kasta!"* och *"Hämta!"* delade för hand vid tystnaderna (verktyget klippte mitt i *"Kasta"*).

```
73-ja-kom-fler-djur  [happy] Ja! Kom, vi går och hälsar på fler djur!
74-kasta  [playful] Kasta!
75-hamta  [playful] Hämta!
76-vad-kul-halsa  [warm] Vad kul det var att hälsa på djuren!
77-dags-att-saga-hej-da  [warm] Det får vi göra om snart. Men nu är det dags att säga hej då.
78-hej-da-stallet  [warm] Hej då, stallet!
79-hej-da-hasten-asnan  [warm] Hej då, hästen! Hej då, åsnan!
80-hej-da-hunden  [warm] Hej då, hunden!
81-hej-da-katterna  [warm] Hej då, katten! Hej då, kattungarna!
82-hej-da-leoparden  [happy] Och hej då, leoparden! Vi ses!
```
