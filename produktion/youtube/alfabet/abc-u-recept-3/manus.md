# Kritans ABC U – recept 3: Ugglan bakar bullar

Utkast 2026-12-05 efter `format/abc-recept-3-kompisen-vill.md` och planen i `plan-recept-3.md` (U: ugglan `ugglan-ulla` ✅). Förlagan är P och Q (`abc-p-recept-3/`, `abc-q-recept-3/`). **Status: scenen är byggd och förhandsvisningen (4:32 med prenumerera-kortet, `--snabb`) ligger under Att granska som ABC-u3 sedan 2026-12-23. Väntar på Sannas granskning, sedan slutrendering i 1080p.** Meningen, orden, replikerna och Flow-prompterna godkändes av Sanna 2026-12-06 ("Ja, alla tre"), och Flow-bilderna valdes samma dag. Se *Bygget* sist.

**Feedback 2026-12-23** (Sanna, 1:05: *"dont draw sunrays they grow themselves"*): kritan ritar bara solens cirkel och åker ut ur bild. Sedan växer de tolv strålarna ut av sig själva, medurs och mjukt (sjunde värdet i `streck` = växer själv, utan krita och kritljud, med ett svagt glitter). Malins *"Vad blir det?"* kommer när den första strålen börjar växa. Den förra filmen: `aldre/abc-u-recept-3-fore-feedback.mp4`.

**Utterns rörelse 2026-12-23** (Sanna, 2:28: *"improve mesh animation od utter"*): uttern var en styv bild som skuttade och trycktes ihop. Nu är den ett nät i fem delar ur samma bild (`assets/rekvisita/utter/delar.py`; `utterMesh`, `uForm`, `utterGang`, `utterLut` i scenen). Tassarna sätts i en i taget och står still på golvet, ryggen böljar, huvudet, svansen och öronen följer efter och nosen sniffar. Den böjer frambenen och tar bullen på golvet (förut skuttade bullen upp till munnen). Den vita kanten läggs runt den färdiga formen varje bildruta. Repliker och tider är som förut; gången in tar 2,6 s i stället för 1,8. Den förra scenen och filmen: `aldre/index-fore-utter.html`, `aldre/abc-u-recept-3-fore-utter.mp4`.

**Meningen:** En bakplåt med tre små degbullar glider in till ugglan. Ugglan vill baka, men bullarna måste bli varma. Malin ber kritan rita något varmt, på U. Kritan ritar fel (en sol: den är varm, men den kan inte baka, hej då!). Kritan ritar en ugn. Plåten glider in, det lyser varmt i fönstret, och *pling!* bullarna är klara. Då tittar en liten nos in vid kanten: uttern har känt att det luktar gott. Ugglan bjuder uttern på en bulle.

Orden är **uggla, ugn, utter**, alla med samma korta u-ljud som i *uggla*. Solen är den udda både i berättelsen och i muren.

Handlingen är *Baka*, som ingen bokstav har haft (M hade natten och att somna, så ugglan får en dagsvilja).

**Andra ord om Sanna vill byta:**
- **Uggla, ur, utter** (ingen ugn): ugglan väntar på sin vän uttern men vet inte när den kommer. Kritan ritar ett ur (en klocka), visaren går, *pling*, och där är uttern. Handlingen blir *Vänta*. Svagare: små barn säger *klocka*, inte *ur*.
- **Uggla, ugn, ull** i stället för uttern: ett nystan ull rullar in i slutet, och ugglan stickar inget (det går inte att animera); ullen blir bara en mjuk sak att ligga på. Svagare än uttern.

## Figurer och bilder

| Roll | Vad | Finns |
|---|---|---|
| Kompisen (ord 1) | ugglan `ugglan-ulla` (v2, `premium/uttryck.html`), stor figur, SKALA 0,5, vingarna är armarna | ja |
| Bakplåten med degbullarna | `rekvisita/bakplat` (`cut/bakplat.png`) och tre `rekvisita/kanelbulle`, ljust tonade i kod (färgmatris) som rå deg; efter ugnen gyllene som bilden är | ja |
| Kritan ritar fel, och den udda i muren | solen `rekvisita/sol-gul`, med kontur och strålarna som detaljer (`cut/sol-gul-kontur.json`) | ja |
| Ord 2 | **ny:** ugnen, en liten rund leksaksugn som står på golvet, med en lucka med runt fönster och två rattar. Två bilder: med luckan och utan (luckan blir en egen del som fälls ner) | nej, Flow-bild nedan |
| Ord 3 | **ny:** uttern, ett vanligt djur från sidan (inte en figur), **vänd åt vänster** eftersom den kommer in från höger och aldrig vänder sig. Ögat i kod | nej, Flow-bild nedan |

