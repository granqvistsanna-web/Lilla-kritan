#!/bin/bash
# Sätter ihop avsnitt 068 (efter molnrenderingen, verktyg/molnrender.sh): scenen i boken med dess effekter (Malins repliker, musens och mullvadens
# ljud, effekterna och naturljudet i scener/boken/boken-effekter.wav) och sist prenumerera-kortet. Ingen logotyp före
# (Sanna 2026-11-28: "remove lilla kritan intro and start with book"; boken är introt).
# Prenumerera-kortet: produktion/youtube/prenumerera. Mixen som 058: effekterna +6 dB; mastras i två pass till −14 LUFS / −1,5 dBTP, AAC 192k → film/avsnitt-068.mp4.
# --en: engelska versionen (boken-en, prenumerera-en) → film/avsnitt-068-en.mp4 (2026-12-04)
set -e
X=""; [ "$1" = --en ] && X=-en && shift; [ "$1" = --de ] && X=-de && shift; [ "$1" = --pl ] && X=-pl && shift   # --de: tyska (2026-12-15), --pl: polska (2026-12-24)
cd "$(dirname "$0")/.."
UT=${1:-film/avsnitt-068$X.mp4}   # förhandsvisning: satt-ihop.sh film/avsnitt-068-forhandsvisning.mp4
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp$X; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
# svenska: rad 44 "Hej då, kritan. Tack för hjälpen." (bild 8490–8614, 283,00–287,17 s) klipps bort ur bild och ljud (Sanna 2026-12-13), som mix-9/klipp-068.sh
KLIPP=""; E=scener/boken/boken$X-effekter.wav
if [ -z "$X" ]; then KLIPP="select='not(between(n,8490,8614))',setpts=N/30/TB,"
  ffmpeg -loglevel error -y -i $E -filter_complex "[0]asplit[x][y];[x]atrim=0:283.05[a];[y]atrim=start=287.1667,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.05:c1=tri:c2=tri" -c:a pcm_s16le $T/effekter.wav; E=$T/effekter.wav; fi
ffmpeg -loglevel error -y -i scener/boken/boken$X.mp4 -vf "${KLIPP}scale=1920:1080:out_range=tv" -color_range tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
ffmpeg -loglevel error -y -i $E -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/utan-musik.wav
bash ../../produktion/three-rum/popupbok/musik.sh $T/utan-musik.wav $SC $T/mix.wav   # bokens musik i introt och slutet
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
