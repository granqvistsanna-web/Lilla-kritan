# Kritans ABC R – recept 3: Räven vill snurra rockring

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden för R i `plan-recept-3.md`. Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: meningen, orden, replikerna och Flow-prompterna godkända av Sanna 2026-12-06 ("Approve all three", R, S och T samtidigt). Bilderna gjorda i Flow 2026-12-06; Sanna valde rockring 1 och ren 2 ("Take your picks"), urklippta och konturerna gjorda samma dag. Malin och Olivia inspelade 2026-12-22. Scenen byggd 2026-12-22 (se *Bygget*), förhandsvisning på feedbacksidan (`ABC-r3`), väntar på Sannas granskning.**

**Meningen:** Räven lyfter armarna och gungar på höfterna, men det finns inget som snurrar. Malin ber kritan rita något att snurra med, på R. Kritan ritar fel (en boll: den är rund, men den har inget hål, hej då!). Kritan ritar en rockring, och räven snurrar: runt, runt! Räven gungar för mycket, och ringen flyger iväg ut ur bild. Två mjuka horn tittar in vid kanten, med rockringen på hornet. Det är renen! Den ger tillbaka ringen, och räven och renen snurrar tillsammans.

Orden är **räv, rockring, ren**, alla med samma tydliga r. Bollen är den udda både i berättelsen och i muren.

Handlingen är *Snurra rockring*, som ingen bokstav har haft. Bollen är ett bra fel: den är rund som ringen, så kritans misstag är begripligt, och barnet ser skillnaden (*"Bollen har inget hål!"*). Ringen som kommer tillbaka på renens horn gör ord 3 till en följd av det som hände, inte bara en gäst.

**Andra val, om Sanna vill byta:**
- *ring* i stället för *rockring* (kortare, men *ring* är också en fingerring).
- **räv, ros, ren:** räven vill lukta på en blomma, rosen ritas, renen tittar in och nosar också. Lättare att animera (ingen ring i kod), men viljan är tunnare och slutet svagare.

## Nytt fel (2026-12-23, gäller före texten nedan)

**Kritan ritar fel: halsduk i stället för boll** (Sanna: *"Swap all six"*, så att samma fel inte kommer i flera bokstäver). Den svävar till räven och lägger sig runt magen, men den bara hänger. Den svävar ut åt höger. I muren är den udda klossen halsduken. Där bollen nämns längre ner gäller halsduken.

Nya repliker (Malin, v4): Halsduk? · Oj, en halsduk! · Halsduken snurrar inte! · Halsduk börjar inte på Ärr. · Hej då, halsduken! · Ha ha! Kritan släppte ner halsduken!

Bädden är `gissa-glad-plockig` (Sannas val 2026-12-23). Tempot är som förut. Den förra filmen och scenen ligger i `aldre/` (`…-fore-halsduk`).

## Renens rörelse (2026-12-23, gäller före texten nedan)

Sanna: *"improve motion for ren"*. Renen är delad i kropp, huvud, två öron, fyra ben och svans (`assets/rekvisita/ren/delar.py`; färg och vit kant i var sin fil, alla kanter underst). Hovarna sätts i en i taget och står still på golvet (`renGang`, `renFot`), kroppen väger över dem och ringen följer huvudet (`renPose`, `vidHorn`). Gången in tar 3,0 s i stället för 2,0; repliker och tider är som förut. Den förra filmen och scenen: `aldre/…-fore-rorelse`.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | räven `raven-rut` (v2, `premium/uttryck.html`), stor figur, SKALA 0,5, `hurra` och klappen finns | ja, ✅ referensark klart |
| Kritan ritar fel, och den udda i muren | bollen `rekvisita/boll-rod` (C:s felritade), kontur `cut/boll-rod-kontur.json` | ja |
| Ord 2 | **ny:** rockringen, en randig ring framifrån med ett stort hål, kontur med `kontur-bild.py`. Runt räven ritas den i kod som en platt ellips i två halvor med samma ränder | nej, Flow-bild nedan |
| Ord 3 | **ny:** renen, ett vanligt djur från sidan som oxen (inte en figur), **vänd åt vänster** eftersom den kliver in från höger och aldrig vänder sig. Små mjuka horn, mörk nos. Ögat och munnen i kod | nej, Flow-bild nedan |

