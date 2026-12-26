# Gissa ljudet: 25 djur och fordon med tydlig siluett

Bilderna till *Gissa ljudet: djur och fordon* (v2, 2026-12-22). Barnet ser först sakens **kritsiluett** (egen färg, svag skuggning) och gissar på formen och ljudet. Sedan tonar färgbilden fram på samma plats. Utseendet är låst i `verktyg/kritsiluett.py`, och skillen `kritsiluett` beskriver hela vägen.

| Vad | Var |
|---|---|
| Flow-bilderna, violett botten | `original/<sak>.jpeg` |
| Hela saken, frilagd med vit kant | `cut/<sak>.png` |
| Lagren (kropp, ben, svans, vingar, hjul) på samma duk | `cut/<sak>-<del>.png` |
| Kritsiluetten, samma duk och plats | `siluett/<sak>.png` |
| Delar, vridpunkter, ögon, mun, kinder, konturer | `siluett.json` (samma fält som `SAKER` i `prep.py`, sökvägar från `assets/rekvisita/`) |
| Måtten jag mätt per sak | `matt.json` |
| Alla på en bild | `oversikt.jpg` |

`delar` ligger i ritordning, bakifrån och fram. Alla vänder nosen åt höger (`riktning: 1`), utom ugglan som är sedd framifrån. Ögon, näsborrar (`nasa`, `nas_farg`), mun och kinder ritas i koden. Fönster och andra riktiga hål är genomskinliga.

**Ansiktena 2026-12-23** (Sanna: *"add nostrils, check eyes, mouth and noses all animals"*): ko, gris, får, häst, höna, anka och groda fick näsborrar, katten nos och musen mun (de saknade det). Munnen flyttades in från kanten på hästen, katten, hunden och biet. Gamla munnen: hast `[950, 300, 40]`, katt `[905, 398, 40]`, hund `[895, 325, 46]`, bi `[872, 545, 40]`. Bilderna i `cut/` och `siluett/` är oförändrade. Delas av *Gissa ljudet v2* (sv och en, klippen och outrot) och *Resa med bussen* (`resa-mix`, hästen och ankan ur v2:s `klipp/`).

Bygg om: `python3 bygg.py` (alla), `python3 bygg.py ko bil` (några) eller `python3 bygg.py --oversikt`. "N px skiljer" jämför lagren ihop med hela bilden och ska vara under ungefär 50. Traktorn ger mer, eftersom däckets klossar är bortstädade ur karossen så att hjulet kan rulla.

Rörliga delar: ben och svans på djuren, vingar på biet och ugglan, fötter på hönan och ankan, hjul på traktorn, bilen, bussen och cykeln (cykelns hjul ligger bakom ramen). Grodan, ormen, flodhästen, valrossen, båten, flygplanet och tåget är ett enda lager. Tågets drivhjul sitter ihop med stängerna och snurrar inte, så låt hela tåget åka och guppa.

## Prompter (Flow, bild, 2 varianter)

Stilreferens (bild 1): `anka-v2` för djuren och tåget, `bi-v2` för biet, `tag-v2` för de andra fordonen.

