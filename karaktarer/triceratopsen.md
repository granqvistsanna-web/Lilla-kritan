# Triceratopsen

**Art:** dinosaurie (triceratops), på fyra ben · **Favoritsak:** dinosaurie 🦕 · **Status:** ⏳ Dockarket valt (Sanna 2026-12-18: *"Tri 2"*), riggen klar, gången putsad (2026-12-19), väntar på godkännande

> **Färgen står kvar (Sanna 2026-12-19):** hjälten dinon blev rosa 2026-12-18, så båda är rosa. Sanna: *"Behåll rosa"*. Triceratopsen är den mörkare, rödare rosan; dinon den ljusa med lila kam.

> Första gästen i **Kritans dinoäventyr** ([`format/kritans-dinoaventyr.md`](../format/kritans-dinoaventyr.md)), avsnitt 1 *Var är mamma?* på Ormbunksängen. Kallas alltid **triceratopsen** i det som sägs, aldrig ett namn. Hjälper dinon att räkna till tre (hornen) och bär.
>
> Görs efter receptet för djur på fyra ben: ett dockark i Flow, `rund-spec.json` och `python3 verktyg/djur_rund.py assets/karaktarer/triceratopsen triceratops`. Ben, svans, ögon, kinder och mun i kod. Förlagan för arket är [`rekvisita/dino-fyra.md`](../rekvisita/dino-fyra.md).

**Riggen** (allt i `assets/karaktarer/triceratopsen/`): `dockark.jpeg` är tagning 2 av 4 i `original/` (`jamforelse.jpg`, Google Flow, Nano Banana 2.1, 0 krediter). `rund-spec.json` och `python3 verktyg/djur_rund.py assets/karaktarer/triceratopsen triceratops` ger `cut/`, `triceratops-rigg.json` och `prov.jpg` (vila, gå, äta). Vänd åt vänster.

- **Delarna:** `ora-1` är **kragen** och `ora-2` är **pannhornen** (en bit med båda), båda bakom huvudet. Pannhornen sticker upp ovanför kragen, så de är det första som syns över ormbunkarna och kan vicka för sig. Noshornet är målat på huvudet.
- **Ansiktet i kod:** ögon (275, 498) och (508, 498), r 42; munnen (392, 656), bredd 78, under noshornet; kinder `#D9567A` (mörkare än vanligt, annars syns de inte mot rosa).
- **Svansen** är `dino-fyra`s målade svans, omfärgad till kroppens rosa (`assets/karaktarer/mamma-tuta/skript/omfarga.py`).
- `cut/triceratops-hel.png`: hela figuren med ansikte, för stillbilder (`assets/karaktarer/mamma-tuta/skript/hel.py`).
- **Storlek:** 1,35 gånger dinons höjd (huvudets topp till fötterna, horn och krage oräknade) är **0,709 gånger riggen**, när dinon och lila dinon visas på SKALA 0,5. Kontroll: `assets/karaktarer/mamma-tuta/storlek-rollen.jpg`.
- **Vit kant:** 10 px i riggen, 1,1 % av figurens höjd (919 px), som `dino-fyra`. Svansen 8 px.

