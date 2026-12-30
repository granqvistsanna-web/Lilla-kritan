# Kartan och Gissa flaggan (prov 2026-12-30, inte godkänt)

Två korta inslag till mixen av länderresorna i Kritans resa. Receptet: [`format/kritans-resa-kartan.md`](../../../../../format/kritans-resa-kartan.md). Sanna 30/12: *"Bygg provet"* (Indien) och *"Bygg de tre andra"* (Australien, Kuba, Polen).

```bash
bash produktion/youtube/mix/lander-mix/karta/bygg.sh            # alla fyra
bash produktion/youtube/mix/lander-mix/karta/bygg.sh kuba       # ett land
```

Ger per land `film/karta-<land>.mp4` och `film/flagga-<land>.mp4` (utan musik, som mixens andra spel) och `film/prov-<land>.mp4` (båda i rad med mellanrummets musik lågt under, bara för granskning).

| fil | vad |
|---|---|
| `prep.py` | kartan (`data/varldskarta-lander.jpg`: introts karta med Kuba inlagd) och landets kontur på den: kusten ur kartbilden, gränsen inåt land en månghörning per land (`LAND`). `--prov <fil.png>` visar konturen på kartan, `--karta` gör om kartan |
| `src/lib.rs` | båda klippen: tiderna, kritans väg, flaggan (`land()`: mått, färger, fälten som banor, vad kritan fyller före frågan, fältet som fattas och de tre färgklickarna) |
| `rost-<land>.txt` | Malins repliker, spelas in med `python3 verktyg/eleven-repliker.py <rost.txt> rost/<land> --sprak sv`. En replik som saknas blir en textremsa |
| `bygg.sh` | `ORDNING` är ländernas ordning i mixen. Flaggorna från länderna före sitter kvar på hela kartan (`FORE`) |

**Rösten:** *"Titta, kartan!"*, *"En flagga!"* och *"Vilken färg fattas?"* är samma inspelning i alla länder (kopierad från Indien). Kuba har Australiens *"Blå … vit … och röd."* och *"Blå, vit och röd."*, Polen har Kubas *"Röd!"*. `eleven-repliker.py` skriver över allt i filen den får, så spela in ett urval ur en tillfällig fil med bara de raderna.

**Nytt land:** månghörningen i `prep.py`, flaggan i `land()`, `rost-<land>.txt` och platsen i `ORDNING`. Ett land som är smalt eller litet zoomas högst 4 gånger (`ZOOM`), och ligger landet vid kartans högerkant byter land och flagga sida av sig själva.

**Inte byggt:** djuret som tittar fram bakom flaggan i Gissa flaggan, och kritövergången till bussintrot (den hör till mixbygget).
