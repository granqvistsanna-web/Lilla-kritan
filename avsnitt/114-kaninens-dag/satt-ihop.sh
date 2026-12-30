#!/bin/bash
# bash verktyg/rendera-plats.sh bash avsnitt/114-kaninens-dag/satt-ihop.sh [scenfilm] [utfil]
#
# Scenfilmen (med Malin och effekterna) + prenumerera-kortet → film/114-kaninens-dag.mp4. Mönstret är 103:s film/satt-ihop.sh, utan bokens musik.
# Outrot är prenumerera-kortet (Sanna 2026-12-22, produktion/youtube/intro-outro-kort-status.md): inget intro, inget bilderboksoutro (kaninen sover).
# Scenen slutar på det vita papperet och kortet öppnar ur svart, därför tonas de sista 0,5 s till svart (längden ändras inte).
# Mastras till ca −14 LUFS med en rak höjning och en begränsare, AAC 192k. En befintlig utfil flyttas till aldre/ bredvid den.
# Inte loudnorm i två pass längre (2026-12-30): filmens omfång är 18 LU, då går loudnorm över till sitt dynamiska läge och lyfter allt som är
# tyst. Den låga musiken pumpades upp överallt där Malin inte pratar, och introt blev starkare än rösten.
set -e
HAR=$(cd "$(dirname "$0")" && pwd)
SCEN=${1:-$HAR/film/114-kaninens-dag-scen.mp4}; UT=${2:-$HAR/film/114-kaninens-dag.mp4}
PREN=$HAR/../../produktion/youtube/prenumerera
[ -f "$SCEN" ] || { echo "Scenfilmen saknas: $SCEN (rendera den i fframes/ först, se manus.md)" >&2; exit 1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
SC=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$SCEN")
TON=$(awk "BEGIN{print $SC-0.5}"); PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")

ST=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -loglevel error -y -i "$SCEN" -i "$PREN/prenumerera-effekter.wav" -filter_complex \
  "[0:a]$ST,apad,atrim=0:$SC,afade=t=out:st=$TON:d=0.5[s];[1:a]$ST,adelay=$PS|$PS[p];[s][p]amix=inputs=2:duration=longest:normalize=0[a]" \
  -map "[a]" -c:a pcm_s24le "$T/mix.wav"
M=$(ffmpeg -hide_banner -i "$T/mix.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
# höjningen: så långt är mixen från −13,5 LUFS (begränsaren tar ca en halv LU på topparna)
G=$(awk "BEGIN{print -13.5-($(v input_i))}")

V="scale=1920:1080:out_range=tv,fps=30,format=yuv420p,setsar=1"
ffmpeg -loglevel error -y -i "$SCEN" -i "$PREN/prenumerera.mp4" -i "$T/mix.wav" -filter_complex \
  "[0:v]$V,fade=t=out:st=$TON:d=0.5[s];[1:v]$V[p];[s][p]concat=n=2:v=1:a=0[v];[2:a]volume=${G}dB,aresample=48000,alimiter=limit=0.76:attack=5:release=50:level=false[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -crf 18 -color_range tv -c:a aac -b:a 192k -movflags +faststart "$T/ut.mp4"

mkdir -p "$(dirname "$UT")"
if [ -f "$UT" ]; then
  mkdir -p "$(dirname "$UT")/aldre"
  mv "$UT" "$(dirname "$UT")/aldre/$(basename "${UT%.mp4}")-$(date +%Y%m%d%H%M%S).mp4"
fi
mv "$T/ut.mp4" "$UT"

echo "Klar: $UT"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate:format=duration -of default=nw=1 "$UT"
ffmpeg -hide_banner -nostats -i "$UT" -vn -af ebur128 -f null - 2>&1 | awk '/Integrated loudness/{getline; print "ljudnivå: " $2 " LUFS"}'
