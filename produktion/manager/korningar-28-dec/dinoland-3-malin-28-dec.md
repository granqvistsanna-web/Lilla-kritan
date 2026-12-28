---
name: dinoland-3-malin-28-dec
description: One-time run on 28 Dec 19:00: record Malin's 17 new short lines for Dinoland 3 (398 characters, one take), re-time, re-render, put the preview under Att granska.
---

Work in /Users/sannagranqvist/Documents/Lilla-kritan (Sanna's YouTube channel Lilla Kritan). Follow the repo's CLAUDE.md and memory. Files are in Swedish; end with a short report to Sanna in Swedish. Run every command from the repo root unless a step says otherwise. D = produktion/da2/dinon-gommer-sig.

## Task
Dinoland 3 "Dinon gömmer sig" has 17 new short lines that are only shown as text in the picture. Give them Malin's recorded voice, re-time and re-render the preview, and put it under Att granska. If this is already done (the ids are gone from EJ in D/film.js and the files are in D/rost/), do not record again: report it and stop.

## What Sanna has approved (25 Dec 2026, in her words)
- Asked "Ska Malin spela in de 17 nya raderna (398 tecken) den 28/12?" she answered "Ja, spela in".
- Asked "Ska jag schemalägga inspelningen och den nya filmen till den 28/12?" she answered "Ja, schemalägg".
That covers ONE take of D/rost-2026-12-28.txt, 398 ElevenLabs characters. Retakes need a new yes from her: list the lines in the report instead. No sound effects, images, music, top-ups or other films.

## Read first
D/README.md (Omgång 7 and Kommandon), D/manus.md (the top section), D/rost-2026-12-28.txt, format/dinoland.md (Malins repliker, ljudet), and the Dinoland 3 line in produktion/youtube/inspelning-2026-12-28/README.md. Check git status and git log for D: if rost-2026-12-28.txt was changed after 25 Dec 2026 and you cannot see that Sanna approved it, stop and report that. Check also python3 verktyg/feedback.py lista dinoland-3-dal for new notes from Sanna: list them in the report, do not start on them. If film.js has uncommitted changes from another session, do not edit it: stop after step 3 and report.

## Steps
1. Record through the shared queue: python3 produktion/youtube/inspelning-2026-12-28/alla.py kor dinoland-3 . It writes produktion/ljud-original/roster/dinon-gommer-sig/tagning-nya-1.mp3 and skips it if it already exists. If it says the queue is already running in another window, wait and try again. Dinoland 7's job starts at 18:00 and tyska ABC H at 20:30. If ElevenLabs has no credits (they refill about 16:07), record nothing, buy nothing, and report it.
2. Split into a NEW temporary folder first, not into D/rost/: python3 verktyg/dela-tagning.py <take> D/rost-2026-12-28.txt <tempfolder>. The lines are very short and repeat ("Ett …", "Två …", "Tre!" three times, "Nu kommer jag!" six times), so whisper may put them in the wrong file: check that there are 17 files, in order, against the pauses in the take (ffmpeg silencedetect), and cut by hand at the pauses if needed. Note that b13 is two sentences with a pause inside. No word may be clipped at the start or end. Match the loudness of the files already in D/rost/ (measure them). Never slow down or speed up the voice. Then copy the 17 files to D/rost/ as <id>.m4a. Leave the old files, including b13-kittlar.m4a.
3. Measure each new file with ffprobe and write the real lengths into D/rost-langd.json (same keys, seconds). The film re-times itself from that file.
4. In D/film.js: copy it to the scratchpad first, then empty EJ (const EJ = {};) so the lines are played and the text plate disappears, and set KITTL to the second in b13 where "Det kittlar!" starts (measure it: the cut to the face lands there). Scene code is one line per scene: never put // inside a line. Do not change anything else unless a line now runs into the next one or a movement no longer meets its word.
5. Checks, from the folder D: export FRAGA='&dal'; node strip.mjs --js 'window.LJUD' > /tmp/l.json && node ljudkoll.mjs /tmp/l.json (no line on another line or on a clear dino sound), node ansiktskoll.mjs (should be empty), and rorelsekoll.mjs + glidkoll as in the README. Take strips with node strip.mjs <unique name> "a:b:step" and look at: every count (each hop starts on its word: rounds 1, 2 and 6), every "Nu kommer jag!" (the head lifts as it is said), the dragonfly passing the tail and the cut to the face, and the goodbye to the dragonfly. Use names that do not exist in D/st/ (many strips there are tracked in git) and delete your own strips afterwards.
6. Render in the background: LK_KODA=1 python3 produktion/da2/hel.py dinon-gommer-sig --ut produktion/da2/dinon-gommer-sig/dinon-gommer-sig-omg9.mp4 --snabb --intro --fraga dal (it queues itself, and gives the new intro J5 that Sanna wants on all Dinoland films; D/rendera-snabb.sh gives the old intro, do not use it). Keep D/dinon-gommer-sig-omg8.mp4 (Sanna's six points from 26 Dec, rendered 27 Dec) until Sanna has approved the new one. [Corrected 28 Dec by the night session: this step said rendera-snabb.sh and omg8, but omg8 already exists since 27 Dec and would have been overwritten.]
7. bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh D/dinon-gommer-sig-omg9.mp4 . Black at the fade to the subscribe card (near the end) and at the very end is fine. Look at the contact sheet. The new lines must be about as loud as Malin's old ones.
8. python3 verktyg/feedback.py video dinoland-3-dal D/dinon-gommer-sig-omg9.mp4 --status granska --not "Malins 17 nya rader är inspelade: räkningen, Nu kommer jag! och trollsländan." (add the times of the new lines, short, in Swedish).
9. Update D/README.md (a short Omgång 9), the top of D/manus.md (recorded) and the Dinoland 3 line in produktion/youtube/inspelning-2026-12-28/README.md.

## Rules
- Other sessions and jobs work in the same checkout the same evening. Touch only the files named above. Never revert, stash or delete other people's files, never edit alla.py or shared code (produktion/da2/platser, produktion/da2/trollslanda, produktion/da2/stenar-till-frukten, verktyg). Do not commit or push. Nothing on YouTube. One heavy job at a time.
- Do not ask questions during the run. When in doubt, choose the careful option and say so in the report.

## Report
In Swedish, short: length of the film, characters used, lines that need a retake (with the reason, for Sanna's yes), QA results as they were printed, which lines she should listen to (you measure sound, you do not hear it), new notes from her if any, that nothing is committed, and the link https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#dinoland-3-dal