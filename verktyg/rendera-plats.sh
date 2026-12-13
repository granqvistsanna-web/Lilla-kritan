#!/bin/bash
# Högst två renderingar åt gången på datorn: väntar på en ledig plats, kör kommandot, släpper platsen.
# Kör: bash verktyg/rendera-plats.sh node verktyg/render-delat.mjs <scenmapp> --snabb
# En plats vars ägare har dött (pid finns inte längre) tas över.
# Kön syns på feedbacksidan, fliken Renderas (renderlage.py); går rapporten fel påverkas inte renderingen.
P=${LK_PLATSER:-2} D=
L=$(cd "$(dirname "$0")" && pwd)/renderlage.py
lage() { python3 "$L" "$@" >/dev/null 2>&1 </dev/null || true; }
trap 'k=$?; [ -z "$D" ] || rm -rf "$D"; lage klar $$ $k' EXIT
lage koar $$ "$@"
while :; do
  for k in $(seq 1 $P); do
    M=/tmp/lk-render-plats-$k
    if [ -d $M ] && ! kill -0 "$(cat $M/pid 2>/dev/null)" 2>/dev/null; then rm -rf $M; fi
    if mkdir $M 2>/dev/null; then
      D=$M; echo $$ > $D/pid; lage startar $$
      echo "plats $k: $*"; "$@"; exit $?
    fi
  done
  sleep 15
done
