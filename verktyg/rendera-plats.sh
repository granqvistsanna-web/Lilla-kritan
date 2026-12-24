#!/bin/bash
# Högst två renderingar åt gången på datorn: väntar på en ledig plats, kör kommandot, släpper platsen.
# Kör: bash verktyg/rendera-plats.sh node verktyg/render-delat.mjs <scenmapp> --snabb
# Först till kvarn: en ledig plats går till den som väntat längst av dem som kan använda den (renderlage.py forst). Går det inte att fråga tas platsen ändå.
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
    kill -0 "$(cat $M/pid 2>/dev/null)" 2>/dev/null && continue
    python3 "$L" forst $$ $k >/dev/null 2>&1 </dev/null; [ $? -ne 3 ] || continue
    rm -rf $M
    if mkdir $M 2>/dev/null; then
      D=$M; echo $$ > $D/pid; lage startar $$
      echo "plats $k: $*"; "$@"; exit $?
    fi
  done
  sleep 15
done
