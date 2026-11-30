#!/bin/bash
# Stillbilderna av alla tre varianter → ark.jpg
cd "$(dirname "$0")" && R=../../../../produktion/three-rum/render.mjs
for v in a b c; do B="0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18"; [ $v = b ] && B="0 1 2 3 5 6"; [ $v = c ] && B="0 1 2 3 5"
  node $R . $B --fraga lucka=$v || exit 1; mkdir -p stills/$v; for i in $B; do mv stills/$i.jpg stills/$v/; done; done
rm -f stills/sheet.jpg
cd stills
python3 ../ark.py ../ark-a.jpg 3 a/0.jpg:'A  stängd' a/1.jpg:'45 grader' a/2.jpg:'öppen, fröna' a/17.jpg:'nära: fröna' a/4.jpg:'liten, mellan, stor' a/5.jpg:'mullvaden under' a/18.jpg:'nära: mullvaden' a/6.jpg:'halvvägs upp' a/7.jpg:'dela'
python3 ../ark.py ../ark-abc.jpg 3 a/0.jpg:'A  faller ner mot oss' b/0.jpg:'B  lyfts uppåt' c/0.jpg:'C  platt jord, reser sig' a/1.jpg b/1.jpg c/1.jpg a/2.jpg b/2.jpg c/2.jpg a/5.jpg b/5.jpg c/5.jpg
python3 ../ark.py ../ark-tata.jpg 4 a/{9,10,11,12,13,14,15,16}.jpg
