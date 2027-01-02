# ABC väska (Kritans ABC, recept 4, utkast)

Serien heter **ABC väska** sedan 2026-12-25 (Sanna). Före det hette den *Packa väskan*; filen och mapparna `packa-b` och `packa-k` har kvar det gamla namnet.

**Älgen ska iväg och packar en väska. Bara saker som börjar på filmens bokstav får följa med.** En bokstav per film, ca 4:20, 16:9. Älgen **springer och hämtar** en sak i taget, håller upp den och visar den för bokstaven, och kastar den i väskan. När saken landar klipper vi till väskan uppifrån, där varje sak har sitt eget fack. Bokstaven sitter uppe i hörnet som i recept 3 och svarar med sin ton.

Idé: Sanna 2026-12-24 (*"a animal packs things in a bag on a certain letter. vi ska resa och bara ha med saker på a, vi ska på picnick och bara ha saker på b, vi ska på kalas, simhallen osv"*, *"the elk on clean light colored bg has a bag and start packing, a bag view from above"*, *"incl phonics similar as abc videos"*). Av tre skisser valde hon **Väskan med fack**.

**Riktningen, Sanna 2026-12-25** efter första förhandsvisningen av B (där sakerna gled in av sig själva och älgen mest stod still): älgen ska hämta sakerna, hålla upp dem och lägga dem i väskan *"in a fun way like you hear messing around and looking for things when elk is out of view"*, springa hit och dit, någon sak får vara fel, mer rörelse från älgen och fler utsnitt (*"closeup on face, things"*). Älgen får ett plagg som hör till utflykten i varje film, gjort som bild på figuren i Google Flow. Botten är en ljus ton av väskans färg. Bokstaven sitter i hörnet som i ABC-filmerna och får helbild mot slutet. Sakerna ska vara större. Ljusa saker (bananen) får en mörkare linje i sin egen färg, och saken får en närbild. Målet: *"fun, engaging, clear, visually stunning"*.

**Status (25/12):** provet med bananen är godkänt (*"Yes, build it"*) och manuset för B är godkänt (*"Script approved"*). Filmen B väntar på granskning (`ABC-b4` på feedbacksidan) och på Malins röst, så receptet är ett utkast tills filmen är godkänd. Manuset, slag för slag, står i [`packa-b/manus.md`](../produktion/youtube/alfabet/packa-b/manus.md). Besluten som väntar står under *Öppet* sist.

## Varför ett recept till

- Recept 1–3 lär ut *ord som börjar på X* med en mur och en dans. Recept 3 är 4:20 och blev *"a bit hectic and repetitive"* (Sanna 2026-12-23).
- Här finns **en regel som barnet kan pröva själv**: får saken följa med eller inte? Det är ett ja eller nej som en tvååring kan svara på.
- Väskan ger filmen en början, ett mål och ett slut: packa, gå dit, packa upp. Varje ord hörs minst tre gånger utan att något upprepas för upprepandets skull.
- Enstaka bokstavsfilmer har ca 260 visningar, ABC-mixarna 2 200–2 600. Receptet ska därför gå att klippa in i en mix: en ren början och ett slut utan långt hej då.

## Meningen som bär filmen

> **Älgen** ska **[utflykten]**. I väskan får bara saker på **[bokstaven]** följa med: **[sak 1]** och **[sak 2]**. **[Fel sak]** börjar inte på bokstaven och får stanna hemma. Två fack är tomma: **[sak 3]** och **[sak 4]**. Framme saknas det som den felaktiga saken skulle ha gjort, och kritan ritar **[sak 5]**, också på bokstaven.

För B: Älgen ska på picknick. Banan och bulle. Filten börjar på F och stannar hemma. Blåbär och bok. Framme finns inget att sitta på, och kritan ritar en bänk.

## Bilderna

Raka klipp mellan dem, inga zoomar eller glidningar. **Undantaget är bokstavskortet** (bokstaven i helbild, i början och i slutet): det är ett ark papper i väggens färg som dras ner över bilden och upp igen (0,55 s ner, 0,75 s upp, lätt vågig vit kant och en mjuk skugga under), medan nästa bild redan spelar under det. Märket flyger i en båge mellan hörnet och arkets mitt över klippet. Ett rakt klipp till en tom yta där allt plötsligt står på plats såg hårt ut (Sanna 2026-12-25: *"improve transition"*). I koden: `ark()` och `b_plats()` i `packa-b/fframes/src/video.rs`.

| | Vad syns | När |
|---|---|---|
| **Från sidan** | den öppna väskan till vänster, älgen till höger om den, B:et uppe till vänster | älgen kommer och går, frågan, kastet |
| **Närbild på saken** | saken stor i älgens hand, ansiktet i kanten (zoom ca 2,2) | när saken får sitt namn |
| **Närbild på älgen** | ansiktet och saken (zoom ca 1,8) | svaret: jätteglad, eller tveksam |
| **Uppifrån** | väskan fyller bilden, fyra fack | saken landar i sitt fack, ordet skrivs under |
| **Helbild på bokstaven** | ren botten, bokstaven stor i mitten | kritan ritar den i början; orden runt den mot slutet |
| **Utflykten** | en enkel plats: mark, ett träd, ett par blommor | framme |

