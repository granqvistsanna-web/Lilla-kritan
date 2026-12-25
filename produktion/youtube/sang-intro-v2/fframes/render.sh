#!/bin/bash
# Sångintrot i fframes: ./render.sh <färg> ["Titel"] [ut.mp4] [--en|--de|--pl] [--jingel a|b|c|c2] [--kort] [--var|--host|--vinter|--kvall|--vinterkvall] [--tema fordon|djur|berattelser] [--utan-svep]
# Utan titel: färgens egen på språket ("Röda sången"). Utan fil: intro-<färg>[-en][-a].mp4 i mappen du står i.
# --en: TINY CRAYON TV, 7,75 s med den gamla jingeln; med --jingel den nya, 8,7 s. --de: KLEINE KREIDE, --pl: MAŁA KREDKA, bara instrument (jingel c2 om inget annat sägs).
# --kort (med --en, --de eller --pl): 5,5 s med den instrumentala jingeln c från början. Svenska finns bara i 8,7 s.
# --kvall: samma intro i kvällsljus (måne, stjärnor, nattblå himmel), för God natt-mixen.
# --var, --host, --vinter, --vinterkvall: årstiden (utan: sommar). --tema: en sak på kullen i stället för blommorna (tåget, kon eller boken).
# --utan-svep: inget eget kritsvep på slutet. Foga då ihop med nästa klipp: bash verktyg/kritovergang/skarv.sh intro.mp4 nästa.mp4 a-<färg> ut.mp4
# Ger filmen med jingeln och effekterna. Väntar själv på en ledig renderingsplats (verktyg/rendera-plats.sh).
set -e -o pipefail
SPRAK=; JINGEL=; LJUS=; TEMA=; UTAN_SVEP=; A=()
while [ $# -gt 0 ]; do case "$1" in --en|--de|--pl) SPRAK=${1#--};; --jingel) JINGEL=$2; shift;; --kort) JINGEL=c-kort;; --var|--host|--vinter|--kvall|--vinterkvall) LJUS=${1#--};; --tema) TEMA=$2; shift;; --utan-svep) UTAN_SVEP=1;; *) A+=("$1");; esac; shift; done
FARG=${A[0]:-turkos}; TITEL=${A[1]:-}; UT=${A[2]:-intro-$FARG${SPRAK:+-$SPRAK}${JINGEL:+-$JINGEL}${LJUS:+-$LJUS}${TEMA:+-$TEMA}.mp4}; case "$UT" in /*) ;; *) UT="$PWD/$UT";; esac
cd "$(dirname "$0")"; export PATH="$HOME/.cargo/bin:$PATH" FARG TITEL SPRAK JINGEL LJUS TEMA
[ -z "$UTAN_SVEP" ] || export UTAN_SVEP
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o "$UT"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$UT"
