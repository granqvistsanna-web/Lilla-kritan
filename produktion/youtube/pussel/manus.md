# Pusslet – manus och bilder (21 pussel)

2026-11-16: alla 21 bilder godkända av Sanna. Ledtrådarna nedan följer de handlagda snitten (`pusseldata.py`) och är genererade därifrån. Inspelningslistan till ElevenLabs är `rost.txt`. 2026-11-17: traktorn–båten och alla julpussel fick mer varierade ledtrådar (samma sak på biten, olika sätt att säga den), och alla 171 repliker är inspelade. Recept: [`format/pussel.md`](../../../format/pussel.md).

Två filmer: **Vanliga** (11 pussel) och **Jul** (10). Varje pussel har fem bitar. Malin säger en ledtråd per bit, tydligare för varje bit, och efter bit 3 frågar hon *"Hmm … vad blir det?"*. Den sista ledtråden avgör. Inga djurnamn, bara vad djuret är.

## Malin, samma i alla pussel

| Var | Replik |
|---|---|
| Första pusslet i filmen | [excited] Ska vi lägga ett pussel? |
| Övriga pussel | [warm] Ett nytt pussel! |
| Efter bit 1 | [pleased] Där! |
| Efter bit 3 (och ibland 2) | [pleased] Den passar! |
| Efter bit 3 | [curious] Hmm … vad blir det? |
| Sist i filmen | [warm] Så fint! Hej då! |

## Film 1: Vanliga (11 pussel)

| # | Pussel | Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 (avgör) | Svar | Levande |
|---|---|---|---|---|---|---|---|---|
| 1 | Äpplet | Något rött. | Något runt. | Det blänker! | Rött och runt … | Ett blad! | Ett äpple! | studsa |
| 2 | Bilen | Något rött. | Något gult. | Ett fönster! | Ett hjul! | Ett hjul till! | En bil! | kora |
| 3 | Kaninen | Något brunt. | En rund svans. | En liten tass. | Ett litet öga. | Långa öron! | En kanin! | skutta, kanin-gullig |
| 4 | Kon | Något vitt. | En svans. | Svarta fläckar. | Två horn. | En stor rosa nos! | En ko! | skutta, mu |
| 5 | Grisen | Något rosa. | En liten knorr. | Små ben. | Ett öra. | Ett tryne! | En gris! | skutta, noff |
| 6 | Katten | Något orange. | Ränder. | En lång svans. | Vita tassar. | Morrhår! | En katt! | skutta, mjau-gullig |
| 7 | Hunden | Något brunt. | En svans. | En tass. | Ett långt öra. | En rosa tunga! | En hund! | skutta, vov-gullig |
| 8 | Traktorn | Oj, något rött. | Och ett rör. | Titta, en ratt! | Ett litet hjul. | Och ett stort hjul! | En traktor! | kora, tuff-tuff |
| 9 | Flygplanet | Rött igen! | Små, små hjul. | Ännu mer rött … | Runda fönster! | Och en propeller! | Ett flygplan! | flyga, flygplan |
| 10 | Brandbilen | Mycket rött. | Här är en slang. | En stege! | Ett hjul. | Blåljus! | En brandbil! | kora, siren |
| 11 | Båten | Hmm … rött, här också. | Titta, en flagga! | Vågor … | Ett vitt streck. | En skorsten! | En båt! | gunga, vagor |

Frågan *"Hmm … vad blir det?"* kommer efter bit 3.

**2026-11-18 kl 23 (Sannas feedback):** i `pussel-vanliga` säger Malin ledtråden för bit 1–4 när biten har landat i brickan, inte i närbild (`LIGG_ALLA` i `pussel-prov.py`). Bit 5 i närbild som förut, inget "Där!". Mix 5-filmerna är orörda.

## Film 2: Jul (10 pussel)

**2026-11-18 (Sannas feedback):** i julfilmen är bit 1 och 2 tysta (för svåra att se), bit 3 och 4 kommenteras när biten har landat, bit 5 i närbild som förut. Inget "Där!" eller "Den passar!". Bädden är `karol-pynta-salen-slinga` (julmusik). Styrs av `TYSTA_BITAR` i `pussel-prov.py`. Julgranen fick ny bitordning så att kulan och hjärtat syns när de sägs, snögubbens bit 4 visar bara ett öga.

