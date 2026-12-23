# Kritans ABC Å – recept 3: Åsnan och båten

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden *Å, Ä, Ö* i `plan-recept-3.md` (*"Å svårt"*). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: meningen, orden, replikerna och Flow-prompterna godkända av Sanna 2026-12-06 ("Ja, alla tre"). Flow-bilderna gjorda 2026-12-06 (4 varianter var i `bilder/`, med `*-jamforelse.jpg`), valda av Sanna 2026-12-06: åsnan 3 (`assets/karaktarer/asnan-ake/asnan-ake.jpeg`), åran 3 (`assets/rekvisita/ara/ara.jpeg`), ålen 4 (`assets/rekvisita/al-abc/al-abc.jpeg`); alla fyra varianter i `original/`. Figur- och rekvisitafilerna skrivna 2026-12-06 (`karaktarer/asnan-ake.md`, `rekvisita/ara.md`, `rekvisita/al-abc.md`). Nästa: urklipp, kontur och åsnans rigg.**

**Scenen är byggd och förhandsvisningen (4:33 med prenumerera-kortet, `--snabb`, instrumentalt disco) ligger under Att granska som ABC-aa3 sedan 2026-12-23. Väntar på Sannas granskning av filmen och riggen, sedan slutrendering i 1080p.**

**Meningen:** Åsnans lilla båt har glidit ut på dammen och stannat mitt på vattnet. Åsnan når inte. Malin ber kritan rita något, på Å, så att båten kommer tillbaka. Kritan ritar fel (en bil, som inte kan åka på vattnet, hej då!). Kritan ritar en åra, som hoppar ner i båten och ror den hem till åsnan. Plask: ett litet huvud tittar upp ur vattnet. Det är ålen! Den vill också åka båt.

Orden är **åsna, åra, ål**, alla med **långt å** (som i *på*, samma å som Olivia och danssången säger). *Åtta* och *ånga* har kort å och tas inte med; *åska* är för läskigt. Bilen är den udda både i berättelsen och i muren.

Handlingen är *Få tillbaka något som glidit iväg*, som ingen bokstav har haft.

**Andra val för orden:**
- **Åsna, åra, åtta:** i stället för ålen kommer åtta ankungar simmande efter båten, och Malin räknar till åtta (siffran blir ett klistermärke, skillen `klistermarken`; ankungen finns, `rekvisita/ankunge-gul`). Ingen ny djurbild, men *åtta* har kort å.
- **Åsna, åra, ål utan båt:** åran läggs som en bro över en smal bäck, och åsnan går över. Vatten som rinner är svårare att göra lugnt, och en åra som bro är en omväg.

## Feedback 2 den 23 december 2026 (gäller före allt nedan)

