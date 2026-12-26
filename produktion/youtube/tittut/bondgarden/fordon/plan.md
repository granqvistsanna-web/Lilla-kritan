# 121 – Tittut med fordonen i sandlådan (plan)

**Avsnitt 121 sedan 2026-12-25** (Sanna: *"add a number id"*). Mappen ligger kvar här; `avsnitt/121-tittut-med-fordonen-i-sandladan/README.md` pekar hit.

**Status:** idén godkänd av Sanna 2026-12-17 ("Alla tre", tillsammans med snön och frukten). Malins tagning inspelad 2026-12-17 (v4, delad i `assets/ljud/roster/tittut/fordon-gard/`, källan `tagning.mp3` där; snittet mellan `namn-2` och `namn-3` flyttat för hand till 1,09 s, det föll mitt i "Tippbilen"). Första versionen byggd 2026-12-17 (`index.html`, ca 1:58 med slutkortet). **2026-12-18: portad till fframes** (`fframes/`, Sanna: nästa video i fframes), samma film, renderad på 75 s, på feedbacksidan som `tittut-fordon`; väntar på Sanna. Obs: ängen arkiverades 2026-12-17 efter att filmen byggts. Ur `produktion/youtube/kanal-en/usa-research-2026-12-17.md`, idé 3 (formatet lånat från korta tittut-sånger, inget annat).

**2026-12-18 (eftermiddag): flyttad till sandlådan.** Sanna: *"never use this bg. use the set up of kritans musik rather. maybe sand låda"* och *"show one fordon and then it will hide. but we wont see where it drives so its more suprising"*. Ny scen i Kritans musik-uppställningen (085:s sandlåda, three.js `sandladan/`, stillbilder i `sandladan/stillbilder.jpg`), exporterad till `fframes/data` och animerad i `fframes/`. Ny tagning (`rost.txt`, `assets/ljud/roster/tittut/fordon-sand/`); den gamla är `rost-gard.txt`. Varje runda: ett fordon kör in och tutar ("Där är traktorn!"), kör ut ur bild ("Borta!"), helbild på klosstornet, sandhögen och hinken, en ledtråd, kameran glider dit, "Tittut!". Runda 2 kikar i hinken först ("Nej, inte där!"). Uppe på feedbacksidan som `tittut-fordon`. **Senare samma dag:** fordonen är 3D-leksaker i trä (`produktion/sculta/fordon-tra/bygg.py`), tippbilen heter lastbilen, grävskopan gömmer sig bakom en mindre sandhög och kikar fram mellan högen och hinken, ljusare himmel utan kullar, småhögar och sandkorn i sanden, mer luft mellan gömställena. Sex repliker omtagna (`omtag-1.mp3`). **Tabellen och ängen-raderna nedan gäller den gamla versionen.**

**2026-12-18 (kväll), efter feedback 13:39:** ny ordning och mer retning (Sanna: *"make it more fun with teasing and maybe first they are behind sandhög and then hink suddenly and then coming in by the edge"*). Runda 1 grävskopan bakom sandhögen, runda 2 lastbilen skjuter plötsligt ut ur hinken, runda 3 traktorn: Malin kikar i hinken först (*"I hinken?"* … *"Nej, inte där!"*), ledtrådar vid klossarna, och traktorn kommer in från bildkanten nära kameran (den flyttas medan den är gömd bakom fyrkanten, så att vi inte ser vart den tar vägen). Varje runda: *"Var är …?"*, en kik med fordonets eget ljud, kameran glider dit, en kik till och en lång paus där barnet gissar, först sedan Malins fråga (0:26: *"let child guess first"*). Kameran glider mellan rundorna i stället för att klippa mellan två lika bilder (0:33). Egna leksaksljud per fordon från ElevenLabs (1:16): `traktor-leksak`/`traktor-kik` (urverk), `gravskopa-leksak`/`gravskopa-arm` (träspärr), `lastbil-leksak`/`lastbil-kik` (skramlande träklossar), prompterna i `produktion/ljud-original/effekter/fordon/prompter-sfx-tittut.py`. Hinken är lila. I slutet kör alla ut ur bild och kritringen sluter sig över den tomma vägen. Inga nya repliker: samma tagning, i ny ordning. Ca 2:16.