**Botten:** en ljus ton av väskans färg som vägg och en ännu ljusare som golv (B: teal väska, vägg `#D3ECE5`, golv `#EAF6F2`), utan förgrund. **Väggen har ett svagt mönster**: ljusa prickar i förband, fast i rummet (Sanna 2026-12-25: *"slight pattern bg to scene"*, *"to the wall"*). Golvet, bilden uppifrån och helbilden på bokstaven är släta. Framme är väggen himmel (slät) och golvet mark. Älgen och sakerna har vit kant ([vita-kanter](../.claude/skills/vita-kanter/SKILL.md)) och en mjuk skugga under sig. **Ljusa saker får en mörkare linje i sin egen färg** innanför den vita kanten (`tonkant` i `packa-b/fframes/bygg-media.py`), så att de syns mot den ljusa botten. Inget korn på saker, line boil 2,5 px delat med zoomen.

**Storlek:** saken i älgens hand är ungefär lika bred som älgens huvud (ca 220 px i helbilden). Uppifrån fyller den sitt fack (ca 250 px).

## Älgens plagg

Älgen har **ett plagg som hör till utflykten**, olika i varje film: halmhatt till picknicken, pannlampa till skogen, simglasögon till simhallen. Plagget görs som en bild av älgen i plagget i Google Flow (med älgens referensark som referens), klipps ut och läggs i riggens huvud, så att det följer med när älgen tittar och nickar. Bilderna ligger i `assets/karaktarer/algen-ella/klader/<plagg>/`.

**Plagget ska sitta, inte ligga på** (Sanna 2026-12-25: *"generate elk with hat to make it fit better"*). En hatt som ritats för sig och skalats in blir en lapp framför hornen. Gör så här (`packa-b/fframes/bygg-hatt.py`): be Flow rita om älgen **utan ansikte, i samma pose och storlek, med plagget på**, med hornen genom brättet och en skugga i pannan. Klipp ut plagget på färgen, flytta det så att brättet går fritt från ögonen, fyll gliporna mot kroppen, lägg den vita kanten bara där plagget sticker ut utanför älgen, och lägg en mjuk brun skugga på pannan. Bilden hålls i dubbla riggens upplösning (närbilderna).

## Väskan med fack

- En resväska på hjul, så att den kan rulla efter älgen på vägen dit.
- **Fyra fack**, 2 × 2. I varje fack ligger sakens **kritsiluett** i sakens egen färg med svag skuggning, aldrig svart eller grå ([kritsiluett](../.claude/skills/kritsiluett/SKILL.md)).
- När saken landar täcker den sin siluett, och **ordet skrivs under** med första bokstaven i bokstavens färg.
- Den felaktiga saken har ingen siluett och kommer aldrig i väskan.
- Sakerna kastas **över kanten** och ner, aldrig genom sidan. Inget går genom något.

- **Siluetten ska gå att känna igen på formen.** Banan, bulle och blåbärsklunga går bra. Boken i B blev bara en gul fyrkant: välj en sak med tydligare form, eller vrid den så att det som är typiskt syns.
- Saken kommer in **uppifrån höger**, där älgen står, och tonas aldrig in.
- I närbilden på ett tomt fack syns **bara det facket**, inga halva ord från grannarna.

Siluetterna syns från början. De avslöjar inte frågan, eftersom frågan är *"Börjar banan på B?"* och inte vad saken är. De används i stället till en egen gissning för sak 3 och 4 (se *Vad fattas?*).

## Bokstaven och ljuden

Bokstaven är samma märke som i recept 3 (vit bricka, kritbokstav med ansikte) och sitter **uppe till vänster i skärmen**, på samma plats och i samma storlek som i ABC-filmerna. Den sitter fast i skärmen och inte i rummet, så att den finns kvar i närbilderna. Reglerna från *E:s riktning* gäller ord för ord:

- Bokstaven **säger bara sin bokstav i toner**: `x-glad`, `x-ja`, `x-nej`. Rösten är Olivia. Tonerna finns redan inspelade för alla bokstäver i `assets/ljud/roster/alfabet/abc-<b>-recept-3/`.
- Den **lever**: följer älgen med blicken, hoppar till när det smäller utanför bild, växer när den svarar, hoppar två gånger vid ja och skakar på sig vid nej.
- Malin tolkar högt: *"Ja! Banan börjar på B."*
- Inga utdragna ljud, inget *"B, b, banan"*, ingen *"Lyssna!"*, inget *"Säg du"*.
- S och Z säger ljudet (*sss*), inte namnet. Bokstäver med två ljud får bara ord med det ena.
- Stoppljud (b, p, k, t, d, g) sägs aldrig *"buh"*.
- **Kritan ritar bokstaven stor mitt i bilden i början** medan Malin säger den. Brickan poppar fram, bokstaven får ögon och säger sin ton, och märket flyger upp i hörnet.
- **Helbild mot slutet:** bokstaven stor i mitten och filmens fem saker runt den med ordet under, en i taget. *"Alla börjar på B!"*

