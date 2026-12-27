# Gissa ljudet v2: ljuden

Gjorda 2026-12-22 med ElevenLabs ljudeffekter (`eleven_text_to_sound_v3`, prompt_influence 0,5–0,8), 133 genereringar. Lyssna i `lyssna.html`. Filerna ligger i `assets/ljud/effekter/gissa-<sak>/`, `-1` är vald och `-2` är reserv. Undantag: flygplanet är ett jetplan i bilden, så där är `-3` (jet) vald och `-4` reserv; `-1` och `-2` är propellerplan. `ljud.json` pekar på de valda.

Valet är gjort på mätning och spektrogram, inte på gehör. Ingen har lyssnat än.

Alla filer: AAC 192k, 48 kHz, högsta short-term −18 LUFS (inom 0,3 LU), toppen högst −3 dBFS. **Över 300 Hz** är andelen av energin som en telefonhögtalare kan spela. **Momentan** är den starkaste stunden (0,4 s): korta ljud (cykeln, bilen, katten) är starkare i stunden än långa, eftersom short-term räknas över 3 s.

| Fil | Längd s | Short-term LUFS | Momentan LUFS | Topp dBFS | Över 300 Hz | Tyngdpunkt Hz | Whisper sv / en |
|---|---|---|---|---|---|---|---|
| ko-1 | 2.27 | -18.0 | -15.1 | -7.6 | 71 % | 643 | Vrömm! / *Mumbling* |
| ko-2 | 2.4 | -18.0 | -14.2 | -6.9 | 72 % | 625 | Gjärn! / *Gunshot* |
| gris-1 | 2.32 | -18.0 | -14.3 | -3.7 | 79 % | 1213 | Tack till elever och personal vid Säkerhetssäkerheten. / *makes noise* |
| gris-2 | 2.08 | -18.0 | -10.7 | -3.9 | 96 % | 1573 | Tack till elever och personal vid Säkerhetssäkerheten! / *sad noises* |
| far-1 | 2.5 | -18.0 | -14.3 | -9.1 | 100 % | 1468 | Baaaa…! / BEEEE… |
| far-2 | 1.49 | -18.0 | -12.4 | -5.4 | 100 % | 1273 | Ja! / Baaaa…! |
| hast-1 | 2.5 | -18.0 | -14.3 | -7.0 | 89 % | 1443 | *Virka* / *Painful Screams* |
| hast-2 | 2.5 | -18.0 | -13.9 | -6.3 | 92 % | 1511 | Följ oss på www.btistudios.com / *Painful Screams* |
| hona-1 | 2.22 | -18.0 | -11.3 | -3.9 | 98 % | 1167 | *Lämmusen* / *crickets* |
| hona-2 | 1.86 | -18.0 | -13.6 | -3.9 | 99 % | 872 | Hahaha! / *laughter* |
| anka-1 | 2.31 | -18.0 | -13.3 | -4.0 | 100 % | 2001 | Ja, ja, ja. / *crickets* |
| anka-2 | 2.5 | -18.0 | -13.0 | -3.9 | 100 % | 1990 | Kvart! Kvart! Kvart! / *crickets* |
| katt-1 | 1.76 | -18.0 | -10.2 | -4.9 | 99 % | 1966 | Määää…! / Meow! |
| katt-2 | 2.26 | -18.0 | -13.4 | -7.9 | 100 % | 1791 | *Märkspläts* / Meow! |
| hund-1 | 1.97 | -18.0 | -13.9 | -4.0 | 100 % | 744 | Ja! Ja! Ja! / Ruff! Ruff! Ruff! |
| hund-2 | 1.22 | -18.0 | -11.7 | -3.9 | 99 % | 706 | Hr! Hr! / *Gunshot* |
| groda-1 | 1.63 | -18.0 | -12.2 | -3.9 | 100 % | 1696 | Tack till elever och personer som hjälpte med videon! / *throwing* |
| groda-2 | 1.92 | -18.0 | -12.9 | -3.9 | 100 % | 1530 | Textning.nu / *pain* |
| mus-1 | 2.07 | -18.0 | -10.9 | -4.2 | 100 % | 4267 | Tack så mycket. / Thank you. |
| mus-2 | 1.79 | -18.0 | -13.5 | -6.7 | 100 % | 4342 | Tack så mycket. / Thank you. |
| bi-1 | 2.23 | -18.0 | -12.5 | -4.0 | 77 % | 959 | Tack till elever och personal vid Värmlands och personal vid Värmlands! / Thank you. |
| bi-2 | 2.5 | -18.0 | -10.7 | -3.8 | 92 % | 487 | Svensktextning.nu / . |
| uggla-1 | 2.41 | -18.0 | -11.7 | -8.9 | 100 % | 605 | Hur, hur, hur, hur! / Oh, oh, oh, oh. |
| uggla-2 | 2.5 | -18.0 | -10.5 | -6.0 | 100 % | 466 | Håhåhåhåh! / Ho, ho, ho, ho, ho, ho, ho. |
| traktor-1 | 2.4 | -18.0 | -15.2 | -4.0 | 58 % | 840 | Tack så mycket. / you |
| traktor-2 | 2.4 | -18.0 | -15.4 | -3.9 | 41 % | 531 | Tack så mycket. / you |
| bil-1 | 1.25 | -18.3 | -12.4 | -3.8 | 100 % | 1372 | Textning.nu / Beep beep! |
| bil-2 | 1.28 | -18.2 | -11.7 | -3.9 | 100 % | 825 | Textning.nu / *music* |
| buss-1 | 2.5 | -18.0 | -14.7 | -4.6 | 94 % | 1023 | Tack så mycket. / Thank you. |
| buss-2 | 2.5 | -18.0 | -15.1 | -6.6 | 88 % | 855 | Textning.nu / *applaudissements* |
| tag-1 | 2.5 | -18.0 | -15.6 | -6.3 | 99 % | 1366 | Textning.nu / Bye. Bye. Bye. |
| tag-2 | 2.5 | -18.0 | -15.0 | -4.0 | 99 % | 1115 | Tack till elever och personer som hjälpte med videon! / Bye. |
| bat-1 | 2.42 | -18.0 | -14.7 | -6.3 | 85 % | 424 | LÄÄÄÄÄ / Wow. |
| bat-2 | 2.5 | -18.0 | -14.7 | -6.3 | 88 % | 470 | Lägg. / Loooo… |
| flygplan-1 | 2.5 | -18.0 | -12.5 | -4.5 | 63 % | 801 | Svensktextning.nu / . |
| flygplan-2 | 2.5 | -18.0 | -11.0 | -4.0 | 42 % | 448 | Tack till elever och personer som hjälpte med videon! / you |
| flygplan-3 | 2.45 | -18.0 | -11.8 | -3.9 | 82 % | 663 | Textning.nu / you |
| flygplan-4 | 2.45 | -18.0 | -13.7 | -5.2 | 70 % | 660 | Textning.nu / you |
| cykel-1 | 1.6 | -18.0 | -9.5 | -3.5 | 100 % | 6029 | Textning.nu / you |
| cykel-2 | 1.21 | -18.0 | -9.9 | -3.6 | 100 % | 4963 | Textning.nu / you |
| buss-kor-1 | 4.0 | -18.0 | -17.4 | -7.5 | 71 % | 900 | Tack! / so |
| buss-kor-2 | 4.0 | -18.0 | -17.3 | -8.6 | 64 % | 822 | Det är en stor delen. / so |

