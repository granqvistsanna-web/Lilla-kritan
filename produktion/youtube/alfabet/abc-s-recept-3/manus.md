# Kritans ABC S – recept 3: Sälen vill sola

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och raden för S i `plan-recept-3.md`. Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: meningen, orden och valet av sälen, replikerna och Flow-prompterna godkända av Sanna 2026-12-06 ("Approve all three", R, S och T samtidigt). Bilderna gjorda i Flow 2026-12-06; Sanna valde säl 3 ("Take your picks"), urklippt samma dag. **Sanna 2026-12-06: "no snail please, something else": snigeln gick bort, Sanna valde svanen som nytt ord 3 samma dag. Del 6 omskriven; Sanna valde svan 3, urklippt med kontur och riggad (hals, ben, vinge).** Malin och Olivia inspelade 2026-12-22. Sälen riggad och scenen byggd 2026-12-23 (se *Bygget*). Förhandsvisningen (4:38 med prenumerera-kortet, `--snabb`) ligger under Att granska som `ABC-s3`, väntar på Sannas granskning, sedan slutrendering i 1080p.**

**Meningen:** Sälen sträcker nosen uppåt och blundar, men här finns ingen sol. Malin ber kritan rita något som lyser, på S. Kritan ritar fel (månen: den lyser också, men då blir det natt och sälen gäspar, hej då!). Kritan ritar solen, och sälen solar. En lång hals och en orange näbb tittar in vid kanten. Det är svanen! Den vill också sola, och den vaggar fram till sälen.

Orden är **säl, sol, svan**, alla med ett rent s (sä-, so-, sv-). Månen är den udda både i berättelsen och i muren.

Handlingen är *Sola*, som ingen bokstav har haft (H var tvärtom: hunden var varm och ville ha skugga). Månen är ett bra fel: den lyser på himlen som solen, så kritans misstag är begripligt, och det blir roligt när det blir natt mitt på dagen. Svanens hals är skämtet i del 6: den tittar in först, långt före kroppen, och den är böjd som ett S.

**Varför sälen och inte snigeln som kompis:** kompisarna i v2 är tvåbenta ägg framifrån med armstumpar och korta ben, och en säl har just den formen när den sitter upp: ägget är kroppen, framfenorna är armarna och bakfenorna fötterna. `lk-figur` fungerar då som för pandan och räven (vinka med fenan, hoppa, klappa, uttryck). En snigel går bara att känna igen från sidan (skalet på ryggen), har inga armar och rör sig bara genom att glida, så den skulle behöva en egen rigg som ormen. Obs: `rekvisita/snacka*.md` är snäckor, inte sniglar. Snigeln var först ord 3 men avvisades av Sanna 2026-12-06.

**Andra val, om Sanna vill byta:**
- **säl, sol, sparv:** en liten brun sparv hoppar in och sätter sig i solfläcken. Syns bättre mot väggen, men överraskningen blir svagare (Sanna valde svanen).
- **säl, snöboll, snögubbe** (båda finns): sälen vill leka i snön. Nära I (bygga) och 044.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | **ny:** sälen, en v2-figur (internt namn t.ex. `salen-selma`, *inga djurnamn* i det som sägs), riggas med `lk-figur` som pandan: ett runt blågrått ägg som sitter upp, framfenor som armar, bakfenor som fötter, morrhår och ansikte i kod | nej, Flow-bild nedan, sedan rigg |
| Kritan ritar fel, och den udda i muren | månen `rekvisita/manen` (M:s ord 2), kontur och kratrar i `cut/manen-kontur.json` | ja |
| Ord 2 | solen `rekvisita/sol-gul` (062), kontur `cut/sol-gul-kontur.json`, skivan och tolv strålar som detaljstreck. Kolla i en stillbild att den passar ABC-klossarna; annars en ny sol i Flow | ja |
| Ord 3 | **ny:** svanen, ett vanligt djur från sidan (inte en figur), **vänd åt vänster** eftersom den vaggar in från höger och aldrig vänder sig. Gräddvit med en lite mörkare kritkant så att den syns mot den ljusa väggen (den vita kon i B försvann), klart orange näbb. Riggad: hals, två ben och vinge (`svan-rigg.json`), ögat i kod | nej, Flow-bild nedan |
| Ljuset | månskenet (svagt blått över bilden) och solskenet (varmt sken och en ljus fläck på golvet runt sälen) i kod | i kod |

