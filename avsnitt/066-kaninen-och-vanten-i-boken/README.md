# 066 – Kaninen och vanten i boken

**Godkänd av Sanna 2026-11-30.** Färdig film: `film/avsnitt-066.mp4` (4:28, med prenumerera-kortet). Avsnitten nedan är arbetsanteckningar.

- **Manus:** Sannas färdiga version i `manus.md`, 75 repliker i `rost.txt`.
- **Röst:** 75 m4a-filer under `assets/ljud/roster/kaninen-och-vanten-i-boken/`, toppnormaliserade mot −3 dBFS. Hela originalet och de obehandlade delningarna är bevarade i `produktion/ljud-original/roster/066/` (gitignorerade enligt projektet).
- **Kontroll:** `ljud/rostkontroll-slut.txt` visar inga tvära filklipp. Skarvarna 13/14 och 21/22 är omdelade och kontrollerade. Rad 22 transkriberas fortfarande ”Det hjälps åt …”, rad 71 ”Hej då, kritab …”; lyssning och eventuella omtag återstår. Åk-ordets start är uppmätt till 1,98 s in i fil 16.
- **Miljö:** samma himmelbehandling, kullbilder, snöiga granar, snödrivor, snötuss och träd som 064. Bredare för att rymma pulkbacken och fika. 064 är inte ändrat.
- **Pulka:** befintligt urklipp och kontur **utan rep**, även på pärmen. Bred, rundad snökulle med mjuk uppgång, åkbar ovansida och medspår. En liten bula ger knycken som lossar vanten.
- **Kläder:** enbart pannbandet från 064 och rosa vantar. Ingen overall eller stövlar. Den låsta riggen ändras inte; vantarna, den hållna vanten och muggen läggs i scenens kopia av riggen.
- **Förgrund:** låga snödrivor och snötäckta stenar, utanför åkvägen. Lätt, glest snöfall.
- **Bildkontroll:** stillbilder från entré, pulkåkning, vanten, pallen, drickandet och fågelns fika. Första ljudsatta rörelseutdraget: `scener/boken/boken-60-71.mp4` (gitignorerat).
- **Arbetslängd:** cirka 3:37 för hela bokscenen, jämfört med 4:43 i första testet. Alla 75 repliker finns kvar. Prenumerera-kort och outro ingår inte.

## Återstår före slutgodkännande

Runda 4 (2026-11-29) har gjort vantens kontakt, muggens tvåhandsgrepp och pallsteget, se nedan. Kvar för Sannas granskning:

- **Granska runda 4 i rörelse:** `scener/boken/boken-110-127.mp4` (vanten) och `boken-163-176.mp4` (muggen), 960 × 540, gitignorerade. Hel förhandsvisning av runda 5 ligger på feedbacksidan.
- **Muggen står på pulkan, inte i snön.** Kaninens armar är för korta för att nå snön från sätet (axeln sitter ca 0,14 över sätet, armen är 0,04 lång), så muggen ritas och ställs tillbaka på pulkans säte framför kaninen. Säg till om den ska till snön; då behöver kaninen kliva av eller luta sig långt.
- **Rösten:** rad 22 (”Det hjälps åt …”) och rad 71 (”Hej då, kritab …”) är oförändrade enligt Sanna (avvakta med nya repliker). Inga röstfiler eller tider är ändrade; längden är fortfarande 216,75 s.
- **Bokkollen:** i vyerna vid backens krön (rad 14–16) syns bordet och bokens kant uppe till vänster. Inte ändrat i den här rundan.
- Prenumerera-kort och outro läggs på efter stängningen. Ingen film har publicerats.

## Filer och kommandon

Uppslaget byggs i `storyboard/uppslaget.js`, rörelsen i `scener/boken/boken.js`. Vinter- och rekvisitalistan finns i `bildlista.md`.

```sh
python3 avsnitt/066-kaninen-och-vanten-i-boken/kod/forbered-rost.py
node avsnitt/066-kaninen-och-vanten-i-boken/scener/render.mjs avsnitt/066-kaninen-och-vanten-i-boken/scener/boken --snabb 60 146 226
```

`kod/normalisera-rost.py` bevarar den första delningen och kan återställa normaliseringssteget från originalen. Återanvänd de befintliga filerna i det vanliga arbetet; normalisera inte om i onödan.

## Senaste rörelseputsningen och testrender

