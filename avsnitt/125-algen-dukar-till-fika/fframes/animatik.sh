#!/bin/bash
# 125 Älgen dukar till fika: animatiken (grind 3), hela filmen utan röst med replikerna som textremsa.
# Kör: bash animatik.sh   → ../film/animatik.mp4
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
mkdir -p ../film
bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../film/animatik.mp4
