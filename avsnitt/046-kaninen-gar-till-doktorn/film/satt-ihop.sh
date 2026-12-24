#!/bin/bash
# Avsnitt 046 för YouTube: scenens film (molnrender eller render-delat, med Malin, effekterna och bädden) utan intro, så scentid = filmtid.
# Mastras i två pass till −14 LUFS / −1,5 dBTP med limiter sist (som 047) → film/avsnitt-046.mp4. Bilden kopieras.
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen → film/avsnitt-046-en.mp4 (2026-12-04), i 054:s och 060:s mönster: det engelska bilderboksintrot
# (Little Animal Stories!, kaninen i fönstret), scenen mottagningen-en och prenumerera-en, mixen +6 dB och mastrad i två pass.
# Den svenska vägen nedanför är orörd (scenen ensam).
# --pl / --de: samma sak med språkets intro, scen (mottagningen-pl / -de) och prenumerera-kort (2026-12-24).
if [ "$1" = --en ] || [ "$1" = --pl ] || [ "$1" = --de ]; then
  L=${1#--}
  UT=film/avsnitt-046-$L.mp4
  INTRO=../../produktion/youtube/bilderbok-intro/intro-$L-kaninen-kanel
  PREN=../../produktion/youtube/prenumerera/prenumerera-$L
  SCEN=scener/mottagningen/mottagningen-$L
  langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
  T=film/.tmp-$L; mkdir -p $T
  V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i $INTRO.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/00.mp4
  ffmpeg -loglevel error -y -i $SCEN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
  printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
  MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
  ffmpeg -loglevel error -y -i $INTRO-effekter.wav -i $SCEN-effekter.wav -i $PREN-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/mix.wav
  M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
    "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
  rm -rf $T
  langd $UT
  exit 0
fi
IN=scener/mottagningen/mottagningen.mp4; UT=film/avsnitt-046.mp4
M=$(ffmpeg -hide_banner -i $IN -vn -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $IN -filter_complex \
  "[0:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,volume=1dB,alimiter=limit=0.80:level=false,volume=-0.3dB,alimiter=limit=0.84:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
