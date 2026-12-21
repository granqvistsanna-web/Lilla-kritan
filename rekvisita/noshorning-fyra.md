# Noshörningen (fyra ben, i profil)

En gullig savannoshörning från sidan, vänd åt vänster och stående. Kroppen är en stor, mjukt rundad form i varmt ljusgrått. Huvudet är i profil och har två mjuka, krämvita horn på nosen, ett stort fram och ett litet bakom, med runda toppar och inget vasst. Två små runda öron sticker upp bakom huvudet. De två närmre benen är tjocka, raka klistermärken med egen vit kant som ligger framför kroppen. De två bortre benen är mörkare och ligger bakom kroppen. Svansen är tunn, hänger ner från bakdelen och har en liten mörk tofs. Ögat (ett syns), en svag kind och munnen görs i kod, och bilden har inget målat ansikte. Fyllningen är platt med svagt kritkorn, och kritkonturen är tunn och lite mörkare än fyllningen.

**I Kritans resa:** ett av savanndjuren som syns genom bussens fönster ([`format/kritans-resa.md`](../format/kritans-resa.md)). Djuret följer receptet [`format/djurdocka-profil.md`](../format/djurdocka-profil.md). Förlagan är Sannas egen bild `noshorning-forlaga-2.jpg` (21/12). Den första förlagan, `noshorning-forlaga.png` från fframes-scenen, ersattes av den. Sanna 2026-12-21: helt från sidan med huvudet i profil, de närmre benen framför kroppen med egen vit kant, de bortre mörkare bakom, och *"use legs from flow"*, alltså målade ben från arket och inga kodben. Dockan med det nya arket: *"nice"*. Riggen godkänd 2026-12-21: *"Godkänt"*.

**Riggen (`assets/rekvisita/noshorning-fyra/`):** samma skript som lejonet, `python3 verktyg/djur_rund.py assets/rekvisita/noshorning-fyra noshorning`. Det läser `rund-spec.json` och skriver `cut/noshorning-*.png`, `noshorning-rigg.json` och `prov.jpg`. Dockarket har nio bitar, och alla används: kroppen, huvudet med hornen, två öron, fyra målade ben (två ljusa, två mörka) och svansen. Skriptet ändrades inte, eftersom nycklarna som behövdes redan fanns. Nycklarna i `rund-spec.json`:

| Mått | Värde |
| --- | --- |
| Bitarna | `bitar`: väljs efter plats på arket (andel av bredd och höjd), eftersom svansen är lika liten som öronen och "de två minsta" annars blir fel |
| Kroppen | `kropp_hojd` 1,0, mått i R = halva kroppens höjd; `hoger` 2,15 ger plats åt svansen |
| Huvudets höjd / mitt | 0,88 av kroppens höjd / (−1,9, 0,15) R, vridpunkt (`nacke`) (0,8, 0,8) |
| Öron | bakom huvudet med skaftet dolt: (0,58, 0,30) 20° och (0,76, 0,21) −2°, 0,45 av huvudet (skaftet inräknat) |
| Öga | ett, (0,55, 0,50), r 0,04 |
| Kind | (0,58, 0,67), r 0,06, `#EE8C95` |
| Mun | (0,30, 0,84), bredd 0,13 |
| Ben (målade) | `"sort": "bild"`, `ordning` [2, 0, 3, 1] (ben-1 bak bortre = mörkt, ben-2 bak närmre = ljust, ben-3 fram bortre = mörkt, ben-4 fram närmre = ljust), `inne` 0,8 (den runda toppen syns på kroppen), platser −1,05, −0,72 (fram) och 0,55, 0,95 (bak) R |
| Benen framför | `ben_fram`: de närmre benen ligger framför kroppen |
| Svans | `ark`: roten i (1,45, −0,5) R, `vrid` 0 (svansen ligger redan snett på arket), `skala` 0,55, `tjock` 1,3 |
| Vit kant | 7 px (`kant`) |
| Skugga | `skugga` [oskärpa 7, dx 3, dy 6, styrka 0,35]: varje del skuggar det som ligger bakom |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, mörkare), kropp, ben-2, ben-4 (närmre ben framför kroppen), ora-1, ora-2 och huvud. Skuggan ritas av riggtestet (`verktyg/djur_rund_riggtest.py`), så en scen som använder noshörningen måste rita den på samma sätt. Riggtest: `bash verktyg/rendera-plats.sh python3 verktyg/djur_rund_riggtest.py assets/rekvisita/noshorning-fyra noshorning riggtest.mp4` (ett djur, 13 s). Godkänt test: `riggtest.mp4`. Jämförelse med förlagan: `jamforelse.jpg`. Första försöket (den gamla förlagan, huvudet med halsstump bortmålad, kodben) ligger i `original/gammal/`.

**Bild (2026-12-21, Google Flow, Nano Banana 2.1, 0 krediter, projekt kritans-resa-savann):** dockarket är variant 1 av 2 (`original/scene-48-v1…v2.jpeg`, redan 2752 px). I variant 2 hade de fyra benen olika form. Referens: bara `noshorning-forlaga-2.jpg`. Prompten nedan är exakt den som användes, receptets delar-prompt ifylld för noshörningen.

```delar
Character parts sheet for the same cartoon rhino puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat warm grey colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top left, large: the body alone, seen from the side, complete and whole also where the head and legs cover it in the reference, a soft rounded shape, long and fairly low, smooth outline all the way around, NO head, NO legs, NO tail. 2) top right: the head alone in profile facing left, with its two soft rounded cream horns on the snout (a big one in front, a small one behind), blunt round tips, nothing sharp, complete and closed all the way around, NO neck, NO ears, NO eyes, NO mouth, NO cheeks, NO nostrils. 3) and 4) two small rounded grey ears with a darker inner part, each with a long plain grey stalk at the base for attaching. 5) to 8) bottom row: four separate legs seen from the side, all exactly the same shape and size, thick and straight with a rounded top and a soft rounded foot with small toe lines; two of them slightly darker. 9) the tail alone: a long thin grey tail with a small dark tuft at the tip, with a plain stalk at the base. Same crayon style and colors as the reference.
```

Används i: Kritans resa (savannen).
