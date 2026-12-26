# bit.sh a,b[,prov] ... bildrutor (30/s)
H=$(cd "$(dirname "$0")" && pwd); R=$(cd "$H/../../../.." && pwd); cd "$R"; A=avsnitt/075-leoparden-matar-djuren-i-boken/scener; O=$H/bit
for x in "$@"; do IFS=, read a b pr <<< "$x"; F=$(echo "scale=6;$a/30"|bc); T=$(echo "scale=6;$b/30"|bc); u=$O/$a-$b$pr.mp4; for n in 1 2; do [ -s $u.ok ] && break
LK_KODA=1 perl -e 'alarm 900; exec @ARGV' node $A/render.mjs $A/boken ${pr:+--fraga prov=$pr} --fran $F --till $T --ut $u && [ "$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $u)" = $((b-a)) ] && echo ok > $u.ok; done; ls $u.ok; done
