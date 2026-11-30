# ABC I – röstkontroll 2026-11-30

**Klart:** Sannas original bevarade, 60 Malin-repliker och åtta Olivia-repliker delade och nivåjusterade. Alla aktiva filer ligger i `assets/ljud/roster/alfabet/abc-i-recept-3/`. Originalnamn, filstorlek, varaktighet och SHA-256 finns i `ljudkontroll/kallor.json`.

## Fördelning

| Röst | Innehåll | Antal | Summerad klipplängd |
|---|---|---|---|
| Malin | Berättelsen, pottan, klossleken och avslutningen | 60 | 86,864 s |
| Olivia | Fem I-toner samt I, i, igelkott/is/igloo | 8 | 9,083 s |

Metadata: `malin-klipp.json`, `olivia-klipp.json` och `ljudning-klipp.json`. Den sista listan är samma tre ljudningsfiler som ingår i Olivias lista och ska inte räknas dubbelt.

## Delning och nivå

Malin delades med `verktyg/dela-tagning.py`. Den automatiska gränsen mellan `p-hmm` och `p-vem` kapade hmm-ljudet. Båda råklippen gjordes om med gräns **12,48 s** i originalet, inne i en uppmätt paus 12,26–12,69 s. Den nya gränskontrollen ger inga fel; se `ljudkontroll/korrigering-qa.json`. Övriga 58 klipp gav inga gränsanmärkningar i den ursprungliga kontrollen. Gamla råklipp är bevarade separat.

Olivias fem bokstavstoner delades efter pauserna och ordningen i `olivia-i-recept-3.txt`. Alla åtta snitt finns i `ljudkontroll/olivia-snitt.json`. Varje ton och ljudningsrad är en separat fil; ja- och nej-tonernas interna pauser är bevarade.

Aktiva AAC-klipp är nivåjusterade och avkodade på nytt för mätning. Högsta true peak **−3,3 dBTP**; sample-toppar **−7,0 till −3,3 dBFS**. Inget tyst klipp och ingen saknad fil. Nivådata finns i `ljudkontroll/normalisering.json`. Filmens samlade ljudstyrka kan kontrolleras först när tidslinjen och mixen finns.

## Textkontrollens gränser

Malins 60 klipp har maskinellt jämförts mot manus. Fulltagningens text och ordtider finns i `ljudkontroll/malin-transkription.json`. Lösryckta ”Is!” blev bland annat ”Peace” och ”Ease” i texttolkningen, medan hela tagningen ger ”Is!”. Även ”Is börjar också på I” och ”Var är igelkotten nu?” återges korrekt med sammanhang. Det är inte konstaterade uttalsfel.

Olivias fulltagning fick upprepade I i Whisper och används inte som facit för klippgränserna. Separat texttolkning av ord-delen ger de tre förväntade orden; se `ljudkontroll/olivia-ord-transkription.txt`. Kort och långt i samt tonernas uttryck behöver bedömas genom lyssning, inte genom transkription. Ingen omtagning är beställd.

## Produktion efter bildgodkännandet

Sanna godkände isen och igloon och beställde filmbygget 2026-11-30. Scenen är byggd och alla 68 unika röstklipp används. Browserkontrollen ger inga saknade filer, sidfel, varningar eller otillåtna talöverlappningar. Den instrumentala discomusiken återanvänds enligt I-manuset; någon I-sång har inte genererats.

Förhandsfilmen är 266,2 s, 960 × 540 och 15 fps, med 3992 bildrutor och AAC-ljud. Slutmixen mäter −15,0 LUFS, true peak −1,6 dBTP. Råmixen är bevarad i `aldre/abc-i-recept-3-fore-ljudmix.mp4`. Se `granskning/slutmix.json` och `granskning/mp4.json`. Maskinell röstkontroll är inte ett konstnärligt godkännande av uttryck eller uttal.
