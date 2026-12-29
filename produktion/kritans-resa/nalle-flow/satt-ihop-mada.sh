#!/bin/bash
# Hela 123 Bussen till Madagaskar: bilden och ljudet (ljud/bygg-gard.py med AVSNITT=madagaskar). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-mada.sh [text|ljud]
# → avsnitt/123-bussen-till-madagaskar/film/avsnitt-123-forhandsvisning.mp4       ljud: bara nytt ljud på samma bild (också efter `text`: ljud text)
# text: förhandsvisningen utan röst, av de snabba delarna med Malins rader som text → avsnitt-123-forhandsvisning-text.mp4
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/123-bussen-till-madagaskar/film; mkdir -p $U; X=; N=; [ "${*: -1}" = text ] && { X=-text; N=-snabb; }; [ "${*: -1}" = rost ] && N=-snabb
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT; F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; D="lemuren flamingon geckon fika-madagaskar kameleonten slut-madagaskar"; V=film/mada-vagen-in-madagaskar$N.mp4; I=; G=; n=1
  if [ -n "$X" ]; then python3 ljud/text-mada.py $T/text.mp4; V=$T/text.mp4; D=; fi
  bash $R/verktyg/kritovergang/skarv.sh film/intro-madagaskar.mp4 $V b-${FARG:-b98ad0} $T/a.mp4
  I="-i $T/a.mp4"; G="[0:v]$F[v0];"
  for f in $(for d in $D; do echo film/mada-$d$N.mp4; done) kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-mada$X.mp4
fi
# utan Malins röst drar mastringen upp musiken: textversionen sänks 5 dB
AVSNITT=madagaskar python3 ljud/bygg-gard.py ljud/mada-mix.wav $R/assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9
ffmpeg -v error -y -i film/bild-mada$X.mp4 -i ljud/mada-mix.wav -map 0:v -map 1:a -af volume=$([ -n "$X" ] && echo -5dB || echo 0dB) -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-123-forhandsvisning$X.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-123-forhandsvisning$X.mp4
