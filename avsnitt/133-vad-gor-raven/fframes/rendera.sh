#!/bin/bash
# 133 Vad gör räven?: filmen före prenumerera-kortet (full storlek) → ../film/scenen.mp4. Sedan bash ../film/satt-ihop.sh
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
mkdir -p ../film
bash ../../../verktyg/rendera-plats.sh cargo run --release -- render -o ../film/scenen.mp4
