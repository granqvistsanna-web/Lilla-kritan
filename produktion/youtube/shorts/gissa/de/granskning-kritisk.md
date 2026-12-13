# Kritisk granskning: Gissa teckningen på tyska (34 shorts)

Granskat 2026-12-13, kl. 13:30–14:20. Filmerna är de som ligger i repot efter att fyra repliker togs om kl. 13:47 (`34e5af99d`). Alla 34 filmer finns och stämmer med `videos.json`.

## Åtgärdat 2026-12-13 (22 filmer)

Resten av rapporten beskriver filmerna **före** åtgärderna. De 22 filmerna är ombyggda, och bara de tyska. Nivåerna står i [`../ljudniva.json`](../ljudniva.json), som sedan samma kväll gäller alla tre språken. Då rättades även musens pip (nästan borta, missat här), samlingen, cykeln, igelkotten, grisen, hästen, gungan och bollen, se [`../granskning-ljud-sv-en.md`](../granskning-ljud-sv-en.md).

| | Före | Efter |
|---|---|---|
| Bussens sagorad | Tür auf, Tür zu, und los! | Brumm, brumm! Der Bus fährt los! |
| Hinkens sagorad | Der Eimer ist voller Sand! | Was ist denn da drin? |
| Ugglans läte | tyst | två tydliga hoanden, `uggla-4` (CC0) |
| Frågan mot „Hmm.“ | 3,7 dB svagare | 2,8 dB starkare |
| Spridning mellan replikerna | 2,0 dB | 1,1 dB |
| Rösten utan „Hmm.“, medel | −17,3 dB | −17,3 dB |
| Filmens ljudstyrka, medel | −21,5 LUFS | −21,6 LUFS |
| Högsta topp | −4,3 dBFS | −1,8 dBFS |

Sakens eget ljud, starkaste ögonblicket i mixen (musiken ligger på ca −29 dB):

| Film | Före | Efter | | Film | Före | Efter |
|---|---|---|---|---|---|---|
| tag | −48 | −17 | | gungbrada | −33 | −17 |
| glass | −42 | −19 | | ko | −33 | −17 |
| sandlada | −42 | −17 | | ekorre, lov | −33 | −20 |
| rutschkana | −40 | −17 | | traktor | −32 | −17 |
| flygplan | −37 | −17 | | brandbil | −30 | −17 |
| hona | −36 | −17 | | bat | −30 | −17 |
| spade | −35 | −17 | | bi (första 0,6 s) | −53 | −17 |
| katt | −34 | −17 | | uggla | tyst | −16 |

- **tag och flygplan har fått andra ljud**, inte bara högre. Filerna är nästan bara muller under 250 Hz, som inte hörs i en telefon. Tåget använder `tuff-tuff`, som redan låg i filmen när tåget kör, och flygplanet ett riktigt propellerplan, `flygplan-2` (CC0).
- **bi:** surret börjar 6,2 s in i filen, där biet hörs.
- **far, hund, snogubbe:** lätena var redan bra. Där är bara rösten jämnad och „Hmm.“ sänkt.
- **Bilden** är omrenderad i buss och hink, annars är den samma som förut.
- **tysk-ljudkoll** på de två nya raderna (tre tagningar var, den bästa vald): inga fynd. På de 22 färdiga filmerna: inget rött, alla repliker hörs hela, tre gula som fanns redan förut (*Schaf, Eine (Kuh), Rutsche*). Whisper hör rätt ord i alla 22.
- **Inte gjort:** spadens rad, emojin i titlarna och undertexternas längd. De 12 godkända filmerna är inte ombyggda. Byggs de om får de också den lägre „Hmm.“.
- **Kvar i de svenska och engelska filmerna:** samma svaga läten och samma tysta uggla. `uggla-1`–`3` används också i 016 och 071.

## Omdöme

**Tyskan är bra. Den är rätt, enkel och låter inte översatt. Ljudet efter sagoraden är det svaga.**

