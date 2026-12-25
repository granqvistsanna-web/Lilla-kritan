#!/bin/bash
# Prenumerera-kortet i fframes: ./render.sh [sv|en|de|pl] [mapp] [--var|--host|--vinter|--kvall|--vinterkvall] [--tema fordon|djur|berattelser]
# --var, --host, --vinter, --kvall, --vinterkvall: årstiden och ljuset, som i sångintrot (utan: sommar med gula blommor). --kvall är God natt-mixens.
# --tema: en sak på kullen i stället för blommorna (tåget, kon eller boken), som i sångintrot.
# Ger prenumerera[-en|-de|-pl][-årstid][-tema].mp4 (med effektljud) och …-effekter.wav i mappen (standard: ny/ här). Koden: ../sang-intro-v2/fframes/src/kort.rs.
# Väntar själv på en ledig renderingsplats (verktyg/rendera-plats.sh).
set -e -o pipefail
LJUS=; TEMA=; A=()
while [ $# -gt 0 ]; do case "$1" in
  --var|--host|--vinter|--kvall|--vinterkvall) LJUS=${1#--};;
  --tema) TEMA=${2:-}; shift; case "$TEMA" in fordon|djur|berattelser) ;; *) echo "--tema: välj fordon, djur eller berattelser" >&2; exit 1;; esac;;
  --*) echo "okänd flagga: $1" >&2; exit 1;;
  *) A+=("$1");; esac; shift; done
SPRAK=${A[0]:-sv}; HAR="$(cd "$(dirname "$0")" && pwd)"; UT=${A[1]:-$HAR/ny}; mkdir -p "$UT"; UT="$(cd "$UT" && pwd)"
X=; [ "$SPRAK" = sv ] || X=-$SPRAK
X=$X${LJUS:+-$LJUS}${TEMA:+-$TEMA}
cd "$HAR/../sang-intro-v2/fframes"; export PATH="$HOME/.cargo/bin:$PATH" KORT=$SPRAK LJUS TEMA
bash ../../../../verktyg/rendera-plats.sh cargo run --release -- render -o "$UT/prenumerera$X.mp4"
cargo run --release -q -- audio render -o "$UT/prenumerera$X-effekter.wav"
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of compact "$UT/prenumerera$X.mp4"
