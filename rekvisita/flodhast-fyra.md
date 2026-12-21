# Flodhästen (i profil, målade ben)

En gullig savannflodhäst gjord som en klistermärkesdocka sedd helt från sidan, vänd åt vänster. Kroppen är stor, mjukt rundad och tung, i ljust lilagrått. Det stora huvudet sitter lågt framme till vänster, framför kroppen, i profil med en stor rund nos och ett mindre, högre bakhuvud. Två små rundade öron med mörkare insida sitter på bakhuvudet. Fyra korta, tjocka, raka ben har en rund fot och små tålinjer. De två närmre ligger framför kroppen med egen vit kant, och de två bortre är mörkare och ligger bakom. En tunn svans med en liten mörk tofs hänger ner bakåt. Ögat, kinden och munnen görs i kod, och näsborrarna och ögonbrynet målas in i huvudbiten av skriptet, så dockarket har inget ansikte. Fyllningen är platt med kritkorn, kritkonturen svag och grålila och klistermärkeskanten tunn och vit.

**I Kritans resa:** ett av savanndjuren som syns genom bussens fönster ([`format/kritans-resa.md`](../format/kritans-resa.md)). Djuret följer receptet [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Sannas val 2026-12-21:** förlagan är en ny Flow-bild i profilstilen, variant B med tunn svans och tofs (*"B, tail with tuft"*, `flodhast-forlaga-2.jpg` = `flodhast-forlaga-2b.jpg`). Variant A hade en kort spetsig svans. Innan dess hade hon bett om putsad mun, näsborrar och ögon (*"polish mouth nostrils and eyes"*) som i den gamla förlagan (`flodhast-forlaga.png`): höga ovala ögon med ett litet bryn, två ovala näsborrar fram på nosen och ett långt leende som stiger mot kinden och slutar i en liten "‿". Det ansiktet behölls. Den första riggen (ark med huvudet framifrån, sedan i profil efter Sannas egen dockbild `flodhast-sanna-docka.jpg`) ligger i `original/gammal/`.

**Riggen (`assets/rekvisita/flodhast-fyra/`):** `python3 verktyg/djur_rund.py assets/rekvisita/flodhast-fyra flodhast` läser `rund-spec.json` och skriver `cut/flodhast-*.png`, `flodhast-rigg.json` och `prov.jpg`. Arket har nio bitar. Öronen och svansen är ungefär lika stora, så bitarna väljs efter plats på arket (`bitar`) och inte efter storlek. Alla nio används.

| Mått | Värde |
| --- | --- |
| Kroppen | från arket, `kropp_hojd` 1,0, mått i R = halva kroppens höjd |
| Huvudets höjd / mitt | 1,0 av kroppens höjd / (−1,85, 0,12) R, vridpunkt (0,8, 0,75) i huvudets ruta |
| Öron | bakom huvudet med vit kant, fästet vid skålens nederkant (`rot` [0,5, 0,45]) så att skaftet göms bakom huvudet; (0,57, 0,11) +8° och (0,84, 0,17) −8°, 0,46 av huvudet (hela biten med skaft) |
| Öga | (0,64, 0,30), r 0,036, `oga_hojd` 1,35 (högt ovalt) |
| Kind | (0,72, 0,50), r 0,08, `#EE8C95` |
| Näsborrar (`malat`) | (0,09, 0,40) och (0,32, 0,47), rx 0,03, ry 0,033–0,035, `#6B5866`, målade i huvudbiten |
| Ögonbryn (`malat`) | (0,66, 0,19), bredd 0,07, 18°, båge 0,1, 4,5 px |
| Mun | mitt (0,42, 0,74), bredd 0,42; `mun_stil`: `#6B5866`, 6 px, djup 0,16 och lyft 0,21 av huvudets höjd (högra änden högre), `hak` 0,08 (liten "‿" i högra änden) |
| Ben (målade) | `sort` bild, fyra lika ben från arket, `ordning` [0, 3, 2, 1], bortre ×0,86 mörkare; platser −0,95, −0,52 (fram) och 0,55, 0,98 (bak) R; `ben_fram`: närmre benen framför kroppen; `inne` 0,75 R upp på kroppen, `langd` 0,5 R under kroppen |
| Svans | `ark`: roten (1,25, −0,35) R inne i kroppen, +8° (hänger snett ner bakåt som på arket), 0,62 R bred bit, 1,3 gånger tjockare |
| Vit kant | 7 px (`kant`) |
| Skugga | `skugga` [7, 3, 6, 0,35] |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, mörkare och lite högre), kropp, ben-2, ben-4, ora-1, ora-2, huvud. Öronen ligger bakom huvudet (inte framför som i receptets lista), så att skaftet göms och huvudets vita kant går över öronens rot, som i förlagan. `flodhast-rigg.json` har samma form som lejonets och dessutom `oga_hojd` och `mun_stil` (i px). **En scen som ritar flodhästen måste rita ögat högre (`oga_hojd`) och munnen med `mun_stil`** (färg, tjocklek, djup, lyft och bågen i änden) som `verktyg/djur_rund_riggtest.py` gör. Annars blir munnen lejonets korta bruna båge. Näsborrarna och brynet sitter redan i `cut/flodhast-huvud.png`.

