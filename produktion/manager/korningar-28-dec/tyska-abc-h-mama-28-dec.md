---
name: tyska-abc-h-mama-28-dec
description: One-time run on 28 Dec 20:30: record the German ABC H lines with Mama (max 3,000 characters), check pronunciation, rebuild the preview. No upload.
---

Work in /Users/sannagranqvist/Documents/Lilla-kritan. Goal: record the German version of the ABC film H (channel Kleine Kreide) with the voice Mama and rebuild its preview. Sanna approved this on 25 December 2026 ("Yes, record H"): at most 3,000 ElevenLabs characters in total, retakes included. One full take is about 1,800. Never go over the limit, and do not ask her to judge German.

Read first: CLAUDE.md, produktion/youtube/alfabet/abc-de/inspelning.md (commands and steps), produktion/youtube/alfabet/abc-de-plan.md (rules for the letter sounds), and the skill tysk-ljudkoll.

Before recording:
- If TILLFALLIG-ROST.txt is missing in both assets/ljud/roster/alfabet/abc-de-fast and assets/ljud/roster/alfabet/abc-h-recept-3-de, the recording is already done: do not record again, continue with the checks. If it is missing in only one, record only the other folder.
- H is last in the queue of 28 December. Run `python3 produktion/youtube/inspelning-2026-12-28/alla.py` without arguments (costs nothing). If approved items are still unrecorded because another session is recording right now, wait for it. If they are unrecorded because credits ran out, do not record H: report it and stop.

Steps:
1. Record both rost files with the two eleven-repliker.py commands in inspelning.md (voice HSG0fTfxbcVZzohDGXwb, German). On quota_exceeded: stop, note which files are Mama and which are still the placeholder, and report. Remove each TILLFALLIG-ROST.txt only when its whole folder is recorded.
2. Check every line with qa-uttal.py per tysk-ljudkoll. "Das ist der Buchstabe H!" (p-bokstaven-h) must pass. Re-record flagged lines within the character limit, at most three takes per line, using the single-line method in inspelning.md. Keep the best measured take.
3. Measure the word times in n-tre-pa-h.m4a and put them in TRE_EN for DE in produktion/youtube/alfabet/abc-h-recept-3/index.html. Swedish and English must stay unchanged.
4. Build with `bash produktion/youtube/alfabet/abc-de/forhandsvisning-h.sh`. That script passed only a syntax check and has never been run, so confirm that the film exists, has the right length and the Mama voice.
5. Run `bash verktyg/qa-film.sh` and qa-uttal.py on the film, and look at the contact sheet and dense frames around the hat, the bumblebee, the block wall and the dance.
6. Have a fresh Claude subagent (general-purpose, not Kimi, Gemini or OpenRouter) that has not seen the work compare the film's speech line by line with the two rost files.
7. Update inspelning.md and abc-de-plan.md with the result and characters used.

Do not upload anything, do not commit or push, and do not start other letters. Leave the film local; it is a preview. Finish with a short plain-English report to Sanna: is H recorded, characters used, any line that still sounds suspicious with its Swedish meaning, a link to the film, and that no native German speaker has listened. Ask whether to go on with B, K, M, P and Z.