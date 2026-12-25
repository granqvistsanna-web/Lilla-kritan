#!/bin/bash
# Hjältebilden ur slutfilmen: hästen borstar med skum, ögonen öppna. Spegelvänd (hästen till höger, handduken bakom strimman), ×1,1.
#   bash avsnitt/116-borsta-tanderna-pa-bondgarden/thumbnail/hjalte.sh [sekund] [utfil]
cd "$(dirname "$0")"
ffmpeg -nostdin -loglevel error -y -ss ${1:-97.5} -i ../film/116-scen.mp4 -vf "hflip,scale=1408:792:flags=lanczos,crop=1280:720:125:0" -frames:v 1 "${2:-miniatyr-utan-text-film.png}"