**Bokstaven U:** ultramarin `#2F4BB8` (förslag; ligger nära B:s klarblå och P:s indigo, så jämför dem bredvid varandra). Versalen U ritas i ett drag: ner på vänster sida, en rund botten och upp på höger sida. Gemenen u: samma båge, mindre, och en kort stapel ner på höger sida. Ansiktet sitter i bottenbågen (mät `HUVUD` på den ritade bokstaven). **`UDDA = 3`**: solen uppe till höger i muren. **Gömleken slutar till höger.**

## Uppslagen

Rörelsen först, Malin 0,4–0,8 s efter. Frågor före. Märkets toner på samma ställen som i F–Q, ljudningen är Olivia.

| Del | Bild (en rörelse) | Malin | U-märket |
|---|---|---|---|
| 1 Introt | Kritan börjar rita U:et på *"Titta"*, det fylls i, puffar upp och får ansikte | Hej hej! · Titta! Kritan ritar en bokstav. · Bokstaven U! · Hej på dig, U! · Ska vi leka tillsammans, U? · Ja! Då börjar vi! · Vad ritar kritan nu? | `x-glad`, `x-halsar`, `x-ja` |
| 2 Ugglan | Konturen, örontofsarna, ögonskivorna, näbben (frågan på ögonskivorna), paus 3,3 s | Hmm … · Vem är det? · En uggla! · Uggla börjar på U! | `p-u-u-uggla`, `x-ja` |
| | Ugglan tassar åt vänster och vinkar med vingen | Hej hej, ugglan! | |
| 3 Viljan | Bakplåten glider in från höger och stannar på golvet bredvid ugglan. Tre ljusa degbullar på. Ugglan tittar ner, nyfiken | Titta, bullar! · Ugglan vill baka. | |
| | Närbild: ugglan lutar sig över plåten och ser fundersam ut | Men bullarna måste bli varma. | |
| | Kritan kommer fram, litet hopp | Kritan, kan du rita något varmt? | |
| | Ugglan lutar sig fram och "viskar" (kameran närmare), hoppar till: ja! Kritan nickar två gånger | Vad säger du, ugglan? · Ska det börja på U? · Hörde du det, kritan? | |
| 4 Fel | Kritan ritar solen högt till höger: skivan, sedan strålarna (frågan på strålarna) | Hmm … · Vad blir det? · Sol? · Oj, en sol! | `x-undrar`, `x-nej` |
| | Solen lyser varmt på ugglan (ett svagt gult sken), ugglan kisar och blundar gott. Kritan vickar blygt. Ugglan skakar på huvudet. Solen glider upp och ut ur bild | Ha ha! Busiga kritan! · Solen är varm, men den kan inte baka! · Sol börjar inte på U. · Hej då, solen! | |
| 5 Ugnen | Kritan ritar ugnen till höger om plåten: konturen, luckan, det runda fönstret, rattarna sist (frågan på fönstret) | Vi provar igen! · Något varmt, på U, tack! · Hmm … · Vad blir det? · En ugn! · Ugn börjar också på U! | `p-u-u-ugn`, `x-ja` |
| | Luckan fälls ner, *klick*. Plåten glider in i ugnen, luckan stängs | In i ugnen! | |
| | Fönstret lyser varmt orange. Bakom glaset blir bullarna större och gyllene. Ugglan tittar in, nyfiken. *pling* | Bullarna växer! · Pling! Nu är de klara. | |
| | Luckan fälls ner, plåten glider ut och ställer sig på golvet framför ugglan. Gyllene bullar, tre mjuka doftstreck stiger upp | Mmm, vad det doftar! | |
| | Ugglan nickar till kritan | Tack, kritan! | |
| 6 Uttern | *snus, snus* utanför bild. En brun nos med morrhår tittar in vid högra kanten, nosar, drar sig tillbaka, tittar in igen (frågan, paus 3 s) | Titta! Någon kommer. · Vem är det? | |
| | Uttern tassar in från höger och stannar till höger om ugnen, nosar i luften | En utter! · Utter börjar också på U! · Hej, uttern! | `p-u-u-utter`, `x-ja` |
| | Ugglan vinkar. En bulle hoppar i en hög båge över ugnen och landar framför utterns tassar | Uttern kände att det doftade gott. · Varsågod, uttern! | |
| | Uttern äter, bullen blir mindre i två tuggor (smulor, *mums*). Ugglan ser nöjd ut | Mums! · Ugglan och uttern äter bullar. | |
| 7 Leken | Plåten glider ut. Ugnen och uttern hoppar in på sina klossar där de står (ingen vänder sig). Gömleken: ugglans kloss slutar **till höger**. Muren: `UDDA` 3, solens kloss uppe till höger. Muren replik för replik som i L (receptet 2026-12-06) | Nu leker vi med klossarna! · Titta noga på ugglan. · Var är ugglan nu? · Där är ugglan! · *(muren byggs)* Uggla, ugn, utter. · Oj! Vad gör kritan? *(kritan knuffar, klossen dunsar ner)* · Ha ha! Busiga kritan! · En uggla! · En ugn! · En utter! · Sol? · Vilken börjar inte på U? *(paus, sedan `x-nej`)* · Sol börjar inte på U. · Hej då, solen! | `x-nej` |
| 8 Disco och slut | Klossarna hoppar på sina ord. Discot på instrumentalen `disco-funkig.m4a` i en bild: kompisen dansar ett nytt steg per fras (`DANS_STEG`), klossarna bygger pyramiden, bokstäverna först i slutet i lila. Slutet som L (receptet 2026-12-06) | Uggla, ugn, utter. · Alla tre börjar på U! · Nu blir det disco! · Titta, ugglan dansar! · Hej då! Vi ses! | `x-hejda` |