- **Åsnan är större i hela filmen** (Sanna, 0:31 *"make åsna bigger"* och 4:04 *"bigger ddonkey"*): `MITT` 1,5 och `NARA` 1,62 (var 1,2 och 1,35), vid dammen `KOMPIS` och `NARAK` 1,25 (var 0,95), i discot 1,5 (var 1,15). I närbilderna vid dammen glider Å-märket upp ur bild (`markeUt`, `markeIn`), annars går öronen in under det.
- **Klossarna i discot är hela i bild** (Sanna: *"Ja, flytta in dem"*): de är lite mindre (`PS` 210, var 230) och står längre in (`LX` 425, `RX0` 1375, ålens kloss först 1622). Åsnan är lika stor men står 45 px längre åt vänster, och närbilden följer med, så att arm och svans går fria från tornet. Klappens små streck sitter vid tassarna, inte över munnen. Förra filmen: `aldre/abc-aa-recept-3-fore-klossar-in.mp4`.
- **Mindre mule och mun, och krita på pälsen** (0:31 *"smaller mouth, add a bit crayon texture highlight"*): mulen är 76 % och munnen 72 % av förut (`NOS`, `MUN` i `asnaRigg`). Kroppen är `asna-krita/ake-body-tom.png`, gjord med `verktyg/kritskugga.py` med starkare ljusa streck. Bara i den här filmen, figurens egna filer är orörda. Riggen är nya stilen (`verktyg/rigg-nystil.js`), med mjuka öron och svans.
- **Ögonen vid 0:31** hade inte fastnat, det var en vanlig blinkning som hamnade på landningen. Åsnan blinkar inte längre i hoppet.
- **Ångbåt i alla repliker** (0:47 *"should be ångbåt, edit lines"*). Nya: Titta, en ångbåt! · **Ångbåt börjar också på Å!** (ny, `n-angbat-aa`, märket hoppar till) · Åsnan vill leka med ångbåten. · Oj! Ångbåten är långt ute. · Kritan, kan du rita något, så att ångbåten kommer hit? · Något till ångbåten, på Å, tack! · Åran ror ångbåten! · Nu når åsnan ångbåten. · Ålen vill också åka ångbåt! · Åsnan och ålen leker med ångbåten. De tre orden (åsna, åra, ål) och klossleken är som förut. *Ångbåt* har kort å, så den är ett extra ord och inte ett av de tre.
- **Å-märkets toner är nya** (4:27 *"improve louse å å sound"*): alla sex (`x-glad`, `x-halsar`, `x-ja`, `x-nej`, `x-undrar`, `x-hejda`) är ett långt å som i *åsna*. De gamla lät som ett öppet "ah" (F2 1 316–2 936 Hz), de nya har F2 910–1 110 Hz (Malins å i *Å*: 907). Rösten är Olivia, märkets röst sedan 24 november. De är klippta ur tagningarna `olivia-6`, `-7` och `-11` i `produktion/ljud-original/roster/abc-aa-recept-3/`: ord som *blå* och *grå* före tonen håller vokalen rätt.
- **Plask och bubblor i ålens del** hörs nu (Sanna: *"Slå på ljuden"*): tre ljud vid skuggan och när ålen simmar upp låg bakom kommentarer i koden och spelades aldrig.
- Gamla ljud: `assets/ljud/roster/alfabet/abc-aa-recept-3/aldre/*-fore-angbat.m4a`. Förra filmen och scenen: `aldre/abc-aa-recept-3-fore-storre-asna.mp4` och `aldre/index-fore-storre-asna.html`.

## Feedback 2026-12-23 (gäller före texten nedan)

- **Båten är en ångbåt** (Sanna, 1:51: *"make boat more look like ångboat"*): `rekvisita/angbat` med hög marinblå skorsten med röd och gräddvit rand, däckshus i två våningar, tre runda fönster och öppet däck i fören och aktern. Mjuka ångpuffar stiger ur skorstenen (kod, `puffar`). Kritan ritar aldrig båten, den glider in med dammen. Den ersätter badbåten i hela berättelsen.
- **Hela ålen syns** (Sanna, 2:41: *"need to show more of eel"*): den raka bilden `al-lang.png` ligger som ett band av smala remsor längs en kurva (`AT`, `alSim`), så att hela kroppen slingrar sig. Först en svag, lång skugga djupt nere, sedan simmar hela ålen upp till ytan **före** *"Vem är det?"* och slingrar sig genom hela pausen. Den hoppar i en båge i sitt eget spår (`alSparet`) och ligger sedan i ångbåten med huvudet i fören och svansen i aktern, mellan däckshuset och relingen.
- **På klossen, i muren och i discot** är det samma ål i en S-kurva (`al-slingrar.png`, gjord av `al-kloss.py`).
- Dammen är lite större åt höger, så att hela ålen får plats, och pulkan stannar därför lite längre åt höger. Inga nya repliker. Den förra filmen: `aldre/abc-aa-recept-3-fore-feedback.mp4`.

## Nytt fel (2026-12-23, gäller före texten nedan)

**Kritan ritar fel: pulka i stället för bil** (Sanna: *"Swap all six"*, så att samma fel inte kommer i flera bokstäver). Den glider fram till dammens kant två gånger: den kan inte åka på vattnet. Den glider ut åt höger. I muren är den udda klossen pulkan. Där bilen nämns längre ner gäller pulkan.

Nya repliker (Malin, v4): Pulka? · Oj, en pulka! · Pulkan kan inte åka på vattnet! · Pulka börjar inte på Å. · Hej då, pulkan! · Ha ha! Kritan släppte ner pulkan!

