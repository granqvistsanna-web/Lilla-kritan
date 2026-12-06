#!/bin/bash
# Sätter ihop avsnitt 047 (efter node verktyg/render-delat.mjs avsnitt/047-katten-aker-buss/scener/resan [--snabb]) UTAN intro:
# filmen är en julkalenderlucka (som 040), kalenderramen är introt, så scentid = filmtid. Allt ljud (Malin, effekterna,
# vinterljudet och bussbrummet) ligger redan i scener/resan/resan-effekter.wav. Ingen musik än.
# Mastras i två pass till −14 LUFS / −1,5 dBTP, limiter sist → film/avsnitt-047.mp4 (med --snabb: film/avsnitt-047-snabb.mp4, 960×540).
set -e
cd "$(dirname "$0")/.."
# --en (2026-12-06, som 044): den ENGELSKA versionen. Little Animal Stories!-introt med katten, scenen scener/resan/resan-en.mp4
# (rader-en.json, Shannys repliker) och prenumerera-en sist → film/avsnitt-047-en.mp4 (eller $2). Den svenska luckan rörs inte.
# Scenens effekt-wav har redan allt ljud. Introts, scenens (flyttad med introts längd) och kortets ljud +6 dB som 044;
# mastras till −14 LUFS / −1,5 dBTP (loudnorm i två pass, limiter sist). Kör: bash film/satt-ihop.sh --en [utfil]
if [ "$1" = --en ]; then
  UT=${2:-film/avsnitt-047-en.mp4}
  INTRO=../../produktion/youtube/bilderbok-intro/intro-en-katten-kaj PREN=../../produktion/youtube/prenumerera/prenumerera-en
  SC=scener/resan/resan-en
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
  exit 0
fi
if [ "$1" = "--snabb" ]; then UT=film/avsnitt-047-snabb.mp4; VF="scale=960:540"; R=15; else UT=film/avsnitt-047.mp4; VF="scale=1920:1080"; R=30; fi
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; mkdir -p $T
ffmpeg -loglevel error -y -i scener/resan/resan.mp4 -vf $VF -c:v libx264 -pix_fmt yuv420p -r $R -an $T/bild.mp4
TOT=$(langd $T/bild.mp4)
ffmpeg -loglevel error -y -i scener/resan/resan-effekter.wav -af "aformat=sample_rates=48000:channel_layouts=stereo,apad,atrim=0:$TOT" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,volume=1dB,alimiter=limit=0.80:level=false,volume=-0.3dB,alimiter=limit=0.84:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
