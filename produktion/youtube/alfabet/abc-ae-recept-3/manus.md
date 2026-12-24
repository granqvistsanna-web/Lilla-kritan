# Kritans ABC Ä – recept 3: Älgen och rutschkanan

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden *Å, Ä, Ö* i `plan-recept-3.md` (*"förslag: älgen (Ä)"*). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: ny handling godkänd av Sanna 2026-12-06 ("Ja, båda").** Sanna bestämde 2026-12-06 att Ä får en ny handling ("Ja, skriv om dem"): *baka* krockade med U (ugglan bakar bullar), och bollen ritas redan fel i R. Det gamla manuset (*Älgen bakar*, godkänt 2026-12-06) ligger i `aldre/manus-baka.md`. Orden och älgens bild är kvar: älgen 2 (`assets/karaktarer/algen-ella/algen-ella.jpeg`), figurfilen `karaktarer/algen-ella.md`. **Äppelkakan behövs inte längre** (`assets/rekvisita/appelkaka/`, `rekvisita/appelkaka.md`); Sanna bestämmer om den sparas eller tas bort.

**Scenen är byggd och förhandsvisningen (4:28 med prenumerera-kortet, `--snabb`, instrumentalt disco) ligger under Att granska som ABC-ae3 sedan 2026-12-23. Väntar på Sannas granskning av filmen och riggen, sedan slutrendering i 1080p.**

## Feedback 24 december 2026 (gäller före allt nedan)

- **Älgen är större i hela filmen** (Sanna, 0:59 *"bigger elk"*), som åsnan i Å: `MITT` 1,5 och `NARA` 1,62 (var 1,2 och 1,35), vid rutschkanan `KOMPIS` och `NARAK` 1,25 (var 0,95, höjden 537 px mot 408), i discot 1,45 (var 1,15) och 60 px längre åt vänster, så att arm och svans går fria från klossen. I närbilderna vid rutschkanan glider Ä-märket upp ur bild (`markeUt`, `markeIn`), annars går hornen in under det, och kameran står lite längre bort: 1,6 när älgen är ledsen (var 2,0), 1,28 när ägget och äpplet åker (var 1,4, så att hornen ryms i hoppen) och 1,35 i discot (var 1,5). Klossarna och gömleken är som förut.
- **Ä-märkets toner är nya** (0:09 *"when letter ä says ä sounds like ah"*): alla sex mäter F1 660–950 och F2 2 100–2 370 Hz (de gamla 1 640–1 960). `x-glad`, `x-ja` och `x-hejda` lästes in en gång till 24/12 efter *"Bä! Ä! Bä! Ä!"* (`olivia-15-ba`, `olivia-16-ba`), eftersom 23 decembers versioner låg nära *a* (F2 1 765–2 000, sparade i `aldre/lat-som-a-2/`).

**Meningen:** Älgen vill åka rutschkana, men rutschkanan är för liten för en älg. Malin ber kritan rita något som kan åka, på Ä. Kritan ritar fel (en ballong, som flyger iväg i stället för att åka, hej då!). Kritan ritar ett ägg, som åker ner: wiii! Sedan rullar något rött in vid kanten. Det är ett äpple! Det hoppar uppför stegen och åker också, och sedan åker ägget och äpplet tillsammans en gång till.

Orden är **älg, ägg, äpple**, alla med **kort ä** (som i *älg*, samma ä i alla tre). Ä före r låter öppnare (*ärta*, *ärm*) och långt ä (*äta*) låter annorlunda, så de tas inte med. Ballongen är den udda både i berättelsen och i muren.

Handlingen är *Åka rutschkana* (fast det är kompisarna som åker, för älgen är för stor). Ingen bokstav har haft den, och den är ingen låtsaslek som Ö (golvet är havet), ingen mat (W:s wok) och inget som flyger iväg med något (Z:s zeppelinare).

