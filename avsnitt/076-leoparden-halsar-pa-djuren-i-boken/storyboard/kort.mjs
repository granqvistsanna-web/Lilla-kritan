// 076: djurens platta kort till animatiken (grind 5). Playwright-skärmbilder av de godkända djuren i grind2/djur-kod i vila,
// från sidan, med genomskinlig bakgrund; beskärs i kort-beskar.py. Djurfilerna rörs inte. Kör från repots rot:
//   node avsnitt/076-leoparden-halsar-pa-djuren-i-boken/storyboard/kort.mjs && python3 avsnitt/076-leoparden-halsar-pa-djuren-i-boken/storyboard/kort-beskar.py
import { join } from 'node:path';
import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const HÄR = new URL('./', import.meta.url).pathname, DK = new URL('../grind2/djur-kod/', import.meta.url).pathname;
// [kortets namn, fil, vy, svg-id]
const LISTA = [['katt', 'katt.html', 6, 's6'], ['kattungar', 'katt.html', 7, 's7'], ['hund', 'hund.html', 5, 's5'], ['asna', 'asna.html', 4, 's4'], ['hast', 'hast-lammet.html', null, 's']];
const b = await chromium.launch();
for (const [namn, fil, v, id] of LISTA) {
  const p = await b.newPage({ viewport: { width: 1400, height: 1100 }, deviceScaleFactor: 3 });
  await p.goto('file://' + DK + fil + (v != null ? `?v=${v}&t=0` : '?t=0'));
  await p.waitForTimeout(2500);
  await p.addStyleTag({ content: 'html,body,main,.scen,.kort{background:transparent!important;box-shadow:none!important} .bar,h2,p{display:none!important}' });
  await p.waitForTimeout(300);
  await (await p.$('#' + id)).screenshot({ path: `${HÄR}kort/${namn}-ra.png`, omitBackground: true });
  await p.close();
}
await b.close();
