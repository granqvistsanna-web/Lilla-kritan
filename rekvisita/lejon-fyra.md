# Lejonet (fyra ben, mjuk rektangel)

Ett gulligt savannlejon på fyra korta, raka ben, sett från sidan och vänt åt vänster. Kroppen är en mjukt rundad rektangel, lång och ganska låg, varmt gyllengul. Det stora huvudet med rund orange man sitter framme till vänster, vänt mot oss, och ligger framför kroppen. Ansiktet är gyllene med en gräddvit mule och en liten mörkbrun nos. Två små runda öron sitter inne i manen. Svansen hänger ner från bakdelen och har en brun tofs. Ben, ögon, kinder och mun görs i kod, och bilden har inga målade ögon, kinder eller mun. Fyllningen är platt med kritkorn, kritkanten är svag och klistermärkeskanten tunn och vit.

**I Kritans resa:** ett av savanndjuren som syns genom bussens fönster ([`format/kritans-resa.md`](../format/kritans-resa.md)). Förlagan är Sannas eget Flow-lejon (`lejon-forlaga.jpg`). Sanna 2026-12-21: huvudet separat och mer framåtvänt, benen egna bitar med en linje där de möter kroppen, inget målat ansikte, och kroppen ingen boll utan en mjuk rektangel som djurets egen kropp. Klotkroppen från kons recept avvisades för savanndjuren. Efter riggtestet ville hon ha kodben (*"consider drawing legs with code"*), lite kortare ben, tjockare bakben flyttade lite åt vänster, mindre öron, lite vinklade och inne i manen med mjuk nederkant, svansen hängande så att den inte sticker ut, tunnare vit kant och lite skugga mellan lagren. Riggen godkänd 2026-12-21: *"Approved"*.

**Riggen (`assets/rekvisita/lejon-fyra/`):** samma skript som kon, `python3 verktyg/djur_rund.py assets/rekvisita/lejon-fyra lejon`. Det läser `rund-spec.json` och skriver `cut/lejon-*.png`, `lejon-rigg.json` och `prov.jpg`. Dockarket har nio bitar men använder bara sju: kroppen, huvudet med manen, två öron och svansen. De fyra målade benen på arket används inte (de hade olika former). Nytt jämfört med kon, allt i `rund-spec.json`:

| Mått | Värde |
| --- | --- |
| Kroppen | mjuk rektangel, `kropp_hojd` 1,0, mått i R = halva kroppens höjd |
| Huvudets höjd / mitt | 1,3 av kroppens höjd / (−1,75, −0,75) R |
| Öron | `oron_fram`: framför huvudet i manen, skaftet bortklippt, ingen vit kant, nederkanten tonas ut; (0,25, 0,24) och (0,75, 0,24), ±32°, 0,13 av huvudet |
| Ögon | (0,39, 0,47) och (0,60, 0,47), r 0,034 |
| Kinder | (0,27, 0,60) och (0,72, 0,60), r 0,055, `#EE8C95` |
| Mun | (0,49, 0,71), bredd 0,09 |
| Ben (kod) | `tass`: rund tass framåt med två tålinjer, `#ECB347` och linje `#B5832F`; 0,8 R långa, 0,5 R breda, bakbenen ×1,2 (`bak`); platser −1,22, −0,86 (fram) och 0,62, 0,98 (bak) R |
| Svans | `ark`: målad från arket, roten i (1,4, −0,4) R, −38°, 1,7 R lång, 1,6 gånger tjockare |
| Vit kant | 7 px (`kant`), ingen vit kant där benen går in under kroppen |
| Skugga | `skugga` [oskärpa 7, dx 3, dy 6, styrka 0,35]: varje del skuggar det som ligger bakom |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, mörkare och lite högre), ben-2, ben-4, kropp, huvud, ora-1 och ora-2. `lejon-rigg.json` har samma form som kons och dessutom `skugga`. Skuggan ritas av riggtestet (`verktyg/djur_rund_riggtest.py`), så en scen som använder lejonet måste rita den på samma sätt. Riggtest: `python3 verktyg/djur_rund_riggtest.py assets/rekvisita/lejon-fyra lejon ut.mp4` (ett djur, 13 s): huvudet lutar och blicken glider, blinkning, gång med diagonala benpar, ätande och ett litet hopp. Godkänt test: `riggtest.mp4`, jämförelse med förlagan: `jamforelse.jpg`.

**Bild (2026-12-21, Google Flow, Nano Banana 2.1, 0 krediter, projekt kritans-resa-savann):** dockarket är variant 2 av 2 (`original/scene-32-v1…v2.jpeg`). Variant 1 hade huvudet från sidan. Referens: bara `lejon-forlaga.jpg`. Prompten nedan är exakt den som användes.

```delar
Character parts sheet for a cute cartoon lion puppet, exactly the same crayon style, colors and line as the reference lion: soft wax crayon texture, warm golden-yellow body, orange mane, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top left, large: the lion's body alone, seen from the side, shaped like a soft rounded rectangle, long and fairly low like the reference lion's body (about twice as long as it is tall), all corners softly rounded, smooth outline all the way around, NO head, NO mane, NO legs, NO tail, nothing sticking out. 2) top right: the head alone with its round orange mane all around, seen from the front, golden face, a cream muzzle and a small dark brown nose, NO ears, NO eyes, NO mouth, NO cheeks. 3) and 4) two small round golden lion ears with a lighter inner part, each with a long plain golden stalk at the base for attaching. 5) to 8) bottom row: four separate lion legs, each a straight golden leg with a rounded top and a soft round paw with small toe lines, two of them slightly darker. 9) the tail alone: a long thin golden tail with a brown tuft at the tip and a plain stalk at the base. Same crayon style and colors as the reference.
```

Används i: Kritans resa (savannen).
