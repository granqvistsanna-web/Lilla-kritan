#!/bin/bash
# Leka-mixen utkast 3: sångintro v2 slutar i ett heltäckande gult kritsvep. Första Gissa öppnas ur samma gula med övergångens andra halva (bild 27–62)
# och ett swoosh, i stället för att få en hel övergång till ovanpå introts svep. Kör: bash kallor/oppna.sh (från leka-mix/)
set -e
R=../../../..; IN=$R/produktion/youtube/shorts/gissa/lekplatsen/sandlada/sandlada-liggande-mix.mp4
ffmpeg -loglevel error -y -i $IN -i $R/verktyg/kritovergang/bilder/a-f7c225.mov -i $R/assets/ljud/effekter/swoosh/swoosh-1.m4a -filter_complex \
 "[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[u];[0:v]fps=30[b];[b][u]overlay=eof_action=pass[v];[2:a]adelay=80:all=1,volume=-14dB[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k kallor/sandlada-oppnad.mp4