**Bokstaven R:** terrakotta `#B5532E` (ingen bokstav har haft den; mörkare och brunare än rävens orange `#E8742C`, så att de skiljs åt). Versalen: stapeln uppifrån och ner, sedan bågen från stapelns topp ut åt höger och in till mitten, sist benet snett ner åt höger. Ansiktet i bågen (som P). Gemenen r: stapeln uppifrån och ner, sedan den lilla bågen från toppen ut åt höger; ansiktet överst på stapeln där bågen börjar.

**`UDDA = 3`**: bollen uppe till höger i muren (Q hade 1). **Gömleken slutar till höger.**

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | R-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita R:et på *"Titta"*: stapeln, bågen, benet, det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ärr! · Hej på dig, Ärr! · Ska vi leka tillsammans, Ärr? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Räven | Konturen, öronen med de mörka topparna, kindbandet, den yviga svansen med vit spets (frågan på svansen), paus 3,3 s | Hmm … · Vem är det? · En räv! · Räv börjar på Ärr! | `p-r-r-rav`, `x-ja` |
| | Räven tassar åt vänster och vinkar, *rav-gullig* | Hej hej, räven! | |
| 3 Viljan | Räven lyfter armarna och gungar på höfterna hit och dit, två gånger på slaget. Tittar ner på magen: där finns inget | Titta, räven gungar! | |
| | Närbild: räven lite ledsen, öronen sjunker | Räven vill snurra något runt magen. · Men räven har inget att snurra med. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något att snurra med? | |
| | Räven lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, räven? · Ska det börja på Ärr? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar bollen till höger om räven: konturen, ränderna (frågan på ränderna) | Hmm … · Vad blir det? | |
| | R-märket undrar. Bollen fylls i | Boll? · Oj, en boll! | `x-undrar`, `x-nej` |
| | Bollen studsar två gånger och rullar ett varv runt rävens fötter på golvet. Räven tittar ner, förvånad. Kritan vickar blygt | Ha ha! Busiga kritan! · Bollen har inget hål! | |
| | Räven skakar på huvudet. Bollen rullar ut åt höger | Boll börjar inte på Ärr. · Hej då, bollen! | |
| 5 Rockringen | Kritan ritar ringen i luften ovanför räven: ytterkanten, hålet, ränderna sist (frågan på hålet) | Vi provar igen! · Något att snurra med, på Ärr, tack! · Hmm … · Vad blir det? · En rockring! · Rockring börjar också på Ärr! | `p-r-r-rockring`, `x-ja` |
| | Ringen lägger sig platt och sjunker lugnt ner runt räven till magen. Räven lyfter armarna | Nu ska räven snurra! | |
| | Räven gungar på höfterna, ringen snurrar runt magen (ränderna vandrar runt), *swoosh* lågt. Räven skrattar, *rav-fniss* | Runt, runt, runt! · Räven snurrar rockring! | |
| | Räven nickar till kritan | Tack, kritan! | |
| 6 Renen | Räven gungar lite för mycket: ringen lyfter och flyger i en båge ut ur bild åt höger, *swoosh*. Räven tittar efter, förvånad | Oj! Rockringen flög iväg! | |
| | *steg* utanför bild. Två mjuka horn tittar in vid högra kanten, med rockringen hängande på hornet, drar sig tillbaka, tittar in igen (frågan, paus 3 s) | Titta! Någon kommer. · Vem är det? | |
| | Renen kliver in från höger med ringen på hornet och stannar | En ren! · Ren börjar också på Ärr! · Renen hittade rockringen! | `p-r-r-ren`, `x-ja` |
| | Räven hoppar till och vinkar. Renen nickar lugnt, och ringen snurrar ett varv runt hornet | Hej, renen! · Nu snurrar renen också! | |
| | Renen böjer huvudet, ringen lyfter av hornet i en båge och sjunker ner runt räven igen. Räven gungar, renen gungar på huvudet i samma takt | Renen ger tillbaka rockringen. · Räven och renen snurrar tillsammans. | |
| 7 Leken | Ringen lyfter av räven och landar på golvet. Rockringen och renen hoppar in på sina klossar där de står (ingen vänder sig). Gömleken: rävens kloss slutar **till höger**. Muren: `UDDA` 3, bollens kloss uppe till höger | Nu leker vi med klossarna! · Titta noga på räven. · Var är räven nu? · Där är räven! · Räv, rockring, ren. · Ha ha! Kritan släppte ner bollen! · Vilken börjar inte på Ärr? *(paus)* · Boll? · Boll börjar inte på Ärr. · Hej då, bollen! · Alla tre börjar på Ärr! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Danssången, slutet som F–Q | Räv, rockring, ren. · Alla tre börjar på Ärr! · Nu blir det disco! · Titta, räven dansar! · Hej då! Vi ses! | `x-hejda` |