- **Språket:** inga grammatikfel. „Die Kuh macht muh!“ är precis så man pratar med små barn på tyska.
- **Nivån:** rätt för 1–4 år. Korta meningar och vardagsord.
- **Mängden prat:** lagom. 6 repliker, ca 21 ord och 10 s tal per film på ca 26 s. Ingen rad behöver strykas.
- **Flödet:** bra. Gissningspausen är aldrig kortare än 4 s och ingen pratar i den.
- **Det som måste göras om:** bussen och hinken (repliken stämmer inte med bilden) och ugglan (lätet saknas helt).
- **Det som bör fixas utan ny röst:** i 16 filmer drunknar sakens eget ljud i musiken, och „Hmm.“ är för starkt i 7 filmer.

| Omdöme | Antal | Filmer |
|---|---|---|
| Godkänn | 12 | gris, hast, anka, samling, bil, cykel, boll, gunga, groda, mus, igelkott, blomma |
| Småfix (bara ljudnivåer) | 19 | ko, far, hona, katt, hund, traktor, brandbil, tag, bat, flygplan, gungbrada, rutschkana, sandlada, spade, bi, ekorre, snogubbe, glass, lov |
| Gör om | 3 | buss, hink, uggla |

## Nya repliker

| Film | Nu | Betyder | Problem | Ny replik | Betyder |
|---|---|---|---|---|---|
| **buss/saga** (behövs) | Tür auf, Tür zu, und los! | Dörren upp, dörren igen, och iväg! | Dörren öppnas aldrig i bild, det hörs bara ett pys. Bussen kör dessutom innan den stannar. | `[playful] Brumm, brumm! Der Bus fährt los!` | Brum, brum! Bussen kör iväg! |
| **hink/saga** (behövs) | Der Eimer ist voller Sand! | Hinken är full med sand! | Ingen sand syns när det sägs. Den rinner ut först ett par sekunder senare, och då är överraskningen borta. | `[curious] Was ist denn da drin?` | Vad är det i den då? (sanden svarar) |
| spade/saga (valfri) | Die Schaufel buddelt im Sand! | Spaden gräver i sanden! | Rätt, men det är barn som „buddeln“, inte spaden. | `[playful] Komm, wir buddeln im Sand!` | Kom, så gräver vi i sanden! |

En oberoende granskare fick replikerna utan att se mina anmärkningar och pekade ut samma fel i bussen och hinken. Spadens nya rad är granskarens förslag.

## Återkommande fel

### 1. Sakens eget ljud hörs dåligt (16 filmer, mätt)
Berättaren säger „Die Kuh macht muh!“ och sedan ska kon råma. Men ljudet ligger under musiken, som ligger på ca −29 dB.

| Nivå i mixen | Filmer |
|---|---|
| I praktiken ohörbart (−41 till −48 dB) | tag (−48), glass (−43), sandlada (−42), rutschkana (−41) |
| Klart under musiken (−32 till −37 dB) | flygplan, spade, hona, katt, gungbrada, ko, ekorre, lov, traktor |
| Strax under musiken (ca −30 dB) | brandbil, bat |
| Nästan tyst de första 10 sekunderna av ljudfilen | bi |

Värdet är ljudets starkaste ögonblick (50 ms). Ett ljust eller skarpt ljud kan höras lite bättre än siffran säger. **Samma ljudfiler och samma volym används i de svenska och engelska filmerna**, så felet finns där också.

**Fix:** höj de ljuden i mixen och starta biets surr längre in i filen. Inga krediter, ingen ny bild.

### 2. Ugglans läte är tomt (mätt)
`assets/ljud/effekter/uggla/uggla-1.m4a`, `-2` och `-3` är ett kort knäpp eller brus i starten och sedan helt tyst. Efter „Die Eule macht schuhu!“ kommer alltså bara ett knäpp. Den svenska och den engelska filmen använder samma fil, och ljudet används även i avsnitt 016 och 071.

**Fix:** ett nytt ugglehoande, först från Openverse (gratis).

### 3. „Hmm.“ är för starkt och frågan för svag (mätt)
I far, hund, tag, gungbrada, rutschkana, uggla och snogubbe ligger „Hmm.“ ca 6 dB över „Was wird das wohl?“ som kommer direkt efter. Frågan är den viktigaste repliken men svagast eller näst svagast i de flesta filmerna. Orsaken är att röstfilerna är utjämnade efter sin högsta topp, inte efter hur starka de låter.