Whisper hittar på text när det inte finns något tal ("Svensktextning.nu", "Tack!"). Därför räknas bara ord som båda språken hör på samma ställe. Ingen vald fil har det: det som hörs är lätena själva ("Meow!", "Ho, ho", "Baaa", "Ruff!") eller påhittad undertext. Ankan-1 och hunden-1 tolkas som "Ja, ja, ja" på svenska men inte på engelska, så lyssna en extra gång på dem.

## Källor och prompter

### Kon (`gissa-ko`)
- Tagning 1: ko-4. Tagning 2: ko-3.
- Bearbetning: klippt, lite mer mellanregister.
- Prompt `ko` (3 s): One real dairy cow lowing once, long, deep and warm, calm and friendly, natural fade at the end. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Grisen (`gissa-gris`)
- Tagning 1: gris2-3. Tagning 2: gris2-1.
- Bearbetning: klippt, basen dämpad.
- Prompt `gris2` (2.5 s): One real pig oinking: three bright, nasal, snorting oinks in a row, rough and wet through the snout, strong mid tones, happy and friendly, no squealing or screaming. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Fåret (`gissa-far`)
- Tagning 1: far-3. Tagning 2: far-2.
- Bearbetning: klippt; tagning 1 darrar på slutet.
- Prompt `far` (3 s): One real adult sheep bleating once, clear long wavering vibrato bleat, friendly. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Hästen (`gissa-hast`)
- Tagning 1: hast-3. Tagning 2: hast-1.
- Bearbetning: klippt.
- Prompt `hast` (3 s): One real horse whinnying once, clear classic neigh starting high and shaking downward, ending in a soft snort. Friendly, not frightened. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Hönan (`gissa-hona`)
- Tagning 1: hona-3. Tagning 2: hona-1.
- Bearbetning: klippt; tagning 1 har ett långt kackel mitt i.
- Prompt `hona` (3 s): One real hen clucking: a few quick short soft clucks followed by one long rising cackle. Friendly farm hen, not a rooster. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Ankan (`gissa-anka`)
- Tagning 1: anka-2. Tagning 2: anka-4.
- Bearbetning: klippt, tre kvack.
- Prompt `anka` (3 s): One real mallard duck quacking three times, bright, nasal, clear separate quacks, each a little softer. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Katten (`gissa-katt`)
- Tagning 1: katt-3. Tagning 2: katt-2.
- Bearbetning: klippt.
- Prompt `katt` (2.5 s): One real adult cat meowing once, clear, sweet and friendly, rising then falling. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Hunden (`gissa-hund`)
- Tagning 1: hund-4. Tagning 2: hund-1.
- Bearbetning: klippt; i tagning 2 är pausen mellan skallen kortad.
- Prompt `hund` (2.5 s): One real friendly medium-size dog barking twice, clear happy woofs with a short pause between, not aggressive, no growling. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Grodan (`gissa-groda`)
- Tagning 1: groda-7. Tagning 2: groda-8.
- Bearbetning: klippt till två kväk.
- Prompt `groda` (3 s): One big green frog croaking twice, slowly: each croak is a short two-part throaty croak, a low part snapping quickly up to a higher rattling part. Wet, guttural, pulsing and rough, unmistakably a frog, not a duck. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Musen (`gissa-mus`)
- **Tagning 4 (vald 2026-12-27, Sanna: *"mouse need new pip sound"*):** tre mjuka tecknade pip ur `mus-pip-5` och `-6`. Byggs av `gor-ljud.py`.
- Tagning 1: mus2-1. Tagning 2: mus-2.
- Bearbetning: sänkt en oktav (originalen låg på 8–10 kHz, för gällt och för svagt i en telefon), pipen satta tätare.
- Prompt `mus2` (2.5 s): A small mouse squeaking softly: three short round little squeaks with pauses between, mid-high pitch like a small rubber squeak, around two to four kilohertz, soft and cute, never ultrasonic or piercing. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.
- Prompt `mus` (2.5 s): One real tiny mouse squeaking: three small, short, soft high squeaks with little pauses. Cute and gentle, not piercing. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Biet (`gissa-bi`)
- Tagning 1: bi2-2. Tagning 2: bi-2.
- Bearbetning: klippt, mer mellanregister.
- Prompt `bi2` (2.5 s): A honey bee buzzing close to the microphone, clear steady buzzing hum of the wings, wobbling up and down in pitch as it flies around a flower, then flies off. Loud and clear with strong mid tones, friendly. Dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.
- Prompt `bi` (3 s): One real bumblebee buzzing past the microphone, warm low buzzing of the wings rising a little and falling away as it flies by. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Ugglan (`gissa-uggla`)
- Tagning 1: uggla-3. Tagning 2: uggla-2.
- Bearbetning: klippt.
- Prompt `uggla` (3 s): One real tawny owl hooting: one hoot, a short pause, then a longer soft wavering hoot. Round, mellow, friendly. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the animal sound.

