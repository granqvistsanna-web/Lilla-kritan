# Avsnitt 071 – Silversången (Silverraketen)

Färgsång v2 (`format/fargsang-v2.md`): katten åker silverraketen upp genom tre himlar till månen och hem igen, och hittar sked, ring och raketen. Planen: [plan.md](plan.md) (Regi v1). Storyboarden: [storyboard-v2/storyboard.md](storyboard-v2/storyboard.md).

## Tider

Tre tidsbaser, som i 013 och 012:

- **Sångtid**: tid i `sang.m4a` (3:11,6, oklippt). Orden i [rader.txt](rader.txt).
- **Avsnittstid = sångtid + 8,7** (sångintrot 8,7 s; förspelet spelar under ritintrot, som 008, 2026-12-02; förut + 19,3). Storyboardtabellen är i avsnittstid.
- **Filmtid** = avsnittstid (inget klipps bort i satt-ihop, som i 012).
- **Scentid** (stillbilder): ritintrot 0 = introts slut (avsnittstid 8,7); `scener/cockpit/` 0 = sångtid 22,3; `scener/resan/` 0 = sångtid 23,8 (avsnittstid 43,1).

Räkna om Sannas filmtid till sångtid (− 8,7) innan du letar i koden.

## Scenerna

| Mapp | Storyboard | Sångtid | Status |
|---|---|---|---|
| `scener/kritan-ritar/` | 01a–01c | före sången (10,6 s) | förhandsvisning 2026-12-02. Malins repliker är inte inspelade: scenen hoppar över filer som saknas |
| `scener/cockpit/` | 03d (inne i raketen, Tre, två, ett) | 22,3–23,8 | förhandsvisning 2026-12-02 |
| `scener/resan/` | 03e–04e (motorn tänds, lyftet, refräng 1) | 23,8–41,0 | förhandsvisning 2026-12-02 |
| `scener/kullen/` (DEL 1), `kullen/hemma/` (DEL 2), `kullen/landning/` (DEL 3), samma `kullen/scen.js` | 02a–03c (hålet, katten tittar upp, kawaiiögon 1 av 3, hoppet in genom fönstret) · 05a–05e (Vad är silver?, skeden och ringen som klistermärken, moln) · 10b–10c (landningen, katten skuttar ut och vinkar) | 10,6–22,3 · 41,0–60,6 · 163,0–173,0 | förhandsvisning 2026-12-02. Raketen i mitten (RS 1,05), djuren mindre (327 px) bredvid (Sanna 2026-12-02). Skeden, ringen och filten är ritade i kod tills det finns bilder. 03e (motorn) ligger i resan |
| refräng 2–3, mellanspelet, discot, silverspåret, slutet, outro | 06–09, 10a, 10d–11 | | inte byggt |

Delat: `scener/varld.js` (hjälparna, riggarna, raketen med katten, remsan, kameran, molnen), `scener/papper.js` (raketen på papperet och hålet), `scener/render.mjs` (från 012).

```bash
python3 avsnitt/071-silverraketen/lager/raket.py               # raketen: urklipp, vit kant, fönstret genomskinligt
python3 avsnitt/071-silverraketen/lager/remsa.py               # remsan: himlen kobolt → rosa → rymd i kod
node avsnitt/071-silverraketen/scener/render.mjs avsnitt/071-silverraketen/scener/resan --snabb
node avsnitt/071-silverraketen/scener/render.mjs avsnitt/071-silverraketen/scener/resan 1 4 9 13   # stillbilder i scentid
```
