# Flygödlans unge: så används den

Status 2026-12-25: ✅ **Godkänd av Sanna** (*"Use this baby"*), med stor kam och längre näbb. Ändra inte utseendet utan att hon ber om det. Modell, rigg, krita och rörelser är klara, men ungen är inte inlagd i filmen än. Provet ligger i `produktion/da2/unge-prov/` (`stills/sheet.jpg`, `unge-rorelser.mp4`).

## Filer
- `flygodleunge-rigg.glb`: modellen med skelett (byggs med `python3 bygg-rigg.py` ur Meshys `flygodleunge.glb`).
- `flygunge.js`: `skapaFlygunge(THREE, { GLTFLoader, mergeVertices, kroppMat, konturMat })`, ansikte och rörelser.
- `kritlik.js`: samma vaxkrita som rosa dinon, i samma storlek i bild (`kritLik`, `konturLik`).

## Skala och läge
- `U.hel` har origo på marken mellan fötterna och tittar mot +z. Höjden är 2,26 med kammen utan skala. **Skala 0,38 ger 72 cm upp till hjässan**, lika högt som ägget (`agg` 0,36), och 86 cm med kammen. Kammen får alltså inte plats i ett helt ägg: visa ungen först när toppen har lyft.
- Lägg `U.hel` i en egen grupp. Sätt skalan **efter** posen: varje pose nollställer `hel.scale` (hoppet klämmer ihop kroppen).
- Anropa `U.syns(kam)` sist i varje bildruta. Den gömmer ögat på den sida som är vänd bort.
- Uppdatera skelettet för hand före `r.render`, som för de andra figurerna (`skeleton.update()`).

## Kam och näbb
Sanna 25/12: *"Bigger crest first"*. Meshys modell hade en liten kam och liknade framifrån en känd tecknad ödla. `bygg-rigg.py` drar ut hela bakhuvudet till en kam som mammans och gör näbben längre. Ändra med `KAM` (0,6), `NABB` (0,15) och `BAK` (lutningen, 1,05), t.ex. `KAM=.45 python3 bygg-rigg.py`. Hatten (äggskalets topp) sitter framför kammen, så kammen sticker upp bakom den.

## Ben
`kropp` › `huvud`, `axelV/H` › `handV/H`, `benV/H` › `fotV/H`, `svans` › `svans2`. Meshys egen rigg går inte (`unsupported_body_type`), så dess färdiga rörelser kan inte användas.

## Rörelser
| Anrop | Vad | Mätt |
| --- | --- | --- |
| `sta(t, { nick, vand, lut, vinge, bak, hand })` | står och andas, tittar, vingarna in eller ut | klorna går inte in i huvudet |
| `ga(s, { antal })` | vaggar som en pingvin, `s` steg av `antal`. Första och sista steget är halva, så den slutar med fötterna ihop | foten på marken glider högst 1,3 mm i modellens mått |
| `hoppa(f, { hojd, langd })` | ett hopp, `f` 0–1 | klorna går inte in i huvudet |
| `flaxa(t, { styrka })` | flaxar på marken, lyfter inte | klorna går inte in i huvudet |
| `ruska(f)` | ruskar av sig skalet | klorna går inte in i huvudet |
| `ansikte({ le, oppen, o, blunda, glad, stor, titta })` | ögon och mun ritas i kod | |

- **Vingarna lyfts högst 0,32** (`VTAK`, spärrat i `vingar`). Högre upp går klorna in i huvudet.
- Inte byggt: sitta, sova, flyga och hålla något.
- Inte mätt: vingspetsen mot låret när vingarna är infällda (ser rätt ut i klippet).

## Krita på ungen och mamman
Kritan är `kritKropp` i `dinon-sitter-fast/bas.html`, samma som på rosa dinon. Den räknar strecken i figurens egen storlek, så mamman fick för stora streck och ungen för små. `kritLik` rättar det:

```js
const { kritLik, konturLik } = await import(new URL('../../meshy-prov/da2-flygodleunge/kritlik.js', location.href));
const matt = g => { g.computeBoundingBox(); return Math.max(...g.boundingBox.getSize(new THREE.Vector3()).toArray()); };
const RS = matt(kropp.geometry) * kropp.getWorldScale(new THREE.Vector3()).y;   // rosa dinons längd i scenen
// mamman, en rad efter att F har skapats (flygdino.js ändras inte)
F.kropp.material = kritLik(kritKropp({ map: F.kropp.material.map }, F.geo), FS * matt(F.geo) / RS);
// ungen, US = 0.38 (1,9 och 1,5: lite tätare och tydligare streck, annars syns de knappt på den lilla kroppen)
kroppMat: (T, g) => kritLik(kritKropp({ map: plattTextur(T.image) }, g), 1.9 * US * matt(g) / RS, 1.5),
konturMat: () => konturLik(konturMaterial(new THREE.Color('#8c3f24')), US, 0.0065),
```

Hela exemplet, med äggskalen och hatten, är `produktion/da2/unge-prov/unge.js`.
