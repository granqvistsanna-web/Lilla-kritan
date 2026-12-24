# Kritans ABC V – recept 3: Valen vattnar sitt frö

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och planen i `plan-recept-3.md` (V: ingen rigg, förslag valen). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: meningen, orden, replikerna och Flow-prompterna godkända av Sanna 2026-12-06 ("Ja, alla tre"). Valen är kompisen. Malins och Olivias repliker skrivna (`malin-v-recept-3.txt`, `olivia-v-recept-3.txt`). Flow-bilderna gjorda 2026-12-06, väntar på Sannas val. Malin och Olivia inspelade och delade 2026-12-06 (se *Röster*). Scenen byggd och rättad 2026-12-22 (se *Bygget*). Förhandsvisningen (`abc-v-recept-3.mp4`, 4:29, 960×540, med prenumerera-kortet) ligger under Att granska som `ABC-v3` sedan 2026-12-23. Återstår: Sannas godkännande, sedan slutrenderingen i 1080p.**

**Feedback 2026-12-23** (Sanna, 1:53: *"make whale look more like real whale"*): tre förslag i den riktiga scenen, `valforslag/`, på feedbacksidan som `ABC-v3-val`. Alla är valen från sidan ur `assets/karaktarer/valen-vilma/sida/` med nosen mot krukan: 1 rund (`valen-sida-a`), 2 lång (`-b`, Sannas val i 089), 3 står på stjärten (`-c`, Claudes förslag: samma hållning som i dag, kan böja sig över krukan, hoppa och dansa). **Sanna valde 3, "på stjärten".** Byggt samma dag i `index.html` (förra scenen `aldre/index-fore-sidoval.html`, förra filmen `aldre/abc-v-recept-3-fore-sidoval.mp4`):
- Valen är ett nät (`valMesh`, som uttern i U) av två delar, kropp och fena (`sida/delar-c.py`). Stjärtfenan står kvar på golvet, kroppen böjer sig över den, huvudet nickar för sig, fenan vinkar och kommer lite efter kroppen. Ansiktet ritas i kod.
- Uttrycken, poserna och tiderna kommer fortfarande ur riggen `valen-vilma`, så repliker, ljud och längd är desamma som förut (262,49 s, samma ljudlista).
- Kritan ritar konturen ur den nya bilden (`valen-sida-c-kontur.json`), med lika många streck och samma tider. Puffen och fontänen kommer ur blåshålet.
- Valen står 30 px längre från krukan, melonen 72 px längre åt höger, och kannan flyger högre så att den går fri över valen.

**Meningen:** Valen har en liten kruka med ett frö som just har tittat upp. Den lilla grodden hänger, jorden är torr. Valen försöker spruta vatten, men det kommer bara en liten puff luft. Malin ber kritan rita något med vatten, på V. Kritan ritar fel (en badanka: den vill också bada, men det finns inget vatten i den, hej då!). Kritan ritar en vattenkanna, som lutar sig och strilar på grodden. Grodden reser sig och växer till en lång ranka över golvet, och längst ut sväller något runt och grönt. Det är en vattenmelon! Valen har odlat en vattenmelon.

Orden är **val, vattenkanna, vattenmelon**. Badankan är den udda både i berättelsen och i muren.

Handlingen är *Vattna* (odla, få något att växa), som ingen bokstav har haft.

## Varför valen

| Kompis | För | Emot |
|---|---|---|
| **valen** (vald) | Små barn känner igen den direkt, ingen V-bokstav i serien har en kompis som liknar den, den kan stå på stjärtfenan som ett mjukt gosedjur (en kropp, två fenor, stjärtfenan som fötter) och riggas som ormen och quokkan. Valens fontän ger en egen liten skämtstund (*pff, bara luft*) och knyter ihop den med vattnet | En val på ett golv är en lekvärld, inte havet. Den behöver en ny rigg |
| valpen | Lätt att förstå, står bra | Barnet svarar *"hund!"*, och H har redan hunden som kompis |
| vargen | Känd ur sagor | Är skurken i sagorna, *inget läskigt* |
| valrossen | Rolig att se på | Få små barn känner till den |
| vattenmelonen som figur (som jordgubben i J) | Ingen ny djurfigur | Orden blir *vattenmelon, vattenkanna*, och melonen kan inte vara överraskningen |

Valen ger de bästa tre orden: alla tre känner små barn till (*val*, *vattenkanna* från sandlådan, *vattenmelon*), och de hänger ihop i en enda liten berättelse om vatten och att växa.

