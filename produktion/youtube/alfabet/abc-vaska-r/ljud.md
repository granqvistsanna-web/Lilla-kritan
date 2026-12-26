# Ljuden i ABC väska R

Förslag 2026-12-26, valda på beskrivningarna i [`assets/ljud/effekter/README.md`](../../../../assets/ljud/effekter/README.md). **Ingen har lyssnat på dem.** Inget är hämtat, inspelat eller gjort nytt. Slagens namn är manusets, och nivåerna sätts när filmen mixas.

| Slag | Händelse | Ljud |
|---|---|---|
| `a1` | svävande hopp i rymdhjälmen | `hopp-mjuk-1`, `landa-mjuk-1` glest |
| `1b` | ratten vrids, det brusar, musiken börjar | `lampa-klick-3`, kort brus gjort i ffmpeg, sedan musiken `musik/stada-radion.m4a` |
| `1x`, `g8` | musiken stannar och börjar | klipps tvärt på `lampa-klick-2`. Börjar om där den slutade |
| `2b`, `2x`, `f2` | *bip, bop, bip* | `xylofon-c`, `xylofon-g`, `xylofon-e`, korta, eller `backpip-1` sänkt |
| `2b` | robotens tunga små steg | `steg-1`, `steg-3` + `klonk-1` lågt |
| `3b` | stegen, *klonk* | `klonk-1`, sedan en `sten-mark-1` lågt var femte pinne |
| `4a` | rosenbladet | tyst |
| `4x` | *dong* mot glaset | `mugg-klink-1`, sänkt en kvint |
| `4x`, `4h` | glaset upp och ner, *svisch* | `glid-1` |
| `5b` | lådor och dragkedja | `kista-lock-1`, `garderob-knarr-1`, `zipp-1` |
| `5x` | ryggsäcken slår i väskan | `landa-mjuk-2` + `dunk-1` lågt |
| `f2` | knacket på locket | `knack-1`, `knack-2` |
| `g1` | kvällen på kullen | `syrsor-1` mycket lågt |
| `g1` | väskan rullar in i älgen, *bonk* | `klonk-1` lågt + `landa-mjuk-2` |
| `g5` | raketen lyfter | `raket-start-2` lågt, bara mullret |
| `g6`, `g8` | höga hopp på månen | `hopp-mjuk-1` långsamt, `maansken-1` lågt under scenen |
| `g7` | sakerna svävar ner | `stjarnfall-2` lågt, `landa-mjuk-1` per sak |

Väskan, stegen, kastet, kritan, fnisset och jublet är desamma som i de andra filmerna (motorns `ljud.rs`).

## Att lyssna efter

1. **Radions musik** måste kunna stanna tvärt och börja igen utan att det låter som ett fel. `stada-radion` finns redan och är vår egen.
2. **Robotens *bip*** får inte låta som en fågel. Det är därför xylofonen står först.
3. **`klonk` och `sten-mark`** är CC BY 4.0 (jorickhoofd): ska med i YouTube-texten.
