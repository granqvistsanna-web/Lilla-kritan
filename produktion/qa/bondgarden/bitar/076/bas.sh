cd ~/Documents/Lilla-kritan
E=avsnitt/076-leoparden-halsar-pa-djuren-i-boken
for a in 54.4 73.6 108.0 162.6 179.6 219.0 261.5 268.6 330.4; do
b=$(python3 -c "print($a+0.1)")
LK_KODA=1 node $E/scener/render.mjs $E/.qa-fore/scener/boken --fran $a --till $b --ut /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/bas/$a.mp4 </dev/null || echo FEL $a
done
R="node $E/scener/render.mjs $E/scener/boken --snabb"
export LK_KODA=1 LK_FPS=30
while read n a b f; do
$R --fran $a --till $b --ut /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/p/$n.mp4 ${f:+--fraga "forslag=$f"} </dev/null 2>&1 | tail -3 || echo FEL $n
done <<Y
a 54.4 55.8
b 73.6 75.6
c 117 131
d 146.5 155
e 182 192
f 195.3 210.6
g 215.6 219
h 261.7 264.8
i 331.8 335
f1 7.5 13.5 1
f2 280.4 287.8 2
f3 149.5 152.5 3
f5 288 312 5
Y
node /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/lage.mjs > /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/lage.txt 2>&1
bash /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/slut.sh
LK_KODA=1 LK_FPS=30 node /Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/render.mjs /Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken --snabb --fran 7.5 --till 13.5 --fraga "forslag=1" --ut /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/p/f1b.mp4 </dev/null
LK_KODA=1 LK_FPS=30 node /Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/render.mjs /Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken --snabb --fran 280.4 --till 287.8 --fraga "forslag=2" --ut /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/p/f2b.mp4 </dev/null
LK_KODA=1 LK_FPS=30 node /Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/render.mjs /Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken --snabb --fran 288 --till 294 --fraga "forslag=5" --ut /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/p/f5b.mp4 </dev/null
bash /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/slut.sh; touch /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/r/allt
