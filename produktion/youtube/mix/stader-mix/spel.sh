#!/bin/bash
# Städer 1: de fem mellanrummen som var sin film (kallor/spel-1 … -5.mp4): ett pussel, en Gissa teckningen och ett Gissa ljudet (plan.md),
# med rakt klipp emellan och ett enda musikspår per mellanrum. Samma recept som stader-lander-mix/spel.sh, teckningarna som i resa-mix/spel.sh.
# Kör från repots rot: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/stader-mix/spel.sh [2 5]     Sedan ../scenmix.sh stader-mix
# Först pusslen (python3 produktion/youtube/pussel/pussel-prov.py pussel-stader-<n> --hd --rust) och teckningarna (render.mjs <teckning> --liggande --mix).
# Varje del till -15 LUFS, musiken (gissa-glad-plockig) på -33,5 som i instrumentfilmen, så att instrumenten hörs.
# Jublet efter ett pussel klingar ut över nästa klipps tysta början (--svans, Sanna 2026-12-27). Pusslet ligger aldrig sist.
set -e -o pipefail; cd "$(dirname "$0")"
R=../../../..; I=../gissa-ljudet-musikinstrument/klipp; H=../gissa-ljudet-hemma/klipp; P=../../pussel; G=produktion/youtube/shorts/gissa/stader
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p kallor
langd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }
lufs() { ffmpeg -nostdin -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | tail -1 | awk '{print $2}'; }
FA=aformat=sample_rates=48000:channel_layouts=stereo
# Högtalaren spelar sin egen musik (disco-funkig) 19,7–27,1 s in i teckningen (mätt i ljudet 2027-01-02): mellanrummets musik tonas bort så länge.
# Mät om om teckningen byggs om.
EGEN_hogtalare="19.7 27.1"
# del <ut> <film> <ljud> <tomt papper till, s>     (samma färgmärkning på alla inslag, se fordon-mix/spel.sh)
del() { local L N g; L=$(langd "$2"); N=$(awk "BEGIN{printf \"%.0f\", ($L+$4)*30}"); g=$(awk "BEGIN{print -15-($(lufs "$3"))}"); echo $g > "$1.niva"
  ffmpeg -nostdin -v error -y -i "$2" -i "$3" -filter_complex "[0:v]scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p,setparams=colorspace=smpte170m,tpad=stop_mode=clone:stop_duration=1[v];[1:a]$FA,volume=${g}dB,alimiter=limit=0.84:level=false,apad,atrim=end_sample=$((N*1600))[a]" \
    -map "[v]" -map "[a]" -frames:v $N -r 30 -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -color_range tv -c:a pcm_s16le "$1.mov"; }
# (tiden före en teckning räknas med while, inte seq: "seq 0" räknar baklänges på macOS)
# spel <n> <del> …     p:<n> = pussel-stader-<n>, t:<sak> = Gissa teckningen, l:<sak> = Gissa ljudet (instrumenten, annars hemma)
spel() { local n=$1 i=0 d s f a tomt sv=() x k=2 in=() fl="" lab="[0:a][1:a]" e fore; shift; : > $T/$n.txt; : > $T/$n.tyst
  for d in "$@"; do i=$((i+1)); s=${d#*:}; tomt=0
    case ${d%%:*} in
      l) f=$I/$s.mp4; [ -f $f ] || f=$H/$s.mp4; a=$f ;;
      p) f=$P/pussel-stader-$s-hd-rust.mp4; a=$f; sv+=($i:$s) ;;
      t) f=$R/$G/$s/$s-liggande-mix.mp4; a=$T/$s.wav; e=EGEN_$s
         [ -z "${!e}" ] || { fore=$(j=1; while [ $j -lt $i ]; do langd $T/$n-$j.mov; j=$((j+1)); done | awk '{x+=$1} END{print x+0}'); echo "${!e}" | awk -v o=$fore '{print o+$1, o+$2}' >> $T/$n.tyst; } ;;
    esac
    [ $i = $# ] && tomt=0.7      # tomt papper sist i mellanrummet, så att saken hinner ut innan svepet kommer
    del $T/$n-$i $f $a $tomt; echo "file '$T/$n-$i.mov'" >> $T/$n.txt; done
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i $T/$n.txt -c copy $T/$n.mov
  NIVA=-33.5 SANK=-40 python3 ../gissa-ljudet-v2/musik.py $T/$n.tyst 0 $(langd $T/$n.mov) $T/$n-musik.wav >/dev/null
  for x in "${sv[@]}"; do d=${x%%:*}; s=${x#*:}
    python3 $P/pussel-prov.py pussel-stader-$s --svans $T/$n-svans-$d.wav >/dev/null; in+=(-i $T/$n-svans-$d.wav)
    fl+="[$k:a]volume=$(cat $T/$n-$d.niva)dB,adelay=$(for j in $(seq $d); do langd $T/$n-$j.mov; done | awk '{x+=$1} END{printf "%.0f", x*1000-200}'):all=1[s$k];"; lab+="[s$k]"; k=$((k+1)); done
  ffmpeg -nostdin -v error -y -i $T/$n.mov -i $T/$n-musik.wav "${in[@]}" -filter_complex "${fl}${lab}amix=inputs=$k:duration=first:normalize=0,alimiter=limit=0.84:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k kallor/spel-$n.mp4
  echo "spel-$n $(langd kallor/spel-$n.mp4) s: $(for j in $(seq $i); do langd $T/$n-$j.mov; done | tr '\n' ' ')"; }
# teckningarnas ljud utan deras egen musik (högtalarens disco är kvar), tre samtidigt
pid=(); for s in trafikljus hogtalare kok glodlampa ljus; do
  node $R/avsnitt/004-bussen-badar/scener/render.mjs $R/$G/$s --liggande --mix --bara-ljud --utan-musik --ut $T/$s.wav >/dev/null & pid+=($!)
  [ ${#pid[@]} = 3 ] && { for p in ${pid[@]}; do wait $p; done; pid=(); }; done; for p in ${pid[@]}; do wait $p; done
# Ordningen ur plan.md (godkänd 2026-12-29). Pussel: 1 kikaren, 2 sparkcykeln, 3 kameran, 4 solglasögonen, 5 taxin.
M=(- "p:1 t:trafikljus l:fiol" "t:hogtalare p:2 l:klocka" "p:3 l:dragspel t:kok" "p:4 t:glodlampa l:trumma" "t:ljus p:5 l:gitarr")
pid=(); for n in ${@:-1 2 3 4 5}; do spel $n ${M[$n]} & pid+=($!); [ $((n % 3)) = 0 ] && wait; done
k=0; for p in ${pid[@]}; do wait $p || k=1; done; exit $k      # ett mellanrum som går fel ska synas (2/1 gick spel-2 fel utan att skriptet sa det)
