//! 108 utifrån: lammet framför bussen (stopp 4) och slutet (återblicken, framme vid den röda ladan, hej då). Vägen in är ../../../utsidan med
//! `UTE` och `GARDEN`. Slutet följer ../../../stopp/src/slut.rs: samma tider, kamera och buss, med bondgårdens djur och saker.
use crate::{docka::{self, Docka, Lage}, gulkrita, bump, fonster, l, mjuk};
use fframes::three_d::*;
use fframes::{Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lager, Lage as Bussen, Sak, VagenIn, HEIGHT, K0, K1, WIDTH};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

const VAG_BH: f64 = 3840. / 112.;
const TRAD: (&str, f64) = ("gard-trad.png", 408. / 595.);
const BUSKE: (&str, f64) = ("gard-buske.png", 527. / 290.); const BUSKE_2: (&str, f64) = ("gard-buske-2.png", 527. / 290.);
const STAKET: (&str, f64) = ("gard-staket.png", 1231. / 324.);
const LADA: (&str, f64) = ("gard-lada.png", 890. / 874.);
const HO: (&str, f64) = ("gard-hostack.png", 1100. / 887.);
pub const UTE: Lager = Lager { bakgrund: "gard-ute.jpg",
    saker: &[Sak { fil: TRAD.0, bh: TRAD.1, x: 250., y: 742., h: 330. }, Sak { fil: STAKET.0, bh: STAKET.1, x: 620., y: 744., h: 92. }, Sak { fil: BUSKE.0, bh: BUSKE.1, x: 1330., y: 744., h: 96. },
        Sak { fil: TRAD.0, bh: TRAD.1, x: 1640., y: 740., h: 280. }, Sak { fil: "gard-vag.png", bh: VAG_BH, x: 960., y: 872., h: 144. }],
    tuvor: &[(70., 1.0), (330., 0.7), (560., 1.1), (1380., 0.8), (1610., 1.2), (1860., 0.8)], tuvfarg: ["#6E9E42", "#87B853"] };

fn h(i: i64) -> f64 { let x = (i as f64 * 12.9898).sin() * 43758.5453; x - x.floor() }
fn blink(t: f64, b: &[f64]) -> f64 { b.iter().map(|&b| bump(t, b, 0.2)).fold(0., f64::max) }

