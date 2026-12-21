# Nallen i 3D (Meshy, 21/12)

Sanna 21/12: *"instead of cat for kritans resa i would like to try a cute teddy"*. Referens: `nalle-referens.webp` (framifrån, T-pose), `nalle-sida.webp`, `nalle-bak.webp`: brun nalle i röd t-tröja, utan ögon (ansiktet ritas i kod som kattens), ljus nosplatta, liten svanstofs.

- Modell: multi-image-to-3d från de tre bilderna, Meshy 7.5, T-pose, remesh 60 000 trianglar, task `01a299d7-abc7-7669-90b6-5c6ad49f5552` (30 krediter). `nalle.glb`, `nalle-preview.png`.
- Riggkoll biped, inga anmärkningar (1 kredit). Rigg 0,95 m (som katten), Mixamo, task `01a299d9-6a45-775b-b5ad-24619bfd3505` (5 krediter): `nalle-rigg.glb`, `nalle-gang.glb`, `nalle-spring.glb`.
- Riggtestet är kattens sida: `../katt/index.html?figur=nalle` laddar filerna `nalle-*` här. Där skiljer sig nallen: fyra färger i den platta texturen (päls, tröja, nosplatta, trampdynor), röda prickar från tröjan målas bruna på huvudet, huvudet räknas från 60 cm (armarna når 58 cm), ögonen `0.5,0.3` utanför nosplattan och nosen `-0.04` överst på den.
- Öron- och svansben: `node ../katt/katt-diag.mjs diag.json figur=nalle` och `python3 nalle-ben.py diag.json nalle-ben.json` (runda öron uppe i hörnen, 5 cm helt, blandat till 9 cm; svanstofsen 6 cm).
- Till Kritans resa: `node produktion/kritans-resa/savann-prov/exportera-katt.mjs nalle` → `fframes/data/nalle.*`, sedan `cargo … --features nalle` (se savannprovets README).

## Tyg och ansikte (21/12)

- **Tyget** (Sanna 21/12: *"more fabric material for teddy"*): `nalle-tyg.py` bakar en normalkarta (`fframes/data/nalle-tyg.png`) ur nallens egen yta: varje texel får sin 3D-punkt, höjden är 3D-brus (plysch: tussar ca 9 mm och fibrer ca 2,5 mm; tröjan: stickade maskor i smala lodräta rader), och lutningen skrivs i tangentrummet (dP/du, dP/dv, som renderaren räknar). Den sitter fast på kroppen och syns bara i ljuset (masken), inget korn i bild. `python3 nalle-tyg.py <nalle.glb> <ut.png> [styrka i m, 0.0032]`; `TYG=0.5` vid renderingen gör den svagare. Kör om efter varje ny export.
- Tröjan fick ett eget neutralt ljus i filmen: det varma ljuset ändrar knappt rött, så skuggan och maskorna syntes inte.
- **Ansiktet** (Sanna 21/12: *"just black eyes, higher nose"*, *"eyes closed line look very thick"*): svarta knappögon med en glimt (ingen ögonvita), nosen överst på nosplattan (`nos` 0.06), tunnare linje när ögonen är stängda (glad och blink).

## Platt klistermärke, lugn rörelse, ansiktet som bilden (21/12, senare)

Sanna 21/12: *"need to polish nalle it looks very odd … maybe white rim and flat look and minimal movement, no wave"* och *"match face better to model"* (nalle-ansikte-referens: små runda svarta ögon i höjd med nosplattans överkant, stor mörk oval nos, enkelt leende, runda rosa kinder).

- **Platt:** i filmen bara den platta färgen, konturen och ansiktet, inget 3D-ljus (toon, glans, ao, krita, sammet, tröjljuset och tygkartan används inte för nallen). Tygkartan ligger kvar om ljuset kommer tillbaka.
- **Vit kant:** 12 px (vita-kanter: 3 px + 1 % av ca 900 px), runt figuren och ansiktet.
- **Lite rörelse:** hela posen blandas mot en stilla grundpose vid rutan, `RORELSE` = 0,3 av kattens rörelse; ingen vinkning.
- **Ansiktet:** ögonen `0.44,0.2`, hälften så stora som kattens, svarta med en liten glimt; nosen oval 0,16 × 0,10 HB; leendet i nosens mörkbruna; kinderna rundare och tydligare (0,6).