### ko

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon cow in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a big rounded box-shaped body, a large head seen exactly from the side reaching forward and clearly apart from the body, a big square muzzle, two big curved horns on top of the head, one ear sticking out backwards. Four short straight tube-shaped legs in one row, no knees, all four standing apart with wide gaps of background between every leg. A big round pink udder hangs in the middle of the wide gap between the front and hind legs, touching no leg. A thin tail curves out behind the body far from the legs, with a big tufted end. White cow, three large black patches, pink muzzle. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### gris

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon pig in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a long fat rounded body, a head seen exactly from the side, set apart from the body by a clear dip at the neck, with a long snout sticking far forward that ends in a flat round disc, one big pointed triangular ear standing up on top of the head, and a big corkscrew curly tail standing out behind the body with an open loop. Four short stubby straight legs in one row, all four standing apart with wide gaps of background between every leg. Pink pig, darker pink snout disc and hooves. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### far

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon sheep in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a big fluffy cloud-shaped woolly body with large round scalloped bumps all the way around, a smooth oval grey head seen exactly from the side sticking forward and down clearly apart from the wool, a small woolly tuft on top of the head, one drooping ear sticking out backwards, a small round woolly tail bump. Four thin straight stick legs in one row, all four standing apart with wide gaps of background between every leg. Cream wool, warm grey head and legs. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### hast

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon horse in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a long arched neck rising high, a long narrow head seen exactly from the side pointing forward, two pointed ears on top, a big wavy mane whose tufts stick out along the back of the neck, a slim body, a big long flowing tail that hangs out behind the body well apart from the hind legs. Four long straight legs in one row, all four standing apart with wide gaps of background between every leg. Warm brown horse, dark brown mane, tail and hooves, cream muzzle. The face is BLANK: no eyes, no mouth, no cheeks. No saddle, no bridle. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### hona

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon hen in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a plump boat-shaped body, a small head on an upright neck, a big red comb with three clear rounded spikes on top of the head, a short pointed yellow beak sticking forward, a red wattle hanging under the beak, and a big fan of five separate rounded tail feathers standing up high behind the body. Two thin yellow legs standing apart with a wide gap, each with three clear toes. Red-brown hen with a slightly darker folded wing. The face is BLANK: no eyes, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### anka

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its white border. Draw ONE cute simplified cartoon duck in PURE SIDE PROFILE facing right, few details. Its black silhouette alone must be instantly recognisable to a two year old: a low plump boat-shaped body, a slim S-curved neck, a round head, a long wide FLAT orange bill with an upturned rounded tip sticking far forward, a short pointed tail curling up at the back. Two orange legs standing apart with a wide gap of background between them, each with a big flat webbed foot. Bright yellow duck with a slightly darker yellow folded wing. The face is BLANK: no eyes, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### katt

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon cat in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a slim smooth body with a slightly arched back, a round head seen from the side clearly apart from the body, with a tiny short muzzle and two big sharply pointed triangular ears standing up apart from each other, three long whiskers sticking out in front of the muzzle, and a very long tail raised high in an S curve behind the body. Four slim straight legs in one row, all four standing apart with wide gaps of background between every leg. Orange cat with a few darker orange stripes, cream paws and muzzle. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### hund

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon dog in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a head seen exactly from the side, held high on a clear neck, with a long blunt muzzle and a round nose bump at its tip, one big long floppy ear hanging down behind the cheek and swinging out from the head so that it shows in the outline, a sturdy body, and a cheerful upright curved tail. A red collar. Four straight legs in one row, all four standing apart with wide gaps of background between every leg. Light tan dog with a dark brown ear and a dark nose. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### groda

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon frog sitting in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a wide low head with a big round eye bump standing up high on top, a sloping back, a huge folded hind leg bent in a sharp zigzag whose knee sticks up behind the back, a long flat hind foot with three long toes with round tips, a straight front leg standing apart from the belly with a clear gap of background between front leg and hind leg, and a front foot with three spread toes with round tips. Fresh green frog, pale yellow belly, slightly darker green hind leg. The eye bump is plain green and BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### mus

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon mouse in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a small teardrop-shaped body, a head that tapers to a long pointed snout with a small round nose at the tip, two huge perfectly round ears standing up on top of the head, side by side, clearly apart, three whiskers sticking out by the snout, and a very long thin tail that waves out far behind the body in an S curve. Four tiny short legs in one row, all standing apart with gaps of background between them. Grey mouse, pink inner ears, pink nose, pink tail, pink feet. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### bi

Format 4:3, referens `bi-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its white border. Draw ONE cute simplified cartoon bumblebee flying, in PURE SIDE PROFILE facing right. Its black silhouette alone must be instantly recognisable to a two year old: a plump oval body lying horizontally, a round head clearly apart from the body with a notch at the neck, two long curled antennae with round tips sticking up and forward from the head, two large rounded teardrop wings standing up from the back, spread apart in a V with a clear gap of background between them, a clear pointed stinger at the back end, and three small short legs hanging under the body. Yellow and dark brown striped body, dark brown head, pale solid light blue opaque wings. The face is BLANK: no eyes, no mouth, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### uggla

Format 4:3, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon owl facing the viewer, symmetrical. Its black silhouette alone must be instantly recognisable to a two year old: a big wide round head with two long pointed ear tufts sticking up and outwards like horns, a clear narrow notch between head and body, an oval body, both wings spread out wide to the sides with five big rounded finger-like feathers along each lower wing edge, a short fan tail below, and two small feet with three toes each hanging apart. Brown owl, lighter cream belly, two big round cream discs on the face, a small yellow beak. The face discs are EMPTY and BLANK: no eyes, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No branch, no white border, no shadow, no ground, no text, no other objects.
```

### traktor

