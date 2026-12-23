#!/bin/bash
# Sångintrot i fframes: ./render.sh <färg> ["Titel"] [ut.mp4] [--en|--de|--pl] [--jingel a|b|c|c2] [--kort] [--kvall]
# Utan titel: färgens egen på språket ("Röda sången"). Utan fil: intro-<färg>[-en][-a].mp4 i mappen du står i.
# --en: TINY CRAYON TV, 7,75 s med den gamla jingeln; med --jingel den nya, 8,7 s. --de: KLEINE KREIDE, --pl: MAŁA KREDKA, bara instrument (jingel c2 om inget annat sägs).
# --kort (med --en, --de eller --pl): 5,5 s med den instrumentala jingeln c från början. Svenska finns bara i 8,7 s.
# --kvall: samma intro i kvällsljus (måne, stjärnor, nattblå himmel), för God natt-mixen.
# Ger filmen med jingeln och effekterna. Väntar själv på en ledig renderingsplats (verktyg/rendera-plats.sh).
set -e -o pipefail
SPRAK=; JINGEL=; LJUS=; A=()
while [ $# -gt 0 ]; do case "$1" in --en|--de|--pl) SPRAK=${1#--};; --jingel) JINGEL=$2; shift;; --kort) JINGEL=c-kort;; --kvall) LJUS=kvall;; *) A+=("$1");; esac; shift; done
FARG=${A[0]:-turkos}; TITEL=${A[1]:-}; UT=${A[2]:-intro-$FARG${SPRAK:+-$SPRAK}${JINGEL:+-$JINGEL}${LJUS:+-$LJUS}.mp4}; case "$UT" in /*) ;; *) UT="$PWD/$UT";; esac
cd "$(dirname "$0")"; export PATH="$HOME/.cargo/bin:$PATH" FARG TITEL SPRAK JINGEL LJUS
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o "$UT"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$UT"
