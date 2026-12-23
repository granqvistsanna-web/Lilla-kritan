# QA ABC del 2 (T, U, V, W, X, Y, Z), 2026-12-23

## Rättat
Rättat på Sannas "Alla fel". Tabellerna längre ner är granskningen före rättningen.

| Film | Ny mtime | Fel | Vad som ändrats | Bild |
|---|---|---|---|---|
| W, `abc-w-recept-3.mp4` | 23/12 20:32:30 | Dubbla öron, trasiga ben och svans | Öronen, benen och svansen omklippta ur `wille-faceless.png`, med ny målad rot bakom kroppen. Hela scenen omrenderad. | `fix-ABC-w3-0m45.jpg` |
| W | samma | Prenumerera-kortet saknades | `satt-ihop.sh` körd. Längd 288,4 → 295,1 s (kortet). | `fix-ABC-w3-4m52.jpg` |
| W | samma | För svagt ljud | −24,1 → −15,1 LUFS, topp −2,1 dBFS | – |
| Z, `abc-z-recept-3.mp4` | 23/12 20:23:36 | Prenumerera-kortet saknades | `satt-ihop.sh` körd. Längd 267,1 → 273,8 s (kortet). | `fix-ABC-z3-4m31.jpg` |
| Z | samma | För svagt ljud | −22,1 → −15,3 LUFS, topp −2,0 dBFS | – |

**Kontrollerat:** `qa-film.sh` utan anmärkning på båda. Täta bilder (6/s) runt skarvarna och på wapitin när den landar, vinkar, skuttar och dansar. Riggen provad stående, gående, dansande, hoppande, ledsen och arg. Ljudet jämfört med filmerna före på 14–15 ställen: samma ljud i synk, så dagens bokstavsljud är kvar. `index.html` är inte ändrad. Upplösning och bildtakt som förut (960×540, 15 fps).

**Ändrade filer utanför filmmapparna:** `assets/karaktarer/wapitin-wille/premium/cut/` och `cut-tunn/`: `wille-ear-l/-r`, `wille-leg-l/-r`, `wille-tail`. Bara W använder dem. Originalen ligger i `premium/aldre/2026-12-23-fore-omklipp/`, skriptet i `premium/skript/klipp_wille.py`.
**Gamla filmer:** `aldre/…-fore-2026-12-23-qa.mp4` i båda mapparna. `satt-ihop.sh` skrev över de äldre `aldre/…-fore-prenumerera.mp4` från natten.

**Inte gjort:** `premium/cut-krita/` (nya stilen, används inte i W) har kvar de gamla trasiga delarna och behöver byggas om med `nystil-bygg.py wapitin-wille` innan wapitin används i den stilen. Hur ljudet låter är inte lyssnat på, och line boil i filmen går inte att mäta i 15 fps.

Alla sju filmerna är granskade. Ingen fil har ändrats under granskningen.

| Film | Omdöme |
|---|---|
| T | **klar efter småfix** |
| U | **klar efter småfix** |
| V | **klar efter småfix** |
| W | **behöver åtgärdas** (öronen, kortet, ljudnivån) |
| X | **klar efter småfix**, om Sanna godkänner taxen |
| Y | **behöver åtgärdas** (de öppna noterna är kvar) |
| Z | **behöver åtgärdas** (kortet, ljudnivån) |

**Granskat så här:** kopior av filmerna, kontaktark med 1 bild/s, täta bilder vid rörelser och kontakter, stillbilder på misstänkta ställen, varje replik utskriven med whisper mot manus. Jag kan inte höra, bara mäta.

**Gemensamma mätningar, alla sju utan anmärkning:**
- `krock.mjs`: inga krockar. Inga repliker överlappar.
- Svart bara vid irisen och allra sist, inga tysta partier över 3 s, inget tvärt avklippt tal vid klipp.
- Boil och kritkod i `index.html`: inga anmärkningar.
- Rösten ligger 11–14 dB över ljudet i pauserna (musik och effekter), ungefär lika i alla sju.
- Felsakerna är olika: groda, sol, badanka, vante, pensel, hink, såpbubbla.
- Längsta talpausen är 9,1 s (klossgömleken), utom i discot som enligt receptet har ca 18 s.

