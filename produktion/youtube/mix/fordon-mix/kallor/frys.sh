#!/bin/bash
# Fordon-mixen: 071, 082, 083 och 087 spelar vidare in i sin egen svarta kritiris. Bilden fryses på sista rena bilden före irisen (verktyg/iris-start.py),
# ljudet är orört (som leka-mix/kallor/frys.sh). Kör: bash kallor/frys.sh (från fordon-mix/)
set -e
A=../../../../avsnitt
frys() {   # $1 film, $2 irisens början (s), $3 delens slut = där prenumerera-kortet börjar (s), $4 utfil
  ffmpeg -nostdin -loglevel error -y -t $3 -i "$1" -filter_complex "[0:v]trim=end=$2,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=$(awk "BEGIN{print $3-$2}")[v]" \
    -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a copy "$4"
  echo "klar $4"
}
frys $A/087-flygplanet/film/avsnitt-087.mp4 109.633 111.9 kallor/087-fryst.mp4
frys $A/083-taget-gar/film/avsnitt-083.mp4 108.9 110.7 kallor/083-fryst.mp4
frys $A/082-traktorn-kor-i-boken/film/avsnitt-082.mp4 130.4 132.3 kallor/082-fryst.mp4
[ -f kallor/071-fryst.mp4 ] || frys $A/071-silverraketen/film/avsnitt-071.mp4 174.6 176.6 kallor/071-fryst.mp4   # iris-start.py säger 174,767, men vänsterhörnen är svarta redan 174,75