Bädden är `gissa-glad-plockig` (Sannas val 2026-12-23). Tempot är som förut. Den förra filmen och scenen ligger i `aldre/` (`…-fore-pulka`).

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | **ny:** åsnan, en v2-figur (`karaktarer/asnan-ake`, internt namn), som står på två ben, framifrån, med långa öron. Riggas med `lk-figur` **som kaninen** `kaninen-kanel`: samma delar (kroppen med huvudet, två långa öron med efterhäng, armar, ben, svans, mulfläcken som egen yta), så kaninens rigg och öronkod kan tas rakt av. Luggen sitter i huvudets bild och är ingen egen del | nej, Flow-bild nedan, sedan rigg |
| Båten | badbåten `rekvisita/badbat` (020), en liten leksaksbåt från sidan, **vänd åt vänster**, utan vatten i bilden (vattenlinjen läggs i kod) | ja |
| Dammen | en platt, ljusblå rundad form på golvet i kod, som P:s pöl men större (ca 900 px bred), med några vita glitter. Vattnet ligger stilla, bara små ringar där något rör vid det | i kod |
| Kritan ritar fel, och den udda i muren | bilen `rekvisita/bil-rod` med hjul och kontur (A, N) | ja |
| Ord 2 | **ny:** åran, en träåra med rundat blad, kontur med `kontur-bild.py` | ja: `rekvisita/ara`, urklipp och kontur 2026-12-06 |
| Ord 3 | **ny:** ålen, ett vanligt djur från sidan (inte en figur), **vänd åt vänster**: en lång, mjuk fisk i en svag S-böj med en tydlig fena längs ryggen och en liten rund bröstfena, så att den inte ser ut som ormen i O. I berättelsen syns bara huvudet och halsen ovanför vattnet och båtkanten; hela bilden behövs på klossen. Ögat och munnen i kod | ja: `rekvisita/al-abc`, urklipp och kontur 2026-12-06 |

**Bokstaven Å:** marinblå `#24467A` (ingen bokstav har haft den). **`UDDA = 3`**: bilen uppe till höger i muren.

**Dragen:** versalen som A (`A_DRAG` ur A: vänstra benet nerifrån upp till toppen, högra benet ner, tvärstrecket), sedan **ringen sist**, en liten cirkel ovanför toppen, medurs från sin topp. Gemenen å som a (ringen och stapeln på höger sida, `GEMEN` ur A), sedan ringen ovanför sist. Ringen får plats inom plattans ram: sänk `A_SKALA` och flytta A:et lite nedåt, ansiktet sitter som A:s (`HUVUD_M`) mellan benen, gemenens ansikte på ringen.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | Å-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita Å:et på *"Titta"*: A:et, sedan ringen ovanför. Det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Å! · Hej på dig, Å! · Ska vi leka tillsammans, Å? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Åsnan | Konturen, de långa öronen, mulen, luggen sist (frågan på öronen), paus 3,3 s | Hmm … · Vem är det? · En åsna! · Åsna börjar på Å! | `p-aa-aa-asna`, `x-ja` |
| | Åsnan går åt vänster och vinkar, öronen gungar efter | Hej hej, åsnan! | |
| 3 Viljan | Dammen breder ut sig på golvet till höger. Den lilla båten glider in på vattnet från höger och stannar mitt i dammen. Åsnan tittar, nyfiken | Titta, en båt! · Åsnan vill leka med båten. | |
| | Åsnan går fram till kanten och lutar sig fram mot båten, öronen fram. Båten guppar kvar långt ute. Närbild: åsnan ledsen, öronen sjunker | Oj! Båten är långt ute. · Åsnan når inte. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något, så att båten kommer hit? | |
| | Åsnan lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, åsnan? · Ska det börja på Å? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar bilen till höger på golvet, vid dammens kant: konturen, hjulen (frågan på ett hjul), fönstret | Hmm … · Vad blir det? · Bil? · Oj, en bil! | `x-undrar`, `x-nej` |
| | Bilen rullar fram till vattnet och stannar tvärt vid kanten (*brum*, *tut*), backar. Åsnan skakar på huvudet. Kritan vickar blygt. Bilen kör ut åt höger | Ha ha! Busiga kritan! · Bilen kan inte åka på vattnet! · Bil börjar inte på Å. · Hej då, bilen! | |
| 5 Åran | Kritan ritar åran i luften ovanför båten: konturen, bladet, handtaget sist (frågan på bladet) | Vi provar igen! · Något till båten, på Å, tack! · Hmm … · Vad blir det? · En åra! · Åra börjar också på Å! | `p-aa-aa-ara`, `x-ja` |
| | Åran hoppar ner i båten och ställer sig snett. Den ror av sig själv, *plask, plask*: bladet doppas, små ringar på vattnet, och båten glider fram till kanten framför åsnan | Åran ror båten! | |
| | Åsnan hoppar glad och nosar på båten | Nu når åsnan båten. · Tack, kritan! | |
| 6 Ålen | *blubb* (bubblor) vid båten. Ett litet runt huvud tittar upp ur vattnet bredvid båten, sjunker ner, tittar upp igen (frågan, paus 3 s) | Oj! Någon bor i vattnet. · Vem är det? | |
| | Ålen lyfter huvudet högre, så att ryggfenan syns | En ål! · Ål börjar också på Å! · Hej, ålen! | `p-aa-aa-al`, `x-ja` |
| | Ålen gör ett litet hopp upp i båten (*plask*), huvudet tittar fram över båtkanten. Åsnan skrattar | Ålen vill också åka båt! | |
| | Åran ror en liten runda på dammen med ålen, och tillbaka till kanten. Åsnan går med längs kanten | Åsnan och ålen leker med båten. | |
| 7 Leken | Dammen, båten och ålen glider ut åt höger. Åran och ålen poppar fram på sina klossar (som den udda, de har redan synts). Gömleken: åsnans kloss slutar **till höger**. Muren: `UDDA` 3, bilens kloss uppe till höger | Nu leker vi med klossarna! · Titta noga på åsnan. · Var är åsnan nu? · Där är åsnan! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Å? *(paus)* · Bil? · Oj, en bil! · Bil börjar inte på Å. · Hej då, bilen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Danssången, slutet som F–Q | Åsna, åra, ål. · Alla tre börjar på Å! · Nu blir det disco! · Titta, åsnan dansar! · Hej då! Vi ses! | `x-hejda` |