Riggtest: `bash verktyg/rendera-plats.sh python3 verktyg/djur_rund_riggtest.py assets/rekvisita/flodhast-fyra flodhast riggtest.mp4` (13 s): huvudet lutar och blicken glider, blinkning, gång med diagonala benpar, ätande och ett litet hopp. Godkänt test (Sanna 2026-12-21: *"Approved"*): `riggtest.mp4`, jämförelse med förlagan: `jamforelse.jpg`.

**Nya nycklar i `verktyg/djur_rund.py` (flodhästen 21/12, standardbeteendet orört, lejonets `prov.jpg` byte för byte detsamma):** `malat` {`farg`, `tjock`, `naborrar` [[fx, fy, rx, ry]], `bryn` [[fx, fy, bredd, grader, båge]]} målas in i huvudbiten; `oga_hojd`; `mun_stil` {`farg`, `tjock`, `djup`, `lyft`, `hak`}, som också läses av `verktyg/djur_rund_riggtest.py`.

**Bilder (2026-12-21, Google Flow, Nano Banana 2.1, 0 krediter, projekt kritans-resa-savann):**

Förlagan, variant 2 av 2 (`original/scene-51-v1…v2.jpeg`). Referenser: `noshorning-fyra/noshorning-forlaga-2.jpg` (bild 1, stilen) och `flodhast-forlaga.jpg` (bild 2, färgen; som PNG gick bilagan inte att fästa i Flow). Prompten är receptets, ifylld:

```prompt
Cute cartoon hippo for small children, seen exactly from the side, facing left, standing still, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head with a big wide rounded snout in front and two small round ears on top is in profile and has no eyes, no mouth and no cheeks. The body is one big soft rounded shape like the animal's own body, heavy and long. The two near legs are separate stickers laid on top of the body, each with its own white rim; the two far legs are a little darker and sit behind the body. A short small pointed tail hangs down at the back. Straight simple short thick legs with a soft rounded foot and small toe lines. Soft wax crayon texture, flat soft lilac-grey colors like image 2, thin slightly darker crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as image 1.
```

Dockarket, variant 1 av 2 (`original/scene-52-v1…v2.jpeg`), hämtat i 2K (`original/scene-52-v1-2k.jpeg` = `dockark.jpeg`). Variant 2 hade två större ben. Referens: bara `flodhast-forlaga-2.jpg`.

```delar
Character parts sheet for the same cartoon hippo puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat soft lilac-grey colors, thin darker crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top left, large: the body alone, seen from the side, complete and whole also where the head and legs cover it in the reference, a soft rounded shape, long and heavy, smooth outline all the way around, NO head, NO legs, NO tail. 2) top right: the head alone in profile facing left, with its big wide rounded snout in front, complete and closed all the way around, NO neck, NO ears, NO eyes, NO mouth, NO cheeks, NO nostrils. 3) and 4) two small rounded lilac-grey ears with a darker inner part, each with a long plain lilac-grey stalk at the base for attaching. 5) to 8) bottom row: four separate legs seen from the side, all exactly the same shape and size, short, thick and straight with a rounded top and a soft rounded foot with small toe lines; two of them slightly darker. 9) the tail alone: a thin lilac-grey tail with a small dark tuft at the tip, with a plain stalk at the base. Same crayon style and colors as the reference.
```

Används i: Kritans resa (savannen).
