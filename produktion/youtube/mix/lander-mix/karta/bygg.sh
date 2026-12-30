#!/bin/bash
# Kartan och Gissa flaggan för ett eller flera länder (alla fyra utan argument): film/karta-<land>.mp4 och film/flagga-<land>.mp4
# (utan musik, som mixens spel), och provet film/prov-<land>.mp4 med båda i rad och mellanrummets musik lågt under.
#   bash produktion/youtube/mix/lander-mix/karta/bygg.sh [australien indien kuba polen]
set -e -o pipefail
cd "$(dirname "$0")"
R=$(cd ../../../../.. && pwd); B=$R/target-rust/release/lander-karta
export PATH=$HOME/.cargo/bin:$PATH
ORDNING="australien indien kuba polen"   # mixens ordning (138–141): flaggorna från länderna före sitter kvar på kartan
python3 prep.py
cargo build --release 2>&1 | grep -E '^error' -A12 && exit 1
mkdir -p film
for LAND in ${@:-$ORDNING}; do
  export LAND FORE=$(echo "$ORDNING" | sed "s/ *$LAND.*//" | tr ' ' ',')
  for k in karta flagga; do
    rm -f film/$k-$LAND.mp4
    KLIPP=$k bash $R/verktyg/rendera-plats.sh $B render -o film/$k-$LAND.mp4 > film/$k-$LAND.log 2>&1 || { tail -20 film/$k-$LAND.log; exit 1; }
    [ -s film/$k-$LAND.mp4 ] || { echo "FEL: film/$k-$LAND.mp4 blev inte klar"; tail -20 film/$k-$LAND.log; exit 1; }
    grep -h 'ljudet saknas\|Compilation took longer' film/$k-$LAND.log || true; rm film/$k-$LAND.log
  done
  # provet: Kartan, sedan Gissa flaggan, med gissa-glad-plockig på -31 LUFS (spåret mäter -20,1)
  ffmpeg -v error -y -i film/karta-$LAND.mp4 -i film/flagga-$LAND.mp4 -stream_loop -1 -i $R/assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a \
    -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a];[2:a]volume=-10.9dB[m];[a][m]amix=inputs=2:duration=first:normalize=0[ut]" \
    -map "[v]" -map "[ut]" -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k film/prov-$LAND.mp4
  echo "film/prov-$LAND.mp4"
done