## Slingan: älgen hämtar en sak (ca 30 s)

| Steg | Bild | Ljud och röst |
|---|---|---|
| a Idén | älgen tittar åt sidan, klurig min, hukar och springer ut ur bild | steg |
| b Letar | **tom bild.** Det skramlar och dunsar utanför. Väskan skakar till, bokstaven hoppar till, något flyger förbi | Malin ställer en fråga: *"Vad letar älgen efter?"* |
| c In | älgen springer in med saken högt i handen, bromsar och gungar till | broms, *pop* |
| d Saken | **närbild på saken** | `[happy]` *"En banan!"* |
| e Frågan | helbild: älgen visar saken för bokstaven och tittar upp på den. **Gisspaus 3 s**, saken vickar i handen | `[curious]` *"Börjar banan på B?"*, sedan `x-ja` |
| f Ansiktet | **närbild på älgen**, jätteglad | `[happy]` *"Ja! Banan börjar på B."* |
| g Kastet | älgen hukar, sträcker på sig och kastar saken i en båge ner i väskan | *swoosh* |
| h Väskan | **uppifrån:** saken faller ner på sin siluett, ordet skrivs under | *duns*, `[warm]` *"Bananen ligger i väskan."* |
| i Glad | älgens reaktion (glatt hopp, mallig, klurig) | älgens ljud |

Rörelsen kommer först och Malin 0,4–0,8 s efter ([[malin-efter-handlingen]]).

**Varje slinga har sitt eget skämt**, så att den inte ser likadan ut fem gånger. I B: älgen letar på båda sidor och springer tvärs över bilden (bananen), luktar på bullen och är nära att ta en tugga (*"Vänta, älgen!"*), kommer in som en rutig klump under filten (*"Vem är det där?"*), tappar ett blåbär som rullar iväg och hoppar tillbaka, och kommer läsande rakt in i väskan (boken). Letandet låter olika varje gång, och en gång är det tyst.

**Älgen bär saken** högt i handen på bokstavens sida, armen över ca 38° (lägre ligger armen bakom den runda kroppen och saken hamnar över ansiktet). Sakens plats i handen mäts i bild (`abc-vaska/motor/mat-hand.py`), så att saken i luften börjar precis där handen släpper den. Mät om varje gång ett grepp ändras.

### Greppet: klöven ligger på saken, armen går aldrig genom den

Sanna 2026-12-30, om alla femton filmerna: *"all abc väska videos have issues with hand going through items holding"*. Två fel låg bakom. Saken ritades framför armen med bara en lös klöv ovanpå, så att en sak som nådde ner över underarmen skar av armen (bananen i B, fiskespöet och ficklampan i F). Och greppet satt inne i saken, så att klöven stack in mot sakens mitt (avokadon, flytvästen). Regeln, som gäller varje sak i varje film:

1. **Armen ligger alltid ovanpå saken, och saken framför kroppen.** Motorn ritar hela armen en gång till över saken, klippt vid kroppens kant (`hel_arm` i motorn, `sak_lager` 3 i `ella.rs`; först i F, G och H, sedan 30/12 på för alla bokstäver). Ingen egen kod får lägga en sak över armen som håller den.
2. **Saken hålls i sin nedre kant och reser sig ur klöven.** Greppet (`grepp`) ligger på sakens kant närmast armen, så att bara klöven ligger på saken och underarmen är fri. Förebilderna är bullen, blåbären och boken i B.
3. **Smala saker hålls i änden,** tvärs över klöven: bananen i nedre änden, spöet och vindsnurran i skaftet, gaffeln i skaftet. Aldrig på mitten, då sticker saken ut på båda sidor om armen.
4. **Saker med hål** (armbandet, diademet, glasögonen) hålls i kanten. Klöven går inte in i hålet.
5. **Framför magen** (`fram_haller`) ligger en klöv på var sida om sakens kant, armens rot på den bruna kroppen. Saken får inte vara smalare än avståndet mellan klövarna.
6. **Mät varje sak:** `uv run --with pillow --with numpy motor/qa-grepp.py <bokstav> --ark <mapp>` lägger saken i handen som motorn gör och räknar hur mycket av underarmen den täcker (högst 10 %) och hur mycket av klöven som ligger på den (45–92 %; för en smal sak, ett skaft eller en pinne, räcker 25 % när underarmen är fri, och raden slutar med *ok (smal)*). Saker som inte hålls upp i handen (bärs framför magen, står på golvet) mäts inte: titta på bilderna. `--foresla` ger ett nytt grepp och nya `hand` och `slapp`. Raderna ska sluta med *ok*. Titta ändå på arket: måtten ser inte om en sak hålls i fel ände.
7. **Egna grepp i skämten** (saken på huvudet, mot munnen, i den sittande älgens hand, i båda klövarna) mäts inte av verktyget. Titta på täta bilder, 6 per sekund, där saken tas, hålls och lämnas.

