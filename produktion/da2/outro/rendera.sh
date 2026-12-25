#!/bin/bash
# Dinolands prenumerera-kort i 1080p med ljud: bash produktion/da2/outro/rendera.sh [sv|en|de|pl]  ->  prenumerera-dinoland[-en|-de|-pl].mp4. Ställer sig själv i renderingskön.
set -euo pipefail
[ -n "${LK_HAR_PLATS:-}" ] || { cd "$(dirname "$0")/../../.."; exec bash verktyg/rendera-plats.sh env LK_HAR_PLATS=1 bash produktion/da2/outro/rendera.sh "$@"; }
S=${1:-sv}; SCEN=produktion/da2/outro; X=; F=(); [ "$S" = sv ] || { X=-$S; F=("--$S"); }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; R=(node produktion/three-rum/render.mjs $SCEN ${F[@]+"${F[@]}"})
LK_KODA=1 "${R[@]}" --ut "$T/bild.mp4"; "${R[@]}" --bara-ljud   # kodningen i sidan ger bara bilden
ffmpeg -y -loglevel error -i "$T/bild.mp4" -i "$SCEN/outro$X-effekter.wav" -map 0:v -map 1:a -c:v copy -af "volume=${LYFT:-3.6}dB" -c:a aac -b:a 192k -movflags +faststart "$SCEN/prenumerera-dinoland$X.mp4"
