---
name: stada-disk
description: Frigör plats på datorn för Lilla Kritan utan att något material försvinner. Låter sessionernas arbetskopior dela diskutrymme med huvudmappen, flyttar äldre filmer till iCloud och rapporterar vad som är störst. Use when the user says "städa disken", "disken är full", "frigör plats", "mappen är för stor", "clean up the disk", "free up space", "folder too large", when a build or render refuses to start because of too little disk, when less than 40 GB is free, or from the nightly scheduled task.
---

# Städa disken

Kör stegen i ordning från huvudmappen (`~/Documents/Lilla-kritan`). Steg 1–4 får köras utan att fråga. Steg 1 och 2 tar inte bort något. Steg 3 tar bara bort byggfiler i arbetskopior, som kan byggas om (Sannas ja 2026-12-31).

1. **Dela arbetskopiorna:** `python3 verktyg/dela-kopior.py` (i bakgrunden, ca 5 min per ny kopia, under 1 min per kopia som redan är delad). Varje session med egen arbetskopia tar annars 16 GB. Skriptet byter bara filer som är byte för byte lika mot APFS-kloner. `--prov` visar vad det skulle ge.
2. **Äldre filmer till iCloud:** först `perl -e 'alarm 300; exec @ARGV' bash verktyg/slapp-lokalt.sh` (högst 5 min, släpper det som laddats upp sedan förra gången), sedan `bash verktyg/till-icloud.sh`. Det som flyttas i dag släpps vid nästa städning.
3. **Byggmappar i arbetskopior:** `python3 verktyg/stada-byggmappar.py` (`--prov` visar vad den skulle ta). Varje feedbacksession bygger sin egen `target-rust/`, 5–36 GB styck (141 GB på nio kopior den 31/12). Skriptet tar bort den när inget skrivits i den på 12 timmar och inget program har en fil öppen där. Körs `cargo` eller `rustc`, eller väntar ett jobb i renderkön, tar det inte bort något alls. Huvudmappens `target-rust/` och länkar dit rörs aldrig. En session som fortsätter dagen efter bygger om först.
4. **Mät:** `df -h /System/Volumes/Data` före och efter. `du` räknar delade filer dubbelt, så lita bara på `df`.
5. **Under 40 GB kvar?** Lista det största och fråga Sanna innan något tas bort:
   - Huvudmappens `target-rust/` (byggfiler, kan byggas om): bara när ingen `cargo`, `rustc` eller render använder mappen, inget jobb i renderkön (`/tmp/lk-renderlage.json`) väntar på den, och ingen schemalagd körning det närmaste dygnet behöver programmen i `target-rust/release`.
   - Gamla mixutkast (`produktion/youtube/mix/*/*-utkast-N.mp4`): spara alltid de två senaste per mix.
   - Klara sessioner: föreslå att de arkiveras. Aldrig en som arbetar, har ändringar som inte är sparade i git eller commits som inte är pushade.

## Regler
- Varje natt kl. 04.00 kör den schemalagda uppgiften `lk-stada-disk` steg 1–4. Det enda den tar bort är arbetskopiornas byggmappar (steg 3), resten rapporterar den bara.
- Ta aldrig bort en arbetskopia, film eller huvudmappens byggmapp utan Sannas ja i samma session.
- Länka inte en arbetskopias `target-rust` till huvudmappens för att spara plats. Resorna delar program (`kresa-stopp-c` gör 119, 134–137 och 141) och varje session ändrar sin films kod i det, så med en gemensam byggmapp renderar en session med en annans kod utan att något fel syns: `bygg-resor.sh` tror att programmet redan är byggt. Bara en session som ensam bygger sitt program (som 138 med `kresa-stopp-d`) kan dela.
- Kör inte två städningar samtidigt.
- Svara med ledigt före och efter, vad som gjordes och högst en fråga.
