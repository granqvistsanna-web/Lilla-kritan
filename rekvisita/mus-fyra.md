# Musen (fyra ben, rund)

En liten grå mus: kroppen som klot, stora runda öron med rosa insida, ljus mage, rosa nos och en lång, mjukt böjd rosa svans. Gjord 2026-12-13 för att nos, ben och svans ska gå att röra och ögonen sitta rätt (Sanna: *"polish placement of mouse eyes. maybe we need another mouse and igelkott where its easier to animate rig nose and legs"*, *"and tails"*). ✅ Godkänd av Sanna 2026-12-13.

**Riggen** (allt i `assets/rekvisita/mus-fyra/`): ett dockark, `dockark.jpeg` (tagning 1 av 4 i `original/`, Google Flow, 0 krediter), med kropp, huvud och två öron. `rund-spec.json` och `python3 verktyg/djur_rund.py assets/rekvisita/mus-fyra mus` ger `cut/`, `mus-rigg.json` och `prov.jpg`. Ben och svans ritas i skriptet. Ögon, kinder, nos och mun ritas i scenen.

**I scenen:** `djur.js` i `avsnitt/078-raven-och-paraplyet-i-boken/storyboard/`: blickar, mun, huvud, öron, nosen som vickar, ben och svans. Riggen är vänd åt vänster, `hoger` vänder den.

Används i: 078 Räven och paraplyet i boken.

```prompt
Character parts sheet for a cute cartoon MOUSE puppet. Image 1 shows the mouse: copy its colours and its drawing technique exactly (clean smooth flat wax crayon colour fill with a very subtle fine grain, slightly darker tone of the same colour along the edges, no black outline, thin clean white sticker rim). Image 2 is only an example of the sheet LAYOUT: four separate parts, well apart. Plain white background, parts spaced well apart and not touching. Exactly four parts: 1) top left, large: the mouse's body as one almost perfectly round ball, soft light grey (#A9AEB8) with a cream belly patch (#FBE9CF) at the lower left, smooth round outline all the way around, NO legs, NO tail, NO head, nothing sticking out. 2) top right: the head alone, seen from the front: a wide, soft, rounded head shape in the same light grey, a little narrower at the bottom, with one lighter cream rounded muzzle area low in the middle, NO ears, NO eyes, NO nose, NO mouth, NO cheeks, NO whiskers, completely empty face. 3) and 4) bottom row: two big, perfectly round mouse ears, light grey with a big pink inner circle (#F3B6BE), each with a short plain grey stalk at the bottom for attaching. No text, no shadow, no 3D, no shine.
```