Format 4:3, referens `tag-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple toy farm tractor in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old: one HUGE round rear wheel with chunky tread knobs around its edge, almost as tall as the whole tractor, one much smaller round front wheel, a long low engine hood in front, a thin tall exhaust pipe standing straight up from the hood, and an open driver's cab at the back made of a flat overhanging roof on two thin posts, with nothing but background visible between the posts, and a steering wheel. A clear gap of background between the two wheels under the tractor. Both wheels are perfect circles seen exactly from the side. Green tractor, dark grey tyres, yellow hubs, grey exhaust pipe. No driver, no face. Whole vehicle in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### bil

Format 4:3, referens `tag-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple small round toy car in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old: a low short body with a round bonnet in front and a round boot at the back, a small domed round roof bubble in the middle that is clearly narrower than the body, two large side windows that are open holes showing the background colour, and two big round wheels that stick out well below the body with a wide gap of background between them. Wheels are perfect circles seen exactly from the side. Red car, dark grey tyres, light grey hubs, small yellow headlight. No driver, no face. Whole vehicle in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also through the windows. No white border, no shadow, no ground, no text, no other objects.
```

### buss

Format 4:3, referens `tag-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple long toy city bus in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old and clearly not a car: one very long tall box with a flat roof, rounded corners and a flat vertical front with no bonnet, a row of six large square windows along the side and one tall door at the front, all of them open holes showing the background colour, one wing mirror sticking out at the front, and two round wheels that stick out below the body, far apart. Wheels are perfect circles seen exactly from the side. Bright blue bus with a white stripe along the lower side, dark grey tyres, light grey hubs, small yellow headlight. No people, no face. Whole vehicle in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also through every window. No white border, no shadow, no ground, no text, no other objects.
```

### tag

Format 16:9, referens `anka-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat picture-book look, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw a REAL full-size classic steam railway locomotive with its coal tender coupled behind it, in PURE SIDE VIEW facing right, with the true proportions of a real train, NOT a toy: a long, long horizontal boiler, a round smokebox at the front, a straight tall chimney near the front, two domes on top of the boiler, a proper driver's cab at the back with an arched roof and one open window showing the background colour, a front buffer beam with a buffer, a small slanted rail guard at the front bottom, one small leading wheel at the front, three LARGE spoked driving wheels in a row joined by one long straight steel connecting rod, and then the separate box-shaped tender heaped with black coal, on two small wheels. Wheels are perfect circles seen exactly from the side, clearly apart with small gaps of background between them. Dark green boiler and tender, black smokebox and chimney, red wheels and red buffer beam, thin brass-yellow bands. No smoke, no rails, no people, no face. The whole train is in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also through the cab window and between the wheels. No white border, no shadow, no ground, no text, no other objects.
```

### bat

Format 4:3, referens `tag-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple toy steamboat in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old: a deep curved hull like a bowl with a high pointed bow at the right and a flat keel, a small square wheelhouse on the deck with two round porthole windows that are open holes showing the background colour, one tall fat funnel standing up behind it, slightly tilted, and a short mast with one small triangular flag at the back. Red hull with a white stripe, white wheelhouse, yellow funnel with a red band, blue flag. No water, no smoke, no people, no face. Whole boat in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF). No white border, no shadow, no text, no other objects.
```

### flygplan

Format 4:3, referens `tag-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple toy passenger aeroplane flying, seen from the side, facing right. Its black silhouette alone must be instantly recognisable to a two year old: a long smooth cigar-shaped fuselage with a rounded nose, a tall swept-back tail fin standing up at the back, a small tailplane at the back, one big long swept-back wing reaching diagonally down and backwards far below the fuselage towards the viewer, and the far wing reaching diagonally up and backwards above the fuselage, one round engine under the near wing. White fuselage with a row of small round light blue windows, red tail fin, red wings, grey engine. No propeller, no people, no face. Whole aeroplane in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF). No white border, no shadow, no clouds, no text, no other objects.
```

### cykel

Format 4:3, referens `tag-v2.jpeg`

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple bicycle in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old: two large equal round wheels, perfect circles, each a thick dark tyre ring with a small hub and only six thin straight spokes and open background between them, a thick simple open diamond frame with large open gaps, a curved handlebar with a grip and a round bell, a clear saddle on a post, one round chainring with one pedal. Red frame, dark grey tyres, light grey spokes, brown saddle, yellow bell. The wheels do not overlap each other. No rider. Whole bicycle in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also through the wheels and the frame. No white border, no shadow, no ground, no text, no other objects.
```

### orm

Format 4:3, referens `anka-v2.jpeg` (2026-12-23, till resa-mixen).

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon snake in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a smooth rounded head held up high on a raised neck, a small forked tongue sticking out to the right, and a thick body resting low in two big open wavy humps behind it with wide gaps of background under each hump, ending in a tapered pointed tail to the left. No legs. Fresh leaf green snake with a few big soft lighter green spots. Friendly, not scary, no fangs. The face is BLANK: no eyes, no mouth line, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### flodhast