**Munnen syns alltid** när älgen håller något framför sig: en sak som vilar i handen ligger vid magen, och i ett skämt med munnen (gapa, sniffa) stannar saken strax under den. En biten sak är biten resten av filmen.

**Det som far genom luften** går högt över hornen, aldrig framför ansiktet, och syns landa.

## Den som får stanna hemma

En per film, aldrig fler. *"Börjar inte på"* sades tio gånger i recept 1 och var en av dess svagheter.

- Det ska vara en sak som **hör till utflykten** (filten till picknicken, handduken till simhallen), så att felet är begripligt och lite roligt.
- Bokstaven svarar med `x-nej`, mjukt. Närbild: älgen ser tveksam ut (`skeptisk`) och skakar på huvudet.
- Malin säger vilken bokstav saken börjar på: *"Nej. Filt börjar på F."* Älgen ser på saken, lite ledsen, och kastar den över axeln ut ur bild, bort från väskan: *"Filten får stanna hemma."*
- Aldrig samma felaktiga sak i två bokstäver ([[abc-lugnare-nytt-fel]]).

## Vad fattas?

Efter den felaktiga saken klipper vi upp över väskan. Två fack är tomma.

*"Vad fattas här?"*, närbild på siluetten, gisspaus 3 s, och älgen springer och hämtar. Här frågar Malin inte om bokstaven igen, hon konstaterar: *"Blåbär börjar på B."* (bokstaven svarar ja direkt). Det ger sak 3 och 4 en annan rytm än sak 1 och 2.

**Finputsen (25/12):** krit-gnistor (`kritan_ritar::gnistor`, tre åt gången) när saken visas i närbild, när bokstaven säger ja och när saken landar i sitt fack. En svag vinjett i skuggornas färg (0,12) över hela bilden. Ingen varm gradering: den ljusa tealen är vald.

## Framme

1. *"Vad ligger i väskan?"* uppifrån: varje sak poppar på sitt ord. *"Alla börjar på B!"*
2. Locket fälls ner (och glipar upp en gång till, väskan är full). Älgen går ut ur bild och väskan rullar efter.
3. Utflykten: älgen och väskan kommer in. **Platsen har djup och är tydligt ute:** himlen lite blåare uppåt, en låg kulle långt bort på var sida, två moln som glider sakta, ett stort träd vars krona går ur bild (Sanna 2026-12-25: *"bigger tree"*; stammen i luckan mellan väskan och det kritan ritar), tuvor närmast oss i bildens nederkant, och fågelkvitter. Träd och blommor vajar en aning. Där kritan ritar är det bara himmel bakom. Det som den felaktiga saken skulle ha gjort saknas. Kritan ritar något, på bokstaven, enligt [kritan-ritar](../.claude/skills/kritan-ritar/SKILL.md): konturen, frågan sent i teckningen, bilden fylls i. *"Tack, kritan!"* direkt, utan tack-fråga.
4. Sakerna hoppar upp ur väskan en i taget på sina ord, och älgen använder en av dem (äter bullen, närbild). **Här klipps filmen i en mix.**
5. Bokstaven i helbild med de fem sakerna.
6. Kort hej då till älgen och bokstaven.

## Formen (B, 25/12, innan rösten är inspelad)

| Del | Tid | Längd |
|---|---|---|
| Öppning: älgen, väskan, kritan ritar bokstaven, regeln | 0:00–0:25 | 25 s |
| Sak 1 | 0:25–0:54 | 29 s |
| Sak 2 | 0:54–1:26 | 32 s |
| Den som får stanna hemma | 1:26–1:58 | 32 s |
| Vad fattas? Sak 3 | 1:58–2:32 | 34 s |
| Vad fattas? Sak 4 | 2:32–3:02 | 30 s |
| Väskan är full, vägen dit | 3:02–3:22 | 19 s |
| Framme: kritan ritar sak 5, uppackningen, en tugga | 3:22–4:03 | 41 s |
| *Här klipps filmen i en mix* | 4:03 | |
| Bokstaven i helbild, hej då | 4:03–4:20 | 18 s |

Tiderna mäts om mot Malins röst. En tom bild står högst ca 3 s utan att något händer: då tittar bokstaven sig om eller något hörs.

Före och efter: en kort titelbild i stället för hela introt (hela introt bara på långa mixar), prenumerera-kortet och outrot som vanligt.

