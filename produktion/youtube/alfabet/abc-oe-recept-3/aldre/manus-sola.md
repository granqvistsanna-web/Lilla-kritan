# Kritans ABC Ö – recept 3: Ödlan solar på ön

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden *Å, Ä, Ö* i `plan-recept-3.md` (*"förslag: örnen (Ö)"*). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: meningen, orden, replikerna och Flow-prompterna godkända av Sanna 2026-12-06 ("Ja, alla tre"). Flow-bilderna gjorda 2026-12-06 (4 varianter var i `bilder/`, med `*-jamforelse.jpg`), valda av Sanna 2026-12-06: ödlan 3 (`assets/karaktarer/odlan-orjan/odlan-orjan.jpeg`), ön 3 (`assets/rekvisita/o-abc/o-abc.jpeg`); alla fyra varianter i `original/`. Figur- och rekvisitafilerna skrivna 2026-12-06 (`karaktarer/odlan-orjan.md`, `rekvisita/o-abc.md`). Nästa: urklipp, kontur och ödlans rigg.** Det här är den sista filmen i serien.

**Meningen:** Solen lyser, men bara mitt på sjön. Där vill ödlan ligga och sola, men den kan inte stå på vattnet. Malin ber kritan rita något att sola på, på Ö. Kritan ritar fel (en gris, som hoppar i vattnet och badar; en gris är ingen ö, hej då!). Kritan ritar en ö mitt i solen, och ödlan hoppar dit och solar. Något flyger förbi uppe vid kanten. Det är örnen! Den landar på ön och vill också sola.

Orden är **ödla, ö, örn**. *Ödla* och *ö* har **slutet, långt ö** (som i *söt*, samma ö som Olivia och danssången säger). *Örn* har det öppnare ö som kommer före r. Det finns inget tredje ord med det slutna ö som små barn känner och som passar (*öga* är ingen sak att rita fel om, *öken* känner de inte), så örnen får vara med: barnet hör ändå ett ö, och örnen finns redan som bild. Grisen är den udda både i berättelsen och i muren.

Handlingen är *Sola*, som ingen bokstav har haft (H var tvärtom: hunden ville ha skugga).

**Sista bokstaven:** en replik i del 8, före discot, säger att Ö är den sista bokstaven (*"Ö är den sista bokstaven. Från A till Ö!"*). Slutet efter sången är detsamma som i alla bokstäver.

**Andra val för orden:**
- **Örnen som kompis** (planens förslag): örnen vill sola, ön, och ödlan tittar fram som överraskning. Samma ord, men örnen blir en ny rigg (som ugglan `ugglan-ulla`, med vingarna som armar) och ödlan en ny bild, alltså en ny bild mer. Örnens bild i `rekvisita/orn-abc` är från sidan och kan inte riggas framifrån.
- **Utan vatten:** Å har redan en damm. Vill du ha olika platser kan ön stå på golvet i en låtsaslek (*"golvet är havet"*), där golvet blir blått på Malins replik och ödlan hoppar till ön. Det blir samma bild men en lek i stället för en sjö.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | **ny:** ödlan, en v2-figur (`karaktarer/odlan-orjan`, internt namn), som står på två ben, framifrån, med lång svans. Riggas med `lk-figur` **som grodan** `grodan-gurra` (kroppen med huvudet, armar, ben) och med **kaninens svanskod** för den långa svansen (en del, lång rot längs sin axel, `langre_rot.py --axel`, högst ±4°). Inga öron och inga horn: den enklaste av de tre riggarna | nej, Flow-bild nedan, sedan rigg |
| Solen | `rekvisita/sol-gul` (062), som glider in högt uppe till höger, som P:s moln. Solfläcken på vattnet är en mjuk, ljusgul oval i kod | ja |
| Sjön | en platt, ljusblå rundad form på golvet i kod, som Å:s damm, med några vita glitter. Vattnet ligger stilla, bara små ringar där något rör vid det | i kod |
| Kritan ritar fel, och den udda i muren | grisen `rekvisita/gris-rosa` från sidan (D, H, K, P), med kontur | ja |
| Ord 2 | **ny:** ön, en liten rund ö från sidan och lite ovanifrån: platt sandig topp att stå på, en grön tuva och ett litet runt träd bak till höger, rak underkant (vattenlinjen i kod). Bred nog för två djur. Öarna i 006 (`assets/bakgrunder/sjon-saker/o-stor.png`, 896 × 497) är små horisontöar med rund topp och för låg upplösning för en närbild | nej, Flow-bild nedan |
| Ord 3 | örnen `rekvisita/orn-abc` (E på engelska), ett vanligt djur från sidan, redan **vänd åt vänster**, vingen som egen del (`cut/orn-abc-vinge.png`, lyft högst ca 30°), konturer finns. Ögat i kod | ja |

