# Kritans ABC Q – recept 3: Quokkan vill sitta mjukt

**Nytt manus, godkänt av Sanna 2026-12-23, byggs i fframes: [`manus-picknick.md`](manus-picknick.md).** Texten nedan gäller filmen som finns i dag.

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och Q-förslaget i `plan-recept-3.md`, som Sanna godkände 2026-12-05 ("Ja, skriv Q"). Förlagan är P (`abc-p-recept-3/`). Manuset godkänt 2026-12-05 ("Godkänt, gör bilderna"). **Status: förhandsvisning klar 2026-12-23 (`abc-q-recept-3.mp4`, 4:35 med prenumerera-kortet), ligger under Att granska som ABC-q3. Quokkans rigg visas i filmen och väntar på Sannas godkännande. Slutrendering i 1080p när filmen är godkänd.**

**Meningen:** Quokkan sätter sig på golvet, men det är hårt. Malin ber kritan rita något mjukt, på Q. Kritan ritar fel (en ko, som också vill vila; *ko* låter nästan som *Q*, men börjar på K, hej då!). Kritan ritar en quilt, ett lapptäcke i många färger, och quokkan sitter mjukt. En grön tofs tittar in vid kanten. Det är quetzalen! Den får också sitta på quilten, och dess långa stjärt kittlar quokkan.

Orden är **quokka, quilt, quetzal**. Kon är den udda både i berättelsen och i muren.

Q har nästan inga ord som små barn känner, så filmen lär ut det som Q faktiskt är: **Q låter som K** (bokstaven heter *Ku*), och **Q ser ut som ett O med en liten svans**. De tre orden är nya för barnet; bilden bär dem, och Malin säger dem tydligt och upprepar dem.

Handlingen är *Sitta mjukt* (vila), som ingen bokstav har haft.

## Nytt fel (2026-12-23, gäller före texten nedan)

**Kritan ritar fel: kudde i stället för ko** (Sanna: *"Swap all six"*, så att samma fel inte kommer i flera bokstäver). Den ritas liten på golvet bredvid quokkan: mjuk, men för liten att sitta på. Den skuttar ut åt höger. I muren är den udda klossen kudden. Där kon nämns längre ner gäller kudden.

Nya repliker (Malin, v4): Kudde? · Oj, en kudde! · Kudden är för liten! · Kudde låter nästan som Ku! · Men kudde börjar på Kå. · Hej då, kudden! · Ha ha! Kritan släppte ner kudden!

Bädden är `gissa-glad-plockig` (Sannas val 2026-12-23). Tempot är som förut. Den förra filmen och scenen ligger i `aldre/` (`…-fore-kudde`).

## Quetzalen flyger (2026-12-23, gäller före texten nedan)

Sanna: *"better animation of bird"*. Quetzalen kliver inte längre, den flyger: in från höger i en låg båge, och sedan **över** quokkan till quiltens vänstra ände (`qzRita`, `FLYG`). Den är delad i kropp, huvud, två vingar, två ben och en stjärt i fyra bitar (`assets/rekvisita/quetzal/delar.py`; färg och vit kant i var sin fil, alla kanter underst). Repliker och tider är som förut. Den förra filmen och scenen: `aldre/…-fore-rorelse`.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | **ny:** quokkan, en v2-figur (`karaktarer/quokkan-quinn`, internt namn), riggas med `lk-figur` som ormen i O: ett litet runt brunt djur som står på två ben och ler. Behöver posen `sitter` | nej, Flow-bild nedan, sedan rigg |
| Kritan ritar fel, och den udda i muren | kon `rekvisita/ko-abc` från sidan (B), med konturen och fläckarna | ja |
| Ord 2 | **ny:** quilten, ett lapptäcke i rutor i många färger, platt på golvet, sett snett framifrån (som picknickfilten i 007) | nej, Flow-bild nedan |
| Ord 3 | **ny:** quetzalen, ett vanligt djur från sidan (inte en figur), **vänd åt vänster**: grön med röd mage, en liten tofs och en lång grön stjärt. Ögat i kod | nej, Flow-bild nedan |

