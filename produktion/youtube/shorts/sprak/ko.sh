#!/bin/bash
# Renderar raderna i en kölista en i taget (ID SPRÅK per rad). Hoppar över det som redan finns. Väntar före varje short tills 17 GB är ledigt (MANAGER 2026-12-26).
# Vakt (MANAGER 2026-12-26, 076-1 en hängde i 20 min): en rendering som inte använt processortid på 5 min, eller tar över 25 min, stoppas och loggas som FEL.
# Väntan på en ledig renderplats räknas inte. Det som blev FEL provas en gång till sist.
# Det vakten stoppat en gång körs om med LK_KODA=0 (en bild per ruta, långsammare men säkert) och 45 min som gräns: 076-1 hänger i LK_KODA=1 på alla språk.
# Två arbetare kan dela listan (MANAGER 2026-12-26): varje rad bokas i lista.txt.tagen/. Arbetare 2 (ARB=2) börjar en ny short bara när en renderplats är ledig,
# ingen annan väntar på plats och belastningen är under 40. Den slutar om vakten stoppat två renderingar till sedan den startade.
# Kör: [ARB=2] bash produktion/youtube/shorts/sprak/ko.sh lista.txt
cd "$(dirname "$0")/../../../.."; export LK_KODA=1
STILLA=${STILLA:-300} MAX=${MAX:-1500} KOLLA=${KOLLA:-20} GOR=${GOR:-python3 produktion/youtube/shorts/sprak/gor.py rendera}
ledigt() { df -g . | awk 'NR==2{print $4}'; }
# alla processer under $1: "pid cpu-sekunder kommando"
under() { ps -axo pid=,ppid=,time=,comm= | awk -v r="$1" '{p[NR]=$1; f[$1]=$2; n=split($3,t,":"); s=0; for(i=1;i<=n;i++) s=s*60+t[i]; c[$1]=s; $1=$2=$3=""; k[$1 NR]=$0; namn[p[NR]]=$0}
  END{for(i=1;i<=NR;i++){q=p[i]; d=0; while(q in f && q>1 && d++<50){if(f[q]==r){print p[i], c[p[i]], namn[p[i]]; break}; q=f[q]}}}'; }
vakta() {  # $1 = gor.py:s pid. Stoppar bara processer som startats under den
  local start= sedan cpu=0 ny lista skal x
  while kill -0 "$1" 2>/dev/null; do
    lista=$(under "$1")
    if echo "$lista" | grep -Eq '(^|[ /])(node|ffmpeg)$'; then   # renderingen är igång (inte i kö till en plats)
      ny=$(echo "$lista" | awk '{s+=$2}END{print int(s)}'); [ -n "$start" ] || { start=$SECONDS; sedan=$SECONDS; cpu=$ny; }
      x=$((ny - cpu)); [ ${x#-} -lt 2 ] || { cpu=$ny; sedan=$SECONDS; }
      skal=; [ $((SECONDS - sedan)) -lt "$STILLA" ] || skal="ingen processortid på $((SECONDS - sedan)) s"
      [ $((SECONDS - start)) -lt "$MAX" ] || skal="tog över $MAX s"
      if [ -n "$skal" ]; then
        echo "STOPPAD av vakten: $skal" > "$2"; x=$(echo "$lista" | awk '$NF ~ /(node|ffmpeg|headless_shell)$/{print $1}')
        kill $x 2>/dev/null; sleep 5; for p in $x; do under "$1" | grep -q "^$p " && kill -9 "$p" 2>/dev/null; done; start=
      fi
    else start=; fi
    sleep "$KOLLA"
  done
}
vantar() {  # antal som väntar på en renderplats
  local h; h=" $(cat /tmp/lk-render-plats-*/pid 2>/dev/null | tr '\n' ' ')"
  ps -axo pid=,ppid=,command= | awk -v h="$h" '$3 ~ /bash$/ && $4 ~ /rendera-plats\.sh$/ && !index(h," "$1" ") && !index(h," "$2" "){n++}END{print n+0}'; }
ledig_plats() { local k; for k in 1 2; do kill -0 "$(cat /tmp/lk-render-plats-$k/pid 2>/dev/null)" 2>/dev/null || return 0; done; return 1; }
natt() { local h=$((10#$(date +%H))); [ $h -ge 22 ] || [ $h -lt 7 ]; }   # arbetare 2 bara kl. 22–07: på dagen behöver Sannas andra sessioner platserna (MANAGER 2026-12-26)
far_borja() { natt && ledig_plats && [ "$(vantar)" = 0 ] && [ "$(sysctl -n vm.loadavg | awk '{print int($2)}')" -lt 40 ]; }
stopp() { grep -c 'STOPPAD av vakten' "$1.logg" 2>/dev/null; }
boka() { B="$1.tagen/${2/ /-}"; mkdir -p "$1.tagen"; mkdir "$B" 2>/dev/null || { kill -0 "$(cat "$B/pid" 2>/dev/null)" 2>/dev/null && return 1; }; echo $$ > "$B/pid"; }
ARB=${ARB:-1}; s0=$(stopp "$1"); trap '[ -z "$B" ] || [ "$(cat "$B/pid" 2>/dev/null)" != $$ ] || rm -rf "$B"' EXIT
u=$(mktemp); v=$(mktemp)
for varv in 1 2; do i=0
  while :; do i=$((i + 1)); rad=$(sed -n "${i}p" "$1"); [ -n "$rad" ] || break
    grep -q "^KLAR $rad " "$1.logg" 2>/dev/null && continue
    if [ "$ARB" = 2 ]; then
      until far_borja; do sleep "$KOLLA"; done
      [ $(($(stopp "$1") - ${s0:-0})) -lt 2 ] || { echo "ARBETARE 2 SLUTAR $(date +%T): två stopp av vakten sedan start" >> "$1.logg"; exit; }
    fi
    boka "$1" "$rad" || continue; grep -q "^KLAR $rad " "$1.logg" 2>/dev/null && { rm -rf "$B"; continue; }
    [ "$(ledigt)" -ge ${MINST:-17} ] || { echo "VÄNTAR $(date +%T): $(ledigt) GB ledigt, behöver 17" >> "$1.logg"; until [ "$(ledigt)" -ge ${MINST:-17} ]; do sleep 60; done; echo "FORTSÄTTER $(date +%T): $(ledigt) GB ledigt" >> "$1.logg"; }
    koda=1 max=$MAX; grep -q "^FEL $rad .*STOPPAD av vakten" "$1.logg" 2>/dev/null && koda=0 max=$((MAX * 9 / 5))
    t=$SECONDS; : > "$v"; LK_KODA=$koda $GOR $rad > "$u" 2>&1 </dev/null & g=$!; MAX=$max vakta $g "$v"
    if wait $g; then echo "KLAR $rad $((SECONDS - t)) s: $(cat "$u")$([ $koda = 1 ] || echo " (LK_KODA=0)")"; else echo "FEL $rad (varv $varv, $((SECONDS - t)) s): $(cat "$v") $(tail -c 600 "$u" | tr '\n' ' ')"; fi >> "$1.logg"; rm -rf "$B"
  done
done; rm -f "$u" "$v"
for b in "$1".tagen/*/pid; do kill -0 "$(cat "$b" 2>/dev/null)" 2>/dev/null && exit; done; echo SLUT >> "$1.logg"   # den som slutar sist skriver SLUT
