# Ljuden i ABC väska V

Valda 2026-12-26 på beskrivningarna i [`assets/ljud/effekter/README.md`](../../../../assets/ljud/effekter/README.md). **Ingen har lyssnat på dem.** Inget är hämtat, inspelat eller gjort nytt. Nivåerna står i `ljud()` i [`../abc-vaska/v/src/film.rs`](../abc-vaska/v/src/film.rs).

| Slag | Händelse | Ljud |
|---|---|---|
| `a1` | nyper ett osynligt äpple ur luften, två gånger | `pop-2`, `pop-3`, `fniss-5` |
| `1b` | byrålådor och mjuka saker som landar | `klad-sus-1`, `-3`, `landa-mjuk-1`, `-4` |
| `1x`, `1y`, `g5` | vantarna flyger som två fåglar | `fladder-1`, `-2`, kortade |
| `1x`, `1e`, `g5`, `g6` | V:et klappar och fångar, *paff* | `klapp-1`, `-2` + `puff-1` lågt |
| `2b` | tyg som dras, någon tar i | `prassel-tyg-1`, `olle-oj-2` lågt |
| `2x` | håller andan, *plopp*, *pling* långt borta | `klad-sus-4`, `plopp-1`, `frukt-kast-1` lågt, `pling-1` mycket lågt |
| `3b`, `3x` | *knarr*, tass, *knarr*, tass | `tra-knarr-1`, `-2`, `tass-2`, `-3` |
| `3x` | korgen flyger upp i handen | `swoosh-1`, `landa-mjuk-1` |
| `3g` | korgen ställs utanför bild | `korg-1`, kortad |
| `4b` | våffeljärnet fräser och slår igen | `regn-1` (som fräset), `ugnslucka-1` |
| `4x` | bollen trillar åt fel håll | `puff-2` |
| `4h` | våfflan landar | `knaster-2`, kortad |
| `5a` | klasen sänks ner, älgen hoppar | `prassel-lov-1`, `hopp-mjuk-1`, `landa-mjuk-5`, `prassel-krona-2` |
| `5x` | *knips* | `lampa-klick-3`, `prassel-krona-1` |
| `5h` | druvorna landar | `plopp-1` tre gånger, allt lägre |
| `f2` | locket glipar, vanten kommer upp och pekar | `lampa-klick-3`, `pop-2`, `landa-mjuk-2`, `pling-2` |
| `g1`–`h2` | ängen | `fagelkvitter-1-stark`, lågt |
| `g4`, `g6` | äpplena landar i vagnen, *dunk* | `hopp-mjuk-1`–`-6`, `dunk-1`–`-4` |
| `g7` | vagnen rullar | `vagn-rull-1` |

Väskan, stegen, kastet, kritan, fnisset och jublet är desamma som i de andra filmerna (motorns `ljud.rs`).

## Att lyssna efter

1. **Fräset** är regn. Låter det som regn och inte som ett våffeljärn: `brasa-1`, kort och ljusare.
2. **Knarret** är trä (`tra-knarr`). Det ska låta som en korg, inte som en dörr.
3. **V:ets toner** kommer fyra gånger extra (när vantarna landat, i `f2` och när äpplet fångas). För många, ta bort den i `1x`.
4. Gå igenom licenserna innan uppladdningen: de ljud som är CC BY i README:n ska stå i YouTube-texten.
