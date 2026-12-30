# Kartan och Gissa flaggan (prov 2026-12-30, inte godkänt)

Två korta inslag till mixen av länderresorna i Kritans resa. Receptet: [`format/kritans-resa-kartan.md`](../../../../../format/kritans-resa-kartan.md). Sanna 30/12: *"Bygg provet"*.

```bash
bash produktion/youtube/mix/lander-mix/karta/bygg.sh indien
```

Ger `film/karta-indien.mp4` och `film/flagga-indien.mp4` (utan musik, som mixens andra spel) och `film/prov-indien.mp4` (båda i rad med mellanrummets musik lågt under, bara för granskning).

| fil | vad |
|---|---|
| `prep.py` | landets kontur på världskartan: kusten ur kartbilden, gränsen inåt land en månghörning per land (`LAND`). `--prov <fil.png>` visar konturen på kartan |
| `src/lib.rs` | båda klippen: tiderna, kritans väg, flaggan (`land()`: mått, färger, fältet som fattas och de tre färgklickarna) |
| `rost-<land>.txt` | Malins repliker, spelas in med `python3 verktyg/eleven-repliker.py <rost.txt> rost/<land> --sprak sv`. En replik som saknas blir en textremsa |

**Nytt land:** månghörningen i `prep.py`, flaggan i `land()`, `rost-<land>.txt`. Fälten är rektanglar och ränderna vågräta, vilket räcker för Indien och Polen. Kubas trekant och Australiens stjärnor behöver banor och en egen ritväg för kritan.

**Inte med i provet:** djuret som tittar fram bakom flaggan i Gissa flaggan (139 har inga bilder än), flaggorna som samlas på kartan (Indien är första landet) och kritövergången till bussintrot.
