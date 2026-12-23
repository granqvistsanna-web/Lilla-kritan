# Gissa ljudet: musikinstrument (16:9, sv + en)

Tio instrument i formatet `format/gissa-ljudet.md`. Texterna i `plan.md`, `rost(-en).txt`, `youtube.md`. Kod, musik och ihopsättning följer `../gissa-ljudet-hemma/`.

```bash
bash produktion/youtube/mix/gissa-ljudet-musikinstrument/fframes/rendera.sh && bash verktyg/rendera-plats.sh bash produktion/youtube/mix/gissa-ljudet-musikinstrument/satt-ihop.sh
```

| Vad | Var |
|---|---|
| Bilderna | `assets/rekvisita/gissa-ljudet-musikinstrument/` (`bygg.py` gör vit kant, lösa delar och kritsiluett ur `original/`) |
| Rösterna | `assets/ljud/roster/gissa-ljudet-musikinstrument(-en)/`, 20 repliker per språk, inspelade 2026-12-22 (`verktyg/eleven-repliker.py`). "Vad låter så?" är `roster/vad-later-sa-1` och finns |
| Ljuden | `ljud.py` och `toner.py` (fria inspelningar, CC0, och två ur ElevenLabs i `kallor/`): se `ljud.md` |
| Hur instrumenten spelar och lämnar bilden | `spel` och `sak_info` i `fframes/src/lib.rs`, tonernas tider i `ljud.json` |

Skiljer sig från hemma: instrumentet spelar klart innan det lämnar bilden, kritan ritar också de lösa delarnas kontur, musiken ligger jämnt på −33,5 LUFS, lägre än i de andra filmerna (−29,5) så att instrumenten hörs (`NIVA=-33.5` till `musik.py`; var −36 till 2026-12-23, Sanna: *"a bit higher music backdrop bed"*), och Malin säger hej då efter xylofonen. Engelskan när kritan fyller är `roster/en/undrar-1`–`3`, som i hemma.

## Kritan ritar inne i formen
Sanna 2026-12-22: *"the crayon should draw in shape"*. `fyllning()` i `fframes/prep.py` målar en del i taget, runt hålen, och kritan lyfts mellan delarna (`lyft` i `fframes/src/lib.rs`). Konturen tar med lösa delar och större hål (`alla_konturer()`). `prep.py` skriver ut hur stor del av vägen som ligger inne i formen: ska vara 100 %.

## Miniatyr
`thumbnail/hjalte.py` gör hjältebilden (trumman, gitarrens kritsiluett), sedan `node verktyg/miniatyr-render.mjs gissa-ljudet-musik` → `thumbnail/miniatyr-strimma.png` och `-en.png`.
