// Glansen på silverraketen (Sanna 2026-12-02: "needs shine effects to silver"). Delas av ritintrot och resan.
// Allt i raket.png:s pixlar (612 × 825). silverGlans(t) ligger under raketmasken, silverGlimtar(t) ovanpå (får gå utanför kanten).
// Behöver <linearGradient id="glansband"> (finns i byggRaket och i kritan-ritar).
(() => {
  const f = v => v.toFixed(1), sm = k => (k = Math.max(0, Math.min(1, k)), k * k * (3 - 2 * k));
  const SVEP = 0.5467 * 8;   // ett glanssvep var åttonde takt (4,4 s)
  // fasta blänk: en lång kant till vänster, en tunn bredvid, nosen, högerkanten, ringen runt fönstret
  const BLANK = [[148, 400, 24, 175, 10, 0.34], [192, 360, 8, 110, 8, 0.26], [222, 100, 15, 42, 32, 0.4], [528, 500, 10, 95, -14, 0.2]];   // en tredjedel svagare, en färre (Sanna 2026-12-02: "a bit less light effects")
  // glimtar där bilden redan har ritade stjärnor, plus nosen, ringen och fenorna
  const GLIMT = [];   // inga glimtar (Sanna 2026-12-03: "i dont want the sparkles on it"); förut [[462, 232], [120, 630], [565, 640]] där äggraketen hade ritade stjärnor   // tre glimtar i stället för sju, där bilden redan har ritade stjärnor
  window.silverGlans = (t, { svep = false } = {}) => {   // svep bara när scenen ber om det (på ett ord)
    const p = 0.92 + 0.08 * Math.sin(t * 2.1);   // pulserar mindre
    let h = `<g fill="#fff">${BLANK.map(([x, y, rx, ry, v, o]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${v} ${x} ${y})" opacity="${f(o * p)}"/>`).join('')}</g>`;
    h += `<path d="M196 300 A118 118 0 0 1 300 248" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${f(0.32 * p)}"/>`;
    h += `<path d="M560 280 Q600 470 520 690" fill="none" stroke="#5d6677" stroke-width="34" stroke-linecap="round" opacity="0.14"/>`;   // mörkare kant till höger, så att det ljusa läser som metall
    if (svep) { const u = (((t - 3.95) % SVEP) + SVEP) % SVEP / 1.1;   /* fasen: ett svep mitt på raketen på 0:29 (sångtid 22,0) */ if (u < 1) { const x = -260 + (612 + 520) * sm(u);
      h += `<rect x="${f(x - 90)}" y="-200" width="180" height="1225" fill="url(#glansband)" transform="rotate(18 ${f(x)} 412)" opacity="${f(0.75 * Math.sin(Math.PI * u))}"/><rect x="${f(x + 110)}" y="-200" width="40" height="1225" fill="url(#glansband)" transform="rotate(18 ${f(x)} 412)" opacity="${f(0.5 * Math.sin(Math.PI * u))}"/>`; } }   // ett brett och ett smalt band, som blänk på metall
    return h;
  };
  window.silverGlimtar = (t, styrka = 1) => GLIMT.map(([x, y], i) => {
    const per = 3.4 + 0.5 * i, u = (((t + i * 0.61) % per) + per) % per / 0.5; if (u >= 1 || styrka <= 0) return '';
    const r = (12 + 4 * (i % 3)) * Math.sin(Math.PI * u) * styrka, d = `M${x} ${f(y - r)}Q${f(x + r * .15)} ${f(y - r * .15)} ${f(x + r)} ${y}Q${f(x + r * .15)} ${f(y + r * .15)} ${x} ${f(y + r)}Q${f(x - r * .15)} ${f(y + r * .15)} ${f(x - r)} ${y}Q${f(x - r * .15)} ${f(y - r * .15)} ${x} ${f(y - r)}Z`;
    return r < 0.5 ? '' : `<path d="${d}" fill="#fff" stroke="#dfe6f0" stroke-width="3" paint-order="stroke" transform="rotate(${f(30 * u)} ${x} ${y})"/>`;
  }).join('');
})();
