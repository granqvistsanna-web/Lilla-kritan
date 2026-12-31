# Ljuden i ABC väska Ä

Valda av Claude 2026-12-31 på beskrivningarna i [`assets/ljud/effekter/README.md`](../../../../assets/ljud/effekter/README.md). **Ingen har lyssnat på dem i filmen.** Sedan 31/12 ligger Malins röst i filmen, och älgens läten, fnissen och tuggljuden ligger i hennes pauser (se `LAGE.md`, *Rösten 31/12*). Inga nya ljud är gjorda och inga krediter är använda. Tiderna och styrkorna står i `ljud()` i [`../abc-vaska/ae/src/film.rs`](../abc-vaska/ae/src/film.rs).

| Slag | Händelse | Ljud |
|---|---|---|
| `a1` | skuttet, pekandet | `landa-mjuk-1`, `swoosh-3`, `landa-mjuk-2` |
| `1b`, `1x`, `f2` | *plopp:* ärtorna hoppar ur skidan, och ur väskan | `plopp-1` |
| `1x`, `f2` | ärtan far till Ä:et, landar som en prick, far tillbaka | `swoosh-2`, `pop-2` |
| `2x` | fågeln som älgen vänder sig efter | `fagel-pip-1`, `-2` |
| `2x`, `g5` | tuggan och tuggandet | `bett-saftigt-1`, `-2`, `nom-2` |
| `3x` | huvudet på sned | `boing-1` lågt (det andra, `boing-2`, låg under Malins replik och är struket) |
| `3g`, `f3` | dockan ställs ner, och skuttar hej då | `landa-mjuk-3`, `hopp-mjuk-1`, `landa-mjuk-1` |
| `4b`, `4x`, `4h`, `g6` | *rassel:* ärtpåsen. I `4h` ett kort rassel när påsen landar, sedan motorns ton som för de andra sakerna | `fro-prassel-1` till `-4` |
| `5b` | ägget vaggar in | `rull-2` lågt |
| `5x` | älgen sätter sig, det gungar, reser sig, tar upp ägget | `landa-mjuk-4`, `vick-1`, `hopp-mjuk-2`, `pop-3` |
| `g1`–`h2` | gläntan: lugn skog med fåglar | `skog-lugn-1` |
| `g2`, `g6`, `g7` | sakerna hoppar upp ur väskan och landar | `boing-1`–`3`, `duns-2`, `landa-mjuk-6` |
| `g4` | den lilla älgen skuttar till | `pop-1`, `hopp-mjuk-3`, `landa-mjuk-5` |
| flera | fniss | `fniss-5` till `-8` |

**Älgens egna ljud** (`ALG` i `film.rs`, styrkorna ur `verktyg/algljud.json`): hej `a1`, aha `1a`, flämtning `2x` (biten är borta), hihi `3x`, suck `3g` (dockan får inte följa med), hmm `4a`, ooo `g2` (kakan flyger), mums `g5`, hej `h2`. Nio: sju stämningsljud och de två hejen. `hmm` i `5x` och `hihi` i `5d` ströks när rösten lades in 31/12 (kartan säger 5–8 per film), och alla ligger minst 0,2 s från Malins röst.

**Den lilla älgen har inget eget ljud.** Ett ljusare hej (älgens hej, stämt upp) vore fint i `g4`. Det är ett nytt ljud och görs inte utan Sannas ja.

Väskan, stegen, kastet, kritan, tonerna och jublet är desamma som i de andra filmerna (motorns `ljud.rs`). Ä:ets toner: `assets/ljud/roster/alfabet/abc-ae-recept-3/x-glad`, `x-ja`, `x-nej`, `x-hejda`.