**Andra ord om Sanna vill byta:**
- **Val, vattenkanna, vindruvor:** rankan får en klase vindruvor i stället för melonen. Ingen ny bild (`rekvisita/druvor` finns), men en klase som växer fram är mindre överraskande än en stor melon som rullar.
- **Val, vante, vagga** eller andra par utan vatten gav ingen berättelse där valen behövs.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | **ny:** valen, en v2-figur (`karaktarer/valen-vilma`, internt namn, sägs aldrig), riggas med `lk-figur` som quokkan i Q: en rund, mjuk blå val som står upprätt på stjärtfenan, sedd framifrån, två små fenor som armar, ett litet blåshål på toppen, ljusa ränder på magen. Ansiktet i kod | nej, Flow-bild nedan, sedan rigg |
| Krukan | **ny:** en liten terrakottakruka med mörk jord, ingen växt. Grodden (en kort stjälk och två runda blad), rankan och bladen ritas i kod som kritstreck och poppar | nej, Flow-bild nedan (eller krukan i kod) |
| Kritan ritar fel, och den udda i muren | badankan `rekvisita/badanka` från 020, vänd åt vänster (mot valen), ögat i kod | ja (konturen görs med `kontur-bild.py` om den saknas) |
| Ord 2 | vattenkannan `rekvisita/vattenkanna` från *Kritans bok*, med kontur och detaljer (`cut/vattenkanna-kontur.json`) | ja |
| Ord 3 | **ny:** vattenmelonen, en hel, rund, randig grön melon som ligger på golvet, kontur med `kontur-bild.py` | nej, Flow-bild nedan |

**Bokstaven V:** vinröd `#9E2F4F` (förslag; ingen bokstav har haft den, plommon i K ligger närmast). Versalen V ritas i ett drag: snett ner till spetsen och snett upp igen. Gemenen v: samma, mindre. Ansiktet sitter där de två benen möts ovanför spetsen (mät `HUVUD`). **`UDDA = 2`**: badankan uppe till vänster i muren. **Gömleken slutar i mitten.**

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | V-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita V:et på *"Titta"*, det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ve! · Hej på dig, Ve! · Ska vi leka tillsammans, Ve? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Valen | Konturen, fenorna, stjärtfenan, blåshålet och magens ränder (frågan på blåshålet), paus 3,3 s | Hmm … · Vem är det? · En val! · Val börjar på Ve! | `p-v-v-val`, `x-ja` |
| | Valen hoppar åt vänster på stjärtfenan och vinkar med fenan | Hej hej, valen! | |
| 3 Viljan | Krukan glider in från höger och stannar bredvid valen. En liten grodd med två blad hänger i torr jord. Valen tittar ner, nyfiken | Titta, en liten grodd! · Valen har satt ett frö. | |
| | Närbild: grodden hänger ännu mer. Valen ser ledsen ut | Oj! Grodden är törstig. | |
| | Valen sträcker på sig och sprutar ur blåshålet: bara en liten vit puff, *pff*. Valen blinkar förvånat | Valen sprutar … Pff! Bara luft. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något med vatten? | |
| | Valen lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, valen? · Ska det börja på Ve? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar badankan till höger om krukan: konturen, stjärten, näbben (frågan på näbben) | Hmm … · Vad blir det? · Badanka? · Oj, en badanka! | `x-undrar`, `x-nej` |
| | Badankan vickar glatt, *kvack*. Inget vatten någonstans. Kritan vickar blygt. Valen skakar på huvudet. Badankan vickar ut åt höger | Ha ha! Busiga kritan! · Badankan vill också bada! · Badanka börjar inte på Ve. · Hej då, badankan! | |
| 5 Vattenkannan | Kritan ritar vattenkannan ovanför krukan: konturen, handtaget, pipen, strilmunstycket sist (frågan på strilmunstycket) | Vi provar igen! · Något med vatten, på Ve, tack! · Hmm … · Vad blir det? · En vattenkanna! · Vattenkanna börjar också på Ve! | `p-v-v-vattenkanna`, `x-ja` |
| | Kannan lutar sig av sig själv över krukan. Korta droppar strilar ner i jorden, *stril* | (ingen replik, borttagen: Sanna 2026-12-23) | |
| | Grodden reser sig, bladen blir större. Valen jublar | Titta! Grodden växer! | |
| | Valen nickar till kritan. Kannan rätar upp sig och glider åt sidan | Tack, kritan! | |
| 6 Vattenmelonen | En lång ranka slingrar sig ut ur krukan åt höger längs golvet, stora blad poppar fram ett i taget. Längst ut sväller något runt och grönt, en rand i taget (frågan, paus 3 s) | Rankan växer och växer! · Vad blir det? | |
| | Det runda poppar upp till en stor randig melon, *pop* | En vattenmelon! · Vattenmelon börjar också på Ve! | `p-v-v-vattenmelon`, `x-ja` |
| | Melonen lossnar och rullar lugnt längs golvet fram till valen och stannar | Så stor! | |
| | Valen hoppar av glädje, och den här gången sprutar den en liten glad fontän av kritstreck | Valen har odlat en vattenmelon! | |
| 7 Leken | Krukan och rankan glider ut. Vattenkannan och vattenmelonen hoppar in på sina klossar där de står (ingen vänder sig). Gömleken: valens kloss slutar **i mitten**. Muren: `UDDA` 2, badankans kloss uppe till vänster. Muren replik för replik som i L (receptet 2026-12-06) | Nu leker vi med klossarna! · Titta noga på valen. · Var är valen nu? · Där är valen! · *(muren byggs)* Val, vattenkanna, vattenmelon. · Oj! Vad gör kritan? *(kritan knuffar, klossen dunsar ner)* · Ha ha! Busiga kritan! · En val! · En vattenkanna! · En vattenmelon! · Badanka? · Vilken börjar inte på Ve? *(paus, sedan `x-nej`)* · Badanka börjar inte på Ve. · Hej då, badankan! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Discot på instrumentalen `disco-funkig.m4a` i en bild: kompisen dansar ett nytt steg per fras (`DANS_STEG`), klossarna bygger pyramiden, bokstäverna först i slutet i lila. Slutet som L (receptet 2026-12-06) | Val, vattenkanna, vattenmelon. · Alla tre börjar på Ve! · Nu blir det disco! · Titta, valen dansar! · Hej då! Vi ses! | `x-hejda` |

