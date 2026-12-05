#!/bin/bash
# Sätter ihop den ENGELSKA versionen av 044 (2026-12-05, efter 039:s --en): Little Animal Stories!-introt med katten, scenen
# scener/bjorkdungen/bjorkdungen-en.mp4 (rader-en.json, Shannys repliker) och prenumerera-en sist → film/avsnitt-044-en.mp4.
# Den svenska filmen (julkalenderns lucka 8) byggdes i luckan och rörs inte; skriptet gör bara den engelska.
# Scenens effekt-wav har redan fågelkvittret och julbädden. Introts, scenens (flyttad med introts längd) och kortets ljud +6 dB
# som 039/051; mastras till −14 LUFS / −1,5 dBTP (loudnorm i två pass, limiter sist). Kör: bash film/satt-ihop.sh --en [utfil]
set -e
cd "$(dirname "$0")/.."
[ "$1" = --en ] || { echo "bara engelska: bash film/satt-ihop.sh --en [utfil]"; exit 1; }
UT=${2:-film/avsnitt-044-en.mp4}
INTRO=../../produktion/youtube/bilderbok-intro/intro-en-katten-kaj PREN=../../produktion/youtube/prenumerera/prenumerera-en
SC=scener/bjorkdungen/bjorkdungen-en
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp-en; mkdir -p $T
V="-vf scale=1920:1080:out_range=tv -c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $INTRO.mp4 $V $T/00.mp4
ffmpeg -loglevel error -y -i $SC.mp4 $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN.mp4 $V $T/02.mp4
# concat-filtret, inte concat -c copy (039, 5/12: med copy hamnade introts bildrutor inte först)
ffmpeg -loglevel error -y -i $T/00.mp4 -i $T/01.mp4 -i $T/02.mp4 -filter_complex "[0:v]setsar=1[a];[1:v]setsar=1[b];[2:v]setsar=1[c];[a][b][c]concat=n=3:v=1:a=0[v]" \
  -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 30 $T/bild.mp4
IN=$(langd $T/00.mp4); SCL=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
IMS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PMS=$(awk "BEGIN{printf \"%d\", ($IN+$SCL)*1000}")
ffmpeg -loglevel error -y -i $INTRO-effekter.wav -i $SC-effekter.wav -i $PREN-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=$IMS|$IMS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=$PMS|$PMS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,volume=6dB,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.75:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
