# Zebran (i profil, målade ben)

En gullig savannzebra gjord som en klistermärkesdocka sedd helt från sidan, vänd åt vänster. Kroppen är en stor, mjukt rundad form i gräddvitt med tjocka svarta kritränder som går runt den. Huvudet hör ihop med halsen och sitter framme till vänster, framför kroppen, i profil med en ljust gråbeige mule och några svarta ränder i ansiktet och på halsen. Längs halsens ovansida står en kort upprätt svart man. Två små rundade gräddvita öron med ljusgrå insida sitter bakom huvudet och sticker upp framför manen. Fyra raka ben har två svarta ränder och en rund svart hov. De två närmre ligger framför kroppen med egen vit kant, och de två bortre är mörkare och ligger bakom. En tunn svans med svart tofs hänger snett ner bakåt. Ögat, kinden och munnen görs i kod, och dockarket har inget ansikte. Fyllningen är platt med kritkorn, kritkonturen grå och klistermärkeskanten tunn och vit.

**I Kritans resa:** djuret vid stopp 3 i 104 Bussen till savannen ([`avsnitt/104-bussen-till-savannen/manus.md`](../avsnitt/104-bussen-till-savannen/manus.md)): ränderna syns först bakom en buske, sedan kliver zebran fram, travar bredvid bussen och skakar på huvudet när bussen stannar. Djuret följer receptet [`format/djurdocka-profil.md`](../format/djurdocka-profil.md).

**Kontrast:** zebran är en ljus sak, men den gräddvita kroppen med svarta ränder, den grå kritkonturen och den vita kanten syns tydligt mot savannens gyllene gräs och blå himmel (`forlagor-ab.jpg`, nedre raden). Ingen färgad platta behövs.

**Sannas val 2026-12-21:** förlagan är variant A av två (*"A"*, `zebra-forlaga-2.jpg` = `original/scene-01-v1.jpeg`). Variant B (`original/scene-01-v2.jpeg`) hade en spretigare man och renare huvud. En tredje variant med gråare kropp gick inte att göra (Flow: *"tile menu did not open"*, två gånger).

**Riggen (`assets/rekvisita/zebra-fyra/`):** `python3 verktyg/djur_rund.py assets/rekvisita/zebra-fyra zebra` läser `rund-spec.json` och skriver `cut/zebra-*.png`, `zebra-rigg.json` och `prov.jpg`. Arket har nio bitar, som väljs efter plats (`bitar`): kropp, huvud med hals och man, två öron med skaft, fyra lika ben (`ben-c` är mörkare på arket och används inte) och svansen. Den gräddvita krämen (ca 244, 237, 220) räknas som färg av `tunn_kant.py`, så den behöver inte värmas som Zebbes.

| Mått | Värde |
| --- | --- |
| Kroppen | från arket, `kropp_hojd` 1,0, `kropp_bredd` 1,1, mått i R = halva kroppens höjd |
| Huvudets höjd / mitt | 1,08 av kroppens höjd / (−2,1, −0,9) R, vridpunkt (0,75, 0,85) i huvudets ruta (halsens fot) |
| Öron | bakom huvudet med vit kant, fästet där skålen möter skaftet (`rot` [0,5, 0,56]); (0,38, 0,09) −6° och (0,47, 0,07) −18°, 0,5 av huvudet (hela biten med skaft) |
| Öga | (0,30, 0,42), r 0,04, `oga_hojd` 1,3 |
| Kind | (0,29, 0,62), r 0,05, `#EE8C95` |
| Mun | (0,15, 0,79), bredd 0,1, lejonets bruna båge (ingen `mun_stil`) |
| Ben (målade) | `sort` bild, `ordning` [0, 1, 0, 3], bortre ×0,86 mörkare; platser −1,25, −0,95 (fram) och 0,95, 1,3 (bak) R; `ben_fram`; `inne` 0,6 R, `langd` 0,75 R, `smal` 0,85 |
| Svans | `ark`: roten (1,7, −0,55) R inne i kroppen, −115° (på arket pekar den snett upp, här snett ner bakåt), 0,86 R bred bit |
| Vit kant | 7 px (`kant`) |
| Skugga | `skugga` [7, 3, 6, 0,35] |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, mörkare och lite högre), kropp, ben-2, ben-4, ora-1, ora-2, huvud.