/// allt som ritas i 2D runt bussen
struct Rit<'s> { ute: &'s VagenIn, k: Vec3 }
impl Rit<'_> {
    /// foten på marken i bild, och px per meter där
    fn plats(&self, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(self.k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (self.k.z - z) as f64) }
    fn sak<'a>(&self, (fil, bh): (&str, f64), x: f64, z: f32, hojd: f64, skala: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(x, z); let hp = hojd * m; let w = hp * bh; if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {:.1}) scale({skala:.4})", sy + 0.01 * hp)} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />)).into()
    }
    /// saken med gul kritkontur på sitt ord (u: s sedan den började), som i ../../../stopp/src/slut_isen.rs
    #[allow(clippy::too_many_arguments)]
    fn sak_ord<'a>(&self, u: f64, sak: (&str, f64), x: f64, z: f32, hojd: f64, skala: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(x, z); let hp = hojd * m; let w = hp * sak.1; let bild = || self.sak(sak, x, z, hojd, skala, ctx);
        fframes::svgr!(<g>{gulkrita::kontur(&sak.0[..sak.0.len() - 4], vec![bild()], u, 12., [sx, sy - hp / 2.], [sx - w / 2., sy - hp, w, hp])}{bild()}</g>)
    }
    fn djur<'a>(&self, d: &Docka, l: &Lage, x: f64, z: f32, hojd: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(x, z); if !(-500. ..2420.).contains(&sx) { return Svgr::empty(); } d.rita(l, sx, sy, m * hojd / d.h(), ctx)
    }
    /// grusvägen under bussen, upprepad längs x
    fn vag<'a>(&self, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (a, b) = (self.plats(0., -0.17), self.plats(0., 0.14)); let hp = b.1 - a.1; let w = hp * VAG_BH; let x0 = (self.plats(0., 0.).0).rem_euclid(w) - w;
        let r: Vec<Svgr<'a>> = (0..3).filter_map(|i| ctx.get_image("gard-vag.png").map(|im| fframes::svgr!(<image href={im.href()} x={x0 + i as f64 * w} y={a.1} width={w + 1.} height={hp} preserveAspectRatio="none" />))).collect();
        fframes::svgr!(<g>{r}</g>)
    }
    fn tuvor<'a>(&self, z: f32, steg: f64, st: f64) -> Vec<Svgr<'a>> {
        let halv = 1100. * (self.k.z - z) as f64 / self.ute.f as f64; let kx = self.k.x as f64;
        (((kx - halv) / steg).floor() as i64..=((kx + halv) / steg).ceil() as i64).map(|j| { let (x, y, m) = self.plats((j as f64 + 0.6 * h(j * 3)) * steg, z);
            let tr = format!("translate({x:.1} {:.1}) scale({:.3})", y + 4., st * m / 1851. * (0.8 + 0.5 * h(j * 5)));
            fframes::svgr!(<path transform={tr} d="M-40 0 C-36 -30 -30 -46 -22 -60 C-20 -40 -14 -26 -8 -18 C-6 -44 2 -70 10 -84 C12 -56 16 -34 20 -20 C26 -40 34 -52 44 -58 C38 -36 40 -18 42 0 Z" fill={UTE.tuvfarg[(j.rem_euclid(2)) as usize]} />) }).collect()
    }
    /// himlen, kullarna och ängen: glider lugnt, varannan spegelvänd. Zoomar inte ut under helbilden
    fn bakgrund<'a>(&self, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (d0, d) = (K0[2] + 14., self.k.z + 14.); let s = (d0 / d).max(1.) as f64; let dy = (self.ute.f * (self.k.y - K0[1]) / d) as f64; let b = 1920.; let bx = (self.k.x as f64 * 300. + /* skarven med de gröna kullarna i bild, inte den där åkern blir en fjäril */ b).rem_euclid(2. * b);
        let p: Vec<Svgr<'a>> = ctx.get_image(UTE.bakgrund).map(|im| (-1..3).map(|i| { let x0 = i as f64 * b - bx; let tr = if i % 2 != 0 { format!("translate({:.1} -20) scale(-1 1)", x0 + b + 1.5) } else { format!("translate({x0:.1} -20)") };
            fframes::svgr!(<image transform={tr} href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{p}</g>)
    }
}
fn ram<'a>(ute: &VagenIn, t: f64, inne: Svgr<'a>) -> Svgr<'a> {
    let fro = (t * 6.).floor() as i64 % 97 + 1;
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{ute.defs(t)}
        <defs><filter id="boil-ute" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter></defs>
        <rect width="1920" height="1080" fill="#F6EFE4" />{inne}</svg>)
}

