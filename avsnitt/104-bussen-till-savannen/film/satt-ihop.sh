#!/bin/bash
# Sätter ihop avsnitt 104: introt till och med stopp 4 (produktion/kritans-resa/stopp/film/vagen-in-stopp-1-4-med-formleken.mp4), slutet
# (…/slut.mp4) med rakt klipp, och prenumerera-kortet. Kritans resa-jingeln (F) kommer tillbaka lågt när Malin sagt "Vi ses!" och klingar ut
# med kortet. Mastrad till −14 LUFS / −1,5 dBTP, AAC 192k, som 103.
#   bash verktyg/rendera-plats.sh bash avsnitt/104-bussen-till-savannen/film/satt-ihop.sh   → film/avsnitt-104.mp4 (den gamla till film/aldre/)
set -e
cd "$(dirname "$0")/.."
R=../..; F=$R/produktion/kritans-resa/stopp/film; UT=film/avsnitt-104.mp4
DEL=("$F/vagen-in-stopp-1-4-med-formleken.mp4" "$F/slut.mp4" "$R/produktion/youtube/prenumerera/prenumerera.mp4")
JINGEL=$R/assets/ljud/musik/kritans-resa/resa-jingel-f.m4a
JINGEL_T=38.3    # s in i slut.mp4 (T_HEJDA + repliken + 0,15 i slut.rs)
JINGEL_DB=-9
langd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }
T=$(mktemp -d); trap 'rm -rf $T' EXIT
ST=aformat=sample_rates=48000:channel_layouts=stereo
for i in 0 1 2; do L=$(langd "${DEL[$i]}")
  ffmpeg -loglevel error -y -i "${DEL[$i]}" -vf scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m -an -c:v libx264 -preset veryfast -crf 18 $T/$i.mp4 &
  ffmpeg -loglevel error -y -i "${DEL[$i]}" -vn -af "$ST,apad,atrim=0:$L" -c:a pcm_s24le $T/$i.wav &
  echo "file '$i.mp4'" >> $T/bild.txt; echo "file '$i.wav'" >> $T/ljud.txt; done; wait
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
MS=$(awk "BEGIN{printf \"%d\", ($(langd "${DEL[0]}")+$JINGEL_T)*1000}"); TOT=$(langd $T/bild.mp4)
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/ljud.txt -i $JINGEL -filter_complex \
  "[1:a]$ST,volume=${JINGEL_DB}dB,afade=t=in:d=0.2,adelay=$MS:all=1[j];[0:a][j]amix=inputs=2:duration=first:normalize=0,afade=t=out:st=$(awk "BEGIN{print $TOT-0.5}"):d=0.5[a]" -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
[ -f "$UT" ] && { mkdir -p film/aldre; mv "$UT" "film/aldre/avsnitt-104-$(date +%Y%m%d%H%M).mp4"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.68:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
langd $UT
