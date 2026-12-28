#!/bin/bash
# 122 Bussen till hagen, förhandsvisningen med text i stället för röst: bash ../../../verktyg/rendera-plats.sh bash satt-ihop-hagen.sh [ljud]
# → avsnitt/122-bussen-till-hagen/film/avsnitt-122-forhandsvisning-text.mp4       med `ljud`: bara nytt ljud på samma bild
# rost: förhandsvisningen med Malins röst, av de snabba delarna, utan text och med fullt ljud → avsnitt-122-forhandsvisning.mp4 (bara nytt ljud: ljud rost)
# Slutfilmen: rendera utan `snabb` och gör som satt-ihop-flod.sh.
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/122-bussen-till-hagen/film; mkdir -p $U
if [ "${*: -1}" = rost ]; then
  python3 -c "import sys; sys.path.insert(0,'ljud'); __import__('text-hagen')"      # stannar om två rader krockar
  if [ "$1" != ljud ]; then
    T=$(mktemp -d); trap 'rm -rf $T' EXIT; F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
    bash $R/verktyg/kritovergang/skarv.sh film/intro-hagen.mp4 film/hage-vagen-in-hagen-snabb.mp4 b-${FARG:-7fb04c} $T/a.mp4
    for f in $T/a.mp4 film/hage-{hasten,ankan,hunden,fika-hagen,geten,slut-hagen}-snabb.mp4 kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
    for ((i=0;i<n;i++)); do G="$G[v$i]"; done
    ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-hagen.mp4
  fi
  AVSNITT=hagen python3 ljud/bygg-gard.py ljud/hagen-mix.wav $R/assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9 > ljud/hagen-lista.txt
  if grep "ingen röst än" ljud/hagen-lista.txt; then exit 1; fi
  ffmpeg -v error -y -i film/bild-hagen.mp4 -i ljud/hagen-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-122-forhandsvisning.mp4
  ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-122-forhandsvisning.mp4; exit
fi
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT
  bash $R/verktyg/kritovergang/skarv.sh film/intro-hagen.mp4 film/hage-vagen-in-hagen-snabb.mp4 b-${FARG:-7fb04c} $T/a.mp4
  python3 ljud/text-hagen.py film/bild-hagen-text.mp4 $T/a.mp4
fi
AVSNITT=hagen python3 ljud/bygg-gard.py ljud/hagen-mix.wav $R/assets/ljud/musik/kritans-resa/savannen/savann-badd-b-lang.m4a -13.9 > ljud/hagen-lista.txt
# utan röst höjer mastringen musiken och effekterna för mycket: sänk tillbaka så att de ligger där de gör under Malin (NIVA i dB)
ffmpeg -v error -y -i film/bild-hagen-text.mp4 -i ljud/hagen-mix.wav -map 0:v -map 1:a -af "volume=${NIVA:--6}dB" -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-122-forhandsvisning-text.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-122-forhandsvisning-text.mp4