**Andra val som prövades och föll bort:**
- **Balansera på hornen** (ägget i den ena vanten, äpplet i den andra): roligt med älgens kännetecken, men för likt H, där hatten och humlan landar på hundens huvud.
- **Leka affär** (disken är tom, ägget och äpplet blir varorna): en låtsaslek som Ö:s, och nära O:s fika.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | älgen, en v2-figur (`karaktarer/algen-ella`, internt namn), som står på två ben, framifrån, med små, mjuka, runda horn. Riggas med `lk-figur` **som hunden** `hunden-hugo` och björnen: kroppen med huvudet, två små öron med efterhäng, armar, ben, mulfläcken som egen yta. **Hornen sitter i huvudets bild** och är ingen egen del | bilden vald (nr 2), rigg inte gjord |
| Rutschkanan | gula rutschkanan `rekvisita/rutschkana-gul` (Gissa teckningen): brun stege till vänster, gul ränna som svänger ner åt höger, från sidan. Den är ritad i Shortens tunnare kritstil, inte v2. Prova den i en stillbild bredvid älgen; ser den för tunn ut ritas den i kod (gul ränna och brun stege med vit kant och kritkorn, som D:s dörr) eller görs om i Flow, **och då frågar jag Sanna först** | ja (eller i kod) |
| Kritan ritar fel, och den udda i muren | röda ballongen `rekvisita/ballong-rod` (013, B) med knut och snöre, kontur finns (`cut/ballong-rod-kontur.json`, `ballong-rod-tunn.png` med rätt kant) | ja |
| Ord 2 | ägget `rekvisita/agg-abc` (E på engelska), helt och stående, gräddvitt med beige ton nedtill, kontur finns | ja |
| Ord 3 | äpplet `rekvisita/applet-rott` v3 (013), rött, utan ansikte, art direction v2 (`cut/applet-rott-v3-tunn.png`), kontur `cut/applet-rott-v3-kontur.json` (2026-12-06) | ja |

**Bokstaven Ä:** äppelgrön `#6BBF3A` (Ä som i äpple; ligger nära J:s limegrön `#86B52C`, så jämför dem bredvid varandra). **`UDDA = 2`**: ballongen uppe till vänster i muren.

