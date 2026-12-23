# Kritans ABC Ö – recept 3: Golvet är havet

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden *Å, Ä, Ö* i `plan-recept-3.md` (*"förslag: örnen (Ö)"*). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: ny handling godkänd av Sanna 2026-12-06 ("Ja, båda").** Sanna bestämde 2026-12-06 att Ö får en ny handling ("Ja, skriv om dem"): *sola* krockade med S (sälen vill sola, sol är S:s ord 2). Det gamla manuset (*Ödlan solar på ön*, godkänt 2026-12-06) ligger i `aldre/manus-sola.md`. Orden och bilderna är kvar: ödlan 3 (`assets/karaktarer/odlan-orjan/odlan-orjan.jpeg`) och ön 3 (`assets/rekvisita/o-abc/o-abc.jpeg`), figurfilerna `karaktarer/odlan-orjan.md` och `rekvisita/o-abc.md`. Solen behövs inte längre. Det här är den sista filmen i serien.

**Scenen är byggd och förhandsvisningen (4:25 med prenumerera-kortet, `--snabb`, instrumentalt disco) ligger under Att granska som ABC-oe3 sedan 2026-12-23. Väntar på Sannas granskning av filmen och riggen, sedan slutrendering i 1080p.**

**Meningen:** Ödlan vill leka att golvet är havet. Golvet blir blått, och nu står ödlan mitt i havet! Malin ber kritan rita något att stå på, på Ö. Kritan ritar fel (en gris, som simmar i havet; en gris är ingen ö, hej då!). Kritan ritar en ö, och ödlan hoppar upp på den. Något flyger förbi uppe vid kanten. Det är örnen! Den flyger över havet och landar på ön, och sedan är havet borta igen.

Orden är **ödla, ö, örn**. *Ödla* och *ö* har **slutet, långt ö** (som i *söt*, samma ö som Olivia och danssången säger). *Örn* har det öppnare ö som kommer före r. Det finns inget tredje ord med det slutna ö som små barn känner och som passar (*öga* är ingen sak att rita fel om, *öken* känner de inte), så örnen får vara med: barnet hör ändå ett ö, och örnen finns redan som bild. Grisen är den udda både i berättelsen och i muren.

Handlingen är *Leka att golvet är havet*, en låtsaslek som ingen bokstav har haft. Den liknar inte Å: där ligger en riktig damm mitt på golvet och åsnans båt har glidit ut; här blir hela golvet ett lekhav, och ingen båt är med. Ä är ingen låtsaslek (älgen och rutschkanan), och ingenting flyger iväg med något (Z:s zeppelinare): örnen kommer bara och vill vara med.

**Sista bokstaven:** en replik i del 8, före discot, säger att Ö är den sista bokstaven (*"Ö är den sista bokstaven. Från A till Ö!"*). Slutet efter sången är detsamma som i alla bokstäver.

**Andra val för orden:**
- **Örnen som kompis** (planens förslag): örnen vill landa på ön, och ödlan tittar fram som överraskning. Samma ord, men örnen blir en ny rigg (som ugglan `ugglan-ulla`, med vingarna som armar). Örnens bild i `rekvisita/orn-abc` är från sidan och kan inte riggas framifrån.

## Ny ödla (2026-12-23, gäller före texten nedan)

Sanna om 0:41: *"make this ödla character look more like a lizard"*. Ödlan är nu en liten ödla på fyra ben från sidan (`karaktarer/odlan.md`, hennes val nr 6). Den viftar på svansen och nickar där den förut vinkade. På ön står den till vänster och örnen längre åt höger. Den förra filmen och scenen ligger i `aldre/` (`…-fore-odla`).

## Nytt fel (2026-12-23, gäller före texten nedan)

**Kritan ritar fel: badboll i stället för gris** (Sanna: *"Swap all six"*, så att samma fel inte kommer i flera bokstäver). Den hoppar i havet och guppar, men den är ingen ö. Den guppar ut åt höger. I muren är den udda klossen badbollen. Där grisen nämns längre ner gäller badbollen.

