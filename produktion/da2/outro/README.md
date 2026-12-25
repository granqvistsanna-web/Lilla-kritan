# Dinolands outro: prenumerera-kortet på ängen

Sanna 2026-12-25: *"add outro version that matches dinoland better"*. **Godkänt 2026-12-25** (*"Ja, använd det"*). Det vanliga kortet (`produktion/youtube/prenumerera/`) finns kvar orört och används i alla andra serier.

6,7 s, lika långt som det vanliga kortet, så att det kan bytas rakt av i en film. Samma ljudnivå också, −32,7 LUFS (`rendera.sh` höjer effekterna 3,6 dB, ändra med `LYFT=<dB>`).

| Tid | Vad händer |
|---|---|
| 0–0,7 | kritringen öppnar sig ur svart på ängen från Dinoland 1, rosa dinon står till vänster |
| 0,95–2,0 | kritan klottrar knappen i himlen, hon följer den med blicken |
| 2,0–2,8 | knappen får vit kant som introts titel, ordet poppar, klockan poppar |
| 2,85–3,45 | hon skuttar och puttar på knappen med huvudet, klockan ringer |
| 3,5–4,3 | hon tittar på barnet, glad, svansen viftar |
| 4,3–6,25 | kritringen sluts runt hennes ansikte, sedan svart |

- **Samma som i Dinoland:** himlen, ängen, riggen och ansiktet ur `../dinon-sitter-fast/bas.html` (ändras aldrig), introts röda (`#C8364A`), Fredoka 700, vit kant och vinröd skugga. Ingen Fia, inga blommor, ingen blå himmel.
- **Klockan** är gjord i Google Flow med Dinoland 1:s palm som stilreferens (0 krediter): `bilder/original/klocka.jpg`, friläggs med `python3 bilder/frilagg.py`.
- **Skuttets höjd räknas ut** i hennes egen pose, så att huvudet precis når knappens underkant. Flytta knappen eller kameran och det stämmer ändå (`--tider` visar talen).
- **three.js och inte fframes:** rosa dinons rigg och ansikte finns bara i basens scen.

```bash
bash produktion/da2/outro/rendera.sh        # 1080p med ljud; en, de eller pl efter för de andra språken
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/outro 1.5 3.15 5.6     # stillbilder
```

`../hel.py`, filmernas `rendera-snabb.sh` och `../stenar-till-frukten/rendera-sprak.sh` använder det här kortet. Filmerna (mp4) ligger inte i git: gör om dem med kommandot ovan om de saknas.
