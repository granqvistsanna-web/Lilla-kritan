#!/bin/bash
# Sångintrot i fframes: ./render.sh <färg> ["Titel"] [ut.mp4] [--en]
# Utan titel: färgens egen ("Röda sången"). Utan fil: intro-<färg>[-en].mp4 i mappen du står i. --en: TINY CRAYON TV, 7,75 s.
# Ger filmen med jingeln och effekterna. Väntar själv på en ledig renderingsplats (verktyg/rendera-plats.sh).
set -e -o pipefail
SPRAK=; A=(); for a in "$@"; do if [ "$a" = --en ]; then SPRAK=en; else A+=("$a"); fi; done
FARG=${A[0]:-turkos}; TITEL=${A[1]:-}; UT=${A[2]:-intro-$FARG${SPRAK:+-en}.mp4}; case "$UT" in /*) ;; *) UT="$PWD/$UT";; esac
cd "$(dirname "$0")"; export PATH="$HOME/.cargo/bin:$PATH" FARG TITEL SPRAK
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o "$UT"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$UT"