**2026-11-18 kl 16 (feedback 2):** varje pussel öppnas med en egen replik med "Ja!" (`jul-oppna-1…10`, se `rost.txt`), bädden är `karol-up-on-the-housetop-slinga` (raskare), tempot 0,88 (`TEMPO`, gissningspausen orörd), och julgranen, snöflingan och pepparkaksgubben syns hela i brickan (nya snitt, granens kula och hjärta på bit 3–4).

**2026-11-18 kl 22 (feedback 3):** hela julskinkan får plats i brickan (`bredd=0.92`), kälken är nyklippt utan vitt mellan brädorna och har en jämn vit kant (10 px i källbilden, gjord från alfakanalen; `tunn_kant.py` fyller hålen och passar inte här). Förra urklippet ligger i `aldre/kalke-fore-urklipp.png`.

| # | Pussel | Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 (avgör) | Svar | Levande |
|---|---|---|---|---|---|---|---|---|
| 1 | Pepparkaksgubben | Brunt … | Vita, vita streck. | Knappar! | Och ett ben. | Ett glatt ansikte! | En pepparkaksgubbe! | skutta, fniss |
| 2 | Julgranen | Oj, grönt. | Och en stam. | En röd kula! | Ett hjärta. | En stjärna! | En julgran! | gunga, tindra |
| 3 | Tomten | Något rött. | En vante! | En vit tofs. | Och en luva … | Ett vitt skägg! | En tomte! | skutta, hoho |
| 4 | Tomteluvan | Vitt … | Och rött. | Rött och vitt … | En liten spets. | En tofs! | En tomteluva! | gunga, bjallror |
| 5 | Snöflingan | Vitt igen! | Något blått. | Titta, en gren. | Fler grenar! | Så många grenar! | En snöflinga! | singla, tindra |
| 6 | Snögubben | Ännu mer vitt! | Runt och vitt. | En röd halsduk. | Ett litet öga. | En morot! | En snögubbe! | gunga, jippi |
| 7 | Julklappen | Här är något rött. | Vita stjärnor! | Ett snöre. | Och en grankvist. | En rosett! | En julklapp! | studsa |
| 8 | Gröten | Något blått. | Något runt. | Små vita prickar. | En sked! | Smör och kanel! | Risgrynsgröt! | gunga, mums |
| 9 | Julskinkan | Något gult. | Och rosa. | Rutor! | Gult och rosa … | Ett litet ben! | En julskinka! | gunga, mums |
| 10 | Kälken | Något brunt. | Ett snöre. | Brädor av trä. | Två medar! | En böj! | En kälke! | kora, glid |

Frågan *"Hmm … vad blir det?"* kommer efter bit 3.

Bilderna: Sannas Flow-bilder 2026-11-16 i `bilder/original/`, urklippta med `verktyg/egen_kant.py` till `bilder/cut/`.

## Film 3: Mix 6 (6 pussel, två block)

2026-11-28 (Sanna: "Make new puzzles"): sex nya saker som hör till avsnitten i Mix 6. Block 1 `pussel-mix-6`: badankan, paraplyet, tandborsten. Block 2 `pussel-mix-6b`: vattenkannan, glassen, vanten. **Båda filmerna renderade 28/11 kväll** (`pussel-mix-6.mp4` 137 s, `pussel-mix-6b.mp4` 133 s; −19,0/−19,4 LUFS, topp −3,0/−3,1 – samma nivå som godkända mix 5) och uppe för granskning på feedbacksidan (PUSSEL-mix-6 / PUSSEL-mix-6b). Bilderna är klara (Sannas Flow-bilder 28/11, urklippta och kanttunnade i `bilder/cut/`; vantens mudd och tandborstens strån tålde inte `tunn_kant.py` – de tunnades via alfakanalen i stället, och vattenkannans droppar fick en egen urklippsgång så att de följde med). Malins 36 repliker inspelade 28/11 (ElevenLabs v3, `[happy]` i stället för `[excited]`, tagning a i `produktion/ljud-original/roster/pussel/mix6-del*-a.mp3`), provlyssna: `provlyssna-mix-6.m4a`.

