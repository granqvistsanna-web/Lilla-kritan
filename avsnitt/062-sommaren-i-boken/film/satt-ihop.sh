#!/bin/bash
# Slutversion 2026-11-30: bara den godkända bokscenen, utan prenumerera-kort.
# Bokens gemensamma musik vid öppningen och stängningen, sänkt under Malin.
# Tvåpassmastring till −14 LUFS / −1,5 dBTP, AAC 192k; molnets bild behålls.
# --en: engelska versionen (boken-en, Shanny) med prenumerera-en före slutet (plan-alla-avsnitt.md ändring 6) → film/avsnitt-062-en.mp4 (2026-12-04)
set -euo pipefail
X=""; [ "${1:-}" = --en ] && X=-en; [ "${1:-}" = --de ] && X=-de; [ "${1:-}" = --pl ] && X=-pl   # --de: tyska (2026-12-13), --pl: polska (2026-12-24)
cd "$(dirname "$0")/.."
UT=film/avsnitt-062$X.mp4
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=$(mktemp -d film/.slutmix-XXXXXX)
trap 'rm -rf "$T"' EXIT
SC=$(langd scener/boken/boken$X.mp4)
if [ -n "$X" ]; then   # bild: boken + prenumerera-kortet; ljud: effekterna +6 dB, kortets ljud efter scenen (som 065)
  V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i scener/boken/boken$X.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
  printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4); PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
  ffmpeg -loglevel error -y -i scener/boken/boken$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/utan-musik.wav
  BILD=$T/bild.mp4; TID=$TOT
else
  ffmpeg -loglevel error -y -i scener/boken/boken-effekter.wav -af \
    "aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad,atrim=0:$SC" \
    -c:a pcm_s24le $T/utan-musik.wav
  BILD=scener/boken/boken.mp4; TID=$SC
fi
bash ../../produktion/three-rum/popupbok/musik.sh $T/utan-musik.wav $SC $T/mix.wav   # bokens musik i introt och slutet
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $BILD -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t "$TID" -movflags +faststart $T/slut.mp4
if [ -f "$UT" ]; then
  mkdir -p film/aldre
  cp "$UT" "film/aldre/avsnitt-062$X-fore-slutmix-$(date +%Y%m%d%H%M%S).mp4"
fi
mv "$T/slut.mp4" "$UT"
langd $UT
