#!/bin/bash
# Startar om kön (arbetare 1) när belastningen legat under 30 i tio minuter och ingen väntar på en renderplats (MANAGER 2026-12-26).
# bash starta.sh <kö>   Gårdsscenerna 075–078, 080 och 090 hålls: inga sådana rader finns kvar i ko1.txt.
cd "$(dirname "$0")/../../../.."; LUGN=0
eval "$(sed -n '/^vantar() {/,/^  ps .*}$/p' produktion/youtube/shorts/sprak/ko.sh)"; declare -F vantar >/dev/null || exit 1
while :; do
  if [ "$(sysctl -n vm.loadavg | awk '{print int($2)}')" -lt 30 ]; then LUGN=$((LUGN + 20)); else LUGN=0; fi
  [ $LUGN -ge 600 ] && [ "$(vantar)" = 0 ] && break; sleep 20
done
echo "STARTAR IGEN $(date +%T)" >> "$1.logg"; exec bash produktion/youtube/shorts/sprak/ko.sh "$1"
