# QA Kritans resa, 2026-12-23

## Rättat

**108 Bussen till bondgården:** [avsnitt-108-forhandsvisning.mp4](../../../avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4), ny fil 2026-12-23 21:53, 4:28 (268,3 s, 3,7 s kortare eftersom nickningen är borttagen), 1920 × 1080, 30 bilder/s. Gammal film: `film/aldre/avsnitt-108-fore-qa.mp4`. Tiderna nedan gäller den nya filmen.

| Tid | Fel eller not | Ändring | Bild |
|---|---|---|---|
| 0:08 | gamla ladan på introts karta | samma lada som i resten av filmen | – |
| 0:11–0:28, 3:10, 3:45 | skarven i gräset syntes som ett V | kritstrecken som nådde bildens kant och en ljus fläck borta ur `gard.jpg` och `gard-ute.jpg` | [0:21](fix-108-0m21.jpg), [3:10](fix-108-3m10.jpg) |
| 0:14 | Sanna: mörkare träd | nya träd, mörkare | [3:21](fix-108-3m21.jpg) |
| 0:36 | Sanna: mörkare buske | ny buske | [0:36](fix-108-0m36.jpg) |
| 0:59 | knorren hade tjock vit kant | tunn kant (`gris-svans-nara.png`) | [0:59](fix-108-0m59.jpg) |
| 1:43 | Sanna: nickningen tillför inget | närbilden och repliken 37 borta, helbilden går vidare till hejdå | [1:43](fix-108-1m43.jpg) |
| 2:10, 2:46 | kritan klipptes i väntplatsen | väntplatsen flyttad vid höstacken och ladan | [2:10](fix-108-2m10.jpg), [2:46](fix-108-2m46.jpg) |
| hela filmen | Sanna: nya buskar, brun stam | två buskar och ett träd ritade i kod, även de små träden längst bort har brun stam | [3:21](fix-108-3m21.jpg) |
| 3:59 | Sanna: ladan från bondgårdsbesöket | ladan ur 076, även i fikapausen och som teckning | [3:59](fix-108-3m59.jpg) |
| 1:59 | nallens "ja" lät konstigt (Sannas not på 106) | `nalle-glad-1`, −10,1 dB | – |

**Filer:** `avsnitt/108-…/lager/skarv.py` och `vaxter.py` (gör bilderna), `nalle-flow/gard/src/{fonster,ute,docka}.rs`, `gard/media/`, `gard/data/lada.json`, `intro/media/lada.png`, `lagg-pa-gard.py`.

**Kontroll:** `qa-film.sh` utan anmärkning (−15,1 LUFS; svart bara runt prenumerera-kortet och sist), hela filmen i kontaktark, ändrade ställen och skarvar i 6 bilder/s. Ett träd som stack ut bakom nallens öra i fikapausen är borttaget. Ingen har lyssnat på ljudet.

**Inte gjort i 108:** gul kritkontur och resans prenumerera-kort (sessionen Kritans resa), melodin är inte inlagd (fanns inte förut heller).

**106 Bussen till isen:** väntplatsen vid 2:37 och 2:52 är ändrad i koden av sessionen Kritans resa, som renderar hela filmen. Filmen på disk är fortfarande den från 14:49, så rättningen är inte kontrollerad.

Granskat: hela filmerna i kontaktark (1 bild/s), täta bilder (2–10 per sekund) och stillbilder på misstänkta ställen, ljudnivå, svart, fryst och tyst mätt på filen, replikerna lästa med whisper mot manus. Allt som gäller hur något låter behöver lyssnas på, jag kan bara mäta.

| Film | Omdöme |
|---|---|
| 104 savannen, med namnskylt | **klar** |
| 106 isen | **klar efter småfix** (den nya filen från 14:49, åtta av nio noter syns eller hörs åtgärdade) |
| 107 djungeln, prov på fyra stopp | **klar efter småfix**, som prov |
| 108 bondgården | **klar efter småfix** |

**`qa-film.sh`** är körd på 104, 107 och 108 utan fel. För 107 flaggar den 1:19–1:21 som line boil, men det är nallen som vinkar i närbild. Nya 106 är mätt med `qa-scen.py` och ffmpeg direkt: ingen line boil (median 0,1 px/s, gräns 4,0) och ingen avklippt röst (15 klipp).

**106 byttes ut 14:49** under granskningen. Avsnittet nedan gäller den nya filen. Den gamla, från 13:08, var *behöver åtgärdas*.

## 104 Bussen till savannen

**Omdöme: klar.** Fil: `produktion/kritans-resa/nalle-flow/film/avsnitt-104-flow-nalle.mp4`, ändrad 2026-12-23 13:16:18.
Mätt: 268,4 s, 1920×1080, −15,2 LUFS, topp −2,5 dBFS, inget fryst över 3 s, svart 4:21,0–4:21,8 (efter irisen) och sista 0,7 s, ingen tystnad över 2 s.