Nya repliker (Malin, v4): Badboll? · Oj, en badboll! · Badbollen guppar! · Men en badboll är ingen ö. · Badboll börjar inte på Ö. · Hej då, badbollen! · Ha ha! Kritan släppte ner badbollen!

Bädden är `gissa-glad-plockig` (Sannas val 2026-12-23). Tempot är som förut. Den förra filmen och scenen ligger i `aldre/` (`…-fore-badboll`).

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | ödlan, en v2-figur (`karaktarer/odlan-orjan`, internt namn), som står på två ben, framifrån, med lång svans. Riggas med `lk-figur` **som grodan** `grodan-gurra` (kroppen med huvudet, armar, ben) och med **kaninens svanskod** för den långa svansen (en del, lång rot längs sin axel, `langre_rot.py --axel`, högst ±4°). Inga öron och inga horn | bilden vald (nr 3), rigg inte gjord |
| Lekhavet | hela golvet blir turkost (`#3FB3B8`) i ett kritsvep från vänster till höger, med några vita vågbågar i krita utspridda över det, ända fram till väggen. Ingen kant, ingen oval, inga glitter, ingen båt (så det inte ser ut som Å:s ljusblå damm). Det ligger stilla. I del 6 sveps det bort åt andra hållet och golvet är vanligt igen | i kod |
| Kritan ritar fel, och den udda i muren | grisen `rekvisita/gris-rosa` från sidan (D, H, K, P), med kontur | ja |
| Ord 2 | ön `rekvisita/o-abc`, i filmen utan grästuvan (`orn-flyg/o-utan-tuva.png`, den såg ut som en fena på ödlan, QA 2026-12-23): sandig topp, ett litet runt träd bak till höger, rak underkant som står på det turkosa golvet. Bred nog för två djur. Kontur med `kontur-bild.py` | ja: urklipp `cut/o-abc.png` och kontur 2026-12-06 |
| Ord 3 | örnen `rekvisita/orn-abc` (E på engelska), ett vanligt djur från sidan, redan **vänd åt vänster**, vingen som egen del (`cut/orn-abc-vinge.png`). I luften flyger den med vingslag, båda vingarna, av delarna i `orn-flyg/` (QA 2026-12-23), konturer finns. Ögat i kod | ja |

**Bokstaven Ö:** ockra `#C9872B` (ingen bokstav har haft den; O fick olivgrön i stället). Den syns bra mot det turkosa havet. **`UDDA = 1`**: grisen nere till höger i muren.