// ---- stopp 4 utifrån: rumpan ur busken, lammet mitt på vägen, vill lammet åka med ----
pub struct LammUte { ute: VagenIn, lamm: Docka, vem: f64, kliv: [f64; 2], pop: f64, namn: f64, /* närbilden på ullen, och Malin där */ fakta: f64, m_fakta: f64, hel: f64, mitt: f64, vill: f64, skutt: f64, slut: f64 }
const BUSKE_X: f64 = 0.62; const LAMM_H: f64 = 0.175;
impl LammUte {
    pub fn new() -> Self {
        let vem = 0.5; let giss = vem + l("41"); let pop = giss + 3.4; let namn = pop + 0.5; let fakta = namn + l("42") + 0.95; let m_fakta = fakta + 0.6; let hel = m_fakta + l("42b") + 0.7; let mitt = hel + 0.9; let vill = mitt + l("43") + 1.0; let skutt = vill + l("44") + 0.25;
        LammUte { ute: VagenIn::new(UTE), lamm: docka::lammet(), vem, kliv: [giss + 1.2, giss + 2.9], pop, namn, fakta, m_fakta, hel, mitt, vill, skutt, slut: ((skutt + 2.1) * 30.).round() / 30. }
    }
    pub fn skriv(&self, mapp: &str) {
        crate::skriv_json(mapp, "lamm-ute", self.slut, [-2., -1.], 1e9, &[(self.vem, "41"), (self.namn, "42"), (self.m_fakta, "42b"), (self.mitt, "43"), (self.vill, "44")],
            &[(self.vem + l("41") + 0.5, "ba-gullig/ba-gullig-6", -9.), (self.kliv[0] + 0.1, "prassel-lov/prassel-lov-1", -9.), (self.pop, "pop/pop-2", -3.1), (self.pop + 0.05, "glimt/glimt-1", -7.), (self.skutt, "ba-gullig/ba-gullig-1", -9.), (self.skutt + 0.9, "ba-fniss/ba-fniss-2", -13.)],
            &[("hel".into(), self.hel), ("skutt".into(), self.skutt), ("slut".into(), self.slut)]);
    }
}
impl Video for LammUte {
    const FPS: usize = 30; const WIDTH: usize = WIDTH; const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.slut as f32) }
    fn audio(&self) -> fframes::AudioMap<'_> { fframes::AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let k = if t >= self.fakta && t < self.hel { vec3(0.40, 0.105, 0.50) } else if t < self.hel { vec3(0.51, 0.115, 0.78) } else { vec3(0.13, 0.17, 1.33) };
        let r = Rit { ute: &self.ute, k };
        let u = (t - self.kliv[0] - 0.3) / (self.kliv[1] - self.kliv[0] - 0.3); let g = mjuk(u); let gar = mjuk(u / 0.12) * mjuk((1. - u) / 0.12); let v = TAU * 1.9 * t;
        let hopp = |a: f64| { let q = (t - a) / 0.42; if (0. ..1.).contains(&q) { 4. * q * (1. - q) } else { 0. } }; let luft = hopp(self.skutt) + 0.7 * hopp(self.skutt + 0.5);
        let titt = fonster(t, self.vill + 0.1, self.skutt - 0.05, 0.4);
        let b = |f: f64| 36. * gar * (v + f).sin().max(0.);
        let li = Lage { andas: 0.01 * (TAU * t / 2.6).sin() - 0.09 * (bump(t, self.skutt - 0.12, 0.2) + bump(t, self.skutt + 0.42, 0.2)), svans: 14. * (TAU * t / 0.9).sin() * (1. - g) + 9. * (TAU * t / 1.4).sin(), ora: 5. * (TAU * t / 2.9).sin() + 26. * luft, ben: [b(0.), b(PI), b(PI), b(0.)], ned: -9. * gar * v.sin().abs(),
            // tittar upp mot bussen när Malin frågar
            huvud: 9. * titt, hdy: -10. * titt, skala: 1. + 0.07 * bump(t, self.pop, 0.45), bl: 1. - blink(t, &[self.kliv[1] + 0.3, self.hel + 1.4, self.vill + 0.5]), glad: fonster(t, self.pop, self.hel, 0.3).max(mjuk((t - self.skutt) / 0.2)), gul: [t - self.pop, 17.], ..Default::default() };
        let (x, z) = (BUSKE_X - 0.03 + (0.40 - BUSKE_X + 0.03) * g, -0.33 + 0.34 * g as f32); let hojd = LAMM_H * (0.62 + 0.38 * g);
        let gomd = t < self.kliv[0] + 0.3;
        // ullen: skakar på sig på "krullig", blundar på "varm och mjuk"
        let v = t - self.m_fakta; let mut li = li; li.lut += 2.2 * (TAU * 2.6 * v).sin() * fonster(v, 0.8, 2.1, 0.25); li.svans += 14. * (TAU * 2.6 * v).sin() * fonster(v, 0.8, 2.1, 0.25); li.bl *= 1. - fonster(v, 2.5, 4.2, 0.15);
        // rumpan: bara kroppen och svansen, till höger ur busken, vickar. Den dras in bakom busken innan lammet går fram
        let rumpa = if gomd { let (sx, sy, m) = r.plats(BUSKE_X + 0.085 - 0.13 * mjuk((t - self.kliv[0]) / 0.35), -0.33); let s = m * LAMM_H * 0.8 / self.lamm.h(); let w = 2.6 * (TAU * t / 0.9).sin();
            fframes::svgr!(<g transform={format!("rotate({w:.2} {sx:.1} {sy:.1})")}>{self.lamm.del("svans", li.svans, sx + 0.27 * s * 1000., sy - 0.545 * s * 1000., s, ctx)}{self.lamm.del("body", 0., sx, sy + 0.02 * s * 1000., s, ctx)}</g>) } else { Svgr::empty() };
        let (sx, sy, m) = r.plats(x, z); let lamm = if gomd { Svgr::empty() } else { self.lamm.rita(&li, sx, sy - 0.05 * luft * m, m * hojd / self.lamm.h(), ctx) };
        let glad = 0.4; let buss = self.ute.rita_buss(k, t, Bussen { x: 0., hopp: 0., nos: 0., rull: 0. }, Ute { glad, ..Default::default() }, ctx);
        let langt: Vec<Svgr<'a>> = [(TRAD, -0.62, 0.34), (STAKET, -0.1, 0.09), (TRAD, 1.12, 0.3), (HO, 0.36, 0.12)].iter().map(|&(f, x, hh)| r.sak(f, x, -1.0, hh, 1., ctx)).collect();
        ram(&self.ute, t, fframes::svgr!(<g>{r.bakgrund(ctx)}
            <g filter="url(#boil-ute)">{langt}{r.tuvor(-0.7, 0.33, 0.8)}{r.vag(ctx)}{rumpa}{if g < 1. { lamm.clone() } else { Svgr::empty() }}{r.sak(("gard-buske-nara.png", BUSKE.1), BUSKE_X, -0.32, 0.15, 1., ctx)}</g>
            {buss}<g filter="url(#boil-ute)">{if g >= 1. { lamm } else { Svgr::empty() }}{r.tuvor(0.16, 0.17, 1.)}</g></g>))
    }
}