Några sagorader är också 4–6 dB svagare än svaret strax före: far, hona, spade, boll och anka. Svaret „Ein Sandkasten!“ är ca 4 dB svagare än andra svar.

**Fix:** jämna ut alla tyska röstfiler till samma ljudstyrka. Inga krediter. Totalt är rösten ungefär lika stark som i de svenska filmerna (−17 mot −18 dB).

### 4. Undertexterna blinkar förbi (mätt)
„Tschüss!“ visas i 0,7 s och „Hmm.“ i 0,9 s, eftersom texten bara syns medan ordet sägs. Låt varje text stå minst 1,2 s. Texterna stämmer ord för ord med manuset.

### 5. Emojin i titeln avslöjar svaret (bedömt)
`Was malt der Malstift? 🐄` ger svaret, fast beskrivningen noga låter bli. 33 av 34 titlar är dessutom likadana så när som på emojin. Två är missvisande: 🌳 för gungan och ⚖️ för gungbrädan. Förslag: 🖍️ i alla titlar utom samlingen. Svenska titlarna gör likadant, så det är ett val och inget fel. Inga språkfel i titlar eller beskrivningar.

## Film för film

Siffrorna är repliker / ord / taltid. Pausen är tystnaden mellan frågan och svaret. I den första delen av pausen kan kritan fortfarande rita klart.

