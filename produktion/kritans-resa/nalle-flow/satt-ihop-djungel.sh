#!/bin/bash
# Hela 107 Bussen till djungeln: bilden och ljudet (ljud/bygg-gard.py med AVSNITT=djungeln). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-djungel.sh [ljud]
# → avsnitt/107-bussen-till-djungeln/film/avsnitt-107-forhandsvisning.mp4       med `ljud`: bara nytt ljud på samma bild
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/107-bussen-till-djungeln/film; mkdir -p $U
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT
  bash $R/verktyg/kritovergang/skarv.sh film/intro-djungeln.mp4 film/djungel-vagen-in-djungeln.mp4 b-${FARG:-1f6b4a} $T/a.mp4
  F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  for f in $T/a.mp4 film/djungel-{grodan,apan,sengangaren,fika-djungeln,papegojan,slut-djungeln}.mp4 kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-djungel.mp4
fi
ffmpeg -v error -y -i film/bild-djungel.mp4 -i ljud/djungel-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-107-forhandsvisning.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-107-forhandsvisning.mp4