Skylten *Savannen* är rättstavad, sitter rakt över akacian och ser ut som i 106 och 108. Replikerna stämmer med manus. Hjulen rullar åt rätt håll i återblicken (3:46–3:47).

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:08 | Skylten är i full storlek 0:08,0 och kritövergången börjar 0:09,0. Den hinner synas ostörd ca 1 s. | Låt skylten poppa ca 0,5 s tidigare om introt ändå görs om. Gäller 104, 106 och 108. | finputs | mätt |
| 3:03 | Landskapet bakom rullgardinen är ett annat efter fikapausen (buske och träd till höger) än före (träd till vänster, 1:55–2:05), fast bussen står still. 106 gör rätt. | Rita samma sträcka före och efter. Bara om 104 ändå renderas om. | finputs | sett |

## 106 Bussen till isen

**Omdöme: klar efter småfix.** Fil: `avsnitt/106-bussen-till-isen/film/avsnitt-106-forhandsvisning.mp4`, ändrad 2026-12-23 14:49:13.
Mätt: 283,3 s, 1920×1080. −15,1 LUFS, topp −2,5 dBFS, inget fryst över 3 s, svart 4:35,8–4:36,7 och sista 0,5 s, ingen tystnad över 2 s.

Den nya filen är genomsedd i kontaktark med en bild varannan sekund och tätt på de ändrade ställena, isbjörnen i 6 bilder/s. Replikerna, även de tre nya, stämmer med manus enligt whisper (*"Hm …"* vid 1:02 fångas inte upp). Skarvarna mellan stoppen och runt fikapausen (0:52–0:57, 1:24–1:27, 1:58–2:03, 3:11–3:16) är rena: samma landskap, inga hopp.

Felet från förra versionen där valens stråle började i luften är **åtgärdat**: strålen går rakt ur blåshålet (1:41–1:43 och 1:45,5).

### Sannas noter: läget i den nya filen

| Not (tid i gamla filen) | Ny tid | Läge |
|---|---|---|
| Ta bort *"Nallen gungar med"* (0:41) | 0:40 | **Åtgärdad.** Repliken är borta. Bilden på nallen är kvar, nu med armarna ut. |
| Ny replik om sälen | 0:43–0:48 | **Åtgärdad.** |
| Varmare *"Nu åker vi"* (0:24) | 0:23 | Behöver lyssnas på. |
| Rävens svans lägre (1:01) | 1:00–1:03 | **Åtgärdad**, den sitter något lägre och skaftet är dolt. Större delen syns fortfarande över drivan, så Sanna får avgöra om det räcker. |
| Blåshål på valen (1:36) | 1:36– | **Åtgärdad.** |
| Vattendropparna (1:38) | 1:41–1:46 | **Åtgärdad.** Strålen börjar i hålet och dropparna sprids. |
| Fakta om blåshålet | 1:44 | **Åtgärdad.** En ny stråle kommer på *hål*. |
| Isbjörnen ut ur snön (3:13) | 3:24 | **Åtgärdad.** Gluggen vidgas och björnen kommer ut med snö på huvudet. |
| Mindre räv (3:53) | 3:57 | **Åtgärdad.** |

### Fynd

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 2:37–2:39 och 2:52–2:55 | Kritan väntar halvt utanför bilden under gisspausen, bara spetsen syns. Formatet säger att den ska vara helt i bild när den väntar. Kvar från förra versionen. [Isberget](resa-106-2m38.jpg), [isflaket](resa-106-2m53.jpg) | Flytta väntplatsen in i rutan. | **fel** | sett |
| 0:32, 1:06, 3:26 | Vita kanter syns inne i sälen, räven och isbjörnen, runt huvud och ben. I 104 sitter djuren ihop utan sådana kanter. Stoppen är godkända. | Fråga Sanna om den vita kanten bara ska gå runt hela djuret. | förbättring | sett |
| 3:24,3–3:24,6 | När gluggen vidgas blir dess vita kant en tjock båge som ligger kvar över drivan och slutar i luften. Går fort. | Tona bort kanten när gluggen börjar vidgas. | finputs | sett |
| 3:24,5–3:25,5 | En ljusblå snöbit hänger i luften bakom isbjörnens huvud när drivan är borta. | Låt den falla med resten av snön. | finputs | sett |
| 4:30–4:32 | Sälens ansikte syns avskuret i det främre bussfönstret. | Flytta sälen lite i sidled. | finputs | sett |

## 107 Bussen till djungeln, prov på fyra stopp

**Omdöme: klar efter småfix, som prov.** Fil: `avsnitt/107-bussen-till-djungeln/film/prov-fyra-stopp-ljud.mp4`, ändrad 2026-12-23 09:44:42.
Mätt: 127,3 s, 1280×720, −24,2 LUFS (lågt för att Malin inte är med än), topp −1,5 dBFS, inget svart, fryst eller tyst.

