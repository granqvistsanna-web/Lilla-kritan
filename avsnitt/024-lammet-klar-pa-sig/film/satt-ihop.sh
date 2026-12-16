#!/bin/bash
# Sätter ihop avsnitt 024 (efter film/rendera.sh): det gemensamma bilderboksintrot (produktion/youtube/bilderbok-intro,
# längden läses ur filen och scenens ljud fördröjs lika mycket) och scenen, som börjar på tomt papper, med dess effekter
# (Malins repliker, lammets ba-gullig, ljudeffekterna, skogsljud och hemmaljud i scener/hallen/hallen-effekter.wav).
# Ingen sång. Mixen som 020/021: effekter +6 dB; mastras i två pass till −14 LUFS / −1,5 dBTP, AAC 192k → film/avsnitt-024.mp4.
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen (som 023): introt "Little Animal Stories!" med lammet (intro-en-lammet-ludde), hallen-en och sist
# prenumerera-kortet på engelska (prenumerera-en; den svenska filmen har inget kort och är orörd) → film/avsnitt-024-en.mp4 (2026-12-05)
X=""; IN0=intro; [ "$1" = --en ] && X=-en && IN0=intro-en-lammet-ludde && shift
[ "$1" = --de ] && X=-de && IN0=intro-de-lammet-ludde && shift   # --de: tyska versionen (Kleine Kreide): introt Kleine Tiergeschichten! (intro-de-lammet-ludde), hallen-de, sist prenumerera-de (16/12)
PLN=""; [ "$1" = --pl ] && PLN=1 && X=-pl && shift   # --pl: polska versionen (Mała Kredka), inget serieintro än: scenen och sist prenumerera-pl (15/12)
LIM=""; [ -n "$X" ] && LIM=",alimiter=limit=0.76:attack=5:release=50:level=false"   # EN: toppen −1,0 → under −1,5 dBTP (som 023, 5/12); svenska orörd
SN=""; [ "$1" = --snabb ] && SN=-snabb && shift
UT=${1:-film/avsnitt-024$X$SN.mp4}   # annan utfil för förhandsvisningen
I=../../produktion/youtube/bilderbok-intro
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
[ -n "$PLN" ] || { test -f $I/$IN0.mp4 && test -f $I/$IN0-effekter.wav; } || { echo "bilderboksintrot saknas i $I" >&2; exit 1; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
[ -z "$PLN" ] && ffmpeg -loglevel error -y -i $I/$IN0.mp4 -vf scale=1920:1080:out_range=tv $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/hallen/hallen$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
if [ -n "$X" ]; then
  ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
  if [ -n "$PLN" ]; then printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt; else printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt; fi
else
  printf "file '00.mp4'\nfile '01.mp4'\n" > $T/bild.txt
fi
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
if [ -n "$PLN" ]; then IN=0; else IN=$(langd $T/00.mp4); fi; SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
if [ -n "$PLN" ]; then
ffmpeg -loglevel error -y -i scener/hallen/hallen$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad[m];[m]atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
elif [ -n "$X" ]; then
ffmpeg -loglevel error -y -i $I/$IN0-effekter.wav -i scener/hallen/hallen$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad[m];[m]atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
else
ffmpeg -loglevel error -y -i $I/intro-effekter.wav -i scener/hallen/hallen-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[i][e]amix=inputs=2:duration=longest:normalize=0,apad[m];[m]atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
fi
# Mastring: −14 LUFS, true peak ≤ −1,5 dBTP. Loudnorm i två pass: mät först, sedan linjär normalisering med de mätta värdena.
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000$LIM[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
