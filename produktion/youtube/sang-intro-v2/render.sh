#!/bin/bash
# Sångintro v2: ./render.sh 1 3 4.5 → stills/; ./render.sh [--snabb] [--en] → <mappens namn>[-en].mp4, effekterna och intro-med-ljud.mp4 (med jingeln).
# Fungerar också i en kopia i avsnitt/NNN/intro/ (ger då intro.mp4 och intro-effekter.wav).
# Kör filmen genom verktyg/rendera-plats.sh (högst två tunga jobb).
set -e -o pipefail
cd "$(dirname "$0")"
R=../../../avsnitt/030-borsta-borsta-gulliga-djur/scener/render.mjs   # ?farg= och ?titel= går inte genom render.mjs: sätt förvalet i index.html i avsnittets kopia
case "$1" in [0-9]*) node $R . "$@"; exit;; esac
node $R . "$@" > /dev/null
D=$(basename "$PWD"); X=; J=produktion/youtube/sang-intro/jingel.m4a; L=8.7; F=8.35:d=0.35
case " $* " in *" --en "*) X=-en; J=format/jingel-en.m4a; L=7.75; F=7.25:d=0.5;; esac   # engelska: TINY CRAYON TV, jingeln tonas ut 7,25–7,75
ffmpeg -loglevel error -y -i "$D$X.mp4" -i ../../../$J -i "$D$X-effekter.wav" \
  -filter_complex "[1:a]atrim=0:$L,afade=t=out:st=$F[j];[j][2:a]amix=inputs=2:normalize=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -t $L intro-med-ljud$X.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 intro-med-ljud$X.mp4