**2026-12-18 (kväll), feedback 17:17:** bakgrunden med en enda grön kulle och inga moln (Sanna: *"maybe add a green hill and no clouds visable"*), tunna vita kanter runt fordonen (*"add slight white rims to fordon"*, ett vitt skal i sandladan.js). 0:46: *"Oj! Nu gömmer sig lastbilen!"* och *"Kan du se var lastbilen tog vägen?"*. 1:26: Malin letar på två fel ställen innan klossarna (*"Är den i hinken?"* … *"Nej, inte där!"*, *"Är den bakom sandhögen?"* … *"Nej!"*, *"Ja! Traktorn! Bakom klossarna!"*). Sex repliker omtagna i ElevenLabs, de gamla i `fordon-sand/aldre/fore-0046`. Ca 2:24.

**2026-12-18 (kväll), feedback 22:37:** de ljusa vågstrecken i sanden borta (0:21: *"i dont like the white lines, remove them"*), och de vita kanterna runt fordonen också (*"remove them too"*, `VITA_KANTER = false`). Kullen tealgrön och en lägre, mörkare tealkulle framför med toppen åt vänster, blekare himmel (0:39). Kameran längre bort i alla närbilder och helbilden, så att sakerna får luft (1:00). Sandhögen gjord om till en riktig hög: bred rund topp, ojämn fot, knölar, sandkorn, fuktigare mot foten, i stället för kupolen med veck och streck (1:36); fortfarande bred nog att gömma grävskopan.

**2026-12-18 (sen kväll):** i runda 3 knuffar den gömda traktorn fyrkanten bakifrån (*"maybe a fordon drive on a kloss and the yellow circle roll away"*): duns, tornet rycker till, den gula cirkeln trillar ner till höger (klonk), rullar fram och stannar med framsidan mot oss framför fyrkanten, och ligger kvar där resten av filmen. Ledtråden före *"Bakom klossarna?"*, som nu kommer när cirkeln har rullat klart (`trilla()` i `lib.rs`). Ca 2:26.

**2026-12-19, feedback 23:17:** blåare himmel (0:50: *"try a more blue sky in bg"*, sandladan.js, exporterad om). Lastbilen skjuter ut ur hinken till x 1,24 och svänger av framför den, i stället för genom sandlådans högra kant (1:06: *"dont go through edge or move wall"*). Rundorna slutar när fordonet lämnat närbilden, inte först när det passerat sandlådans kant (det gav en lång tom stund vid 1:13). Runda 3 börjar med retning (1:13: *"more teasing hinting by one item then another then reveal"*): nosen sticker fram bakom sandhögen (högen buktar), sedan bakom hinken (hinken vickar), sist kör traktorn fram runt hinken och ut på vägen, *"Där är traktorn!"*. Inga nya repliker. På *"Tittut!"* backar traktorn fram bakom klossarna, till vänster om fyrkanten bakom trekanten, i stället för att köra in från bildkanten (1:51), och kör sedan runt trekanten och ut åt höger. Finalens traktor börjar utanför bild (1:54: den syntes i kanten av tornbilden innan kameran gled). Ca 2:29.

**2026-12-21, feedback 11:55:** traktorn kikar tre gånger i helbilden efter *"Var är traktorn?"* (1:25: *"more peeking and maybe first behind onething and then another and then from side"*): hela fronten med hytten till höger om fyrkanten, sedan vänder den gömd och kikar fram förbi trekanten till vänster (cirkeln vickar), sist en snabb kik från sidan med ett litet tut. Samma dag: kikarna gjorda längre (*"too small, I barely see the tractor"*), x −0,38, −1,13 och −0,36. Inga nya repliker. Ca 2:33.

