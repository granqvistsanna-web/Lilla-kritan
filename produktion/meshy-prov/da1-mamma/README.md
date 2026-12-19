# DA-1 mamma i 3D (Meshy, 2026-12-19)

Dinons mamma i 101 Var är mamma, gjord som den rosa dinon (`../da1-dino/`): en ansiktslös leksaksbild i Flow → Meshy → ommeshad → riggad som fyrbent. Ansiktet ritas i 2D ovanpå.

- `mamma-referens.jpg`: Flow-bilden (slät matt vinylleksak, lila, inget ansikte, lång svans). Sanna valde den här tagningen.
- `mamma.glb`: rå modell. Meshy 7.5 (`latest`) + Meshy 7-textur. Task `01a2902b-38d3-754d-81f2-338554a2190e`.
- Ommeshad till ca 60 000 trianglar: task `01a2902b-e00f-74d8-b454-0a08316c82f7`.
- Riggkoll: fyrbent, animerbar (task `01a2902c-fda0-73bd-a901-90f2628f9c4e`).
- `mamma-rigg.glb`: riggad som fyrbent. Task `01a2902d-1f91-718b-87d0-eb76d196ed5a`.
- `index.html`: three.js-provet, kopierat från dinons, med mörklila kontur `#5e3a86`. `?rigg` visar den riggade modellen. 2D-ansiktet är inte placerat än (`?ogon=` som hos dinon).
- `stills/`: `node produktion/three-rum/render.mjs produktion/meshy-prov/da1-mamma 0 1 --fraga "rigg"`.

Krediter: 30 (modell) + 5 (ommesh) + 1 (koll) + 5 (rigg) = 41.
