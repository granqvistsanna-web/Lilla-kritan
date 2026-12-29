//! 110 Bussen till floden, slutet (STOPP=slut-floden): återblicken, framme vid den höga vassen och hej då, utsidan. Samma kamera, buss och takt
//! som slut_isen.rs och slut_djungeln.rs. Strutsen och noshörningen står på stranden, krokodilen ligger i strandkanten och flodhästen tittar upp ur floden.
//! Ljudet läggs i ../nalle-flow/ljud/bygg-flod.py; tiderna skrivs av TIDER=<mapp> till slut-floden.json. Replikernas längder: flod_rader.rs.
use crate::{blink, bump, floden::{liv, liv_bak, skugga, vind, motorbat, Lage2, Pose, BG_FAS, FLODHASTEN, KROKODILEN, NOSHORNINGEN, SKUGGA, STRUTSEN}, gulkrita, mjuk, sl, tona_in, Stopp, StoppFilm, HEIGHT, WIDTH};
use crate::flod_rader::*;
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, VagenIn, K0, K1, SAVANNEN};
use kritan::bild::kritiris;
use std::f64::consts::{PI, TAU};

/// Malins repliker 49–62, längden (s)
const VI_HAR_SETT: f64 = R49;
const ORDEN: [f64; 7] = [R50, R51, R52, R53, R54, R55, R56];
const FRAMME: f64 = R57;
const TACK: f64 = R58;
const FIN: f64 = R59;
const DA: f64 = R60;
const HEJDA_PLATS: f64 = R61;
const HEJDA: f64 = R62;

/// strutsen, noshörningen, krokodilen, flodhästen, leran, vassen, motorbåten: 2,15 s emellan
const ORD: [f64; 7] = [3.5, 5.65, 7.8, 9.95, 12.1, 14.25, 16.4];
const FART: f64 = 0.26;
const T_BROMS: f64 = ORD[6] + 2.35;
const T_STOPP: f64 = T_BROMS + 2.5;
const T_FRAMME: f64 = T_STOPP + 0.5;
const T_TACK: f64 = T_FRAMME + FRAMME + 0.6;
const T_TUT: f64 = T_TACK + TACK + 0.2;
const K_NARA: f64 = T_TUT + 1.6;
const T_FIN: f64 = K_NARA + 0.5;
const T_BRUM: f64 = T_FIN + FIN + 0.1;
const T_DA: f64 = T_BRUM + 1.9;
const K_HEL: f64 = T_DA + DA + 0.6;
const T_PLATS: f64 = K_HEL + 0.7;
const T_NICK: f64 = T_PLATS + HEJDA_PLATS + 0.15;
const K_NALLE: f64 = T_NICK + 1.7;
const T_HEJDA: f64 = K_NALLE + 0.5;
const T_IRIS: f64 = T_HEJDA + HEJDA + 1.6;
const SLUT: f64 = T_IRIS + 0.95 + 0.6;