**Bokstaven Ö:** ockra `#C9872B` (ingen bokstav har haft den; O fick olivgrön i stället). **`UDDA = 1`**: grisen nere till höger i muren.

**Dragen:** versalen som O (O:s drag: ringen i ett drag uppifrån och moturs), sedan **prickarna sist**, vänster först, varje prick en fylld fläck som kritan ritar i en spiral (`ifyllt`). Gemenen ö: en liten ring, sedan prickarna. Prickarna får plats inom plattans ram: sänk skalan lite och flytta O:et nedåt; ansiktet sitter högt upp till vänster på ringen (som O), och prickarna sitter fritt ovanför.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | Ö-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita Ö:et på *"Titta"*: ringen, sedan de två prickarna. Det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ö! · Hej på dig, Ö! · Ska vi leka tillsammans, Ö? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Ödlan | Konturen, svansen, prickarna på ryggen, huvudet med den runda nosen sist (frågan på nosen), paus 3,3 s | Hmm … · Vem är det? · En ödla! · Ödla börjar på Ö! | `p-oe-oe-odla`, `x-ja` |
| | Ödlan går åt vänster och vinkar, svansen svänger efter | Hej hej, ödlan! | |
| 3 Viljan | Sjön breder ut sig på golvet till höger. Solen glider in högt uppe till höger och stannar. En varm solfläck lägger sig mitt på vattnet | Titta, solen! · Solen lyser på vattnet. | |
| | Ödlan går fram till kanten, tittar på solfläcken och sträcker en fot mot vattnet, drar tillbaka den. Närbild: ödlan ledsen | Ödlan vill sola. · Men ödlan kan inte stå på vattnet. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något, så att ödlan kan sola? | |
| | Ödlan lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, ödlan? · Ska det börja på Ö? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar grisen på stranden till höger om sjön: konturen, svansen, öronen (frågan på öronen) | Hmm … · Vad blir det? · Gris? · Oj, en gris! | `x-undrar`, `x-nej` |
| | Grisen hoppar i vattnet, *plask*, och står och badar mitt i solfläcken (halva grisen under vattenlinjen), *nöff*. Ödlan skrattar och skakar på huvudet. Kritan vickar blygt. Grisen kliver upp åt höger och skakar av sig dropparna | Ha ha! Busiga kritan! · Grisen badar! · Men en gris är ingen ö. · Gris börjar inte på Ö. · Hej då, grisen! | |
| 5 Ön | Kritan ritar ön mitt i solfläcken: konturen, sanden, tuvan och trädet sist (frågan på trädet) | Vi provar igen! · Något att sola på, på Ö, tack! · Hmm … · Vad blir det? · En ö! · Ön heter precis som bokstaven! | `p-oe-oe-o`, `x-ja` |
| | Ödlan tar sats och hoppar från kanten ut på ön. Den lägger huvudet bakåt mot solen och blundar, svansen svänger lugnt | Hopp! Nu solar ödlan på ön. | |
| | Ödlan vinkar till kritan | Tack, kritan! | |
| 6 Örnen | Ett sus uppe till höger. Ett vitt huvud med en gul näbb tittar in vid högra kanten högt uppe, drar sig tillbaka, tittar in igen (frågan, paus 3 s) | Oj! Någon flyger där. · Vem är det? | |
| | Örnen glider in med vingen lyft och landar på ön bredvid ödlan, ett litet hopp | En örn! · Örn börjar också på Ö! · Hej, örnen! | `p-oe-oe-orn`, `x-ja` |
| | Örnen fäller in vingen, tittar upp mot solen och blundar. Ödlan och örnen står bredvid varandra och solar | Örnen vill också sola! · Ödlan och örnen på ön. | |
| 7 Leken | Solen glider ut, sjön med ön och örnen glider ut åt höger. Ön och örnen poppar fram på sina klossar (som den udda, de har redan synts). Gömleken: ödlans kloss slutar **till vänster**. Muren: `UDDA` 1, grisens kloss nere till höger, och örnen hoppar upp på den | Nu leker vi med klossarna! · Titta noga på ödlan. · Var är ödlan nu? · Där är ödlan! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Ö? *(paus)* · Gris? · Oj, en gris! · Gris börjar inte på Ö. · Hej då, grisen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Märket i hörnet hoppar på *"Från A till Ö!"*. Danssången, slutet som F–Q | Ödla, ö, örn. · Alla tre börjar på Ö! · Ö är den sista bokstaven. Från A till Ö! · Nu blir det disco! · Titta, ödlan dansar! · Hej då! Vi ses! | `x-ja`, `x-hejda` |