**Bokstaven S:** smaragdgrön `#1E9E6A` (ingen bokstav har haft den; E grön, J limegrön och O olivgrön är ljusare eller gulare). Versalen i ett drag uppifrån till höger: den övre bågen moturs till mitten, sedan den nedre bågen medurs ner och ut till vänster. Ansiktet i den övre bågen. Gemenen s: samma drag, mindre; ansiktet i den övre bågen.

**`UDDA = 2`**: månen uppe till vänster i muren (R har 3). **Gömleken slutar i mitten.**

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | S-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita S:et på *"Titta"* i ett drag, det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven Ess! · Hej på dig, Ess! · Ska vi leka tillsammans, Ess? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Sälen | Konturen, fenorna, nosen, morrhåren (frågan på morrhåren), paus 3,3 s | Hmm … · Vem är det? · En säl! · Säl börjar på Ess! | `p-s-s-sal`, `x-ja` |
| | Sälen hoppar åt vänster med två lugna skutt och vinkar med fenan | Hej hej, sälen! | |
| 3 Viljan | Sälen sträcker nosen uppåt, blundar och väntar två slag. Öppnar ena ögat och tittar upp: inget | Titta, sälen tittar upp. | |
| | Närbild: sälen lite ledsen, fenorna sjunker | Sälen vill sola. · Men här finns ingen sol. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något som lyser? | |
| | Sälen lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, sälen? · Ska det börja på Ess? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar månen högt upp till höger: konturen, de två stora kratrarna (frågan på kratrarna) | Hmm … · Vad blir det? | |
| | S-märket undrar. Månen fylls i | Måne? · Oj, en måne! | `x-undrar`, `x-nej` |
| | Månen lyser: bilden blir svagt skymningsblå, *maansken*. Sälen gäspar stort, *gaspning*. Kritan vickar blygt | Ha ha! Busiga kritan! · Nu blir det ju natt! · Sälen blir sömnig. | |
| | Sälen skakar på huvudet. Månen glider ut åt höger och ljuset kommer tillbaka | Måne börjar inte på Ess. · Hej då, månen! | |
| 5 Solen | Kritan ritar solen högt upp ovanför sälen: skivan, sedan strålarna en i taget (frågan på strålarna) | Vi provar igen! · Något som lyser, på Ess, tack! · Hmm … · Vad blir det? · En sol! · Sol börjar också på Ess! | `p-s-s-sol`, `x-ja` |
| | Solen lyser: ett varmt sken, en ljus fläck växer på golvet runt sälen. Sälen sträcker nosen mot solen, blundar och ler, fenorna ut | Mmm! Varmt och mysigt. · Nu solar sälen. | |
| | Sälen klappar med fenorna och nickar till kritan | Tack, kritan! | |
| 6 Svanen | Huvudet med den orange näbben tittar in vid högra kanten (en smal bit av bröstet under), drar sig tillbaka och kommer igen (frågan, paus 3 s) | Titta! Någon kommer. · Vem är det? | |
| | Svanen vaggar in från höger, lugnt, halsen vickar lite i takt med stegen | En svan! · Svan börjar också på Ess! · Hej, svanen! | `p-s-s-svan`, `x-ja` |
| | Sälen vinkar. Svanen stannar en stund, närbild på halsen | Titta, svanens hals! · Den ser ut som ett S! | `x-glad` |
| | Svanen vaggar vidare in i solfläcken, sträcker halsen mot solen och lyfter vingarna lite. Sälen skrattar | Svanen vill också sola. · Sälen och svanen solar tillsammans. | |
| 7 Leken | Solskenet tonas, solen sjunker ner till golvet. Solen och svanen hoppar in på sina klossar där de står (ingen vänder sig). Gömleken: sälens kloss slutar **i mitten**. Muren: `UDDA` 2, månens kloss uppe till vänster | Nu leker vi med klossarna! · Titta noga på sälen. · Var är sälen nu? · Där är sälen! · Här kommer en kloss till! · Vilken kloss ska bort? · Vilken börjar inte på Ess? *(paus)* · Måne? · Oj, en måne! · Måne börjar inte på Ess. · Hej då, månen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Danssången, slutet som F–Q | Säl, sol, svan. · Alla tre börjar på Ess! · Nu blir det disco! · Titta, sälen dansar! · Hej då! Vi ses! | `x-hejda` |

