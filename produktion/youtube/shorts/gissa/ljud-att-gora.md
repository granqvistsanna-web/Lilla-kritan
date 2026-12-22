# Gissa teckningen – ljud och musik som saknas

**2026-11-13: mix-3-klippen (16 st) röstades om med Malin** – `hmm-1/3/4`, `vad-blir-det-1` och alla svar/saga (saga tillkom för traktor, får, ko, anka; tag har bara svar). Detaljer i `rost-malin.md`. Kvar för hel-omröstning: `hmm-2`, `hmm-5`, `gissa-teckningen.m4a`, `intro-1…5`, `hej-da-1…5`, Skogens svar/saga, samt de "kommande" filerna nedan (de spelas alltså in direkt med Malin, inte med Multilingual v2).

Allt som Shortsen pekar på men som inte finns än. Renderingen lämnar dem tysta tills filen finns; rendera om efteråt. Inställningar och regler: skillen `gissa-teckningen`.

**Används inte sedan 2026-11-07:** `intro-2`, `intro-3`, `intro-4` (säger att kritan ritar innan den har börjat, eller stela), `vad-kan-det-vara-4` och `hej-da-4` (stela, och "Soon the crayon will draw something new" är dålig engelska). Gör inga nya sådana.

**Sedan 2026-11-07 sägs namnet bara en gång** ("En ko!"). Raderna `namn.m4a` ("Det är en ko.", "It's a cow.") nedan används inte längre och behöver inte spelas in för nya Shorts.

## Godnatt (nya Shorts)

Repliker i `godnatt/rost.txt`. Hårborsten, tandkrämen, boken och badkaret är inspelade (2026-12-22), och `bokblad-1` finns. Kvar: täcket, månen, blöjan, pottan, toaletten och `assets/ljud/effekter/spolning/spolning-1.m4a` (mjukt spolningsljud).

## Musik (en gång, delas av alla)

**`assets/ljud/musik/gissa-bad.m4a`** – Suno, Instrumental på. Byggd efter Shortens delar: 100 BPM ger 2,4 s per takt, så 18 takter är ca 43 s, längre än den längsta Shorten (ca 33 s); musiken tonas ut när saken har lämnat bilden. Ett kortare stycke (25 s) blev för kort. Suno håller inte längden exakt; välj en tagning som har intro, tyst paus och ett rent slut, så anpassas livet (slutet) efter sista ackordet i stället för att klippa musiken.

| Takt | Tid | Del i Shorten |
|---|---|---|
| 1 | 0–2,4 s | intro: kritan poppar fram, *"Gissa teckningen!"* |
| 2–5 | 2,4–12 s | ritandet |
| 6–7 | 12–16,8 s | gissningspausen, nästan tyst |
| 8–17 | 16,8–40,8 s | namnet, sagan, lätet och livet |
| 18 | 40,8–43 s | outro: rent slut (hörs bara om Shorten är lång) |

Ett fält (max 500 tecken):
```
Instrumental classic whimsical children's TV drawing music, light and curious, 100 BPM, 4/4, major key. A 45 second cue: 1-bar ukulele and toy piano intro, 4 bars of clarinet and bassoon trading little phrases, 2 almost silent bars with one soft toy piano chord, a bright xylophone flourish, 10 bouncy bars with ukulele and upright bass, then a clean ending on the home chord. Soft brushed snare, cozy storybook feel. No vocals, no glockenspiel, no tempo or key change, no fade.
```

## Röst (ElevenLabs)

Samma berättarröst i alla. Multilingual v2, stability 0,6, similarity 0,8, style 0, speaker boost på, speed 0,9. Varm, lugn och långsam. Tre tagningar, välj en, klipp bort tystnaden, exportera m4a.

| Fil | Text |
|---|---|
| `assets/ljud/roster/gissa-teckningen.m4a` | `Gissa teckningen!` (introt, glatt och inbjudande) |
| `assets/ljud/roster/vad-blir-det-1.m4a` | `Vad blir det?` |

Hmm finns i fem varianter, så att Shortsen inte låter likadant efter varandra. Varje Short får alltid samma nummer (valt efter mappens namn). Hmm kommer en tredjedel in i ritandet, frågan strax före det som avgör. **Frågan är på svenska alltid `vad-blir-det-1` ("Vad blir det?").** "Vad kan det vara?" och dess varianter används aldrig sedan 2026-11-08 – de låter stela (Sanna). Engelskan behåller sina `roster/en/vad-kan-det-vara-N`. Hmm-ljuden görs bäst med Eleven v3 och ljudtaggen inom hakparentes.

| Fil | Text |
|---|---|
| `assets/ljud/roster/hmm-1.m4a` | `[thoughtful] Hmm…` |
| `assets/ljud/roster/hmm-2.m4a` | `[curious] Hmmm… vad blir det här?` |
| `assets/ljud/roster/hmm-3.m4a` | `[surprised] Oj! Titta…` |
| `assets/ljud/roster/hmm-4.m4a` | `[thoughtful] Mmm… jag undrar…` |
| `assets/ljud/roster/hmm-5.m4a` | `[curious] Hmm, vad ritar kritan nu?` |