| Film | Omdöme | Tyska | Svenska | Engelska | Paus | Anmärkning |
|---|---|---|---|---|---|---|
| ko | **Småfix** | 6 / 22 / 10,0 s | 6 / 17 / 8,3 s | 7 / 20 / 10,0 s | 7,3 s | Kons råmande ligger under musiken. Lyft lätet. |
| gris | **Godkänn** | 6 / 20 / 9,3 s | 6 / 17 / 8,7 s | 7 / 22 / 9,9 s | 5,9 s | „Oink, oink“ är etablerat, „grunz, grunz“ lika bra. |
| far | **Småfix** | 6 / 18 / 8,2 s | 6 / 13 / 6,4 s | 7 / 16 / 8,5 s | 6,0 s | „Hmm.“ är mycket starkare än frågan efter, och „Das Schaf macht mäh!“ är 5 dB svagare än „Ein Schaf!“. Jämna ut. |
| hast | **Godkänn** | 6 / 24 / 10,4 s | 6 / 18 / 8,7 s | 7 / 25 / 11,7 s | 5,2 s | Bästa sagoraden: „Hör mal …“ leder rakt in i gnägget. Lyssna på „wiehert“ (se nedan). |
| hona | **Småfix** | 6 / 23 / 10,2 s | 6 / 21 / 9,9 s | 7 / 24 / 12,3 s | 4,9 s | Kacklet ligger under musiken. Lyft lätet. |
| anka | **Godkänn** | 6 / 23 / 10,1 s | 6 / 17 / 8,4 s | 7 / 21 / 10,1 s | 4,4 s | Inget att ändra. |
| katt | **Småfix** | 6 / 19 / 8,9 s | 6 / 17 / 8,5 s | 7 / 21 / 9,7 s | 6,0 s | Jamandet ligger under musiken, och båda replikerna är svagare än i de andra filmerna. |
| hund | **Småfix** | 6 / 19 / 7,9 s | 6 / 13 / 6,4 s | 7 / 17 / 8,6 s | 6,0 s | „Hmm.“ är mycket starkare än frågan efter. |
| traktor | **Småfix** | 6 / 24 / 10,5 s | 6 / 19 / 9,9 s | 7 / 26 / 12,1 s | 4,4 s | Traktorns tuffande ligger under musiken. Lyft lätet. |
| samling | **Godkänn** | 3 / 10 / 3,1 s | – | 3 / 8 / 3,6 s | 4,0 s | „Wo ist denn die Kuh?“ låter helt naturligt. Pausen är 4,0 s. |
| bil | **Godkänn** | 6 / 23 / 10,8 s | 6 / 22 / 9,9 s | 7 / 24 / 12,3 s | 4,8 s | Inget att ändra. |
| buss | **Gör om** | 6 / 24 / 10,5 s | 6 / 16 / 7,8 s | 7 / 22 / 10,4 s | 5,0 s | Dörren öppnas aldrig i bild. Ny sagorad, se ovan. |
| brandbil | **Småfix** | 6 / 19 / 10,4 s | 6 / 18 / 10,0 s | 7 / 24 / 11,4 s | 5,1 s | Sirenen ligger strax under musiken. Lyssna också på om den låter som tatütata. |
| tag | **Småfix** | 6 / 19 / 8,1 s | 5 / 10 / 4,7 s | 7 / 16 / 8,8 s | 6,2 s | Tågets ljud är i praktiken ohörbart (svagast av alla). „Hmm.“ för starkt. |
| bat | **Småfix** | 6 / 24 / 10,4 s | 6 / 17 / 8,5 s | 7 / 27 / 11,7 s | 5,1 s | Båtens tut ligger strax under musiken. |
| flygplan | **Småfix** | 6 / 23 / 11,0 s | 6 / 20 / 9,7 s | 7 / 24 / 13,2 s | 5,5 s | Flygplanets ljud ligger under musiken. |
| cykel | **Godkänn** | 6 / 22 / 10,4 s | 6 / 18 / 8,8 s | 7 / 22 / 10,4 s | 4,7 s | Inget att ändra. |
| boll | **Godkänn** | 6 / 20 / 10,0 s | 6 / 16 / 8,2 s | 7 / 22 / 10,2 s | 4,3 s | Inget att ändra. |
| gunga | **Godkänn** | 6 / 22 / 10,1 s | 6 / 16 / 8,1 s | 7 / 24 / 11,4 s | 4,4 s | „Hin und her geht die Schaukel“ har ramsans ordföljd. Rätt och naturligt. |
| gungbrada | **Småfix** | 6 / 20 / 8,5 s | 6 / 15 / 7,0 s | 7 / 18 / 9,3 s | 5,0 s | Gungbrädans ljud ligger under musiken. „Hmm.“ för starkt. |
| hink | **Gör om** | 6 / 23 / 10,2 s | 6 / 16 / 7,4 s | 7 / 21 / 9,9 s | 4,3 s | Ingen sand syns när den nämns, och överraskningen avslöjas. Ny sagorad, se ovan. |
| rutschkana | **Småfix** | 6 / 18 / 8,2 s | 6 / 14 / 7,2 s | 7 / 16 / 9,1 s | 6,6 s | Glidljudet är i praktiken ohörbart. „Hmm.“ för starkt. |
| sandlada | **Småfix** | 6 / 23 / 10,2 s | 5 / 15 / 7,1 s | 7 / 26 / 11,5 s | 4,3 s | Sandljudet är i praktiken ohörbart. „Ein Sandkasten!“ är ca 4 dB svagare än andra svar. |
| spade | **Småfix** | 6 / 23 / 10,8 s | 6 / 20 / 9,5 s | 7 / 25 / 12,9 s | 4,3 s | Grävljudet ligger under musiken. Sagoraden går bra, men kan bli mer barnspråk (valfritt, se ovan). |
| groda | **Godkänn** | 6 / 23 / 10,3 s | 6 / 17 / 8,7 s | 7 / 20 / 10,0 s | 4,3 s | „Quak, quak“ är rätt för både groda och anka på tyska. |
| mus | **Godkänn** | 6 / 20 / 9,0 s | 6 / 17 / 9,0 s | saknas | 4,3 s | Pipet är bara ca 0,1 s långt. Godkänt, men lyssna. |
| uggla | **Gör om** | 6 / 18 / 8,3 s | 6 / 13 / 7,2 s | 7 / 17 / 8,9 s | 6,0 s | Ugglan hoar aldrig: ljudfilen är tom. „Hmm.“ för starkt. Replikerna är bra. |
| bi | **Småfix** | 6 / 23 / 10,3 s | 6 / 17 / 9,2 s | saknas | 4,3 s | Surrandet är nästan tyst i den del av filen som spelas, så efter „summ, summ“ hörs bara musik. Starta längre in i filen. |
| igelkott | **Godkänn** | 6 / 23 / 11,1 s | 6 / 20 / 10,3 s | 7 / 24 / 12,7 s | 4,3 s | Inget att ändra. |
| ekorre | **Småfix** | 6 / 20 / 9,8 s | 6 / 16 / 8,3 s | saknas | 5,3 s | Prasslet ligger under musiken. |
| snogubbe | **Småfix** | 6 / 19 / 8,8 s | 6 / 14 / 7,7 s | 7 / 17 / 8,7 s | 6,8 s | „Hmm.“ är mycket starkare än frågan efter. |
| blomma | **Godkänn** | 6 / 23 / 10,5 s | 6 / 21 / 8,8 s | 7 / 25 / 13,2 s | 5,0 s | Inget att ändra. |
| glass | **Småfix** | 6 / 17 / 8,6 s | 6 / 17 / 8,5 s | 7 / 22 / 10,6 s | 4,3 s | Ätljudet är i praktiken ohörbart. |
| lov | **Småfix** | 6 / 21 / 10,2 s | 6 / 16 / 8,6 s | 7 / 23 / 11,4 s | 5,0 s | Prasslet ligger under musiken. Längsta repliken (3,2 s), men lätt att förstå. |

