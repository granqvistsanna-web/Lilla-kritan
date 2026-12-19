// Kontaktark ur rigg.html: node stills.mjs <ut.jpg> [fråga] t1 t2 …   (fråga t.ex. "nara" eller "ark=uttryck"; tidsstämpel i hörnet, 4 i bredd)
import { join } from 'path'; import { homedir } from 'os'; import { execFileSync } from 'child_process'; import { mkdtempSync } from 'fs'; import { tmpdir } from 'os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const dir = new URL('.', import.meta.url).pathname, [ut, ...rest] = process.argv.slice(2);
const fraga = isNaN(+rest[0]) ? rest.shift() : '', tider = rest.map(Number);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto(`file://${dir}rigg.html?render${fraga ? '&' + fraga : ''}`); await p.waitForFunction(() => window.klar);
const tmp = mkdtempSync(join(tmpdir(), 'fo-')), filer = [];
for (const [i, t] of tider.entries()) { await p.evaluate(t => rita(t), t); const f = join(tmp, `${String(i).padStart(3, '0')}.png`); await p.locator('canvas').screenshot({ path: f }); filer.push([f, t]); }
await b.close();
const py = `from PIL import Image, ImageDraw, ImageFont
import sys, json
f = json.loads(sys.argv[1]); kol = min(4, len(f)); rad = -(-len(f) // kol)
ark = Image.new('RGB', (kol * 800, rad * 450), 'white'); d = ImageDraw.Draw(ark)
try: fn = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 28)
except Exception: fn = None
for i, (p, t) in enumerate(f):
    x, y = (i % kol) * 800, (i // kol) * 450; ark.paste(Image.open(p).convert('RGB').resize((800, 450)), (x, y))
    d.rectangle([x + 8, y + 8, x + 110, y + 44], fill='white'); d.text((x + 14, y + 10), f'{t:.2f}s', fill='black', font=fn)
ark.save(sys.argv[2], quality=88)`;
execFileSync('python3', ['-c', py, JSON.stringify(filer), ut]);
console.log(ut);
