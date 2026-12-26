const RM=await import('/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/080-leoparden-odlar-morotter-i-boken/storyboard/rader.mjs');
const k=Object.keys(RM).filter(x=>Array.isArray(RM[x])&&RM[x][0]?.id); let s=0; for(const r of RM[k[0]]){process.stdout.write(`${r.id}:${s.toFixed(3)}:${r.s?.vy} `); s+=r.d} console.log(s, 'SAK', RM.SAK);
