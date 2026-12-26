# kontroll.sh från till: en bit, med tidsgräns om sidan kraschar
H=$(cd "$(dirname "$0")" && pwd); R=$(cd "$H/../../../.." && pwd); cd "$R"; A=avsnitt/075-leoparden-matar-djuren-i-boken/scener
perl -e 'alarm 600; exec @ARGV' node $A/render.mjs $A/boken --snabb --kontroll --fran $1 --till $2 || echo "AVBRUTEN $1-$2"