## Mängden prat

Medel för de 33 gissningsfilmerna (engelska: 30, där finns inte bi, ekorre och mus):

| | Tyska | Svenska | Engelska |
|---|---|---|---|
| Repliker | 6,0 | 5,9 | 7,0 |
| Ord | 21 | 17 | 22 |
| Taltid | 9,8 s | 8,4 s | 10,7 s |
| Andel tal | 38 % | 36 % | 40 % |
| Filmens längd | 25,7 s | 23,5 s | 27,1 s |
| Paus före svaret | 5,1 s (4,3–7,3) | 5,1 s | 5,0 s |

De svenska och engelska taltiderna kommer ur undertextfilerna.

Den enda rad som går att stryka är „Hmm.“, „Hm, mal überlegen.“ eller „Oh! Wie spannend!“ en tredjedel in. Jag tycker att den ska vara kvar: den fyller ut medan kritan ritar och finns i alla tre språken. Sagoraderna ska vara kvar, de lär ut lätet eller vad saken gör.

## Rader jag prövade och behöll

- **„Rate mal, was der Malstift malt!“** (Gissa vad kritan ritar!) är dubbelt så lång som den svenska, men idiomatisk och rytmisk.
- **„Oh! Wie spannend!“** (Åh, vad spännande!) är bättre än den förra, „Oh! Schau mal!“, som bad barnet titta innan något särskilt syntes.
- **„Was wird das wohl?“** (Vad blir det, tro?) och **„Danke fürs Mitraten!“** (Tack för att du gissade med!) är naturliga.
- Rörelseraderna (boll, ekorre, flygplan, snogubbe) sägs strax före rörelsen. Det fungerar som förväntan.

## Vad som är kontrollerat och hur

| | Hur | Resultat |
|---|---|---|
| **Mätt** | Skillen `tysk-ljudkoll` på alla 34 färdiga filmer | Inga röda fynd. Ingen replik är klippt, alla hörs hela i filmen. Fyra gula: *Schaf, Eine (Kuh), Der (Ball), Rutsche* |
| **Mätt** | Whisper på varje hel film | Rätt ord i alla filmer utom två: *quak* hörs som *Quark* i anka, *wiehert* som *wird* i hast |
| **Mätt** | Volym, ljudens nivå, pauser, loop | Första och sista bilden är samma tomma papper, så loopen är ren |
| **Bedömt ur text** | Språk, nivå, ordval, titlar | Av mig och en oberoende granskare, båda maskiner |
| **Bedömt i bild** | 12 bilder ur varje film, täta bilder runt svaret i buss, hink, spade och glass | Ingen text i bild, rätt sak på rätt replik utom i buss och hink |

**Jag kan inte höra ljudet.** Det här behöver en tysktalande lyssna på:
1. **hast:** hörs „wiehert“ tydligt i „Hör mal, wie das Pferd wiehert!“?
2. **anka:** låter „quak, quak“ rätt, eller som *Quark*?
3. **rutschkana, igelkott:** „Hui, die Rutsche runter!“ och „Schnüff, schnüff!“. *Schnüff* finns inte i ordboken och är bara delvis kollat.
4. **brandbil:** låter den svenska sirenen som tatütata för ett tyskt barn?
5. Om rösten låter varm och naturlig i helheten. Det räcker att lyssna på 3–4 filmer.
