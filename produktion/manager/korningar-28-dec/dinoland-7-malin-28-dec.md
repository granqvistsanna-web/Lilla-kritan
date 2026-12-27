---
name: dinoland-7-malin-28-dec
description: One-time run on 28 Dec 18:00: record Malin for Dinoland 7 if the take is missing (max 2,000 characters), split and check the lines, re-time and render the rough film with voice, and put it under Att granska.
---

Work in /Users/sannagranqvist/Documents/Lilla-kritan (Sanna's YouTube channel Lilla Kritan). Follow the repo's CLAUDE.md and memory. Files are in Swedish; end with a report to Sanna in Swedish. Run every command from the repo root. D = produktion/da2/dinon-och-flygdinon.

## HOLD (27 Dec 2026, manager session)
Sanna gave new feedback on 27 Dec: the egg gets feet already at 1:27, so the story and some lines are being rewritten (session dinoland-7-agget). The 25 approved lines are unchanged; three new ones (d01-d03 in D/rost-forslag.txt) wait for her yes, and everything is to be recorded in one take. Record NOTHING and render nothing unless this section has been replaced by a note quoting Sanna's yes to the new lines. If it is still here: stop and report "Dinoland 7 väntar på Sannas ja till de nya replikerna".

## Task
Give the rough film of Dinoland 7 "Dinon hittar ett bo" Malin's recorded voice, and put the new version under Att granska.

## What Sanna has approved (25 Dec 2026, in her words)
- Story and lines: "Ja, godkända". The baby's looks: "Ja, behåll ungen".
- The recording: asked "Får jag spela in Dinoland 7 med Malin den 28/12, för högst 2 000 tecken?" she answered "Ja, med Malin" and "den 28e".
- This scheduled run: "Ja, schemalägg".
That covers Malin's voice for this film only, at most 2,000 ElevenLabs characters in total, retakes included, no matter which job records. One whole take is 1,071, so a second whole take does not fit: retake single lines. It covers no sound effects, images, music, top-ups or other films.

## Read first
D/efter-inspelningen.md (the steps), D/inspelningslista.md (commands, where each line must land, the two counts), D/README.md, D/manus.md, format/dinoland.md (Malins repliker, ljudet) and the top of produktion/youtube/inspelning-2026-12-28/README.md. Check git status and the dates of rost.txt and film.js in D: if the lines were changed after 25 Dec 2026 and you cannot see that Sanna approved the change, stop and report that.

## Steps
1. The take is produktion/ljud-original/roster/dinon-hittar-ett-bo/malin-tagning-1.mp3. The shared recording queue (alla.py in produktion/youtube/inspelning-2026-12-28) may already have recorded it: if the file exists and is not empty, do NOT record again. Check also that alla.py is not running (pgrep -f alla.py); if it is, wait until it is finished and look again. Otherwise record with the command in inspelningslista.md (eleven-tagning.py: Malin, eleven_v4, stability 0.5). It leaves an empty file when the call fails: remove that empty file. If ElevenLabs has no credits (they refill about 16:07), record nothing, buy nothing, and report it.
2. Split with verktyg/dela-tagning.py into D/rost/ (one .m4a per line, named by the line ids). It compares every file with its script line; fix a word that lies in the wrong file. Check for clipped starts and ends, and "flygödla" in c02-mamma. Retake a line only if it is wrong, at most three takes per line, with verktyg/eleven-repliker.py (read its docstring), and count the characters. Never slow down or speed up the voice.
3. Measure the length of each file and write it into D/rost-langd.json (same keys, seconds). The film re-times itself from that file.
4. The counts: in film.js the word times are the lists called ord in the scenes with 'c03' (En, Två) and 'c08' (En, Två, Tre). Measure when the words are said in the recorded files and set those offsets, so the number shows when the word is said. Scene code is one line per scene: never put // inside a line, use /* */. Copy film.js to D/aldre/ before editing.
5. node produktion/three-rum/render.mjs D --tider : nabbfel must stay 0 and the nosfolj error at most 10 mm, no line may run into the next line. Take stills around both counts and from the hatching (about 2:30 to the end) and look at them: the pink dino's mouth must never be drawn on top of the eggshell hat.
6. Move the old rough film to D/aldre/, then render in the background: LK_ROST=1 bash D/rendera-grov.sh (it queues itself through verktyg/rendera-plats.sh). Mix check: Malin clearly above music and effects, no effect or dino sound on top of her words (exception: the egg's soft peep on "Ägget piper"), overall about the same loudness as Dinoland 1 (measure both). The script adds 7.2 dB and a limiter that was set for a film without voice, so adjust it if the voice is squashed.
7. bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh D/dinon-och-flygdinon-grov.mp4 . Black at the very end is the closing ring and is fine. Look at the contact sheet.
8. Update inspelningslista.py and run it, efter-inspelningen.md, manus.md and README.md (length, recorded, characters used), and the line about Dinoland 7 in produktion/youtube/inspelning-2026-12-28/README.md.
9. Check python3 verktyg/feedback.py lista dinoland-7 for new notes from Sanna; list them in the report, do not start on them. Then: python3 verktyg/feedback.py video dinoland-7 D/dinon-och-flygdinon-grov.mp4 --namn "Dinoland 7: Dinon hittar ett bo" --status granska --not "Med Malins röst."

## Rules
- Other sessions and jobs work in the same checkout and record the same evening. Touch only the files named above. Never revert, stash or delete other people's files, never edit alla.py, never change produktion/meshy-prov/da2-flygodleunge/. Do not commit or push. Nothing on YouTube. One heavy job at a time.
- Never write or say "flygdinon" in anything spoken or shown; the figure is called flygödlan (folder names stay).
- Do not ask questions during the run. When in doubt, choose the careful option and say so in the report.

## Report
Length, characters used, retaken lines, QA result as it was printed, the link https://granqvistsanna-web.github.io/Lilla-kritan/feedback/#dinoland-7, which lines and sounds Sanna should listen to (you measure sound, you do not hear it), that nothing is committed, and the next step: when she approves this version, the real film is built in fframes with Dinoland's intro and its own subscribe card.