Intro och hej då, också i fem varianter med samma nummer som hmm och frågan. Introt sägs medan kritan poppar fram (ritandet börjar när det är sagt), hej då medan saken försvinner i slutet. Saknas en intro-variant används `gissa-teckningen.m4a`.

| Fil | Text |
|---|---|
| `assets/ljud/roster/intro-1.m4a` | `[excited] Gissa teckningen!` |
| `assets/ljud/roster/intro-2.m4a` | `[excited] Hej! Nu ska vi gissa teckningen!` |
| `assets/ljud/roster/intro-3.m4a` | `[excited] Gissa teckningen! Kritan ritar.` |
| `assets/ljud/roster/intro-4.m4a` | `[curious] Titta, kritan ritar! Gissa teckningen!` |
| `assets/ljud/roster/intro-5.m4a` | `[excited] Hej hej! Gissa teckningen!` |
| `assets/ljud/roster/hej-da-1.m4a` | `[warm] Hej då!` |
| `assets/ljud/roster/hej-da-2.m4a` | `[warm] Hej då! Vi ses snart.` |
| `assets/ljud/roster/hej-da-3.m4a` | `[warm] Tack för att du gissade! Hej då!` |
| `assets/ljud/roster/hej-da-4.m4a` | `[warm] Hej då! Snart ritar kritan något nytt.` |
| `assets/ljud/roster/hej-da-5.m4a` | `[warm] Hej hej! Vi ritar mer en annan gång.` |
| `bondgarden/ko/svar.m4a` | `En ko!` |
| `bondgarden/ko/namn.m4a` | `Det är en ko.` |
| `bondgarden/ko/saga.m4a` | `Kon säger muu.` |
| `bondgarden/anka/svar.m4a` | `En anka!` |
| `bondgarden/anka/namn.m4a` | `Det är en anka.` |
| `bondgarden/anka/saga.m4a` | `Ankan säger kvack.` |
| `bondgarden/traktor/svar.m4a` | `En traktor!` |
| `bondgarden/traktor/namn.m4a` | `Det är en traktor.` |
| `bondgarden/traktor/saga.m4a` | `Traktorn säger tuff tuff.` |
| `bondgarden/far/svar.m4a` | `Ett får!` |
| `bondgarden/far/namn.m4a` | `Det är ett får.` |
| `bondgarden/far/saga.m4a` | `Fåret säger bä.` |
| `fordon/bil/svar.m4a` | `En bil!` |
| `fordon/bil/namn.m4a` | `Det är en bil.` |
| `fordon/bil/saga.m4a` | `Bilen säger tut tut.` |
| `lekplatsen/boll/svar.m4a` | `En boll!` |
| `lekplatsen/boll/namn.m4a` | `Det är en boll.` |
| `lekplatsen/boll/saga.m4a` | `Bollen studsar.` |
| `lekplatsen/hink/svar.m4a` | `En hink!` |
| `lekplatsen/hink/namn.m4a` | `Det är en hink.` |
| `lekplatsen/hink/saga.m4a` | `Hinken häller.` |
| `lekplatsen/gunga/svar.m4a` | `En gunga!` |
| `lekplatsen/gunga/namn.m4a` | `Det är en gunga.` |
| `lekplatsen/gunga/saga.m4a` | `Gungan gungar.` |

`svar` ljust och lite förvånat, `namn` lugnt med fallande ton, `saga` lugnt och lite lekfullt (djuren *säger*, sakerna *gör*). 26 filer i allt. Sökvägarna ovan är under `produktion/youtube/shorts/gissa/`.

## Ljudeffekter (ElevenLabs SFX, 1,5–2 s)

Spara som `assets/ljud/effekter/<namn>/<namn>-1.m4a` och lägg till en rad i effekternas README.

| Namn | Short | Prompt |
|---|---|---|
| `mu` | ko | `a real dairy cow mooing once, close, calm farm, no music, no voice` |
| `studs` | boll | `a real rubber playground ball bouncing once on asphalt, close, no music, no voice` |
| `hink-dunk` | hink | `a small plastic toy bucket set down on dry sand, one soft thud, close, no music, no voice` |
| `gung-knarr` | gunga | `a playground swing chain creaking once as the swing moves, close, outdoors, no music, no voice` |

Finns redan: `kvack`, `ba`, `tuff-tuff`, `tuta-tut`, `brum`, `steg`, `dunk`, `duns`, `hjul-gnissel`, `pop`, `pling`, `skrrrrt-lang`.

## Kommande Shorts (röst, samma inställningar)

Spelas in i förväg, i den här ordningen (svar, namn, saga per sak), så kan filerna läggas på plats direkt. Mapparna skapas när Shorten görs.

