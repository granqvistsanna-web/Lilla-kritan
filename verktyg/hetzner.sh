#!/bin/bash
# Extra renderplatser på Hetzner-servern lk-render (cpx62, 16 kärnor, Helsingfors, ca €0,22/h, Sanna 2026-12-06).
#   bash verktyg/hetzner.sh <kommando …>   kör kommandot där (högst 2 åt gången på servern), filmen kommer tillbaka hit
#       t.ex. bash verktyg/hetzner.sh node produktion/three-rum/render.mjs avsnitt/062-sommaren-i-boken/scener/boken --snabb
#   bash verktyg/hetzner.sh status          servern, jobben och hur länge den gått
#   bash verktyg/hetzner.sh stopp           ta bort servern (den kostar även avstängd)
# Ändrade och nya filer (mot serverns commit) skickas före varje jobb, så inget behöver committas.
# Nya filer som jobbet skapat i mapparna i kommandot hämtas hem; en gammal film flyttas till aldre/ först.
set -e
cd "$(dirname "$0")/.."
NAMN=lk-render
IP=$(hcloud server ip $NAMN 2>/dev/null) || { echo "Ingen server $NAMN (hcloud server list)"; exit 1; }
S="ssh -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 root@$IP"

case "$1" in
  status) hcloud server describe $NAMN -o format='{{.Status}} sedan {{.Created}}'
          $S 'uptime; pgrep -af "render|satt-ihop" | cut -c1-150'; exit ;;
  stopp)  hcloud server delete $NAMN; exit ;;
  "")     sed -n 2,8p "$0"; exit 1 ;;
esac

# 1. Skicka det som skiljer sig från serverns commit
BAS=$($S 'git -C /root/lk rev-parse HEAD')
{ git diff --name-only "$BAS" 2>/dev/null || git diff --name-only HEAD; git ls-files -o --exclude-standard; } \
  | sort -u | while read -r f; do [ -e "$f" ] && echo "$f"; done > /tmp/lk-hetzner-$$.txt
rsync -alt --files-from=/tmp/lk-hetzner-$$.txt . root@$IP:/root/lk/ ; rm -f /tmp/lk-hetzner-$$.txt

# 2. Kör där, i en av serverns två platser
MARK=/tmp/lk-start-$$
CMD=$(printf '%q ' "$@")
$S "touch $MARK; cd /root/lk && KRITA_GL=swiftshader PLAYWRIGHT_MJS=/opt/pw/node_modules/playwright/index.mjs \
    LK_PLATSER=2 bash verktyg/rendera-plats.sh $CMD" && KOD=0 || KOD=$?

# 3. Hämta hem nya filer i mapparna som kommandot nämner
for a in "$@"; do [ -d "$a" ] || continue
  $S "cd /root/lk && find '$a' -type f -newer $MARK ! -path '*/aldre/*' ! -name '*.png' ! -name '*.jpg'" | while read -r f; do
    if [ -L "$f" ]; then rm "$f"; elif [ -f "$f" ]; then mkdir -p "$(dirname "$f")/aldre"; mv "$f" "$(dirname "$f")/aldre/"; fi
    mkdir -p "$(dirname "$f")"; rsync -t "root@$IP:/root/lk/$f" "$f" < /dev/null; echo "hämtad: $f"
  done
done
$S "rm -f $MARK"
exit $KOD