**`qa-film.sh` kördes inte som skript**, den kom aldrig fram i kön. Samma kontroller är körda direkt på filmerna: LUFS, svart, tyst, fryst och `qa-scen.py`. Svart och fryst mättes i 480 px bredd.
**Inte kontrollerat:** line boil i själva filmen, som bara går att mäta i 30 fps (filerna är förhandsvisningar i 960×540, 15 fps). Hur röster och bokstavsljud låter behöver lyssnas på.

## T (ABC-t3)
**Klar efter småfix.** Filen ändrad 23/12 14:12:57. Mätt: 286,8 s, −15,2 LUFS, topp −1,9 dBFS, stilla 0:51–0:54.
Åtgärdat: de nya noterna 2:53–2:57 ser rena ut.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 1:18, 3:44 | "Groda?" hördes av whisper som "Gerov på dag" och "Gerovda". Samma ljudfil båda gångerna. Behöver lyssnas på. | Ny tagning av `p-groda` om den låter otydlig. | fel om det stämmer | misstänkt |
| 1:42 | "Något att spela på, på Te, tack!" har två "på" i rad och är svår att uppfatta ("på TTAC"). | "Något man spelar på. På Te, tack!" | förbättring | misstänkt |
| 2:31–3:03 | Tuppens markskugga ligger till höger om fötterna. | Flytta skuggan in under fötterna. | finputs | sett |
| 2:58 | Tuppen hoppar baklänges åt höger, den tittar åt vänster. | Låt den hoppa på stället. | finputs | sett |
| 0:51–0:54 | Tvättbjörnen står helt stilla i 2,7 s. | En blinkning eller en svansrörelse. | finputs | mätt |
| 4:33 | "Hej då! Vi ses!" ligger bara ca 4 dB över ljudet runt omkring, mot 6–8 dB i U, V och Y. Behöver lyssnas på. | Sänk musiken lite där. | finputs | mätt |
| 2:59 | Tunn ljus vågrät skarv över tuppens hals och bröst, mellan två lager. | Längre överlapp mellan lagren. | finputs | sett |

## U (ABC-u3)
**Klar efter småfix.** Filen ändrad 23/12 14:12:39. Mätt: 272,5 s, −15,2 LUFS, topp −2,0 dBFS.
Åtgärdat: solens strålar växer fram av sig själva 1:07–1:09.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:42–1:46 | Bullarna är små och bleka och ser ut som ägg när Malin säger "Titta, bullar!". | Större bullar med tydligare snurra, eller en närbild på repliken. | förbättring | sett |
| 2:16–2:24 | Ugglan klipps av vänsterkanten (vinge och kropp) när kameran går åt höger. | Vidare utsnitt, eller ugglan längre in. | förbättring | sett |
| 2:39–2:45 | Ätandet är mycket litet i helbilden, och bullen svävar själv till munnen. | Närbild på ugglan och uttern. | förbättring | sett |
| 1:57 och 2:08 | Plåten glider i sidled över ugnens sidokant. | In och ut genom luckans öppning. | finputs | sett |
| 1:17 | Bokstavens undrande "U?" är 6,7 dB svagare än filmens övriga tal. Behöver lyssnas på. | Höj filen. | finputs | mätt |

## V (ABC-v3)
**Klar efter småfix.** Filen ändrad 23/12 11:04:26. Mätt: 269,2 s, −15,2 LUFS, topp −2,0 dBFS.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:50–2:06 | Den vissna grodden syns nästan inte i krukan, så det är oklart vad vattnet behövs till. | Större och tydligare grodd. | förbättring | sett |
| 0:56 | Luftpuffen är blek mot den ljusa väggen. | Mörkare kontur på puffen. | finputs | sett |
| 1:02–1:06 | Kritan hänger avklippt i övre högra hörnet under närbilden på valen. | Flytta ut kritan ur närbilden. | finputs | sett |
| 2:18–2:30 | Krukan klipps till vänster. | Flytta utsnittet lite. | finputs | sett |
| 2:42 | Krukan glider ut ur bild medan rankan tonas bort. | Låt båda försvinna på samma sätt. | finputs | sett |