## Att tänka på i bygget

- **Valen är ny:** Flow-bild (ansiktslös), Sanna väljer, sedan `lk-figur` (kropp, två fenor som armar, stjärtfenan som fötter, långa rötter, ansiktet i kod). Den går inte, den hoppar lugnt på stjärtfenan som ormen i O (*figurer snurrar inte*). Sanna godkänner riggen innan scenen byggs.
- **Vattnet är lite och stilla:** dropparna från kannan är korta kritstreck i kod, som regnet i P, ca 2 s. De faller ner i krukan och slutar i jorden, inte på golvet och inte genom krukans kant. Inget vatten rinner. Valens fontän i slutet är några ljusblå kritdroppar som stiger och bleknar, ca 1 s, och puffen i del 3 är vit luft, inte vatten.
- **Kannan häller utan tass:** den lutar sig själv (vicka i `levande()`), som osten som hoppade upp på tallriken i O. Pipen pekar ner mot krukan, och kannan går inte in i krukan eller i valen.
- **Rankan:** ett tjockt grönt kritstreck som växer ut ur krukan och längs golvet åt höger (som kritan ritar, men utan krita), bladen poppar med `pop`. Den ligger på golvet bakom valen och bakom melonen. Den blir aldrig tät eller snårig.
- **Melonen gissas utan teckning**, som pingvinen i P: den sväller fram, frågan och pausen kvar, sedan poppar den. Melonen rullar lugnt och stannar vid valens fötter, den rullar inte in i valen.
- **Badankan** står till höger om krukan och tittar mot valen (bilden är vänd åt vänster). Den har inga ben: den vickar ut åt höger som kon i B (*går ut vaggande*), utan att vända sig.
- **Storlekarna:** valen 430 px hög i plattan som de andra kompisarna. Krukan lika hög som valens mage. Melonen ungefär hälften så hög som valen (stor för att vara en melon, men inte en jätte). Kannan som i *Kritans bok*, lite större.
- **Läten:** valen behöver ett eget mjukt läte (Openverse först, ett lågt, glatt *ooo*; aldrig `brum-glad` från björnen om det går att undvika), `pff` för puffen, `kvack-glad` för badankan (finns), `stril` (Openverse) för kannan, `pop` för bladen och melonen. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** P mitten, Q vänster, U höger, V **mitten**: `START = [valen, vattenkannan, vattenmelonen]`, bytena `[0,1], [1,2], [1,2]` enligt receptet. Kannan och melonen får inte byta sida på väg in i muren; kör `krock.mjs`.
- **Uttal:** *Ve* i Malins manus är bokstavsnamnet. Olivia får `language_code sv` från början.
- **Ingen danssång** (receptet 2026-12-06): discot går på `assets/ljud/musik/disco-funkig.m4a` med `SANG` = `DISCO_TAKT` och `DANS_STEG` ur L, oförändrade; byt bara gemenens drag och ansiktets plats.