2026-12-02 (Sanna, feedback på Mix 7: *"VO is wrong for badanka … too much words remove den passar och där … a bit faster pace"*): *"En badanka!"* lät som en fråga och är omgjord med ElevenLabs v4 (`eleven_v4`, sv, stability 0,5, similarity 0,75, `[happy]`, tre tagningar `produktion/ljud-original/roster/pussel/en-badanka-v4-1…3.mp3`; tagning 1 vald, alla tre faller i tonhöjd på "-ka" medan den gamla steg; den gamla sparad som `en-badanka-v3-forra.m4a`). Inget *"Där!"* eller *"Den passar!"* i de nya pusslen (`UTAN_DAR` i `pussel-prov.py`), och raskare tempo (`TEMPO` 0,75 på bitarnas rörelser och pauser, plus luften efter ledtråden och efter det levande slutet; gisspausen 4 s, svaret och rösten orörda): `pussel-mix-6` 137 → 116 s, `pussel-mix-6b` 133 → 112 s (−15 %). De godkända äldre pusslen är oförändrade.

| # | Pussel | Bit 1 | Bit 2 | Bit 3 | Bit 4 | Bit 5 (avgör) | Svar | Levande | Bakgrund |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Badankan (054) | Något gult. | Något runt. | En liten vinge. | Ett litet öga. | En orange näbb! | En badanka! | gunga, pip | ljust rosa |
| 2 | Paraplyet (065) | Något rött. | Vita prickar! | En liten spets. | En pinne. | Ett böjt handtag! | Ett paraply! | gunga, regndroppar | ljust gult |
| 3 | Tandborsten (049) | Något blått. | Något långt. | Lite gult. | Vita strån! | Tandkräm! | En tandborste! | gunga, borsta | ljust gult |
| 4 | Vattenkannan (065) | Något grönt. | Något runt. | Ett handtag. | En lång pip. | Vattendroppar! | En vattenkanna! | gunga, plask | ljust rosa |
| 5 | Glassen (062) | Något rosa. | Något runt. | Små färgprickar! | Rutor. | En strut! | En glass! | studsa, mums | ljust blått |
| 6 | Vanten (064) | Något rött. | Något mjukt. | Vita prickar. | En vit kant. | En tumme! | En vante! | studsa, klapp | ljust grönt |

Frågan *"Hmm … vad blir det?"* kommer efter bit 3. Repliker att spela in: 30 ledtrådar + 6 svar (resten finns redan).

## Bilder

**Nya bilder (13):** äpplet, bilen, kon, grisen, katten, hunden, traktorn, flygplanet, brandbilen, pepparkaksgubben, julgranen, julklappen, kälken. De gamla är v1-krita och ser grova ut bredvid julbilderna, och några saknar en ledtråd (granen har ingen stjärna, paketet ingen rosett, pepparkaksgubben inget ansikte, kälken är för låg och bred för brickan).

**Behålls (7), gjorda i den nya stilen:** kaninen (Kanel v2, låst figur), tomten, tomteluvan, snöflingan, snögubben, gröten, julskinkan.

Google Flow, Nano Banana, 4:3, två tagningar per bild, 0 krediter. Stilreferenser: `assets/rekvisita/tomte/cut/tomte.png`, `assets/rekvisita/tomteluva/cut/tomteluva.png`, `assets/rekvisita/risgrynsgrot/cut/risgrynsgrot.png`.

Gemensam stil (läggs först i varje prompt):

```prompt
Images 1, 2 and 3 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE
```

Gemensamt slut:

```prompt
Very simple, round and friendly, like a toddler's wooden jigsaw puzzle picture. Every named part is clearly separate and easy to see. No text, no shading, no highlights except where named, no 3D, no ground, no shadow. A thick, clean, even white sticker border all around the whole subject. Centered, the subject fills about 85 percent of the frame with a little empty space around, plain pure solid white background. 4:3 landscape.
```

Motiv per bild (mitt i prompten):

