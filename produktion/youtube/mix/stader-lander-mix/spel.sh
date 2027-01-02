#!/bin/bash
# Städer och länder: de fem mellanrummen som var sin film (kallor/spel-1 … -5.mp4): pussel, Gissa ljudet, kartan och Gissa flaggan
# med rakt klipp emellan och ett enda musikspår per mellanrum (format/gissa-ljudet.md, samma recept som fordon-mix/spel.sh).
# Kör från repots rot: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/stader-lander-mix/spel.sh [2 5]     Sedan ../scenmix.sh stader-lander-mix
# Först: kartorna och flaggorna (ORDNING="polen australien" UT=../../stader-lander-mix/kallor bash ../lander-mix/karta/bygg.sh)
#        och pusslen (python3 produktion/youtube/pussel/pussel-prov.py pussel-lander-<n> --hd --rust).
# Varje del till -15 LUFS, musiken (gissa-glad-plockig) på -30. Ett inslag utan eget tomt slut sist i mellanrummet får 0,7 s tomt papper före svepet.
# Jublet efter ett pussel klingar ut över nästa klipps tysta början (--svans, som resa-mix/spel.sh, Sanna 2026-12-27).
set -e -o pipefail; cd "$(dirname "$0")"
R=../../../..; K=../gissa-ljudet-v2/klipp; H=../gissa-ljudet-hemma/klipp; P=../../pussel
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p kallor
langd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }
lufs() { ffmpeg -nostdin -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | tail -1 | awk '{print $2}'; }
FA=aformat=sample_rates=48000:channel_layouts=stereo
# del <ut> <film> <tomt papper till, s>     (samma färgmärkning på alla inslag, se fordon-mix/spel.sh)
del() { local L N g; L=$(langd "$2"); N=$(awk "BEGIN{printf \"%.0f\", ($L+$3)*30}"); g=$(awk "BEGIN{print -15-($(lufs "$2"))}"); echo $g > "$1.niva"
  ffmpeg -nostdin -v error -y -i "$2" -filter_complex "[0:v]scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p,setparams=colorspace=smpte170m,tpad=stop_mode=clone:stop_duration=1[v];[0:a]$FA,volume=${g}dB,alimiter=limit=0.84:level=false,apad,atrim=end_sample=$((N*1600))[a]" \
    -map "[v]" -map "[a]" -frames:v $N -r 30 -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -color_range tv -c:a pcm_s16le "$1.mov"; }
# spel <n> <del> …     l:<sak> = Gissa ljudet (v2-klippen, annars hemma), p:<n> = pussel-lander-<n>, k:<land> = kartan, f:<land> = Gissa flaggan
spel() { local n=$1 i=0 d s f tomt sv=() x k=2 in=() fl="" lab="[0:a][1:a]"; shift; : > $T/$n.txt
  for d in "$@"; do i=$((i+1)); s=${d#*:}; tomt=0
    case ${d%%:*} in
      l) f=$K/$s.mp4; [ -f $f ] || f=$H/$s.mp4; [ $i = $# ] && tomt=0.7 ;;
      p) f=$P/pussel-lander-$s-hd-rust.mp4; sv+=($i:$s) ;;
      k) f=kallor/karta-$s.mp4; tomt=0.5 ;;
      f) f=kallor/flagga-$s.mp4 ;;
    esac
    del $T/$n-$i $f $tomt; echo "file '$T/$n-$i.mov'" >> $T/$n.txt; done
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i $T/$n.txt -c copy $T/$n.mov
  : > $T/tyst; NIVA=-30 python3 ../gissa-ljudet-v2/musik.py $T/tyst 0 $(langd $T/$n.mov) $T/$n-musik.wav >/dev/null
  for x in "${sv[@]}"; do d=${x%%:*}; s=${x#*:}
    python3 $P/pussel-prov.py pussel-lander-$s --svans $T/$n-svans-$d.wav >/dev/null; in+=(-i $T/$n-svans-$d.wav)
    fl+="[$k:a]volume=$(cat $T/$n-$d.niva)dB,adelay=$(for j in $(seq $d); do langd $T/$n-$j.mov; done | awk '{x+=$1} END{printf "%.0f", x*1000-200}'):all=1[s$k];"; lab+="[s$k]"; k=$((k+1)); done
  ffmpeg -nostdin -v error -y -i $T/$n.mov -i $T/$n-musik.wav "${in[@]}" -filter_complex "${fl}${lab}amix=inputs=$k:duration=first:normalize=0,alimiter=limit=0.84:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k kallor/spel-$n.mp4
  echo "spel-$n $(langd kallor/spel-$n.mp4) s: $(for j in $(seq $i); do langd $T/$n-$j.mov; done | tr '\n' ' ')"; }
# Kartan ligger sist före landets resa och Gissa flaggan först efter den (format/kritans-resa-kartan.md). Pusslet ligger aldrig sist.
# Pussel: 1 ryggsäcken, 2 kepsen, 3 kompassen. Alla Gissa ljudet är fordon (Sanna 2027-01-01: "Gissa ljudet change to fordon").
M=(- "p:1 l:buss k:polen" "f:polen l:tag" "p:2 l:cykel" "p:3 l:bil k:australien" "f:australien l:flygplan")
for n in ${@:-1 2 3 4 5}; do spel $n ${M[$n]} & [ $((n % 3)) = 0 ] && wait; done; wait
