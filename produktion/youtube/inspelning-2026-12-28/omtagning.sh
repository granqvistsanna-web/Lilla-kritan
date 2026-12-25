#!/bin/bash
# omtagning.sh: tre tagningar av de fem raderna i 099 de och 103 de och en rad i 099 pl (269 tecken per omgång, 807 för alla tre). Kostar krediter, först den 28 december.
# Raderna spelas in var för sig med grannraderna som sammanhang (previous_text/next_text). Skriver till produktion/ljud-original/roster/<mapp>/omtag-<1–3>/, röstmappen rörs inte.
# ANTAL=1 bash … tar en tagning. En omtagning som redan finns hoppas över.
set -uo pipefail; cd /Users/sannagranqvist/Documents/Lilla-kritan; . "$(dirname $0)/namn.sh"
for k in $(seq 1 ${ANTAL:-3}); do for x in 099:03,32 103:22a,22b,38; do n=${x%%:*}; m=$(namn $n)-de; U=produktion/ljud-original/roster/$m/omtag-$k
  [ -n "$(find $U -name '*.m4a' 2>/dev/null)" ] && { echo "$U finns"; continue; }
  python3 verktyg/eleven-repliker.py $(ls avsnitt/$n-*/de/rost.txt) $U --sprak de --rost $(rost de) --bara ${x#*:} || echo "FEL $x"
done
  # 099 pl: 10d med nya ord (099-pl-omtag.txt), se README
  U=produktion/ljud-original/roster/$(namn 099)-pl/omtag-$k
  [ -n "$(find $U -name '*.m4a' 2>/dev/null)" ] && { echo "$U finns"; continue; }
  python3 verktyg/eleven-repliker.py $(dirname $0)/099-pl-omtag.txt $U --sprak pl --rost $(rost pl) --bara 10d || echo "FEL 099 pl"
done
