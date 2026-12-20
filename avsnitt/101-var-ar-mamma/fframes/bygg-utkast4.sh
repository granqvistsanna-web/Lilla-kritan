#!/bin/bash
# Utkast 4 av 101 i 3D: renderar hela scenen och lägger på kartorna ur utkast 3 (rad 14 och 36) med 0,45 s toning, sedan ljudet.
set -e
cd "$(dirname "$0")"
F=../film; U3=../utkast-3/film/utkast-3.mp4
# kartans två bitar renderas om ur utkast-3/scen.js (klistermärket med hjältens huvud, granskningen 20/12):
#   node avsnitt/101-var-ar-mamma/utkast-3/bygg.mjs --fran 92.83 --till 105.23  (och --fran 231.43 --till 236.63)
K1=../utkast-3/film/bit-92.83-105.23.mp4; K2=../utkast-3/film/bit-231.43-236.63.mp4
mkdir -p $F
# --draft: halv upplösning och snabbaste kodningen (förhandsvisning); kartans bitar skalas till samma storlek
D=; R=1920:1080
[ "$1" = "--draft" ] && { D=--draft; R=960:540; }
[ "$1" = "--bara-ihop" ] || ../../../target-rust/release/var-ar-mamma101 render $D 0s..270.37s -o $F/utkast-4-bild.mp4
ffmpeg -y -v error -i $F/utkast-4-bild.mp4 -i $U3 -i $K1 -i $K2 -filter_complex "
[2:v]setpts=PTS-STARTPTS,scale=$R:flags=lanczos,format=yuva420p,fade=in:st=0:d=0.45:alpha=1,fade=out:st=11.95:d=0.45:alpha=1,setpts=PTS+92.83/TB[k1];
[3:v]setpts=PTS-STARTPTS,scale=$R:flags=lanczos,format=yuva420p,fade=in:st=0:d=0.45:alpha=1,fade=out:st=4.75:d=0.45:alpha=1,setpts=PTS+231.43/TB[k2];
[0:v][k1]overlay=eof_action=pass[a];[a][k2]overlay=eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 1:a -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -shortest $F/utkast-4.mp4
echo klar: $F/utkast-4.mp4
