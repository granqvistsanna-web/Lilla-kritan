#!/bin/bash
# 119: tiderna, nallens tabeller och filmen → film/sydpolen-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-sydpolen.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-sydpolen.sh [snabb] [vagen-in-sydpolen albatrossen sjoelefanten spackhuggaren fika-sydpolen pingvinerna slut-sydpolen]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-sydpolen albatrossen sjoelefanten spackhuggaren fika-sydpolen pingvinerna slut-sydpolen}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh c
for b in kresa-stopp-c kresa-fika-c; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh c)"; exit 1; }; done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=pingvinerna TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-c frame 0s --scale 0.1 -o $T >>$T/logg 2>&1
for d in albatrossen:albatross sjoelefanten:sjoelefant spackhuggaren:spackhuggare pingvinerna:pingvin; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/sydpolen-${d%:*}.txt; done
# hoppens tider, samma räkning som skutt() i ../stopp/src/sydpolen.rs (LUFT .9, VAGGAR 1 .9 1.5)
python3 - <<'S' || exit 1
import re
r={int(a):float(b) for a,b in re.findall(r'R(\d+): f64 = ([\d.]+)',open('../stopp/src/sydpolen_rader.rs').read())}; q=open('../stopp/src/sydpolen.rs').read()
assert 'LUFT: f64 = 0.9; const VAGGAR: [f64; 3] = [1., 0.9, 1.5]' in q and 'let bub = 6.3; let giss = bub + 0.6 + R42; let h1 = giss + 3.; let h2 = h1 + LUFT + VAGGAR[0] + 0.3 + R43 + 0.7; let m45 = h2 + LUFT + VAGGAR[1] + R44 + 1.; let sist = m45 + R45 + 1.5; let h3 = sist + 1.7;' in q,'skutt() är ändrad i sydpolen.rs, ändra här också'
bub=6.3; h1=bub+.6+r[42]+3; h2=h1+.9+1+.3+r[43]+.7; m45=h2+.9+.9+r[44]+1; sist=m45+r[45]+1.5; h3=sist+1.7
print(' '.join(f'{a} {b:.3f}' for a,b in dict(bub=bub,hopp1=h1,land1=h1+.9,hopp2=h2,land2=h2+.9,m45=m45,sist=sist,hopp3=h3,land3=h3+.9,m46=h3+2.4).items()),file=open('plattor/sydpolen-skutt.txt','w'))
S
STOPP=slut-sydpolen TIDER=$P $B/kresa-stopp-c timeline >/dev/null 2>&1
case " $D " in *" fika-sydpolen "*) PLATS=sydpolen TIDER=$P $B/kresa-fika-c timeline >/dev/null 2>&1 || { echo 'FEL: fikans tider, kör PLATS=sydpolen kresa-fika-c timeline (FIKA i sydpolen_vag.rs?)'; exit 1; };; esac
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-sydpolen':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/sydpolen_vag.rs').read())[1]),'slut-sydpolen':lambda:json.load(open('plattor/slut-sydpolen.json'))['slut'],'fika-sydpolen':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-sydpolen-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/sydpolen-{n}.txt').read())[1]))*30)+2)
P
}
# introt för sig, alltid i full storlek: bash rendera-sydpolen.sh intro
[ "$D" = intro ] && { PLATS=sydpolen $B/kresa-intro render -o film/intro-sydpolen.mp4 >$P/pa-intro-sydpolen.log 2>&1 && echo "introt klart" || { echo "FEL intro"; tail -5 $P/pa-intro-sydpolen.log; exit 1; }; exit; }
for d in $D; do python3 nalle-tabell.py $d plattor/sydpolen-tabell-$d.txt $(rutor $d) lagg-pa-sydpolen.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/sydpolen-tabell-$d.txt; unset GLID; [ $d = vagen-in-sydpolen ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/sydpolen-$d${SNABB:+-snabb}.mp4
  case $d in fika-sydpolen) PLATS=sydpolen $B/kresa-fika-c render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp-c render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
