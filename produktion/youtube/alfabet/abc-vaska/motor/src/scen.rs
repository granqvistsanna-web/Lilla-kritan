//! Bilderna: väskan från sidan och uppifrån, rummet hemma, framme, och bokstavskortet.
use crate::*;
use kritan::kritan_ritar;

/// en bild med mitten i (x, y), bredden b, vriden v grader och skalad (sx, sy) runt mitten
#[allow(clippy::too_many_arguments)]
pub fn bild<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, [w, h]: [f64; 2], x: f64, y: f64, b: f64, v: f64, [sx, sy]: [f64; 2], op: f64) -> Svgr<'a> {
    let Some(im) = ctx.get_image(namn) else { return Svgr::empty() };
    let k = b / w;
    svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({v:.2}) scale({:.4} {:.4}) translate({:.2} {:.2})", k * sx, k * sy, -w / 2., -h / 2.)} opacity={op}><image href={im.href()} width={w} height={h} /></g>)
}
/// en bild som står på marken: mitten x, foten y, bredden b
pub fn star_bild<'a>(ctx: &FFramesContext<'a, '_>, namn: &str, wh: [f64; 2], x: f64, fot: f64, b: f64) -> Svgr<'a> { bild(ctx, namn, wh, x, fot - b * wh[1] / wh[0] / 2., b, 0., [1., 1.], 1.) }
/// det som växer vajar lite kring foten: v grader, f Hz
pub fn vajar<'a>(b: Svgr<'a>, t: f64, x: f64, fot: f64, v: f64, f: f64, fas: f64) -> Svgr<'a> { svgr!(<g transform={format!("rotate({:.3} {x} {fot})", v * (2. * PI * f * t + fas).sin())}>{b}</g>) }
pub fn sakbild<'a>(ctx: &FFramesContext<'a, '_>, tg: &Ting, x: f64, y: f64, b: f64, v: f64, sk: [f64; 2]) -> Svgr<'a> { bild(ctx, &format!("{}.png", tg.bild), tg.wh, x, y, b, v, sk, 1.) }

/// väggens tapet: svaga ljusa prickar i förband (Sanna 2026-12-25: "slight pattern bg to scene"). Fast i världen, så att den ligger still
/// i närbilderna. m är kamerans matris; bara prickarna som syns ritas, i en enda path, och bara på väggen (ovanför golvlinjen)
pub(crate) fn tapet<'a>(m: [f64; 6]) -> Svgr<'a> {
    const DX: f64 = 132.; const DY: f64 = 88.; const R: f64 = 9.; const Y0: f64 = GOLVKANT - 64.;
    let z = m[0];
    let (x0, x1, y0, y1) = (-m[4] / z, (1920. - m[4]) / z, -m[5] / z, (1080. - m[5]) / z);
    let j0 = (((Y0 - y1 - R) / DY).ceil() as i64).max(0);
    let mut d = String::new();
    for j in j0..=((Y0 - y0 + R) / DY).floor() as i64 {
        let (y, dx) = (Y0 - j as f64 * DY, if j.rem_euclid(2) == 1 { DX / 2. } else { 0. });
        for i in ((x0 - R - dx) / DX).ceil() as i64..=((x1 + R - dx) / DX).floor() as i64 {
            d += &format!("M{:.1} {y:.1}a{R} {R} 0 1 0 {} 0a{R} {R} 0 1 0 {} 0", i as f64 * DX + dx - R, 2. * R, -2. * R);
        }
    }
    svgr!(<path d={d} fill="#FFFFFF" opacity="0.42" />)
}

