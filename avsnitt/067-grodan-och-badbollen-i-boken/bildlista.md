# Bildlista – Avsnitt 067 Grodan och badbollen i boken

Bara det som är **nytt** (grind 2). Allt annat finns, se *Uppslaget – korten* i [`manus.md`](manus.md).

| # | Vad | Var | Hamnar i | Klar |
|---|---|---|---|---|
| 1 | **badbollen**, rund (kritans teckning 1, pärmens siluett) | ark A | `assets/rekvisita/badboll/`, `rekvisita/badboll.md` | ✅ urklipp och kontur (ark A, tagning 1) |
| 2 | **smultronplantan** utan bär | ark A | `popupbok/bilder/smultronplanta.png` | ✅ (ark A, tagning 2) |
| 3 | **smultronet**, ett bär (tre kopior i scenen) | ark A | `popupbok/bilder/smultron.png` | ✅ (ark A, tagning 1) |
| 4 | **badbollen, platt** | ark B (edit av ark A) | `popupbok/bilder/badboll-platt.png` | ✅ (edit av tagning 1) |
| 5 | **ankungen, ny** (Sanna 2026-11-30: *"yes can you animate wings and näbb and legs"*; ersätter `ankunge-gul` i boken, originalet rörs inte) | ark C (hel) och D (delar) | `assets/rekvisita/ankunge-bok/`, `rekvisita/ankunge-bok.md` | ✅ delar, rörelseprov `prov/ankunge/ankunge-prov.mp4` (väntar på Sanna) |

Urklipp med vit kant ca 1 % av höjden (`tunn_kant.py`) och platt fot på plantan. Badbollens kontur och 2–6 detaljstreck (fältens kanter) ur bilden med `verktyg/kontur.py`. Alla tagningar i `original/`.

**Valt 2026-11-30 (Claude, väntar på Sannas ja):** Sannas bilder `popupbok/bilder/original/badboll-1…3.jpg` (1024 px, 1 ark A, 2 platt, 3 ark A). Bollen och smultronet ur 1 (platta färger, och den platta bollen är en edit av 1), plantan ur 3 (större blad, jämna färger). Kontroll: `grind2/konturer.jpg`. Den platta bollen trycks ihop till 0,7 i höjd i kod.

## Ritas i kod

Munstycket och proppen i sitt snöre, strået (ett grönt kritstreck i `kritYta`, vit kant), grodans runda kinder, ankungens öga, ringar och stänk (062), siffrorna (`verktyg/klistermarke.js`). Bollens tre storlekar är samma urklipp skalat.

## Prompterna (Google Flow, Nano Banana Pro, 4 tagningar)

Bild 1 = `produktion/three-rum/popupbok/bilder/glass.png`, bild 2 = `produktion/three-rum/popupbok/bilder/blommor.png` (stil).

### Ark A – badbollen, smultronplantan och smultronet (16:9)

```prompt
Image 1 and image 2 are STYLE references for the crayon feel and the sticker look, not their subjects. A sheet of THREE separate simple toddler-cartoon summer things in one row with lots of white space between them, each with its own clean even white sticker border, slightly hand-cut. Left: one perfectly round inflatable beach ball seen straight from the front, with a small round white cap slightly above the middle and six wide curved panels running out from it to the edge, in this order around the ball: bold red (#E8322E), white (#FFF6E6), sunny yellow (#FFC61A), white (#FFF6E6), bold blue (#2F7FE0), white (#FFF6E6). No valve, no string. Middle: one low wild strawberry plant seen from the front, wider than tall, a loose clump of seven big bright green (#4CB944) leaves on short stems, each leaf made of three rounded leaflets with a softly toothed edge, some leaves a lighter green (#86C25C), and two thin arching green stems that end empty, with a flat bottom so it can stand. No berries and no flowers on the plant. Right: one single wild strawberry, a small rounded cone pointing down, bold red (#E8322E) with about eight tiny pale yellow seed dots and a small green star-shaped leaf hat on top, no stem, drawn large. The colours stay strong and solid, with a light wax-crayon texture on top: visible fine paper grain and a few soft, slightly lighter crayon strokes. No shading, no highlights, no gradients, no 3D, no dark outline, no faces, no eyes. Strong, clear, cheerful colours with high contrast, no pastel. Pure solid white background, no shadow, no ground, no text.
```

### Ark B – badbollen platt (Flow edit av vald ark A)

