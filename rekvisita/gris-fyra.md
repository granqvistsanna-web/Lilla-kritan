# Grisen (fyra ben, rund)

En rund, knubbig rosa gårdsgris på fyra korta, raka ben. Kroppen är ett klot, nästan lika högt som brett. Det stora runda huvudet sitter framme till vänster, vänt rakt mot oss, och ligger framför klotet. Färgen är ljust laxrosa krita med svag mörkrosa kritkant, och den tunna vita klistermärkeskanten går runt hela huvudet. Mitt i ansiktet sitter ett litet ovalt tryne med två näsborrar, och på huvudet två små spetsiga öron. Längst bak sitter den målade knorren från den första 075-grisen. De fyra korta, raka benen har mörkrosa klövar. Ett vanligt djur på fyra ben, inte en figur på två. Ben, ögon, kinder och mun görs i kod, och bilderna har inga ögon, kinder eller mun. Inte **Grisen Greta** ([`karaktarer/grisen-greta.md`](../karaktarer/grisen-greta.md)), som står på två ben, och inte **Rosa grisen** ([`gris-rosa.md`](gris-rosa.md)), som visas från sidan i Gissa teckningen.

**I 075 Leoparden matar djuren i boken:** ett av gårdsdjuren som barnet gissar på sitt läte (*nöff*). Grisen fälls upp ur gräset och får ett äpple av leoparden ([`avsnitt/075-leoparden-matar-djuren-i-boken/`](../avsnitt/075-leoparden-matar-djuren-i-boken/)). Sanna 2026-12-07: *"one round body, one head and ears, legs tail eyes cheeks mouth in code"*, med hennes egen runda gris (`gris-rund-forlaga.jpg`) som förlaga. Hon ville också ha mindre öron, större ögon och vit kant runt hela huvudet, och om svansen sa hon *"use knorr from first pig"*. Riggen godkänd: *"Ja, lägg in"*. Den förra grisen i trekvart (6/12) ligger i `aldre/fore-rund/`.

**Riggen** (allt i `assets/rekvisita/gris-fyra/`): ett enda dockark, `dockark.jpeg`, med fyra bitar: kroppen som klot, huvudet utan öron och ansikte och två öron med lång rot. Knorren är `svans-malad.png`, den första grisens `gris-svans.png` med roten på (892, 368). `rund-spec.json` säger var allt sitter. Allt byggs med `python3 verktyg/djur_rund.py assets/rekvisita/gris-fyra gris`, och skriptet skriver `cut/gris-*.png`, `gris-rigg.json` (med `kinder` och `kind_farg`) och `prov.jpg`. Måtten:

| Mått | Värde |
| --- | --- |
| Klotets höjd/bredd (`kropp_hojd`) | 0,9 |
| Huvudets höjd / mitt | 0,71 av klotet / (−0,73, −0,32) R |
| Öron (rotände, vridning, storlek) | (0,24, 0,30) och (0,76, 0,30), ±24°, 0,40 av huvudet |
| Ögon | (0,33, 0,42) och (0,67, 0,42), r 0,0416 |
| Kinder | (0,15, 0,58) och (0,85, 0,58), r 0,09, `#E57A80` |
| Mun | (0,50, 0,82), bredd 0,10 |
| Ben | 0,2 R långa, 0,19 R breda, `#F0A59C`, klöv `#C8706E` |
| Svans | målad knorr (`"sort": "bild"`), skala 1,4, vinkel −28° |

Lager bakifrån: svans, ben-1, ben-3, ben-2, ben-4, kropp, ora-1, ora-2, huvud. ben-1 sitter längst bak, och de udda benen är de bortre (mörkare och lite högre). Rötterna och topparna ligger dolda bakom kroppen och huvudet.

**Bild (2026-12-07, Google Flow, Nano Banana 2.1, 0 krediter):** dockarket är variant 1 av 2 (`original/scene-02-v1…v2.jpeg`). Referenserna var Sannas runda gris (`gris-rund-forlaga.jpg`) och gris C ur `~/flow-mcp-out/075-sotare-mitt/scene-02-v3.jpeg`. Prompten nedan är exakt den som användes.

```delar
Character parts sheet for a cute cartoon pig puppet, soft wax crayon texture, flat pastel pink, thin darker pink crayon outline, each part a separate sticker with a thin white sticker rim, plain white background, parts spaced well apart and not touching. Exactly four parts: 1) top left, large: the pig's body as one almost perfectly round ball, pink, smooth round outline all the way around, NO legs, NO tail, NO head, nothing sticking out. 2) top right: the head alone, round pink head like the reference with a small oval snout with two nostrils, NO ears, NO eyes, NO mouth, NO cheeks or blush. 3) and 4) bottom row: two small pointed pig ears, pink with a darker pink inner part, each with a long plain stalk at the base for attaching. Same crayon style and colors as the references.
```

Används i: 075 Leoparden matar djuren i boken.
