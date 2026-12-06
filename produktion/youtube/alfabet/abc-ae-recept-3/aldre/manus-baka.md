# Kritans ABC Ä – recept 3: Älgen bakar

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden *Å, Ä, Ö* i `plan-recept-3.md` (*"förslag: älgen (Ä)"*). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: meningen, orden, replikerna och Flow-prompterna godkända av Sanna 2026-12-06 ("Ja, alla tre"). Flow-bilderna gjorda 2026-12-06 (4 varianter var i `bilder/`, med `*-jamforelse.jpg`), valda av Sanna 2026-12-06: älgen 2 (`assets/karaktarer/algen-ella/algen-ella.jpeg`), äppelkakan 2 (`assets/rekvisita/appelkaka/appelkaka.jpeg`); alla fyra varianter i `original/`. Figur- och rekvisitafilerna skrivna 2026-12-06 (`karaktarer/algen-ella.md`, `rekvisita/appelkaka.md`). Nästa: urklipp, kontur och älgens rigg.**

**Meningen:** Älgen vill baka en kaka, men skålen är tom. Malin ber kritan rita något att baka med, på Ä. Kritan ritar fel (en boll, som hoppar i skålen och studsar ut igen, hej då!). Kritan ritar ett ägg, som hoppar upp i skålen: knack! Sedan rullar något rött in vid kanten. Det är ett äpple! Det hoppar också i skålen, skålen rör om av sig själv, och det blir en äppelkaka.

Orden är **älg, ägg, äpple**, alla med **kort ä** (som i *älg*, samma ä i alla tre). Ä före r låter öppnare (*ärta*, *ärm*) och långt ä (*äta*) låter annorlunda, så de tas inte med. *Äppelkaka* på slutet har samma ä och säger bokstaven en gång till, men är inget eget ord i muren. Bollen är den udda både i berättelsen och i muren.

Handlingen är *Baka*, som ingen bokstav har haft (K var kalas med en färdig kaka; här görs kakan av orden).

**Andra val för orden:**
- **Samma ord, korgen i stället för bak:** älgen ska på utflykt men korgen är tom (`rekvisita/korg` finns), ägget och äpplet hoppar i korgen. Ingen ny bild alls utom älgen, men det liknar O:s tomma tallrik.
- **Älg, äpple, äng:** en äng med blommor växer fram där älgen står. Inget ägg, men ängen är svårare att rita som en sak och att ha på en kloss.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | **ny:** älgen, en v2-figur (`karaktarer/algen-ella`, internt namn), som står på två ben, framifrån, med små, mjuka, runda horn. Riggas med `lk-figur` **som hunden** `hunden-hugo` och björnen: kroppen med huvudet, två små öron med efterhäng, armar, ben, mulfläcken som egen yta. **Hornen sitter i huvudets bild** och är ingen egen del: de behöver ingen led, kan inte svänga in i något och följer huvudet när det lutar | nej, Flow-bild nedan, sedan rigg |
| Skålen | en stor rund bakskål från sidan, ritad i kod (`kod:` i `SAKER`, som D:s dörr): ljusblå med vit rand, vit klistermärkeskant och kritkorn. Framkanten är en egen yta, så att det som hoppar ner i skålen försvinner bakom kanten | i kod |
| Kritan ritar fel, och den udda i muren | röda bollen `rekvisita/boll-rod` med kontur (C) | ja |
| Ord 2 | ägget `rekvisita/agg-abc` (E på engelska), helt och stående, gräddvitt med beige ton nedtill, kontur finns | ja |
| Ord 3 | äpplet `rekvisita/applet-rott` v3 (013), rött, utan ansikte, art direction v2 (`cut/applet-rott-v3-tunn.png`); kontur med `kontur-bild.py` | ja |
| Kakan | **ny:** en äppelkaka i en rund form, från sidan och lite ovanifrån, med äppelskivor ovanpå | nej, Flow-bild nedan |

**Bokstaven Ä:** äppelgrön `#6BBF3A` (Ä som i äpple; ligger nära J:s limegrön `#86B52C`, så jämför dem bredvid varandra). **`UDDA = 2`**: bollen uppe till vänster i muren.

