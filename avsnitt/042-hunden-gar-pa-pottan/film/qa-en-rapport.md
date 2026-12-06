# QA – avsnitt-042-en.mp4 (Christmas Potty!, engelska)

Granskat 2026-12-06, `--snabb`-ihopsättningen från 6 dec 12:47 (5:08). Fixarna är gjorda och filmen är ihopsatt igen 2026-12-06 (den förra ligger i `film/aldre/avsnitt-042-en-fore-qa.mp4`).

**Klar för slutrenderingen i molnet: ja.** Allt som bör fixas är fixat. Resten är noteringar och två förslag som Sanna avgör.

## Fynd

| Tid | Vad | Allvarlighet |
|---|---|---|
| 4:13,8 | Hundens fniss (`vov-fniss-1`, 0,3–0,98 s in i rad 37) låg över Shannys "[laughs] Ha-ha!" i början av "Bubbles on that little nose!". Whisper hörde inte "Ha-ha" alls i filmen. **Fixat:** repliken och plasket (som gnuggar bort skummet, `lo(1)`) 0,8 s senare i rad 37 (`E37` i `storyboard/rader.mjs`, bara engelska → `scener/rader-en.json`: 0,6 → 1,4 s, plask 3,55 → 4,35 s). Fnisset slutar nu 0,4 s före Shanny. Rad 37 renderades om lokalt och skarvades in. | bör fixas → fixat |
| 1:39,8 | Bara 0,5 s mellan "Gulp, gulp… all gone!" och "Whoa! So much water!" (under 0,6 s). **Fixat:** #17 och fnisset efter 0,1 s senare i rad 12 (`E12`, bara engelska: 3,46 → 3,56 s). Hundens blick ner på magen följer repliken (`mo(1)`), så rad 12 renderades om lokalt och skarvades in. | bör fixas → fixat |
| 0:10,2–0:13,2 | Ritintrot: kritan har ritat pottans kontur klart och svajar på väntplatsen 3 s innan "Hmm… what's it going to be?". Karolen och kritljudet ligger under, så det är inte tyst. Samma i svenska luckan 17 (rad 01a är orörd i engelskan). | notering |
| 4:31 | "Let's give the puppy a clap!": klappen (`klapp-1/2`, 4:31,5) syns knappt, tassarna är bakom handfatet i helbilden. Samma i svenskan. | notering |
| 4:51,6 och 4:56 | Hundens hej då (`vov-hejda-en`) hörs som orden "Bye-bye!" och "Bye!" efter Shannys repliker. Avsiktligt (engelska hundljud som 021 och 036), och det ligger efter Shanny med luft. | notering |

## 1. qa-film.sh

- Längd 308,3 s (5:08) före fixarna, I −14,7 LUFS, true peak −1,5 dBFS. Efter fixarna: se slutet av rapporten.
- svart: 5:00,2–5:01,7 (kritirisen + svart före prenumerera-kortet) och 5:07,5–5:08,2 (slutet). Båda avsiktliga.
- fryst >3s, tyst >3s, färgomfång, boil kod, krita kod, röst tvärt vid klipp (18 klipp): tomma.
- boil film: median 1,1 px/s (gräns 4,0), tom.
- röst rader / röst filer: tomma, men `qa-scen.py` läser `scener/rader.json` (svenskan). Shannys filer och `rader-en.json` är kollade för hand nedan.

## 2. Röst (whisper large-v3-turbo, `-l en`)

- Alla 52 Shanny-filer i `assets/ljud/roster/hunden-gar-pa-pottan-en/` var för sig: texten stämmer med `en/rost.txt` ord för ord, inget är avklippt i början eller slutet. Rad 51–52 (snön, dansen) finns inte i den svenska scenen heller (raderna 43–44 är borttagna där), så de saknas med rätta.
- Hela filmen (med `-mc 0`, annars upprepar whisper "Gulp, gulp" i en slinga efter 1:20): alla repliker finns, i rätt ordning, utom "Ha-ha!" som fnisset dolde (fixat) och sucken "Ahhh" som whisper inte skriver ut.
- Inga svenska ord eller ljud. Hundens "Yeah!" (`vov-ja`) och "Hi!"/"Bye-bye!" är engelska.
- Introts "Little Animal Stories!" hörs först, prenumerera-kortet sist.

