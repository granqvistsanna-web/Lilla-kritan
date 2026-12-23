#!/bin/bash
# God natt-mixen: sångintro v2 slutar i ett heltäckande nattblått kritsvep. Första Gissa öppnas ur samma blå med övergångens andra halva (bild 27–62)
# och ett swoosh, i stället för en hel övergång ovanpå introts svep (som leka-mix/kallor/oppna.sh).
# Introts svep och övergångens täckbild har olika kritkorn (Sanna 23/12, 0:09: "texture change abrupt in the transiton"): först tonar introts sista bild
# över i täckbilden på 0,4 s (12 bilder, delen blir 0,4 s längre), sedan öppnas den. Kör: bash kallor/oppna.sh [intro.mp4] (från godnatt-mix/)
set -e
R=../../../..; IN=$R/produktion/youtube/shorts/gissa/godnatt/badkar/badkar-liggande-mix.mp4; INTRO=${1:-intro/intro-v2.mp4}; UT=${UT:-kallor/badkar-oppnad.mp4}
T=$(mktemp -d); ffmpeg -loglevel error -y -sseof -0.1 -i $INTRO -update 1 -q:v 1 $T/sist.png
ffmpeg -loglevel error -y -i $IN -i $R/verktyg/kritovergang/bilder/a-2b3a8f-h.mov -i $R/assets/ljud/effekter/swoosh/swoosh-1.m4a -loop 1 -framerate 30 -t 0.4 -i $T/sist.png -filter_complex \
 "[1:v]split[o1][o2];[o1]trim=start_frame=27,setpts=PTS-STARTPTS[u];[0:v]fps=30[b];[b][u]overlay=eof_action=pass[huvud];
  [o2]trim=start_frame=27:end_frame=28,setpts=PTS-STARTPTS,loop=11:1:0,format=rgba,fade=in:0:12:alpha=1[tack];[3:v]scale=1920:1080,fps=30[sist];[sist][tack]overlay=shortest=1,trim=end_frame=12,setsar=1[fore];
  [huvud]setsar=1[h];[fore][h]concat=n=2:v=1:a=0[v];
  [2:a]adelay=480:all=1,volume=-14dB[s];[0:a]adelay=400:all=1[g];[g][s]amix=inputs=2:duration=first:normalize=0[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k $UT
rm -rf $T; echo "klar $UT"