impl M {
    pub fn skugga<'a>(&self, x: f64, y: f64, rx: f64, ry: f64, op: f64) -> Svgr<'a> { svgr!(<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={self.f.skugga} opacity={op} />) }
    /// ordet under saken: första bokstaven i bokstavens färg
    pub(crate) fn ordet<'a>(&self, ord: &'static str, x: f64, y: f64, k: f64) -> Svgr<'a> {
        if k <= 0. { return Svgr::empty(); }
        let forsta: String = ord.chars().take(1).collect();
        let resten: String = ord.chars().skip(1).collect();
        svgr!(<g opacity={k} transform={format!("translate(0 {:.1})", 10. * (1. - k))}>
            <text x={x} y={y} text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="60" fill={BRUN}><tspan fill={self.f.farg}>{forsta}</tspan>{resten}</text>
        </g>)
    }
    /// väskan från sidan, i delar: (bakom det som ligger i den, framför). Stängd är den två bilder (lådan och locket utifrån).
    /// Öppen är den tre: locket med fodret, lådan där man ser ner i öppningen, och framväggen som det som läggs i hamnar bakom.
    /// Locket trycks ihop mot gångjärnet och fälls upp på andra sidan; lådan byts mjukt medan locket är som smalast
    fn vaska_svg<'a>(&self, ctx: &FFramesContext<'a, '_>, x: f64, skak: f64, lyft: f64, k: f64, glip: f64) -> (Svgr<'a>, Svgr<'a>) {
        let tr = format!("translate({:.2} {:.2}) rotate({skak:.2} 500 {V_FOT}) scale({VS})", x - 500. * VS, V_MARK - V_FOT * VS - lyft);
        let kring = |y: f64, sy: f64, b: Svgr<'a>| svgr!(<g transform={format!("translate(0 {y}) scale(1 {sy:.4}) translate(0 {})", -y)}>{b}</g>);
        let stangd = |namn: &str| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} width="1000" height="722" />));
        let oppen = |namn: &str, r: [f64; 4]| ctx.get_image(namn).map(|im| svgr!(<image href={im.href()} x={r[0]} y={r[1]} width={r[2]} height={r[3]} />));
        let ny = e(k, 0.25, 0.5);                 // hur mycket av den öppna lådan som syns
        let lock_in = (k > 0.5).then(|| oppen("vaska-oppen-lock.png", O_LOCK)).flatten().map(|l| kring(GANGJARN, mjuk((k - 0.5) * 2.).max(0.12), l));
        // glipan: locket vrids upp kring bakkanten, i glipan syns fodret och sak 1
        let v = 5.5 * glip;
        let lock_ut = (k <= 0.5).then(|| stangd("vaska-lock-ut.png")).flatten().map(|l| svgr!(<g transform={format!("translate(0 {:.1}) rotate({:.2} 70 {SKARV})", (GANGJARN - SKARV) * ny, -v)}>{kring(SKARV, (1. - mjuk(k * 2.)).max(0.12), l)}</g>));
        let i_glipan = (glip > 0.).then(|| svgr!(<g>
            <path d={format!("M70 {SKARV} L935 {} L935 {:.1}Z", SKARV + 6., SKARV - 865. * v.to_radians().tan())} fill="#E2CDA2" />
            <clipPath id="glipa"><path d={format!("M70 {SKARV} L1200 {} L1200 {:.1}Z", SKARV + 8., SKARV - 1130. * v.to_radians().tan())} /></clipPath>
            <g clip-path="url(#glipa)">{sakbild(ctx, &self.f.ting[0], 850., SKARV - 20. - 40. * glip, 300., -24., [1., 1.])}</g></g>));
        let lada = (ny > 0.).then(|| oppen("vaska-oppen-lada.png", O_LADA)).flatten();
        let (bak, fram) = if ny < 1. { (None, svgr!(<g>{stangd("vaska-bas.png")}<g opacity={ny}>{lada}</g></g>)) }
            else { (lada, svgr!(<g>{oppen("vaska-oppen-fram.png", O_FRAM)}</g>)) };
        (svgr!(<g>{self.skugga(x + 10., V_MARK + 4., 500. * VS * 0.9, 12., 0.13)}<g transform={tr.clone()}>{lock_in}{i_glipan}{bak}</g></g>), svgr!(<g transform={tr}>{fram}{lock_ut}</g>))
    }
    /// väskan med det som ligger i den, som den står i sekund t
    fn vaskan<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64, i_vaskan: Vec<Svgr<'a>>) -> Svgr<'a> {
        let [v, lyft] = self.b.vaskan(self, t);
        let skak = 2.2 * self.small.iter().map(|&c| (2. * PI * 9. * (t - c)).sin() * puls(t - c, 0., 0.4)).sum::<f64>();
        let rull = 3. * (2. * PI * 2.4 * t).sin().abs() * if self.ute(t) { stund(t - self.t0("g1"), -1., 3.0, 0.3) } else { stund(t - self.t0("f3"), 0.9, 6., 0.3) };
        let (bak, fram) = self.vaska_svg(ctx, self.b.vaskan_x(self, t), skak + v, rull + lyft, self.b.lock(self, t), self.b.glip(self, t));
        svgr!(<g>
            {bak}
            <clipPath id="ivaskan"><rect x="-3000" y="-3000" width="9000" height={3000. + V_MARK - (V_FOT - 668.) * VS} /></clipPath>
            <g clip-path="url(#ivaskan)">{i_vaskan}</g>
            {fram}
        </g>)
    }

    /// bilden uppifrån: väskan med fyra fack och siluetterna. Saken faller in uppifrån (stor → liten) och landar på sin siluett
    pub(crate) fn uppifran<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let plats = |k: usize| [U0[0] + FACK[k][0] * US, U0[1] + FACK[k][1] * US - 34.];
        let mut lager: Vec<Svgr<'a>> = vec![];
        for (k, i) in PACKAS.into_iter().enumerate() {
            let tg = &self.f.ting[i - 1];
            let [x, y] = plats(k); let b = 250. * tg.wh[0] / tg.wh[0].max(1.1 * tg.wh[1]);      // höga saker (bullen) lite mindre, så att ordet får plats under
            let (y, b) = if self.f.charm && tg.wh[1] > tg.wh[0] { (y + 8., b * 0.9) } else { (y, b) };      // K:s klocka nådde upp över listen
            let s = t - self.landar(i);
            // siluetten vickar när Malin frågar vad som fattas
            let fr = match k { 2 if self.har("4q") => t - self.t0("4q"), 3 if self.har("5q") => t - self.t0("5q"), _ => -9. };
            let vick = 7. * (2. * PI * 1.1 * fr).sin() * stund(fr, 0.8, if k == 2 { 6.4 } else { 4.4 }, 0.4);
            let andas = 1. + 0.03 * (2. * PI * 0.45 * t + k as f64).sin() + 0.05 * stund(fr, 0.8, 4.4, 0.4);
            lager.push(bild(ctx, &format!("{}-siluett.png", tg.bild), tg.wh, x, y, b, vick, [andas, andas], 0.5 * (1. - e(s, 0., 0.3)) * self.b.siluett(self, i, t)));
            if s > -0.7 {
                let [ex, ey, ev] = self.b.i_facket(self, i, s);
                let u = kl(0., 1., (s + 0.7) / 0.7); let fall = 1. - u * u;                 // faller bort från oss: fortare och fortare
                let (duns, p) = (puls(s, 0., 0.32), if self.raknar() { puls(t - self.pop(k), 0., 0.5) } else { 0. });
                let sk = 1. + 1.5 * fall + 0.16 * p;
                // skuggan följer sakens höjd: annars hamnar den bakom ordet (tåget) eller mitt på stjälken (tulpanen)
                let ner = if self.f.charm { 0.4 * b * tg.wh[1] / tg.wh[0] } else { 0.36 * b };
                lager.push(self.skugga(x + 8., y + ner + 30. * fall, b * 0.38 * (1. + 0.5 * fall), b * 0.09 * (1. + 0.5 * fall), 0.18 * (1. - 0.7 * fall)));
                lager.push(sakbild(ctx, tg, x + 380. * fall + ex, y - 700. * fall - 12. * p + ey, b, -28. * fall + ev, [sk * (1. + 0.08 * duns), sk * (1. - 0.1 * duns)]));      // in i bild uppifrån höger, där älgen står
                lager.push(self.ordet(tg.ord, x, y + b * tg.wh[1] / tg.wh[0] / 2. + 48., e(s, 0.45, 0.8)));
            }
        }
        svgr!(<g>
            {self.skugga(U0[0] + 600. * US + 14., U0[1] + 930. * US, 520. * US, 26., 0.10)}
            {bild(ctx, "vaska-uppifran.png", [1200., 971.], U0[0] + 600. * US, U0[1] + 485.5 * US, 1200. * US, 0., [1., 1.], 1.)}
            {lager}
        </g>)
    }

    /// hemma, från sidan: väskan i delar, älgen med saken i handen, saken i luften efter kastet, och skämtens saker
    pub(crate) fn hemma<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = self.slag_vid(t);
        let mut l = self.b.hemma(self, ctx, t, sl.id, s);
        if let Some((i, b'g')) = slinga(sl.id).filter(|x| x.0 != FEL) {
            // saken i luften: från handen i en båge mot väskans öppning, ett halvt varv. Först framför älgen, sedan ner bakom väskans framkant
            let tg = &self.f.ting[i - 1];
            let u = (s - SLAPP + 1e-6) / FLYG;
            if (0. ..1.).contains(&u) {
                let [kx, ky, kv] = self.b.kast(self, i, u);
                let sak = sakbild(ctx, tg, kx + mix(tg.slapp[0], VX + 30., u), ky + mix(tg.slapp[1], V_MARK - (V_FOT - LAPP) * VS + 45., u) - 4. * 210. * u * (1. - u), tg.tal.w * tg.tal.skala * ES, tg.v - 170. * u + kv, [1., 1.]);
                if u < 0.5 { l.fram.push(sak); } else { l.i_vaskan.push(sak); }
            }
        }
        svgr!(<g>{l.bak}{self.vaskan(ctx, t, l.i_vaskan)}{l.mellan}{self.rita_algen(ctx, t)}{l.fram}</g>)
    }

    /// framme, från sidan: platsen, det kritan har ritat, väskan, sakerna som hoppar upp ur den, och älgen
    pub(crate) fn framme<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let (sl, s) = self.slag_vid(t);
        let mut l = self.b.ute(self, ctx, t, sl.id, s);
        let r = &self.f.ritad;
        let b = r.wh[0] * r.skala;
        let ritad = (t >= self.t0("g4") + 0.8 && self.b.ritad_syns(self, t)).then(|| svgr!(<g>{self.skugga(r.x, r.fot + 5., b * 0.46, 11., 0.12)}{star_bild(ctx, r.bild, r.wh, r.x, r.fot, b)}</g>));
        let vx = self.b.vaskan_x(self, t);
        let mut saker: Vec<Svgr<'a>> = vec![];
        for h in self.f.hopp {
            let a = t - self.hoppar(h); if a < 0. { continue; }
            let tg = &self.f.ting[h.i - 1];
            let u = kl(0., 1., a / 0.9);
            let mal = [h.mal[0], h.mal[1] - h.b * tg.wh[1] / tg.wh[0] / 2.];
            let [dx, dy, v] = self.b.sakens_ror(self, t, h.i);
            let (x, y) = (mix(vx, mal[0], u), mix(MARK - 105., mal[1], u) - 4. * h.hojd * u * (1. - u));      // rakt upp ur väskan, högt över lockets kant
            let duns = puls(a, 0.9, 1.2);
            let sak = sakbild(ctx, tg, x + dx, y + dy, h.b, v, [(0.85 + 0.15 * u) * (1. + 0.08 * duns), (0.85 + 0.15 * u) * (1. - 0.1 * duns)]);
            if u < 0.3 { l.i_vaskan.push(sak); } else { saker.push(sak); }
        }
        svgr!(<g>{l.bak}{ritad}{self.vaskan(ctx, t, l.i_vaskan)}{saker}{l.mellan}{self.rita_algen(ctx, t)}{l.fram}</g>)
    }

    /// bokstaven i helbild (h1): sakerna poppar fram runt den, en i taget, med ordet under
    pub(crate) fn kortet<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let s = t - self.t0("h1");
        if s < 0. { return Svgr::empty(); }
        const P: [[f64; 2]; 5] = [[390., 290.], [1530., 290.], [390., 690.], [1530., 690.], [960., 118.]];
        let mut lager: Vec<Svgr<'a>> = vec![];
        for (k, [x, y]) in P.into_iter().enumerate() {
            let a = s - 2.2 - 1.2 * k as f64; if a < 0. { continue; }
            let sk = e(a, 0., 0.22) * (1. + 0.16 * puls(a, 0.12, 0.5));
            let r = &self.f.ritad;
            let (namn, wh, b, ord) = if k < 4 { let tg = &self.f.ting[PACKAS[k] - 1]; (format!("{}.png", tg.bild), tg.wh, 290. * tg.wh[0] / tg.wh[0].max(tg.wh[1]), tg.ord) }
                else { (r.bild.to_string(), r.wh, (165. * r.wh[0] / r.wh[1]).min(if self.f.charm { 420. } else { 300. }), r.ord) };      // högst 165 px hög: brickan börjar under. Breda saker (P:s pulka) får bli 420 breda, B som facit
            let dy = b * wh[1] / wh[0] / 2. + 55.;
            lager.push(bild(ctx, &namn, wh, x, y + 3. * (2. * PI * 0.4 * t + k as f64).sin(), b, 0., [sk, sk], 1.));
            lager.push(self.ordet(ord, x, y + dy, e(a, 0.3, 0.6)));
        }
        svgr!(<g>{lager}</g>)
    }

    /// krit-gnistor, i skärmens mått: när saken visas i närbild, när bokstaven säger ja och när saken landar i sitt fack
    pub(crate) fn gnistor<'a>(&self, t: f64) -> Svgr<'a> {
        let (sl, s) = self.slag_vid(t);
        let Some((i, steg)) = slinga(sl.id) else { return Svgr::empty() };
        match steg {
            b'd' => { let [x, y, z] = self.kamera(t); let h = self.f.ting[i - 1].hand;
                kritan_ritar::gnistor(900. + z * (h[0] - x), 540. + z * (h[1] - y) - 30., 310., s - 0.35, 3, 40.) }
            b'e' if i != FEL => kritan_ritar::gnistor(240., 220., 190., s - self.f.ja_s[i - 1] - 0.05, 3, 30.),
            b'h' => { let k = PACKAS.iter().position(|&p| p == i).unwrap();
                kritan_ritar::gnistor(U0[0] + FACK[k][0] * US, U0[1] + FACK[k][1] * US - 34., 185., t - self.landar(i) - 0.05, 3, 30.) }
            _ => Svgr::empty(),
        }
    }

    /// textremsan: Malins replik, tills rösten är inspelad
    pub(crate) fn remsa<'a>(&self, t: f64) -> Svgr<'a> {
        let filer = self.b.rost().1;
        let (sl, s) = self.slag_vid(t);
        let Some((k, &(a, text))) = sl.text.iter().enumerate().rev().find(|x| x.1.0 <= s) else { return Svgr::empty() };
        // med röst: bara replikerna som inte är inspelade än ("" i rost())
        if !filer.is_empty() && !filer[self.f.slag.iter().take_while(|x| x.id != sl.id).map(|x| x.text.len()).sum::<usize>() + k].is_empty() { return Svgr::empty(); }
        let d = 1.0 + 0.075 * text.chars().count() as f64;
        let k = e(s, a, a + 0.15) * (1. - e(s, a + d - 0.2, a + d));
        if k <= 0. { return Svgr::empty(); }
        let b = 80. + 23.5 * text.chars().count() as f64;
        svgr!(<g opacity={k}>
            <rect x={960. - b / 2.} y="984" width={b} height="72" rx="36" fill="#FFFFFF" opacity="0.9" />
            <text x="960" y="1035" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="42" fill={BRUN}>{text}</text>
        </g>)
    }
}