| Mapp | svar | namn | saga |
|---|---|---|---|
| `bondgarden/gris/` | `En gris!` | `Det är en gris.` | `Grisen säger nöff.` |
| `bondgarden/hast/` | `En häst!` | `Det är en häst.` | `Hästen säger gnägg.` |
| `bondgarden/hona/` | `En höna!` | `Det är en höna.` | `Hönan säger kakaka.` |
| `bondgarden/katt/` | `En katt!` | `Det är en katt.` | `Katten säger mjau.` |
| `bondgarden/hund/` | `En hund!` | `Det är en hund.` | `Hunden säger vov.` |
| `fordon/buss/` | `En buss!` | `Det är en buss.` | `Bussen kör.` |
| `fordon/brandbil/` | `En brandbil!` | `Det är en brandbil.` | `Brandbilen säger ijo ijo.` |
| `fordon/tag/` | `Ett tåg!` | `Det är ett tåg.` | `Tåget säger tjoff tjoff.` |
| `fordon/bat/` | `En båt!` | `Det är en båt.` | `Båten guppar.` |
| `fordon/flygplan/` | `Ett flygplan!` | `Det är ett flygplan.` | `Flygplanet flyger.` |
| `fordon/cykel/` | `En cykel!` | `Det är en cykel.` | `Cykeln säger pling pling.` |
| `lekplatsen/rutschkana/` | `En rutschkana!` | `Det är en rutschkana.` | `Wiii, ner för rutschkanan!` |
| `lekplatsen/sandlada/` | `En sandlåda!` | `Det är en sandlåda.` | `Sanden yr.` |
| `lekplatsen/spade/` | `En spade!` | `Det är en spade.` | `Spaden gräver.` |
| `lekplatsen/gungbrada/` | `En gungbräda!` | `Det är en gungbräda.` | `Gungbrädan går upp och ner.` |

### Skogen (2026-11-11, bara svar och saga)

Malin, v3, samma inställningar. Spara som `svar.m4a` och `saga.m4a` i mappen. Lätena finns redan (`kvak`, `mus-pip`, `uggla`, `surr`, `nos`; ekorren har `prassel-lov` tills ett eget läte finns).

| Mapp | svar | saga |
|---|---|---|
| `skogen/groda/` | `[excited] En groda!` | `[playful] Grodan säger kvack.` |
| `skogen/mus/` | `[excited] En mus!` | `[playful] Musen säger pip.` |
| `skogen/uggla/` | `[excited] En uggla!` | `[playful] Ugglan säger hoho.` |
| `skogen/bi/` | `[excited] Ett bi!` | `[playful] Biet surrar.` |
| `skogen/igelkott/` | `[excited] En igelkott!` | `[playful] Igelkotten nosar.` |
| `skogen/ekorre/` | `[excited] En ekorre!` | `[playful] Ekorren hoppar.` |

## Kommande Shorts (ljudeffekter, ElevenLabs SFX, 1,5–2 s)

Samma regler som ovan: `assets/ljud/effekter/<namn>/<namn>-1.m4a` och en rad i effekternas README.

| Namn | Short | Prompt |
|---|---|---|
| `noff` | gris | `a real pig grunting twice, friendly, close, calm farm, no music, no voice` |
| `gnagg` | häst | `a real horse neighing once, gentle, close, calm farm, no music, no voice` |
| `trav` | häst | `a horse trotting slowly on soft ground, a few steps, close, no music, no voice` |
| `kluck` | höna | `a real hen clucking softly a few times, close, calm farm, no music, no voice` |
| `pick` | höna | `a hen pecking the ground twice, soft taps on dry soil, close, no music, no voice` |
| `mjau` | katt | `a real kitten meowing once, sweet and soft, close, no music, no voice` |
| `vov` | hund | `a real small friendly dog barking twice, happy, close, no music, no voice` |
| `buss-dorr` | buss | `a city bus door opening with a soft hiss and closing again, close, no music, no voice` |
| `siren` | brandbil | `a toy fire truck siren, two-tone, soft and friendly, short, no music, no voice` |
| `tag-tjoff` | tåg | `a small steam train chugging and one soft whistle, gentle, close, no music, no voice` |
| `bat-tut` | båt | `a small boat horn tooting once, warm and soft, over gentle water, no music, no voice` |
| `vagor` | båt | `gentle small water waves lapping, calm lake, close, no music, no voice` |
| `flygplan` | flygplan | `a small propeller plane taking off and flying away, soft, not loud, no music, no voice` |
| `cykelklocka` | cykel | `a bicycle bell ringing twice, bright and friendly, close, no music, no voice` |
| `glid` | rutschkana | `sliding down a plastic playground slide, a soft whoosh, close, no music, no voice` |
| `sand` | sandlåda, spade | `dry sand trickling and settling, soft, close, no music, no voice` |
| `grav` | spade | `a small toy shovel digging into sand twice, soft scrapes, close, no music, no voice` |
| `vick` | gungbräda | `a wooden playground seesaw creaking up and down once, close, outdoors, no music, no voice` |

