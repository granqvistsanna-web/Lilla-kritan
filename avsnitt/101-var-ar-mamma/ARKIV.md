# DA-1 – arkiv (parkerat 2026-12-21)

**Status: parkerat.** Sanna 2026-12-21: *"document the dino tests and water color but i dont want to work on them for now"*. Inget här byggs vidare på förrän Sanna tar upp det igen. Det nya dinoarbetet heter **DA-2** (`produktion/da2/`, `format/3d-dinor.md`) och bygger inte på det här.

DA-1 är *Kritans dinoäventyr*, piloten 101 *Var är mamma?*. Sanna lade riktningen åt sidan 2026-12-20 (*"isn't working"*).

## Vad som finns

| Vad | Var | Läge |
|---|---|---|
| Seriebibeln | `format/kritans-dinoaventyr.md` | utkast, besluten väntar |
| Bildstilen *Dis och motljus* | `format/dinoaventyr-bildstil.md`, `utkast-2/` | riktning 3 av 3 vald 19/12, filmen inte godkänd |
| Fusklapp | `format/dinoaventyr-fusklapp.md` | |
| Manus 1–3 och 5 | `manus*.md`, `rost*.txt` | manus 5 (serie, del 1, Brage berättar) senast; manus 4 i `arkiv/manus-4/` |
| Utkast 1–3 | `utkast-1/`, `utkast-2/`, `utkast-3/` | three.js |
| Utkast 5 | `utkast-5/` (fframes/Rust, `bygg-utkast5.sh`) | snabba förhandsvisningar `film/manus5-utkast-1-snabb.mp4`, `-2-snabb.mp4`; arken i `film/manus5/` |
| Storyboard | `storyboard/`, `storyboard-5/` | |
| **Akvarellprovet** | `utkast-5/akvarell-klipp.py`, `AKVARELL=1 bash scenprov.sh`, Sannas bilder i `referens/akvarell/`, resultat i `film/scenprov/akvarell/` | sju scenbilder på Sannas akvarellbilder (dalen, dinon nära, busken, mamma uppe, ormbunkskanten, familjen bakom, marken) och före/efter-jämförelser; inte bedömt |
| Andra stilprov | `film/tusch-prov/`, `film/sma-textur*.{mp4,jpg}`, `film/trollslanda-3d.mp4`, `bg-*-prov.jpg`, `stil-hybrid.md` | |
| 3D-dinor (Meshy) | `produktion/meshy-prov/da1-*` | Rosie (`da1-dino`) gick vidare till DA-2 |
| 3D-växter och saker (Sculta) | `produktion/sculta/da1-*` (ormbunke, buske v1–v3, träd, kottepalm, sten, flod, trollslända m.fl.) | |
| Berättarröst | Brage, se minnet *DA-1 berättare Brage* | |
| Musik och ljud | `assets/ljud/musik/dino/`, `assets/ljud/effekter/dino-natur/`, `ljud/`, `musik.md` | jingeln dino-jingel-b vald 20/12 |
| Röster | `assets/ljud/roster/var-ar-mamma-4/` | |

## Om det tas upp igen

- Läs `format/kritans-dinoaventyr.md` (*Att bestämma*) och manus 5 först.
- Akvarellprovet körs med `cd utkast-5 && AKVARELL=1 bash scenprov.sh` (urklippen görs först med `uv run --with pillow --with numpy akvarell-klipp.py`).
- Fråga Sanna om riktningen innan något byggs; DA-1-minnena om berättelse, berättare och musik gäller kanske inte längre.