**Bokstaven Q:** petrolblå `#1F5F7A` (ingen bokstav har haft den; B klarblå, P indigo, teal finns redan). Q:et ritas som ett O i ett drag och sedan en liten svans snett ut nere till höger. Gemenen q: en ring och en stapel ner på höger sida. **`UDDA = 1`**: kon nere till höger i muren.

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–P, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | Q-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita Q:et på *"Titta"*: först O:et, sedan svansen, det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ku! · Den ser ut som ett O med en liten svans! · Hej på dig, Ku! · Ska vi leka tillsammans, Ku? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Quokkan | Konturen, öronen, nosen, det glada leendet (frågan på leendet), paus 3,3 s | Hmm … · Vem är det? · En quokka! · Quokka börjar på Ku! | `p-q-q-quokka`, `x-ja` |
| | Quokkan tassar åt vänster och vinkar | Hej hej, quokkan! | |
| 3 Viljan | Quokkan sätter sig på golvet, *duns*, och hoppar upp igen. Närbild: förvånad, tittar ner på golvet | Oj! Golvet är hårt. | |
| | Quokkan gnuggar sig och ser lite ledsen ut | Quokkan vill sitta mjukt. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något mjukt? | |
| | Quokkan lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, quokkan? · Ska det börja på Ku? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar kon till höger om quokkan: konturen, fläckarna, mulen (frågan på fläckarna) | Hmm … · Vad blir det? | |
| | Q-märket undrar: *"Ku?"* Malin: *"Ko?"* Kon fylls i, *mu* | Ko? · Oj, en ko! | `x-undrar`, `x-nej` |
| | Kritan vickar blygt. Kon lutar sig och myser, *mu* | Ha ha! Busiga kritan! · Kon vill också vila! | |
| | Quokkan skakar på huvudet. Kon tassar ut åt höger | Ko låter nästan som Ku! · Men ko börjar på Kå. · Hej då, kon! | |
| 5 Quilten | Kritan ritar quilten i luften ovanför golvet: konturen, rutorna, sömmarna sist (frågan på rutorna) | Vi provar igen! · Något mjukt, på Ku, tack! · Hmm … · Vad blir det? · En quilt! · Quilt börjar också på Ku! | `p-q-q-quilt`, `x-ja` |
| | Quilten fladdrar ner och lägger sig platt på golvet bredvid quokkan, *prassel-tyg* | Ett lapptäcke i många färger. | |
| | Quokkan kliver upp på quilten och sätter sig, myser | Mjukt! Nu sitter quokkan mjukt. | |
| | Quokkan nickar till kritan | Tack, kritan! | |
| 6 Quetzalen | *fågelkvitter* utanför bild. En grön tofs och en liten gul näbb tittar in vid högra kanten, drar sig tillbaka, tittar in igen med ett litet *pip* (frågan, paus 3 s) | Titta! Någon kommer. · Vem är det? | |
| | Quetzalen kliver in från höger, och den långa gröna stjärten följer efter | En quetzal! · Quetzal börjar också på Ku! · Hej, quetzalen! | `p-q-q-quetzal`, `x-ja` |
| | Quokkan vinkar. Quetzalen kliver upp på quiltens andra ände och sätter sig | Kom hit! Det finns plats för två. · Quokkan och quetzalen på quilten. | |
| | Quetzalens stjärt sveper lugnt över quokkans fötter. Quokkan skrattar | Ha ha! Stjärten kittlar! | |
| 7 Leken | Quilten och quetzalen hoppar in på sina klossar där de står (ingen vänder sig). Gömleken: quokkans kloss slutar **till vänster**. Muren: `UDDA` 1, kons kloss nere till höger | Nu leker vi med klossarna! · Titta noga på quokkan. · Var är quokkan nu? · Där är quokkan! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Ku? *(paus)* · Ko? · Oj, en ko! · Men ko börjar på Kå. · Hej då, kon! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Danssången, slutet som F–P | Quokka, quilt, quetzal. · Alla tre börjar på Ku! · Nu blir det disco! · Titta, quokkan dansar! · Hej då! Vi ses! | `x-hejda` |