## 3. Tempo

- Mätt ur `scener/rader-en.json` och filernas längd (scenens tid = introt 5,2 s + radernas tider utan rad 00, kontrollerat med korskorrelation mot filmen på fyra repliker).
- Kortaste pausen mellan två Shanny-repliker är nu 0,6 s. Den enda kortare (0,5 s, 1:39,8) är fixad.
- Inga hundljud över Shanny längre (fnisset i 4:13,8 var det enda). Alla `vov-*` slutar minst 0,4 s före nästa replik.
- Pauser över 4 s mellan replikerna: ritintrot (5,7 s och 4,6 s, kritan ritar och barnet gissar), "Hi there, little puppy!" före (5,6 s, hunden går in), glaset (8,6 s, kritan ritar glaset och hunden tar det), kritan ritar pottan och toarullen (4,2 s vardera, gisspaus), "Ahhh" (4,1 s, hunden sätter sig), "Where's the toilet paper?" (6,0 s, barnet letar), "Do you know what's next?" (4,0 s, barnet svarar) och klappen (5,6 s). Alla har handling eller en avsiktlig paus för barnet.

## 4. Bild (3 bilder/s över hela filmen, 6/s runt glaset, potta-papperet, pallen och klappen)

- Introt *Little Animal Stories!* med hunden på bokomslaget, 5,2 s, sedan papperet och kritan.
- Ritintrot (pottan), hunden går in, tomteluvan i närbild på "cozy Santa hat", bollen rullar in under pallen före "Uh-oh!", flämtandet på "thirsty".
- Glasen: kritan ritar, vattnet stiger, hunden dricker på "Gulp, gulp" och håller det tomma glaset på "Want some more water?". Tre gånger, rätt.
- Kissnödig, kritsvepet till badrummet, kritan ritar pottan (fylls på "A potty!"), hunden kliver upp på "Quick, quick!", blundar på "Ahhh".
- Toarullen ritas, rullar iväg och hamnar vid pallen; närbilden på "There it is!". Hunden hoppar ner, papperet i pottan på "plop".
- Pallen: hunden hoppar upp bakom handfatet (ovanför pallen, inte genom den) före "Up on the step stool". Tvätten, skummet på nosen, handduken, kritsvepet tillbaka, bollen ("Bounce!"), vinkningen och kritirisen.
- Det engelska prenumerera-kortet (Subscribe, fjärilen, klockan) sist efter svart.
- Inget går genom något, inga frysta bilder, ingen figur som snurrar.

## 5. Ljud

- Shanny ligger över karolen och badrumsljudet i hela filmen. Effekter under repliker är desamma som i den godkända svenska luckan (boing under "Look at you play!" och "Uh-oh!", rullen under "The roll is rolling away!", kranen lågt, 0,55, under tvätten); nivåerna är uppmätta per fil i `NIVA` i scenen.
- Inga klick eller avklippta effekter.

## 6. Språk (`en/rost.txt` mot `rost.txt`)

- Naturlig amerikansk engelska för små barn, korta meningar med upprepning ("Gulp, gulp… all gone!", "Scrub, scrub… all clean!"). Inte ordagrant översatt: "Ingen potta!" → "There's no potty!", "Vad bra att du går på pottan!" → "Yay! Pee in the potty!", "Vi tvättar händerna" → "Time to wash paws!".
- Inga djurnamn ("little puppy"), inget "What can it be?" (#02 är "what's it going to be?"), ingen tack-fråga (#24 och #32 är "Thank you, crayon!").
- Det som sägs syns när det sägs (se 4).
- Förslag (Sanna avgör, ingen ändring gjord):
  - #47 "Clean paws! Let's give the puppy a clap!" betyder att vi applåderar hunden, medan det är hunden som klappar i bild (och klappen syns knappt, se tabellen). Fungerar för barnet som klappar med, men "Clean paws! Clap, clap!" eller "Clean paws! Yay, puppy!" skulle passa bilden bättre. Kräver en ny tagning.
  - #37 "A piece of paper." är lite stelt; "Here's some paper!" låter mer som en förälder. Kräver en ny tagning.
