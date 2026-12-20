#!/bin/bash
# Stillbilder för ett utseendeprov: bash stillbilder.sh <mapp> <t> [<t> …]; flaggorna (BERG=1, ALLT=1 …) i miljön.
# Kör genom verktyg/rendera-plats.sh. Bilderna blir <mapp>/<t>s.png.
cd "$(dirname "$0")"; o=$1; shift; mkdir -p "$o"
for t in "$@"; do ../../../target-rust/release/var-ar-mamma101 frame ${t}s -o "$o" >/dev/null 2>&1 || echo "fel vid $t"; done