## Att tänka på i bygget

- **Quokkan är ny:** Flow-bild (ansiktslös), Sanna väljer, sedan `lk-figur` (delar, långa rötter, ansiktet i kod, `sitter`). Sanna godkänner riggen innan scenen byggs, som ormen i O. Leendet är quokkans kännetecken: munnen ett brett, glatt leende i kod.
- **Sitta, inte genom något:** quokkan sitter **på** quilten (quilten ligger i `#botten`, under sakerna), fötterna och ändan på tyget, aldrig inne i det. Quetzalen står på quiltens andra ände. När quokkan sätter sig på golvet först landar den på golvet, inte under det.
- **Kon** står bredvid quokkan och lutar sig och myser (bilden har ögonen inbakade, så den blundar inte). Den lägger sig inte på något.
- **Quilten fladdrar ner** lugnt i en båge och lägger sig platt (en liten skevning i luften, ingen vikning), som duken i O.
- **Quetzalen gissas utan teckning**, som pingvinen i P: tofsen och näbben vid kanten, frågan och pausen kvar. Den flyger inte, den kliver. Stjärten är lång men rör sig lugnt (högst ±4°, som långa svansar i `lk-figur`).
- **Kittlar:** stjärten sveper över quiltens kant vid quokkans fötter, den går inte in i quokkan.
- **Ingen vänder sig:** quetzalens bild är vänd åt vänster och kommer in åt vänster. Kon tassar ut åt höger (vänd åt höger, som i B).
- **Storlekarna:** quokkan 430 px hög i plattan, som de andra kompisarna. Quetzalen lika stor i bild (utan stjärten), kon som i B.
- **Läten:** quokkan svarar med små fniss eller brum (befintliga ljud), kon `mu` (B), `prassel-tyg` för quilten, `fagelkvitter` och `fagel-pip` för quetzalen. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** N vänster, O höger, P mitten, Q **vänster**. Starten och bytena väljs så att quilten och quetzalen inte byter sida på väg in i muren (som i P).
- **Uttal:** *Ku* är bokstavsnamnet, *Kå* är K. *Quokka* ska låta *kvåkka* och *quetzal* *ketsal*; lyssna på tagningen, och stava om i replikfilen om rösten säger engelska *kw-* (t.ex. *kvåkka*, *ketsal*). Olivia får `language_code sv` från början.
- **Danssången** `hej-q.m4a` är Sannas egen tagning när den finns; tills dess befintlig disco som i I och L–P.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för quokkan pandan och kaninen ansiktslösa (`assets/karaktarer/pandan-pim/premium/pim-faceless.png`, `kaninen-kanel/premium/kanel-faceless.png`), för quilten paraplyet och osten (`assets/rekvisita/paraply/cut/`, `ost`), för quetzalen pingvinen och oxen (`assets/rekvisita/pingvin/cut/pingvin.png`, `oxe`). Fyra tagningar av var, Sanna väljer.