**Dragen:** versalen som A (`A_DRAG` ur A: vänstra benet nerifrån upp till toppen, högra benet ner, tvärstrecket), sedan **prickarna sist**, vänster först, varje prick en fylld fläck som kritan ritar i en spiral (`ifyllt`). Gemenen ä som a (ringen och stapeln, `GEMEN` ur A), sedan prickarna. Prickarna får plats inom plattans ram: sänk `A_SKALA` lite och flytta A:et nedåt; ansiktet sitter som A:s (`HUVUD_M`), gemenens ansikte på ringen, och prickarna sitter fritt ovanför (inte i ansiktet).

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | Ä-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita Ä:et på *"Titta"*: A:et, sedan de två prickarna. Det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ä! · Hej på dig, Ä! · Ska vi leka tillsammans, Ä? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Älgen | Konturen, öronen, mulen, hornen sist (frågan på hornen), paus 3,3 s | Hmm … · Vem är det? · En älg! · Älg börjar på Ä! | `p-ae-alg`, `x-ja` |
| | Älgen går åt vänster och vinkar | Hej hej, älgen! | |
| 3 Viljan | Rutschkanan glider in från höger och stannar med stegen strax till höger om älgen. Älgen tittar, nyfiken, och hoppar till av glädje | Titta, en rutschkana! · Älgen vill åka rutschkana. | |
| | Älgen ställer sig bredvid stegen: rännans topp når bara upp till älgens axel. Älgen tittar upp, sedan ner, och ser ledsen ut. Närbild på älgen | Oj! Rutschkanan är för liten för älgen. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något som kan åka rutschkana? | |
| | Älgen lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, älgen? · Ska det börja på Ä? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar ballongen högst upp på rutschkanan: konturen, knuten, snöret sist (frågan på snöret) | Hmm … · Vad blir det? · Ballong? · Oj, en ballong! | `x-undrar`, `x-nej` |
| | Ballongen lyfter från rutschkanans topp och flyger sakta rakt upp och ut ur bild, snöret svajar. Älgen skrattar och skakar på huvudet. Kritan vickar blygt | Ha ha! Busiga kritan! · Ballongen åker inte, den flyger! · Ballong börjar inte på Ä. · Hej då, ballongen! | |
| 5 Ägget | Kritan ritar ägget högst upp på rutschkanan: konturen, sedan den ljusa tonen nedtill (frågan på konturens topp) | Vi provar igen! · Något som kan åka rutschkana, på Ä, tack! · Hmm … · Vad blir det? · Ett ägg! · Ägg börjar också på Ä! | `p-ae-agg`, `x-ja` |
| | Ägget vickar till och glider ner för rännan, saktar in på den platta änden och stannar där med ett litet vick | Wiii! Ägget åker rutschkana! | |
| | Älgen hoppar glad och nickar till kritan | Tack, kritan! | |
| 6 Äpplet | Något rullar utanför bild, *dunk, dunk*. En röd rund kant med en liten stjälk och ett grönt blad tittar in vid högra kanten, rullar tillbaka, tittar in igen (frågan, paus 3 s) | Oj! Vad rullar där? | |
| | Äpplet rullar in och stannar bredvid ägget | Ett äpple! · Äpple börjar också på Ä! | `p-ae-apple`, `x-ja` |
| | Äpplet rullar under rännan fram till stegen, hoppar uppför stegen en pinne i taget, *dunk, dunk, dunk*, och åker ner och stannar bredvid ägget. Älgen hoppar glad | Äpplet vill också åka! · Wiii! | |
| | Ägget och äpplet rullar till stegen, hoppar upp och åker ner tillsammans. Älgen hoppar och jublar | En gång till! · Wiii! | |
| 7 Leken | Rutschkanan glider ut åt höger. Ägget och äpplet poppar fram på sina klossar (som den udda, de har redan synts). Gömleken: älgens kloss slutar **i mitten**. Muren: `UDDA` 2, ballongens kloss uppe till vänster | Nu leker vi med klossarna! · Titta noga på älgen. · Var är älgen nu? · Där är älgen! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Ä? *(paus)* · Ballong? · Oj, en ballong! · Ballong börjar inte på Ä. · Hej då, ballongen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Danssången, slutet som F–Q | Älg, ägg, äpple. · Alla tre börjar på Ä! · Nu blir det disco! · Titta, älgen dansar! · Hej då! Vi ses! | `x-hejda` |

**Olivias toner** (`olivia-ae-recept-3.txt`, en tagning, v4, `language_code sv`): `x-glad` *Ä!* · `x-halsar` *Ä-ä!* · `x-ja` *Ä!* (ett ivrigt, och märket hoppar två gånger) · `x-nej` *Ä-ä.* · `x-undrar` *Ä?* · `x-hejda` *Ä!* (jätteglatt) · `p-ae-alg` *Ä, älg!* · `p-ae-agg` *Ä, ägg!* · `p-ae-apple` *Ä, äpple!* **Ett ä i stället för två** i `x-ja`, `x-hejda` och ljudningen: danssången har bara ett eko för Ä eftersom *"ä, ä"* låter som nej (`format/abc-recept-3-kompisen-vill.md`, *Danssången*). Vokalen som i *älg*, kort och ljus. Olivias klipp är desamma som i det gamla manuset. **Omgjorda 2026-12-23** (Sanna: *"when letter ä says ä sounds like ah"*): ett ensamt *Ä!* blev *a* (F1 ca 1010, F2 ca 1650 Hz), så tonerna lästes in direkt efter ä-ord (*"Säl, läs, väg. Ä! Ä!"*) och är hela, ensamma *Ä* ur `olivia-4-ord` och två ur `olivia-2-ord`, valda på formanter (F1 660–950, F2 1765–2370), fonemmodellen i `verktyg/qa-uttal.py` och whisper (*Äh*, *Eh*). Vokaler klippta ur *fä* provades och valdes bort: resten av f:et lät som *ja*. Fler tagningar med samma text drog mot *a* igen, så mät alltid. Malins *"Bokstaven Ä!"* lät också som *a* och är inspelad på nytt efter *"Älg, ägg."* (`malin-4-bokstaven`). Alla filer är lika långa som förut, så bilden är oförändrad. De gamla ligger i röstmappens `aldre/lat-som-a/`.

