#!/bin/bash
# Förhandsvisning av hela filmen (960 × 540, 15 bilder/s) med effekter: bild och ljud för sig, sedan ljudnivån som i avsnitt 1.
#   bash produktion/da2/dinon-sitter-fast/rendera-snabb.sh ["rost" | "text" | "rost&text"]     (Malins röst, eller replikerna som text)
set -euo pipefail
cd "$(dirname "$0")/../../.."; SCEN=produktion/da2/dinon-sitter-fast; F=${1:-rost}; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
bash verktyg/rendera-plats.sh bash -c "node produktion/three-rum/render.mjs $SCEN --snabb --fraga '$F' --ut '$T/bild.mp4' && node produktion/three-rum/render.mjs $SCEN --bara-ljud --fraga '$F'"
ffmpeg -y -loglevel error -i "$T/bild.mp4" -i "$(ls -t $SCEN/*effekter*.wav | head -1)" -map 0:v -map 1:a -af "volume=9.1dB,alimiter=limit=0.88:attack=5:release=80:level=false" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$T/ny.mp4"
mv "$T/ny.mp4" $SCEN/dinon-sitter-fast-snabb.mp4; echo klar
