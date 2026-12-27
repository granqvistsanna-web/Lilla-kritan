#!/bin/bash
# Animatiken (grind 3) av de korta mattefilmerna, utan röst med replikerna som textremsa. Kör: bash animatik.sh   → ../film/1-algens-applen-animatik.mp4
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
mkdir -p ../film
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../film/1-algens-applen-animatik.mp4
