#!/bin/bash
# Hela 110 Bussen till floden: bilden och ljudet (ljud/bygg-gard.py med AVSNITT=floden). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-flod.sh [ljud]
# → avsnitt/110-bussen-till-floden/film/avsnitt-110-forhandsvisning.mp4       med `ljud`: bara nytt ljud på samma bild
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/110-bussen-till-floden/film; mkdir -p $U
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT
  bash $R/verktyg/kritovergang/skarv.sh film/intro-floden.mp4 film/flod-vagen-in-floden.mp4 b-${FARG:-a9b83c} $T/a.mp4
  F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  for f in $T/a.mp4 film/flod-{strutsen,noshorningen,krokodilen,fika-floden,flodhasten,slut-floden}.mp4 kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-flod.mp4
fi
# +1,2 dB med limiter: Malins toppar höll mixen på -15,1 LUFS (28/12)
ffmpeg -v error -y -i film/bild-flod.mp4 -i ljud/flod-mix.wav -map 0:v -map 1:a -af volume=1.2dB,alimiter=limit=0.68:level=false,aresample=48000 -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-110-forhandsvisning.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-110-forhandsvisning.mp4