// ---- platserna (m) ----
const Z: f32 = -0.35;
const Z_LANGT: f32 = -0.8;
const FORE: [f64; 2] = [0.27, 0.15];
/// ordets plats i bild när det sägs
const ORD_X: f64 = 1330.;
const HEL_D: f32 = 2.1;
const HEL_X: f64 = 850.;
/// riggarnas höjd (m). Bussen är 0,22 m hög: strutsen når till taket, de andra till fönstren (Sanna 24/12: "animals look too huge, review sizing compared to bus")
const HOJD: [f64; 4] = [0.29, 0.19, 0.12, 0.185];
/// flodhästens vattenlinje i riggen och px ovanför strandkanten (återblicken), och strandkanten i bakgrundsbilden (bildens px när kameran står i K0)
const LINJE_VAG: [f64; 2] = [775., 36.];
/// i hejdå-bilden ligger den djupare och längre ut: som LINJE_VAG
const LINJE_HEL: [f64; 2] = [760., 78.];
const STRAND: f64 = 686.;
/// vid vassen: djuren från bussen (m), och vassens knippen: x, höjd, spegelvänd
const VID: [f64; 4] = [0.4, 0.9, -0.42, 0.];
const VASS_X: [(f64, f64, bool); 4] = [(0.58, 0.5, false), (0.68, 0.56, true), (0.5, 0.46, true), (0.76, 0.47, false)];
/// flodhästens x i bild i hejdå-bilden (den ligger i floden, som är i bakgrunden)
const FLOD_X: f64 = 400.;
/// långt bort på stranden: fil, x, höjd (m)
const TRAD: (&str, f64) = ("flod-trad.png", 1606. / 1232.);
const BUSKE: (&str, f64) = ("flod-buske.png", 1050. / 747.);
const VASS: (&str, f64) = ("flod-vass.png", 704. / 1193.);
const TUVA: (&str, f64) = ("flod-vassliten.png", 170. / 288.);
const STEN: (&str, f64) = ("flod-sten.png", 500. / 150.);
const LERA: (&str, f64) = ("flod-lerpol.png", 760. / 270.);
const LANGT: [((&str, f64), f64, f64); 4] = [(TRAD, -0.55, 0.5), (BUSKE, 0.35, 0.17), (TRAD, 1.75, 0.52), (BUSKE, 3.8, 0.18)];

fn buss_x(t: f64) -> f64 {
    let d = T_STOPP - T_BROMS; let u = ((t - T_BROMS) / d).clamp(0., 1.);
    FART * (t.min(T_BROMS) + d * (u - u.powi(3) + 0.5 * u.powi(4)))
}
fn fart(t: f64) -> f64 { 1. - mjuk((t - T_BROMS) / (T_STOPP - T_BROMS)) }
fn kam_x(t: f64) -> f64 { buss_x(t) + FORE[0] + (FORE[1] - FORE[0]) * mjuk((t - T_BROMS + 0.6) / (T_STOPP - T_BROMS + 0.6)) }
/// bakgrundens fas: skarven långt från bildens mitt när bussen stannat (Sanna 24/12)
const SKARV: f64 = BG_FAS * 1920. / 1640.;
fn hel_x(f: f64) -> f64 { buss_x(SLUT) + (960. - HEL_X) * HEL_D as f64 / f }
/// gul kritkontur på ordet (som slut_isen.rs). s: skalan
fn gul(i: usize, t: f64, s: f64) -> [f64; 2] { [1.5 * (t - ORD[i] + 0.25), 12. / s] }

pub struct SlutFloden { ute: VagenIn, djur: [StoppFilm; 4], x: [f64; 7] }

