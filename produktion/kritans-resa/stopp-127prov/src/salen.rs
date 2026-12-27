//! 106 Bussen till isen, stopp 1: sälens huvud syns i hålet i isen, sälen hoppar upp på isen och glider på magen.
//! Sälen följer huvudets vridpunkt (P): i hålet hänger kroppen snett ner i vattnet, i hoppet rätas den ut.
//! Klippt mot hålets främre kant tills hela kroppen är ovanför den, så att inget går genom isen.
use crate::{bump, droppe, fonster, mjuk, sl, Avsked, Handling, Harmning, Lage, Stopp, StoppFilm, MARK};
use fframes::{FFramesContext, Svgr};
use kresa_savann::{Land, Prov};
use std::f64::consts::{PI, TAU};

pub const ISEN: Land = Land { bakgrund: "isen.jpg", nara: Some(("isen-hog.png", 318. / 154.)),
    saker: &[("isen-block-1.png", 278. / 185., 0.32, 0.1), ("isen-driva-lag.png", 601. / 212., 0.36, 0.1), ("isen-pelare.png", 137. / 383., 0.62, 0.1),
        ("isen-hog.png", 318. / 154., 0.3, 0.15), ("isen-block-2.png", 377. / 274., 0.44, 0.1)], liv: None };

pub const SALEN: Stopp = Stopp {
    djur: "sal", spegel: false, rigg: include_str!("../../../../assets/rekvisita/sal-gra/sal-rigg.json"), rigg_h: 511., fot: [560., 960.], nos_x: 24.,
    hojd: 250., x: 940., del: [190., 600.], kliv: 0., kliv_d: 1.5, kryp: 0., saker: &[],
    hela: &["fena-1", "body", "fena-2", "huvud"], nyckel: "0 0 -6 1 4.6", gom_huvud: 0., forst: None,
    handling: Handling::Glider, harmning: Harmning::Gungar, avsked: Avsked::Nick,
    ljud: [("", 0.); 5],   // ljudet läggs i ../nalle-flow/ljud/bygg-is.py
    repliker: [("05-vem-ar-det.m4a", 1.83), ("06-en-sal.m4a", 1.11), ("07-salen-glider.m4a", 2.10), ("08-vad-sot-salen-ar.m4a", 5.05), ("09-hej-da-salen.m4a", 1.07), ("10-nu-aker-vi-2.m4a", 0.98)],
};

/// huvudets vridpunkt i riggen, och hålet: mitten från slutplatsen, bredd, vattnets mitt, radier och främre kant (fönstrets px)
const HV: [f64; 2] = [299., 654.];
const HAL_DX: f64 = 455.;
const HAL_B: f64 = 580.;
const HAL_BOTTEN: f64 = 772.;
const HAL_H: f64 = HAL_B * 408. / 1046.;
const VATTEN_Y: f64 = HAL_BOTTEN - 0.56 * HAL_H;
const RX: f64 = 164.;
const RY: f64 = 0.165 * HAL_H;
/// så långt sälen glider, och hoppet: dyker lite först, höjd och tid i luften
const GLID: f64 = 345.;
const DYK: f64 = 0.35;
const HOPP: f64 = 1.05;
const HOPP_H: f64 = 235.;
const LUT: f64 = 58.;

/// var sälen är: huvudets vridpunkt (lagrets px), lutningen (grader, + = nosen upp), hoppets gång 0–1
struct Plats { p: [f64; 2], lut: f64, q: f64 }

impl StoppFilm {
    fn hal_x(&self) -> f64 { self.lag_x + HAL_DX }
    fn sal_plats(&self, t: f64) -> Plats {
        let (tt, rs) = (&self.t, self.rs());
        let q = ((t - tt.kliv[0] - DYK) / HOPP).clamp(0., 1.);
        let i_hal = 1. - mjuk((t - tt.kliv[0]) / DYK);
        let p0 = [self.hal_x() - 18., VATTEN_Y + 4. + 4. * (TAU * t / 2.6).sin() * i_hal + 26. * mjuk((t - tt.kliv[0]) / DYK)];
        let mark = [self.lag_x + GLID - (self.stopp.fot[0] - HV[0]) * rs, MARK - (self.stopp.fot[1] - HV[1]) * rs];
        let x = p0[0] + (mark[0] - p0[0]) * mjuk((q - 0.2) / 0.8);
        let y = p0[1] + (mark[1] - p0[1]) * q - HOPP_H * 4. * q * (1. - q);
        let glid = self.glid(t);
        let mage = self.pa_magen(t);
        Plats { p: [x - GLID * glid, y + 17. * mage], lut: LUT * (1. - mjuk((q - 0.12) / 0.75)) - 7. * bump(q, 0.72, 0.28) + 2. * mage, q }
    }
    /// 0–1: skjuter ifrån och glider ut mjukt
    fn glid(&self, t: f64) -> f64 { mjuk(((t - self.t.handl - 0.1) / 2.7).clamp(0., 1.).powf(0.62)) }
    fn pa_magen(&self, t: f64) -> f64 { fonster(t, self.t.handl - 0.25, self.t.handl + 2.6, 0.35) }