**Olivias toner** (`olivia-oe-recept-3.txt`, en tagning, v4, `language_code sv`): `x-glad` *Ö!* · `x-halsar` *Ö-ö!* · `x-ja` *Ö! Ö!* · `x-nej` *Ö-ö.* · `x-undrar` *Ö?* · `x-hejda` *Ö! Ö!* · `p-oe-oe-odla` *Ö, ö, ödla!* · `p-oe-oe-o` *Ö, ö, ö!* · `p-oe-oe-orn` *Ö, ö, örn!* Vokalen som i *söt*, kort och ljus. `p-oe-oe-o` är bara bokstaven tre gånger, med avsikt (ön heter som bokstaven, och Malin säger det); tycker du att det blir för konstigt, stryk den, och märket säger bara `x-ja` efter ön. Lyssna så att `x-undrar` inte låter som tvekande *"öh?"*.

## Att tänka på i bygget

- **Ödlan är ny:** Flow-bild (ansiktslös), Sanna väljer, sedan `lk-figur` som grodan, med svansen som egen del (*Långa rötter*). Sanna godkänner riggen innan scenen byggs, som ormen i O och quokkan i Q. Ödlan är snäll och rund: stort runt huvud, rund nos, inga taggar, ingen tunga.
- **Ödlan ska inte se ut som grodan:** svansen och den längre, runda nosen är det som skiljer. Frågan *"Vem är det?"* kommer på nosen, när svansen redan syns.
- **Solen och sjön:** solen hänger stilla uppe i hörnet (högst ett lugnt vick); solfläcken är mjuk och lyser lite. Vattnet rör sig inte, bara små ringar när grisen hoppar i och kliver upp.
- **Inget går genom något:** grisen syns bara ovanför vattenlinjen när den badar (en mask längs sjöns yta). Ön ligger på vattnet med rak underkant. Ödlan och örnen står på öns topp, fötterna på sanden. Ödlans hopp går i en båge över vattnet, aldrig genom det. Örnen landar bredvid ödlan, inte på den, och vingen går inte in i trädet.
- **Örnen gissas utan teckning**, som pingvinen i P: huvudet och näbben vid kanten, frågan och pausen kvar. Den glider lugnt (vingen lyft högst ca 30°, inga snabba slag). Inget läskigt: mjuk, rund örn, ingen klo i bild.
- **Ingen vänder sig:** örnen är vänd åt vänster och kommer in åt vänster. Grisen är vänd åt höger och kliver ut åt höger. Ödlan blundar mot solen genom att luta huvudet bakåt (`lutaH`), inte genom att vända sig.
- **Storlekarna:** ödlan 430 px hög i plattan (utan svansen), som de andra kompisarna. Örnen lika stor i bild (*alla djur lika stora*), grisen som i K och P. Ön bred nog att två djur står på den med luft emellan (ca 950 px i scenens mått); mät i en stillbild.
- **Läten:** ett litet fniss eller pip för ödlan (befintliga ljud), `plask` och `droppar` för grisen, `noff-glad` för grisen, ett mjukt sus och `fagel-pip` för örnen. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** Q vänster, Å höger, Ä mitten, Ö **vänster**: `START = [örnen, ön, ödlan]`, bytena `[1,2], [0,1], [1,2]`. Med `UDDA = 1` väntar örnen på golvet till höger och hoppar upp på grisens kloss (det passar en fågel). Kör `krock.mjs`.
- **Sista filmen:** *"Ö är den sista bokstaven. Från A till Ö!"* är en replik, före *"Nu blir det disco!"*, och märket hoppar på den. Slutet efter sången (*"Hej då! Vi ses!"*, `x-hejda`, kritirisen, prenumerera-kortet) är som i alla bokstäver.
- **Uttal:** *Ö* i Malins manus är bokstavsnamnet. Malin och Olivia får `language_code sv` från början. Lyssna så att *ödla* får långt, slutet ö och *ö* inte blir *öh*.
- **Danssången** `hej-oe.m4a` är Sannas egen tagning (prompten för Ö finns i `abc-sang/sangtexter.md`); tills dess befintlig disco som i I och L–Q.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för ödlan grodan och quokkan ansiktslösa (`assets/karaktarer/grodan-gurra/premium/gurra-faceless.png`, `quokkan-quinn/` när den är vald, annars `kaninen-kanel/premium/kanel-faceless.png`), för ön paraplyet och osten (`assets/rekvisita/paraply/cut/`, `ost`). Fyra tagningar av var, Sanna väljer.

