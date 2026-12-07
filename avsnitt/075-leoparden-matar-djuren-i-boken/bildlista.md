# Bildlista – Avsnitt 075 Leoparden matar djuren i boken (grind 2)

Bara det som är nytt. Allt annat finns, se *Uppslaget – korten* i [`manus.md`](manus.md). Sommar i Kritans bok, inte bakgrunden `bakgrunder/bondgarden` (Sanna 2026-12-06).

Alla i Flow 2026-12-06 (Nano Banana, 0 krediter), 4 tagningar var i `grind2/original/<sak>-v1…4.jpeg`, sida vid sida i `grind2/<sak>-jamforelse.jpg`. Stilförlagor: bokens `trad-var-1.png` och `sol-bok.png` (hötussen: `morot.png`, tråget: `skottkarra.png`, så att de passar ihop med det som ligger i kärran).

| # | Vad | Hamnar i | Status |
|---|---|---|---|
| 1 | **Ladugården** (kritans teckning 1, pärmens siluett) | `assets/rekvisita/ladugard/`, `rekvisita/ladugard.md`, kontur med `verktyg/kontur.py` | ✅ tagning 2 (Sanna 2026-12-06, *"Yes, suggestions"*). `cut/ladugard.png`, kant 9 px, kontur med 6 detaljstreck (`grind2/ladugard-kontur.jpg`) |
| 2 | **Staketet** | `produktion/three-rum/popupbok/bilder/staket.png` | ✅ tagning 1. `staket.png` (928 × 524), luckorna genomskinliga, jämn vit kant 5 px runt träet (ritad i kod, `tunn_kant.py` fyllde luckorna) |
| 3 | **Hötussen** (i kärran, till kon) | `assets/rekvisita/hotuss/` | ✅ tagning 3. `cut/hotuss.png`, kant 6 px |
| 4 | **Höstacken** | `produktion/three-rum/popupbok/bilder/hostack.png` | ✅ tagning 1. `hostack.png`, kant 7 px |
| 5 | **Tråget** | `produktion/three-rum/popupbok/bilder/trag.png` | ✅ tagning 3. `trag.png`, kant 4 px |
| 6 | **Leoparden i bondgårdskläder** (hängselbyxor och halmhatt). Bilden är bara förlagan: kläderna klipps ut som egna urklipp ovanpå riggen (som pannbandet i 064), Lova själv ändras inte | `assets/karaktarer/leoparden-lova/klader/` | ✅ tagning 2. `klader/lova-klader.png` (förlagan), kläderna klipps ut i grind 6 |
| 7 | Skottkärran (teckning 2) | finns: `assets/rekvisita/skottkarra` med kontur | ✅ |
| 8 | Äpplet, moroten | finns: `applet-rott`, `morot` | ✅ |
| 10 | **Hönan, tvåbent v2** (ny statist i stället för `hona-brun`, Sanna 2026-12-06 *"Yes, new hen"*). Flow, stilförlagor grisens och kons ansiktslösa bilder, 4 tagningar i `grind2/original/hona-v1…4.jpeg`, bredvid kon, grisen och lammet i `grind2/hona-jamforelse.jpg` | `assets/karaktarer/honan-hedda/`, [`karaktarer/honan-hedda.md`](../../karaktarer/honan-hedda.md) | ✅ tagning 2 (Sanna 2026-12-06, *"Take 2"*). `premium/hedda-faceless.png`, kant 10 px |
| 9 | Kornen, ägget, ljudkrumelurerna, siffrorna | kod | ⏳ |
| 10b | **Djuren på fyra ben i trekvart, riggade** (ersätter tvåbenta `honan-hedda` och de tidigare djuren, Sanna 2026-12-06 *"i want the animals to be animals on all fours"*, riggarna *"Yes, approved"*) | [`rekvisita/ko-fyra.md`](../../rekvisita/ko-fyra.md), [`gris-fyra.md`](../../rekvisita/gris-fyra.md), [`lamm-fyra.md`](../../rekvisita/lamm-fyra.md), [`hona-fyra.md`](../../rekvisita/hona-fyra.md); riggprov [`rigg-prov/`](rigg-prov/) | ✅ |
| 11 | **Lerpölen** (uppslag 3, grisen) – ny för ett uppslag per djur ([`omtag-uppslag.md`](omtag-uppslag.md)) | `produktion/three-rum/popupbok/bilder/lerpol.png` | ✅ tagning 3 (Sanna 2026-12-06, *"Puddle 3"*), kant 8 px, original i `popupbok/bilder/original/075/`, alla i `grind2/lerpol-jamforelse.jpg` |
| 12 | **Hönshuset** (uppslag 5, hönan) | `produktion/three-rum/popupbok/bilder/honshus.png` | ✅ tagning 3 (Sanna 2026-12-06, *"hen house 3"*), kant 8 px, alla i `grind2/honshus-jamforelse.jpg` |
| 14 | **Kycklingarna** (Sanna 2026-12-06 *"hen has many little chicks too"*): fem små efter hönan, trekvart som hönan, ögonen i kod. Flow, stilförlagor hönans och lammets tagningar, 4 tagningar i `grind2/original/kyckling-v1…4.jpeg`, bredvid hönan i `grind2/kyckling-jamforelse.jpg` | [`rekvisita/kyckling-tre.md`](../../rekvisita/kyckling-tre.md), `assets/rekvisita/kyckling-tre/cut/kyckling-tre.png` | ✅ tagning 3 (Sanna 2026-12-06, *"Chick 3"*) |
| 13 | Äppelträdet (uppslag 3), blommorna och kullen (uppslag 4) | finns: `trad-var-1…3.png` + `applet-rott`, `blommor.png`, `kulle-fram.png`/`kulle-bak.png` | ✅ |