**2026-12-22, feedback på versionen 21/12:** himlen mer mättad blå (0:22: *"make the sky blue a bit more blue saturated"*, `#45A6EE` i sandladan.js, exporterad om). Sanden på skopan (0:36: *"make sand fall a bit more natural"*) är 2 000 små korn i stället för en slät kupa som krympte: skopan skakar och tippar, sanden rinner nerför framsidan, faller i en stråle och blir en låg hög på marken, som ligger mellan hjulens spår och blir kvar (`sanden()` i `lib.rs`). Rundan blev 0,8 s längre. Inga nya repliker.

**2026-12-23, feedback 1:23** (*"can we make a slower version of this soundtrack and use?"*): musiken är `abc-bad-lang-langsam.m4a`, samma musik i 85 BPM i stället för 100, samma tonhöjd och volym. Bilden är oförändrad.

Recept v3 i [`format/tittut.md`](../../../../../format/tittut.md): bakom, under, i, ett bus per runda, klipp till närbilder, finalen. Ca 1:25 + 10 s slutkort. Short: runda 1 + finalen (`kort: [0, 'final']`), ca 30 s.

**Skillnad mot de andra tittut-filmerna:** tre fordon gömmer sig, ett per runda, i stället för ett djur. Varje runda börjar med ljudet och en del som sticker fram, som i [`format/kritans-fordon.md`](../../../../../format/kritans-fordon.md), så barnet lär sig namnet. Fordonen är statister (inget ansikte, pratar inte), så regeln om högst 3 figurer håller. Motorn (`tittut.js`) behöver en ny väg för en ny gömmare per runda och för retning med ljud + del i stället för öron.

- **Plats:** ängen (`assets/bakgrunder/angen/angen.png`) med ladugården, höet och tunneln som saker. Bondgårdens platta är v1 (en gul ladugårdsvägg med målad höstack) och passade inte; ändrat av Claude 2026-12-17.
- **Byggt utan tittut.js:** fordonen är inga riggade djur, så `index.html` har en egen liten tidslinje på `kit.js` och kortet kopierat ur `tittut.js`. Fordonen kör alltid bakom sakerna (fast djup). Grävskopan sänker armen bakom höet så att den ryms, och rullar fram en bit på "ut" så att skopan med hö syns. Sakerna poppar bort före finalen, så att "Så nära!" och tutet händer på den tomma ängen.
- **Musik:** tittut-jingeln och kortet i introt, `abc-bad-lang.m4a` (sedan 23/12 `abc-bad-lang-langsam.m4a`) lågt (ca 0,15–0,2) under. Ingen ny musik.

## Rundorna

| Runda | Gömställe | Fordon | Retas | Bus |
|---|---|---|---|---|
| bakom | ladugården (`ladugard`) | traktorn (`traktor-gron-v2`, korten från 082) | motorljud, bakhjulet sticker ut | – |
| under | höet, en stor höhög (`hotuss` förstorad) | grävskopan (riggen från 091) | höet buktar, skopan nickar | upp med hö på skopan, skakar av det |
| i | [tunneln](../../../../../rekvisita/tunnel.md) (`tunnel/cut/tunnel.png`, ny 2026-12-17) | tippbilen (riggen från 091) | flaket syns i ena änden och backar in | kommer ut i andra änden |

**Finalen:** traktorn kör fram mot kameran tills den gröna motorhuven fyller bilden, *"Så nära!"*, backar, tutar, *"Tittut!"*. Sedan tutar alla tre i rad, Malin säger namnen, hej då.

## Ljud
`tuta-tut`, `grav`, `brum`, `prassel-ho`, `pop`, `glitter`, traktor- och tippbilsljuden från 082 och 091. Inga krascher.

## Öppet
1. **Tunneln** finns (Flow, tagning 1 vald av Claude 2026-12-17, tagning 2 i `original/`). Valvens mått och hur tippbilen läggs mellan valvet och kullen står i `rekvisita/tunnel.md`.
2. Grävskopans och tippbilens riggar (`assets/rekvisita/gravskopa`, `tippbil`) ska vara godkända i 091 först.

## Repliker
[`rost.txt`](rost.txt). Engelsk titel (efter svenskt godkännande):
`Peekaboo Trucks! 🚜 Tractor, Digger and Dump Truck Peekaboo for Toddlers | Tiny Crayon TV`

