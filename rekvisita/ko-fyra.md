# Kon (fyra ben, rund)

En rund, knubbig gårdsko på fyra korta, raka ben. Kroppen är ett klot, lite lägre än det är brett, och ljust gräddbeige med stora kolsvarta fläckar. Det stora huvudet sitter framme till vänster, vänt rakt mot oss, och ligger framför klotet. Huvudet har en stor rosa mule med två små näsborrar, två korta gräddgula horn och mjuka öron med rosa insida som sticker ut åt sidorna under hornen. Klövarna är mörkbruna och svansen är tunn med svart tofs. Det är ett vanligt djur på fyra ben, inte en figur på två. Ben, svans, ögon, kinder och mun görs i kod, och bilden har inga målade ögon, kinder eller mun. Fyllningen är platt med kritkorn, kritkanten är svag och klistermärkeskanten tunn och vit, runt hela huvudet. Kon i `ko-abc.md` är samma sorts ko men ses från sidan, är vänd åt höger och är en hel bild. Kon i `ko.md` är den vita kon i Gissa teckningen.

**I 075 Leoparden matar djuren i boken:** ett av gårdsdjuren som barnet gissar på lätet och som leoparden ger mat ([`avsnitt/075-leoparden-matar-djuren-i-boken/`](../avsnitt/075-leoparden-matar-djuren-i-boken/)). Sanna 2026-12-07: *"one round body, one head and ears, legs tail eyes cheeks mouth in code"*, med hennes egen runda ko (`ko-rund-forlaga.jpg`) som förlaga. Mulen lika stor som i förlagan, magen grundare (*"cow belly look too deep"*), öronen lägre, större ögon och vit kant runt hela huvudet. Riggen godkänd: *"Ja, lägg in"*. Den förra kon i trekvart (6/12) ligger i `aldre/fore-rund/`.

**Riggen (`assets/rekvisita/ko-fyra/`):** ett enda dockark, `dockark.jpeg`, med fyra bitar: kroppen som klot, huvudet utan öron och ansikte och två öron med lång rot. `rund-spec.json` säger var bitarna sitter och vad koden ritar. Allt byggs med `python3 verktyg/djur_rund.py assets/rekvisita/ko-fyra ko`, och skriptet skriver `cut/ko-*.png` (1024-rutor), `ko-rigg.json` och `prov.jpg` (vila, gång och ätande). Ingen tagning behöver passas in för hand. Huvudets höjd och plats på klotet mäts i klotets radie, och öron, ögon, kinder och mun som andel av huvudets ruta. Ändra ett tal och kör om skriptet. Måtten:

| Mått | Värde |
| --- | --- |
| Klotets höjd/bredd (`kropp_hojd`) | 0,85 |
| Huvudets höjd / mitt | 0,69 av klotet / (−0,77, −0,62) R |
| Öron (rotände, vridning, storlek) | (0,10, 0,68) och (0,90, 0,68), 0°, 0,55 av huvudet |
| Ögon | (0,38, 0,42) och (0,66, 0,42), r 0,0585 |
| Kinder | (0,20, 0,50) och (0,84, 0,50), r 0,09, `#EE8C95` |
| Mun | (0,50, 0,88), bredd 0,14 |
| Ben | 0,2 R långa, 0,19 R breda, `#E9D9BC`, klöv `#4A3328` |
| Svans | tofs, vinkel −15° |

Lagren går bakifrån och fram: svans, ben-1, ben-3 (bortre ben, lite mörkare och högre), ben-2, ben-4, kropp, ora-1, ora-2 och huvud. Benens toppar, svansens rot och öronens rötter ligger dolda bakom kroppen och huvudet. `ko-rigg.json` har samma form som förut (`lager`, `delar`, `oga`, `mun`) och dessutom `kinder` (`[x, y, r]` i 1024-rutan) och `kind_farg`. Rörelserna i 075 är desamma som förut: benen lyfts i diagonala par, huvudet sänks för att äta, och öron och svans viftar.

**Bild (2026-12-07, Google Flow, Nano Banana 2.1, 0 krediter):** dockarket är variant 1 av 2 (`original/scene-01-v1…v2.jpeg`). Referenserna var Sannas runda ko (`ko-rund-forlaga.jpg`) och ko C ur `~/flow-mcp-out/075-sotare-mitt/scene-01-v3.jpeg`. Prompten nedan är exakt den som användes.

```delar
Character parts sheet for a cute cartoon cow puppet, soft wax crayon texture, flat pastel colors, thin darker crayon outline, each part a separate sticker with a thin white sticker rim, plain white background, parts spaced well apart and not touching. Exactly four parts: 1) top left, large: the cow's body as one almost perfectly round ball, cream with big black patches like the reference, smooth round outline all the way around, NO legs, NO tail, NO udder, NO head, nothing sticking out. 2) top right: the head alone, same shape and size relation as the reference, cream oval head with two small yellow horns and a big pink muzzle with two small nostrils, NO ears, NO eyes, NO mouth, NO cheeks. 3) and 4) bottom row: two cow ears, cream with a darker inner part, each with a long plain stalk at the base for attaching. Same crayon style and colors as the references.
```

Används i: 075 Leoparden matar djuren i boken.
