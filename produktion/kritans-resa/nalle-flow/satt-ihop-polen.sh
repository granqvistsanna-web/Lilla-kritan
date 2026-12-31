#!/bin/bash
# Hela 141 Bussen till Polen: bilden och ljudet (ljud/bygg-gard.py med AVSNITT=polen). bash ../../../verktyg/rendera-plats.sh bash satt-ihop-polen.sh [text|rost|ljud]
# → avsnitt/141-bussen-till-polen/film/avsnitt-141-forhandsvisning.mp4       ljud: bara nytt ljud på samma bild (också efter `text`: ljud text)
# text: förhandsvisningen utan röst, av de snabba delarna med Malins rader som text → avsnitt-141-forhandsvisning-text.mp4
# rost: förhandsvisningen med Malins röst, av de snabba delarna, utan text → avsnitt-141-forhandsvisning.mp4 (bara nytt ljud: ljud)
set -e; cd "$(dirname "$0")"; R=../../..; U=$R/avsnitt/141-bussen-till-polen/film; mkdir -p $U; X=; N=; [ "${*: -1}" = text ] && { X=-text; N=-snabb; }; [ "${*: -1}" = rost ] && N=-snabb
if [ "$1" != ljud ]; then
  T=$(mktemp -d); trap 'rm -rf $T' EXIT; F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; D="storken malade-huset visenten fika-polen draken slut-polen"; V=film/polen-vagen-in-polen$N.mp4; I=; G=; n=1
  if [ -n "$X" ]; then python3 ljud/text-polen.py $T/text.mp4; V=$T/text.mp4; D=; fi
  bash $R/verktyg/kritovergang/skarv.sh film/intro-polen.mp4 $V b-${FARG:-d9584d} $T/a.mp4
  I="-i $T/a.mp4"; G="[0:v]$F[v0];"
  for f in $(for d in $D; do echo film/polen-$d$N.mp4; done) kort/kort-resa.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset fast -crf 17 film/bild-polen$X.mp4
fi
# utan Malins röst drar mastringen upp musiken: textversionen sänks 5 dB
# bygg-gard.py räknar med 2,2 s vila för rad 01b, som är struken i 141: här körs den med vilan 0 (VILA i stopp/src/polen_vag.rs)
G=$(mktemp); sed "/__name__':'polen'/s/V=2.2;/V=q['T_'].VILA;/" ljud/bygg-gard.py > $G; grep -q "V=q\['T_'\].VILA" $G || { echo "FEL: polen-raden i bygg-gard.py har ändrats"; exit 1; }
AVSNITT=polen python3 $G ljud/polen-mix.wav $R/assets/ljud/musik/kritans-resa/landet/landet-badd-a-lang.m4a -14.8
ffmpeg -v error -y -i film/bild-polen$X.mp4 -i ljud/polen-mix.wav -map 0:v -map 1:a -af volume=$([ -n "$X" ] && echo -5dB || echo 0dB) -c:v copy -c:a aac -b:a 192k -movflags +faststart $U/avsnitt-141-forhandsvisning$X.mp4
ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $U/avsnitt-141-forhandsvisning$X.mp4
