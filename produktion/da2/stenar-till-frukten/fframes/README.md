# Stenar till frukten i fframes (hela porten)

Den långa kritversionen (`index.html?film=hel&lang&kritig`) skrivs om i Rust. three.js-scenen är facit, inte motorn.

```bash
# facit ur three.js (25 MB, ca 2 min, i tidsordning från 0; görs om när scenen ändras)
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --facit --steg 0.1 \
  --fraga 'film=hel&lang&kritig' --ut $PWD/produktion/da2/stenar-till-frukten/fframes/facit.json
# bilder
cd produktion/da2/stenar-till-frukten/fframes && cargo run --release -q -- frame 20s,110s -o ../../.brak-stills/ff
```

`--facit` sparar också Rosies och lilla dinons platta texturer (`plattTextur`) i `media/` som `rosie-platt.png` och
`lilla-output_unwrapped-platt.png`. Övriga bilder i `media/` är länkar till `../kritig/`, modellerna i `data/` länkar till
`meshy-prov/`.

## Läget 21/12

| Steg | Läge |
|---|---|
| A1 fonden, himlen, ängen (dimma), kortskuggorna | klart, ur facit. Himlens medelfärg som filmens inom 0,3/255 |
| A2 korten och gräset (palm, klase, stenar, sprites) | klart, i SVG med matris ur tre hörn, three.js ordning |
| A3 vinjetten och papperskornet | klart (samma brus och frö som sidan) |
| A4 Rosie och lilla: ben ur facit, platt textur, konturskal | klart |
| A4 kritskuggningen på kroppen (`kritKropp`) | klart, vendor-lapp 5 (`Material::krita`) |
| A4 konturens papperständer (`kritlinje` 0,3) | klart, samma lapp |
| A5 ansiktena, frukten, kritan, klistermärken, trollsländan | kvar |
| A6 ljudet och introt | kvar |
| B rörelsen i Rust (kamRa, HT, poser, akt 3) | kvar; jämförs med facit.json tal för tal |

Jämförelse med `kritig/kritig-prov.mp4` vid 20, 60, 110 och 150 s: medelfel 2,3–3,0/255 i hela bilden (ansiktena,
frukten och klistermärkena saknas än), 1,2–2,1 i himlen (h264). Kritstrecken på kropparna ligger på samma ställen.

Facit saknar ännu meshens eget läge (`rosie.kropp`, `lilla.kropp`, tillagt i `FACIT_LAGE` 21/12): tills det görs om
räknas kritkantens vridning ur gruppens (`rot`) gånger meshens i modellen.

## Fallgropar

- Facitbilder tas ur den renderade filmen, inte med hopp (`render.mjs … 20`): scenens kamera beror på tidigare bildrutor
  (globala värden fylls medan den spelas). Steg B ska ge filmens kamera.
- Fonden skriver inget djup i three.js och ängen ritas över den även bortom fonden: därför två 3D-bilder.
- Fonden får nya kort från en annan session (dinor vid horisonten, fåglar, 21/12): inte med i Rust än.
- Fondens UV: three.js `repeat (1, HOR)`, `offset (0, 1 − HOR)` blir i Rust `repeat (1, HOR)`, `offset (0, 0)`.
