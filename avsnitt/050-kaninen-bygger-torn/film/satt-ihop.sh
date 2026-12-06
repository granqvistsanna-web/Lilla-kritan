#!/bin/bash
# Sätter ihop den engelska versionen av 050 (2026-12-06) efter render.mjs --en av scener/granstugan:
#   bash verktyg/rendera-plats.sh bash avsnitt/050-kaninen-bygger-torn/film/satt-ihop.sh --en
# Den svenska filmen är julkalenderns lucka 23 (scener/granstugan/granstugan.mp4 bakom luckan, produktion/youtube/shorts/jul/hel-video.sh)
# och byggs inte här. Den engelska är en fristående film som 039-en: Little Animal Stories!-introt med kaninen, scenen (granstugan-en,
# rader-en.json), prenumerera-en sist → film/avsnitt-050-en.mp4. Scenens effektspår har Shanny,
# kaninens ljud och julkarolen lågt (som på svenska). Mastras i två pass till −14 LUFS / −1,5 dBTP.
set -e
cd "$(dirname "$0")/.."
[ "$1" = --en ] || { echo "bara --en: den svenska filmen är julkalenderns lucka 23" >&2; exit 1; }
UT=film/avsnitt-050-en.mp4
INTRO=../../produktion/youtube/bilderbok-intro/intro-en-kaninen-kanel PREN=../../produktion/youtube/prenumerera/prenumerera-en
SC=scener/granstugan/granstugan-en
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; mkdir -p $T
V="-vf scale=1920:1080:out_range=tv -c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $INTRO.mp4 $V $T/00.mp4
ffmpeg -loglevel error -y -i $SC.mp4 $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN.mp4 $V $T/02.mp4
# concat-filtret, inte concat -c copy (039: med copy hamnade introts bildrutor inte först)
ffmpeg -loglevel error -y -i $T/00.mp4 -i $T/01.mp4 -i $T/02.mp4 -filter_complex "[0:v]setsar=1[a];[1:v]setsar=1[b];[2:v]setsar=1[c];[a][b][c]concat=n=3:v=1:a=0[v]" \
  -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 30 $T/bild.mp4
IN=$(langd $T/00.mp4); SL=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
IMS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PMS=$(awk "BEGIN{printf \"%d\", ($IN+$SL)*1000}")
# introts och kortets ljud ihop med scenens effekter (scenen flyttad med introts längd), som 039 och 054
ffmpeg -loglevel error -y -i $INTRO-effekter.wav -i $SC-effekter.wav -i $PREN-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=$IMS|$IMS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=$PMS|$PMS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
# Mastring: −14 LUFS, true peak ≤ −1,5 dBTP. Loudnorm i två pass, limiter sist.
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.75:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