## Att göra 28/12: ljudeffekterna

Sanna 2026-12-25: *"i like the fordon and malin lines but at one point there is bird sound instead of tractor honk. overall sound effect need work, but we can do that 28 dec"*. Fordonen och Malins repliker behålls.

- **Fågelljudet i stället för traktorns tuta:** hitta stället och byt. Tutorna går redan genom `leksakstut` (`b.tut`), inte `tuta-tut`. Misstänkta, i den ordningen: `pip` när traktorn backar i finalen (strax efter *"Så nära!"*, ca 2:07, `lib.rs` raden med `f[0].backa`), det svaga tutet i traktorns tredje kik (`b.tut(l2 + 0.4, 0, 0.5)`, ca 1:40) och `traktor-kik` (urverket). Fråga Sanna om tiden om det inte hörs direkt.
- **Hela ljudbilden gås igenom:** motorer, kikljud, sand, duns/klonk/rull, nivåer mot Malin och musiken.

## 2026-12-25: nytt utseende (prov C, byggt, väntar på granskning)

Sanna: *"place the items closer and sand pile a bit closer to viewer for some dimension. no edhes left and right to sandlåda. white bg"* och *"try some diffrent compositions, light and such. aim for stunning visuals and clear game"*. Fyra stillbildsprov A–D (`sandladan/prov-2026-12-25/alla.jpg`); Sanna valde **C** (*"Build C"*).

**C, som det är byggt** (`sandladan/sandladan.js`, fast, den gamla uppställningen finns bara i git):

- Enfärgad ljus bakgrund (först benvit `#FAF8F2`, se Bakgrundsfärgen), ingen himmel, inga kullar, inget gräs. Bara bakkanten kvar av sandlådan (tre plankor i rad ut ur bild).
- Sakerna tätt i en triangel i djupled: tornet bak till vänster (−0,52, −0,30), sandhögen främst i mitten (0,06, 0,14), hinken bak till höger (0,62, −0,26). Vägen framför högen (z 0,62).
- Kameran uppifrån (ca 20° ner), som en spelplan, bildvinkel 24° i helbilden. Solen snett bakifrån vänster, skuggorna faller mot oss. Ingen vinjett (den gjorde det vita grått i hörnen).
- Högen är högre och rundare (0,36 hög), annars syns grävskopan över den från den höga kameran. Starkare kontaktskugga under hjulen, så att fordonen står i sanden.

**Det som ändrats i leken** (`fframes/src/lib.rs`), för att uppställningen är en annan:

- Grävskopan står gömd med armen åt vänster. Första kiken: armen sticker fram till vänster om högen. Andra: armen rakt upp över toppen. Den kommer fram genom luckan mellan tornet och högen, mot oss, tömmer skopan framför tornet och kör ut åt vänster.
- Traktorn retas bakom högen (nosen i luckan mot hinken) och bakom hinken, i en låg bild snett från höger (annars syns den över sakerna). Efter "Där!" kör den vidare ut åt vänster. Bakom tornet kikar den höger, vänster, höger som förut; den kommer fram med nosen först till vänster och kör ut åt vänster.
- Den gula cirkeln rullar en kortare båge och stannar framför fyrkantens högra hörn.
- Ingen vänder på stället längre: riktningen följer sträckan (inte tiden), och de tre starter som förr snurrade fordonet (traktorn efter "Där!", traktorn efter tittut, lastbilen vid hinken) har fått riktiga vägar.
- Raden i slutet står lite glesare (skopan nuddade lastbilen).

**Kontroll:** `fframes/kontroll.py` räknar varje bildruta att inget fordon går genom tornet, högen, hinken, plankan eller ett annat fordon, och att inget vänder på stället (se `fframes/README.md`). Tom 25/12. Gömställena och kikarna är tittade på i täta bilder.

