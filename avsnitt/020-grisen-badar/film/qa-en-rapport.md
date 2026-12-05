# QA – avsnitt-020-en.mp4 (Pig Takes a Bath)

Granskad 2026-12-05 (Claude, bara granskning: inget ändrat, renderat eller committat).
Filen: 1920×1080, 30 fps, 278,1 s (introt 0–5,2, scenen 5,2–271,3, prenumerera-en 271,3–278,1). Renderad 2026-12-04 21:57, utan badrumsljudet.

**Klar att ladda upp: ja** – inget som måste fixas. Två saker att lyssna på (topp −1,3 dBFS och de täta starterna på två repliker), resten är noteringar.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 0:59 och 2:37 | True peak −1,3 dBFS (målet högst −1,5). Topparna är grisens grymtningar (noff-gullig) vid 0:59,6 och 2:36,9, inte Shanny. AAC-kodningen går över limitern (0,76). Marginellt; YouTube normaliserar ändå. | bör fixas (kan vänta) |
| 0:19,6 och 1:40,8 | `03-en-gris` ("Oh! A little piggy!") och `29-bubblor` ("And bubbles!") går från −32 till −12/−16 dB inom 10–20 ms i början av filen: tät start, möjligen ett kort avklipp på "Oh"/"And". Whisper hör båda orden hela. Lyssna en gång. | notering |
| 2:10,6 | Plasket (`plask-1`) ligger mitt i "Into the tub" (Shanny 2:09,0–2:12,2); badankans pip kommer 0,1 s efter "splash!". Samma upplägg som den godkända svenska versionen, rösten hörs tydligt. | notering |
| 2:10,0–2:10,3 | Grisen landar precis bakom båten: båten skymmer benen en kort stund på väg ner. Båten ligger framför i djupet, inget går genom kanten. Samma i svenska. | notering |
| 2:06 | Grisen på översta steget: skuggellipsen under fötterna är bredare än steget och sticker ut lite mot badkaret (svag grå linje). Syns bara i helbild. | notering |
| 4:30,5–4:31,5 | 1,0 s svart mellan kritirisen och prenumerera-kortet (scenens 0,6 s svart + kortets öppning). Väntat enligt receptet. | notering |
| hela scenen | qa-scen: boilen i koden är `5/zoom` (regeln 2,5/zoom) och kritan är egen kod, inte `kritan-ritar.js`. I filmen mäts boilen till 0,0 px/s (gränsen 4,0), och kritan ser ut som i den godkända svenska. | notering (rätta vid nästa omrendering) |
| 0:00–0:05 | Introt (*Little Animal Stories!*, grisen vinkar i fönstret) mäter −12,8 LUFS mot −14,4 för scenen; Shannys "Little Animal Stories!" hörs tydligt över musiken. | notering |
| 1:00,0–1:01,1, 1:45–1:48 m.fl. | Grisens grymtningar transkriberas som "Oink" av whisper: inga svenska "nöff" eller andra svenska ord hörs någonstans. | ok |

## 1. qa-film.sh

- **färgomfång:** tomt
- **boil kod:** `scener/badet/index.html: 5/zoom > 2.5`. Scenen delar boilen med zoomen men med 5 i stället för 2,5. **boil film:** median 0,0 px/s (gränsen 4,0), så i filmen syns ingen stark boil. Notering: rätta till 2,5 nästa gång scenen renderas om.
- **krita kod:** `intro/index.html` och `scener/badet/index.html` har sin egen krita, inte `kritan-ritar.js`. Regeln gäller från 052; 020 är äldre och "rättas när det renderas om". Den engelska versionen renderade om scenen utan att byta, men kritan ser ut som i den godkända svenska. Det svenska introt används inte i EN. Notering (bör tas vid nästa riktiga omarbetning).
- **röst tvärt vid klipp:** tomt (4 klipp)
- **kontaktark:** `film/avsnitt-020-en-qa.jpg`
- längd 278,1 s, I −14,4 LUFS, Peak −1,3 dBFS
- **svart:** 270,47–271,47 (iris → prenumerera, väntat) och 277,33–278,0 (kortets slut, väntat)
- **fryst >3 s:** tomt
- **tyst >3 s:** 28,5 (3,5 s, grisen kommer in efter "Hi there"), 132,5 (3,4), 161,2 (3,3), 181,1 (3,7), 211,0 (5,1 s, "Can you see the mud?" – avsiktlig paus), 232,9 (7,4 s, "Can you blow a bubble?" – avsiktlig paus för barnet), 266,3 (5,4 s, iris + svart). Alla är manusets pauser eller slutet, inget ljud saknas.

