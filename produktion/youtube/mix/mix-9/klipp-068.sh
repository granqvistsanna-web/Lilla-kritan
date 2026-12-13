#!/bin/bash
# 068 till mixen utan "Hej då, kritan. Tack för hjälpen." (Sanna 2026-12-13, 11:30): rad 44 (bild 8490–8614, 283,00–287,17 s) klipps bort ur bild och ljud.
# Kör om när 068:s scen eller ljud ändras: bash klipp-068.sh [scenen utan .mp4, annars kallor/068]
set -e
cd "$(dirname "$0")"; B=${1:-kallor/068}; U=kallor/068-utan-kritan
ffmpeg -loglevel error -y -i "$B.mp4" -vf "select='not(between(n,8490,8614))',setpts=N/30/TB" -r 30 -an -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p -color_range tv $U.mp4
# ljudet: 50 ms korstoning i skarven (bara fåglar lågt där)
ffmpeg -loglevel error -y -i "$B-effekter.wav" -filter_complex "[0]asplit[x][y];[x]atrim=0:283.05[a];[y]atrim=start=$(awk 'BEGIN{print 8615/30}'),asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.05:c1=tri:c2=tri" -c:a pcm_s16le $U-effekter.wav
for f in $U.mp4 $U-effekter.wav; do ffprobe -v error -show_entries format=duration -of csv=p=0 $f; done