**Dragen:** versalen som O (O:s drag: ringen i ett drag uppifrån och moturs), sedan **prickarna sist**, vänster först, varje prick en fylld fläck som kritan ritar i en spiral (`ifyllt`). Gemenen ö: en liten ring, sedan prickarna. Prickarna får plats inom plattans ram: sänk skalan lite och flytta O:et nedåt; ansiktet sitter högt upp till vänster på ringen (som O), och prickarna sitter fritt ovanför.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | Ö-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita Ö:et på *"Titta"*: ringen, sedan de två prickarna. Det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ö! · Hej på dig, Ö! · Ska vi leka tillsammans, Ö? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Ödlan | Konturen, svansen, prickarna på ryggen, huvudet med den runda nosen sist (frågan på nosen), paus 3,3 s | Hmm … · Vem är det? · En ödla! · Ödla börjar på Ö! | `p-oe-oe-odla`, `x-ja` |
| | Ödlan går åt vänster och vinkar, svansen svänger efter | Hej hej, ödlan! | |
| 3 Viljan | Ödlan hoppar till och studsar på stället, glad | Ödlan vill leka en lek. · Vi leker att golvet är havet! | |
| | Golvet blir turkost i ett kritsvep från vänster till höger, med vita vågbågar. Ödlan tittar ner, lyfter ena foten, sedan den andra, som om det var blött. Närbild: ödlan ser förvånad ut | Oj! Nu står ödlan i havet! · Ödlan behöver något att stå på. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något som ödlan kan stå på? | |
| | Ödlan lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, ödlan? · Ska det börja på Ö? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar grisen i havet till höger: konturen, svansen, öronen (frågan på öronen) | Hmm … · Vad blir det? · Gris? · Oj, en gris! | `x-undrar`, `x-nej` |
| | Grisen guppar och sprattlar med benen som om den simmar, *plask*, *nöff*. Ödlan skrattar och skakar på huvudet. Kritan vickar blygt. Grisen simmar ut åt höger | Ha ha! Busiga kritan! · Grisen simmar! · Men en gris är ingen ö. · Gris börjar inte på Ö. · Hej då, grisen! | |
| 5 Ön | Kritan ritar ön till höger om ödlan: konturen, sanden och trädet sist (frågan på trädet) | Vi provar igen! · Något att stå på, på Ö, tack! · Hmm … · Vad blir det? · En ö! · Ön heter precis som bokstaven! | `p-oe-oe-o`, `x-ja` |
| | Ödlan tar sats och hoppar i en båge upp på ön och landar på sanden. Den studsar nöjd, svansen svänger | Hopp! Nu står ödlan på ön. | |
| | Ödlan vinkar till kritan | Tack, kritan! | |
| 6 Örnen | Ett sus uppe till höger. Ett vitt huvud med en gul näbb tittar in vid högra kanten högt uppe, drar sig tillbaka, tittar in igen (frågan, paus 3 s) | Oj! Någon flyger där. · Vem är det? | |
| | Örnen flyger in över havet med lugna vingslag, bromsar och landar på ön bredvid ödlan, ett litet hopp | En örn! · Örn börjar också på Ö! · Hej, örnen! | `p-oe-oe-orn`, `x-ja` |
| | Örnen fäller in vingen. Ödlan och örnen studsar lite tillsammans på ön | Örnen flyger över havet. · Nu är de två på ön! | |
| | Havet sveps bort åt vänster, golvet är vanligt igen. Ödlan hoppar ner från ön och tittar på golvet, glad | Nu är havet borta! | |
| 7 Leken | Ön och örnen glider ut åt höger. Ön och örnen poppar fram på sina klossar (som den udda, de har redan synts). Gömleken: ödlans kloss slutar **till vänster**. Muren: `UDDA` 1, grisens kloss nere till höger, och örnen hoppar upp på den | Nu leker vi med klossarna! · Titta noga på ödlan. · Var är ödlan nu? · Där är ödlan! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Ö? *(paus)* · Gris? · Oj, en gris! · Gris börjar inte på Ö. · Hej då, grisen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Märket i hörnet hoppar på *"Från A till Ö!"*. Danssången, slutet som F–Q | Ödla, ö, örn. · Alla tre börjar på Ö! · Ö är den sista bokstaven. Från A till Ö! · Nu blir det disco! · Titta, ödlan dansar! · Hej då! Vi ses! | `x-ja`, `x-hejda` |

**Olivias toner** (`olivia-oe-recept-3.txt`, en tagning, v4, `language_code sv`): `x-glad` *Ö!* · `x-halsar` *Ö-ö!* · `x-ja` *Ö! Ö!* · `x-nej` *Ö-ö.* · `x-undrar` *Ö?* · `x-hejda` *Ö! Ö!* · `p-oe-oe-odla` *Ö, ö, ödla!* · `p-oe-oe-o` *Ö, ö, ö!* · `p-oe-oe-orn` *Ö, ö, örn!* Vokalen som i *söt*, kort och ljus. `p-oe-oe-o` är bara bokstaven tre gånger, med avsikt (ön heter som bokstaven, och Malin säger det); tycker du att det blir för konstigt, stryk den, och märket säger bara `x-ja` efter ön. Lyssna så att `x-undrar` inte låter som tvekande *"öh?"*. Olivias klipp är desamma som i det gamla manuset.

## Att tänka på i bygget

