# ark.sh namn start längd [fps] [film] [kolumner]
f=${5:-film.mp4}; fps=${4:-6}; c=${6:-6}; n=$(python3 -c "import math;print(math.ceil($3*$fps/$c))")
ffmpeg -loglevel error -y -ss $2 -t $3 -i $f -vf "fps=$fps,scale=$((1920/c)):-1,tile=${c}x$n" -frames:v 1 tat/$1.jpg
