# Vita räven (i profil, målade ben)

En knubbig fjällräv gjord som en klistermärkesdocka sedd helt från sidan, vänd åt vänster. Hela räven är svagt blågrå. Det stora runda huvudet har en kort mjuk nos med svart nosspets, två små rundade öron med mörkare insida och mjuk vågig päls bak på kinden. Kroppen är kort och rund. De fyra benen är korta med en rund fot och små tålinjer; bakbenen har lår. De två närmre ligger framför kroppen med egen vit kant, och de två bortre är mörkare och ligger bakom. Svansen är stor, yvig och molnformad med en mjuk spets och pekar snett uppåt. Ögat, kinden och munnen görs i kod, så dockarket har inget ansikte.

**I Kritans resa:** djuret vid stopp 2 i 106 Bussen till isen ([`avsnitt/106-bussen-till-isen/manus.md`](../avsnitt/106-bussen-till-isen/manus.md)): svansen sticker upp bakom en snödriva först, sedan kliver räven fram, hoppar högt och dyker med nosen före ner i drivan, tittar fram med snö på nosen och nickar. Djuret följer receptet [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Kontrast:** räven kallas vit men är blågrå, så att den skiljer sig från den gräddvita isbjörnen och syns mot snön. Provet på snö och med svansen ensam bakom en driva: `sno-prov.jpg`.

**Sannas val 2026-12-22:** förlaga A av två (*"Förlaga A"*, `rav-forlaga.jpeg` = `rav-forlaga-a.jpeg` = `original/scene-02-v1.jpeg`). Förlaga B var mörkare, med ljus haka och svanstipp. En första omgång (`original/scene-01-v1…v2.jpeg`) visades inte: rävarna hade lång nos och utsträckt kropp som en varg och var nästan lika ljusa som kanten. Riggen (`prov.jpg`) godkänd samma dag: *"Godkänd"*.

**Riggen (`assets/rekvisita/rav-vit-fyra/`):** `python3 verktyg/djur_rund.py assets/rekvisita/rav-vit-fyra rav` läser `rund-spec.json` och skriver `cut/rav-*.png`, `rav-rigg.json` och `prov.jpg`. Arket har nio bitar, som väljs efter plats (`bitar`): kropp, huvud, två öron med skaft, tre lika ben, ett ben med lår och svansen med rot.

| Mått | Värde |
| --- | --- |
| Kroppen | från arket, `kropp_hojd` 1,0, `kropp_bredd` 1,05, mått i R = halva kroppens höjd |
| Huvudets höjd / mitt | 1,04 av kroppens höjd / (−1,9, −0,59) R, vridpunkt (0,8, 0,75) i huvudets ruta |
| Öron | bakom huvudet med vit kant, `rot` [0,5, 0,7]; (0,42, 0,07) +6° och (0,74, 0,11) −14°, 0,42 av huvudet (hela biten med skaft) |
| Öga | (0,36, 0,47), r 0,039, `oga_hojd` 1,3 |
| Kind | (0,46, 0,68), r 0,065, `#EE8C95` |
| Mun | (0,20, 0,79), bredd 0,12; `mun_stil`: `#4F5F6E`, 5 px, djup 0,04 och lyft 0,03 av huvudets höjd |
| Ben (målade) | `sort` bild, `ordning` [3, 3, 0, 0]: båda bakbenen är benet med lår, båda frambenen det raka; bortre benen mörkare per färgkanal (`mork` [0,7, 0,755, 0,79]) så att de förblir blågrå; platser −1,0, −0,5 (fram) och 0,45, 0,98 (bak) R; `ben_fram`; `inne` 0,8, 0,95 (bak) och 0,6 (fram) R, `langd` 0,71 R |
| Svans | `ark`: roten (0,8, −0,15) R inne i kroppen, +22°, 2,7 R bred bit med rot |
| Vit kant | 7 px (`kant`) |
| Skugga | `skugga` [7, 3, 6, 0,35] |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, mörkare och lite högre), kropp, ben-2, ben-4, ora-1, ora-2, huvud. **En scen som ritar räven måste rita ögat med `oga_hojd` och munnen med `mun_stil`** som `verktyg/djur_rund_riggtest.py`, annars blir munnen lejonets bruna båge.