## Att tänka på i bygget

- **Rockringen runt räven är kod:** två halvor av en platt ellips, den bakre bakom kroppen och den främre framför magen, med samma ränder som bilden. Ringen är bredare än räven med öronen, så när den sjunker ner och lyfts av går den runt räven, aldrig genom. Armarna är uppe (`hurra`, 84°) så länge ringen är runt magen, så att den inte går genom armarna.
- **Räven snurrar inte** (*figurer snurrar inte*): bara ringen snurrar. Räven gungar på höfterna på slaget, lugnt, med tyngden på slaget och resten efter (*flytande dans i takt*), inte studsigt.
- **Bollen runt fötterna:** den rullar i en oval på golvet som är bredare än räven, bakom fötterna och fram igen. Den byter lager bara i ovalens ändar, där den inte täcker räven. Den rullar (vrids) som i Gissa teckningen.
- **Renen gissas utan teckning**, som pingvinen i P och quetzalen i Q: hornen och ringen vid kanten, frågan och pausen kvar.
- **Renen har ingen röd nos**, ingen sele, inga bjällror och ingen släde: en vanlig ren, inte en känd figur. Hornen är små, mjuka och rundade, i ljus färg. Inget läskigt.
- **Ringen på hornet:** den hänger runt en hornspets, den främre halvan framför hornet och den bakre bakom. Ringen träffar hornet utanför bild, så att ingen ser den gå igenom något.
- **Ingen vänder sig:** renens bild är vänd åt vänster, den kliver in åt vänster och står kvar. Bollen är rund och rullar.
- **Storlekarna:** räven 430 px hög i plattan, som i sina avsnitt. Renens kropp lika stor i bild som räven (*alla djur lika stora*), hornen ovanför. Bollen som i C.
- **Inför leken:** ringen lyfts av räven och lägger sig på golvet mellan räven och renen; om den hamnar på fel sida om renen hoppar den i en båge över renen till sin kloss, som paraplyet i P.
- **Läten:** rävens `rav-gullig` och `rav-fniss`, `studs` och `rull` för bollen, `swoosh` när ringen snurrar och flyger, `steg` för renen (renen har inget eget läte; ett mjukt `fnys` går om det behövs). Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** O höger, P mitten, Q vänster, R **höger**: `START = [räven, renen, rockringen]`, bytena `[0,1], [1,2], [0,1]` (som L och O). Kör `krock.mjs`.
- **Uttal:** *Ärr* i Malins manus är bokstavsnamnet. Olivias R är kort, med ett snabbt r på slutet, aldrig ett morrande *rrr* (samma som i sångprompten för R). Olivia får `language_code sv` från början.
- **Danssången** `hej-r.m4a` är Sannas egen tagning när den finns; tills dess befintlig disco som i I och L–Q.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för rockringen paraplyet och osten (`assets/rekvisita/paraply/cut/paraply.png`, `assets/rekvisita/ost/cut/ost.png`), för renen pingvinen och oxen (`assets/rekvisita/pingvin/cut/pingvin.png`, `assets/rekvisita/oxe/cut/oxe.png`). Fyra tagningar av var, Sanna väljer.