**Bakgrundsfärgen:** Sanna frågade *"what color should bg be?"*. Fyra toner i `sandladan/prov-2026-12-25/bakgrund.jpg` (benvit, ljusblå `#DDEFFB`, grädde, mint). Sanna först *"Keep white"*, sedan *"try another color"*, *"maybe light yellow"* och till sist *"ljusblå"*: sex färger i `bakgrund-2.jpg`, två ljusgula i `bakgrund-gul.jpg`. **Nu ljusblå `#CFE8F8`** (nr 1 i `bakgrund-2.jpg`). Väntar på Sannas ja. Filmerna i de tre färgerna ligger i `fframes/film/`: `fordon-c.mp4` (benvit), `fordon-c-gul.mp4` (ljusgul `#FFF6CF`), `fordon-c-bla.mp4` (ljusblå).

**Ljusare sand och mörkgrå grävskopa (25/12):** Sanna: *"maybe a bit lighter sand"* och *"maybe another color for grävskopa, dark gray or dark brown"*. Marken och vägen är ljusare (högen har kvar sin ton, så att den syns mot marken). Grävskopans kropp är mörkgrå `#4E535C` i stället för gul, bara i den här scenen (`KROPP` i `sandladan.js`, GLB:n i `produktion/sculta/fordon-tra/` är orörd); armen är orange och skopan grå som förut. Mörkbrun `#6A4630` provades (`sandladan/prov-2026-12-25/gravskopa-farg.jpg`) och låg för nära högen och plankan. Väntar på Sannas ja. Miniatyren visar den gula grävskopan och blå himmel: görs om när utseendet är godkänt.

**Förhandsvisningen** är `fframes/film/fordon-c-bla.mp4` (kort 121 på feedbacksidan). `fframes/film/fordon.mp4` är kvar som den uppladdade filmen (YouTube 20/1, mixarna läser den) tills C är godkänd; då renderas C dit, YouTube-filmen byts och kapitlen i `youtube.md` mäts om. Ljudet är orört (se 28/12 ovan).

## 2026-12-26: färgerna och scenen (v2, väntar på granskning)

Sanna 25/12: *"review in subsession and improve scene and colors of fordon"*. Före och efter i samma bilder: `sandladan/prov-2026-12-25/fore-efter-v2.jpg`. Vägarna, kameran, replikerna och ljudet är orörda (spåren är identiska bildruta för bildruta), GLB:erna är orörda.

**Det som var svagt:** grävskopans kropp lästes som svart och gick ihop med däcken, skopan var grå mot den bruna högen. Himlen, fyrkanten och flaket var blå alla tre. Klossarnas framsidor stod i skugga (solen är bakom dem) och blev grumliga, den gula senapsgul. Högen och plankan var tunga och bruna, högen var veckad i toppen som tyg och såg inte ut att vara av samma sand som marken. Prickarna i sanden var stora som fläckar. Hinkens handtag stack ut genom plasten och gick rakt genom lastbilens flak när den körde ut (1:04).

**Fordonen** (`F` i `sandladan.js`, alla färger på ett ställe):

| Del | Före | Efter | Varför |
|---|---|---|---|
| Grävskopan, kroppen | `#4E535C` | `#17A398` | blågrön (Sanna 26/12, se nedan); `#5C626C` var ett mellansteg som aldrig visades |
| Skopan | `#737378` | `#4A4F59` | tydlig mot himlen, högen och sanden den bär |
| Armen | `#ED8C2E` | `#17A398` | samma färg som kroppen (Sanna 26/12, se nedan); orange `#F5862C` var ett mellansteg |
| Traktorn | `#5CA84D` | `#52AC4B` | renare grön |
| Lastbilen | `#E35442` | `#DE4B3E` | renare röd |
| Flaket | `#619EE0` | `#5597DE` | lite djupare än himlen |
| Nav och avgasrör | `#EDCC9E` | `#FBDFB8` | ljusa mot däcken, inte sandfärgade |
| Däcken | `#2B2B2E` | `#2F2B30` | lite varmare |

**Scenen:**

