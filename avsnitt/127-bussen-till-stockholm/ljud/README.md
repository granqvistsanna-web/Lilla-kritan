# Ljud i 127

| Fil | Ur | Används |
|---|---|---|
| `koltrast-1.m4a` (3,50 s) | [Blackbird Song](https://freesound.org/people/Sacha.Julien/sounds/725046), Sacha.Julien, **CC0** (hittad på Openverse 2026-12-27). Strofen 42,80–46,30 s | koltrasten sjunger ensam, före rad 07 |
| `koltrast-2.m4a` (2,75 s) | samma inspelning, 26,85–29,60 s | andra strofen, under rad 08 |
| `koltrast-3.m4a` (1,95 s) | samma inspelning, 19,00–20,95 s | hejdå-bilden, rad 60 |
| `farja-brum.m4a` (3,6 s) | [Bus Engine Idling](https://freesound.org/people/bikesnbassboi/sounds/540398), bikesnbassboi, **CC0** (samma tomgång som bussen har), lägre och mjukare | färjan glider in i stopp 4 |

Klippta med `bash bygg.sh`: allt under 900 Hz borta (brummet i inspelningen), mjuk början och slut, −20 LUFS. `original-koltrast-725046.mp3` är Freesounds förhandslyssning av hela inspelningen. CC0 kräver ingen kredit i YouTube-texten.

`assets/ljud/effekter/fagelsang/` användes inte: där står inte vilken fågel det är eller var inspelningen kommer ifrån.

Allt annat är ur vårt eget bibliotek och nallens ljud ur `verktyg/nalleljud.json`. Musiken är savannens melodi (`savann-badd-b-lang`) och `resa-jingel-f`.

Mixen: `nalle-flow/ljud/bygg-stockholm.py` (tiderna och nivåerna) genom `bygg-gard.py`. **Ingen har lyssnat än**, varken på sången eller på mixen.