**Svansen ensam:** `cut/rav-svans.png` är hel ända ner till roten, så den kan sticka upp bakom drivan utan resten av räven. Vrid den kring sin vridpunkt i `rav-rigg.json`; +50° till ställer den nästan rakt upp (`sno-prov.jpg`). Roten ska döljas av drivan.

**Ny nyckel i `verktyg/djur_rund.py`:** `ren_kant` (true) tar bort svarta prickar i vecken på svansen och kindpälsen, där halvgenomskinliga kantpixlar blandades med en svart, tom duk. Utan nyckeln blir allt som förut (lejonets `prov.jpg` byte för byte detsamma).

**Riggtest:** `bash verktyg/rendera-plats.sh python3 verktyg/djur_rund_riggtest.py assets/rekvisita/rav-vit-fyra rav assets/rekvisita/rav-vit-fyra/riggtest.mp4` (13 s): vila med blick och blinkning, gång med diagonala benpar, ätande och ett litet hopp. Godkänt av Sanna 2026-12-22: *"Godkänt"*. Hoppet och dyket ner i drivan ingår inte i testet, de byggs i scenen. Jämförelse med förlagan: `jamforelse.jpg`.

**Bilder (2026-12-22, Google Flow, Nano Banana 2.1, 0 krediter, lokal mapp kritans-resa-isen-rav):**

Förlagan, variant 1 av 2 (`original/scene-02-v1…v2.jpeg`). Referens: bara `flodhast-fyra/flodhast-forlaga-2.jpg` (stilen).

```prompt
Cute cartoon baby arctic fox for small children, seen exactly from the side, facing left, standing still, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head is big and round like a ball, with fluffy round fur at the back of the cheek, a very short small soft snout with a small black nose tip, and two small rounded ears on top; it is in profile and has no eyes, no mouth and no cheeks. The body is one short, chubby, round, compact shape, only a little longer than the head. The two near legs are separate stickers laid on top of the body, each with its own white rim; the two far legs are a little darker, also with a white rim, and sit behind the body. A huge bushy fluffy fox tail, thick and round like a big soft cloud with a softly pointed tip, as large as the body, is its own sticker, attached at the back on the right and curving upwards, fully visible. Four short straight stubby legs, all the same simple shape, with a soft rounded foot and small toe lines. Soft wax crayon texture, flat light dusty blue-grey color, clearly blue and clearly darker than the white sticker rim, thin darker blue-grey crayon outline, simple big shapes, no small details, plain solid light orange background, the whole animal in frame with space around it, nothing else in the picture. Use the reference only for the sticker and crayon style, not for the animal's shape or color.
```

Dockarket, variant 2 av 2 i 2K (`original/scene-03-v2.jpeg` = `dockark.jpeg`). Variant 1 hade fyra olika ben och en knöl på kroppen. Referens: bara `rav-forlaga.jpeg`.

```delar
Character parts sheet for the same cartoon arctic fox puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat light dusty blue-grey color, thin darker blue-grey crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top left, large: the body alone, seen from the side, complete and whole also where the head and legs cover it in the reference, a short chubby soft rounded shape, smooth outline all the way around, NO head, NO legs, NO tail. 2) top right, large: the head alone in profile facing left, big and round with a very short soft snout, a small black nose tip and soft scalloped fur at the back of the cheek, complete and closed all the way around, smooth round top of the head, NO neck, NO ears, NO eyes, NO mouth, NO cheeks. 3) and 4) top middle: two small rounded blue-grey ears with a darker inner part, each with a long plain blue-grey stalk at the base for attaching. 5) to 8) bottom row, left: four separate legs seen from the side, all exactly the same shape and size, short, stubby and straight with a rounded top and a soft rounded foot pointing left with small toe lines, all the same color. 9) bottom right, large: the tail alone, a huge bushy fluffy fox tail lying horizontally, with a narrow plain rounded root at the left end for attaching, thick and round like a soft cloud with a few big soft scallops, and a softly pointed tip at the right end, one even color. Same crayon style and colors as the reference.
```

Används i: 106 Bussen till isen (Kritans resa).
