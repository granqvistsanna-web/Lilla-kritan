#!/bin/bash
# 074 A till Ö, bilen, som sista del i ABC-mixarna (Sanna 9/12: 074 sist, sedan Malins hej då och mixens prenumerera-kort).
# Bara sångscenen (scener/bilen, hela sången 0–149,6, oklippt), inget sångintro, ingen kritan-ritar, inget eget kort/outro.
# Malins "Hej då!" (ABC D:s p-hej-da-slut) 0,7 s efter "Bra jobbat!" (sjungs 136,75–137,6), över sångens slutmusik.
#   bash film/satt-ihop-bilen-mix.sh   -> film/avsnitt-074-bilen-mix.mp4   (läses av produktion/youtube/mix/mix-abc-a-j/satt-ihop.py)
set -e
cd "$(dirname "$0")/.."
B=scener/bilen/bilen; HEJ=../../assets/ljud/roster/alfabet/abc-d-recept-3/p-hej-da-slut.m4a; HT=138.3
UT=film/avsnitt-074-bilen-mix.mp4; L=149.6; ST="aformat=sample_rates=48000:channel_layouts=stereo"
ffmpeg -loglevel error -y -i $B.mp4 -i sang.m4a -i $B-effekter.wav -i $HEJ -filter_complex \
  "[1:a]$ST[s];[2:a]$ST,volume=3dB[e];[3:a]$ST,volume=2dB,adelay=$(python3 -c "print(round($HT*1000))"):all=1[h];[s][e][h]amix=inputs=3:duration=first:normalize=0,apad,atrim=0:$L,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
  -map 0:v -map "[a]" -t $L -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