**Quokkan** (först, eftersom den ska riggas):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little quokka for a toddler picture book, standing on two short legs, seen straight from the front: a round, egg-shaped body like a soft toy, in warm sandy brown (#B98A5E) with a big pale cream tummy patch (#F2E2C8), two small round ears on top of the head with a slightly darker inside, a round head that is part of the body, a small soft cream muzzle area, two short stubby arms clearly separate from the body at the sides, two short legs with rounded feet, and a short thick tail peeking out at one side. Round, soft and chubby, about as wide as it is tall. No face in the image (the eyes, nose and smile are drawn in code). No clothes, no text, no shading, no 3D, no shine. Centered, the quokka fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```

**Quilten:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE soft patchwork quilt for a toddler picture book, lying flat on the floor, seen from the front at a low angle so it is a wide, flat, slightly wobbly rounded parallelogram, about four times as wide as it is tall. It is made of big square patches in a few cheerful colours: coral (#F07A5F), sunny yellow (#F7C948), mint green (#8FD3B6), sky blue (#7FB8E0) and soft pink (#F4A7B9), with thin, slightly lighter stitched seams between the patches and a soft puffy rounded edge. Very simple and chunky. No pattern inside the patches, no pillow, no bed, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around. Centered with space around, plain pure solid white background, no shadow.
```

**Quetzalen:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly little quetzal bird standing on its two feet, seen from the side, FACING LEFT, very simple and childish like a toddler picture-book drawing: a plump, round body in bright emerald green (#3FAE6A), a round red tummy (#E0473A), a small soft round green crest on top of the head, a small short yellow beak (#F2C14E) pointing left, one small rounded wing, two thin small feet, and a very long, soft, gently curved green tail going down and back to the right, as long as the bird is tall. Gentle and cute, round and chubby. NO eyes, no mouth, no face details (the eye is drawn in code), no branch, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, plain pure solid white background, no shadow.
```

Quokkan får en ansiktslös bild direkt (som ormen), och `lk-figur` delar den i kropp, öron, armar, ben och svans. Sanna godkänner quokkan innan den riggas. Quetzalens öga mäts i bilden.

**Gjorda 2026-12-05** (Flow-projekt `lk-abc-q`, 0 krediter, fyra tagningar var, jämförelseark `jamforelse.jpg` i varje mapp):
- quokkan: `assets/karaktarer/quokkan-quinn/original/quokka-1..4.jpeg` (alla utan ansikte, nos- och magfläck finns)
- quilten: `assets/rekvisita/quilt/original/quilt-1..4.jpeg`
- quetzalen: `assets/rekvisita/quetzal/original/quetzal-1..4.jpeg` (alla vända åt vänster, utan öga)

## Röster

- **Malin:** `malin-q-recept-3.txt` (53 repliker), en tagning via API som i N–P: röst `zyfJspwEDo0sxPeFmtsn`, Eleven v4, `language_code sv`. Ko-replikerna är nya (*Ku*, *Kå*).
- **Olivia:** `olivia-q-recept-3.txt` (9 klipp), röst `cLAH1kXlkAivJHxCW601`, v4, `language_code sv`. Tonerna är *Ku* (inte *Ku-ku*, som låter som *kuku*).
- **Gjort 2026-12-06:** tagningarna i `produktion/ljud-original/roster/abc-q-recept-3/` (`malin-1.mp3`, 90,9 s; `olivia-1.mp3`, 11,4 s), 62 klipp i `assets/ljud/roster/alfabet/abc-q-recept-3/` (och `malin-1/`, `olivia-1/`). Malin delad med `dela-tagning.py`, men whisper tappar det korta *"Ku!"* i radslutet, så nio gränser flyttades till pausen efter det (`n-svans`, `n-ska-vi-leka`, `n-ja-vad-kul`, `n-hej-quokkan`, `n-kan-du-kritan`, `p-ko-inte`, `n-lapptacke`, `n-hej-quetzalen`, `p-nu-dansar`). Olivia delad för hand vid pauserna (s): x-glad 0–0,72, x-halsar 0,72–1,78, x-ja 1,78–3,31, x-nej 3,31–4,35, x-undrar 4,35–5,25, x-hejda 5,25–6,77, p-q-q-quokka 6,77–8,28, p-q-q-quilt 8,28–9,75, p-q-q-quetzal 9,75–11,44. **Sanna lyssnar på:** *quetzal* (whisper hör *kwetsal*, inte *ketsal*), `p-inte-q` (QA: slutar tvärt) och början av `n-tre-pa-q` (whisper hör *"Ja, quilt, quetzal"*: kort ljud före *quokka*).

## Grindar

1. Sanna godkänner berättelsen, replikerna och Flow-prompterna. 2. Quokkan, quilten och quetzalen i Flow, Sanna väljer; urklipp och konturer. 3. Quokkans rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur P:s scen (quokkans rigg i stället för pandans, quilten i stället för vädret).
