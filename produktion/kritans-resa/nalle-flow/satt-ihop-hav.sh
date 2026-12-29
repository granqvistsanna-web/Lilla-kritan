#!/bin/bash
# Hela 120 Bussen till havet: bilden och ljudet (ljud/bygg-gard.py med AVSNITT=havet). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-hav.sh [text|ljud]
# → avsnitt/120-bussen-till-havet/film/avsnitt-120-forhandsvisning.mp4       ljud: bara nytt ljud på samma bild (också efter `text`: ljud text)
# text: förhandsvisningen utan röst, av de snabba delarna med Malins rader som text → avsnitt-120-forhandsvisning-text.mp4
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/120-bussen-till-havet/film; mkdir -p $U; X=; N=; [ "${*: -1}" = text ] && { X=-text; N=-snabb; }; [ "${*: -1}" = rost ] && N=-snabb
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT; F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; D="krabban skoldpaddan blackfisken fika-havet delfinen slut-havet"; V=film/hav-vagen-in-havet$N.mp4; I=; G=; n=1
  if [ -n "$X" ]; then python3 ljud/text-hav.py $T/text.mp4; V=$T/text.mp4; D=; fi
  bash $R/verktyg/kritovergang/skarv.sh film/intro-havet.mp4 $V b-${FARG:-5cc5cf} $T/a.mp4
  I="-i $T/a.mp4"; G="[0:v]$F[v0];"
  for f in $(for d in $D; do echo film/hav-$d$N.mp4; done) kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-hav$X.mp4
fi
# utan Malins röst drar mastringen upp musiken: textversionen sänks 5 dB
AVSNITT=havet python3 ljud/bygg-gard.py ljud/hav-mix.wav $R/assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9
ffmpeg -v error -y -i film/bild-hav$X.mp4 -i ljud/hav-mix.wav -map 0:v -map 1:a -af volume=$([ -n "$X" ] && echo -5dB || echo 0dB) -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-120-forhandsvisning$X.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-120-forhandsvisning$X.mp4