**Dragen:** versalen som A (`A_DRAG` ur A: vänstra benet nerifrån upp till toppen, högra benet ner, tvärstrecket), sedan **prickarna sist**, vänster först, varje prick en fylld fläck som kritan ritar i en spiral (`ifyllt`). Gemenen ä som a (ringen och stapeln, `GEMEN` ur A), sedan prickarna. Prickarna får plats inom plattans ram: sänk `A_SKALA` lite och flytta A:et nedåt; ansiktet sitter som A:s (`HUVUD_M`), gemenens ansikte på ringen, och prickarna sitter fritt ovanför (inte i ansiktet).

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | Ä-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita Ä:et på *"Titta"*: A:et, sedan de två prickarna. Det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ä! · Hej på dig, Ä! · Ska vi leka tillsammans, Ä? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Älgen | Konturen, öronen, mulen, hornen sist (frågan på hornen), paus 3,3 s | Hmm … · Vem är det? · En älg! · Älg börjar på Ä! | `p-ae-alg`, `x-ja` |
| | Älgen går åt vänster och vinkar | Hej hej, älgen! | |
| 3 Viljan | Skålen glider in från höger och stannar på golvet till höger om älgen med en liten duns. Älgen tittar, nyfiken | Titta, en skål! · Älgen vill baka en kaka. | |
| | Älgen lutar sig fram och tittar ner i skålen. Närbild ner i skålen: tom. Älgen ser ledsen ut | Oj! Skålen är tom. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något att baka med? | |
| | Älgen lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, älgen? · Ska det börja på Ä? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar bollen ovanför skålen: konturen, ränderna (frågan på ränderna) | Hmm … · Vad blir det? · Boll? · Oj, en boll! | `x-undrar`, `x-nej` |
| | Bollen hoppar ner i skålen, *boing*, och studsar rakt upp och ut igen, landar på golvet och studsar en gång till. Älgen skrattar och skakar på huvudet. Kritan vickar blygt. Bollen rullar ut åt höger | Ha ha! Busiga kritan! · Bollen studsar ur skålen! · Boll börjar inte på Ä. · Hej då, bollen! | |
| 5 Ägget | Kritan ritar ägget ovanför skålen: konturen, sedan den ljusa tonen nedtill (frågan på konturens topp) | Vi provar igen! · Något att baka med, på Ä, tack! · Hmm … · Vad blir det? · Ett ägg! · Ägg börjar också på Ä! | `p-ae-agg`, `x-ja` |
| | Ägget hoppar upp på skålens kant, *knack*, och ner i skålen (bakom framkanten) | Knack! Ägget hoppar i skålen. | |
| | Älgen nickar till kritan | Tack, kritan! | |
| 6 Äpplet | Något rullar utanför bild, *dunk, dunk*. En röd rund kant med en liten stjälk och ett grönt blad tittar in vid högra kanten, rullar tillbaka, tittar in igen (frågan, paus 3 s) | Oj! Vad rullar där? | |
| | Äpplet rullar in och stannar vid skålen | Ett äpple! · Äpple börjar också på Ä! | `p-ae-apple`, `x-ja` |
| | Äpplet hoppar upp på skålens kant och ner i skålen. Älgen hoppar glad | Äpplet vill också vara med! | |
| | Skålen vickar av sig själv, några vita mjölpuffar stiger upp. *Pling*: en äppelkaka poppar upp ur skålen och landar på kanten | Rör, rör, rör! · En äppelkaka! | |
| | Älgen lutar sig fram och nosar på kakan, blundar och ler | Mums, vad gott det luktar! | |
| 7 Leken | Skålen och kakan glider ut åt höger. Ägget och äpplet poppar fram på sina klossar (som den udda, de har redan synts). Gömleken: älgens kloss slutar **i mitten**. Muren: `UDDA` 2, bollens kloss uppe till vänster | Nu leker vi med klossarna! · Titta noga på älgen. · Var är älgen nu? · Där är älgen! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Ä? *(paus)* · Boll? · Oj, en boll! · Boll börjar inte på Ä. · Hej då, bollen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Danssången, slutet som F–Q | Älg, ägg, äpple. · Alla tre börjar på Ä! · Nu blir det disco! · Titta, älgen dansar! · Hej då! Vi ses! | `x-hejda` |

**Olivias toner** (`olivia-ae-recept-3.txt`, en tagning, v4, `language_code sv`): `x-glad` *Ä!* · `x-halsar` *Ä-ä!* · `x-ja` *Ä!* (ett ivrigt, och märket hoppar två gånger) · `x-nej` *Ä-ä.* · `x-undrar` *Ä?* · `x-hejda` *Ä!* (jätteglatt) · `p-ae-alg` *Ä, älg!* · `p-ae-agg` *Ä, ägg!* · `p-ae-apple` *Ä, äpple!* **Ett ä i stället för två** i `x-ja`, `x-hejda` och ljudningen: danssången har bara ett eko för Ä eftersom *"ä, ä"* låter som nej (`format/abc-recept-3-kompisen-vill.md`, *Danssången*). Vokalen som i *älg*, kort och ljus.

## Att tänka på i bygget

