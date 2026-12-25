#!/bin/bash
# bygger och testar filmen (inga hopp). Kör från fframes/
export PATH=$HOME/.cargo/bin:$PATH; cd "$(dirname "$0")"
bash ../../../verktyg/rendera-plats.sh bash -c 'cargo build --release 2>&1 | grep -E "^error" -A8; cargo test --release 2>&1 | grep -E "^test |fel$|^[0-9]+s?\+|fötterna" | head -40'