**Musiken:** ett enda spår lågt under hela filmen, `gissa-ljudet/glad/gissa-glad-plockig.m4a`, som i de nya ABC-filmerna. Styrkan är `MUSIK` 0,12 i `motor/src/ljud.rs`, halverad från 0,24 den 29/12 (Sanna: *"lower music in all abc väskan"*). Ingen ny musik, ingen dans. Utan röst låg B:s första förhandsvisning på −34 LUFS, så ljuden är dubblade tills vidare. De vägs om när rösten finns.

## Humor och charm (26/12)

Sanna 2026-12-26: *"consider what fun and charm can be added to scripts"*. Genomgång av manusen för B, K, S, P och T. Sakernas skämt är bra och olika. Det som är likadant och platt i alla fem är öppningen, kastet, landningen, bokstavens roll och Malins utrop. Punkterna nedan gäller alla bokstäver. **De ersätter, de lägger inte till:** samma längd, samma antal repliker (högst två fler), högst en ny sak per slinga, och pauserna står kvar. Recept 3 blev *"a bit hectic"*, och det ska inte hända här.

**De fem viktigaste**

1. **Ett tokigt per film.** En gång använder älgen en sak på fel sätt, stolt och helt säker på sin sak. Paus 2–3 s så att barnet hinner protestera, sedan rättar Malin varmt: *"Det är ju en potta!"* Små barn tycker att det roligaste som finns är att veta bättre än den som borde veta. Finns i P (pottan som hatt) och K (kartan åt fel håll). Det är också det Sanna menade med *"maybe some things are wrong?"*. Det tokiga är ett annat än saken som stannar hemma.
2. **Öppningen visar vart älgen ska, innan Malin säger det.** Älgen kommer in och gör något med plagget (simtag i luften, lampan som tänds, hatten som studsar). Malin: *"Vart ska älgen?"*, paus 2 s, och sedan svaret. Barnet får gissa redan första tio sekunderna, i stället för sex repliker utan ett enda skämt. *"Väskan är tom."* kan strykas om replikerna blir för många.
3. **Saken flyger och landar som sig själv.** Kastet är inte samma båge fyra gånger: tulpanen singlar, tröjan fladdrar, simringen trillar på högkant över kanten, sandalerna kommer en i taget. Varje landning i facket har sitt eget ljud och en liten rörelse efteråt (klockan säger *pling*, popcornen skuttar). Efter landningen gör älgen **samma lilla glada dans varje gång**, i alla filmer: det är seriens ritual, och barnet kan göra den med.
4. **Bokstaven är med i leken, inte bara domare.** Minst ett skämt per film träffar bokstaven (popcornet som landar på P:et, T:et som fyller år, vatten som stänker på S:et). Före varje svar vickar den i en kort förväntanspaus, så att ja och nej blir en liten spänning. Den säger fortfarande bara sin ton.
5. **Malin pratar med älgen, och älgen svarar.** Två till tre gånger per film ställer hon en fråga till älgen (*"Har älgen en ny hatt?"*), älgen svarar med en nick, en huvudskakning, öronen eller ett ljud, och hon reagerar. Variera hennes utrop: **högst två *"Oj!"* per film** (S, P och T hade fyra var). Använd *"Hoppsan!"*, *"Nämen!"*, *"Aj då."*, *"Titta!"* och ett skratt (`[laughs]`) en gång per film.

**Fyra till, när de passar**

6. **En tråd som kommer tillbaka tre gånger:** när saken hittas, i den stängda väskan, och framme, där den gör det den är till för (K:s klocka är mallen). Plagget ska vara med i minst två skämt.
7. **En blick in i kameran**, en gång per film, precis före buset (älgen ser sig om, ser på oss, och tar popcornet).
8. **Väskan är ett litet husdjur.** Den rullar efter älgen, och när älgen stannar framme dunsar den in i älgen bakifrån, *bonk*, och älgen tar ett skutt. Samma i alla filmer, utom där väskan har ett eget skämt (T: den åker iväg själv).
9. **Tittut en gång per film:** något eller någon göms och kommer fram (hornen bakom sandhögen, klumpen under filten).

**Prova, stryk om det skaver:** en ton per sak när den landar, fyra stigande toner i musikens tonart som blir en liten melodi vid *"Väskan är full."* Görs av ljud som finns, ingen ny musik.

**Inte:** fler repliker, fler ljud på varandra, snabbare tempo, hopp som studsar, eller skämt som kräver att älgen snurrar eller böjer armen.

## Mer gissa, mindre lära (förslag 29/12, inte godkänt)

Sanna 2026-12-29: *"its a bit too much learning in the älgens väska abc videos, can we insert some more guessing element sometimes, maybe not same in every video. maybe something kritan ritar, maybe something hiding, maybe gissa ljudet some hear a sound. fordon are generally fun. maybe a dog coming with something in mouth"*, *"the älg need to respond more at start and say hello"*, *"maybe älgen has a nalle in one video"*, *"maybe malin comment on älgens hat sometimes"*.

**Det genomgången visade (alla femton manus, filmerna K och S):**

