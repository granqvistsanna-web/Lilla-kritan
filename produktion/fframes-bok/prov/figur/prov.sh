#!/bin/bash
# Figurprovet för en figur: JS-bilderna (facit), Rust-bilderna och jämförelsen.
#   bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature> [--rust]     t.ex. raven-rut rut
# --rust hoppar över JS-sidan (när bara Rust-koden ändrats). Godkänt: varje fall under 0,5 av 255 (jamfor.py slutar med 0).
set -e
export PATH="$HOME/.cargo/bin:$PATH"
HAR="$(cd "$(dirname "$0")" && pwd)"; ROT="$(cd "$HAR/../../../.." && pwd)"; MAPP="$1"; FEAT="$2"
[ -n "$MAPP" ] || { echo "ange mapp och feature"; exit 1; }
# Ett figurprov åt gången, genom renderplatserna (högst två tunga jobb på datorn, Sanna 2026-12-24): provet väntar på plats 1.
[ -n "$LK_I_PLATS" ] || { LK_I_PLATS=1 LK_PLATSER=1 exec bash "$ROT/verktyg/rendera-plats.sh" bash "$0" "$@"; }
[ "$3" = "--rust" ] || (cd "$ROT" && node produktion/fframes-bok/prov/figur/facit.mjs "$MAPP")
cd "$HAR"
N=$(python3 -c "import json; print(len(json.load(open('fall/$MAPP.json'))['fall']))")
rm -rf "rust/$MAPP"; mkdir -p "rust/$MAPP"
FIGUR="$MAPP" cargo run --release ${FEAT:+--features "kritan/$FEAT"} -- frame "$(seq -s, 0 $((N - 1)))" -o "rust/$MAPP" 2>&1 | grep -vE "^\s*(Compiling|Finished|Running|Blocking)" | tail -40
python3 jamfor.py "$MAPP"