### Traktorn (`gissa-traktor`)
- **Tagning 3 (vald 2026-12-27, Sanna om 1 och 2: *"both are bad need new sound"*):** en riktig diesel, Diesel tractor 2 (nuncaconoci, freesound 506059, CC0), 2,6 s från 8,0 s, basen dämpad. Byggs av `gor-ljud.py`.
- Tagning 1: traktor-1 + putt-3. Tagning 2: traktor2-3 + putt-6.
- Bearbetning: motorn pulsad i en jämn takt med ett enstaka puttljud på varje slag, eftersom modellen inte gjorde tydliga putt själv.
- Prompt `traktor` (3 s): An old farm tractor with a one-cylinder diesel engine running very slowly, clear separate single putting thumps with audible gaps between, about four per second, friendly and steady. No horn. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.
- Prompt `putt` (0.7 s): One single hollow exhaust pop from an old one-cylinder tractor engine, one short deep thump with a woody knock, then silence. One-shot. Close-up, dry, no music, absolutely no spoken words in any language.
- Prompt `traktor2` (3 s): Vintage hot-bulb tractor engine idling very slowly: single separate hollow exhaust pops, one pop at a time with silence between each pop, slow steady rhythm of about three pops per second. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the engine sound.

### Bilen (`gissa-bil`)
- Tagning 1: bil-1. Tagning 2: bil-2.
- Bearbetning: två tut, pausen lite längre.
- Prompt `bil` (2 s): A small car horn: two short, light, friendly toots in quick succession. No engine, no traffic. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.