**Riggtest:** `RIGG_TRAV=1 bash verktyg/rendera-plats.sh python3 verktyg/djur_rund_riggtest.py assets/rekvisita/zebra-fyra zebra assets/rekvisita/zebra-fyra/riggtest.mp4` (13 s): vila med blick och blinkning, **trav** (diagonala benpar, 2,6 steg/s i stället för 2, lyft 30 px i stället för 26, kroppen gungar), **skakar på huvudet** (7,3–8,2 s: tre små vickningar ±7° kring nacken, öronen slänger efter), äter och ett litet hopp. `RIGG_TRAV` är en ny växel i `verktyg/djur_rund_riggtest.py` (zebran 21/12); utan den blir riggtestet som förut för alla andra djur. Riggen och riggtestet godkända av Sanna 2026-12-21: *"nice"*. En scen som låter zebran trava och skaka på huvudet gör det på samma sätt. Jämförelse med förlagan: `jamforelse.jpg`.

**Bilder (2026-12-21, Google Flow, Nano Banana 2.1, 0 krediter, projekt kritans-resa-savann):**

Förlagan, variant 1 av 2 (`original/scene-01-v1…v2.jpeg`). Referenser: `noshorning-fyra/noshorning-forlaga-2.jpg` (bild 1, stilen) och Zebbe utan ansikte (`original/zebbe-farg.jpg`, ur `assets/karaktarer/zebran-zebbe/zebran-zebbe-faceless.png`, bild 2, färgerna). Prompten är receptets, ifylld:

```prompt
Cute cartoon zebra for small children, seen exactly from the side, facing left, standing still, made like a paper sticker puppet: every part is its own sticker with a thin white sticker rim, and the parts overlap. The head with a short upright black mane along the top of the neck and a small round cream ear is in profile, with a soft rounded light grey-beige muzzle at the front, and has no eyes, no mouth and no cheeks. The body is one big soft rounded shape like a small pony's body, creamy white with a few thick bold black crayon stripes that wrap around it, simple and evenly spaced, not too many. The two near legs are separate stickers laid on top of the body, each with its own white rim, creamy white with two black stripes and a black hoof; the two far legs are a little darker and sit behind the body. A thin tail with a black tuft at the tip hangs down at the back. Straight simple legs with a soft rounded hoof. Soft wax crayon texture, flat warm colors like image 2, thin slightly darker grey crayon outline, simple big shapes, no small details, plain white background, nothing else in the picture. Same style as image 1.
```

Dockarket, variant 1 av 2 (`original/scene-03-v1…v2.jpeg`), hämtat i 2K (= `dockark.jpeg`). Variant 2 hade två ben med lår. Referens: bara `zebra-forlaga-2.jpg`.

```delar
Character parts sheet for the same cartoon zebra puppet as the reference, exactly the same crayon style, colors and line: soft wax crayon texture, flat creamy white fill with bold black crayon stripes, thin darker grey crayon outline. Each part is a separate sticker with a thin white sticker rim, on a plain white background, parts spaced well apart and not touching. Exactly nine parts: 1) top left, large: the body alone, seen from the side, complete and whole also where the head, neck and legs cover it in the reference, a soft rounded shape like the reference body, with the same bold black stripes wrapping around it, smooth outline all the way around, NO head, NO neck, NO legs, NO tail, nothing sticking out. 2) top right: the head alone in profile facing left together with its neck and the short upright black mane along the top of the neck, the grey-beige muzzle in front and a few black stripes on the face and neck, complete and closed all the way around, NO ears, NO eyes, NO mouth, NO cheeks, NO nostrils. 3) and 4) two small rounded cream ears with a light grey inner part, each with a long plain cream stalk at the base for attaching. 5) to 8) bottom row: four separate legs seen from the side, all exactly the same shape and size, straight with a rounded top and a soft rounded black hoof, creamy white with two black stripes; two of them slightly darker. 9) the tail alone: a thin cream tail with a black tuft at the tip, with a plain stalk at the base. Same crayon style and colors as the reference.
```

Används i: 104 Bussen till savannen (Kritans resa).
