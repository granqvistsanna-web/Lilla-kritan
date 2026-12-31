//! Bokstaven: samma märke som i Kritans ABC (recept 3), fast i skärmens hörn. Kritan ritar det stort i början (a3), och det får helbild i h1.
use crate::*;

pub const HORN: [f64; 2] = [195., 180.];                     // AHORN i abc/src/film.rs
const RADIE: f64 = 105.;                                     // märkets radie i vila (AHS 210)
pub(crate) const BILD: f64 = 160.;                           // bokstavsbilden (512 px) i märket: bokstaven 133 px hög
const BU: f64 = 0.78 * 512. / 660. * BILD / 512.;            // ett bokstavsmått i märkets px
pub(crate) const KORT: [f64; 2] = [960., 570.];              // bokstaven i helbild
pub(crate) const KORT_S: f64 = 2.3;

impl M {
    /// [växer 0–1, hopp i px, vickning i grader, blicken x, blicken y (−1–1), ansiktet 0–1, munnen 0–1] och om den blundar
    fn market_ror(&self, t: f64) -> ([f64; 7], bool, f64, f64) {
        let (mut svar, mut hopp, mut vick, mut mun) = (0., 0., 2. * (1.3 * t).sin(), 0f64);
        for &(tt, n, vaxer) in &self.toner {
            let s = t - tt;
            if !(-0.5..2.2).contains(&s) { continue; }
            mun = mun.max(puls(s, -0.04, 0.3));
            if n == 3 { vick += 13. * (2. * PI * 2.6 * s).sin() * stund(s, 0., 1.3, 0.25); } else { hopp += 34. * (puls(s, 0., 0.4) + 0.6 * puls(s, 0.45, 0.8)); }
            if self.f.charm && matches!(n, 2 | 3) && vaxer { vick += 5. * (2. * PI * 3.2 * s).sin() * stund(s, -0.5, -0.05, 0.2); }      // förväntan: darrar till före svaret
            if vaxer { svar += stund(s, -0.25, 0.85, 0.25); }      // liten igen före klippet till närbilden
        }
        for &c in &self.small { hopp += 14. * puls(t - c, 0., 0.3); }
        for k in 0..5 { hopp += 16. * puls(t - self.t0("h1") - 2.2 - 1.2 * k as f64, 0., 0.35); }       // ett litet skutt för varje sak i helbilden
        // blicken följer älgen hemma, annars rakt fram
        let (sl, s) = self.slag_vid(t);
        let egen = self.b.market(self, t, sl.id, s);
        hopp += egen.hopp; vick += egen.vick; mun = mun.max(egen.mun);
        let bx = egen.blick.unwrap_or_else(|| (1. - svar) * if self.ute(t) { 0.5 } else { self.algen(t).map_or(0., |a| kl(-1., 1., (a.0 - 300.) / 900.)) });
        let a3 = self.t0("a3");
        ([svar, hopp, vick, bx, 0.45 * bx.abs(), e(t, a3 + 5.3, a3 + 5.6), mun], egen.blundar, egen.kisar, egen.dx)
    }
    /// arkets underkant i bild (y), eller None när inget ark syns. Kommer uppifrån före kortets slag och dras upp i början av nästa
    pub(crate) fn ark(&self, t: f64) -> Option<f64> {
        [("a3", "a4"), ("h1", "h2")].into_iter().find_map(|(inn, ut)| { let (a, b) = (self.t0(inn), self.t0(ut));
            (t >= a - ARK_NER && t < b + ARK_UPP).then(|| mix(-60., ARK_NERE, e(t, a - ARK_NER, a) * (1. - e(t, b, b + ARK_UPP)))) })
    }
    /// var märket är: [x, y, skala]. None innan kritan har ritat det. Stort mitt på arket (a3, h1), annars i hörnet;
    /// det flyger i en båge över klippet, medan arket dras upp eller ner bakom det
    fn market_plats(&self, t: f64, svar: f64) -> Option<[f64; 3]> {
        let (a3, a4, h1, h2) = (self.t0("a3"), self.t0("a4"), self.t0("h1"), self.t0("h2"));
        if t < a3 + 4.5 { return None; }
        let horn = [HORN[0] + 45. * svar, HORN[1] + 40. * svar, 1. + 0.45 * svar];
        let k = if t < h1 - 1. { 1. - e(t, a4 - 0.35, a4 + 0.6) } else { e(t, h1 - 0.3, h1 + 0.55) * (1. - e(t, h2 - 0.3, h2 + 0.6)) };
        let pop = e(t, a3 + 4.5, a3 + 4.75) * (1. + 0.12 * puls(t, a3 + 4.6, a3 + 5.0));
        Some([mix(horn[0], KORT[0], k), mix(horn[1], KORT[1], k) - 110. * (PI * k).sin(), mix(horn[2], KORT_S, k) * pop])
    }
    pub(crate) fn market<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64) -> Svgr<'a> {
        let ([svar, hopp, vick, bx, by, ans, mun], sover, kisar, dx) = self.market_ror(t);
        let Some([x, y, s]) = self.market_plats(t, svar) else { return Svgr::empty() };
        let (x, y) = (x + dx, y - hopp * s.min(1.6));
        let h = self.f.huvud;
        let (r, hh, hx, hy) = (h[2] * BU * ans, h[3] * BU, h[0] * BU, h[1] * BU);
        let blundar = sover || (t * 0.3125).fract() > 0.953;
        let bl = 1. - bx.hypot(by);
        let oga = |sida: f64| { let (ex, ey) = (hx + sida * hh + 0.22 * r * bx, hy + 0.22 * r * by);
            svgr!(<g><ellipse cx={ex + sida * 0.45 * r} cy={ey + 1.25 * r} rx={0.5 * r} ry={0.3 * r} fill="#FF8FA3" opacity="0.75" />
                <ellipse cx={ex} cy={ey} rx={r} ry={r * if blundar { 0.12 } else { 1. - 0.65 * kisar }} fill="#231A16" />
                <circle cx={ex - 0.32 * r * bl + 0.4 * r * bx} cy={ey - 0.35 * r * bl + 0.4 * r * by} r={0.4 * r} fill="#fff" opacity={if blundar { 0. } else { 1. - kisar }} /></g>) };
        // munnen: leendet, eller öppen med tunga när den säger sin ton (munnen() i abc/src/bild.rs)
        let (mx, my) = (hx, hy + 2.1 * r);
        let munnen = if mun <= 0.05 { svgr!(<path d={format!("M{} {y} Q{mx} {} {} {y}", mx - 0.95 * r, my + 0.82 * r, mx + 0.95 * r, y = my - 0.18 * r)} fill="none" stroke="#231A16" stroke-linecap="round" stroke-width={0.36 * r} />) }
            else { let (top, h) = (my - 0.3 * r, (0.35 + 1.25 * mun) * r);
                svgr!(<g><path d={format!("M{} {top} Q{mx} {} {} {top} Q{} {b} {mx} {b} Q{} {b} {} {top}Z", mx - 1.15 * r, top + 0.15 * r, mx + 1.15 * r, mx + r, mx - r, mx - 1.15 * r, b = top + h)} fill="#231A16" />
                    <ellipse cx={mx} cy={top + 0.72 * h} rx={0.55 * r} ry={0.3 * r} fill="#FF7E8E" /></g>) };
        let ansikte = (r >= 0.5).then(|| svgr!(<g>{oga(-1.)}{oga(1.)}{munnen}</g>));
        svgr!(<g transform={format!("translate({x:.2} {y:.2}) rotate({vick:.2}) scale({s:.4})")}>
            <circle cy="5" r={RADIE + 3.} fill="#5A3714" opacity="0.07" /><circle cy="3" r={RADIE + 1.} fill="#5A3714" opacity="0.10" />
            <circle r={RADIE} fill="#FFFFFF" /><circle r={RADIE - 5.} fill="#FAF7F1" />
            <circle r={RADIE - 9.} fill="none" stroke="#A06E3C" stroke-opacity="0.14" stroke-width="1.6" />
            {ctx.get_image("bokstav.png").map(|im| svgr!(<image href={im.href()} x={-BILD / 2.} y={-BILD / 2.} width={BILD} height={BILD} />))}
            {ansikte}{self.b.pa_market(self, ctx, t)}
        </g>)
    }
}
