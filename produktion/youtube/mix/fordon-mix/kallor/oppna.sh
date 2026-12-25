#!/bin/bash
# Fordon-mixen: sångintro v2 slutar i ett heltäckande rött kritsvep. 098 öppnas ur samma röda med övergångens andra halva (bild 27–62)
# och ett swoosh (som leka-mix/kallor/oppna.sh). Scenen hagen + dess effekter, så att scenmix lägger bokens intromusik (typ bok). Kör från fordon-mix/.
set -e
R=../../../..; S=$R/avsnitt/098-traktorn-drar-loss-vagnen-i-boken/scener/hagen
ffmpeg -nostdin -loglevel error -y -i $S/hagen.mp4 -i $R/verktyg/kritovergang/bilder/a-de4b2b.mov -filter_complex \
 "[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[u];[0:v]fps=30[b];[b][u]overlay=eof_action=pass[v]" \
 -map "[v]" -an -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 kallor/098.mp4
ffmpeg -nostdin -loglevel error -y -i $S/hagen-effekter.wav -i $R/assets/ljud/effekter/swoosh/swoosh-1.m4a -filter_complex \
 "[1:a]adelay=80:all=1,volume=-20dB[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]" -map "[a]" -ar 48000 -ac 2 kallor/098-effekter.wav
echo "klar kallor/098"