## Att tänka på i bygget

- **Sälen är ny:** Flow-bild (ansiktslös), Sanna väljer, sedan `lk-figur`: kroppen, framfenorna som armar (vinka, `hurra`, klappen), bakfenorna som fötter, morrhår, nos och ansikte i kod. Inga öron. Sanna godkänner riggen innan scenen byggs, som ormen i O och quokkan i Q. Sälen hoppar som de andra figurerna, lugna hopp, och snurrar aldrig.
- **Ingen s-sak som låter annorlunda:** S-filmen undviker ord med *sj-*, *stj-*, *sk-* före mjuk vokal och *sch-* också i Malins andra repliker (därför *"Varmt och mysigt"*, inte *"skönt"*, och ingen *stjärna*).
- **Natten är mysig, inte mörk:** månskenet är bara svagt blått (en färgton, högst ca 25 %), inga stjärnor, inget läskigt. Sälen gäspar en gång; den lägger sig inte (*sova liggande* gäller bara när någon sover).
- **Solen:** ingen stark glöd och inget som blinkar. Skenet är en mjuk varm ton över bilden och en ljus oval fläck på golvet runt sälen, där svanen sedan vaggar in. Solen står högt och lugnt, den vrids inte.
- **Svanen gissas utan teckning**, som pingvinen i P och quetzalen i Q: huvudet och näbben vid kanten, frågan och pausen kvar. Svanen är vänd åt vänster, så huvudet och bröstet kommer först: mitten ca 190 px (i en 960-bild, skala 0,36) utanför kanten och högst 95 px in, annars syns halva svanen (provet 2026-12-06).
- **Svanen:** vaggar in på golvet med en liten sidogungning (±3°) och korta lyft, aldrig ett hopp, ca 4 s från kanten till solfläcken. Halsen vickar lite efter (som öronen, i fas efter steget). I solen lyfter den vingarna en bit, inte ut på vid gavel.
- **Riggen (2026-12-06, Sanna: "make sure you can rig swan well"):** `assets/rekvisita/svan/svan-rigg.json`, samma form som kattens i E (kropp + `delar` med vridpunkter i 1024-rutan). Delarna: `hals` (bakom kroppen, klippt mitt på röret, led [381, 370]; under snittet sitter en stump på kroppen med mjuk övre kant, så fästet syns inte), `ben-a` och `ben-b` (bakom, led [469, 812] och [543, 812], inne i kroppen), `vinge` (framför, led [444, 571] i vingens främre del, lyfts bakåt-uppåt). Kroppen `cut/svan-body.png` är Flow-edit 1 av svan 3 (pixelrätt mot originalet). Prövat utan glipor: halsen ±8°, benen ±10° (14° går också), vingen −18°. Använd i scenen: gång = kroppen vaggar 4° kring foten som står och lyfter 5 px, benen ±10° i otakt, halsen följer efter (−0,6 × gungningen); vila = halsen ±3° på 2,6 s; sola = halsen +5°, vingen −12°. Skripten, posarket och provfilmen ligger i `svan-rigg/` (ordning: `svan_delar.py`, `langre_rot.py` och `tunn_kant.py 16` för benen, `svan_hals.py`, benens leder till y 812). Ny ledtyp `hals` behövs i scenens `ledder()`.
- **S-halsen:** närbilden visar halsen från sidan; den ska se ut som ett S (eller ett spegelvänt S, det räcker för små barn att Malin säger det). Kolla i den valda bilden; böj halsdelen lite i koden om det behövs. Inget S ritas ovanpå.
- **Ingen vänder sig:** svanens bild är vänd åt vänster, den vaggar in åt vänster och stannar. Månen och solen är runda.
- **Storlekarna:** sälen 430 px hög i plattan, som de andra kompisarna. Svanen är något lägre än sälen (ca 360 px till huvudet), lika stor som de andra djuren. Månen och solen ungefär lika stora, högt i bild.
- **Inför leken:** solen sjunker lugnt ner till golvet framför väggen innan den hoppar in på sin kloss. Den går inte genom golvet.
- **Läten:** sälen har inget eget läte i ljudbanken: sök ett mjukt, glatt sälläte på Openverse först, annars `brum-glad` tills vidare. `maansken` och `gaspning` för månen, `gasp` eller `mmm` när sälen solar, `klapp` för fenorna, några mjuka steg och ett litet glatt svanläte (Openverse, CC0/BY) för svanen. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** P mitten, Q vänster, R höger, S **mitten**: `START = [sälen, solen, svanen]`, bytena `[0,1], [1,2], [1,2]` (som M och P). Kör `krock.mjs`.
- **Uttal:** *Ess* i Malins manus är bokstavsnamnet. **Märket säger ljudet, *sss*, i alla sex toner, inte *Ess*** (Sanna 2026-12-23: *"s should säg sss not ess"*), ca 0,4–0,6 s per ljud. Tonerna är gjorda ur `olivia-2-ljud.mp3` och `olivia-3-ljud.mp3` (stavningen `Sssss`), bara de mjukaste s-ljuden (tyngdpunkt 6,5–7,2 kHz, över 9 kHz dämpat), samma nivå som Z:s och exakt lika långa filer som de gamla, så bilden är oförändrad. De gamla ligger i röstmappens `aldre/bokstavsnamnet/`. `x-undrar` glider uppåt i klang (5,7 till 7,3 kHz) så att den låter som en fråga, versionen utan stigning ligger i `aldre/fraga-utan-stigning/` (2026-12-24). Olivia får `language_code sv` från början.
- **Danssången** `hej-s.m4a` är Sannas egen tagning när den finns; tills dess befintlig disco som i I och L–Q.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för sälen pandan och räven ansiktslösa (`assets/karaktarer/pandan-pim/premium/pim-faceless.png`, `assets/karaktarer/raven-rut/premium/rut-faceless.png`), för svanen pingvinen och oxen (`assets/rekvisita/pingvin/cut/pingvin.png`, `assets/rekvisita/oxe/cut/oxe.png`). Fyra tagningar av var, Sanna väljer.

