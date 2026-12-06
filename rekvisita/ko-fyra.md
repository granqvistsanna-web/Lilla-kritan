# Kon (fyra ben, trekvart)

En vanlig knubbig gårdsko i trekvartsvy på fyra korta, raka ben. Huvudet sitter till vänster och är vänt rakt mot oss. Det är stort (ca 40 % av höjden) och ligger framför kroppen, så att det täcker halsen. Kroppen går snett bakåt åt höger. Kroppen är ljust gräddbeige med stora kolsvarta fläckar och har ett litet rosa juver. Huvudet har en stor rosa mule med två näsborrar, korta gräddgula horn och mjuka öron som sticker ut åt sidorna. Klövarna är mörkbruna och svansen är tunn med svart tofs. Det är ett vanligt djur på fyra ben, inte en figur på två. Ansiktet (två ögon och munnen) ritas i kod, och bilden har inga målade ögon eller mun. Fyllningen är platt med kritkorn, kritkanten är svag och klistermärkeskanten tunn och vit. Kon i `ko-abc.md` är samma sorts ko men ses från sidan, är vänd åt höger och är en hel bild. Kon i `ko.md` är den vita kon i Gissa teckningen. Den här kon är riggad i delar och ses i trekvart.

**I 075 Leoparden matar djuren i boken:** ett av gårdsdjuren som barnet gissar på lätet och som leoparden ger mat ([`avsnitt/075-leoparden-matar-djuren-i-boken/`](../avsnitt/075-leoparden-matar-djuren-i-boken/)). Sanna 2026-12-06: trekvartsvy, *"maybe more this angle but lilla kritan style"*. Om dockarket: *"en kropp utan ben"* (även utan svans och öron; ansiktet görs i kod). Riggen godkänd: *"Yes, approved"*.

**Riggen (`assets/rekvisita/ko-fyra/`):** målbilden är `ko-tre.jpeg`. Dockarket är `dockark-tre.jpeg`, och `dockark-tre-strackt.jpeg` är samma ark med kroppen sträckt 1,42 gånger på bredden och flyttad under arket (bit 28). Det gjordes för hand, eftersom kroppen på arket var för hög och smal mot tagningen. Nu finns `skala` [b, h] i verktyget, så nästa gång behövs inget sträckt ark. Resten av riggen är `docka-spec.json` (den gamla sidovyn i `docka-spec-sida.json`), delarna i `cut/ko-*.png` (1024-rutor), `ko-rigg.json` och `prov.jpg`. Allt byggs med `python3 verktyg/docka_fyra.py assets/rekvisita/ko-fyra ko`, och i specen gör `"mal": {"skala": 1, "plats": [517, 938]}` att riggen ligger i tagningens egna koordinater. Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, lite mörkare), ben-2, ben-4, kropp, ora-1, ora-2 och huvud. Benen har lång topp och öronen och svansen lång rot, och topparna och rötterna ligger dolda bakom kroppen och huvudet. Vridpunkterna i 1024-rutan:

| Del | Vridpunkt |
| --- | --- |
| Huvud | (304, 390) |
| ora-1 | (210, 250) |
| ora-2 | (409, 250) |
| ben-1 (bortre bak) | (700, 875) |
| ben-2 (närmre bak) | (805, 890) |
| ben-3 (bortre fram) | (345, 885) |
| ben-4 (närmre fram) | (445, 905) |
| Svans | (850, 380) |

Ögonen ligger på (240, 292) och (372, 292) med r 16, och munnen på (306, 540) med bredden 60, på mulen. Rörelserna finns i [`avsnitt/075-leoparden-matar-djuren-i-boken/rigg-prov/index.html`](../avsnitt/075-leoparden-matar-djuren-i-boken/rigg-prov/index.html). Benen lyfts i diagonala par men svänger inte, och toppen stannar under magen. Huvudet sänks för att äta och nickar. Öronen och svansen viftar.

**Bild (2026-12-06, Google Flow, Nano Banana 2.1, 0 krediter):** tagningen är nummer 1 av 4 och har referensen `ko-fyra.jpeg`. Dockarket är ark 3 av 4 och har tagningen som referens. Originalen ligger i `assets/rekvisita/ko-fyra/original/` (`ko-tre-flow-1…4.jpeg` och `dockark-tre-1…4.jpeg`). Prompterna nedan är exakt de som användes.

```prompt
A chubby cartoon cow for toddlers, standing in a three-quarter front view on a plain white background. Her body is turned slightly toward us and angles back to the right; her big round head is on the left, facing the camera straight on, and it overlaps the front of the body so no neck shows. The head is large, about 40% of the total height. The face has NO eyes and NO mouth, just blank smooth cream skin, a big pink oval muzzle with two small nostrils, two short cream horns on top and two soft ears sticking out to the sides. Cream body with large black patches, a thin tail with a black tuft behind, four short straight stumpy legs all visible with dark brown hooves, a small pink udder. Flat matte wax crayon fill with soft visible crayon grain, a faint soft crayon edge, a thin white sticker rim around the whole figure, bold warm colours, very simple rounded shapes, handmade children's picture book look. Same style, colours and patches as the reference image. A soft light grey shadow under the feet.
```

```delar
A paper-puppet parts sheet of EXACTLY this cow from the reference image: same wax-crayon style, same cream colour and black patches, same pink muzzle, same proportions and same scale. Every part is a complete, separate sticker with its own thin clean white sticker rim, spread apart on a plain pure white background with wide gaps, nothing touching or overlapping. Parts: (1) the BODY ONLY in the same three-quarter angle, with its black patches and the small pink udder: no head, no legs, no tail, no ears; a smooth closed rounded belly with no leg stumps and no tail root, and the front of the body drawn complete and rounded where the head was; (2) the big round HEAD seen straight from the front, only the head shape with the two horns and the big pink muzzle with two nostrils: NO ears, no ear stumps, NO eyes, NO mouth, rounded at the bottom; (3, 4) two separate ears, each with a long root in the same colour; (5, 6, 7, 8) four separate straight legs with dark brown hooves, each leg extra long at the top: the cream leg continues upward about half again its length and ends in a rounded top; (9) the thin tail with its black tuft and a long root. No text, no numbers, no shadows.
```

Används i: 075 Leoparden matar djuren i boken.