## W (ABC-w3)
**Behöver åtgärdas.** Filen ändrad 23/12 14:21:42, alltså byggd om strax innan granskningen. Mätt: 288,4 s, −24,1 LUFS, topp −1,6 dBFS.
Öppna noten 0:18 (bokstaven ska säga v, v): manus och ljudlista har de nya tonerna. Hur de låter behöver lyssnas på.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| Hela filmen, t.ex. 0:45 | Wapitin ser ut att ha dubbla öron: en mörkare brun flik med vit linje sticker upp bakom varje öra. Samma sorts flik syns på benens utsida, och svansen är hackig. Referensbilden (`wille-faceless.png`) är hel. Felet finns redan i urklippen `wapitin-wille/premium/cut/`: öron, ben och svans. Filmen läser `cut-tunn/`, som jag inte har jämfört. Bild: [abc-2-ABC-w3-0m45.jpg](abc-2-ABC-w3-0m45.jpg) | Klipp om öron, ben och svans ur referensbilden, med roten i samma ton och utan att den går utanför örat. | **fel** | sett |
| 4:47 | Prenumerera-kortet saknas, filmen slutar i svart efter irisen. Kortet fanns i versionen före dagens ombygge (`aldre/…-fore-2026-12-23-ljudet.mp4`). Bild: [abc-2-ABC-w3-4m47.jpg](abc-2-ABC-w3-4m47.jpg) | Kör sista steget (kort och ljudnivå) igen. | **fel** | sett |
| Hela filmen | Ljudet är 9 dB svagare än i T, U, V, X och Y: −24,1 LUFS mot −15,2. Före ombygget låg W på −15,1. | Samma steg som kortet. | **fel** | mätt |
| 3:59 | Bokstavens "V, v." hörs av whisper som bara luft. Behöver lyssnas på. | Ny tagning av `x-nej` om v:et inte hörs. | finputs | misstänkt |
| 0:57–1:00, 1:29 | Morötterna klipps i nedre vänstra hörnet. | Flytta in dem eller ut dem helt. | finputs | sett |
| 2:20 | Sleven svänger så att tassen inte håller i den. | Fäst sleven i tassen. | finputs | sett |
| 2:32–2:38 | Bara wallabyns öron syns i nederkanten under "Vem är det?". | Låt lite av huvudet synas mot slutet. | finputs | sett |
| 2:16 | "två"-repliken (`n-tva`) är 4,4 dB svagare än filmens övriga tal. | Höj filen. | finputs | mätt |

## X (ABC-x3)
**Klar efter småfix, om Sanna godkänner taxen.** Filen ändrad 23/12 11:35:41. Mätt: 273,9 s, −15,3 LUFS, topp −2,1 dBFS.
Öppna noten 0:53 (taxen börjar inte på x): **kvar**. Taxen är fortfarande kompisen. Malin säger "Tax har ett Eks!" (0:39), aldrig att ordet börjar på X, och muren frågar "Vilken har inget Eks?".
Knuffen (1:58), kexet som äts (2:41), gömleken och discot ser rätt ut.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 2:15–2:23 | "Vad ritar taxen nu?", men efter första knuffen ritar vaxkritan hela kexet själv, en bit från nosen. | Låt nosen följa med kritan, eller fler små knuffar. | förbättring | sett |
| 1:37 | "Något att rita med, med Eks, tack!" har två "med" i rad. | "Något man ritar med. Med Eks, tack!" | förbättring | misstänkt |
| 1:40–2:08 | Taxens bakdel klipps av vänsterkanten i de närmare utsnitten. | Flytta utsnittet åt vänster. | finputs | sett |
| 2:36–2:48 | Taxen står på det ritade krysset, som sticker fram bakom frambenen. | Tona bort krysset innan taxen går fram till kexet. | finputs | sett |