**Sälen** (först, eftersom den ska riggas):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon fill with fine paper grain, soft premium toddler picture-book look, NO dark outline at all, only a thick clean white sticker border), not their subjects. Draw ONE chubby, friendly little seal for a toddler picture book, sitting upright, seen straight from the front: a round, egg-shaped body like a soft toy, in soft blue-grey (#8FA4B8) with a big pale cream-grey tummy patch (#E8E4DA) and a few small, soft, slightly darker grey spots on the sides, a round head that is part of the body, a small soft pale muzzle area at the front of the face, NO ears, two short rounded front flippers at the sides clearly separate from the body like little arm nubs, and two small rounded rear flippers at the bottom pointing out to the sides like little feet. Round, soft and chubby, about as wide as it is tall. No face in the image (the eyes, nose, whiskers and smile are drawn in code). No ball, no water, no ice, no text, no shading, no 3D, no shine. Centered, the seal fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```

**Svanen** (ersätter snigeln, Sanna 2026-12-06):

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly little swan standing on the ground, seen exactly from the side, FACING LEFT, very simple and childish like a toddler picture-book drawing: a plump, round, soft body in warm cream (#F3EAD6) with a slightly darker warm grey-beige crayon edge (#CDBFA6) so it stands out on a light background, the folded wing drawn as one soft rounded shape on the side in a slightly deeper cream (#E6DAC0), a short pointed tail lifted at the right end, a long graceful neck that curves like the letter S, rising from the front of the body up to a small round head at the top left, a bright orange beak (#F08A2C) with a small dark grey base (#4A4A4A) pointing left, and two short dark grey legs (#5A5A5A) with small flat webbed feet under the body. Gentle and cute, chubby and round. NO eye, no mouth, no face details at all (the eye is drawn in code), no water, no reeds, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, the swan fills about 75 percent of the frame height, plain pure solid white background, no shadow.
```

Snigeltagningarna fick ett ritat öga trots prompten. Får svanen det också, tas det bort med en Flow-edit (*"ONLY REMOVE the eye, keep everything else exactly the same"*) innan den klipps. Halsen och huvudet klipps som egen del med en lång rot in i kroppen (*långa rötter*), så att halsen kan vicka.

Sälen får en ansiktslös bild direkt, och `lk-figur` delar den i kropp, fenor och bakfenor.

**Gjorda 2026-12-06** (Flow-projekt `lk-abc-rst`, Nano Banana 2.1, 0 krediter, fyra tagningar var, jämförelseark `jamforelse.jpg` i varje mapp; **Sanna valde säl 3; snigeln avvisad, ersatt av svanen**):
- sälen: `assets/karaktarer/salen-selma/original/salen-1..4.jpeg`. 3 och 4 är ansiktslösa med nosfläck; 1 har en svans som sticker ut åt sidan, 2 har nos och mun ritade (går inte att rigga så). Förslag 3.
- svanen (2026-12-06, ersätter snigeln): `assets/rekvisita/svan/original/svan-1..4.jpeg`, alla vända åt vänster, **inget öga eller mun** i någon, halsen böjd som ett S i alla fyra. 1 har djupast S och spretig stjärt, 2 och 4 tjockare hals, 3 renast och rundast. **Sanna valde svan 3** (2026-12-06).
- snigeln: `assets/rekvisita/snigel/original/snigel-1..4.jpeg`, alla vända åt vänster. **Alla fyra har ett slutet öga och en liten mun** trots prompten; den valda får en Flow-edit (*"ONLY REMOVE the closed eye and the small mouth"*) innan den klipps. Förslag 3 (störst skal, renast).

**Urklippen (2026-12-06):** `assets/karaktarer/salen-selma/premium/salen-faceless.png` (690 × 677, `egen_kant.py`), förlaga för riggen. `assets/rekvisita/svan/cut/svan.png` (759 × 887, `egen_kant.py`, kant 16, glipan mellan benen vit) och `svan-kontur.json` (225 punkter, medelavvikelse 0,8 px). Riggen är gjord (se *Att tänka på*): `svan-faceless.png`, `svan-body.png` (Flow-edit utan hals, ben och vinge, `original/svan-body-1.jpeg`), delarna i `cut/`. `rekvisita/svan.md` och README-raden är inte skrivna (delade mappar). Snigelbilderna i `assets/rekvisita/snigel/original/` används inte.

## Röster (när manus är godkänt)

- **Malin:** `malin-s-recept-3.txt`, en tagning via API som i N–Q: röst `zyfJspwEDo0sxPeFmtsn`, Eleven v4, `language_code sv`. Mån-replikerna är nya.
- **Olivia:** `olivia-s-recept-3.txt` (sex toner; ingen ljudning före orden, regeln 2026-12-06), röst `cLAH1kXlkAivJHxCW601`, v4, `language_code sv`.

## Grindar

1. Sanna godkänner meningen, valet av sälen, replikerna och Flow-prompterna. 2. Sälen och svanen i Flow, Sanna väljer; urklipp, delar och konturer. 3. Sälens rigg (`lk-figur`), Sanna godkänner. 4. Malins och Olivias tagningar. 5. Bygget ur P:s scen (P har vädret: molnet blir månen och solen, regnet blir ljuset).

## Bygget (2026-12-23)

Scenen `index.html` är kopierad ur V (muren, discot på instrumentalen `disco-funkig.m4a`, slutet) med delarna 3–6 nya. Val som gjordes utan att fråga:

- **Sälen:** `karaktarer/salen-selma.md`. Ingen ny Flow-bild behövdes för kroppen utan fenor.
- **Natten och solskenet:** det mesta av tonen ligger på väggen och golvet, bara en svag del över figurerna, så att sälen är blå hela tiden. Mjuk glöd bakom månen och solen, en ljus oval på golvet.
- **Solen inför leken** sjunker rakt ner på sin kloss i mitten, efter att svanen har hoppat in på sin. Den läggs inte på golvet: där står svanen.
- **Muren:** *"Kritan släppte ner månen!"* (`n-kritan-mane`) i stället för *"Busiga kritan!"*, som sägs i del 4.
- **Gemenen s** ritas med smalare streck (0,72), annars täpps hålen till och den liknar en åtta.
- **Svanens läte** är ett befintligt mjukt läte (`kvack-glad-3`), svanljud saknas i ljudbanken. Sälens läten är `sal/sal-1` och `sal-2`.

## Ny musik (2026-12-23)

Bädden är `gissa-glad-plockig` (Sannas val) i stället för `abc-bad-lang` och `stada-radion-slinga`. En lugnare och längre version provades samma dag och togs bort (*"revert calmer pace"*).
