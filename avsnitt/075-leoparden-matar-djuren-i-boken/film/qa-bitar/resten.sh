# resten av 075, körs genom kön: bash verktyg/rendera-plats.sh bash resten.sh 1   (och 2). Klara bitar hoppas över, krasch ger ett nytt försök
K=$(cd "$(dirname "$0")" && pwd)
case $1 in
 1) bash $K/bit.sh 4350,4820 6706,6975 7011,7107 8305,8356 9359,9400 9930,10400 10400,10930 10930,11460;;
 2) bash $K/bit.sh 7935,8134,hona 4850,5240,apple; for r in "0 130" "130 260" "260 386"; do set -- $r; bash $K/kontroll.sh $1 $2 > $K/qa/kontroll-$1.txt 2>&1; done;;
esac