// ---- slutet ----
const ORD0: f64 = 3.6; const TAKT: f64 = 2.15; const FART: f64 = 0.26;
fn ord(i: usize) -> f64 { ORD0 + TAKT * i as f64 }
const T_BROMS: f64 = ORD0 + TAKT * 5. + 0.9; const T_STOPP: f64 = T_BROMS + 2.5;
fn buss_x(t: f64) -> f64 { let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.); FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4))) }
fn kam_x(t: f64) -> f64 { buss_x(t) + 0.27 - 0.09 * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
const Z_DJUR: f32 = -0.33; const Z_LADA: f32 = -0.5; const Z_LANGT: f32 = -1.0; const HOJD: [f64; 4] = [0.3, 0.22, 0.2, 0.19];
/// hejdå-bilden: kameran längre bak, bussen här i bild, och djuren samlade framför ladan (kon, grisen, hönan, lammet)
const HEL_D: f32 = 1.75; const HEL_X: f64 = 700.; const SAMLAD: [f64; 4] = [1620., 250., 1290., 1075.];
pub struct Slut { ute: VagenIn, tom: VagenIn, djur: [Docka; 4], x: [f64; 7], samlad: [f64; 4], framme: f64, tack: f64, tut: f64, nara: f64, fin: f64, brum: f64, da: f64, hel: f64, plats: f64, nick: f64, nalle: f64, hejda: f64, iris: f64, slut: f64 }
impl Slut {
    pub fn new() -> Self {
        let mut ute = VagenIn::new(UTE); ute.sack = "lamm-fonster.png"; /* huvudet lika högt i rutan som nallens (Sanna 27/12) */ ute.sack_matt = [0.066, 0.044, 0.012]; ute.sack_bak = Some(|b, t, r| gulkrita::kontur("lammet", vec![b], gul(3, t), 9., [r[0] + r[2] / 2., r[1] + r[3] / 2.], r)); let f = ute.f as f64;
        let vid = |t: f64, px: f64, z: f32| kam_x(t) + (px - 960.) * (K0[2] - z) as f64 / f;
        let framme = T_STOPP + 0.6; let tack = framme + l("57") + 0.6; let tut = tack + l("58") + 0.2; let nara = tut + 1.2; let fin = nara + 0.5; let brum = fin + l("59") + 0.1; let da = brum + 1.7; let hel = da + l("60") + 0.6;
        let plats = hel + 0.7; let nick = plats + l("61") + 0.15; let nalle = nick + 1.7; let hejda = nalle + 0.5; let iris = hejda + l("62") + 1.6;
        let hx = buss_x(1e3) + (960. - HEL_X) * HEL_D as f64 / f;
        Slut { /* hönan längre fram: hon är inte bakom lammets fönster när Malin säger "Lammet" */ x: std::array::from_fn(|i| vid(ord(i), if i == 2 { 1620. } else { 1330. }, if i == 6 { Z_LADA } else { Z_DJUR })), samlad: SAMLAD.map(|x| hx + (x - 960.) * (HEL_D - Z_DJUR) as f64 / f), tom: VagenIn::new(UTE), ute,
            djur: [docka::kon(), docka::grisen(), docka::honan(), docka::lammet()], framme, tack, tut, nara, fin, brum, da, hel, plats, nick, nalle, hejda, iris, slut: ((iris + 1.55) * 30.).round() / 30. }
    }
    pub fn skriv(&self, mapp: &str) {
        let mut m = vec![(0.6, "49")]; m.extend(["50", "51", "52", "53", "54", "55", "56"].iter().enumerate().map(|(i, r)| (ord(i), *r)));
        m.extend([(self.framme, "57"), (self.tack, "58"), (self.fin, "59"), (self.da, "60"), (self.plats, "61"), (self.hejda, "62")]);
        let mut e = vec![(T_STOPP + 0.05, "pschhh/pschhh-2", -4.), (self.tut, "leksakstut/leksakstut-2", -6.), (self.brum, "nalle-nojd/nalle-nojd-1", -12.), (self.nick + 0.05, "mu/mu-2", -13.), (self.nick + 0.35, "ba-gullig/ba-gullig-2", -14.), (self.nick + 0.7, "kluck/kluck-4", -15.), (self.hejda + l("62") + 0.05, "brum-gullig/brum-gullig-8", -12.4)];
        for (i, (f, d)) in [("mu/mu-3", -12.), ("noff-gullig/noff-gullig-3", -12.), ("kluck/kluck-2", -11.), ("ba-gullig/ba-gullig-2b", -11.), ("glimt/glimt-1", -8.), ("glimt/glimt-1", -8.), ("glimt/glimt-1", -8.)].iter().enumerate() {
            e.push((ord(i) - 0.25, "pop/pop-2", -6.)); e.push((if i < 4 { ord(i) + l(["50", "51", "52", "53"][i]) - 0.05 } else { ord(i) - 0.2 }, f, *d)); }
        let tid = [("nara", self.nara), ("tut", self.tut), ("fin", self.fin), ("brum", self.brum), ("da", self.da), ("hel", self.hel), ("nick", self.nick), ("nalle", self.nalle), ("hejda", self.hejda), ("iris", self.iris), ("ord3", ord(3)), ("stopp", T_STOPP), ("slut", self.slut)].map(|(a, b)| (a.to_string(), b));
        crate::skriv_json(mapp, "slut", self.slut, [T_BROMS, T_STOPP], 1e9, &m, &e, &tid);
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (self.nara..self.hel).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) } else if (self.hel..self.nalle).contains(&t) { vec3((buss_x(1e3) + (960. - HEL_X) * HEL_D as f64 / self.ute.f as f64) as f32, 0.215, HEL_D) }
        else if t >= self.nalle { vec3(xb + K1[0] - 0.012, K1[1], 0.215) } else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    fn lage(&self, i: usize, t: f64) -> Lage {
        let f = i as f64 * 0.7; let a = ord(i) - 0.25; let n = self.nick + 0.14 * i as f64;
        Lage { andas: 0.012 * (TAU * t / 2.6 + f).sin(), svans: 7. * (TAU * t / 2.2 + f).sin(), ora: 4. * (2.1 * t + f).sin() + 12. * bump(t, a, 0.5), skala: 1. + 0.09 * bump(t, a, 0.45), bl: 1. - blink(t, &[2.6 + f, 7.1 + f, 12.4 + f, self.hel + 0.6 + 0.3 * f, self.hel + 3. + 0.2 * f]),
            glad: mjuk((t - a) / 0.3), hdy: 34. * bump(t, a + 0.6, 0.6) + 36. * bump(t, n, 0.6) + 26. * bump(t, n + 0.6, 0.5), prick: if i == 1 { 1. } else { 0. }, gul: [if t < self.nara { gul(i, t) } else { -1. }, 12.], ..Default::default() }
    }
}
/// den gula kritkonturen på återblickens ord: halvannan gång så snabb, samma som i 106
fn gul(i: usize, t: f64) -> f64 { 1.5 * (t - ord(i) + 0.25) }
impl Video for Slut {
    const FPS: usize = 30; const WIDTH: usize = WIDTH; const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.slut as f32) }
    fn audio(&self) -> fframes::AudioMap<'_> { fframes::AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64; let k = self.kamera(t); let hel = t >= self.hel; let r = Rit { ute: &self.ute, k }; let xb = buss_x(t);
        let fart = 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS));
        let nos = -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, self.tut, 0.36); let hopp = 0.0022 * fart * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, self.tut, 0.36);
        // lammet sitter i det främre fönstret tills djuren har samlats
        let buss = (if hel { &self.tom } else { &self.ute }).rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, Ute { glad: 0.6, ..Default::default() }, ctx);
        let pop = |i: usize| 1. + 0.09 * bump(t, ord(i) - 0.25, 0.45);
        let langt: Vec<Svgr<'a>> = [(TRAD, -0.35, 0.33), (BUSKE, 0.45, 0.09), (TRAD, 1.15, 0.28), (STAKET, 1.75, 0.09), (TRAD, 2.4, 0.33), (BUSKE_2, 2.95, 0.09), (TRAD, 3.5, 0.3), (TRAD, 5.55, 0.33), (TRAD, 6.0, 0.28)].iter().map(|&(f, x, hh)| r.sak(f, x, Z_LANGT, hh, 1., ctx)).collect();
        // vid djuren står deras saker: konens buske, grisens lera och staket, hönans grus
        let vid: Vec<Svgr<'a>> = if hel { vec![] } else { vec![r.sak(BUSKE, self.x[0] + 0.2, -0.36, 0.14, 1., ctx), r.sak(STAKET, self.x[1] + 0.3, -0.42, 0.1, 1., ctx), r.sak(("gard-lera.png", 9.), self.x[1], -0.28, 0.035, 1., ctx), r.sak(("gard-grus.png", 6.), self.x[2] - 0.08, -0.29, 0.035, 1., ctx)] };
        let lada = r.sak_ord(gul(6, t), LADA, self.x[6], Z_LADA, 0.5, pop(6), ctx);
        let ho = r.sak_ord(gul(4, t), HO, self.x[4], Z_DJUR, 0.24, pop(4), ctx);
        // moroten tittar upp ur landet på sitt ord, och sjunker innan bussen är framför den (annars syns blasten i lammets fönster)
        let (mx, my, mm) = r.plats(self.x[5], Z_DJUR); let upp = 0.055 + 0.075 * (mjuk((t - ord(5) + 0.25) / 0.3) - mjuk((t - ord(5) - 1.2) / 0.4)) + 0.012 * bump(t, ord(5), 0.4); let mh = 0.21 * mm;
        let (rw, ry) = (mh * 556. / 937., my - (0.045 + upp) * mm); let rot = || ctx.get_image("form-morot.png").map(|im| fframes::svgr!(<image href={im.href()} x={mx - rw / 2.} y={ry} width={rw} height={mh} />));
        let morot = if t < self.nara && (-600. ..2500.).contains(&mx) { fframes::svgr!(<g><clipPath id="i-landet"><rect x={mx - 500.} y={my - 900.} width="1000" height={900. - 0.02 * mm} /></clipPath><g clip-path="url(#i-landet)">{gulkrita::kontur("morot", rot().into_iter().collect(), gul(5, t), 12., [mx, ry + mh / 2.], [mx - rw / 2., ry, rw, mh])}{Svgr::from(rot())}</g>{r.sak(("gard-jord.png", 4.6), self.x[5], Z_DJUR + 0.02, 0.075, 1., ctx)}</g>) } else { Svgr::empty() };
        let djur: Vec<Svgr<'a>> = if hel { [0, 1, 3, 2].iter().map(|&i| r.djur(&self.djur[i], &self.lage(i, t), self.samlad[i], Z_DJUR, HOJD[i], ctx)).collect() } else { (0..3).map(|i| r.djur(&self.djur[i], &self.lage(i, t), self.x[i], Z_DJUR, HOJD[i], ctx)).collect() };
        let kx = if hel { self.samlad[2] + 0.12 } else { self.x[2] + 0.13 }; let (cx, cy, cm) = r.plats(kx, Z_DJUR + 0.02); let kyck = if (-200. ..2100.).contains(&cx) { docka::kyckling(cx, cy, 0.08 * cm * pop(2), -10. * bump(t, self.nick + 0.4, 0.5), 1. - blink(t, &[9.4, self.hel + 1.7]), ctx) } else { Svgr::empty() };
        let c = self.ute.nalle_px(k, xb as f32); let iris = kritiris(t, self.iris - 2.0, [c[0] + 40., c[1] - 130.]);
        ram(&self.ute, t, fframes::svgr!(<g>{r.bakgrund(ctx)}
            <g filter="url(#boil-ute)">{langt}{r.tuvor(-0.7, 0.33, 0.8)}{lada}{r.vag(ctx)}{vid}{ho}{morot}{djur}{kyck}</g>
            {buss}<g filter="url(#boil-ute)">{r.tuvor(0.16, 0.17, 1.)}</g>{iris}</g>))
    }
}

/// vägen in (../../../utsidan) utan eget ljud: ljudet läggs i ../ljud/bygg-gard.py
pub struct VagenInStum(pub VagenIn);
impl Video for VagenInStum {
    const FPS: usize = 30; const WIDTH: usize = WIDTH; const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> fframes::AudioMap<'_> { fframes::AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
