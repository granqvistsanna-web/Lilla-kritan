# DA-1 bärbuske v3, litet urtidsträd

Sanna 20/12: "maybe bush can be more prehistoric or like a small tree?". Bygger på v2 (`../da1-buske-v2`, lövig buske ända ner till marken) och v1 (`../da1-buske`).

- **Form:** kort, tjock kottepalmsstam med mjuka ringar och utsvängd fot (platt botten i z=0), fyra knubbiga grenar upp i kronan. Kronan (z ca 0,3–1,49) är en mörk kärna och 34 lobade lövklungor, 58 ovala blad längs kanten, 20 långa ormbunksblad som hänger ut och ner runt kronans underkant (urtidskänslan) och 22 bärklasar (90 bär).
- **Delar:** `karna`, `klunga0`–`klunga33`, `blad_ljus`, `blad_mellan`, `frond_a`, `frond_b`, `stam`, `bar`.
- **I 101:** `utkast-5/modeller/buske.glb` (v3 är den som ligger i filmen nu), samma `buske_3d()`. Stammen har röd > grön, så den får kritkornet och bärens rödbruna kontur.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out buske.glb --render buske.png --view quad buske.sculta`
