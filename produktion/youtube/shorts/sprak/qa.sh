#!/bin/bash
# QA på varje färdig short i köloggen, en i taget med låg prioritet: qa-film.sh (kontaktark och rapport i sprak/qa/). Slutar när kön är klar.
# Kör: nohup bash produktion/youtube/shorts/sprak/qa.sh lista.txt.logg &
cd "$(dirname "$0")/../../../.."; Q=produktion/youtube/shorts/sprak/qa; mkdir -p $Q
while :; do ny=
  for f in $(grep '^KLAR' "$1" | grep -o '[^ ]*\.mp4'); do n=$(basename "$f" .mp4); r="$Q/$(echo "$f" | grep -o 'avsnitt/[0-9]*' | tr -dc 0-9)$n.txt"
    [ "$r" -nt "$f" ] && continue; ny=1; PYTHONPATH=$PWD/produktion/youtube/shorts/sprak/en-i-taget OMP_NUM_THREADS=2 nice -n 10 bash verktyg/qa-film.sh "$f" $Q > "$r.tmp" 2>&1; mv "$r.tmp" "$r"; done
  [ -n "$ny" ] || { grep -q '^SLUT\|^STOPP' "$1" && break; sleep 30; }
done
