# Språkkontroller 29 december 2026: 107 Bussen till djungeln på engelska, tyska och polska

**Ingen människa har lyssnat på filmerna än**, och ingen med tyska eller polska som modersmål. Allt nedan är kollat av maskin (whisper, `qa-uttal.py`, `qa-film.sh`, rutkontroll) och, för tyska och polska, av en Claude-subagent som inte sett arbetet.

| Kort | Film | Längd | LUFS | Egna kontroller | Extrakontroll | Status |
|---|---|---|---|---|---|---|
| `107-en` | `produktion/kritans-resa/nalle-flow/film/avsnitt-107-en.mp4` | 292,2 s | −14,9 | qa-film utan flaggor, 60 repliker på plats, rutkontroll ren | hela filmen utskriven och jämförd med manus | granska |
| `107-de` | `produktion/kritans-resa/nalle-flow/film/avsnitt-107-de.mp4` | 288,8 s | −15,1 | qa-film utan flaggor, 60 repliker på plats, rutkontroll ren, fyra rader omtagna (02, 03, 24, 59) | första rundan: *Tschüss* i rad 59 lät som *Tschiss*, omtagen. Omkontroll: inga flaggor | klar, men sidan visar den förra versionen (pagar) |
| `107-pl` | `produktion/kritans-resa/nalle-flow/film/avsnitt-107-pl.mp4` | 286,4 s | −15,3 | qa-film utan flaggor, 60 repliker på plats, rutkontroll ren, två rader omtagna (12, 52) | första rundan: en trasig ruta vid 1:43,5, rättad i alla tre. Omkontroll: inga flaggor. Uttalskontrollen är inte kalibrerad för polska | klar, men sidan visar den förra versionen (pagar) |

## Bra att veta

- **Nallens svenska ord:** *mums*, *tack* och *hej då* är bytta mot ljud utan ord på alla tre språken (`OJ` i `ljud/bygg-gard.py`). *Oj* är kvar på polska, där är det ett vanligt ord. Gäller även kommande resor som går genom `bygg-gard.py`.
- **Rutan vid klippet:** i sengångardelen (18,80 s) klippte nallen en ruta före bakgrunden. Rättat i språkversionerna (`en-karta.mjs`). Den svenska 107 har samma ruta kvar vid 1:43,3 och är inte ändrad.
- **Polska prenumerera-kortet** (`kort/kort-resa-pl.mp4`) hade en svart ruta när irisen stängs (ruta 172). Rättat i kortet, det gamla ligger kvar som `kort-resa-pl-forra.mp4`. Polska filmer som satts ihop med kortet före kl. 17:20 den 29/12 kan ha den svarta rutan.
- **Skylten Dżungla:** ż räknas inte med när introt mäter skyltens bredd. Löst med två hårda mellanslag efter namnet i `bygg-en.sh`. Kan hända fler polska namn med ż, ś, ź, ć, ń, ą eller ę och utan ł.
- **Feedbacksidan:** de slutliga tyska och polska filmerna är inte uppladdade. Releasen `forhandsvisningar-3` är full (1 000 filer), en ny behövs.