## 2. Röst (whisper large-v3-turbo, `-l en`)

Alla 34 inspelade repliker i `en/rost.txt` finns med, i scenens ordning (26 efter 05, 27–29 efter ankan, 30 före hoppet – samma ordning som den svenska). Inga saknade, inga extra:

- Whisper skrev en extra "Bye-bye, little boat." vid 4:23,9, men omtranskribering av bara 4:21–4:30 ger bara "And goodbye, little boat." – en whisper-upprepning, inte ljud i filmen.
- Whisper skrev "Thank you." över prenumerera-kortet: kortet har ingen röst (README), också en hallucination i musiken.
- "Fff…" i 24 ("Fff… pop!") transkriberas inte (blåsljud), "pop" sitter där bubblan spricker (4:00,5).
- Inga "Hee-hee" (14 är "Ha-ha!"), inga "…"-avklipp: alla filer slutar i tystnad (−37 dB eller tystare i sista 60 ms), 01 är 054:s godkända tagning.
- Inga svenska ord (hej, ja, nej, tack, nöff) hörs.
- Inga repliker överlappar varandra.

## 3. Tempo

Uträknat ur `rader.mjs` (EN=1) och röstfilernas egna längder: kortaste luckan mellan två Shanny-repliker är **1,6 s** (07→08 vid 0:56, 31 efter 25 vid 4:22) och 1,8 s (34→35 vid 3:43). Inga repliker följer direkt (<0,4 s) på varandra. Grisens svar efter frågorna kommer 0,76–0,86 s efter Shannys sista ord (1:20,9, 1:51,0, 0:59,6), så reaktionsslagen finns.

## 4. Bild (6 bilder/s runt varje rörelse och klipp)

Tittat på: introt och bokens uppslag (0–4), kritsvepet in (4–6), ritintrot och inzoomningen (20–24), grisen trippar in (24–28), klippen till golvet och tillbaka (37–47), kranen och skummet (43–50), ankan ritas och fylls (72–80), båten ritas och landar (87–96), bubblorna (100–104), pallen steg för steg (119–131), hoppet i 10 bilder/s (129,4–131,4), sjunka och komma upp under ankan (164–176), ankan glider ner (176–180), skrubba trynet och öronen (186–203), fläcken på kinden och skrubben (210–227), bubblan och ploppet (236–244), leken och hej då med vinken (248–268), kritirisen (267–271) och prenumerera-kortet (271–278).

- Inget går genom något: tassarna står på stegen, hoppet går över kanten, ankan glider ner framför ansiktet (inte genom), armen med tvålen kommer upp ur skummet, vinkande armen är bakom kroppen.
- Ingen figur snurrar, inget svart/grått mitt i, ingen frysning.
- Line boil svag, vita kanter tunna och lika (badkaret, pallen, ankan, båten, grisen).
- Munnen: grisen pratar inte; inga munrörelser utan ljud.
- Introt: *Little Animal Stories!* med grisen i fönstret, turkosa bokstäver, kritan på golvet, boken slår upp och kameran glider in i sidan → kritsvep → papperet. Ingen svensk text någonstans.
- Prenumerera-kortet är det engelska (*Subscribe*, Fia, klockan) och ligger sist, efter kritirisen.

## 5. Ljud

- Badrumsljudet är borta (scenen lägger det bara när `!EN`, och det hörs inte i tystnaderna).
- Kvar och hörbart: kritan som ritar, skogsljudet under ritintrot, stegen, kranen, plasken, badankans pip, grisens grymtningar, skrubb, tindra/glimt, plopp och prenumerera-kortets effekter.
- Loudness: hela filmen −14,4 LUFS (mål ca −14), LRA 12,4. Introt −12,8, scenen −14,4, prenumerera −19,7 (bara effekter). Musiken i introt dränker inte Shanny.
- True peak −1,3 dBFS: se tabellen.