- Alla filmer har exakt samma skelett och **tio repliker med *"börjar på"***. Varje sak får tre meningar om bokstaven i rad (*"Börjar karta på Kå?"*, *"Ja! Karta börjar på Kå."*, *"Kartan ligger i väskan."*), och gisspausen ligger på bokstavsfrågan, som en tvååring inte kan svara på.
- Orden räknas upp **tre gånger på de sista 90 sekunderna** (full väska, uppackningen, helbilden).
- Det dröjer **ca 25 s innan något roligt händer**. 13 av dem är bokstavskortet.
- **Gissfrågorna finns redan, men barnet hinner inte gissa.** Varje manus har fem till åtta inspelade frågor som *"Vad är det som poppar?"*, *"Vem är det som ryter?"*, *"Vad kommer där?"* och *"Vad är det som brummar?"*. Frågan kommer ca 1 s in i ett slag på 2,6–3,4 s, så efter repliken är det under en sekund kvar till svaret (L `4b`, P `2b`, T `4b`, G `4b`). Filmens enda riktiga gisspaus, 3 s, ligger på bokstavsfrågan. För sak 3 och 4 har siluettens närbild (`4r`, `5q`) dessutom just visat saken.
- **Älgen är tyst i hela öppningen.** Den vinkar i 1,7 s, och första ljudet från älgen kommer vid `1a`, ca 0:26. Plagget nämns bara i P, G och R, och aldrig som en hälsning.

### Älgen hälsar (alla filmer)

Efter *"Hej, älgen!"* vänder sig älgen mot oss, vinkar stort med ett litet skutt och **svarar med ett eget hej-ljud** (nytt i `verktyg/algljud.json`: `hej`, 2–3 varianter, samma djupa röst, inga ord). Ett slag på 1,5 s där älgen ser på oss. Vid *"Vart ska älgen?"* svarar älgen med plagget, som nu, och ett ljud till (`hihi` eller `ooo`). Vid *"Hej då, älgen!"* svarar älgen med samma hej-ljud. Öppningen får alltså två till tre älgljud, utöver filmens 5–8.

**Malin ser plagget i ungefär hälften av filmerna** (Sanna: *"sometimes"*), direkt efter hälsningen: *"Vilken fin hatt, älgen!"* Älgen blir mallig, rättar till hatten och fnissar. En replik, olika i varje film (*"Har älgen simglasögon?"*, *"Oj, vilken lång halsduk!"*). Inte i filmer där plagget redan har ett eget skämt senare (P, G, R).

### Fem sorters gissning

Varje film får **två**, olika sorter, och två filmer intill varandra i en mix har inte samma par. En gissning är alltid: **ledtråden** (ett ljud, en bit som sticker fram, ett streck), **frågan**, **paus 3 s** medan ledtråden upprepas, **svaret i bild**, och sist ordet. Bokstaven vickar nyfiket under pausen men svarar inte.

| Sort | Ledtråden | Frågan |
|---|---|---|
| **Gissa ljudet** | saken låter utanför bild (klockan ringer, popcornen poppar, det knaprar) | *"Vad låter så?"* |
| **Fordonet** | en motor utanför bild, sedan rullar ett litet fordon in med saken på flaket, eller så är saken själv ett fordon (tåget, lastbilen, grävskopan). Leksakstut när det stannar | *"Vad kommer där?"* |
| **Gömstället** | en bit av saken sticker fram bakom väskan, under en duk eller över väskans kant | *"Vad gömmer sig där?"* |
| **Hunden** | tassar och ett litet *voff* utanför bild. Hunden travar in med saken i munnen, sätter sig, släpper den när älgen klappar, viftar på svansen och travar ut | *"Vem kommer där?"* |
| **Kritan ritar** | älgen hittar inte saken, och kritan ritar den hemma: konturen, frågan sent i teckningen | *"Vad blir det?"* |

- **Siluetten** (*"Vad fattas här?"*) är kvar, men **en gång per film** i stället för två. Före en ljud- eller gömgissning stryks siluettens närbild, annars är svaret redan visat.
- **Hunden** är en vanlig liten hund från sidan på fyra ben ([[abc-djur-vanliga-inte-figurer]]), inte figuren från 016, och kallas *hunden*. Högst tre filmer, och inte H (hunden är med i H:s recept 3-film). Saken ska gå att bära i munnen och får inte vara mat som hunden skulle äta upp.
- **Fordonen** är de 2D-bilder som finns i `rekvisita/` (traktorn, tippbilen, lastbilen, tåget), med ljuden i `assets/ljud/effekter/gissa-traktor`, `lastbil-leksak`, `tag-tjoff` och `leksakstut`.
- **Kritan ritar hemma** i högst två till tre filmer. Kritan ritar redan sak 5 framme i alla.

### Nallen (en film)

