#!/bin/bash
# Gör om en färdig film till samma färgformat som de andra (tv range, bt709). Behövs bara för filmer gjorda med LK_KODA=0 före 26/12 kl. 05 (076-1 en och de).
# Kör: bash produktion/youtube/shorts/sprak/farg.sh film.mp4
n="$(dirname "$1")/.farg-$(basename "$1")"
nice -n 10 ffmpeg -nostdin -v error -y -i "$1" -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -threads 3 -c:v libx264 -crf 17 -preset medium -c:a copy -movflags +faststart "$n" && mv "$n" "$1"
