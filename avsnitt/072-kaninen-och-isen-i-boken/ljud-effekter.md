# 072 – ljudeffekter (grind 4)

**✅ Sanna 2026-12-04: *"Kör på förslagen"*.** De valda ligger i `assets/ljud/effekter/is-glid/` (1 = a, 2 = b, 3 = c) och `knack-is/` (1–2). Kälken ströks under grind 5, så `pulka-glid` och raderna 20–24 och 40 används inte: glidturerna 25, 30 och 32 får `is-glid-1`. Raderna med ljud står i `storyboard/rader.mjs`.

**Inga krediter, ingen ny musik.** Kaninens familj finns (`kanin-ny`, `kanin-gullig`, `kanin-tack`, se [`kanslor.md`](../../assets/ljud/effekter/kanslor.md)), ankungen låter som i 067 (`kvack`, `kvack-glad`, `fniss-anka`). Det enda nya är **skridskoglid** och **knack på is**, båda ur Openverse (CC0, ingen kreditrad behövs). Valen är Claudes förslag efter namn och tidigare användning, inte på gehör: lyssna och byt det som låter fel.

**Provlyssna:** [`ljud/provlyssna-072.m4a`](ljud/provlyssna-072.m4a) (86 s, 0,8 s tystnad emellan, tiderna i [`ljud/provlyssna-072.txt`](ljud/provlyssna-072.txt)). Kandidaterna ligger i `ljud/kandidater/`; de valda flyttas till `assets/ljud/effekter/` med README-rad efter Sannas val.

## Nya kandidater (Openverse, CC0)

| Kandidat | Källa | Not |
|---|---|---|
| `is-glid-a` (1,8 s), `-b` (1,2 s) | [skate fx](https://freesound.org/people/splodge123/sounds/249833), splodge123, CC0 | a: ett långt skrap, b: kortare |
| `is-glid-c`, `-d` (2 s) | [Skating.wav](https://freesound.org/people/13FPanska_Marval_Lukas/sounds/379329), 13FPanska_Marval_Lukas, CC0 | skridskor på is, mörkare |
| `is-glid-e` (2 s) | [Snowboard Slide Loop 04](https://freesound.org/people/Nox_Sound/sounds/612662), Nox_Sound, CC0 | ljusare sus, kanske till kälken |
| `knack-is-1`–`5` (0,35 s) | samma skate fx, 41,7–44,3 s | korta hårda slag på is |

Originalen i `produktion/ljud-original/effekter/is-072/`. Alla toppnormaliserade till −9 dBFS (mjuka effekter).

## Mattan och de fasta ljuden

| Vad | Ljud | Not |
|---|---|---|
| Mattan | `skog-lugn-1-sus` + `skog-lugn-1-faglar`, lågt (0,25) | som 064. Fåglarna tysta från 4,5 s före rad 26 (*"Vem är det som piper?"*) till rad 27 |
| Pärmen, korten, stängningen | `prassel-tyg-1`, `pop` 1–4, `landa-mjuk` | som 064 |
| Kritan ritar / klar | `krita-ritar` slinga, `glitter`, `tindra` | som 064 |
| Musik | `kritans-bok.m4a` i intro och slut via `musik.sh` | samma i alla böcker |

## Per uppslag (förslag)

Kaninens svar kommer i pausen efter Malin. Inget kaninljud två rader i följd.

| Rad | Kaninen / ankungen | Effekter |
|---|---|---|
| 01–03 | – | `glimt-1`, `prassel-tyg-1`, `pop`, `glimt-2` på glansen |
| 04 | `kanin-hej-4` | `knarr-sno` per skutt |
| 05 | `kanin-ny-ja-1` | – |
| 06 | – | `is-glid-b` när foten glider, `duns-1` på rumpan |
| 08 | – | `knack-is` × 2 på tassen |
| 09 | `kanin-ny-fragande-1` svagt | – |
| 10 | `kanin-ny-fragande-2` | – |
| 11–12 | – | `krita-ritar` |
| 13 | `kanin-ny-fortjust-1` | `glitter-1`, `pop-1` |
| 14 | `kanin-ny-ja-1` | – |
| 15 | – | `pop-2`, `pop-3` (en per skridsko) |
| 16–17 | `kanin-ny-ja-2` i 17 | `is-glid-a` per tag |
| 18 | – | `sno-dyk-1` in i drivan (ny 2026-12-12), `puff-2` och `puff-3` när öronen poppar upp |
| 19 | `kanin-ny-fniss-1` | `knarr-sno` när snön skakas av |
| 20 | `kanin-ny-fragande-2` | – |
| 21–22 | `kanin-ny-fortjust-2` i 22 | `krita-ritar`, `glitter-2`, `pop-4` |
| 23 | `kanin-tack-1` | – |
| 25, 30, 32 | `kanin-ny-fortjust-1` efter 32 | `pulka-glid-1` (kälken), saktar på *"stopp"* |
| 26 | `kvack-1` bakom drivan | – |
| 27 | `kvack-2`, sedan `kanin-ny-fniss-2` | `is-glid-b` kort, `landa-mjuk-1` |
| 28 | `kanin-ny-hej-2`, `kvack-glad-1` | – |
| 29–29d | `kvack-1`, `kvack-glad-1` | `krita-ritar`, `glitter-3`, `pop` × 2 små |
| 30–31 | `kvack-glad-1` i 31 | `pulka-glid-2` + `is-glid-c` lågt (ankungen) |
| 33 | – | `glitter-4` varvet runt ringen |
| 34 | `kanin-ny-fniss-1` | – |
| 36 | `kanin-ny-ja-1` | – |
| 39–41 | `kvack-glad-1` i 39 | `glimt-1`, `glimt-2` |
| 42 | `kanin-hejda-2` | – |
| 43 | – | `prassel-tyg-1`, `landa-mjuk`, musik |

## Sanna väljer

1. Vilken skridskoglid (a–e), och om kälken ska låta som pulkan (`pulka-glid`) eller som skridskorna.
2. Knack: is 1–5 eller träknacket som finns.
3. Drivan: `sno-duns`, `puff` eller båda.
4. Byt de kaninljud som låter fel.
