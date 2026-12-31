#!/bin/bash
# bash forhand.sh <utprogram>: bygger klocka114 med kaninens bilder i halv storlek, för förhandsvisningar i halv upplösning (render --scale 0.5).
# Bilder som ritas under halva sin storlek går genom GPU:ns mipmaps, och under hög belastning tappas de: magen, kroppen eller armarna försvann
# i var femte ruta utan fel i loggen (2026-12-30). media/ är länkar; de läggs tillbaka även om bygget faller. Slutfilmen byggs som vanligt.
set -e
cd "$(dirname "$0")"; R=$(cd ../../.. && pwd); T=$(mktemp -d); mkdir "$T/l"
tillbaka() { for f in "$T"/l/*; do [ -L "$f" ] && { rm -f "media/$(basename "$f")"; cp -P "$f" media/; }; done; rm -rf "$T"; }
trap tillbaka EXIT
for f in media/kanel-*.png; do n=$(basename "$f"); sips -Z 512 "$f" --out "$T/$n" >/dev/null; cp -P "$f" "$T/l/"; done
for f in "$T"/l/*; do n=$(basename "$f"); rm "media/$n"; cp "$T/$n" "media/$n"; done
cargo build --release 2>&1 | grep -E "^error|Finished" -A8
cp "$R/target-rust/release/klocka114" "$1"