Kaninen sitter över sitsens uppmätta mitt, lutar med pulkan och har baktassarna förankrade mot sitsens ovansida. Mindre bakgrundsträd är förankrade i den snöiga åsen; en låg gul sol står över den. Den gamla plana rampfronten är ersatt av en rundad snöterräng med mjuka kanter runt hela foten.

På Sannas uttryckliga begäran startas en hel testrender i 960 × 540, 15 fps, med ljud. `kod/starta-testrender.py` väntar först på datorns övriga bokrenderingar och kör sedan `render-delat.mjs --snabb --bitar 4 --samtidigt 2`. Aktuellt läge finns i `prov/testrender-status.json`, renderloggen i `prov/testrender.log`, den färdiga testfilmen i `scener/boken/boken.mp4`. Runtimefilerna är gitignorerade. Ingen slutrendering eller publicering är beställd.

## Runda 2 – tempo och uttryck

Kortare väntetider ger 216,75 sekunder totalt. Pulkåkningen tar 4,6 sekunder med 0,85 sekunders förberedelse, mjuk acceleration och inbromsning. Ansiktsuttryck följer berättelsens händelser med 48 uttrycksköer; glada ögon hålls öppna. Avskedsbilden mot trädet har fått ett tydligare utsnitt.

Stillbilder från start, åk, vanttapp, pall och fika har granskats. `node avsnitt/066-kaninen-och-vanten-i-boken/kod/qa-motion.mjs` kontrollerar ljudreferenser, webbläsarfel, determinism, fotkontakt och rörelsens start/stopp. Den nya hela testfilmens bild och ljud återstår att granska när renderingen är klar.

## Runda 3 – utan overall och stövlar

Sannas senaste riktning: ingen overall eller stövlar, bara pannband och rosa vantar. Kaninens egna ben och baktassar används med benen bakom magen och kroppen sänkt mot sitsen. Baktassarna har egna kontaktankare som följer pulkans lutning. Backens höjd är 0,60 scenenheter jämfört med 0,33 i föregående prov, djupet 1,10 och åksidan planar ut vid x −0,12. De två stora granarna vid krönet är borttagna; tolv mindre granar står längs horisonten. Kamerorna vid krönet och åket är anpassade till höjden. Den väntande renderingen av den tidigare klädversionen har avbrutits. Senaste QA-resultatet sparas i `prov/qa-runda3.json`.

## Runda 4 – kontakt (2026-11-29)

Sannas regel *inget går genom något* gäller hela rundan. Kontrollerat med täta stillbilder (6/s) och `kod/qa-motion.mjs`, resultat i `prov/qa-runda4.json`.

- **Pallen och trädet:** pallen står vid trädets djup (`PALLX` 0,3535, `PALLZ` 0,17 i `storyboard/uppslaget.js`), så att tassen når vanten från det övre steget. Kaninen kliver åt sidan på rad 32 innan kritan ritar pallen, så att den inte ritas genom benen, och står 0,03 framför pallen. Stegen är uppmätta ur bilden (`PALLSTEG`). Hoppen upp lyfter först och går sedan i sidled, hoppen ner tvärtom, så att fötterna går fria från stegets kant.
- **Vanten från kvisten till tassen:** på rad 40 räknas armens höjd från axeln till muddens plats i bild, och de sista pixlarna läggs på armen bakom kroppen; tassen ligger på mudden (högst 2,3 px fel i 960 × 540). Rad 41: tassen drar loss vanten, kvisten släpper snön (rad 42–43). Vanten följer tassen längs kamerans stråle fram till figurens plan och tas sedan över av riggen, där den hänger bakom tassen med en liten pendling. Kaninen står still (ingen väntrörelse eller lutning) medan den griper.
- **Vanten på igen:** efter hoppen ner (rad 45) sänks armen, vanten vänds ut förbi tassen och glider på över den (1,1 s), klart strax före ”Så där” på rad 46.
- **Muggen flyttar sig aldrig själv** (receptregeln *Saker flyttar sig inte själva*): kritan ritar den stående på pulkans säte framför kaninen. På rad 57 kommer armarna fram, vantarna går från kroppens kant ut på var sin sida om muggen och sluter sig om sidorna (vantens mitt 34 px utanför muggkroppen, 9° inåt), och tassarna lyfter den. Kortet och muggen i riggen byts när muggen står still på sätet, på samma plats i bild (0 px, kontrolleras i `qa-motion.mjs`). Blåsa (rad 60), klunk (rad 61) och sänkning (rad 63) flyttar muggen mellan mage och mun med vantarna kvar på sidorna. På rad 67 sänker tassarna den till samma plats på sätet, öppnar sig, och armarna går tillbaka. Riggens tonade armrötter (strecken på magen) döljs medan vantarna håller muggen.