Provet har ingen berättarröst, så repliker mot bild går inte att granska. Bakgrunden hoppar mellan stoppen (tydligast 0:59 och 1:32), väntat eftersom stoppen inte är skarvade. Inga säkra fel.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:38 och 1:08 | Det barnet gissar på försvinner innan djuret kommer: apans svans är borta ca 0:37,8–0:38,2 och sengångarens arm ca 1:07,8–1:08,4. | Låt djuret komma medan delen fortfarande syns. | förbättring | sett |
| 0:15–0:19 och 0:45–0:49 | Nallens härmning syns knappt: hoppet är mest miner och gungandet saknar armarna ut. | Lägg in Flow-klippen med hoppet och `gungar`. | förbättring | sett |
| 1:46,8–1:47,2 | Papegojans näbb öppnas bara lite, ca 0,4 s, och ser annars stängd ut medan den tutar. | Öppna näbben mer och lika länge som ljudet. | förbättring | sett |
| 0:39–0:45 | Apans hand ligger mot lianen utan att gripa om den, och kroppen hänger bredvid. | Lägg lianen mellan handflatan och fingrarna. | finputs | sett |
| 1:00–1:25 | Sengångarens gren slutar tvärt i luften. | Låt den gå ut ur bild eller in i ett träd. | finputs | sett |

## 108 Bussen till bondgården

**Omdöme: klar efter småfix.** Fil: `avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4`, ändrad 2026-12-23 10:57:36.
Mätt: 272,0 s, 1920×1080, −15,1 LUFS, topp −3,1 dBFS, inget fryst över 3 s, svart 4:24,6–4:25,5 och sista 0,7 s, tyst sista 2,4 s (prenumerera-kortet).

Känt sedan förut och inte räknat som fynd: kons nya tuggande, savannens melodi och nallens hopp (1:11–1:13) saknas. Replikerna stämmer med manus och ingen säger *ladugård*.

| Tid | Vad | Förslag | Sort | Säkerhet |
|---|---|---|---|---|
| 0:11–0:14, 0:20–0:28, 3:14, 3:49 | Bakgrundens spegelskarv syns som ett V i gräset med likadana fält på båda sidor. Formatet säger att den ska täckas. [Bild](resa-108-0m21.jpg) | Lägg en buske eller höstack över mitten, som snöhögen i 106. | **fel** | sett |
| 0:59–1:01 | Grisens knorr har mycket tjockare vit kant än allt annat i bilden. [Bild](resa-108-1m00.jpg) | Räkna om kanten efter knorrens storlek i närbilden. | **fel** | sett |
| 2:13–2:16 | Kritan väntar över fönsterlisten och bakänden klipps av bildkanten. Mildare än i 106. [Bild](resa-108-2m14.jpg) | Samma rättning som i 106. | **fel** | sett |
| 3:14–3:17 | Detaljen på lammet är nästan en helbild. Rumpan är liten bakom busken, bussens front är avskuren till vänster och vid 3:17,5 syns inget lamm. | Tätare utsnitt på rumpan, utan bussen. | förbättring | sett |
| 0:35–0:50 | Kon står kvar halvt bakom busken, bara frambenen syns. Hela kon syns först i återblicken. | Låt kon kliva längre fram. | förbättring | sett |
| 1:43–1:46 | *"Nallen nickar med"*, men nicken är så liten att den knappt syns. | Större och långsammare nick, två gånger. | förbättring | sett |
| 2:21 | *"Höet är mjukt"* uppfattas som *"Höt är mjukt"* av whisper. | Behöver lyssnas på. | förbättring | misstänkt |

## Mönster i gruppen

1. **Kritans väntplats** i fikapausen ligger för långt ut i 106 och 108. I 104 är den helt i bild.
2. **Härmningen är svagare än orden** i 107 och 108: hopp, gung och nick syns knappt.
3. **Vita kanter** skiljer sig: 104 har hela djur, 106 och 107 har kanter mellan delarna och 108 en för tjock kant på knorren.
4. **Upplägget är inte helt lika:** tre olika prenumerera-kort (104 fjäril och äng, 106 planeten, 108 äng med sol), och gul kritkontur i återblicken bara i 106. 106:s varianter är prov, så Sanna behöver välja en för alla.

Djuren och sakerna hör hemma på sina platser, och jag hittade inga faktafel.

## Tre viktigaste åtgärderna

1. 106 och 108: flytta in kritans väntplats i fikapausen.
2. 108: täck spegelskarven i bakgrunden.
3. 108: rätta den tjocka kanten på knorren.

## Inte kontrollerat

- Hur något låter: nallens röst och nivåer, bussen, melodins skarvar, Malins tonfall. Behöver lyssnas på.
- Nallens ljud mot dB-talen i `verktyg/nalleljud.json`, de går inte att mäta var för sig i den färdiga mixen.

KLAR 106 v2
