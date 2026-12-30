#!/bin/bash
# Hela 119 Bussen till Sydpolen: bilden och ljudet (ljud/bygg-gard.py med AVSNITT=sydpolen). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-sydpolen.sh [rost|ljud]
# → avsnitt/119-bussen-till-sydpolen/film/avsnitt-119-forhandsvisning.mp4       ljud: bara nytt ljud på samma bild
# rost: förhandsvisningen av de snabba delarna → avsnitt-119-forhandsvisning.mp4 (bara nytt ljud: ljud)
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/119-bussen-till-sydpolen/film; mkdir -p $U; N=; [ "${*: -1}" = rost ] && N=-snabb
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT; F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; D="albatrossen sjoelefanten spackhuggaren fika-sydpolen pingvinerna slut-sydpolen"; V=film/sydpolen-vagen-in-sydpolen$N.mp4; I=; G=; n=1
  bash $R/verktyg/kritovergang/skarv.sh film/intro-sydpolen.mp4 $V b-${FARG:-f0b7c4} $T/a.mp4
  I="-i $T/a.mp4"; G="[0:v]$F[v0];"
  for f in $(for d in $D; do echo film/sydpolen-$d$N.mp4; done) kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-sydpolen.mp4
fi
AVSNITT=sydpolen python3 ljud/bygg-gard.py ljud/sydpolen-mix.wav $R/assets/ljud/musik/kritans-resa/isen/isen-badd-a-lang.m4a -15.9
ffmpeg -v error -y -i film/bild-sydpolen.mp4 -i ljud/sydpolen-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-119-forhandsvisning.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-119-forhandsvisning.mp4