impl SlutFloden {
    pub fn new() -> Self {
        let ute = VagenIn::new(SAVANNEN);   // bara bussen och kameran används
        let f = ute.f as f64;
        let x = std::array::from_fn(|i| kam_x(ORD[i]) + (ORD_X - 960.) * (K0[2] - Z) as f64 / f);
        let ny = |djur, s| StoppFilm::new(Stopp { djur, ..s }, None);
        SlutFloden { x, djur: [ny("strutsliten", STRUTSEN), ny("noshorningliten", NOSHORNINGEN), ny("krokodilliten", KROKODILEN), ny("flodhastliten", FLODHASTEN)], ute }
    }
    fn kamera(&self, t: f64) -> Vec3 {
        let xb = buss_x(t) as f32;
        if (K_NARA..K_HEL).contains(&t) { vec3(xb - 0.045, 0.165, 0.33) }
        else if (K_HEL..K_NALLE).contains(&t) { vec3(hel_x(self.ute.f as f64) as f32, 0.22, HEL_D) }
        else if t >= K_NALLE { vec3(xb + K1[0] - 0.012, K1[1], 0.215) }
        else { vec3(kam_x(t) as f32, K0[1], K0[2]) }
    }
    /// foten på marken i bild och px per meter där
    fn plats(&self, k: Vec3, x: f64, z: f32) -> (f64, f64, f64) { let p = self.ute.px(k, vec3(x as f32, 0., z)); (p[0], p[1], self.ute.f as f64 / (k.z - z) as f64) }
    /// bakgrundens skala och hur mycket den flyttas i höjd när kameran går
    fn bg(&self, k: Vec3) -> (f64, f64) { let (d0, d) = (K0[2] + 14., k.z + 14.); ((d0 / d).max(1.) as f64, (self.ute.f * (k.y - K0[1]) / d) as f64) }
    /// strandkanten i bild
    fn strand(&self, k: Vec3) -> f64 { let (s, dy) = self.bg(k); 540. + dy + (STRAND - 540.) * s }
    /// samma flod som i fönstret; sanden under är samma bild speglad. Skarven ligger aldrig mitt i bilden när bussen står still (testet)
    fn bakgrund<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (s, dy) = self.bg(k);
        let b = 1920.; let bx = (kam_x(t) * 300. + SKARV).rem_euclid(2. * b);
        let plattor: Vec<Svgr<'a>> = ctx.get_image("floden-himmel.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx;
            let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
            fframes::svgr!(<g transform={format!("translate({x:.1} 0) scale({sx} 1)")}><image transform="translate(0 2033) scale(1 -1)" href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" />
                <image y="-165" href={im.href()} width={b + 5.} height="1100" preserveAspectRatio="none" /></g>) }).collect()).unwrap_or_default();
        // moln och vågor: flodens gemensamma (floden.rs), i bakgrundsbildens px
        // tre näckrosor långt ut på vattnet (bara dekor, som längs vägen): de följer bakgrunden
        let bxi = bx * 1640. / b;
        let rosor: Vec<Svgr<'a>> = ctx.get_image("flod-nackros.png").map(|im| [(800., 626., 50.), (1880., 644., 56.), (3030., 616., 46.)].iter().map(|&(x, y, h): &(f64, f64, f64)|
            fframes::svgr!(<image x={(x - bxi).rem_euclid(3280.) - 200.} y={y - h} href={im.href()} width={h * 200. / 119.} height={h} />)).collect()).unwrap_or_default();
        let liv = fframes::svgr!(<g transform="translate(0 -165) scale(1.170732 1.191766)">{liv_bak(t, bxi, ctx)}{rosor}</g>);
        fframes::svgr!(<g transform={format!("translate(960 {:.2}) scale({s:.5}) translate(-960 -540)", 540. + dy)}>{plattor}{liv}</g>)
    }
    /// en bild med foten i (sx, sy); sp: spegelvänd, vrid: grader kring foten
    #[allow(clippy::too_many_arguments)]
    fn bild<'a>(&self, (fil, bh): (&str, f64), sx: f64, sy: f64, hp: f64, skala: f64, sp: bool, vrid: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let w = hp * bh;
        if sx + w < -100. || sx - w > 2020. { return Svgr::empty(); }
        ctx.get_image(fil).map(|im| fframes::svgr!(<image transform={format!("translate({sx:.1} {sy:.1}) skewX({vrid:.2}) scale({:.4} {skala:.4})", if sp { -skala } else { skala })} href={im.href()} x={-w / 2.} y={-hp} width={w} height={hp} preserveAspectRatio="none" />)).into()
    }
    /// bilden med gul kritkontur på sitt ord i återblicken
    #[allow(clippy::too_many_arguments)]
    fn bild_ord<'a>(&self, i: usize, t: f64, fil: (&str, f64), sx: f64, sy: f64, hp: f64, vrid: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let [u, r] = gul(i, t, 1.); let w = hp * fil.1;
        let b = || self.bild(fil, sx, sy, hp, 1. + 0.05 * bump(t, ORD[i] - 0.25, 0.45), false, vrid, ctx);
        let kontur = if u > 0. && t < K_NARA { gulkrita::kontur(&format!("ord{i}"), vec![b()], u, r, [sx, sy - hp / 2.], [sx - w / 2. - 20., sy - hp - 20., w + 40., hp + 40.]) } else { Svgr::empty() };
        fframes::svgr!(<g>{kontur}{b()}</g>)
    }
    /// en sak på marken med sin skugga; v: hur mycket den vajar i vinden (grader)
    #[allow(clippy::too_many_arguments)]
    fn sak<'a>(&self, t: f64, k: Vec3, fil: (&str, f64), x: f64, z: f32, h: f64, v: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (sx, sy, m) = self.plats(k, x, z);
        fframes::svgr!(<g>{skugga(sx, sy, liv(fil.0).1 * h * m * fil.1)}{self.bild(fil, sx, sy + 0.02 * h * m, h * m, 1., false, v * vind(t, 3. * x), ctx)}</g>)
    }
    /// djuret med fotpunkten på (x, y) i bild. vand: tittar åt andra hållet (bara i hejdå-bilden, mot bussen)
    #[allow(clippy::too_many_arguments)]
    fn djuret<'a>(&self, i: usize, t: f64, x: f64, y: f64, m: f64, ligg: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let (st, f, hel) = (&self.djur[i].stopp, i as f64 * 0.7, t >= T_STOPP);
        let s = m * HOJD[i] / st.rigg_h;
        // ett svar på ordet och ett på "Hej då, floden!", djuren lite efter varandra
        let nick = [ORD[i] + 0.1, T_NICK + 0.12 * i as f64].iter().map(|&a| bump(t, a, 0.8)).fold(0., f64::max);
        let skala = 1. + if hel { 0. } else { 0.06 * bump(t, ORD[i] - 0.25, 0.45) };
        let ora = if i == 0 { 0. } else { 4. * (2.1 * t + f).sin() };
        let p = Pose { huvud: 1.2 * (TAU * t / 2.8 + f).sin() + if i == 2 { 3. } else { -8. } * nick, ora: [ora, -ora], svans: if i == 2 { 0. } else { 6. * (TAU * t / 2.4 + f).sin() }, ligg, ..Default::default() };
        let blinkar = [2.6 + f, 7.3 + f, 12.9 + f, T_STOPP + 1.4 + f, K_HEL + 0.6 + 0.3 * f, K_HEL + 3. + 0.2 * f];
        let gul = if hel { [-1., 12.] } else { gul(i, t, s) };
        let andas = 0.01 * (TAU * t / 2.6 + f).sin();
        let tr = format!("translate({x:.1} {y:.1}) scale({:.4} {:.4}) translate({} {})", s * skala, s * skala * (1. + andas), -st.fot[0], -st.fot[1]);
        let sk = if i < 3 { skugga(x, y, SKUGGA[i] * HOJD[i] * m) } else { Svgr::empty() };   // flodhästen är i vattnet
        fframes::svgr!(<g>{sk}<g transform={tr}>{self.djur[i].fl_fri(Lage2 { bl: 1. - blink(t, &blinkar), gul }, &p, ctx)}</g></g>)
    }
    /// flodhästen i floden: klippt vid en vågig vattenlinje, med ringar
    fn i_floden<'a>(&self, t: f64, k: Vec3, x: f64, m: f64, [linje_y, ut]: [f64; 2], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        if !(-450. ..2370.).contains(&x) { return Svgr::empty(); }
        let y0 = self.strand(k) - ut; let s = m * HOJD[3] / FLODHASTEN.rigg_h; let b = 1000. * s;
        let linje: String = (0..=40).map(|i| { let xx = x - b + b * i as f64 / 20.; format!("{}{xx:.1} {:.1}", if i == 0 { "M" } else { " L" }, y0 + 2.2 * (xx / 58. + 1.6 * t).sin() + 1.2 * (xx / 25. - 1.1 * t).sin()) }).collect();
        let r: Vec<Svgr<'a>> = (0..3).map(|j| { let u = (t / 3.4 + j as f64 / 3.).fract(); let rx = 620. * s * (0.85 + 0.35 * u); fframes::svgr!(<ellipse cx={x} cy={y0 + 4.} rx={rx} ry={rx * 0.05} fill="none" stroke="#DDE8C6" stroke-width="3" opacity={0.6 * (PI * u).sin()} />) }).collect();
        fframes::svgr!(<g><clipPath id="ytan-slut"><path d={format!("{linje} L{:.1} -900 L{:.1} -900 Z", x + b, x - b)} /></clipPath>{r}
            <g clip-path="url(#ytan-slut)">{self.djuret(3, t, x, y0 + (FLODHASTEN.fot[1] - linje_y) * s + 2.5 * (TAU * t / 3.4).sin(), m, 0., ctx)}</g></g>)
    }
    /// återblickens djur och saker, i ordningen de passerar
    fn vagen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let p = |i: usize| self.plats(k, self.x[i], Z);
        let djur: Vec<Svgr<'a>> = (0..3).map(|i| { let (x, y, m) = p(i); self.djuret(i, t, x, y, m, if i == 2 { 1. } else { 0. }, ctx) }).collect();
        let lera = { let (x, y, m) = p(4); self.bild_ord(4, t, LERA, x, y + 0.01 * m, 0.13 * m, 0., ctx) };
        let vass = { let (x, y, m) = p(5); let u = t - ORD[5]; let v = 1.5 * vind(t, 0.) + if u > 0. { 5. * (-0.9 * u).exp() * (TAU * u / 1.3).sin() } else { 0. };
            fframes::svgr!(<g>{skugga(x, y, 0.1 * m)}{self.bild_ord(5, t, VASS, x, y, 0.42 * m, v, ctx)}</g>) };
        // motorbåten på floden, med bussen (sakta framåt), så att den hinner ses klart på sitt ord
        let bat = { let (x, _, m) = p(6); let (x, y, w) = (x + 26. * (t - ORD[6]), self.strand(k) - 34., 0.34 * m); let [u, r] = gul(6, t, 1.);
            if t >= K_NARA || !(-w..1920. + w).contains(&x) { Svgr::empty() } else {
            let kontur = if u > 0. && t < K_NARA { gulkrita::kontur("ord6", vec![motorbat(t, x, y, w, 0., "bat-gul", ctx)], u, r, [x, y - 0.1 * w], [x - 0.6 * w, y - 0.4 * w, 1.2 * w, 0.6 * w]) } else { Svgr::empty() };
            fframes::svgr!(<g>{kontur}{motorbat(t, x, y, w, 1., "bat-ord", ctx)}</g>) } };
        fframes::svgr!(<g>{bat}{self.i_floden(t, k, p(3).0, p(3).2, LINJE_VAG, ctx)}{djur}{lera}{vass}</g>)
    }
    /// vid den höga vassen: strutsen på stranden redan när bussen stannar, i hejdå-bilden också noshörningen (får inte plats hel innan), krokodilen i strandkanten och flodhästen i floden
    fn vassen<'a>(&self, t: f64, k: Vec3, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let xb = buss_x(SLUT);
        if self.plats(k, xb + VASS_X[2].0, Z).0 > 2300. { return Svgr::empty(); }
        let ny: Vec<Svgr<'a>> = VASS_X.iter().enumerate().map(|(i, &(x, h, v))| { let (sx, sy, m) = self.plats(k, xb + x, Z - 0.06); fframes::svgr!(<g>{skugga(sx, sy, 0.1 * m)}{self.bild(VASS, sx, sy, h * m, 1., v, 1.5 * vind(t, 1.7 * i as f64), ctx)}</g>) }).collect();
        let st = |i: usize, ligg: f64| { let (x, y, m) = self.plats(k, xb + VID[i], if i == 2 { 0.1 } else { Z }); self.djuret(i, t, x, y, m, ligg, ctx) };
        let samlade = if t >= K_HEL { let (_, _, m) = self.plats(k, xb, Z); fframes::svgr!(<g>{self.i_floden(t, k, FLOD_X, m, LINJE_HEL, ctx)}{st(2, 1.)}</g>) } else { Svgr::empty() };
        fframes::svgr!(<g>{samlade}{ny}{if t >= K_HEL { st(1, 0.) } else { Svgr::empty() }}{st(0, 0.)}</g>)
    }
    fn nallen(&self, t: f64) -> Ute { Ute { glad: 0.6, vrid: if t >= K_NARA { -18. } else { 10. }, ..Default::default() } }
    /// tiderna till nallen (lagg-pa-flod.py) och ljudet (ljud/bygg-flod.py)
    pub fn skriv(&self, mapp: &str) {
        let par = [("stopp", T_STOPP), ("broms", T_BROMS), ("framme", T_FRAMME), ("tack", T_TACK), ("tut", T_TUT), ("nara", K_NARA), ("fin", T_FIN), ("brum", T_BRUM), ("da", T_DA), ("hel", K_HEL), ("plats", T_PLATS), ("nick", T_NICK), ("nalle", K_NALLE), ("hejda", T_HEJDA), ("iris", T_IRIS), ("slut", SLUT), ("sett", 0.6), ("sett_l", VI_HAR_SETT), ("ord_l", ORDEN[6])];
        let tid = par.iter().map(|(n, v)| format!("\"{n}\":{v:.3}")).collect::<Vec<_>>().join(",");
        std::fs::write(format!("{mapp}/slut-floden.json"), format!("{{{tid},\"ord\":{ORD:?}}}\n")).expect("slut-floden.json");
    }
}