## Engelsk version (Guess the Drawing)

Samma inställningar och ljudtaggar som de svenska raderna, men en varm engelsk berättarröst (samma i alla). Amerikansk engelska (sandbox, airplane, fire truck); för brittisk: *sandpit*, *aeroplane*, *fire engine … nee-naw*. Filerna heter som de svenska, i en `en/`-mapp: `assets/ljud/roster/en/intro-1.m4a` och `<short>/en/svar.m4a`. Motorn läser dem med `?en` i adressen (rendera med `render.mjs <short> --staende --en`, ger `<ord>-staende-en.mp4`); texterna står i varje Shorts `index.html` under `en:`. Samlingen: `bondgarden/samling/en/var-ar-kon.m4a` (`Where is the cow?`) och `en/dar-ar-kon.m4a` (`There's the cow!`).

**Omskrivet 2026-12-04** (`produktion/youtube/kanal-en/engelska-manus.md`: anpassat, inte översatt). De inspelade filerna i `roster/en/` och `<short>/en/` har de gamla texterna; spelas in igen med Shanny (`qlnUbSLa6XkXV9pK52QP`, eleven_v4), och samtidigt byts `en:`-texterna i varje Shorts `index.html`. Ändrade rader har gamla texten inom parentes.

| # | intro | hmm | vad-kan-det-vara (frågan) | hej-da |
|---|---|---|---|---|
| 1 | `[happy] Guess the drawing!` | `[curious] Hmm.` (Hmm…) | `[curious] What do you think it is?` (What can it be?) | `[warm] Bye-bye!` |
| 2 | `[happy] Hi! Let's guess the drawing!` | `[curious] Hmm… what's it going to be?` | `[curious] What do you think?` (Hmm… what can it be?) | `[warm] Bye-bye! See you soon!` |
| 3 | `[happy] Let's guess what the crayon is drawing!` (Guess the drawing! The crayon is drawing.) | `[surprised] Ooh! Look!` (Ooh! Look…) | `[curious] Can you guess?` (What do you think it is?) | `[warm] Thanks for guessing! Bye-bye!` |
| 4 | `[curious] Look! The crayon's drawing something. Can you guess what?` | `[curious] Mmm. I wonder.` (Mmm… I wonder…) | `[curious] Do you know what it is?` | `[warm] Bye-bye! Next time, the crayon will draw something new!` |
| 5 | `[happy] Hi there! Let's play Guess the Drawing!` (Hello, hello! Guess the drawing!) | `[curious] Hmm. Drawing, drawing.` (Hmm… what's the crayon drawing now?) | `[curious] What did the crayon draw?` (What could the crayon have drawn?) | `[warm] Bye-bye! Let's draw again soon!` |

| Mapp | svar | namn | saga |
|---|---|---|---|
| `bondgarden/ko/` | `A cow!` | `It's a cow!` | `The cow says moo.` |
| `bondgarden/gris/` | `A pig!` | `It's a pig!` | `The pig says oink, oink.` |
| `bondgarden/far/` | `A sheep!` | `It's a sheep!` | `The sheep says baa.` |
| `bondgarden/hast/` | `A horse!` | `It's a horse!` | `The horse says neigh.` |
| `bondgarden/hona/` | `A hen!` | `It's a hen!` | `The hen says cluck, cluck.` |
| `bondgarden/anka/` | `A duck!` | `It's a duck!` | `The duck says quack, quack.` |
| `bondgarden/katt/` | `A cat!` | `It's a cat!` | `The cat says meow.` |
| `bondgarden/hund/` | `A dog!` | `It's a dog!` | `The dog says woof, woof.` |
| `bondgarden/traktor/` | `A tractor!` | `It's a tractor!` | `The tractor goes chug, chug.` |
| `fordon/bil/` | `A car!` | `It's a car!` | `The car goes beep, beep.` |
| `fordon/buss/` | `A bus!` | `It's a bus!` | `The bus drives down the road.` (The bus drives.) |
| `fordon/brandbil/` | `A fire truck!` | `It's a fire truck!` | `The fire truck goes wee-oo, wee-oo.` |
| `fordon/tag/` | `A train!` | `It's a train!` | `The train goes choo-choo.` |
| `fordon/bat/` | `A boat!` | `It's a boat!` | `The boat bobs on the water.` (The boat bobs.) |
| `fordon/flygplan/` | `An airplane!` | `It's an airplane!` | `The airplane flies up high.` (The airplane flies.) |
| `fordon/cykel/` | `A bike!` | `It's a bike!` | `Ding, ding goes the bike bell!` (The bike goes ring, ring.) |
| `lekplatsen/boll/` | `A ball!` | `It's a ball!` | `Bounce, bounce goes the ball!` (The ball bounces.) |
| `lekplatsen/gunga/` | `A swing!` | `It's a swing!` | `Wheee! Back and forth on the swing!` (The swing swings.) |
| `lekplatsen/gungbrada/` | `A seesaw!` | `It's a seesaw!` | `The seesaw goes up and down.` |
| `lekplatsen/hink/` | `A bucket!` | `It's a bucket!` | `Fill the bucket with sand!` (The bucket pours.) |
| `lekplatsen/rutschkana/` | `A slide!` | `It's a slide!` | `Wheee, down the slide!` |
| `lekplatsen/sandlada/` | `A sandbox!` | `It's a sandbox!` | `Let's play in the sand!` (The sand flies up.) |
| `lekplatsen/spade/` | `A shovel!` | `It's a shovel!` | `Dig, dig, dig with the shovel!` (The shovel digs.) |

### Årstider, frukost, frukt och grönsaker, skogen (2026-12-05)

Shanny (`qlnUbSLa6XkXV9pK52QP`, eleven_v4), anpassat efter `engelska-manus.md`. En fil per rad: `<short>/en/svar.m4a` och `<short>/en/saga.m4a`. Svaret taggas `[happy]`. Sagoraden följer lätet och rörelsen som redan finns i Shorten. Ersätter de raka översättningarna som stod i `en:` (t.ex. *The pear is yummy.*). `bokstaver/` får ingen engelsk version: orden valdes efter svenska begynnelsebokstäver.

**Årstider**

| Mapp | svar | saga |
|---|---|---|
| `arstider/snogubbe/` | `[happy] A snowman!` | `[playful] Jump, jump in the snow!` |
| `arstider/pulka/` | `[happy] A sled!` | `[playful] Wheee! Sliding in the snow!` |
| `arstider/blomma/` | `[happy] A flower!` | `[warm] The flower dances in the breeze.` |
| `arstider/fagel/` | `[happy] A bird!` | `[playful] The bird says tweet, tweet.` |
| `arstider/sol/` | `[happy] The sun!` | `[warm] The sun is shining bright!` |
| `arstider/glass/` | `[happy] An ice cream cone!` | `[playful] Yum, yum, yum!` |
| `arstider/apple/` | `[happy] An apple!` | `[playful] Bounce, bounce goes the apple!` |
| `arstider/lov/` | `[happy] A leaf!` | `[warm] The leaf floats down, down, down.` |

**Frukost**

| Mapp | svar | saga |
|---|---|---|
| `frukost/smorgas/` | `[happy] Bread and butter!` | `[playful] With butter on top. Yum!` |
| `frukost/mjolk/` | `[happy] A glass of milk!` | `[warm] Nice cold milk!` |
| `frukost/grot/` | `[happy] A bowl of porridge!` | `[warm] Warm and yummy!` |
| `frukost/kanelbulle/` | `[happy] A cinnamon roll!` | `[playful] Look at the swirl!` |
| `frukost/agg/` | `[happy] An egg!` | `[playful] Wobble, wobble goes the egg!` |

**Frukt och grönsaker**

| Mapp | svar | saga |
|---|---|---|
| `frukt-och-gronsaker/paron/` | `[happy] A pear!` | `[warm] Mmm, a yummy pear!` |
| `frukt-och-gronsaker/paprika/` | `[happy] A bell pepper!` | `[warm] A bright red pepper!` |
| `frukt-och-gronsaker/broccoli/` | `[happy] Broccoli!` | `[playful] It looks like a little tree!` |
| `frukt-och-gronsaker/majs/` | `[happy] Corn on the cob!` | `[playful] Hop, hop goes the corn!` |
| `frukt-och-gronsaker/ananas/` | `[happy] A pineapple!` | `[warm] Mmm, sweet pineapple!` |
| `frukt-och-gronsaker/apelsin/` | `[happy] An orange!` | `[playful] Round and round it rolls!` |
| `frukt-och-gronsaker/artskida/` | `[happy] Peas in a pod!` | `[warm] Little green peas, all in a row.` |
| `frukt-och-gronsaker/banan/` | `[happy] A banana!` | `[warm] Yellow and yummy!` |
| `frukt-och-gronsaker/citron/` | `[happy] A lemon!` | `[playful] Whoa, so sour!` |
| `frukt-och-gronsaker/druvor/` | `[happy] Grapes!` | `[warm] Lots of little grapes!` |
| `frukt-och-gronsaker/gurka/` | `[happy] A cucumber!` | `[warm] Long and green!` |
| `frukt-och-gronsaker/hallon/` | `[happy] A raspberry!` | `[playful] A tiny red berry!` |
| `frukt-och-gronsaker/jordgubbe/` | `[happy] A strawberry!` | `[warm] Sweet and red!` |
| `frukt-och-gronsaker/kiwi/` | `[happy] A kiwi!` | `[warm] So green inside!` |
| `frukt-och-gronsaker/melon/` | `[happy] A watermelon!` | `[warm] A big, juicy slice!` |
| `frukt-och-gronsaker/morot/` | `[happy] A carrot!` | `[playful] Crunchy and orange!` |
| `frukt-och-gronsaker/potatis/` | `[happy] A potato!` | `[warm] Potatoes grow in the ground.` |
| `frukt-och-gronsaker/svamp/` | `[happy] A mushroom!` | `[warm] Mushrooms grow in the forest.` |
| `frukt-och-gronsaker/tomat/` | `[happy] A tomato!` | `[warm] Round and red!` |

**Skogen**

| Mapp | svar | saga |
|---|---|---|
| `skogen/groda/` | `[happy] A frog!` | `[playful] The frog says ribbit.` |
| `skogen/mus/` | `[happy] A mouse!` | `[playful] The mouse says squeak.` |
| `skogen/uggla/` | `[happy] An owl!` | `[playful] The owl says hoot, hoot.` |
| `skogen/bi/` | `[happy] A bee!` | `[playful] Buzz, buzz goes the bee!` |
| `skogen/igelkott/` | `[happy] A hedgehog!` | `[playful] The hedgehog goes sniff, sniff.` |
| `skogen/ekorre/` | `[happy] A squirrel!` | `[playful] Hop, hop goes the squirrel!` |

## Engelska repliker, varmare röst (2026-11-07)

Allt engelskt tal i Gissa görs om med en varmare röst. Ett manus i ett svep (Eleven v3), raderna i den här ordningen; de delas sedan vid pauserna och sätts på plats med whisper:
`roster/en/` intro-1…5, hmm-1…5, vad-kan-det-vara-1…5, hej-da-1…5, `samling/en/` var-ar-kon, dar-ar-kon, och sedan per Short `en/` svar, namn, saga (ko, gris, far, hast, hona, anka, katt, hund, traktor, bil, buss, brandbil, tag, bat, flygplan, cykel, gunga, rutschkana, sandlada, spade, hink, boll, gungbrada).

### Hello (engelska, före introt)

`assets/ljud/roster/en/hello-1…5.m4a`, en per Short (samma nummer som introt). Spelas bara i `?en`; finns filen inte blir det som förut. Shorts med intro-2 och intro-5 (som redan hälsar) får intro-1 när hello finns. Samlingen har ingen hello.
1. `[warmly] Hello!`
2. `[warmly] Hello there!`
3. `[warmly] Hi there!`
4. `[warmly] Hello, little friend!`
5. `[warm] Hi, friends!` (Hi, hello! – dubbelt hej låter svenskt, 2026-12-04)

## Tysk version (Kleine Kreide, 2026-12-13)

Alla tyska repliker står i [`de/rost.txt`](de/rost.txt), en rad per fil: 9 delade, svar och saga för 61 Shorts, 2 för samlingen. Sidorna läser texten därifrån (`?de`), så den ska bara ändras där. Bokstäverna är inte med (orden börjar på andra bokstäver på tyska). Inspelat 2026-12-13: de delade och 34 Shorts (bondgården med samlingen, fordon, lekplatsen, skogen, snögubbe, blomma, glass, löv). Kvar: frukt och grönsaker, frukosten, pulka, fågel, sol, äpple, som väntar på godkännande på svenska. Rösten är Mama (`HSG0fTfxbcVZzohDGXwb`, eleven_v4), tagningarna i `produktion/ljud-original/roster/gissa-teckningen/de/`.

- `roster/<namn>` läggs som `assets/ljud/roster/de/<namn>.m4a`, `<tema>/<ord>/svar` som `<tema>/<ord>/de/svar.m4a`.
- Rendera med `render.mjs <short> --staende --de` (eller `--liggande --de`), undertexter med `srt.mjs`.
- Nivåerna i alla tre språken står i [`ljudniva.json`](ljudniva.json), en rad per ljudfil: `x` = gånger volymen, `fil`/`ss`/`langd` byter eller kortar ljudet, `liv` = samma fil när den loopas. Nya ord behöver en rad för `svar` och `saga`.
- Efter inspelningen: skillen `tysk-ljudkoll`. Lyssna extra på `intro-1` (mal/malt), `agg/svar` (mycket kort), `hmm-1` och `hink/svar` (Eimer).

## Polska (2026-12-13, Mała Kredka)

Samma upplägg som tyskan: replikerna står i [`pl/rost.txt`](pl/rost.txt), ljuden i `assets/ljud/roster/pl/` och `<tema>/<ord>/pl/`, rendera med `render.mjs <short> --liggande --pl`. Inspelat: de 9 delade och temat Maten (5 filmer). Rösten är Julia (`3U1eLgixPqHuRDH10Wyb`, eleven_v4), tagningarna i `produktion/ljud-original/roster/gissa-teckningen/pl/`. Filerna är jämnade till −17 dB i talet, så de behöver ingen rad i `ljudniva.json`. Ny film: lägg till `<tema>/<ord>/svar` och `saga` i `pl/rost.txt`.

Raderna är skrivna efter bilden, inte översatta: den tjocka stapeln är *placuszki* (*naleśniki* är tunna), korv med bröd är *hot dog*. Ingen polsktalande har läst dem.

## Julkalendern (2026-11-11, piloterna lucka 1 och 2)

Luckorna ligger i `produktion/youtube/shorts/jul/`. Kalendern (`jul/lucka.js`) har egna repliker i stället för "Gissa teckningen!" och "Hej då!". Eleven v3, samma inställningar som ovan. Saknas en fil är den tyst i renderingen.

| Fil | Text |
|---|---|
| `assets/ljud/roster/jul/lucka-1.m4a` | `[excited] Idag öppnar vi lucka ett!` |
| `assets/ljud/roster/jul/lucka-2.m4a` | `[excited] Idag öppnar vi lucka två!` |
| `assets/ljud/roster/jul/vi-ses-i-morgon.m4a` | `[warm] Vi ses i morgon!` (delas av lucka 1–23) |
| `jul/01-stjarna/svar.m4a` | `[excited] En stjärna!` |
| `jul/01-stjarna/saga.m4a` | `[warm] Stjärnan blinkar.` |

Lucka 2 (lammet leker tittut) använder tittut-seriens repliker i `assets/ljud/roster/tittut/`, inga nya.

Ljudeffekter som redan finns och används: `swoosh` (in i och ut ur luckan), `ding` (luckan öppnas), `glimt` och `glitter` (stjärnan), `ba` och `ba-fniss` (lammet). Musiken är Gissas bädd, `assets/ljud/musik/abc-bad-lang.m4a`: ingen ny musik.

## Årstiderna (2026-11-28)

Åtta Shorts i `arstider/`, två per årstid. Bilderna är befintliga urklipp i `assets/rekvisita/` (teckningen ritas i bildens egna px med `gissa.ruta()`, så den blir exakt bilden). Alla ljudeffekter finns redan. Malin, Eleven v3, samma inställningar som ovan. Sparas som `svar.m4a` och `saga.m4a` i Shortens mapp.

| Short | `svar.m4a` | `saga.m4a` | Lätet / livet |
|---|---|---|---|
| `arstider/snogubbe` | `[happy] En snögubbe!` | `[playful] Snögubben hoppar i snön.` | `sno-duns` / `hoppa` med snö |
| `arstider/pulka` | `[happy] En pulka!` | `[warm] Pulkan åker i snön.` | `pulka-glid` / `kor` |
| `arstider/blomma` | `[happy] En blomma!` | `[happy] En gul blomma!` (062:s `42-en-gul-blomma`, Sanna 2026-12-05: färgen i stället för "Blomman dansar i vinden.") | `sus` / `gunga` kring foten |
| `arstider/fagel` | `[happy] En fågel!` | `[playful] Fågeln säger pip.` | `fagel-pip` / `flyga`, `vingflax` |
| `arstider/sol` | `[happy] En sol!` | `[warm] Solen lyser.` | `tindra` / `blinka`, `glimt` |
| `arstider/glass` | `[happy] En glass!` | `[playful] Glassen är god.` | `mums` / skuttar ut (`ga`) |
| `arstider/apple` | `[happy] Ett äpple!` | `[warm] Äpplet rullar.` | `apple-studs` / `studsa`, `rull` |
| `arstider/lov` | `[happy] Ett löv!` | `[warm] Lövet faller.` | `prassel-lov` / `falla` |

## Bokstäverna A–E (2026-11-28)

Fem Shorts i `bokstaver/`, toppvalet per bokstav ur `plan-abc-a-e.md`. Efter sagoraden slås bokstaven upp som klistermärke (`gissa.kor({ bokstav: { tecken, ljud } })`, `verktyg/klistermarke.js`) och säger sin bokstav med ABC:s röst (`abc-a-recept-3/a-glad`, `abc-b|c|d-recept-3/x-glad`, `abc-e-recept-3-v2/x-glad`). Malins repliker gjordes via ElevenLabs-API:t (Eleven v3; "En ankunge!" med Multilingual v2, v3 mumlade ordet). Renderas både stående och liggande (16:9).

| Short | `svar.m4a` | `saga.m4a` | Lätet / livet |
|---|---|---|---|
| `bokstaver/ankunge` (A) | `[happy] En ank-unge!` (v4, 2026-12-05; stavat med bindestreck, annars hörs "ankunga") | `[playful] Ankungen säger pip.` | `pip` / `ga`, `smasteg` |
| `bokstaver/badanka` (B) | `[happy] En badanka!` (ny tagning v4, 2026-12-05) | `[playful] Badankan piper.` | `badanka-pip` / `flyta` åt vänster |
| `bokstaver/cykelhjalm` (C) | `[happy] En cykelhjälm!` | `[warm] Hjälmen sitter på huvudet.` | `lampa-klick` / skuttar ut (`ga`) |
| `bokstaver/drake` (D) | `[happy] En drake!` | `[warm] Draken flyger.` | `sus` / `drake` (dansar i vinden och seglar ut; inget D-märke sedan 2026-12-05) |
| `bokstaver/eka` (E) | `[happy] En eka!` | `[warm] Ekan guppar på vattnet.` | `plask` / `flyta`, `vagor` (inget E-märke sedan 2026-12-05) |

## Frukt och grönsaker (2026-11-28)

Fem Shorts i `frukt-och-gronsaker/`, lite svårare gissningar: ordningen leder åt fel håll (päronets kula ser ut som ett äpple, broccolin som ett träd, majsens blad som en blomma). Tecknade helt i kod, inga urklipp. Alla ljudeffekter finns redan (`studs`, `rull`, `hopp-mjuk`). Malin, Eleven v3, samma inställningar som ovan. Sparas som `svar.m4a` och `saga.m4a` i Shortens mapp.

Sagoraderna varierar: smak, färg, en lekfull iakttagelse, en handling (som glassens *"Glassen är god."*), så att inte alla handlar om rörelsen.

| Short | `svar.m4a` | `saga.m4a` | Lätet / livet |
|---|---|---|---|
| `frukt-och-gronsaker/paron` | `[happy] Ett päron!` | `[warm] Päronet är gott.` | `hopp-mjuk` / `ga` |
| `frukt-och-gronsaker/paprika` | `[happy] En paprika!` | `[warm] Paprikan är röd.` | `hopp-mjuk` / hoppar ut (`ga`) |
| `frukt-och-gronsaker/broccoli` | `[happy] En broccoli!` | `[playful] Broccolin ser ut som ett träd.` | `hopp-mjuk` / hoppar ut (`ga`) |
| `frukt-och-gronsaker/majs` | `[happy] En majskolv!` | `[playful] Majskolven hoppar.` | `hopp-mjuk` / hoppar ut (`ga`) |
| `frukt-och-gronsaker/ananas` | `[happy] En ananas!` | `[warm] Ananasen är söt.` | `hopp-mjuk` / hoppar ut (`ga`) |

Engelska (`en/svar.m4a`, `en/saga.m4a`, omskrivet 2026-12-04): `A pear!` / `Mmm, a yummy pear!`, `A bell pepper!` / `A bright red pepper!`, `Broccoli!` / `It looks like a little tree!`, `Corn on the cob!` / `Hop, hop goes the corn!`, `A pineapple!` / `Mmm, sweet pineapple!`

## Hallon, kiwi, morot och gurka (2026-12-02)

Fyra nya ritförhandsvisningar i `frukt-och-gronsaker/`. Bilder och animationer finns. Följande åtta nya repliker saknas; Malin, Eleven v3. Ordningen nedan är inspelningsordningen. Alla delade repliker, musik och `hopp-mjuk` återanvänds.

1. `frukt-och-gronsaker/hallon/svar.m4a`: `[happy] Ett hallon!`
2. `frukt-och-gronsaker/hallon/saga.m4a`: `[warm] Hallonet är rött.`
3. `frukt-och-gronsaker/kiwi/svar.m4a`: `[happy] En kiwi!`
4. `frukt-och-gronsaker/kiwi/saga.m4a`: `[warm] Kiwin är grön inuti.`
5. `frukt-och-gronsaker/morot/svar.m4a`: `[happy] En morot!`
6. `frukt-och-gronsaker/morot/saga.m4a`: `[warm] Moroten är orange.`
7. `frukt-och-gronsaker/gurka/svar.m4a`: `[happy] En gurka!`
8. `frukt-och-gronsaker/gurka/saga.m4a`: `[warm] Gurkan är grön.`

## Gissa ljudet (2026-12-17, mixen gissa-ljudet-liggande, inspelade via API med eleven_v4 samma dag)

Före ritandet: lätet, "Hör du?", lätet igen, "Vem låter så?". Två varianter av varje; Shorten väljer efter mappen. Malin v4, engelska Shanny (`roster/en/`).

| Fil | Text |
|---|---|
| `assets/ljud/roster/hor-du-1.m4a` | `[curious] Hör du?` |
| `assets/ljud/roster/hor-du-2.m4a` | `[curious] Hör du? Vem är det?` |
| `assets/ljud/roster/vem-later-sa-1.m4a` | `[curious] Vem låter så?` |
| `assets/ljud/roster/vem-later-sa-2.m4a` | `[curious] Hmm … vem låter så?` |
| `assets/ljud/roster/en/hor-du-1.m4a` | `[curious] Do you hear that?` |
| `assets/ljud/roster/en/hor-du-2.m4a` | `[curious] Do you hear it? Who is that?` |
| `assets/ljud/roster/en/vem-later-sa-1.m4a` | `[curious] Who makes that sound?` |
| `assets/ljud/roster/en/vem-later-sa-2.m4a` | `[curious] Hmm … who makes that sound?` |
