# 092 – ljudeffekter (grind 4)

**Inga nya ljud**, alla finns i `assets/ljud/effekter/`. Kaninens röst är familjen `kanin-ny-*` (sedan 2026-11-28) och `kanin-gullig-*`/`kanin-hejda-*`/`kanin-tack-*`. Kaninen låter bara i reaktionsslagen, **aldrig i gisspauserna**: där får barnet gissa i lugn och ro.

Provlyssning: [`ljud/provlyssna-ljud.m4a`](ljud/provlyssna-ljud.m4a), i radordning med 1 s tystnad efter varje, sedan alternativen:

```
   0.0 s  02 hej  kanin-ny-hej-1
   2.6 s  04 ja, vi tittar  kanin-ny-ja-1
   5.2 s  ALLA fyllningen  pling-1
   8.2 s  ALLA färgklicken  klistra-1
   9.3 s  ALLA nytt blad  ritsch-1
  10.8 s  06 äpplet: förtjust  kanin-ny-fortjust-1
  13.4 s  11 tuggar  nom-1
  15.4 s  11b mums  kanin-ny-mmm-1
  18.0 s  17 bananen vickar  vick-1
  20.6 s  17b fniss  kanin-ny-fniss-1
  23.2 s  23 grodan kväkar  kvak-1
  24.7 s  23b grodan hoppar  hopp-mjuk-1
  25.8 s  23c kaninen hoppar  hopp-mjuk-2
  26.9 s  23d jippi  kanin-ny-jippi-1
  29.5 s  30 tack  kanin-tack-1
  31.3 s  31 knaprar  knaper-morot-1
  32.7 s  37 trummar  hink-dunk-1
  35.6 s  37b fniss  kanin-ny-fniss-3
  38.2 s  43 slickar  slick-1
  41.6 s  43b mmm  kanin-ny-mmm-2
  44.2 s  48 druva 1–3  plopp-1
  45.7 s  53 förvånad fniss  kanin-ny-fniss-2
  48.3 s  54 kram, mysig suck  kanin-gullig-4
  50.7 s  59 tassen klappar ägget  tass-klapp-1, tass-klapp-2 (17/12, i stället för snön)
  53.8 s  59b fnissar  kanin-ny-fniss-1
  56.4 s  73 regnbågen  glitter-1
  58.2 s  73b jätteglad  kanin-ny-jippi-2
  60.8 s  76 ja (rita också)  kanin-ny-ja-2
  63.4 s  79 hej då  kanin-hejda-1
  65.3 s  ALT frågande  kanin-ny-fragande-1
  67.9 s  ALT frågande  kanin-ny-fragande-2
  70.5 s  ALT förtjust  kanin-ny-fortjust-2
  73.1 s  ALT jubel  jippi-4```

## Under hela filmen

| Vad | Fil | Inställning |
|---|---|---|
| Bädden | `musik/abc-bad-lang.m4a` | lågt och jämnt under allt, även i pauserna; mät i filmen |
| Kritan ritar | `krita-ritar-1…8` | loop under ritandet, vol ca 0,9–1,6, 0,4 s fade (`kritan-ritar`) |
| Fyllningen | `pling-1` | vol 1,2 |
| Färgklicken landar | `klistra-1` | på färgordet |
| Nytt blad | `ritsch-1` | bladet rivs av efter varje sak |
| Rummet | `hemmaljud-1` | högst 0,15 (minnet *Tick lågt*) |

Siffrorna 1–3 vid druvorna får `plopp-1` per druva.