## Att tänka på i bygget

- **Älgen är ny:** bilden är vald, sedan `lk-figur` som hunden (öronen med efterhäng och lång rot, *Långa rötter*). Sanna godkänner riggen innan scenen byggs, som ormen i O och quokkan i Q. Älgen är snäll och liten: rund kropp, stor mjuk mule, små runda horn som två vantar, inga spetsar.
- **Hornen och öronen:** hornen ritas sist i skissen (där kommer frågan, det är älgens kännetecken). De sitter fast i huvudet; öronen sitter under hornen och svänger utan att gå in i dem.
- **För liten:** rutschkanan ska vara tydligt för liten, så att barnet ser det direkt: rännans topp i höjd med älgens axel, stegen inte mycket högre. Älgen klättrar inte och sätter sig inte: den ställer sig bredvid, tittar upp och ner och blir ledsen. Ingen sitter i något och ingen håller något.
- **Inget går genom något:** sakerna glider på rännans ovansida (en bana längs rännans överkant, mätt i bilden), och de rör sig aldrig in i rännan. Äpplet hoppar från pinne till pinne på stegen och rullar under rännan genom den tomma luften, inte genom stegen. Ballongen lyfter rakt upp; snöret svajar men går inte genom rännan eller ut genom väggen innan den är ur bild. Ägget och äpplet stannar bredvid varandra, inte i varandra.
- **Ägget knäcks aldrig:** det glider mjukt, saktar in på den platta änden och vickar lite. Inga sprickor, inget som rinner.
- **Äpplet gissas utan teckning**, som pingvinen i P: kanten med stjälken och bladet vid kanten, frågan och pausen kvar. Det är en sak, så frågan är *"Vad rullar där?"* (inte *"Vem är det?"*, och aldrig *"Vad kan det vara?"*).
- **Ägget syns mot väggen:** det är gräddvitt; mät kontrasten i en stillbild (receptets *Det felritade djuret syns mot väggen*), och ge det en tydligare beige ton nedtill om det försvinner. Den gula rännan bakom ägget hjälper.
- **Storlekarna:** älgen 430 px hög med hornen, som de andra kompisarna. Ägget och äpplet ungefär en fjärdedel av älgens höjd, så att de ryms på rännan. Ballongen lika stor som ägget.
- **Läten:** ett mjukt brum för älgen (Openverse först, inget högt bröl; annars `brum-glad` tills vidare), ett lätt *fiuu* när ballongen lyfter, ett mjukt glidljud på *wiii* (Malin säger *wiii*, ljudet ligger under och efter), *dunk, dunk* när äpplet rullar och hoppar på stegen. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** P mitten, Q vänster, Å höger, Ä **mitten**: `START = [älgen, ägget, äpplet]`, bytena `[0,1], [1,2], [1,2]`. Kör `krock.mjs`.
- **Uttal:** *Ä* i Malins manus är bokstavsnamnet. Malin och Olivia får `language_code sv` från början. Lyssna så att *ägg* inte blir *egg* och *älg* inte *elg*.
- **Danssången** `hej-ae.m4a` är Sannas egen tagning (prompten för Ä finns i `abc-sang/sangtexter.md`, med ett eko och *"och Ä vill med!"*); tills dess befintlig disco som i I och L–Q.

## Bilder

Inga nya bilder behövs om den gula rutschkanan passar: älgen är vald, och ballongen, ägget och äpplet finns. Ballongen och ägget har konturer, äpplet får en med `kontur-bild.py`. Passar rutschkanan inte ritas den i kod; en ny Flow-bild görs bara om Sanna säger ja.

## Grindar

1. Sanna godkänner den nya meningen och replikerna. 2. Rutschkanan i en stillbild bredvid älgen (befintlig bild eller kod); äpplets kontur. 3. Älgens rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur Q:s scen (älgens rigg i stället för quokkans, rutschkanan i stället för quilten).

**Dansen (Sanna 2026-12-22: *"instrumental dance for all videos"*):** instrumentalen `disco-funkig.m4a` efter *Discot på instrumentalen* i receptet. Sången `sager-ae.m4a` används inte.
