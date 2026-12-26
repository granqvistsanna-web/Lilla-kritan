# ark2.sh namn start slut fps kol bredd  (tider i den lilla filmen; stämpel = verklig tid via t0)
S=/Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076
nice python3 $S/ark.py $S/p/$1.mp4 $S/z/n-$1${7}.jpg $2 $3 $4 $5 $6 </dev/null >/dev/null