### Bussen (`gissa-buss`)
- **Tagning 2 vald 2026-12-27 av Sanna**, i stället för 3.
- **Tagning 3 (vald 2026-12-26 till 2026-12-27, Sanna: *"bättre mer passande ljud för buss"*):** en riktig buss som kommer körande, saktar in, bromsar med ett luftpys och står på tomgång. Samma CC0-inspelningar som bussen i Kritans resa, ingen tuta. Byggs av `produktion/ljud-original/047-buss/gissa-buss-3.py`. 89 % av energin över 300 Hz. Tagning 1 finns kvar i den uppladdade engelska filmen och i `gissa-ljudet-v2.mp4`.
- Tagning 1: buss-motor-1 + buss-tuta-2. Tagning 2: buss-motor-3 + buss-2.
- Bearbetning: motorn varvar upp (tonhöjden stiger), djupt sänkt tuta ovanpå: 1 = kort + lång, 2 = en lång.
- Prompt `buss-motor` (3 s): A big heavy city bus pulls away from the bus stop: strong diesel engine revs up from idle, deep growling and rising in pitch, then shifts gear. Loud and clear engine with rattling mid tones. No horn, no door, no brakes. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.
- Prompt `buss-tuta` (2.5 s): Big bus horn, one short blast followed by one long blast, deep warm air horn chord, friendly, powerful. No engine. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.
- Prompt `buss` (3.5 s): A big city bus pulling away: first a deep, long, low two-note bus horn, then the heavy diesel engine revs up with a deep rumbling growl as the bus drives off. Close, dry, isolated vehicle recording, friendly, no traffic, no music, absolutely no spoken words in any language, only the vehicle sound.

### Tåget (`gissa-tag`)
- **Tagning 8 (vald 2026-12-27, Sanna om 1 och 2: *"both are bad need new"*, sedan *"need horn for train"*):** åtta ångpuffar i jämn takt ur single steam train chuff (birdOfTheNorth, freesound 623817, CC0) och ett tut, kort och långt, ur `bat-tut-1` 1,7 gånger ljusare. Byggs av `gor-ljud.py`.
- Tagning 1: tuff-3 + tag-4. Tagning 2: tuff-6 + tag-2.
- Bearbetning: enstaka ångpuffar satta i takt, mjuk vissla från 1,0 s.
- Prompt `tuff` (0.7 s): One single short puff of steam from a steam locomotive chimney, one soft breathy burst with a quick start and fast decay, then silence. One-shot. Close-up, dry, no music, absolutely no spoken words in any language.
- Prompt `tag` (3 s): An old steam locomotive: rhythmic puffing steam chuffs, four clear chuffs, together with a soft warm steam whistle blowing on top. Friendly, not shrill. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.

