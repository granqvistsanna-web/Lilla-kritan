#!/bin/bash
# Prenumerera-kortet i Kritans resa: irisen öppnas mot lilla planeten från introt, kritan klottrar knappen i himlen, klockan ringer och bussen
# skuttar på resa-jingelns sista ackord, och irisen stängs runt nallen i bussen. 6,7 s. Musiken läggs i filmens ljud (ljud/bygg-gard.py).
#   bash ../../../verktyg/rendera-plats.sh bash kort/bygg.sh [sv|en|de|pl]  → kort/kort-resa[-en …].mp4 (bild och effekter)
set -e; cd "$(dirname "$0")"; H=$PWD; L=${1:-sv}; X=; [ $L = sv ] || X=-$L; T=$(mktemp -d); trap 'rm -rf $T' EXIT
(cd ../intro; KORT=1 PLATS=isen cargo run --release -q -- render -o $T/plan.mp4 2>/dev/null | grep '^NALLEN' > $T/nallen.txt)
for b in svart vitt; do (cd ../../../youtube/sang-intro-v2/fframes; KORT=$L RESA=$b cargo run --release -q -- render -o $T/$b.mp4 >/dev/null 2>&1); done
(cd ../../../youtube/sang-intro-v2/fframes; KORT=$L RESA=svart cargo run --release -q -- audio render -o $H/kort-resa$X.wav >/dev/null 2>&1)
python3 lagg-ihop.py $T $T/bild.mp4
ffmpeg -v error -y -i $T/bild.mp4 -i kort-resa$X.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart kort-resa$X.mp4
