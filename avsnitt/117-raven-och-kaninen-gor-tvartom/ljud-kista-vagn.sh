#!/bin/bash
# Kistans lock och vagnens hjul (117) ur Freesounds förhandslyssningar i produktion/ljud-original/effekter/{kista-lock,vagn-rull}
cd "$(dirname "$0")/../../produktion/ljud-original/effekter/vagn-rull"; E=../../../../assets/ljud/effekter; U="alimiter=limit=0.35:level=disabled"
ffmpeg -v error -y -ss 0.22 -t 1.0 -i ../kista-lock/573654.mp3 -af "highpass=f=80,volume=14dB,$U,afade=t=in:d=0.02,afade=t=out:st=0.7:d=0.3" -c:a aac -b:a 192k $E/kista-lock/kista-lock-1.m4a
ffmpeg -v error -y -ss 5.5 -t 2.4 -i 518790.mp3 -ss 26.8 -t 2.5 -i 518790.mp3 -filter_complex "[0][1]acrossfade=d=0.4,highpass=f=100,volume=19dB,$U,afade=t=in:d=0.25,afade=t=out:st=4.2:d=0.3" -c:a aac -b:a 192k $E/vagn-rull/vagn-rull-1.m4a
ffmpeg -v error -y -ss 2.5 -t 2.4 -i 518790.mp3 -af "highpass=f=100,volume=19dB,$U,afade=t=in:d=0.2,afade=t=out:st=2.0:d=0.4" -c:a aac -b:a 192k $E/vagn-rull/vagn-rull-2.m4a