## Sittpose ur Meshys bibliotek (21/12, senare)

Sanna 21/12: *"polish pose so sitting position and arms look more natural"*, *"look at meshy existing animations presets"*. Av Meshys 677 biped-handlingar passade **Sitting Clap** (action 354) bäst: sitter rak med tassarna på knäna och klappar sedan (jämfört med Chair Sit Idle, Sit Cheer, Look Back and Sit, Sit and Doze Off, Sit on Chair Arms Crossed). Task `01a299f0-041b-7445-9236-7a3c63151899` (3 krediter), `nalle-sitt-klapp.glb`.

- `python3 nalle-sitt.py nalle-sitt-klapp.glb ../../kritans-resa/savann-prov/fframes/data/nalle-sitt.json` bakar ledernas lokala rotationer (101 bilder, 30/s).
- I filmen är bild 0 nallens sittpose (utom höften), och bild 8– spelas på armarna när klistermärket poppar (0,8 s, in och ut på 0,25 s). `NALLE_POSE=sänkt,lutning` för prov.
- **Tröjans flimmer** (*"t-shirt is a bit flickery"*): färgfälten i nallens platta textur jämnas med vanligaste färgen i 9 × 9 (småprickar och taggiga kanter vid kragen borta), och konturskalet ligger 6 cm bakom i stället för 3, så att det inte sticker fram vid fållarna.
- **Kritljus** (*"add some subtle crayon texture highlight to bear"*): ljusbildens ljusaste del (över 0,9) blir korniga kritdrag i varm vit, 25 % (`NALLE_LJUS=`), stilla korn.
- **Klappen borttagen** (*"clap looks bad"*) och nallen tittar ut genom rutan mot djuren, huvudet vänt 20° (*"have bear look out of window"*, `NALLE_TITT=`); vid 35° och mer blev det nästan profil.
- ~~Egen klapp~~ (*"hand dont touch on clap"*): Meshys klapp låg nere i knät, utanför bild, och nallens armar är för korta för den. I stället armarna fram (−55°) och in (115°), underarmarna upp (−60°), axlarna lyfta 25°, och tassarna öppnas 30° och möts framför bröstet tre gånger när klistermärket poppar. `NALLE_KLAPP=fram,in,underarm,öppen,upp` för prov. Sittposen är fortfarande Meshys bild 0.
- **Rosa ränder** (*"try to add some pink crayon stripes to teddy t.shirt"*, *"make stripes look more natural and follow shirt"*): ritade i texturen efter kroppens form i bindposen (`index.html`), vågräta runt kroppen och runt armen på ärmarna (|x| > 0,2 m), #F7A8C4, 2,2 cm breda var 6,5 cm, med lätt ojämn kritkant och korn. `?rand=avstånd,bredd`, `?rand=0` stänger av. Första provet (platta ränder i bilden) följde inte tröjan.
- **Kritskugga** (*"add a bit of crayon texture shadow to teddy"*): ljusbildens mörka del (under 0,6) blir korniga varmbruna kritdrag (#7A3E22) som multipliceras, 30 % (`NALLE_SKUGGA=`).
- **Pälsdrag** (*"add some crayon strokes that should look like teddy fur, very subtle"*): korta kritdrag i texturen, ±7 % ljushet, bara på pälsens färg (`?pals_drag=`, 0 stänger av).
- Ränderna följer nu hela tröjan ner till fållen (magen räknas inte som ärm: ärm bara över 0,47 m).
- **Vita smala ränder** (Sanna 21/12: *"change stripes on t-shirt to thinner and white"*): krit-vit #FFF9F0, 1,2 cm breda (förut rosa, 2,2 cm).
