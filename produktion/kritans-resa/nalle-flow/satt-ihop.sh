#!/bin/bash
# Hela avsnitt 104 med nallen ur Flow, med fikapausen (fika/) mellan zebran och elefanten i raka klipp. Bild och ljud är skilda steg:
#   bash ../../../verktyg/rendera-plats.sh bash satt-ihop.sh        → film/bild.mp4 (stum) och film/avsnitt-104-flow-nalle.mp4
#   LJUD=ny-mix.wav bash satt-ihop.sh ljud                          → bara nytt ljud på samma bild (utan LJUD: det färdiga avsnittets eget)
set -e; cd "$(dirname "$0")"; R=../../..; UT=film/avsnitt-104-flow-nalle.mp4; SK=$R/verktyg/kritovergang/skarv.sh
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT
  [ -f film/del-intro.mp4 ] || { (cd intro && CARGO_TARGET_DIR=$T/mal cargo run --release -q -- render -o $T/intro.mp4 2>/dev/null); cp $T/intro.mp4 film/del-intro.mp4; }     # introt byggs om om filen tas bort
  bash $SK film/del-intro.mp4 film/del-vagen-in.mp4 b-f28d3c $T/a.mp4
  F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  for f in $T/a.mp4 film/del-giraffen.mp4 film/del-lejonet.mp4 film/del-zebran.mp4 film/del-fika.mp4 film/del-elefanten.mp4 film/del-slut.mp4 $R/produktion/youtube/prenumerera/prenumerera.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset medium -crf 17 film/bild.mp4
fi
if [ -n "$LJUD" ]; then A="-c:a aac -b:a 192k"; else LJUD=$R/avsnitt/104-bussen-till-savannen/film/avsnitt-104.mp4; A="-c:a copy"; fi
ffmpeg -v error -y -i film/bild.mp4 -i "$LJUD" -map 0:v -map 1:a -c:v copy $A -movflags +faststart $UT
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $UT
