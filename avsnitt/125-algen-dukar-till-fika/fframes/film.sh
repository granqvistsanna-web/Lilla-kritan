#!/bin/bash
# 125 Älgen dukar till fika: förhandsvisningen med Malins röst, i halv storlek. Slutfilmen: utan --scale, sedan 114:s satt-ihop.sh (kortet, −14 LUFS).
# Kör: bash film.sh   → ../film/algen-dukar-till-fika-snabb.mp4
set -e
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
python3 ljudkrock.py
bash ../../../verktyg/rendera-plats.sh cargo run --release -- render --scale 0.5 -o ../film/algen-dukar-till-fika-snabb.mp4
