#!/bin/bash
# En ny bokstav på motorn: bash motor/ny.sh s   -> s/ med Cargo.toml, src/main.rs, src/film.rs och bilder.py att fylla i. Skriver aldrig över.
set -e
b=$1; cd "$(dirname "$0")/.."
[ -n "$b" ] && [ ! -e "$b/src/film.rs" ] || { echo "ange en ny bokstav (mappen $b finns redan?)"; exit 1; }
B=$(echo "$b" | tr '[:lower:]' '[:upper:]')
mkdir -p "$b/src" "$b/data" "$b/media" "$b/film"
sed "s/abc_vaska_b/abc_vaska_$b/" b/Cargo.toml > "$b/Cargo.toml"; cp b/Cargo.lock "$b/"; sed -i '' "s/abc_vaska_b/abc_vaska_$b/" "$b/Cargo.lock"
sed "s/film::B/film::$B/" b/src/main.rs > "$b/src/main.rs"
sed "s/abc-vaska-x/abc-vaska-$b/; s/abc-x-recept-3/abc-$b-recept-3/g; s/BOKSTAVEN/$B/g" motor/mall/film.rs > "$b/src/film.rs"
cp motor/mall/bilder.py "$b/"
echo "klart: $b/  Nästa steg står i MOTORN-KLAR.md"
