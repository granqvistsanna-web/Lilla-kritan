#!/bin/bash
# Hela Dinoland 1 i 30 bilder/s: delar om 20 s i två köer (högst två tunga jobb), ljudet, ihopläggning, qa-film. Ca 5 min.
#   bash produktion/da2/stenar-till-frukten/rendera-hel.sh [ut.mp4] [slut i s] [dellängd i s]
# Utan argument skrivs …/kritig/dinoland-stenar-till-frukten-utan-kort.mp4 (kortet läggs på efteråt, se README). Ändra inte index.html under tiden.
set -euo pipefail
cd "$(dirname "$0")/../../.."
SCEN=produktion/da2/stenar-till-frukten; UT=${1:-$SCEN/kritig/dinoland-stenar-till-frukten-utan-kort.mp4}; SLUT=${2:-223.65}; DEL=${3:-20}; F='film=hel&lang&kritig'
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
N=$(python3 -c "import math; print(math.ceil($SLUT/$DEL - 1e-6))")
ko() { for ((i=$1; i<N; i+=2)); do
  bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs $SCEN --fran $((i*DEL)) --till "$(python3 -c "print(min($SLUT, ($i+1)*$DEL))")" --fraga "$F" --ut "$T/d$i.mp4" > "$T/d$i.log" 2>&1 || { echo "FEL del $i"; tail -5 "$T/d$i.log"; return 1; }; done; }
ko 0 & A=$!; ko 1 & B=$!; wait $A; wait $B
bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs $SCEN --bara-ljud --fraga "$F" > "$T/ljud.log" 2>&1
ffmpeg -y -loglevel error -i $SCEN/stenar-till-frukten-effekter.wav -t "$SLUT" -af "volume=9dB,alimiter=limit=0.8:attack=5:release=80:level=false" "$T/ljud.wav"
for ((i=0; i<N; i++)); do echo "file '$T/d$i.mp4'"; done > "$T/lista.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$T/lista.txt" -i "$T/ljud.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$T/ny.mp4"
mv "$T/ny.mp4" "$UT"
bash verktyg/qa-film.sh "$UT"