**Olivias toner** (`olivia-aa-recept-3.txt`, en tagning, v4, `language_code sv`): `x-glad` *Å!* · `x-halsar` *Å-å!* · `x-ja` *Å! Å!* · `x-nej` *Å-å.* · `x-undrar` *Å?* · `x-hejda` *Å! Å!* · `p-aa-aa-asna` *Å, å, åsna!* · `p-aa-aa-ara` *Å, å, åra!* · `p-aa-aa-al` *Å, å, ål!* Alla korta och ljusa, aldrig en suck (som danssångens uttalsrad: vokalen i *på*). Lyssna särskilt på `x-halsar` och `x-nej`: de får inte låta som *"åh nej"*.

## Att tänka på i bygget

- **Åsnan är ny:** Flow-bild (ansiktslös), Sanna väljer, sedan `lk-figur` som kaninen (öronen med efterhäng och lång rot, *Långa rötter*). Sanna godkänner riggen innan scenen byggs, som ormen i O och quokkan i Q. Åsnan är snäll och mjuk: rund kropp, stora öron, ljus mule, inget långt hästansikte.
- **Ingen sitter i båten:** åsnan står kvar på land hela tiden. Bara ålen hoppar upp i båten, och den är ett urklipp (som osten på tallriken). Åran står i båten, ingen håller den.
- **Vattnet rör sig inte:** dammen är platt och stilla. Det enda som rör sig är båten som guppar lite (`vicka`, högst 3°), små ringar där åran doppas och där ålen tittar upp, och några bubblor. Ingen våg och inget som rinner.
- **Inget går genom något:** ålen syns bara ovanför vattenlinjen (en mask längs dammens yta, som saker bakom något annat) och ovanför båtkanten (ålen ligger bakom båtens framsida). Bilen stannar vid kanten och kör aldrig ut i vattnet. Åran står i båten, bladet doppas bara i vattnet utanför båten.
- **Ålen gissas utan teckning**, som pingvinen i P: huvudet tittar upp, frågan och pausen kvar. Ryggfenan och bröstfenan är det som skiljer den från en orm; ålen ska vara en fisk, inte ormen igen.
- **Ingen vänder sig:** båten och ålen är vända åt vänster, båten glider in åt vänster och tillbaka åt vänster till åsnan. På rundan i del 6 glider den baklänges ut och fram igen, utan att vändas. Bilen är vänd åt höger och kör ut åt höger.
- **Storlekarna:** åsnan 430 px hög i plattan, som de andra kompisarna. Båten en leksak, ca 260 px lång. Ålens huvud lagom för båten; på klossen hela ålen lika stor som de andra bilderna.
- **Inför leken:** dammen torkar inte bort som P:s pöl (det är en damm): båten med ålen glider ut åt höger och dammen krymper efter. Åran och ålen poppar fram på sina klossar (`s.svar ??= 0`, `s.syns ??=`, som den udda).
- **Läten:** ett mjukt *i-a* för åsnan (Openverse först, kort och glatt; annars `brum-glad` tills vidare), `brum` och `tut` för bilen (A, N), `plask` och `droppar` när åran ror, *blubb* för bubblorna, `plask` när ålen hoppar i båten. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** O höger, P mitten, Q vänster, Å **höger**: `START = [åsnan, ålen, åran]`, bytena `[0,1], [1,2], [0,1]`. Kör `krock.mjs`; byter åran och ålen sida på väg in i muren, gör som P (låt ord 3 börja i mitten).
- **Uttal:** *Å* i Malins manus är bokstavsnamnet. Malin och Olivia får `language_code sv` från början (O:s första Olivia-tagning blev engelsk). *Åra* och *ål* ska ha långt å; lyssna så att *ål* inte blir *ål-* utan ett helt, kort ord med ljust slut.
- **Danssången** `hej-aa.m4a` är Sannas egen tagning (prompten för Å finns i `abc-sang/sangtexter.md`, med *"ja, Å är med!"*); tills dess befintlig disco som i I och L–Q.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för åsnan kaninen och pandan ansiktslösa (`assets/karaktarer/kaninen-kanel/premium/kanel-faceless.png`, `pandan-pim/premium/pim-faceless.png`), för åran paraplyet och nyckeln (`assets/rekvisita/paraply/cut/`, `nyckel`), för ålen pingvinen och oxen (`assets/rekvisita/pingvin/cut/pingvin.png`, `oxe`). Fyra tagningar av var, Sanna väljer.

