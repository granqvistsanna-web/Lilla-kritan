# Musikvideo i boken – recept (utkast)

Nytt recept från [081 Lilla morot](../avsnitt/081-lilla-morot-i-boken/manus.md) (Sanna 2026-12-13: *"detta blir lite speciellt och nytt recept eftersom det är en musikvideo"*). **Inte godkänt än**, det prövas på 081. Boken, ljuset och figurerna är samma som i [Kritans bok](kritans-bok.md). Här står bara det som skiljer.

## Sången styr

| | Kritans bok | Musikvideo i boken |
|---|---|---|
| Berättare | Malin | ingen, bara sången |
| Längd | 4–5 min | sångens längd + ca 2 s före och 3 s efter |
| Tider | ur replikerna | ur sångens **ord och takt** (`storyboard/takt.mjs`) |
| Musik | bokens vaggvisa | bara sången, oförändrad och hel |
| Kritan | ritar saker | ritar inte |
| Ljudeffekter | tydliga | få och svaga, under sången |

## Så görs den

1. **Mät sången.** Orden med whisper, takten med librosa. Skriv båda i `takt.mjs`. Filmtid = sångtid + `FORE` (2 s). **Ingen bok i bild** (Sanna 2026-12-13: *"the style of kritans bok but no book"*): samma papper, krita, kanter och ljus, men inget bord, ingen pärm och inget uppfällande. Filmen börjar i hela landskapet och kameran åker in.
2. **En handling per rad.** Det som sjungs syns på ordet: spaden går ner på *"gräv"*, solen ler på *"lyser"*.
3. **Refrängen är en fast koreografi.** Samma rörelser i samma ordning varje gång, så att barnet kan härma. I 081: hukar, växer på *väx*, växer till på andra *väx*, sträcker sig högt på sista ordet.
4. **Något förändras under sången.** Refrängen ser likadan ut, men saken har blivit större.
5. **Bildlista:** 3–5 s per bild. Refrängen växlar mellan en bild på hela figuren och en närbild på det som växer. Kameran **glider vidare** mellan bilderna i stället för att klippa (ner i jorden, upp till solen), och figuren skuttar till nästa plats. Högst några få klipp, på en radstart (Sanna 2026-12-13: *"more smooth transitions and variations … nice flow and pacing"*).
6. **Takten i allt, men lugnt.** Figur, träd och blommor gungar på slaget. Inga studsar utöver skutten på utvalda ord.
7. **En bild med bara saken:** i 081 dansande morötter på ren botten (`morotscen()`), samma koreografi som figuren. Dit och därifrån går kritirisen (`in: 'iris'` i `verktyg/kamera3d.mjs`).
8. **Inga gnistor.** Sanna 2026-12-13: *"no sparkles"*.
9. **Slutet:** dans och vink när sången tonar ut, sedan sluter sig kritringen runt figuren, till svart (`KAM.irisVid`).

## Marken i genomskärning

Sanna 2026-12-13: *"can we have just ground and look inside ground instead?"* och *"only show underground when zoom in there not all the time"*. Ingen odlingslåda och ingen lucka. Marken är vanligt gräs med ett brunt land. Under den finns ett snitt genom jorden med frö, rot och morot, och en gräsbacke framför täcker det (`marken()` i 081:s `storyboard/uppslaget.js`).

- **Underjorden syns bara när kameran zoomar ner i den.** Gräsbacken öppnar sig i en vinglig rundel med kritkant runt fröet medan kameran åker ner (vyn `rot`) och sluter sig på vägen upp (`underjord()` i `boken.js`, `OPPNING` i `uppslaget.js`).
- Ingen vit kant där ovansidan möter snittet, den går tvärs över fötterna. En svag skugga räcker.
- När något dras upp: rakt upp tills det är helt ute, först sedan vrids det i famnen.
- Det som gungar på marken lyfts lite, så att hörnen inte går ner i gräset.

## Grindar

1. Sången mätt och stillbilder (en per rad) → 2. förhandsvisning med sång och `--kontroll` → 3. slutrendering i molnet, prenumerera-kort, outro, miniatyr och YouTube-text.
