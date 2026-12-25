#!/bin/bash
# Hela vägen till slutfilmen, ett kommando. Körs först när Sanna har godkänt förhandsvisningen och rösten är inspelad.
#   bash avsnitt/115-algens-vecka/slutfilm.sh            → film/115-algens-vecka.mp4
#   bash avsnitt/115-algens-vecka/slutfilm.sh --utkast   → film/115-utkast.mp4: monterar den förhandsvisning som finns, utan att rendera (rösten får saknas)
# Slutfilmen: raderna räknas om ur röstfilerna, scenen renderas (OnePipeline, ca 7 min) och 114:s satt-ihop.sh tonar till svart, lägger på
# prenumerera-kortet (= outrot, Sanna 2026-12-22; inget intro) och mastrar till −14 LUFS / −1,5 dBTP.
# Byts rösten flyttas radernas tider: titta på klistermärkenas bilder (python3 fframes/marken.py) och mät om kapitlen i youtube.md.
set -e
HAR=$(cd "$(dirname "$0")" && pwd); ROT=$HAR/../..; PLATS="bash $ROT/verktyg/rendera-plats.sh"; IHOP=$ROT/avsnitt/114-kaninens-dag/satt-ihop.sh
if [ "$1" = --utkast ]; then exec $PLATS bash "$IHOP" "$HAR/film/algens-vecka-snabb.mp4" "$HAR/film/115-utkast.mp4"; fi
export PATH="$HOME/.cargo/bin:$PATH"
node "$HAR/fframes/bygg-rader.mjs"
TYSTA=$(python3 -c "import json,sys; print(' '.join(r['id'] for r in json.load(open(sys.argv[1]))['RADER'] if r['tyst']))" "$HAR/fframes/src/rader.json")
[ -z "$TYSTA" ] || { echo "Rösten saknas på raderna: $TYSTA (assets/ljud/roster/algens-vecka/ och veckodagar/)" >&2; exit 1; }
cd "$HAR/fframes"; python3 "$ROT/verktyg/egna-matt.py" media --forst vaggkorn.png   # media-matt/: ett eget mått per bild, annars felritade rutor (format/fframes.md)
$PLATS cargo build --release
SCEN=$HAR/film/115-scen.mp4; rm -f "$SCEN"
$PLATS ../../../target-rust/release/veckan115 render -o "$SCEN"
$PLATS bash "$IHOP" "$SCEN" "$HAR/film/115-algens-vecka.mp4"
python3 "$ROT/avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/kolla-rutor.py" "$HAR/film/115-algens-vecka.mp4" --grans 10 | tail -3
bash "$ROT/verktyg/qa-film.sh" "$HAR/film/115-algens-vecka.mp4"