- **Älgen är ny:** Flow-bild (ansiktslös), Sanna väljer, sedan `lk-figur` som hunden (öronen med efterhäng och lång rot, *Långa rötter*). Sanna godkänner riggen innan scenen byggs, som ormen i O och quokkan i Q. Älgen är snäll och liten: rund kropp, stor mjuk mule, små runda horn som två vantar, inga spetsar.
- **Hornen och öronen:** hornen ritas sist i skissen (där kommer frågan, det är älgens kännetecken). De sitter fast i huvudet; öronen sitter under hornen och svänger utan att gå in i dem.
- **Älgen håller ingenting:** skålen står på golvet, sakerna hoppar själva ner i den, och skålen rör om av sig själv (vickar). Ingen slev, ingen tass i skålen.
- **Inget går genom något:** det som hoppar i skålen landar på kanten först och försvinner bakom framkanten (egen yta framför). Bollen studsar upp ur skålens öppning, inte genom sidan. Kakan poppar upp ur öppningen och ställer sig på kanten. Älgens mule når kakan men går inte in i den.
- **Ägget knäcks aldrig i bild:** bara *knack* på kanten och ner. Inget gult som rinner.
- **Äpplet gissas utan teckning**, som pingvinen i P: kanten med stjälken och bladet vid kanten, frågan och pausen kvar. Det är en sak, så frågan är *"Vad rullar där?"* (inte *"Vem är det?"*, och aldrig *"Vad kan det vara?"*).
- **Ägget syns mot väggen:** det är gräddvitt; mät kontrasten i en stillbild (receptets *Det felritade djuret syns mot väggen*), och ge det en tydligare beige ton nedtill om det försvinner.
- **Storlekarna:** älgen 430 px hög med hornen, som de andra kompisarna. Skålen ungefär halva älgens höjd, så att älgen ser ner i den. Ägget och äpplet ryms i skålens öppning.
- **Läten:** ett mjukt brum för älgen (Openverse först, inget högt bröl; annars `brum-glad` tills vidare), `boing` för bollen (C), `knack` på skålkanten, *dunk, dunk* när äpplet rullar, ett mjukt *puff* för mjölet, `pling` för kakan. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** P mitten, Q vänster, Å höger, Ä **mitten**: `START = [älgen, ägget, äpplet]`, bytena `[0,1], [1,2], [1,2]`. Kör `krock.mjs`.
- **Uttal:** *Ä* i Malins manus är bokstavsnamnet. Malin och Olivia får `language_code sv` från början. Lyssna så att *ägg* inte blir *egg* och *älg* inte *elg*.
- **Danssången** `hej-ae.m4a` är Sannas egen tagning (prompten för Ä finns i `abc-sang/sangtexter.md`, med ett eko och *"och Ä vill med!"*); tills dess befintlig disco som i I och L–Q.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för älgen hunden och kaninen ansiktslösa (`assets/karaktarer/hunden-hugo/hunden-hugo-faceless.png`, `kaninen-kanel/premium/kanel-faceless.png`), för kakan kakan (ABC) och äpplet (`assets/rekvisita/kaka-abc/cut/kaka-abc.png`, `applet-rott/cut/applet-rott-v3.png`). Fyra tagningar av var, Sanna väljer.

**Älgen** (först, eftersom den ska riggas):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little moose for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in warm chocolate brown (#8A5E3F) with a big pale tan tummy patch (#E8D2B0), a round head that is part of the body with a big, soft, rounded pale tan muzzle at the bottom of the face, two small rounded ears at the sides of the head, and on top two small, soft, rounded antlers in light cream (#EFE2C4), each like a little mitten with three short round bumps, no sharp points. Two short stubby arms clearly separate from the body at the sides, two short legs with small dark rounded hooves. Round, soft and chubby, gentle and cute, not big or fierce. No face in the image (the eyes, nostrils and smile are drawn in code). No clothes, no text, no shading, no 3D, no shine. Centered, the moose with its antlers fills about 80 percent of the frame height, plain pure solid white background, no shadow.
```

**Äppelkakan:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, a thick clean even white sticker border), not their subjects. Draw ONE whole round apple cake for a toddler picture book, seen from the side and a little from above: a low round cake in a light golden crust (#E3B266) with a soft wavy edge, and on top a ring of thin apple slices with red skin (#D8463A) and pale yellow flesh (#F6E3A8) in a neat circle, with a light dusting of a few white sugar dots. Whole and complete: NO slice cut out, no plate, no candle, no steam, no face, no text, no shine, no highlights, no 3D. A thick, clean, even white sticker border all around. Centered, the cake fills about 75 percent of the frame width, plain pure solid white background, no shadow.
```

Älgen får en ansiktslös bild direkt, och `lk-figur` delar den i kropp, öron, armar och ben som hunden; hornen stannar i kroppens bild. Ägget och äpplet finns och behöver bara konturer (ägget har en). Skålen ritas i kod.

## Grindar

1. Sanna godkänner meningen, orden, replikerna och Flow-prompterna. 2. Älgen och äppelkakan i Flow, Sanna väljer; urklipp och konturer. 3. Älgens rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur Q:s scen (älgens rigg i stället för quokkans, skålen i stället för quilten).