## Y (ABC-y3)
**Behöver åtgärdas**, bara för de öppna noterna. Filen ändrad 23/12 11:36:59. Mätt: 285,3 s, −15,2 LUFS, topp −2,1 dBFS. Prenumerera-kortet finns.
De öppna noterna är **inte åtgärdade**: "Den sträcker upp armarna!" (0:10–0:12, noten 0:16), bokstavstonerna (0:19), "yllenystan" (0:39), snögubben (0:54) och "yllemössa" (1:57 och 2:01) är kvar. Whisper hör bokstavens "Y! Y!" som "oui, oui", vilket stämmer med att tonerna behöver göras om.
"Ullmössa", som Sanna vill ha, börjar inte på Y. Det behövs alltså ett annat ord, inte bara en ny tagning.
Hinken på huvudet, mössan, vantarna och discot ser rätt ut.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 2:44 | Den ena vanten flyger ut ur bild upptill på väg till snögubbens hand. | Lägre båge. | finputs | sett |
| 0:46 och 2:54 | Snögubben glider in och ut i sidled utan att röra sig. | Låt den stå där från början, eller små hopp. | finputs | sett |

## Z (ABC-z3)
**Behöver åtgärdas.** Filen ändrad 23/12 14:15:48. Mätt: 267,1 s, −22,1 LUFS, topp −2,8 dBFS.
Åtgärdat: rosetten sitter på locket och följer med när paketet öppnas (2:22). Det nya bokstavsljudet (s, s) ligger i filmen.
Paketet på zeppelinaren, locket, zucchinin ur paketet och discot ser rätt ut.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 4:26 | Prenumerera-kortet saknas, filmen slutar i svart efter irisen. Versionen före ombygget är 12 s längre. Bild: [abc-2-ABC-z3-4m26.jpg](abc-2-ABC-z3-4m26.jpg) | Kör sista steget (kort och ljudnivå) igen. | **fel** | sett |
| Hela filmen | Ljudet är 7 dB svagare än i T, U, V, X och Y: −22,1 LUFS mot −15,2. Före ombygget låg Z på −15,3. | Samma steg som kortet. | **fel** | mätt |
| 0:10, 0:16, 0:36, 1:56, 2:33, 4:22 m.fl. | Bokstavens "s, s" är 4–5 dB svagare än filmens övriga tal och drunknar delvis i musiken. Whisper hör inget tal alls där. Behöver lyssnas på. | Höj filerna 4–5 dB, utöver filmens nivå. | förbättring | mätt |
| 1:32–1:37, 3:33–3:42 | Bokstaven låter nu "s, s", och såpbubbla börjar på just det ljudet. Barnet kan inte höra varför den är fel. Upplägget är planerat, men det nya ljudet gör det svårare. | Fråga Sanna om en felsak som inte börjar på s-ljud. | förbättring | sett i manus |
| 3:40 | "Men såpbubbla börjar på Ess." Ordet "Men" hänger löst, eftersom "låter som Säta" inte sägs före här. | "Såpbubbla börjar på Ess." | finputs | sett i manus |
| 2:33–2:36 | Bokstavsmärket täcker zebrans öra. | Flytta utsnittet lite åt vänster. | finputs | sett |

## Återkommande mönster
- **Ombygget i dag tappade sista steget i W och Z.** Både kortet och ljudnivån försvann. T och U byggdes också om i dag men är hela.
- **Dubbla småord i beställningen:** "spela på, på Te" (T) och "rita med, med Eks" (X).
- **Figurer och saker klipps i vänsterkanten** i de närmare utsnitten: U, V, W och X.

## De tre viktigaste åtgärderna
1. W och Z: lägg på prenumerera-kortet och rätta ljudnivån. Samma steg löser fyra av de fem felen.
2. W: klipp om wapitins öron, ben och svans.
3. Y: Sanna väljer ord i stället för "yllemössa", sedan görs de öppna noterna.

KLAR