```prompt
Keep everything exactly the same style, colours, crayon texture and white sticker border. Change only this: the beach ball has lost its air. It is now a soft, floppy, flat shape like a thick pancake seen from the front: the same width as before but only about one third as tall, with a gently wavy rounded top edge, a flat bottom, and two simple soft folds drawn as slightly darker crayon lines. The same panels in the same colours and the same order are still visible, squashed. It looks soft and funny, not torn, not broken. No valve, no string, no face. Remove the plant and the berry and leave plain white there. Pure solid white background, no shadow, no text.
```

### Ark C – ankungen, hel (1:1)

Bild 1 = `assets/rekvisita/ankunge-gul/cut/ankunge-gul-hel.png` (formen), bild 2 = `produktion/three-rum/popupbok/bilder/gurra.png` (stilen).

```prompt
Image 1 is the DESIGN reference: the same little yellow duckling seen from the side, facing right, with the same proportions. Image 2 is a STYLE reference only: copy its drawing technique exactly (soft premium toddler picture-book look, flat even wax-crayon fill with fine paper grain, no outline at all, clean even white sticker border around the whole silhouette), not its subject. Draw ONE cute little duckling seen exactly from the side, facing right, standing: a round plump warm yellow body (#F7C948) with a short upturned tail tip, a round head clearly wider than the neck, a small rounded orange beak (#F5922A) slightly open with a visible upper and lower half, one simple rounded wing on the side in a slightly deeper yellow (#EDB52F) with a smooth bean shape and no feather lines, and two short sturdy orange legs (#F5922A) with rounded webbed feet, side by side with a clear gap. Rounder and softer than image 1. No dark outline, no eye, no face, no cheeks, no shading, no 3D, no text. Centered, pure solid white background, no shadow, no ground, no water.
```

### Ark D – ankungens delar (Flow edit av vald ark C)

```prompt
Keep exactly the same style, colours, crayon texture and size as this duckling. Take it apart into SIX separate pieces laid out with lots of white space between them, each piece complete with no hole or cut edge, each with its own clean even white sticker border: 1) the body with the tail tip, with no head, no wing and no legs, smoothly rounded and filled in where they were; 2) the round head alone with no beak, with a longer soft yellow neck stub below it that can hide behind the body; 3) the upper half of the beak with a longer root at the left; 4) the lower half of the beak with a longer root at the left; 5) the wing alone, a full rounded bean shape; 6) one leg with its webbed foot, with a longer straight root at the top. All pieces face the same way as in the whole duckling and keep the same scale. No eye, no face, no outline, no text. Pure solid white background, no shadow.
```

### Så rör sig ankungen (kod, vridpunkter i `prov/ankunge/ankunge.js`)

Lager bakifrån och fram: bortre benet, hitre benet, huvudet (halsen bakom kroppen), kroppen, vingen; näbbens halvor hör till huvudet, den undre bakom den övre. Den vita kanten läggs runt hela figuren efter att delarna satts ihop, inte per del (`verktyg/kant.js`). Varje rörelse mjuk start och slut.

| Del | Rörelse | Var |
|---|---|---|
| **Näbben** | undre halvan 0–22° ned, övre 0–6° upp, öppnar och stänger **med kvacket** | 16–17, 19, 33 |
| | stänger **om** smultronets kant, bäret ligger mellan halvorna | 30 |
| **Vingen** | viker ut kring skuldran: ±6° i vila, 0–50° när den är glad (två, tre lugna slag) och vink vid hej då | 16, 17, 19, 33 |
| **Benen** | samma ben två gånger, ±22° i otakt när den tultar, kroppen vaggar ±3° | 23, 30 |
| | i vattnet ritas de inte (under vattenlinjen) | 16–22 |
| **Huvudet** | ±14° kring halsen: nickar, tittar upp efter bollen, drar bak och puttar, böjer sig mot smultronet | 18–20, 29–30 |
| **Kroppen** | gungar på vattnet ±2°, stjärten vickar (hela kroppen ±3°) | hela tiden |
| **Ögat** | ritas i kod, blinkar | hela tiden |

Rörelseprov av ankungen ensam (simma, kvacka, glad vinge, tulta, putta) före animatiken.

## Kolla på tagningarna

- Bollen är helt rund (den ritas som en cirkel, och kan först gissas som en sol) och har färre än sju fält.
- Plantan har inga bär: bären ska kunna plockas.
- Smultronet läses som ett smultron, litet i bild (ca 25 px högt i helbild).
- Den platta bollen har samma färger och bredd, så att bytet från rund till platt inte hoppar.
