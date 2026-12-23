#!/bin/bash
# Hela 108 Bussen till bondgården: bilden och ljudet (ljud/bygg-gard.py). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-gard.sh [ljud]
# → avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-forhandsvisning.mp4       med `ljud`: bara nytt ljud på samma bild
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/108-bussen-till-bondgarden/film; mkdir -p $U
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT
  bash $R/verktyg/kritovergang/skarv.sh film/intro-bondgarden.mp4 film/gard-vagen-in.mp4 b-${FARG:-4fae4a} $T/a.mp4
  F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  for f in $T/a.mp4 film/gard-{kon,grisen,honan,fika,lamm-a,lamm-ute,lamm-b,slut}.mp4 $R/produktion/youtube/prenumerera/prenumerera.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-gard.mp4
fi
ffmpeg -v error -y -i film/bild-gard.mp4 -i ljud/gard-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-108-forhandsvisning.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-108-forhandsvisning.mp4