Alla ark i en bild: [`grind2/alla-grind2.jpg`](grind2/alla-grind2.jpg). Flow tog inte formaten 1:1 och 16:9 den 6/12, så tagningarna har Flows standardformat (kvadratiska). Prompterna för ladugården och hötussen står i `rekvisita/ladugard.md` och `rekvisita/hotuss.md`, de andra i Flow-jobben (`flow-mcp-out/lk-075-bondgard-c`). Originalen till bokens kort ligger i `popupbok/bilder/original/staket-1…4`, `hostack-1…4`, `trag-1…4`.

**Alla kort ihop:** [`grind2/landskapskort.jpg`](grind2/landskapskort.jpg), en platt skiss av uppslaget med djuren och leoparden i kläder. Hönan är den nya tvåbenta (`honan-hedda`), inte `hona-brun`.

## Uppslagen omgjorda (Sanna 2026-12-07)

Granskningssidan [`granska/`](granska/) (den riktiga boken, korten flyttbara) gav läget i [`storyboard/uppslag-layout.json`](storyboard/uppslag-layout.json), som scenen läser. Ladugården 1,0 hög, en sak per sort i en storlek, varje korts fot mätt ur bilden (`fotSank` i `uppslaget.js`), uppslag 6 som uppslag 1 men traktorn bakom staketet till vänster. Nya bilder i Flow (0 krediter), original i `produktion/three-rum/popupbok/bilder/original/075/`:

| Vad | Fil | Tagning |
|---|---|---|
| Fältkullar, enkla (bakgrund på alla uppslag; 1 och 6 som ett långt band utan de gröna kullarna) | `popupbok/bilder/faltkullar.png`, `faltkullar-lang.png` | B4 (Sanna *"B4"*); alla i `granska/flow/faltkullar-enkel-jamforelse.jpg`, den detaljerade i `original/075/` |
| Tråget med höet i | `popupbok/bilder/tragho.png` | 3 |
| Äppelskruttet som ligger ner | `popupbok/bilder/skruttligg.png` | 1 |
| Korgen med ägg i halm (hönsgården) | `popupbok/bilder/korg-agg.png` | 2 (Sanna *"basket needs some polish"*) |
| Traktorn | `assets/rekvisita/traktor-gron-v2` | v2 (Sanna *"tractor v2"*) |
