# Ljuden i ABC väska S

Förslag 2026-12-26, valda på beskrivning, längd och nivå i [`assets/ljud/effekter/README.md`](../../../../assets/ljud/effekter/README.md). **Ingen har lyssnat igenom dem ihop**, och nivåerna sätts när filmen mixas. Allt finns redan i ljudbanken: inget är hämtat, inspelat eller gjort nytt. Slagens namn är manusets.

| Slag | Händelse | Ljud |
|---|---|---|
| `a1` | älgen simmar i luften | `simma-2` mycket lågt, sedan *snäpp* som i `3x` |
| `1b` | älgen gräver utanför bild | `grav-1` |
| `1b` | sanden far in i en båge, två gånger, och högen växer | `swoosh-1` lågt, sedan `sand-1` och `sand-2`, vid högen `gravskopa-tom-1` lågt (mappen `fordon/`) |
| `1x` | älgen fnyser bort sanden | `fnys-sot-1` |
| `2b` | någon blåser upp ringen, *pff, pff, pff* | `triceratops-puff-1`, `-2`, `-1` (mjukt puffande luft, inget läte), annars `noshorning-puff-1` |
| `2x` | rockringen, tre varv | `swoosh` mycket lågt, ett per varv |
| `2x` | ringen ramlar, *flopp* | `landa-mjuk-8` + `puff-2` |
| `3b` | kranen skruvas på, vattnet porlar | `gissa-kran-1` (tre droppar, sedan rinnande vatten) |
| `3c` | kannan skvalpar för varje steg | `plask-2`, `plask-4`, lågt |
| `3c` | droppen på nosen | `droppar-1` |
| `3x` och `g8` | glasögonen, *snäpp* | gummiknäppet sist i `strumpa-1` (en gummihandske mot handen), klippt fram till knäppet |
| `3x` | vattnet strilar | `slang-spruta-1`, lågt, tonas ut |
| `3x` | älgen droppar och skakar av sig | `droppar-1` två–tre gånger, sedan `skaka-vatten-1` |
| `3x` | droppar på S:et | `plask-2` mycket lågt |
| `4b`, `4x`, `4h`, `g6` | *klipp, klapp* | `klipp-klapp-1` (klipp) och `klipp-klapp-2` (klapp), svagare och dovare långt borta |
| `5b` | det smaskar | `nom-2` två gånger. `nom-1` är nästan tyst |
| `5x` och `g8` | *gulp* | `glugg-2`, bara en klunk |
| `5h` | smörgåsen landar i väskan | `landa-mjuk-3` |
| `f2` | locket, *klick*, och sanden som rinner ut | `lampa-klick-2`, sedan `sand-3` |
| `g1`–`h2` | stranden | `vagor-1` och `vagor-4` lågt i loop (havet är långt bort) |
| `g1` | väskan rullar in i älgen, *bonk* | `klonk-1` lågt + `landa-mjuk-2` (`klonk` är CC BY: raden till YouTube-texten står i ljudbankens README) |
| `g2` | älgen gräver, klappar till tornet, tornet rinner isär | `grav-1`, `klapp-1`, `sand-4` |
| `g5` | spaden sätts ner i sanden, *tjoff* | `hink-dunk-1` lågt |
| `g8` | tuggan | `bett-saftigt-2` |

Väskan, stegen, kastet, kritan och jublet är desamma som i B (`fx(…)` i `packa-b/fframes/src/video.rs`).

## Att lyssna efter

1. **Klipp, klapp** är nu ett riktigt sandalljud: `klipp-klapp-1` och `-2`, klippta ur *Walking with flip flops* (Freesound 712855, vicleb, CC0). Inte avlyssnat än. Barnet ska höra vad det är innan älgen syns, så det är det viktigaste ljudet i filmen.
2. **`gravskopa-tom`** är jord och en dov duns. Räcker `sand-1` ihop med `grav-1` behövs det inte.
3. **`slang-spruta`** är en trädgårdsslang. Den ska låta som en strilande kanna, alltså mjuk och svag.
4. **Fnisset:** `fniss-1`–`3` är platshållare (syntetiska blipp på 2 kB, *"använd inte"* i ljudbankens README), men B använder dem. `fniss-4`–`8` är riktiga tagningar. Använd dem i S, och byt i B när ljudet vägs om.