### Båten (`gissa-bat`)
- Tagning 1: bat-1. Tagning 2: bat-4.
- Bearbetning: klippt, lite mer mellanregister.
- Prompt `bat` (3 s): A large ship's horn, one single very low, long, soft blast, smooth and round with a gentle fade out. No engine, no birds, no waves. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.

### Flygplanet (`gissa-flygplan`)
- **Tagning 2 vald 2026-12-27 av Sanna** (före det 3, jet).
- Tagning 1: flygplan-2. Tagning 2: flygplan2-2.
- Bearbetning: klippt runt förbiflygningen, basen dämpad och mellanregistret lyft.
- Prompt `flygplan` (3.5 s): A small propeller airplane flying past overhead: droning propeller engine coming closer, passing, and falling in pitch as it goes away. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the vehicle sound.
- Prompt `flygplan2` (3 s): A small single-engine propeller airplane flies past low: loud buzzing, rasping propeller drone with strong mid tones, swelling as it gets closer, then dropping clearly in pitch as it passes and flies away. Clean isolated recording, no wind, no music, absolutely no spoken words in any language, only the vehicle sound.

### Cykeln (`gissa-cykel`)
- Tagning 1: cykel2-3. Tagning 2: cykel2-2.
- Bearbetning: klippt, diskanten över 5 kHz dämpad.
- Prompt `cykel2` (2.5 s): An old-fashioned round metal bicycle bell, thumb lever pressed twice: two warm ringing trills, mellow mid-pitched metal tone with a long ring out, not sharp. Close-up, dry, clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the bell sound.

### Bussen kör (slinga 4 s) (`gissa-buss-kor`)
- Tagning 1: buss-kor-1. Tagning 2: buss-kor-2.
- Bearbetning: slutet övertonat in i början så att den går runt.
- Prompt `buss-kor` (4 s, loop): Steady soft low diesel engine hum of a city bus driving at constant speed, heard from outside, smooth even rumble, seamless loop, no horn, no brakes, no traffic, no music, absolutely no spoken words in any language.

### Flygplanet, jet (`gissa-flygplan-3` och `-4`)
- Tagning 3: flygplan3-4 (vald). Tagning 4: flygplan3-3.
- Bearbetning: 2,45 s runt förbiflygningen, lång in- och uttoning, basen dämpad och mellanregistret lyft.
- Prompt `flygplan3` (4 s): A passenger jet airplane passing by at a comfortable distance: one smooth, soft, airy rushing whoosh that gently swells, passes and falls away with a slight drop in pitch. Turbine jet air, steady and friendly, no propeller, no buzzing, no rattling, not harsh, no sonic boom. Clean isolated recording, silent background, no music, absolutely no spoken words in any language, only the aircraft sound.

### Ormen, flodhästen, valrossen (`gissa-orm`, `gissa-flodhast`, `gissa-valross`), 2026-12-23
- Till resa-mixen. En tagning var, original i `produktion/ljud-original/effekter/resa-mix/`. Klippta i kanterna, annars orörda.
- Prompterna: `../gissa-ljudet-savannen/ljud.md` (nr 6 och 7) och `../resa-mix/nya-gissa.md`.

## Röst
- `rost/tag-saga.m4a`: Malin, eleven_v4, *"[playful] Tåget säger tuff tuff."*, 2,15 s, −18,0 LUFS (de andra fordonens repliker ligger på −15,7 till −20,1). Första av tre tagningar, whisper hör rätt ord. Ligger inte i `shorts/gissa/fordon/tag/`, eftersom andra filmer läser den mappen.