**Ödlan** (först, eftersom den ska riggas):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little lizard for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in fresh leaf green (#5DB04F) with a big pale buttery yellow tummy patch (#F4E3A1), a big round head that is part of the body with a softly rounded snout, a few round slightly darker green spots on the shoulders, two short stubby arms clearly separate from the body at the sides, two short legs with rounded feet, and a long, thick, softly tapering tail curving out to the right side and resting on the ground. Round, soft and chubby, no spikes, no scales, no tongue. No face in the image (the eyes, nostrils and smile are drawn in code). No clothes, no text, no shading, no 3D, no shine. Centered, the lizard fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```

**Ön:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE small round island for a toddler picture book, seen from the side and a little from above: a wide, low, gently rounded island about three times as wide as it is tall, with a flat, warm sandy top (#EBCF96) to stand on, a soft green grass tuft (#7DBF5A) at the front left, and one small round lollipop tree with a green crown and a short brown trunk at the back right. The bottom edge is a flat straight line. Very simple, chunky and rounded. No water, no waves, no rocks, no palm tree, no house, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around. Centered with space around, plain pure solid white background, no shadow.
```

Ödlan får en ansiktslös bild direkt, och `lk-figur` delar den i kropp, armar, ben och svans. Örnen, grisen och solen finns; örnens kontur finns, ön får en med `kontur-bild.py`.

## Grindar

1. Sanna godkänner meningen, orden, replikerna och Flow-prompterna. 2. Ödlan och ön i Flow, Sanna väljer; urklipp och konturer. 3. Ödlans rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur Q:s scen (ödlans rigg i stället för quokkans, sjön, solen och ön i stället för quilten; sjön kan tas ur Å om Å byggs först).