    /// dockans delar (grader moturs i riggtestet = minus här)
    pub(crate) fn sal_docka(&self, t: f64, bas: Lage) -> Lage {
        let tt = &self.t;
        let Plats { lut, q, .. } = self.sal_plats(t);
        let (mage, luft) = (self.pa_magen(t), (PI * q).sin());
        let titt = 5. * (TAU * 0.35 * (t - tt.vem)).sin() * (1. - mjuk((t - tt.kliv[0]) / 0.3));
        let nick = bump(t, tt.nick, 1.1);
        let sot = tt.m_harm + 0.5;                // Malin säger att sälen är söt: tittar upp och viftar med fenan
        let landat = bump(t, tt.kliv[0] + DYK + HOPP, 0.4);
        Lage { bl: bas.bl, gl: bas.gl.max(mage), skala: bas.skala, andas: bas.andas - 0.05 * landat,
            // huvudet hålls vågrätt i hålet och följer kroppen i luften
            huvud: -lut * (1. - 0.3 * luft) + titt + 5. * mage - 5. * bump(t, tt.pop + 0.1, 0.6) - 12. * nick - 8. * bump(t, sot, 1.0), ned: 10. * nick + 8. * landat,
            // skjuter ifrån med den närmre fenan, sedan ligger fenorna bakåt
            ben: [14. * mage + 18. * luft, -22. * mage - 26. * luft + 26. * bump(t, tt.handl - 0.1, 0.45) + 16. * (TAU * 1.6 * (t - sot)).sin() * fonster(t, sot + 0.1, sot + 1.5, 0.25), 0., 0.],
            svans: 5. * (TAU * t / 2.4).sin() * (1. - mage) - 10. * mage + 9. * (TAU * 2. * q).sin() * luft, ..Default::default() }
    }
    /// riggens punkt i bildens px (helbild)
    pub(crate) fn sal_px(&self, t: f64, p: [f64; 2]) -> [f64; 2] {
        let (pl, rs) = (self.sal_plats(t), self.rs());
        Prov::i_bild([pl.p[0] - self.s(t) + (p[0] - HV[0]) * rs, pl.p[1] + (p[1] - HV[1]) * rs])
    }