**Rockringen:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE toy hula hoop for a toddler picture book, seen straight from the front: a perfectly round, chunky ring made of a thick soft tube, with a big empty round hole in the middle (the hole shows the plain white background). The tube has wide, slanted candy stripes in cherry red (#E5483A), sunny yellow (#F7C948) and sky blue (#7FB8E0), repeating evenly all the way around. Very simple and chunky. No hand, no person, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border along the outside edge and along the inside edge of the hole. Centered with space around, plain pure solid white background, no shadow, no ground.
```

**Renen:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly young reindeer standing on four legs, seen from the side, FACING LEFT, very simple and childish like a toddler picture-book drawing: a round, soft body in warm brown (#8A6142), a fluffy cream-white neck ruff and belly (#F1E6D2), a round head with a soft pale muzzle and a small dark brown nose (#3A2A22), two small rounded ears, two small, soft, rounded antlers in light tan (#D9B98A) with only two or three short round tips each, a short white tail, four short sturdy legs with dark hooves. Gentle and cute, not scary, no sharp points. NO red nose. NO eyes, no mouth, no face details (the face is drawn in code), no harness, no bells, no sleigh, no scarf, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, the reindeer fills about 70 percent of the frame width, plain pure solid white background, no shadow.
```

Renens öga och mun mäts i bilden. Rockringens hål: kolla att `kontur-bild.py` bara ger ytterkanten, och lägg hålet som ett detaljstreck (där frågan kommer).

**Gjorda 2026-12-06** (Flow-projekt `lk-abc-rst`, Nano Banana 2.1, 0 krediter, fyra tagningar var, jämförelseark `jamforelse.jpg` i varje mapp; **Sanna valde rockring 1 och ren 2**):
- rockringen: `assets/rekvisita/rockring/original/rockring-1..4.jpeg` (alla runda med hål och vit kant runt hålet; förslag 1)
- renen: `assets/rekvisita/ren/original/ren-1..4.jpeg` (alla vända åt vänster, mörk nos, utan ögon; förslag 2)

**Urklippen (2026-12-06):** `assets/rekvisita/rockring/cut/rockring.png` (980 × 980, kanten 14 px runt både ytterkanten och hålet, hålet genomskinligt; klippt i kod eftersom `egen_kant.py` fyller hål) och `assets/rekvisita/ren/cut/ren.png` (836 × 865, `egen_kant.py`, `tunn_kant.py 16`). **Konturer:** `cut/rockring-kontur.json` (bara ytterkanten, 211 punkter; hålet blir ett detaljstreck) och `cut/ren-kontur.json` (278 punkter). Beskrivningarna i `rekvisita/rockring.md` och `rekvisita/ren.md` och raderna i READMEn är inte skrivna än (rekvisita/ delas med andra sessioner).

## Röster (när manus är godkänt)

- **Malin:** `malin-r-recept-3.txt`, en tagning via API som i N–Q: röst `zyfJspwEDo0sxPeFmtsn`, Eleven v4, `language_code sv`. Boll-replikerna säger *Ärr* och spelas in på nytt.
- **Olivia:** `olivia-r-recept-3.txt` (9 klipp: fem toner, `x-hejda`, `p-r-r-rav`, `p-r-r-rockring`, `p-r-r-ren`), röst `cLAH1kXlkAivJHxCW601`, v4, `language_code sv`.

## Bygget (2026-12-22)

- **Ringen** är bilden `rockring.png` när kritan ritar och på klossen, och kod när den rör sig: en ring i perspektiv i två lager, hela ringen bakom räven och den främre halvan framför (`ringBak`, `ringFram`). När ringen ligger platt är röret tunnare, så att räven får plats i hålet.
- **Genom ringen:** ringen åker rakt upp, åt sidan och rakt ner. Armarna göms bakom kroppen medan den passerar och är uppe under dansen, och svansen fälls ner så att ringen går fri.
- **Ringen ritas på golvet** till höger om räven, inte ovanför den. Räven står på x 480, så att bollen får plats runt fötterna.
- **Renen** har ringen runt båda hornen, lite på sned.
- **R:ets ansikte** är mindre än P:s och sitter högre upp på bågen, annars hamnar munnen i hålet.
- **Närbilderna på renen** har zoom 1,7, så att räven är helt utanför bild i stället för kapad av kanten. Renen gungar lugnt medan den är ensam.
- **Dansen** går till `disco-funkig`, utan sång.

## Grindar

1. Sanna godkänner meningen, replikerna och Flow-prompterna. 2. Rockringen och renen i Flow, Sanna väljer; urklipp och konturer. 3. Malins och Olivias tagningar. 4. Bygget ur Q:s scen (rävens rigg, ringen i kod).
