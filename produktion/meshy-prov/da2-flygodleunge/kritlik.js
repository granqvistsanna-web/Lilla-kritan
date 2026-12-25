// Samma vaxkrita som rosa dinon, i samma storlek i bild (Sanna 2026-12-25: "add crayon texture to mom and child same as pink dino").
// kritKropp i bas.html räknar strecken i figurens egen storlek, så en stor figur får stora streck och en liten får små.
//   kroppMat: (T, g) => kritLik(kritKropp({ map: plattTextur(T.image) }, g), storlek / rosasStorlek)     storlek = modellens längsta mått × skalan i scenen
// Egen programnyckel: three delar annars ett skuggprogram mellan alla material vars onBeforeCompile har samma text, och då gäller den första figurens mått.
// styrka: hur tydliga ljusa och mörka streck är (1 = rosa dinons; en ljus hud behöver mer för att det ska synas lika mycket)
export function kritLik(m, k, styrka = 1) {
  const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f(s, r); const fore = s.vertexShader; s.vertexShader = fore.replace('vKrP = (', `vKrP = ${k.toFixed(4)} * (`); if (s.vertexShader === fore) console.error('kritLik: hittar inte vKrP i kritKropp');
    if (styrka !== 1) s.fragmentShader = s.fragmentShader.replace(/([\d.]+) \* ([kl])\);/g, (_, v, n) => `${Math.min(1, v * styrka).toFixed(3)} * ${n});`); };
  m.customProgramCacheKey = () => 'kritlik' + k.toFixed(4) + '-' + styrka; return m;
}
// konturen, tjocklek i meter i scenen (rosa dinon har 0,011)
export function konturLik(m, skala, tjock = 0.011) {
  const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f(s, r); s.vertexShader = s.vertexShader.replace('normal * 0.0110', 'normal * ' + (tjock / skala).toFixed(5)); }; m.customProgramCacheKey = () => 'konturlik' + (tjock / skala).toFixed(5); return m;
}
