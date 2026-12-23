#!/bin/bash
# Bygger och sparar binären, så att flera delar kan renderas samtidigt utan cargo: bash bygg.sh && DEL=kon bash kor.sh render -o ut.mp4
set -e  # biblioteket sparas också: andra sessioners byggen byter det delade
set -e; cd "$(dirname "$0")"; cargo build --release 2>&1 | grep -E "^error" -A9 && exit 1; mkdir -p ut; cp ../../../../target-rust/release/kresa-gard ut/kresa-gard; cp ../../../../target-rust/release/libfframes_dylib.dylib ut/
