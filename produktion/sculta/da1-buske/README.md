# DA-1 bärbuske

Den stora bärbusken i 101 rad 05, som de små äter ur och mamma står bakom (Sanna 20/12: "create 3d bush").

- **Form:** samma mjuka bilderboksstil som ginkgon: åtta oregelbundna, tillplattade lövmassor (loft med mjukt ojämn kontur och naggad kant) som bildar en låg kulle, ljusare upptill, och 30 klasar röda bär på utsidan. Inga enskilda blad. 1,45 m hög, 2,75 m bred (längs Scultas x), 1,65 m djup.
- **Delar:** `massa0`–`massa7` (material `buske_0`–`buske_2`), `bar`. UV med `unwrap()`.
- **I 101:** `avsnitt/101-var-ar-mamma/utkast-5/modeller/buske.glb`, `buske_3d()` i `src/lager.rs`: vriden 90° så att bredden går tvärs över bilden, skalad till 1,6 m, kronornas kritlöv på massorna och kritkornet på bären, konturskal som träden.
- **Bygga:** `python3 bygg.py && npx -y sculta-3d eval --strict --scene --out buske.glb --render buske.png --view quad buske.sculta`
