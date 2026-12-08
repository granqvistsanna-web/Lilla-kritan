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
| 3 · Röst | – | Malin, Eleven v4, en tagning ur blocket nedan |
| 4 · Ljud | – | åsnans *i-a* (Openverse först), kattungarnas pip-mjau |
| 5 · Animatik | – | |
| 6 · Förhandsvisning | – | |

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
| 09 | Leoparden går ut till höger, bladet vänds | Kom, vi går och hälsar! | `prassel-tyg` |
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
| 18 | Hunden tittar sig omkring, puttar leoparden med nosen, ett litet pip **före** repliken | Hunden vill leka. Men hunden har inget att leka med. | `vov-pip` |
| 19 | Kritan ritar en lång, smal kontur bredvid leoparden, sedan en liten kvist och ett löv som detaljstreck. **Gisspaus 3 s** | Kritan ritar något långt och smalt. Vad blir det? | `krita-ritar` |
| 20 | Pinnen fylls i och landar i leopardens tass | En pinne! Varsågod, leoparden. | `glitter`, `pop` |
| 21 | Närbild, leoparden nickar | Tack, kritan! | `spinn-gullig-2b` |
| 22 | Ansats, kast, hunden springer och hämtar | Kasta … hämta! | `swoosh`, `vov-ja` |
| 23 | Samma igen, lite längre kast *(rad 22:s tagning)* | Kasta … hämta! | `swoosh`, `vov-ja` |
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
| 35 | Helbild: alla djuren i hagen, solen, stallet | Åh, vilken härlig sommardag! | – |
| 36 ✱ | Halvbild: leoparden gäspar vid staketet. *Pausen:* nick, spinn | Vad sa du, leoparden? Ska du vila i höet nu? | `spinn-gullig-5b` |
| 37 | Leoparden går till höstacken och lägger sig på sidan | Ja, vad skönt! | `prassel-ho`, `spinn` |
| 38 | Kameran glider ut till hela uppslaget | Då säger vi hej då. | – |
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

Malin – Professional Swedish Narration, **Eleven v4** (`eleven_v4`, språk sv), stability 0,5, similarity 0,75. Ett block, en tagning. 41 repliker (rad 23 återanvänder rad 22:s *"Kasta … hämta!"*, rad 26 rad 10:s *"Hör du?"*). Hej då-raderna (35–43) följer receptet från 2026-12-02.

```
[warm] Titta! En bok.
[happy] Oj, en bondgård!
[curious] Men här är det alldeles tomt.
[warm] Titta, kritan ritar ett hus.
[curious] Vad blir det nu?
[happy] Ett stall!
[happy] Titta, där är leoparden! Hej, leoparden! Hej, hej!
[curious] Ska du hälsa på djuren, leoparden?
[happy] Kom, vi går och hälsar!
[curious] Hör du?
[curious] Vem bor i ladugården?
[happy] En katt! Hej, katten!
[surprised] Oj! En kattunge!
[happy] En, två, tre kattungar!
[playful] Kattungarna vill leka med svansen!
[happy] Kom, vi går till nästa djur!
[happy] En hund! Hej, hunden!
[curious] Hunden vill leka. Men hunden har inget att leka med.
[curious] Kritan ritar något långt och smalt. Vad blir det?
[happy] En pinne! Varsågod, leoparden.
[happy] Tack, kritan!
[playful] Kasta … hämta!
[surprised] Oj! Nu blev leoparden blöt!
[happy] Kom, hunden! Vi går till stallet.
[curious] Vem bor i stallet?
[happy] En häst! Hej, hästen!
[surprised] Oj! Där är åsnan!
[curious] Vill åsnan inte komma ut?
[happy] Hunden hjälpte till! Hej, åsnan!
[curious] Vill du springa, hästen?
[playful] Klippeti-klopp, klippeti-klopp!
[happy] Titta, katten och kattungarna kom också!
[warm] Åh, vilken härlig sommardag!
[curious] Vad sa du, leoparden? Ska du vila i höet nu?
[happy] Ja, vad skönt!
[warm] Då säger vi hej då.
[warm] Hej då, stallet!
[warm] Hej då, hästen! Hej då, åsnan!
[warm] Hej då, hunden!
[warm] Hej då, katten! Hej då, kattungarna!
[happy] Och hej då, leoparden! Vi ses!
```

**Lyssna extra på:** *"Kasta … hämta!"* (pausen mellan orden ska vara tydlig), *"Klippeti-klopp"* (ska låta som hovar), *"kattungarna"*.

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

| Ljud | Var |
|---|---|
| Leoparden | `spinn-gullig`, `spinn-fniss` (finns) |
| Katten | `mjau-gullig` (finns) |
| Kattungarna, *pip-mjau* | **nytt:** prova först `mjau-gullig` en kvint upp och kortare; annars Openverse |
| Hunden | `vov-hej`, `vov-pip`, `vov-ja`, `vov-fniss`, `vov-gullig`, `vov-hejda` (finns) |
| Hästen | `gnagg` (en riktig häst, finns) och `trav`. `gnagg-gullig` är zebrans och används inte; om `gnagg` låter för vuxet görs ett mjukare gnägg (ElevenLabs SFX, fråga först) |
| Åsnan, *i-a* | **nytt:** Openverse först (CC0/BY), en glad och en sur |
| Pinnen | `swoosh`, `plask` (finns) |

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
