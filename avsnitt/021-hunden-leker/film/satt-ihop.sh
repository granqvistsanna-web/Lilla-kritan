#!/bin/bash
# Sätter ihop avsnitt 021 (efter film/rendera.sh): det gemensamma bilderboksintrot (produktion/youtube/bilderbok-intro,
# längden läses ur filen och scenens ljud fördröjs lika mycket)
# och scenen med dess effekter (Malins repliker, hundens ljud, skogs- och lekplatsljudet i scener/lekplatsen/lekplatsen-effekter.wav).
# Ingen sång. Mixen som 020: effekter +6 dB; mastras i två pass till −14 LUFS / −1,5 dBTP, AAC 192k → film/avsnitt-021.mp4.
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen (2026-12-04): introt Little Animal Stories! med hunden (intro-en-hunden-hugo), scener/lekplatsen/lekplatsen-en
# och prenumerera-kortet på engelska före slutet (plan-alla-avsnitt.md, ändring 6) → film/avsnitt-021-en.mp4. Utan --en är allt som förut.
# --pl [--snabb]: polska versionen (Mała Kredka, 2026-12-15): INGET intro (det finns inget polskt än), scenen lekplatsen-pl och
# prenumerera-pl.mp4 sist, mixad och mastrad som --en → film/avsnitt-021-pl.mp4 (med --snabb: avsnitt-021-pl-snabb.mp4).
# --de [--snabb]: tyska versionen (Kleine Kreide, 2026-12-16): tyskt intro (intro-de-hunden-hugo), scenen lekplatsen-de och prenumerera-de sist, som --en.
X=""; PL=""; [ "$1" = --en ] && X=-en; [ "$1" = --pl ] && { X=-pl; PL=1; }; [ "$1" = --de ] && X=-de
SN=""; { [ "$2" = --snabb ] || [ "$1" = --snabb ]; } && SN=-snabb
UT=film/avsnitt-021$X$SN.mp4
I=../../produktion/youtube/bilderbok-intro
IN_FIL=intro; [ -n "$X" ] && IN_FIL=intro-en-hunden-hugo; [ "$X" = -de ] && IN_FIL=intro-de-hunden-hugo
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
[ -n "$PL" ] || { test -f $I/$IN_FIL.mp4 && test -f $I/$IN_FIL-effekter.wav; } || { echo "bilderboksintrot saknas i $I" >&2; exit 1; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
[ -n "$PL" ] || ffmpeg -loglevel error -y -i $I/$IN_FIL.mp4 -vf scale=1920:1080:out_range=tv $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/lekplatsen/lekplatsen$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
if [ -n "$PL" ]; then printf "file '01.mp4'\n" > $T/bild.txt; else printf "file '00.mp4'\nfile '01.mp4'\n" > $T/bild.txt; fi
[ -n "$X" ] && { ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4; echo "file '02.mp4'" >> $T/bild.txt; }
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
if [ -n "$PL" ]; then IN=0; else IN=$(langd $T/00.mp4); fi; SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
if [ -n "$PL" ]; then
ffmpeg -loglevel error -y -i scener/lekplatsen/lekplatsen-pl-effekter.wav -i $PREN/prenumerera-pl-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad[m];[m]atrim=0:$TOT,alimiter=limit=0.7:attack=5:release=50:level=false[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
elif [ -z "$X" ]; then
ffmpeg -loglevel error -y -i $I/intro-effekter.wav -i scener/lekplatsen/lekplatsen-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[i][e]amix=inputs=2:duration=longest:normalize=0,apad[m];[m]atrim=0:$TOT,alimiter=limit=0.7:attack=5:release=50:level=false[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
else
ffmpeg -loglevel error -y -i $I/$IN_FIL-effekter.wav -i scener/lekplatsen/lekplatsen$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad[m];[m]atrim=0:$TOT,alimiter=limit=0.7:attack=5:release=50:level=false[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
fi
# Mastring: −14 LUFS, true peak ≤ −1,0 dBTP. Limitern i mixen först (annars höll toppgränsen nere den på −14,6, 2026-11-11). Loudnorm i två pass: mät först, sedan linjär normalisering med de mätta värdena. Sista alimiter 0.8 efter loudnorm tar AAC-översvängen: −0,9 → −1,6 dBTP (2026-11-11). EN 2026-12-05: +1,5 dB och limitern på 192 kHz (fångar toppar mellan samplen), −14,3 LUFS / −1,9 dBTP.
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,volume=1.5dB,aresample=192000,alimiter=limit=0.76:attack=5:release=50:level=false,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
