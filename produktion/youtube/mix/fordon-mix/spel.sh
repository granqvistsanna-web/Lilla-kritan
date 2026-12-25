#!/bin/bash
# Fordon-mixen: de nio mellanrummen som var sin film (kallor/spel-1 … -9.mp4), Gissa ljudet (v2-klippen), Gissa teckningen och pussel
# med rakt klipp emellan och ett enda musikspår per mellanrum (format/gissa-ljudet.md, samma recept som resa-mix/spel.sh).
# Kör från repots rot: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/fordon-mix/spel.sh [3 7]     Sedan ../scenmix.sh fordon-mix
# Varje del till -15 LUFS, musiken (gissa-glad-plockig) på -30. Ett Gissa ljudet sist i mellanrummet får 0,7 s tomt papper före svepet.
set -e -o pipefail; cd "$(dirname "$0")"
R=../../../..; K=../gissa-ljudet-v2/klipp; G=$R/produktion/youtube/shorts/gissa; P=../../pussel
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p kallor
langd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }
lufs() { ffmpeg -nostdin -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | tail -1 | awk '{print $2}'; }
FA=aformat=sample_rates=48000:channel_layouts=stereo
# Samma färgmärkning på alla inslag (bt470bg och smpte170m är samma matris): annars startar ffmpeg om bildkedjan mitt i mellanrummet och svepet i scenmix.sh kan försvinna.
# del <ut> <film> <ljud> <tomt papper till, s>
del() { local L N g; L=$(langd "$2"); N=$(awk "BEGIN{printf \"%.0f\", ($L+$4)*30}"); g=$(awk "BEGIN{print -15-($(lufs "$3"))}")
  ffmpeg -nostdin -v error -y -i "$2" -i "$3" -filter_complex "[0:v]scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p,setparams=colorspace=smpte170m,tpad=stop_mode=clone:stop_duration=1[v];[1:a]$FA,volume=${g}dB,alimiter=limit=0.84:level=false,apad,atrim=end_sample=$((N*1600))[a]" \
    -map "[v]" -map "[a]" -frames:v $N -r 30 -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -color_range tv -c:a pcm_s16le "$1.mov"; }
# spel <n> <del> …     l:<sak> = Gissa ljudet, t:<sak> = Gissa teckningen (ljudet utan teckningens egen musik), p:<n> = pussel-fordon-<n> (utan musik, `pussel-prov.py pussel-fordon-<n> --hd --rust`)
spel() { local n=$1 i=0 d s tomt; shift; : > $T/$n.txt
  for d in "$@"; do i=$((i+1)); s=${d#*:}
    if [ ${d%%:*} = l ]; then tomt=0; [ $i = $# ] && tomt=0.7; del $T/$n-$i $K/$s.mp4 $K/$s.mp4 $tomt
    elif [ ${d%%:*} = p ]; then del $T/$n-$i $P/pussel-fordon-$s-hd-rust.mp4 $P/pussel-fordon-$s-hd-rust.mp4 0
    else local g=fordon; [ $s = traktor ] && g=bondgarden
      node $R/avsnitt/004-bussen-badar/scener/render.mjs $G/$g/$s --liggande --mix --bara-ljud --utan-musik --ut $T/$s.wav >/dev/null
      del $T/$n-$i $G/$g/$s/$s-liggande-mix.mp4 $T/$s.wav 0; fi
    echo "file '$T/$n-$i.mov'" >> $T/$n.txt; done
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i $T/$n.txt -c copy $T/$n.mov
  : > $T/tyst; NIVA=-30 python3 ../gissa-ljudet-v2/musik.py $T/tyst 0 $(langd $T/$n.mov) $T/$n-musik.wav >/dev/null
  ffmpeg -nostdin -v error -y -i $T/$n.mov -i $T/$n-musik.wav -filter_complex "[0:a][1:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k kallor/spel-$n.mp4
  echo "spel-$n $(langd kallor/spel-$n.mp4) s: $(for j in $(seq $i); do langd $T/$n-$j.mov; done | tr '\n' ' ')"; }
# Två eller tre inslag i varje mellanrum (Sanna 2026-12-25: "jag tänker att dt kan vara 2-3 mellan varje video"): tio ljud (även de nya helikoptern, brandbilen och raketen), tio teckningar och sex pussel.
# Pussel: 1 brandbilen, 2 ambulansen, 3 bilen, 4 flygplanet, 5 traktorn, 6 båten. Samma fordon ligger minst två mellanrum isär.
# Traktorn och tåget ligger som ljud sist i sina mellanrum, direkt före Traktorn kör och Blå tåget.
M=(- "l:buss t:bil l:raket" "t:traktor p:1 t:bat" "l:cykel p:2 t:flygplan" "l:brandbil p:3 t:tag" "l:helikopter t:buss l:traktor" "l:bat p:4 t:raket" "l:bil t:brandbil" "t:cykel p:5 l:tag" "l:flygplan p:6 t:helikopter")
for n in ${@:-1 2 3 4 5 6 7 8 9}; do spel $n ${M[$n]} & [ $((n % 3)) = 0 ] && wait; done; wait
