# 073 – ljudeffekter (grind 4)

**Ett nytt ljud: stjärnfallet** (`stjarnfall` 1–3, CC0, ingen kredit behövs). Allt annat finns redan i `assets/ljud/effekter/`. Kaninens ljud är samma som i 064 (`kanin-ny`, `kanin-hej-4`, `kanin-hejda-2`, `kanin-tack-1`). Valen är Claudes förslag efter namn och tidigare användning, inte på gehör: lyssna och byt det som låter fel.

**Provlyssna:** [`ljud/provlyssna-073.m4a`](ljud/provlyssna-073.m4a) (95 s, 0,8 s tystnad emellan, tiderna i [`ljud/provlyssna-073.txt`](ljud/provlyssna-073.txt)).

## Att välja

| Vad | Tagningar | Förslag |
|---|---|---|
| Månen lyser upp, snön glittrar (06) | `maansken-1`, `-2` (016) | 1 |
| Stjärnan tänds på *"blink"* (16, 17) | `tindra-3`, `-4` | 3 för stjärna 2, 4 för stjärna 3 |
| **Stjärnfallet** (18), ca 1,5 s | `stjarnfall-1` (fallande pling, 1,6 s) · `-2` (samma, lägre och långsammare, 1,9 s) · `-3` (mjukt magiskt svep, 2,6 s) | 2 |
| Kvällsmatta | `skog-lugn-1-sus` (064:s matta utan fåglarna, fåglar hörs inte på kvällen) · `vinterljud-2` (mjuk vind) | `skog-lugn-1-sus` 0,2 |

Ingen egen blink-tagning: `tindra` och `glimt` räcker. Kvällsljudet från Openverse (*sfx_amb_forest_winter_night*, bajko, CC0) var bara brus på −68 LUFS och används inte.

## Per rad

| Rad | Ljud |
|---|---|
| 01–02 | matta lågt, `glimt`, musik E · `prassel-tyg`, `pop` mjukt |
| 04, 05, 12, 29b | `krita-ritar` som slinga |
| 06 | `glitter` när månen fylls i, `maansken-1` när snön glittrar |
| 08 | `kanin-hej-4` |
| 09 | `kanin-ny-ja-1` |
| 11 | `kanin-ny-fragande-1` |
| 13 | `glitter`, `pop`, `kanin-ny-fortjust-1` |
| 14, 29d | `kanin-tack-1` |
| 15 | `glimt` |
| 16 / 17 | `knarr-sno-1` / `-2` vid landningen, `tindra-3` / `-4` på *"blink"*, 17 `kanin-ny-jippi-1` |
| 18 | `stjarnfall-2`, svagt |
| 19 | `kanin-ny-fortjust-2` |
| 21, 28 | `glimt` (28 två gånger) |
| 23, 36 | `fagel-pip-1`, `-2` |
| 25 | `hopp-mjuk-1` (ekorren), `kanin-ny-hej-2` |
| 26 | `kanin-ny-fragande-2` |
| 27 | `kanin-ny-fniss-1` |
| 29 | `knarr-sno-1`, `gaspning-2` lågt, `kanin-ny-brr-1` |
| 29c, 31 | `glitter`, `prassel-tyg`, `kanin-ny-mmm-1` |
| 37 | `kanin-hejda-2` |
| 38 | `prassel-tyg`, `landa-mjuk`, musik E |

`gaspning-1` är tyst (README), därför `gaspning-2`.

## Källor

- `stjarnfall-1`, `-2`: [Shooting Star 4](https://freesound.org/people/plasterbrain/sounds/351810), plasterbrain, CC0 (Openverse 2026-12-04). 2 = 0,8 × hastigheten (lägre och långsammare). Högpass 200 Hz, topp −9 dBFS.
- `stjarnfall-3`: [Magic sound 01](https://freesound.org/people/DreStortion/sounds/534080), DreStortion, CC0. De första 3 s, högpass 400 Hz, in 0,3 s, ut 1 s, topp −9 dBFS.
- Originalen i `produktion/ljud-original/effekter/stjarnfall/`.