I **K** (sova i skogen) har älgen en liten nalle: **v2-nallen** (`assets/rekvisita/nalle/cut/nalle-v2-ljus-tunn.png`) med ögon, nos och leende inbakade i bilden (Sanna 2026-12-29: *"använd nalle v2 and add eyes"*; `k/bilder.py`). Förslaget: nallen sitter på golvet bredvid väskan från början. Mitt i packandet är den borta, och **två runda öron sticker upp över väskans kant** (gömstället: *"Vem gömmer sig i väskan?"*, *"Nallen!"*). Älgen lyfter ur den och kramar den. Nallen packas inte, älgen bär den under armen till skogen och sover med den: *"God natt, älgen. God natt, nallen."* Bilden finns (`assets/rekvisita/nalle/cut/nalle-framifran-v1.png`, gjord för att titta upp över en kant). Inte i N: nallen är med i N:s recept 3-film, och där har noshörningen samma roll.

### Det som stryks, så att filmen inte blir längre

1. **Bokstavsfrågan ställs två gånger per film**, för sak 1 och för den som stannar hemma. Det är där ja och nej står mot varandra, och det är leken. För sak 2 svarar bokstaven själv och Malin säger bara *"Ja! Korv börjar också på Kå."* För sak 3 och 4 säger bokstaven sin glada ton när saken landar, och Malin säger ingenting om bokstaven. Tio *"börjar på"* blir sex.
2. **Uppräkningen i den fulla väskan (`f1`) stryks** ner till *"Väskan är full."* Orden räknas upp vid uppackningen och i helbilden. Det ger ca 9 s till gissningarna.
3. **Siluettens närbild** stryks där en annan gissning tar över (ca 4 s).

Allt som stryks är redan inspelat, och **ljud-, fordons- och gömgissningarna använder frågorna som redan är inspelade**: pausen flyttas från bokstavsfrågan till dem (slaget med frågan förlängs med ca 2,5 s, och ledtråden hörs eller syns en gång till). Det kostar ingenting. Nytt att spela in för de elva filmerna med röst är bara hundens repliker (*"Vem kommer där?"*, *"En hund!"*, *"Tack, hunden!"*, en gång, för alla hundfilmer), nallens tre i K och en plaggreplik i fyra filmer: ca 12 repliker och 300 tecken. Hej-ljudet: ca 45 krediter. B, N, H och A är inte inspelade och får sina nya repliker i sin första inspelning. Vilken gissning varje bokstav får står i [`abc-vaska-plan.md`](../produktion/youtube/alfabet/abc-vaska-plan.md) under *Gissningar per bokstav*.

**Större, bara om Sanna vill:** flytta bokstavskortet till efter den första saken, så att filmen börjar med hälsningen, *"Vart ska älgen?"* och en gissning inom tio sekunder, och bokstaven kommer som förklaringen (*"Karta börjar på Kå!"*, kritan ritar K:et). Det är ett större ombygge av öppningen i alla filmer.

## Regler som gäller här

- Inga djurnamn: *älgen*. Inte *du* i berättelsen. Aldrig *"Vad kan det vara?"*.
- Barnet får inga rörelsefrågor (*"Kan du …?"*) och Malin hejar inte på handlingen.
- Varje replik får en v4-tagg, och hela filmen läses in i hela tagningar som delas vid pauserna.
- Varje händelse får ett reaktionsslag. Malins tempo ändras aldrig, pauserna gör lugnet.
- Älgens fötter syns alltid, också när den sitter.
- Sakerna i en film får inte vara samma som i bokstavens recept 3-film (B: inte björnen, bollen eller ballongen), och utflykten inte samma som den filmens berättelse, så att filmerna kan stå bredvid varandra i en mix.

## Vad en bokstav behöver

- En utflykt (behöver inte börja på bokstaven) och **ett plagg till älgen** som hör till den.
- Fyra saker på bokstaven som går att packa, med samma första ljud, och som 1–4-åringar kan.
- En sak som får stanna hemma, som hör till utflykten och inte har använts som fel förut.
- En femte sak på bokstaven som kritan ritar framme, och som löser det den felaktiga saken skulle ha gjort.
- **Ett eget skämt per sak** och ett eget ljud för letandet.
- En kraftig ton för väskan och en ljus ton av den för botten.
- Fyra siluetter, bokstavens kontur och ca 55 repliker.

## Utflykter (förslag)

| Bokstav | Utflykt | I väskan | Stannar hemma | Kritan ritar |
|---|---|---|---|---|
| **B** | picknick | banan, bulle, blåbär, bok | filt | bänk |
| **K** | en natt i skogen | karta, korv, klocka, kudde | tält | koja |

B är byggd. K har ett manus efter riktningen 25/12 ([`packa-k/manus.md`](../produktion/youtube/alfabet/packa-k/manus.md)), godkänt samma dag. **S, P, T, M, R, L, V och G** har förslag med saker, skämt, lucka och färg i [`abc-vaska-plan.md`](../produktion/youtube/alfabet/abc-vaska-plan.md) (inte godkända än).

