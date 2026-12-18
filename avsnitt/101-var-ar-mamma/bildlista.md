# 101 – bildlista (grind 2)

Förslag 2026-12-18. **Stenarna, fotspåret och kartan gjorde Sanna själv i Flow samma kväll** och la dem i Hämtade filer; de är urklippta och inlagda. Trollsländan görs av Claude i Flow (fyra tagningar, 0 krediter). Urklippen på ormbunksgrönt: [`grind2/urklipp.jpg`](grind2/urklipp.jpg). Sanna 18/12 om seriens Flow-bilder: *"overall a bit intricate and not minimal as lilla kritan often is with the subtle crayon feel"*. Därför: få stora former och få detaljer, men med det mjuka kritdjupet lila dinon har, inte helt platt (Sanna om fyrbenta figurerna: *"no flat"*), vit kant bara runt ytterkonturen.

**Hur:** Google Flow, Nano Banana 2.1, 1:1, fyra tagningar per prompt. Bild 1 = `assets/rekvisita/bro-tra/cut/bro-tra.png` (099:s bro, godkänd och platt) som **stilreferens**, inget annat. Urklipp med `verktyg/egen_kant.py` (arken med `--ark`), kanten ca 1 % av höjden med `tunn_kant.py`. Kritans teckningar (stenarna, fotspåret) får en kontur med `verktyg/kontur.py`.

## Saker

| Sak | Rad | Bild | Status |
|---|---|---|---|
| **Stenarna**, liten och lagom (kritans teckning 2) | 27–32 | ett ark med två stenar | ✅ Sannas bild, `assets/rekvisita/stenar-dino/cut/sten-liten.png`, `sten-stor.png`, konturer, sakfil [`stenar-dino`](../../rekvisita/stenar-dino.md) |
| **Fotspåret** (märket, kritans teckning 3) | 36 | en bild | ✅ Sannas bild, `assets/rekvisita/fotspar-dino/cut/fotspar-dino.png`, kontur, sakfil [`fotspar-dino`](../../rekvisita/fotspar-dino.md) |
| **Trollsländan** (statist) | 07–09, 41 | ett ark: kroppen och en vinge (vingen speglas och dupliceras i kod) | ⏳ fyra tagningar 2026-12-18 (Flow, Nano Banana 2.1, 0 krediter, bild 1 = `bro-tra.png`) i `assets/rekvisita/trollslanda/original/`, sida vid sida i `jamforelse.jpg`. Claude föreslår tagning 1. Alla har en mörkblå kontur, och vingen är nästan vit mot sin kant. Väntar på Sannas val |
| **Kartan** (kritans teckning 1) | 14, 36 | **behövs troligen inte**: i världsprovet fälls landskapets kort ner och blir kartan, och den prickade vägen ritas i kod. Prompten finns om Sanna vill ha ett eget papper | Sanna gjorde den ändå: `assets/rekvisita/karta-dino/original/karta-original.jpg`, sakfil [`karta-dino`](../../rekvisita/karta-dino.md). Scenen väljer mellan den och de nerfällda korten |
| Ormbunkarna, kottepalmerna, kullarna, berget | alla | från världsprovet `produktion/fframes-prov/dino-varld/`, inga nya | finns |
| Stigen med stora och små fotspår i ängen | 33–35 | kod: nedtrampade ormbunkar och fotspåret i två storlekar | kod |
| Dinon, mamma, syskonen, triceratopsen | | andra sessioner | |

## Prompterna

**Stenarna** (bild 1 = `bro-tra.png`):
```prompt
Image 1 is a STYLE reference only: copy its drawing technique (flat, even wax-crayon fill with fine, subtle paper grain, clean white sticker border), not its subject. Draw TWO simple stones side by side with a wide gap between them, for a toddler picture book, seen from the side, completely flat: on the left a small round pebble, on the right a big wide boulder with a gently rounded flat top, about three times as wide as the pebble. Both in one flat warm grey (#A39E96) with only a soft, subtle crayon grain. Very simple big rounded shapes, no cracks, no spots, no moss, no inner lines, no shading, no highlights, no gradients, no 3D. A clean, even white sticker border around the outer edge of each stone only. Pure solid white background, no ground, no shadow, no text.
```

**Fotspåret** (bild 1 = `bro-tra.png`):
```prompt
Image 1 is a STYLE reference only: copy its drawing technique (flat, even wax-crayon fill with fine, subtle paper grain, clean white sticker border), not its subject. Draw ONE simple footprint sticker of a duck-billed dinosaur, seen from straight above, completely flat: one big rounded heel pad and three short, broad, blunt, rounded toes spread a little apart in front of it, all joined into one chunky friendly shape, like a cookie cutter. One flat warm orange (#F29A3A) with only a soft, subtle crayon grain. No claws, nothing sharp, no inner lines, no mud, no shading, no highlights, no gradients, no 3D. A clean, even white sticker border around the outer edge only. Centered with space around, pure solid white background, no shadow, no text.
```

**Trollsländan** (bild 1 = `bro-tra.png`):
```prompt
Image 1 is a STYLE reference only: copy its drawing technique (flat, even wax-crayon fill with fine, subtle paper grain, clean white sticker border), not its subject. A sheet with TWO separate parts of one simple cute toddler-cartoon dragonfly, side by side with a wide gap, for cut-out animation. Left: the dragonfly's body without wings, seen from the side: a round head, a small round chest and a long thin straight tail, all in one flat bright blue (#3C8DDE), with one big round black eye with a tiny white shine dot and a tiny happy smile. Right: ONE single wing on its own, a long simple rounded oval in one flat very pale blue (#DCEFFA), no veins. Soft, subtle crayon grain only, no legs, no stripes, no inner lines, no shading, no highlights, no gradients, no transparency, no 3D. A clean, even white sticker border around the outer edge of each part only. Pure solid white background, no shadow, no text.
```

**Kartan**, valfri (bild 1 = `bro-tra.png`, text och vägen läggs inte i bilden):
```prompt
Image 1 is a STYLE reference only: copy its drawing technique (flat, even wax-crayon fill with fine, subtle paper grain), not its subject. A very simple toddler-picture-book map on plain cream paper (#FAF6EC), seen from straight above, wide 16:9, completely flat. Only four big simple shapes in flat colours with a soft, subtle crayon grain: a round green meadow (#5FA05A) in the lower left, two long soft rounded green hills (#7DBA6A) across the middle, and a small lilac mountain (#A58BD0) with a white waterfall stripe in the upper right. Lots of empty paper between them. No path, no roads, no trees, no animals, no inner details, no shading, no gradients, no border, no text, no letters, no numbers.
```

## Att kolla när tagningarna finns

- Stenarna: den stora ska vara bred och platt nog att dinon står stadigt på den (rad 32), och båda ska synas mot ormbunksgrönt.
- Fotspåret: tre tår, rundade, inga klor. Det ska läsas som ett fotspår också på kartan, i liten storlek.
- Trollsländan: blå mot både himlen och ormbunkarna. Är den för lik himlen, prova en mörkare blå eller turkos.
