#!/bin/bash
# Sätter ihop en Kritans musik-video (081–084, format/kritans-musik.md) efter molnrenderingen:
# bilden från scenen (1080p, molnrender.sh) + ljudet ur den godkända förhandsvisningen (sången + effekterna, precis den mix
# Sanna godkände) + prenumerera-kortet. Ingen logotyp-outro, som bokavsnitten (080). Mastras till −14 LUFS / −1,5 dBTP, AAC 192k. Begränsaren 0,68 (förut 0,76): AAC-kodningen lade på toppar, 082 fick −0,5 dBTP (2026-12-17).
#   bash verktyg/satt-ihop-musik.sh avsnitt/083-taget-gar spar   → avsnitt/083-taget-gar/film/avsnitt-083.mp4
#   bash verktyg/satt-ihop-musik.sh avsnitt/082-traktorn-kor-i-boken landet en   → scenen landet-en.mp4, forhandsvisning-082-en.mp4, prenumerera-en, avsnitt-082-en.mp4 (en/de/pl)
set -e
cd "$(git rev-parse --show-toplevel)"
A=${1:?avsnittsmapp}; S=${2:?scenmapp, t.ex. spar}; A=${A%/}; SUF=${3:+-$3}
NR=$(basename "$A" | cut -c1-3)
BILD=$A/scener/$S/$S$SUF.mp4; LJUD=${LJUD:-$A/film/forhandsvisning-$NR$SUF.mp4};   # LJUD=<fil>: annat ljud, t.ex. scenfilmen när förhandsvisningen har sången två gånger (083, 2026-12-18)
UT=$A/film/avsnitt-$NR$SUF.mp4
PREN=produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=$(mktemp -d); trap 'rm -rf $T' EXIT
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i "$BILD" -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera$SUF.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4); PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
ST=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -loglevel error -y -i "$LJUD" -i $PREN/prenumerera$SUF-effekter.wav -filter_complex \
  "[0:a]$ST,apad,atrim=0:$SC[s];[1:a]$ST,adelay=$PS|$PS[p];[s][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
[ -f "$UT" ] && { mkdir -p $A/film/aldre; mv "$UT" "$A/film/aldre/avsnitt-$NR$SUF-$(date +%Y%m%d%H%M).mp4"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.68:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$UT"
echo "$UT $(langd "$UT") s (scenen $SC s, förhandsvisningens ljud $(langd "$LJUD") s)"