**Kolla alltid bokstavens recept 3-film först:** K:s är ett kalas med kaka och krona, så K fick både en ny utflykt och nya saker. Q, W, X, Y, Z och Å har för få saker som går att packa. Lova inte A–Ö.

## Bygget

- **Alla bokstäver byggs på den delade motorn** i `produktion/youtube/alfabet/abc-vaska/` (26/12). Hur en ny bokstav läggs till, steg för steg med kommandon: **[`MOTORN-KLAR.md`](../produktion/youtube/alfabet/abc-vaska/MOTORN-KLAR.md)**. Motorn har öppningen, slingans steg, väskan uppifrån, bokstavskortet, hörnmärket, framme, helbilden, textremsan och ljudet till dem. Bokstavens egen mapp har sakerna, slagen, färgerna, skämten och platsen.
- Motorn är lyft ur B, som ligger kvar i `produktion/youtube/alfabet/packa-b/fframes/` som facit ([fframes.md](fframes.md)). `abc-vaska/jamfor.py` kontrollerar att motorn ger samma B.
- Älgen: riggen `kritan::ella` (`produktion/fframes-bok/`). Saker som älgen håller läggs in som `Sak::Annan(&SakTal)`; plagget ritas i huvudets grupp (`rita_plagg`), över ansiktet (en hatt) eller under (ett band i pannan).
- Bilderna byggs av `abc-vaska/motor/bygg-media.py <bokstav>` (storlek, tonkant, siluetter, konturer, ett eget mått per bild).
- **Uttryck byts snabbt** (`min()` i motorn, ca 0,15 s): i en långsam blandning syns två munnar samtidigt. Någon enstaka bildruta med dubbel mun finns kvar i B.
- **Framme** får tre saker plats bredvid varandra: väskan till vänster, älgen, och det kritan ritar till höger. Lämna tomt där kritan ritar, inga blommor eller tuvor bakom teckningen.
- QA: `qa-film.sh`, `motor/qa-grepp.py <bokstav>` (se *Greppet*), och täta bilder (6 per sekund) runt varje kast, landning, grepp och byte av uttryck.

## Stegen för nästa bokstav

1. **Orden och skämten:** listan under *Vad en bokstav behöver*. Sanna godkänner manuset.
2. **Bilderna i Flow:** plagget på älgen, saker som saknas, och bilden till skämtet (B: filtklumpen). Mörkare linje på ljusa saker. Sanna godkänner plagget.
3. **Bygg** på motorn, efter [`MOTORN-KLAR.md`](../produktion/youtube/alfabet/abc-vaska/MOTORN-KLAR.md). Varje sak får sitt grepp efter *Greppet* innan något renderas (`motor/qa-grepp.py`).
4. **Förhandsvisning utan röst,** med replikerna som textremsa. QA och en oberoende granskning av hela filmen, sedan feedbacksidan.
5. **Rösten:** `rost.txt` i hela tagningar (B: 57 repliker, 1 489 tecken i sex tagningar). Sanna godkänner tecknen. Dela, mät om tiderna i `SLAG`, ta bort textremsan och väg ljudet.
6. Ny förhandsvisning, titelbild, prenumerera-kort, outro, miniatyr.

## Öppet

1. Är älgen med i alla filmer, eller byts djuret per bokstav? Förslaget är älgen i alla: väskan och älgen är serien.
2. Titeln på YouTube. Namnet är **ABC väska** (Sanna 2026-12-25). Titeln är ett förslag: *"ABC väska: Bokstaven B | Älgen ska på picknick 🧺 Lär dig alfabetet | Lilla Kritan"*.
3. Vilka bokstäver först? Förslaget efter B och K är S, P och T (se [`abc-vaska-plan.md`](../produktion/youtube/alfabet/abc-vaska-plan.md)).
4. ~~Den öppna väskan från sidan.~~ **Löst 2026-12-25 (Sanna: *"Rebuild the suitcase"*):** den öppna väskan är en egen Flow-bild, sedd lite uppifrån så att man ser ner i fodret, klippt i tre lager: locket, lådan med öppningen och framväggen. Det som kastas i väskan faller ner i öppningen och försvinner bakom framväggen, och det som hoppar upp kommer upp bakom den. Stängd är väskan som förut. När locket fälls byts lådan mjukt medan locket är som smalast. Lagren och måtten görs av `vaska_oppen()` i `bygg-media.py`; se `rekvisita/resvaska.md`. Flow gör väskan nästan kvadratisk om den inte får **två referenser**: filmens breda väska för formen och en öppen väska för hur insidan ritas. **Från sidan ser väskan tom ut i alla filmer (Sanna 2027-01-02: *"Nej, tom väska"*):** det som lagts i syns bara uppifrån, i facken. Inget sticker upp ur öppningen, inte heller när locket stängs. M och V, där sakerna syntes, och P, där de syntes när locket stängdes, görs om efter det.
5. Bänken i B är svår att gissa medan kritan ritar den. Nästa bokstav bör få en sak med tydligare kontur (K: kojan, prova konturen tidigt).