## Att tänka på i bygget

- **Ugnen är snäll, inget läskigt:** en rund leksaksugn som i en lekhörna, ingen eld, inga lågor, ingen ånga som pyser. Det varma syns bara som ett mjukt orange ljus i fönstret. Malin säger aldrig *"het"* eller *"akta"*. I 045 hölls ugnen utanför bild (*"Inget läskigt: ugnen syns aldrig"*), så Sanna avgör om en synlig ugn är okej här (se *Öppet*).
- **Inget går genom något:** luckan fälls ner först, plåten glider in i öppningen (mörk insida i kod bakom plåten, ugnens ram framför), och luckan stängs. Bullarna syns bakom fönstret. Bullen till uttern hoppar i en båge **över** ugnen, inte genom den. Uttern stannar till höger om ugnen, och ugglan står till vänster om plåten.
- **Ugglan håller ingenting:** plåten glider själv. Ugglan tittar, lutar sig och nickar. Vingarna vinkar bara (bakom kroppen men högt, *vinkande arm bakom kroppen*).
- **Bullarna i ugnen:** tre små degbullar (kanelbullen ljust tonad och lite mindre) blir under 2 s gyllene och lite större bakom glaset (en övertoning till den riktiga bilden). Tre gula doftstreck som i 045 när plåten kommer ut.
- **Solen** ritas högt till höger, inte på ugglans plats, och glider upp ur bild. Kontrollera kontrasten mot väggen (gult på ljust); sol-gul är mättad och bör synas.
- **Uttern gissas utan teckning**, som pingvinen i P och quetzalen i Q: nosen och morrhåren vid kanten, frågan och pausen kvar. Uttern är liten och glad, aldrig läskig.
- **Ingen vänder sig:** utterns bild är vänd åt vänster, den kommer in åt vänster och står kvar. Solen går upp, inte åt sidan.
- **Storlekarna:** ugglan 430 px hög i plattan som de andra kompisarna. Ugnen ungefär lika hög som ugglans mage (leksaksugn). Uttern lika stor som ugglan i bild (*alla djur lika stora*).
- **Läten:** ugglans `uggla` (hoo-hoo, finns), `klick` för luckan, `pling` (finns), `snus` för uttern (Openverse först), `mums` och smulor. Inga ljud ovanpå Malin.
- **Gömlekens slutplats:** P mitten, Q vänster, U **höger**: `START = [ugglan, uttern, ugnen]`, bytena `[0,1], [1,2], [0,1]` enligt receptet. Ugnen och uttern får inte byta sida på väg in i muren; kör `krock.mjs`.
- **Uttal:** *U* i Malins manus är bokstavsnamnet (långt u). Orden har kort u (*uggla, ugn, utter*). Olivia får `language_code sv` från början.
- **Ingen danssång** (receptet 2026-12-06): discot går på `assets/ljud/musik/disco-funkig.m4a` med `SANG` = `DISCO_TAKT` och `DANS_STEG` ur L, oförändrade; byt bara gemenens drag och ansiktets plats.

