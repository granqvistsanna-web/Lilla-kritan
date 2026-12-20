# DA-1 bärbuske v2

Ny version av bärbusken i 101 (Sanna 20/12: "please create new better bush asset, look more real"). v1 ligger kvar i `../da1-buske/` och som `avsnitt/101-var-ar-mamma/utkast-5/modeller/buske-v1.glb`.

- **Form:** en mörk, låg kärna och 40 mindre lövklungor i olika storlek (större nertill, mindre upptill), utspridda över en kupol utan raka rader, några som sticker ut. Varje klunga har lobad kant runt om och på höjden, så den läser som ett lövknippe och inte en boll. 70 ovala blad med mjuk spets ligger snett ut ur klungorna längs kanten, nio bruna grenar vid marken syns under de lyfta klungorna, 22 små bärklasar (86 bär). Ljusare upptill, mörkare och tealigare nertill (filmen ritar busken olyst, så djupet ligger i tonerna `buske_0`–`buske_4`). Platt botten i z=0, 1,42 m hög, ca 2,7 m bred längs x, 1,6 m djup.
- **Delar:** `karna`, `klunga0`–`klunga39`, `blad_ljus`, `blad_mellan`, `grenar`, `bar`. UV med `unwrap()`.
- **I 101:** samma fil och samma `buske_3d()` som v1, ingen kodändring. Bär och grenar har röd > grön och får kritkornet, allt annat kritlöven.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out buske.glb --render buske.png --view quad buske.sculta`