    pub(crate) fn sal_landskap<'a>(&self, t: f64, s: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let tt = &self.t;
        let sak = |fil: &str, bh: f64, x: f64, botten: f64, h: f64| ctx.get_image(fil).map(|im| { let w = h * bh;
            fframes::svgr!(<image href={im.href()} x={x - w / 2.} y={botten - h} width={w} height={h} />) });
        let hx = self.hal_x() - s;
        if !(-1200. ..3400.).contains(&hx) { return Svgr::empty(); }
        let bak = [sak("isen-block-2.png", 377. / 274., hx - 610., 566., 120.), sak("isen-pelare.png", 137. / 383., hx + 150., 560., 170.), sak("isen-hog.png", 318. / 154., hx - 230., 552., 62.)];
        let l = self.lage(t);
        let Plats { p, lut, q } = self.sal_plats(t);
        let (x, rs) = (p[0] - s, self.rs() * l.skala);
        // poppet växer från marken, inte från huvudet
        let y = p[1] - (l.skala - 1. + l.andas) * (self.stopp.fot[1] - HV[1]) * self.rs();
        let tr = format!("translate({x:.1} {y:.1}) rotate({lut:.2}) scale({rs:.4} {:.4}) translate({} {})", rs * (1. + l.andas), -HV[0], -HV[1]);
        let i_hal = q < 0.5;
        let klipp = format!("M{:.1} -900 H{:.1} V{VATTEN_Y:.1} H{:.1} A{RX} {RY:.1} 0 0 1 {:.1} {VATTEN_Y:.1} H{:.1} Z", hx - 900., hx + 900., hx + RX, hx - RX, hx - 900.);
        // skuggan på isen när sälen är över den
        let ner = mjuk((q - 0.55) / 0.45);
        let mx = x + (self.stopp.fot[0] - HV[0]) * self.rs();
        let skugga = fframes::svgr!(<ellipse cx={mx} cy={MARK - 5.} rx={(205. + 20. * self.pa_magen(t)) * (0.6 + 0.4 * ner)} ry="13" fill="#7FA6BF" opacity={0.6 * ner} filter="url(#lkind)" />);
        // ringar på vattnet runt huvudet, och större när sälen lämnar hålet
        let ringar: Vec<Svgr<'a>> = (0..3).map(|k| { let u = (t / 2.4 + k as f64 / 3.).fract(); let r = 58. + 90. * u;
            fframes::svgr!(<ellipse cx={hx - 10.} cy={VATTEN_Y + 6.} rx={r} ry={r * 0.22} fill="none" stroke="#BFE6EA" stroke-width="3" opacity={0.75 * (PI * u).sin()} />) }).collect();
        // stänket: droppar i en båge som faller tillbaka i hålet
        let u0 = t - tt.kliv[0] - DYK;
        let stank: Vec<Svgr<'a>> = (0..22).filter_map(|i| { let i = i as f64; let u = u0 - 0.28 * sl(i + 2.); let tid = 0.55 + 0.3 * sl(i + 5.);
            if !(0. ..tid).contains(&u) { return None; }
            let v = u / tid; let h = 60. + 90. * sl(i + 7.);
            Some(droppe(hx + if i % 2. == 0. { -1. } else { 1. } * (88. + 25. * sl(i + 9.) + 45. * v), VATTEN_Y + 6. - h * 4. * v * (1. - v), 5. + 6. * sl(i + 11.), 1.2, mjuk(u / 0.06) * (1. - mjuk((v - 0.8) / 0.2)))) }).collect();
        // spåret efter magen, och lite snö som skjuts upp framför bröstet medan farten är hög
        let g = self.glid(t);
        let spar: Vec<Svgr<'a>> = if g > 0.01 { let (a, b) = (mx + 60., mx + GLID * g + 130.);
            [(-9., 5.), (4., 7.)].iter().map(|&(dy, w)| fframes::svgr!(<path d={format!("M{a:.1} {:.1} Q{:.1} {:.1} {b:.1} {:.1}", MARK + dy, (a + b) / 2., MARK + dy + 3., MARK + dy - 1.)} stroke="#BCD6E6" stroke-width={w} stroke-linecap="round" fill="none" opacity="0.8" />)).collect() } else { vec![] };
        let sno: Vec<Svgr<'a>> = (0..18).filter_map(|i| { let i = i as f64; let ta = tt.handl + 0.35 + 0.07 * i; let u = (t - ta) / 0.55;
            if !(0. ..1.).contains(&u) { return None; }
            let fx = self.sal_plats(ta).p[0] - s - 72. - 50. * u * (0.5 + sl(i)); let fy = MARK - 6. - (24. + 30. * sl(i + 3.)) * 4. * u * (1. - u) * 0.8;
            Some(fframes::svgr!(<circle cx={fx} cy={fy} r={(5. + 6. * sl(i + 6.)) * (1. - 0.4 * u)} fill="#FFFFFF" stroke="#C9DCEB" stroke-width="2" opacity={1. - mjuk((u - 0.6) / 0.4)} />)) }).collect();
        let sal = fframes::svgr!(<g transform={tr}>{self.docka(&l, "djur", ctx)}</g>);
        let sal = if i_hal { fframes::svgr!(<g clip-path="url(#halkant)">{sal}</g>) } else { sal };
        fframes::svgr!(<g>
            <clipPath id="halkant"><path d={klipp} /></clipPath>
            <clipPath id="vattnet"><ellipse cx={hx} cy={VATTEN_Y} rx={RX - 6.} ry={RY - 3.} /></clipPath>
            {bak.into_iter().flatten().collect::<Vec<_>>()}
            {sak("isen-hal.png", 1046. / 408., hx, HAL_BOTTEN, HAL_H)}
            <g clip-path="url(#vattnet)">{ringar}</g>
            {skugga}{spar}{sal}{stank}{sno}
        </g>)
    }
}
