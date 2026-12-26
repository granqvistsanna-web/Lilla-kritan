#!/bin/bash
# Några rutor ur three.js och Rust bredvid varandra: bash prov.sh [tider med komma] → prov/ark-N.jpg. Utan tider: bara Rust om, med samma rutor.
set -e; cd "$(dirname "$0")"; export PATH="$HOME/.cargo/bin:$PATH"
if [ -n "$1" ]; then rm -rf prov; node ../../../produktion/fframes-bok/exportera-lagen.mjs avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/boken avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes/prov --rutor "$1"; fi
R=$(ls prov/facit | sed 's/\.png//' | sort -n | paste -sd, -)
rm -rf prov/rust; mkdir -p prov/rust; LK_DATA=prov cargo run -q --release -- frame "$R" -o prov/rust
for f in prov/rust/*.png; do n=$(basename "$f" .png | grep -oE '[0-9]+' | head -1 | sed 's/^0*//'); [ "$f" = "prov/rust/${n:-0}.png" ] || mv "$f" "prov/rust/${n:-0}.png"; done