impl Video for SlutFloden {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(SLUT as f32) }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let k = self.kamera(t);
        let xb = buss_x(t);
        let nos = -0.045 * bump(t, T_STOPP - 0.5, 0.6) + 0.02 * bump(t, T_STOPP + 0.05, 0.5) + 0.03 * bump(t, T_TUT, 0.36);
        let hopp = 0.0022 * fart(t) * (PI * 2.2 * t).sin().powi(2) + 0.008 * bump(t, T_TUT, 0.36);
        let buss = self.ute.rita_buss(k, t, Bussen { x: xb as f32, hopp: hopp as f32, nos: nos as f32, rull: xb as f32 }, self.nallen(t), ctx);
        let langt: Vec<Svgr<'a>> = LANGT.iter().map(|&(f, x, hh)| self.sak(t, k, f, x, Z_LANGT, hh, liv(f.0).0, ctx)).collect();
        // låga vasstuvor framför bussen, glest
        let steg = 0.74; let halv = 1200. * (k.z - 0.2) as f64 / self.ute.f as f64;
        let nara: Vec<Svgr<'a>> = (((k.x as f64 - halv) / steg).floor() as i64..=((k.x as f64 + halv) / steg).ceil() as i64).map(|j| { let j = j as f64; let x = (j + 0.5 * sl(j * 3. + 1.)) * steg;
            let sten = if j.rem_euclid(3.) == 0. { self.sak(t, k, STEN, x + 0.055, 0.19, 0.016, 0., ctx) } else { Svgr::empty() };   // en liten grupp: tuvan med två stenar
            fframes::svgr!(<g>{sten}{self.sak(t, k, TUVA, x, 0.2, 0.04 + 0.014 * sl(j * 5. + 2.), 3., ctx)}</g>) }).collect();
        let c = self.ute.nalle_px(k, xb as f32);
        let iris = kritiris(t, T_IRIS - 2.0, [c[0] + 40., c[1] - 130.]);
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {self.ute.defs(t)}
            <defs>{tona_in()}
                <filter id="boil-slut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" />
                    <feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </defs>
            <rect width="1920" height="1080" fill="#F6EFE4" />
            {self.bakgrund(t, k, ctx)}
            <g filter="url(#boil-slut)">{langt}{if t < K_HEL { self.vagen(t, k, ctx) } else { Svgr::empty() }}{self.vassen(t, k, ctx)}</g>
            {buss}
            <g filter="url(#boil-slut)">{nara}</g>
            {iris}
        </svg>)
    }
}