**Åsnan** (först, eftersom den ska riggas):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little donkey for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in soft warm grey (#A39E9A) with a big pale cream tummy patch (#EFE6D8), a round head that is part of the body with a wide, soft, pale cream muzzle area at the bottom of the face, two long upright ears with a slightly darker grey tip and a soft pink inside (#E9B8B0), a small tuft of darker grey hair (#6E6763) between the ears, two short stubby arms clearly separate from the body at the sides, two short legs with small dark rounded hooves, and a thin tail with a dark tuft peeking out at one side. Round, soft and chubby, not a long horse face. No face in the image (the eyes, nostrils and smile are drawn in code). No saddle, no clothes, no text, no shading, no 3D, no shine. Centered, the donkey with its ears fills about 80 percent of the frame height, plain pure solid white background, no shadow.
```

**Åran:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE wooden rowing oar for a toddler picture book, seen from the side, lying diagonally from the lower left to the upper right: a straight, thick, rounded wooden shaft in warm honey wood (#C8955A) with a slightly darker grip at the upper end, and at the lower end a wide, flat, rounded paddle blade with a soft red tip band (#E5483A). Very simple, chunky and rounded. No boat, no water, no hand, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around. Centered with space around, plain pure solid white background, no shadow.
```

**Ålen:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly little eel, a real ordinary fish and not a snake, seen from the side, FACING LEFT, very simple and childish like a toddler picture-book drawing: a long, soft, plump body lying in one gentle S-curve, a round blunt head at the left, soft olive-grey back (#6F8A7A) and a pale creamy yellow belly (#F1E7C4), one long low soft fin running along the whole back and around the tail tip, and one small round fin just behind the head. Gentle and cute, round and chubby. NO eye, no mouth, no face details (the face is drawn in code), no teeth, no water, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, the eel fills about 80 percent of the frame width, plain pure solid white background, no shadow.
```

Åsnan får en ansiktslös bild direkt, och `lk-figur` delar den i kropp, öron, armar, ben och svans som kaninen. Ålens öga och mun mäts i bilden. Båten och bilen finns.

## Grindar

1. Sanna godkänner meningen, orden, replikerna och Flow-prompterna. 2. Åsnan, åran och ålen i Flow, Sanna väljer; urklipp och konturer. 3. Åsnans rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur Q:s scen (åsnans rigg i stället för quokkans, dammen och båten i stället för quilten).

**Dansen (Sanna 2026-12-22: *"instrumental dance for all videos"*):** instrumentalen `disco-funkig.m4a` efter *Discot på instrumentalen* i receptet. Sången `sager-aa.m4a` används inte.
