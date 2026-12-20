#!/bin/bash
# Utkast 5 av 101 (manus 3): renderar scenen, lägger på kartorna ur utkast 3 (rad 14 och 36, samma tider som i utkast 4) och ljudet ur ljud.mjs.
# bygg-utkast5.sh [--draft]
set -e
cd "$(dirname "$0")"
F=../film; K1=../utkast-3/film/bit-92.83-105.23.mp4; K2=../utkast-3/film/bit-231.43-236.63.mp4
D=; R=1920:1080
[ "$1" = "--draft" ] && { D=--draft; R=960:540; }
node ljud.mjs
L=$(grep -o "SCENLANGD: f64 = [0-9.]*" src/rader.rs | grep -o "[0-9.]*$")
../../../target-rust/release/var-ar-mamma101-u5 render $D 0s..${L}s -o $F/utkast-5-bild.mp4
ffmpeg -y -v error -i $F/utkast-5-bild.mp4 -i $F/utkast-5-ljud.m4a -i $K1 -i $K2 -filter_complex "
[2:v]setpts=PTS-STARTPTS,scale=$R:flags=lanczos,format=yuva420p,fade=in:st=0:d=0.45:alpha=1,fade=out:st=11.95:d=0.45:alpha=1,setpts=PTS+92.83/TB[k1];
[3:v]setpts=PTS-STARTPTS,scale=$R:flags=lanczos,format=yuva420p,fade=in:st=0:d=0.45:alpha=1,fade=out:st=4.75:d=0.45:alpha=1,setpts=PTS+231.43/TB[k2];
[0:v][k1]overlay=eof_action=pass[a];[a][k2]overlay=eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 1:a -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -shortest $F/utkast-5.mp4
echo klar: $F/utkast-5.mp4