| Sak | Före | Efter |
|---|---|---|
| Fyrkanten | blå `#86BCEA` | rosa `#F09FAF` |
| Trekanten | laxrosa `#F39486` | blå `#62A6E4` |
| Cirkeln | `#FFD666` | `#FBCB4C` |
| Hinken | `#B48CE0` | `#A686DA` |
| Handtaget | laxrosa `#F39486` | gult `#FBCB4C`, uppfällt över hinken |
| Plankan | `#C08A55` | `#D3A06C` |
| Sanden | `#F7DCA6` | `#ECD8B0` (blir ljusare och mindre gul i bild: ljushet 224 → 230 av 255) |
| Vägen | `#F1D09A` | `#E0C594` |
| Högen | `#D9B077` | `#E2B374`, len topp, mjukare fot, sand som rasat runt om |
| Himlen | `#CFE8F8` slät | kraftigare blå i krita med varmt dis mot kanten (Sanna 26/12, se nedan) |
| Himmelsljuset (marken) | `#FFFDF7` / `#EBD3AE` 2,0 | `#FFFFFF` / `#EFE6D8` 2,0 |
| Solen | `#FFF0D8` 2,6 | `#FFF4E2` 2,3 |
| Ljus framifrån | inget | `#FFFFFF` 0,9, utan skugga |

**Rosa fyrkant:** grävskopan stannar framför fyrkanten när den kommer fram, och traktorn gömmer sig bakom den. Mörkgrått och grönt syns bäst mot rosa, och blått finns då bara i flaket och den lilla trekanten. Blå fyrkant i samma nya ljus finns bredvid i `sandladan/prov-2026-12-25/fyrkant-rosa-eller-bla.jpg`; det är två värden i `F` om Sanna hellre vill ha den.

**Provat och bortvalt:** gräddvitt flak (för nära sanden), gul skopa (försvann mot sanden, och sanden på den syntes sämre), klarare och mer mättade färger överallt (blev skrikigt, inte lugnt), papperskorn i himlen (syntes som ränder), sand `#F9E2B4` i det nya ljuset (slog över i citrongult) och `#E2CBA0` (mörkare än Sannas ljusare sand).

**Kontroll:** `kontroll.py` ger "inget går genom något". Täta bilder på båda kikarna bakom högen, hinken när lastbilen kör ut och traktorn bakom hinken: allt är helt gömt mellan kikarna, och varje kik syns. Kontrollen räknar inte hinkens handtag, det är tittat på i bild.

**Förhandsvisningen** är `fframes/film/fordon-c-v2.mp4` (kort 121). `fordon.mp4` är orörd.

**Blågrön grävskopa och bakgrund i krita (26/12, natt):** Sanna: *"how can bg be nicer and look better?"*, *"aim for visually stuning and engaging video"* och *"the very dark grävskopa looks odd and should be green or red or something"*.

- **Grävskopan är blågrön `#17A398`, kroppen och armen** (Sanna: *"ska inte grävskopans arm vara samma färg som kroppen?"*; det är armen som kikar fram bakom högen, så den bär fordonets färg). Skopan är mörkgrå som förut. Traktorn är redan grön och lastbilen röd, och alla tre står i rad i slutet: blågrönt är grönt men går inte ihop med traktorn, och färgen finns inte någon annanstans i bilden. Röd (med orange lastbil), gul med röd arm och rosa finns i `sandladan/prov-2026-12-26/gravskopa-farg.jpg`; det är ett värde i `F`.
- **Väggen är ritad i krita** som allt annat (`vaggen()` i `sandladan.js`), inte en slät färg: kraftigare blå (`#A6D6F7`) som djupnar uppåt, och ett varmt ljust dis mot bakkanten så att himlen och sanden hör ihop. Väggen är 9 × 3 m i 6144 px (förr 14 × 6 m). Fyra prov i `sandladan/prov-2026-12-26/bakgrund.jpg`: A ljusblå (`F.himmel`) med samma toning, B två mjuka kullar ton i ton, C kraftigare blå (**byggd**), D trädgård i oskärpa (grumlig, bortvald). Byt med `?bgv=1|2|3|4` i stillbilderna och `BGV` i koden.

**Kvar för Sanna:** ja eller nej till utseendet, till rosa fyrkant, till blågrön grävskopa och till bakgrund C. Miniatyren visar fortfarande den gamla gula grävskopan och görs om efter ja.
