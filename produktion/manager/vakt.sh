#!/bin/bash
# Vaknar när processorn varit ledig (>= 35 % två minuter i rad, tidigast efter MIN s) eller efter MAX s.
MAX=${1:-900}; MIN=${2:-360}; T=0; OK=0; I=0
while [ $T -lt $MAX ]; do
  sleep 55; T=$((T+60))
  I=$(top -l 2 -n 0 -s 4 | awk '/CPU usage/ {v=$7} END {print int(v)}')
  if [ "$I" -ge 35 ]; then OK=$((OK+1)); else OK=0; fi
  [ $T -ge $MIN ] && [ $OK -ge 2 ] && break
done
echo "$(date +%H:%M) efter ${T}s: ledig processor $I %, belastning $(sysctl -n vm.loadavg)"
pmset -g batt | tail -1
sysctl -n vm.swapusage
for k in 1 2; do p=$(cat /tmp/lk-render-plats-$k/pid 2>/dev/null); kill -0 "$p" 2>/dev/null && echo "plats $k: $(ps -o etime=,command= -p $p | cut -c1-150)" || echo "plats $k: ledig"; done
echo "i renderkön (med de som kör): $(pgrep -f 'bash [^ ]*rendera-plats.sh' | wc -l | tr -d ' ')"