Format 4:3, referens `anka-v2.jpeg` (2026-12-23, till resa-mixen). Grön botten i stället för violett, för att djuret är lila (`klipp` i `bygg.py` känner igen den). Benen är så korta att snitten syns när de svänger, därför ett lager.

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon hippopotamus in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a very big heavy head with a huge broad square boxy muzzle that is larger than the forehead, a round nostril bump on top of the muzzle, the mouth closed, two tiny round ears on top of the head, a big round barrel body, a very short little tail. Four short thick straight legs in one row, all four standing apart with wide gaps of background between every leg. Soft dusty purple hippo with a lighter pinkish muzzle. The face is BLANK: no eyes, no mouth line, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid pure green colour (#00D040), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### valross

Format 4:3, referens `anka-v2.jpeg` (2026-12-23, till resa-mixen).

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky rounded simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE cute simplified cartoon walrus in PURE SIDE PROFILE facing right, few details, not realistic. Its black silhouette alone must be instantly recognisable to a two year old: a round head held high with a bulging whiskery muzzle, two long thick cream tusks with soft rounded tips hanging straight down from the muzzle, clearly in front of the chest with a wide gap of background between the tusks and the chest, a big heavy body sloping down to the left, propped up on one front flipper with a gap of background under the chest, and a split tail flipper turned up at the far left. Warm reddish brown walrus with a lighter tan muzzle. The face is BLANK: no eyes, no mouth line, no cheeks. Whole animal in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no text, no other objects.
```

### helikopter

Format 4:3, referens `tag-v2.jpeg` (2026-12-25, till fordon-mixen; variant 2 av 2). Ett lager, rotorn sitter i bilden och snurrar inte.

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple toy helicopter in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old: a big round bubble cabin at the front right, a long thin straight tail boom reaching far back to the left with a small upright tail fin and a small round tail rotor at its end, one short mast on top of the cabin carrying ONE long flat main rotor, two straight blades seen exactly from the side as one long thin horizontal bar much wider than the cabin, and two landing skids under the cabin on two short struts with a clear gap of background between the cabin and the skid. One big side window of flat light blue glass. Bright yellow helicopter, grey rotor blades, grey skids, a thin white stripe along the tail boom. No pilot, no face. Whole helicopter in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also in every gap. No white border, no shadow, no ground, no clouds, no text, no other objects.
```

### brandbil

Format 4:3, referens `tag-v2.jpeg` (2026-12-25, till fordon-mixen; variant 2 av 2). Hjulen är egna lager (`hjul` i `matt.json`).

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple toy fire engine in PURE SIDE VIEW facing right. Its black silhouette alone must be instantly recognisable to a two year old and clearly not a car or a bus: a long boxy body, a short tall driver's cab at the front right with a flat front and one side window, one round emergency lamp standing up on the cab roof, a long ladder lying on top of the body, tilted so that it rises towards the back and sticks out well above and behind the body, with clear rungs and open background between the rungs, a rolled-up hose reel on the side of the body, and two big round wheels that stick out well below the body with a wide gap of background between them. Wheels are perfect circles seen exactly from the side. Bright red fire engine, light grey ladder, flat light blue window glass, blue lamp, one yellow stripe along the side, dark grey tyres, light grey hubs. No people, no face, no water. Whole vehicle in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF), also between the ladder rungs. No white border, no shadow, no ground, no text, no other objects.
```

### raket

Format 3:4, referens `tag-v2.jpeg` (2026-12-25, till fordon-mixen; variant 1 av 2). Ett lager. **Helt silver sedan 2026-12-26** (Sanna: *"en raket som är helt silver"*): nosen, fenorna och munstycket är omfärgade i `original/raket.jpeg` till tonerna i 071:s silverraket, fönstret är kvar i ljusblått. Flow-bilden med röd nos och röda fenor (prompten nedan) ligger i `original/raket-rod.jpeg`.

```prompt
Image 1 is a STYLE reference only: same flat toddler picture-book look, chunky simplified shapes, flat colour fields with soft wax-crayon grain, a thin soft outline in a darker tone of each colour. Do not copy its subject or its white border. Draw ONE simple toy space rocket standing upright on its fins, pointing straight up, seen exactly from the side. Its black silhouette alone must be instantly recognisable to a two year old: a tall smooth rounded body, a sharply pointed nose cone at the top, two big swept-back fins sticking far out to the left and to the right at the bottom, one narrow fin in the middle, and a short nozzle under the body between the fins. One round porthole window of flat light blue glass with a grey ring in the upper half of the body. Shiny silver-grey body, red nose cone, red fins, dark grey nozzle. No flames, no smoke, no stars, no people, no face. Whole rocket in frame with generous margin. Background: one perfectly flat solid violet colour (#8B4DFF). No white border, no shadow, no ground, no text, no other objects.
```
