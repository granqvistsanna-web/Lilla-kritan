#!/bin/bash
# Gångprovets film med ljud: bash verktyg/rendera-plats.sh bash assets/karaktarer/triceratopsen/prov/rendera.sh
# Bilden ur gang.html (film.mjs, 30 fps), ljudet ur sidans window.LJUD (steg vid varje landning, tugg i bettet).
set -e; cd "$(dirname "$0")/../../../.."
U=assets/karaktarer/triceratopsen/prov; S=assets/karaktarer/triceratopsen/gang.html
node .claude/skills/lk-figur/scripts/film.mjs $S $U/gang-stum.mp4 18
node --input-type=module -e "
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const srv = createServer(async (q, r) => { try { if (q.url.includes('.html')) r.setHeader('Content-Type', 'text/html'); r.end(await readFile(join(process.cwd(), decodeURIComponent(new URL(q.url, 'http://x').pathname)))); } catch { r.writeHead(404); r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage(); await p.goto('http://localhost:' + srv.address().port + '/$S'); await p.waitForFunction(() => window.KLAR);
console.log(JSON.stringify(await p.evaluate(() => window.LJUD))); await b.close(); srv.close();" > $U/ljud.json
python3 - "$U" <<'P'
import json, subprocess, sys
u = sys.argv[1]; L = json.load(open(f'{u}/ljud.json')); ins, fl = [], []
for i, l in enumerate(L):
    ins += ['-i', l['fil']]; ms = max(0, round(l['t'] * 1000))
    fl.append(f"[{i}:a]atrim={l['fran']}:{l['till']},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, l['till'] - l['fran'] - 0.06):.3f}:d=0.06,volume={l['vol']},adelay={ms}|{ms}[a{i}]")
fl.append(''.join(f'[a{i}]' for i in range(len(L))) + f'amix=inputs={len(L)}:normalize=0,apad,atrim=0:18[ut]')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fl), '-map', '[ut]', '-ar', '48000', '-ac', '2', f'{u}/ljud.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{u}/gang-stum.mp4', '-i', f'{u}/ljud.wav', '-c:v', 'copy', '-af', 'volume=8dB', '-c:a', 'aac', '-b:a', '192k', '-shortest', f'{u}/triceratopsen-gang.mp4'], check=True)
P
rm -f $U/gang-stum.mp4 $U/ljud.wav $U/ljud.json
echo klar $U/triceratopsen-gang.mp4
