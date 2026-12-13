# Igelkotten (fyra ben, rund)

En brun igelkott med mjuka, rundade taggar, ljust ansikte med spetsig nos, inga öron (Sanna 2026-12-13), mörkbrun nostipp och en kort svansstump. Gjord 2026-12-13 för att nos, ben och svans ska gå att röra och ögonen sitta rätt (Sanna: *"polish placement of mouse eyes. maybe we need another mouse and igelkott where its easier to animate rig nose and legs"*, *"and tails"*). ✅ Godkänd av Sanna 2026-12-13.

**Riggen** (allt i `assets/rekvisita/igelkott-fyra/`): ett dockark, `dockark.jpeg` (tagning 3 av 4 i `original/`, Google Flow, 0 krediter), med kropp, huvud och två öron. `rund-spec.json` och `python3 verktyg/djur_rund.py assets/rekvisita/igelkott-fyra igelkott` ger `cut/`, `igelkott-rigg.json` och `prov.jpg`. Ben och svans ritas i skriptet. Ögon, kinder, nos och mun ritas i scenen.

**Öron och nos:** dockarket har öron och platt ansikte. Kör `python3 assets/rekvisita/igelkott-fyra/spetsig-nos.py` efter varje `djur_rund.py`: den tar bort öronen, ritar den spetsiga nosen och sänker huvudet 38 px.

**I scenen:** `djur.js` i `avsnitt/078-raven-och-paraplyet-i-boken/storyboard/`: blickar, mun, huvud, öron, nosen som vickar, ben och svans. Riggen är vänd åt vänster, `hoger` vänder den.

Används i: 078 Räven och paraplyet i boken.

```prompt
Character parts sheet for a cute cartoon HEDGEHOG puppet. Image 1 shows the hedgehog: copy its colours and its drawing technique exactly (clean smooth flat wax crayon colour fill with a very subtle fine grain, slightly darker tone of the same colour along the edges, no black outline, thin clean white sticker rim). Image 2 is only an example of the sheet LAYOUT: four separate parts, well apart. Plain white background, parts spaced well apart and not touching. Exactly four parts: 1) top left, large: the hedgehog's body as one round ball, warm dark brown (#7A4528) with a soft, rounded, scalloped spiky edge along the top and the right side and small light brown V-shaped spine marks evenly spread, and a plain smooth cream belly (#F6D7A8) along the bottom, NO legs, NO tail, NO head. 2) top right: the head alone, seen from the front: a round cream face (#F6D7A8), with a cap of dark brown rounded spikes over the top of the head like a fringe, NO ears, NO eyes, NO nose, NO mouth, NO cheeks, completely empty face. 3) and 4) bottom row: two small round hedgehog ears, light brown (#C99560) with a darker brown inner circle, each with a short plain light brown stalk at the bottom for attaching. No text, no shadow, no 3D, no shine.
```