## Öppet

- **Ugnen synlig?** 045 lät bli att visa ugnen. Här är den en leksaksugn utan eld. Om Sanna inte vill ha en ugn i bild: välj *uggla, ur, utter* ovan.
- **Färgen:** ultramarin ligger nära B:s klarblå och P:s indigo. Vill Sanna ha mer skillnad är umbra (varm mörkbrun, `#7B5B3A`) ledig, men den ligger nära T:s chokladbrun.

## Nya bilder (Flow, 0 krediter)

Stilreferenser: för ugnen paraplyet och osten (`assets/rekvisita/paraply/cut/`, `ost`), för uttern pingvinen och oxen (`assets/rekvisita/pingvin/cut/pingvin.png`, `oxe`). Fyra tagningar av var, Sanna väljer.

**Ugnen:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (clean, smooth, even colour fill with only a very subtle fine crayon grain, soft premium toddler picture-book look, no dark outline, clean white sticker border), not their subjects. Draw ONE small, friendly toy oven for a toddler picture book, like the oven in a children's play kitchen, standing on the floor, seen straight from the front: a chunky, slightly rounded box in soft cherry red (#E5574A) with rounded corners, a big door on the front with a round window in the middle (the window is a soft pale warm yellow #FBE3A0, no food inside), a short rounded handle bar across the top of the door, two round cream knobs (#F6EEDC) on a narrow panel above the door, and four tiny round feet. Very simple, chunky and rounded. No fire, no flames, no steam, no food, no face, no text, no shading, no 3D, no shine, no outline. A thick, clean, even white sticker border all around. Centered with space around, the oven is a little taller than it is wide, plain pure solid white background, no shadow, no floor.
```

Sedan, med den valda tagningen som bild 1, versionen utan lucka (luckan blir en egen del):

```prompt
Image 1 is the oven. Keep EVERYTHING exactly the same, same size, same position, same colours. ONLY REMOVE the door with its round window and its handle: where the door was, show the inside of the oven as one flat, soft, dark warm brown opening (#5A3A2E) with rounded corners, and close the oven body around it with its own edge. Plain pure solid white background, no shadow.
```

**Uttern:**

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly little otter standing on all four short legs, seen from the side, FACING LEFT, very simple and childish like a toddler picture-book drawing: a long, plump, soft body in warm chocolate brown (#7A4E32), a round head with a big pale cream muzzle and chin (#EBD7BC) at the front, a small round dark nose at the tip pointing left, a few short light whiskers, two tiny round ears, four short legs with small round paws, and a thick tail that tapers to a soft point at the back, as long as half the body. Gentle and cute, round and chubby, not scary. NO eyes, no mouth, no face details (the eye and smile are drawn in code), no fish, no water, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, the otter fills about 75 percent of the frame width, plain pure solid white background, no shadow.
```

**Gjorda 2026-12-06** (Flow, Nano Banana, 0 krediter, fyra tagningar var, utan format; jämförelseark `jamforelse.jpg` i varje mapp och båda i `bildval.jpg` här):
- ugnen: `assets/rekvisita/ugn/original/ugn-1..4.jpeg`. Versionen utan lucka görs när Sanna har valt ugn.
- uttern: `assets/rekvisita/utter/original/utter-1..4.jpeg` (alla vända åt vänster, utan öga; 1 saknar vit kant till vänster)

**Valda 2026-12-06 ("Ja, dina förslag") och urklippta** (`egen_kant.py`, `tunn_kant.py`, kontur med `kontur.py`, `cut/<namn>-kontur.json`): ugnen 3 (`assets/rekvisita/ugn/cut/ugn.png`, kant 14), uttern 3 (`assets/rekvisita/utter/cut/utter.png`, kant 16). Ugnen utan lucka (Flow `lk-abc-uvw-ugn`, 0 krediter, fyra tagningar i `original/ugn-utan-lucka-1..4.jpeg`, alla på exakt samma plats som ugnen): förslag 2, där luckans ram är kvar så att luckan passar på den, urklippt till `cut/ugn-utan-lucka.png` (kant 14). Luckan som egen del (ugnen minus ugnen utan lucka) görs i bygget.

Utterns öga mäts i bilden. Uttern behöver bara svans och ben som delar om den ska tassa (`delar_diff.py`, som katten i E); annars glider den in med små skutt.

## Röster

- **Malin:** `malin-u-recept-3.txt` (ca 58 repliker), en tagning via API som i N–Q: röst `zyfJspwEDo0sxPeFmtsn`, Eleven v4, `language_code sv`. Skrivs när manuset är godkänt.
- **Olivia:** `olivia-u-recept-3.txt` (9 klipp), röst `cLAH1kXlkAivJHxCW601`, v4, `language_code sv`:

```
x-glad  [happy] U!
x-halsar  [warm] U-u!
x-ja  [happy] U! U!
x-nej  [surprised] U-u!
x-undrar  [curious] U?
x-hejda  [cheerful] U! U!
p-u-u-uggla  [playful] U, u, uggla!
p-u-u-ugn  [playful] U, u, ugn!
p-u-u-utter  [playful] U, u, utter!
```

Lyssna så att *U!* inte blir engelskt *you*.

- **Gjort 2026-12-06:** tagningarna i `produktion/ljud-original/roster/abc-u-recept-3/` (`malin-1.mp3`, 90,0 s; `olivia-1.mp3`, 13,2 s), röst, modell och inställningar som ovan (stability 0,5, similarity 0,75, en tom rad mellan replikerna). 65 klipp i `assets/ljud/roster/alfabet/abc-u-recept-3/` (Malin 55 i `malin-1/`, Olivia 10 i `olivia-1/`, alla kopierade till röstmappen). Malin delad med `dela-tagning.py`; `p-hmm`, `p-vem` och `p-vilken` klipptes om för hand (12,20–13,20, 13,20–14,28 och 76,82–78,05 s), eftersom humningen hamnade i `p-vem` och `p-vilken` fick med slutet av raden före. Whisper hör `p-vilken` som "Vill du en kloska bort?" även ensam: lyssna. **Talnivån** (LUFS mot medianen −21,2): `p-sol` −7,2, `p-vad-blir` −5,7, `p-hmm` −5,0, `n-tre-pa-u` −4,4, `n-doftade` −4,1; starkast `n-in-i-ugnen` +4,7. Olivia delad för hand vid pauserna (s): x-glad 0–0,60, x-halsar 0,93–1,66, x-ja 1,94–3,23, x-nej 3,53–4,03, x-undrar 4,65–4,97 (extra: x-undrar-2 5,53–5,78), x-hejda 6,98–8,26, p-u-u-uggla 8,53–9,63, p-u-u-ugn 9,92–10,99, p-u-u-utter 11,27–12,80. Biten 6,23–6,68 (ett extra *U.*) används inte. Mot medianen −18,2 LUFS är `x-nej` −12,1 och `x-undrar` −6,8: lyft dem i bygget. **Efter receptet 2026-12-06:** `p-entill` och `p-vilken` används inte längre (inspelade, ligger kvar); `n-vad-gor-kritan` är L:s klipp, kopierat som i F–P.

## Grindar

1. Sanna godkänner meningen, orden, replikerna och Flow-prompterna. 2. Ugnen (med och utan lucka) och uttern i Flow, Sanna väljer; urklipp, kanter och konturer. 3. Malins och Olivias tagningar. 4. Bygget ur L:s scen (receptet 2026-12-06: nya muren och discot på instrumentalen) (ugglans rigg i stället för quokkans).

## Bygget 2026-12-22

- `index.html` bygger på O:s scen (ny mur, disco på `disco-funkig.m4a`, `UDDA` 3). Ugglans kloss slutar till höger, `START = [ugglan, ugnen, uttern]`. `p-u-u-*` används inte (regeln om *U, u, uggla*).
- **Nya klipp (v4):** `n-kritan-solen` (Malin, *"Ha ha! Kritan släppte ner solen!"*, som i L) och ny `x-nej` (Olivia, förvånat *"U-u!"* i stället för det mjuka). Den gamla `x-nej` ligger i röstmappens `aldre/`. Originalen ligger i `produktion/ljud-original/roster/abc-u-recept-3/`.
- **Ögonen:** jätteglad blandas in och ut på 0,15 s (`kAns`), och ugglan blinkar inte medan den lutar sig och äter.
- **Kontroll:** `krock.mjs` utan krockar, `qa-film.sh` utan anmärkning, whisper på talet före leken och på muren. Line boil mäts först i 30 fps-filmen.
- **Att titta på:** ugnen syns i bild (se *Öppet*), och uttern äter bullen på golvet utan att munnen når ända ner.
