#!/bin/bash
# Exporterar ur gissa.js och renderar Gissa teckningen till <tema>/<ord>/<ord>-liggande-mix.mp4 (16:9, mixläget), ca 10 s styck.
#   bash produktion/youtube/shorts/gissa/fframes/rendera.sh godnatt/harborste godnatt/bok …
# Den förra filmen sparas i <ord>/aldre/. Granska en bild: ORD=bok ../../../../../target-rust/release/gissarita strip all -n 12
set -e
cd "$(dirname "$0")"; R=$(cd ../../../../.. && pwd); export PATH=$HOME/.cargo/bin:$PATH
node exportera.mjs "$@"
cargo build --release 2>&1 | grep -E '^error' -A8 && exit 1
for o in "$@"; do w=$(basename "$o"); ut=../$o/$w-liggande-mix.mp4
  ORD=$w $R/target-rust/release/gissarita render -o "$ut.ny.mp4" 2>&1 | grep -E '^wrote|rror' || true
  [ -s "$ut.ny.mp4" ] || { echo "$o: ingen film" >&2; exit 1; }
  if [ -f "$ut" ]; then mkdir -p "../$o/aldre"; mv "$ut" "../$o/aldre/"; fi
  mv "$ut.ny.mp4" "$ut"
done