- **Ödlan är ny:** bilden är vald, sedan `lk-figur` som grodan, med svansen som egen del (*Långa rötter*). Sanna godkänner riggen innan scenen byggs, som ormen i O och quokkan i Q. Ödlan är snäll och rund: stort runt huvud, rund nos, inga taggar, ingen tunga.
- **Ödlan ska inte se ut som grodan:** svansen och den längre, runda nosen är det som skiljer. Frågan *"Vem är det?"* kommer på nosen, när svansen redan syns.
- **Inte samma scen som Å:** Å har en ljusblå, rundad damm mitt på golvet med glitter och en båt. Här blir hela golvet turkost med vita vågbågar, utan kant och utan båt, och det kommer och går med ett kritsvep. Ställ en stillbild av Å:s damm bredvid lekhavet och jämför.
- **Det är en lek:** golvet är fortfarande golv. Ödlan och grisen står på det turkosa golvet med fötterna synliga, ingen sjunker, och ingen mask behövs. Grisen "simmar" genom att guppa och sprattla med benen på stället.
- **Inget går genom något:** ödlans hopp går i en båge upp på öns topp och den landar på sanden. Ön står på golvet med rak underkant. Örnen landar bredvid ödlan, inte på den, och vingen går inte in i trädet. Ödlan hoppar ner från ön innan ön glider ut.
- **Örnen gissas utan teckning**, som pingvinen i P: huvudet och näbben vid kanten, frågan och pausen kvar. Den glider lugnt (vingen lyft högst ca 30°, inga snabba slag). Inget läskigt: mjuk, rund örn, ingen klo i bild.
- **Ingen vänder sig:** örnen är vänd åt vänster och kommer in åt vänster. Grisen är vänd åt höger och simmar ut åt höger.
- **Storlekarna:** ödlan 430 px hög i plattan (utan svansen), som de andra kompisarna. Örnen lika stor i bild (*alla djur lika stora*), grisen som i K och P. Ön bred nog att två djur står på den med luft emellan (ca 950 px i scenens mått); mät i en stillbild.
- **Läten:** ett litet fniss eller pip för ödlan (befintliga ljud), ett mjukt kritsvep när havet kommer och går, ett lekfullt `plask` och `noff-glad` för grisen, ett mjukt sus och `fagel-pip` för örnen. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** Q vänster, Å höger, Ä mitten, Ö **vänster**: `START = [örnen, ön, ödlan]`, bytena `[1,2], [0,1], [1,2]`. Med `UDDA = 1` väntar örnen på golvet till höger och hoppar upp på grisens kloss (det passar en fågel). Kör `krock.mjs`.
- **Sista filmen:** *"Ö är den sista bokstaven. Från A till Ö!"* är en replik, före *"Nu blir det disco!"*, och märket hoppar på den. Slutet efter sången (*"Hej då! Vi ses!"*, `x-hejda`, kritirisen, prenumerera-kortet) är som i alla bokstäver.
- **Uttal:** *Ö* i Malins manus är bokstavsnamnet. Malin och Olivia får `language_code sv` från början. Lyssna så att *ödla* får långt, slutet ö och *ö* inte blir *öh*.
- **Danssången** `hej-oe.m4a` är Sannas egen tagning (prompten för Ö finns i `abc-sang/sangtexter.md`); tills dess befintlig disco som i I och L–Q.

## Bilder

Inga nya bilder behövs: ödlan och ön är valda och passar den nya berättelsen (ön har rak underkant och står lika bra på golvet som på vatten). Grisen och örnen finns med konturer; ön får en med `kontur-bild.py`. Lekhavet ritas i kod. Solen (`sol-gul`) används inte längre.

## Grindar

1. Sanna godkänner den nya meningen och replikerna. 2. Urklipp och kontur av ön; en stillbild av lekhavet bredvid Å:s damm. 3. Ödlans rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur Q:s scen (ödlans rigg i stället för quokkans, lekhavet och ön i stället för quilten).

**Dansen (Sanna 2026-12-22: *"instrumental dance for all videos"*):** instrumentalen `disco-funkig.m4a` efter *Discot på instrumentalen* i receptet. Sången `sager-oe.m4a` används inte.