**Gången** (2026-12-19, väntar på godkännande): `gang.html` (SVG, `window.render(t)`, 18 s: går in, stannar, äter av en ormbunke, går vidare; `?nara=1` följer fötterna). Provfilmen är `prov/triceratopsen-gang.mp4` (`bash verktyg/rendera-plats.sh bash assets/karaktarer/triceratopsen/prov/rendera.sh`, stegljud `triceratops-steg` och `triceratops-tugg`), och kontaktarken ligger i `prov/kontaktark*.jpg`. Det här ska följa med när gången flyttas till 101:s scen (fframes, `produktion/fframes-bok/src/fyrben.rs` lyfter i dag bara benen):
- **Stegen räknas som steg:** diagonala par (ben-1 + ben-4, ben-2 + ben-3). En fot som bär står still i världen och flyttas bara i luften, med mjuk start och landning (smootherstep). Benet skevas (`skewX`) från klöven upp till höften (y 790), så att klöven står platt och roten stannar under magen. Lutningen blir högst ca 20°.
- **Takt:** varvet 1,4 s, foten bär 60 % av det, lyft 24 px, steglängd 190 px (riggens px). Nästa steg tas när foten hamnat ett halvt steg bakom. Målet är där kroppen är mitt i nästa ståfas, så att hon stannar med benen under sig. Ett ben som blev kvar bakom tar ett litet rättningssteg. När hon sätter fart kommer första steget direkt.
- **Kroppen** sjunker 6 px när ett par landar (benen gör det aldrig) och gungar ±0,5°. Huvudet följer efter 0,1 s, kragen 0,18 s och pannhornen 0,24 s, utan fjädrar. Svansen pendlar ±6° i stegets takt.
- **Ögonen leder 0,2 s:** framåt innan hon går, ner mot ormbunken innan huvudet sänks. Hon andas när hon står och äter.
- **Äta:** huvudet 78 px ner och lutar 7°, två bett med munnen öppen, sedan tugg. Ormbunken står bakom henne, och toppen göms bakom hakan.

## Utseende
- Form: rund och mjuk. Klotrund kropp, ett stort runt huvud framifrån, en stor rundad krage bakom huvudet och tre runda horn: två i pannan och ett litet på nosen. Korta tjocka ben, en kort svans. Ca 1,2–1,5 gånger så hög som dinon.
- Färger *(förslag)*: rosa (`#EF86A8`) med gräddvit mage (`#FFF1C9`), kragen i djupare hallonrosa (`#D45C88`) med ljusrosa prickar längs kanten, hornen gräddvita (`#FFF1C9`).
- Kännetecken: de tre hornen och kragen. Siluetten ska gå att känna igen när bara hornen och kragens överkant sticker upp över ormbunkarna, så pannhornen är en egen del som kan vicka och sticka fram först.
- **Varför rosa:** rosa är komplementfärgen till ormbunksgrönt, så den lyser mest på ängen, och hornen och kragen syns också mot den blå himlen. Gult (dinon och familjen), lila (lila dinon) och havsgrönt (099:s långhals) är upptagna, och korallrött med gräddvita horn är redan röda dinon i 033, en tvåbent trehornad dinosaurie, så gästen får en egen färg.
- Inget vasst: alla hornspetsar är runda som en fingertopp, inga tänder, inga klor.

## Personlighet
- Lugn, stark och snäll. Lite långsam. Bär gärna dinon.

## Röst och repliker
- Röst: inga ord. Djupa, mjuka läten och tugg.
- Ljud: hörs innan den syns: tugg och tunga, lugna steg (`assets/ljud/effekter/triceratops-steg/`, `triceratops-tugg/`; ett dovt steg per landat benpar i gångprovet).

## Cut out-delar
Dockarket har fyra bitar: kroppen som klot, huvudet framifrån med noshornet, kragen och pannhornen som en bit. Allt annat görs i kod.

```delar
round body ball, head from the front with nose horn, frill, brow horns
```

## Prompt
Dockarket görs i Google Flow, Nano Banana 2.1, 16:9, 0 krediter, med `assets/karaktarer/dinon-disa/premium/original/disa-djup.jpg` (tekniken) och `assets/rekvisita/dino-fyra/dockark.jpeg` (arkets uppställning) som referenser.

```prompt
A cute, chubby, gentle triceratops that stands on all fours: a round ball-shaped warm rose pink (#EF86A8) body with a pale cream belly (#FFF1C9), a big wide soft round head seen from the front with chubby cheeks, a big soft rounded frill behind the head in deeper raspberry pink (#D45C88) with a gently scalloped edge and small round pale pink dots, three soft rounded pale cream horns (two on the brow, one small one on the nose) with round blunt tips like fingertips, short thick legs and a short tail, small black oval eyes with one tiny white shine dot each, soft round blush cheeks and a small happy smile, no teeth, no claws, nothing sharp, not scary at all.
```