## Runda 5 – pulkan, vantarna och muggfärgen (2026-11-29)

- **Pulkan vilar på snön:** `pulkaLage()` i `kod/pulkabacke.js` lägger medarna som en stel linje på ytan (minsta spel −0,00002) i stället för att vrida kortet efter lutningen i en punkt. Backens fot slutar vid x −0,24 (förut −0,12) och bulan ligger vid −0,34 (förut −0,23), så att pulkan inte står i snön på stopplatsen. Höjden 0,60 är densamma; åksidan är lite brantare, och vanten lossnar något tidigare.
- **Vantarna vid muggen** håller sig framför kroppen hela vägen (armen är dold), och muggen ligger i riggen från att tassarna kommer fram, så att vantarna inte byter sida om den.
- **Muggkortet** har samma självlysning som figurkortet, så att färgen inte skiftar i bytet.
- **Himlen:** `frost()` i 064:s `kod/vinter.js` klipps till urklippets alfa (grått hörn bakom backen borta).
- Mätt i `prov/qa-runda5.json`.

## Runda 6 – scenen som 064 plus backe (2026-11-30, stillbilderna godkända av Sanna)

Sannas riktning: samma vinter som 064 med en backe, högre sol, inga träd på backen, granar bakom den, en stig genom snön, bättre grepp om muggen.

- **Backen** (`kod/pulkabacke.js`): papper i stället för snöhög. Ett böjt snöark att åka på, en klippt kulle fram med vit kant. Höjd 0,45, åksidan ca 35 % längre än i rundans första version, platt krön, bulan bara 0,008.
- **Uppslaget:** 064:s mark, ljus och skuggfärg. Kullarna högre, 064:s stora granar på snön bakom backen och till höger. De tolv små granarna på åsen är borta. Solen högt, lägre kameror utan bokkant i åket.
- **Pulkan** ritas vågrätt i luften till höger om granarna och flyger på rad 12 i en båge ner till krönet, där den landar i backens vinkel (`pulkaLuft()`).
- **Stigen** ritas i markens egen bild (`stig()`).
- **Fikat:** vantarna skakas av på rad 51 och faller ner på pulkans säte (`vantarAv()`), där de ligger kvar till slutet. Muggen är 0,062 hög och hålls framför bröstet med bara tassar; armarna är riggens målade armar (`.fika-arm`), tassen på muggens sida.
- **Stenen** till höger är dubbelt så stor (0,14).
- **Inte granskat:** rörelsen i bilderna mellan stillbilderna, och ingen ny film är renderad.

## Runda 7 – Sannas 19 anteckningar på hela filmen (2026-11-30)
- **Tysta rader** (`TYST` i `storyboard/rader.mjs`): 48, 51, 63, 65 och 74 visas i bild utan replik.
- **Början:** bokens musik (`film/satt-ihop.sh`), fågeln flyger in på rad 4, kaninen skuttar upp på kullen i fyra hopp, vyn har kaninen mer i mitten, pulkan ritas bredvid kaninen.
- **Åkturen:** ansats (kikar ner, gungar två gånger, tar sats bakåt), bulan 0,035 där pulkan studsar och vanten flyger av, kaninen letar runt sig i närbild.
- **Trädet:** 0,78 högt och pallen × 1,35, två försökshopp efter "Når du?", snön glider av den höga grenen, landar på nosen och skakas av.
- **Övrigt:** flimret på marken (z-fighting) borta med `polygonOffset` och `cam.near` 0,25, fågelns flykt och hackande, kritan syns på "Hej då, kritan", fler rörelser på kaninen.
- Kontrollerat med täta bilder (6/s) och `kod/qa-motion.mjs` (pass).

## Runda 8 – Sannas tre anteckningar (2026-11-30)
- **Vantarna av** när muggen har landat på sätet (rad 54), inte på rad 51. Rad 51 är 1,65 s kortare och rad 54 lika mycket längre, så tiderna före och efter står kvar.
- **Närmare utsnitt** från att muggen flyger ner (vyn `mugg`), till klunken.
- **Rad 68** är "Vilken rolig vinterdag! Men nu får vi säga hej då." (v4, originalet i `produktion/ljud-original/roster/066/malin-68-v4.mp3`) i stället för "Det är dags att säga hej då.". Kaninen nickar. Filmen är 2,8 s längre.
- Renderat om: 174–208 s och 233 s till slutet, resten ur runda 7.
