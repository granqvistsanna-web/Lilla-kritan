#!/bin/bash
# Bygger och sparar binären, så att flera delar kan renderas samtidigt utan cargo: bash bygg.sh && DEL=kon bash kor.sh render -o ut.mp4
set -e  # biblioteket sparas också: andra sessioners byggen byter det delade
set -e; cd "$(dirname "$0")"; cargo build --release 2>&1 | grep -E "^error" -A9 && exit 1; mkdir -p ut; for f in kresa-gard libfframes_dylib.dylib; do cp ../../../../target-rust/release/$f ut/$f.ny; mv ut/$f.ny ut/$f; done   # mv: en rendering som pågår behåller sin gamla fil