## Öppet

- **Vattnet:** receptet säger *aldrig vatten som rör sig*, men P fick regn i kod, och här är det bara korta droppar i 2 s och valens fontän på slutet. Vill Sanna inte ha vatten alls, faller hela berättelsen; då är *val, vante, vagga* inget bra byte, och V behöver en ny mening.
- **Krukan:** en ny Flow-bild eller en enkel kruka i kod.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för valen quokkan eller pandan och kaninen ansiktslösa (`assets/karaktarer/pandan-pim/premium/pim-faceless.png`, `kaninen-kanel/premium/kanel-faceless.png`), för krukan och melonen osten och paraplyet (`assets/rekvisita/ost/cut/`, `paraply`). Fyra tagningar av var, Sanna väljer.

**Valen** (först, eftersom den ska riggas):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little whale for a toddler picture book, standing upright on its tail fin like a soft plush toy, seen straight from the front: a round, egg-shaped body in soft sea blue (#4F86C6), a big pale cream-blue tummy (#DCEAF4) with four or five soft, curved, slightly darker grooves across it, a small round blowhole on the very top of the head, two small rounded flippers sticking out at the sides like short arms, clearly separate from the body, and a wide, rounded tail fin with two soft lobes at the bottom that it stands on like two flat feet. Round, soft and chubby, about as wide as it is tall. No face in the image (the eyes and smile are drawn in code). No water, no spout, no clothes, no text, no shading, no 3D, no shine. Centered, the whale fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```

**Krukan:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE small, round flower pot for a toddler picture book, seen straight from the side: a chubby terracotta pot (#D9774A) that is a little narrower at the bottom, with a slightly wider rounded rim at the top in a lighter terracotta (#E8946A), filled to the rim with dark brown soil (#5A3A2A) that shows as a soft flat oval on top. NO plant, no sprout, no flowers, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around. Centered with space around, plain pure solid white background, no shadow, no ground.
```

**Vattenmelonen:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE whole, round watermelon for a toddler picture book, lying on the ground, seen from the side: a big, slightly oval, chubby melon in fresh green (#5DAA4A) with wide, soft, wavy dark green stripes (#2F7A36) running from end to end, and a tiny short brown stem at one end. Whole, not cut, no slice, no seeds showing. Very simple, chunky and rounded. No leaves, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around. Centered with space around, the melon is about one and a half times as wide as it is tall, plain pure solid white background, no shadow, no ground.
```

**Gjorda 2026-12-06** (Flow, Nano Banana, 0 krediter, fyra tagningar var, utan format; `jamforelse.jpg` i varje mapp och alla tre i `bildval.jpg` här):
- valen: `assets/karaktarer/valen-vilma/original/vilma-1..4.jpeg`
- krukan: `assets/rekvisita/kruka-tom/original/kruka-tom-1..4.jpeg`
- vattenmelonen: `assets/rekvisita/vattenmelon/original/vattenmelon-1..4.jpeg`

**Valda 2026-12-06 ("Ja, dina förslag") och urklippta** (`egen_kant.py`, `tunn_kant.py`, kontur med `kontur.py`, `cut/<namn>-kontur.json`): valen 3 (`assets/karaktarer/valen-vilma/cut/vilma.png`, kant 16), krukan 1 (`assets/rekvisita/kruka-tom/cut/kruka-tom.png`, kant 14), vattenmelonen 2 (`assets/rekvisita/vattenmelon/cut/vattenmelon.png`, kant 14).

**Riggen (2026-12-06, `lk-figur`, godkänd av Sanna 2026-12-06):** [`assets/karaktarer/valen-vilma/premium/uttryck.html`](../../../../assets/karaktarer/valen-vilma/premium/uttryck.html), gjord som Zebbes: fenorna ritade som breda stumpar, magen följer ansiktet, inga öron, ben eller svans (stjärtfenan är fötterna). Ansiktet i kod, samma API som de andra v2-riggarna (`?ark=poser`, `?rorelse=`, `?film=1`), kantklappen som standard, inga ryck (`ryck.mjs`). Testfilm `premium/vilma-testfilm.mp4` (git-ignorerad). Prompterna och stegen i `premium/prompter.md`. Internt namn `valen-vilma` (Sanna 2026-12-06), beskrivningen i [`karaktarer/valen-vilma.md`](../../../../karaktarer/valen-vilma.md).

Valen får en ansiktslös bild direkt (som quokkan), och `lk-figur` delar den i kropp, fenor och stjärtfena. Sanna godkänner valen innan den riggas.

## Röster

- **Malin:** `malin-v-recept-3.txt` (ca 60 repliker), en tagning via API som i N–Q: röst `zyfJspwEDo0sxPeFmtsn`, Eleven v4, `language_code sv`. Skrivs när manuset är godkänt.
- **Olivia:** `olivia-v-recept-3.txt` (9 klipp), röst `cLAH1kXlkAivJHxCW601`, v4, `language_code sv`:

```
x-glad  [happy] Ve!
x-halsar  [warm] Ve-e!
x-ja  [happy] Ve! Ve!
x-nej  [gently] Ve-e.
x-undrar  [curious] Ve?
x-hejda  [cheerful] Ve! Ve!
p-v-v-val  [playful] V, v, val!
p-v-v-vattenkanna  [playful] V, v, vattenkanna!
p-v-v-vattenmelon  [playful] V, v, vattenmelon!
```

- **Gjort 2026-12-06:** tagningarna i `produktion/ljud-original/roster/abc-v-recept-3/` (`malin-1.mp3`, 90,0 s; `olivia-1.mp3`, 13,0 s), röst, modell och inställningar som ovan (stability 0,5, similarity 0,75, en tom rad mellan replikerna). 60 klipp i `assets/ljud/roster/alfabet/abc-v-recept-3/` (Malin 51 i `malin-1/`, Olivia 9 i `olivia-1/`, alla kopierade till röstmappen). Malin delad med `dela-tagning.py`; `p-hmm` klipptes om för hand (12,00–13,02 s), eftersom den automatiska delningen kapade humningen. Whisper hör *Ve* som "V" och `n-ska-vi-leka` som "…tillsammans med?": lyssna. **Talnivån** (LUFS mot medianen −21,0): `p-hmm` −6,2, `p-badanka` −5,0, `p-vad-blir` −4,8, `p-vilken` −4,3; starkast `p-hej-hej-kort` +4,9. Olivia delad för hand vid pauserna (s): x-glad 0–0,63, x-halsar 0,91–2,49, x-ja 2,73–3,89, x-nej 4,22–5,46, x-undrar 5,95–6,33, x-hejda 6,64–7,77, p-v-v-val 7,99–9,13, p-v-v-vattenkanna 9,32–10,86, p-v-v-vattenmelon 11,05–12,68. Mot medianen −19,5 LUFS är `x-nej` −8,9 och `x-undrar` −5,9, `p-v-v-val` +4,1. **Efter receptet 2026-12-06:** `p-entill` och `p-vilken` används inte längre (inspelade, ligger kvar); `n-vad-gor-kritan` är L:s klipp, kopierat som i F–P.

## Bygget (2026-12-22)

- **Klosskrockarna** kom av ett namn: `melon.rull` (rullningen på golvet) är också klossarnas egen kvartsvarvsrullning i `klossO`, så melonens kloss lyftes 78 px och vreds. Rullningen på golvet heter nu `golvrull`. `krock.mjs`: inga krockar.
- **Ordningen i del 5:** kannan rätar upp sig och svävar över valen till golvet **innan** grodden växer. Förut växte grodden in i strilmunstycket och kannan svepte genom den. *"Tack, kritan!"* kommer efter *"Grodden växer!"* som i tabellen.
- **Dropparna** försvinner ner i jorden (de låg kvar som en blå klump), **knoppen** sitter i rankans spets medan den sväller, **luftpuffen** är större och tydligare, kritan står till höger om muren (`KRIT_MUR`, som P) och bilderna på klossarna är större.
- **Magen i riggen** (`valen-vilma/premium/uttryck.html`) sprack vid tredje randen när valen vände sig. Den skevas nu från skarven; utseendet är detsamma.
- **Fontänen** i del 6 är en riktig stråle i 1,1 s som bleknar innan den når ansiktet. **Fenorna** stannar på var sin sida när valen tittar åt sidan (`bada: 0` i `titta`). Den gula cirkeln före discot är borta (`FDANS[0]`).
- ***"V, v, …!"*** sägs inte (receptet 2026-12-06); de tre klippen ligger kvar oanvända.
- **Valens läte:** `val-1` (hej) och `val-2` (förtjust) ur 106. Fniss, suck, nyfiken, trumpen och frågande är kvar på `brum-gullig`.

## Grindar

1. Sanna godkänner kompisen, meningen, orden, replikerna och Flow-prompterna. 2. Valen, krukan och vattenmelonen i Flow, Sanna väljer; urklipp, kanter och konturer. 3. Valens rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur L:s scen (receptet 2026-12-06: nya muren och discot på instrumentalen) (valens rigg i stället för quokkans, krukan och rankan i stället för quilten).