| Pussel | Motiv |
|---|---|
| Äpplet | big round shiny red apple (#D8352A), seen from the side, with one soft white crayon shine spot at the upper left, a short brown stem and ONE bright green leaf on the stem |
| Bilen | small chubby red toy car (#D8352A) seen exactly from the side, driving to the right, a rounded roof with two light blue windows, one round yellow headlight at the front right, a small grey bumper, two round black wheels with grey hubs |
| Kon | cute chubby cow seen exactly from the side, walking to the right, white body with three big black spots, four short straight legs with black hooves, a pink udder under the belly, a thin tail with a black tuft at the back left, head at the right with a pink muzzle with two nostril dots, two tiny dot eyes, small ears and two small cream horns |
| Grisen | cute round pink pig (#F2A0B5) seen exactly from the side, walking to the right, four short legs, a small curly tail at the back left, head at the right with two small floppy ears, a tiny dot eye and a big round darker pink snout with two nostrils |
| Katten | cute orange cat (#F08A2E) seen exactly from the side, walking to the right, a few darker orange stripes on the back, four straight legs, a long tail curving up at the back left, head at the right with two pointed ears, a tiny pink nose, two dot eyes and long thin dark whiskers |
| Hunden | cute brown dog (#A9683A) seen exactly from the side, walking to the right, four straight legs, a short tail pointing up at the back left, head at the right with ONE long dark brown floppy ear hanging down, a dot eye and a round black nose at the tip of the snout |
| Traktorn | chubby green farm tractor (#3E9A48) seen exactly from the side, facing right, a tall cab at the left with a big light blue window, a long hood at the right with a thin dark grey exhaust pipe standing up, ONE very big black rear wheel under the cab and ONE small black front wheel, both with grey hubs |
| Flygplanet | chubby red propeller toy airplane (#D8352A) seen exactly from the side, flying to the right, a round body, one round light blue window, a short red wing in the middle, a tail fin at the back left, a cream nose with a grey propeller at the front right, two small black wheels on thin legs underneath |
| Brandbilen | chubby red fire truck (#D8352A) seen exactly from the side, driving to the right, a grey ladder lying on the roof, ONE blue round light on top of the cab, a light blue cab window at the right, a coiled grey hose reel on the side at the left, one white stripe along the side, a round yellow headlight, two round black wheels with grey hubs |
| Pepparkaksgubben | gingerbread man cookie (#B8733A) standing, seen from the front, arms out, legs apart, a wavy white icing line along the edge, three round white icing buttons down the middle, two white dot eyes and a small white icing smile |
| Julgranen | simple Christmas tree with three soft rounded green tiers (#2F7D4A), a small brown trunk, five round red baubles (#D8352A) spread over the branches and a big yellow five-pointed star (#F5C542) on top |
| Julklappen | wrapped Christmas present box, a little wider than tall, red paper (#D8352A), a yellow ribbon (#F5C542) crossing the front vertically and horizontally, a big yellow bow with two loops sitting on top of the box |
| Kälken | small wooden toy sled seen from the side, facing right, a chunky red seat board, brown wooden runners with a big round upward curl at the front right, two short brown posts, and a yellow rope looped from the front curl, compact and not too wide |


### Mix 6 (2026-11-28)

Samma början och slut som ovan, motivet i mitten.

| Pussel | Motiv |
|---|---|
| Badankan | cute round yellow rubber duck toy (#F5C842) seen exactly from the side, facing right, a small round wing on its side, one tiny black dot eye, a short round orange beak (#F08A2E), no water |
| Paraplyet | open red umbrella (#D8352A) seen from the side, a round dome canopy with soft scallops along the bottom edge and a few big white dots, a small pointed tip on top, a straight thin brown shaft and a curved hook handle at the bottom |
| Tandborsten | one chubby toddler toothbrush lying flat, seen from the side: a thick rounded light blue handle (#5BA4E0) at the left with one small yellow grip patch, a short head at the right with a tuft of white bristles standing up, and a fat blob of white and mint green toothpaste on top of the bristles |
| Vattenkannan | chubby green watering can (#4FA35A) seen exactly from the side, a round body, a big curved handle on top at the left, a long thin spout at the right with a round yellow sprinkler head, three light blue water drops falling from it |
| Glassen | ice cream cone seen from the front, standing upright: one big round pink scoop (#F2A0B5) with tiny colourful sprinkles, on a light brown waffle cone with a criss-cross pattern |
| Vanten | one chubby red knitted mitten (#D8352A) seen flat from the front, the thumb sticking out to the left, a row of small white dots across the middle and a thick white cuff at the bottom |
