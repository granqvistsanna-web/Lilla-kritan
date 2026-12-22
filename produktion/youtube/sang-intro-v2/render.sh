#!/bin/bash
# Sångintro v2: ./render.sh 1 3 4.5 → stills/; ./render.sh [--snabb] → sang-intro-v2.mp4, effekterna och intro-med-ljud.mp4 (med jingeln).
# Kör filmen genom verktyg/rendera-plats.sh (högst två tunga jobb).
set -e -o pipefail
cd "$(dirname "$0")"
R=../../../avsnitt/030-borsta-borsta-gulliga-djur/scener/render.mjs
case "$1" in [0-9]*) node $R . "$@"; exit;; esac
node $R . "$@" > /dev/null
ffmpeg -loglevel error -y -i sang-intro-v2.mp4 -i ../sang-intro/jingel.m4a -i sang-intro-v2-effekter.wav \
  -filter_complex "[1:a]atrim=0:8.7,afade=t=out:st=8.35:d=0.35[j];[j][2:a]amix=inputs=2:normalize=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -t 8.7 intro-med-ljud.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 intro-med-ljud.mp4
