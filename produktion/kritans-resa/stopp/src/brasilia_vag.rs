//! 131 Bussen till Brasilia, skarvarna (som stockholm_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan bron och kapybaran ligger fikapausen
//! (../../nalle-flow/fika, PLATS=brasilia). Vägen in: STOPP=vagen-in-brasilia, GLID=1. Katedralens och brons klipp utifrån ritas här, med bussen ur vägen in.
use crate::{brasilia::*, brasilia_matt::*, mjuk, paris::defs, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};
use std::f64::consts::TAU;

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [82.16666666666667, 793.4999962962927];
pub(crate) const DJUREN: [Djur; 4] = [Djur::Tukan, Djur::Katedral, Djur::Bro, Djur::Kapybara];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(TUKANEN, None);
    let b = StoppFilm::new(KATEDRALEN, Some(&a));
    let c = StoppFilm::new(BRON, Some(&b));
    let d = StoppFilm::efter(KAPYBARAN, Some(&c), FIKA);
    [a, b, c, d]
}

// ---- klippen utifrån (m): bussen är 0,38 lång och står i z 0 på vägen, katedralen och bron en bit bakom ----
/// kameran och horisonten (px) i de två klippen: katedralen, bron
const KAM: [[f32; 3]; 2] = [[0.10, 0.60, 3.3], [0.05, 0.74, 4.4]];
const HOR: [f64; 2] = [650., 520.];
/// katedralens fot (px från bildens överkant), höjd och mitt; brons vattenlinje, bågarnas bredd och avstånd, den första bågens mitt
const KAT: [f64; 3] = [846., 690., 1010.];
const BRO: [f64; 4] = [716., 452., 460., 470.];
/// bussens mitt i klippet: vid katedralen står den, vid bron rullar den in och stannar på 3 s
fn buss_x(n: usize, u: f64) -> f64 { if n == 0 { -0.62 } else { let k = 1. - (u / 3.).clamp(0., 1.); -0.12 - 0.42 * k * k } }

/// ett av stoppen med sina grannar
pub struct Brasilia { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Brasilia {
    pub fn new(i: usize) -> Self {
        let p = Brasilia { f: stoppen(), i, ute: (i == 1 || i == 2).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let Ok(fil) = std::env::var("KAMERA") { p.skriv(&fil); }
        p
    }
    /// till nalle-flow/lagg-pa-brasilia.py och ljudet: nallens läge i bussfönstret i klippen utifrån, klippen utan nalle, och stoppens egna tider
    fn skriv(&self, fil: &str) {
        let tt = &self.f[self.i].t; let namn = self.f[self.i].stopp.djur;
        if let Some(u) = &self.ute {
            let n = self.i - 1; let f = u.f as f64; let k = Vec3::from_array(KAM[n]); let borjan = self.borjan();
            let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(DJUREN[self.i], tt, t) { return format!("{t:.4} -9000 -9000 10 0"); }
                let q = u.nalle_px(k, buss_x(n, t - borjan) as f32); format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1], f / (k.z as f64 - 0.02) * u.nalle_h as f64) }).collect();
            std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        }
        let tider: Vec<(&str, f64)> = match DJUREN[self.i] {
            Djur::Tukan => vec![("frukt", tt.handl + FRUKT[1]), ("nere", tt.handl + FRUKT[4])],
            Djur::Katedral => { let g = [0.56, 0.7, 0.86].map(|k| tt.m_harm + k * crate::brasilia_rader::R15 - 0.12); vec![("u1", tt.handl), ("u2", tt.k2), ("sol", tt.k2 + 0.1), ("bla", g[0]), ("gron", g[1]), ("vit", g[2])] }
            Djur::Bro => vec![("tredje", tt.handl + TREDJE), ("u1", tt.k2), ("u2", tt.k3), ("rull0", tt.rull[0]), ("rull1", tt.rull[1])],
            Djur::Kapybara => { let k = kapybaran(tt); vec![("f1", k.f1[0]), ("landar1", k.f1[1]), ("flytt", k.flytt), ("f2", k.f2[0]), ("landar2", k.f2[1]), ("huvud", k.f2[2]), ("m43", k.m43), ("gasp0", k.gasp[0]), ("gasp1", k.gasp[1]), ("k44", k.k44), ("m44", k.m44), ("k45", k.k45), ("m45", k.m45)] }
        };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), tider.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("stoppets tider");
        if self.i == 3 {
            let rader: Vec<String> = DJUREN.iter().zip(&self.f).filter_map(|(&d, f)| { let i: Vec<f64> = (0..(f.t.slut * 30.) as usize).map(|j| j as f64 / 30.).filter(|&t| utan_nalle(d, &f.t, t)).collect(); Some(format!("{} {:.4} {:.4}", f.stopp.djur, i.first()?, i.last()? + 1. / 30.)) }).collect();
            std::fs::write(format!("{fil}-brasilia-utan.txt"), rader.join("\n") + "\n").expect("klippen utan nalle");
        }
    }
    /// när klippet utifrån börjar
    fn borjan(&self) -> f64 { let tt = &self.f[self.i].t; if self.i == 1 { tt.handl } else { tt.k2 } }
    fn utsidan<'a>(&'a self, n: usize, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let u = self.ute.as_ref().unwrap(); let k = Vec3::from_array(KAM[n]); let m = u.f as f64 / k.z as f64; let v = t - self.borjan(); let mark = 540. + k.y as f64 * m;   // hjulen mot vägen
        let x = buss_x(n, v); let fro = (t * 6.).floor() as i64 % 97 + 1;
        let i = |b: crate::paris_matt::Bild, x: f64, y: f64, h: f64, vand: bool| stall(t, b, x, y, h, vand, ctx);
        let vag = fframes::svgr!(<g><rect x="-20" y={mark - 40.} width="1960" height="72" fill="#D9CBB9" /><rect x="-20" y={mark - 40.} width="1960" height="7" fill="#EFE4D3" /><rect x="-20" y={mark + 32.} width="1960" height="10" fill="#A9502F" opacity="0.35" /></g>);
        let varlden = if n == 0 {
            fframes::svgr!(<g>{moln_ute(t, &[(330., 300., 150., MOLN2), (1640., 215., 120., MOLN3), (1080., 110., 60., MOLN2)], ctx)}{i(SAVTRAD, 300., 752., 190., false)}{i(SAVTRAD, 1690., 760., 215., true)}
                {crate::paris::skugga(KAT[2], KAT[0] - 3., 0.42 * KAT[1] * KATEDRAL.1, 1.)}{katedral("kat-ute", KAT[2], KAT[0], KAT[1], [0.; 3], false, ctx)}{vag}</g>)
        } else {
            fframes::svgr!(<g>{moln_ute(t, &[(420., 250., 130., MOLN1), (1400., 190., 105., MOLN3)], ctx)}{sjo_ute(t, HOR[1], mark - 74.)}{spegel(BRO[0], bron("bro-s", BRO[3], BRO[0], BRO[1], BRO[2], false, ctx))}{bron("bro-ute", BRO[3], BRO[0], BRO[1], BRO[2], false, ctx)}{vag}{i(PALM, 1870., mark - 30., 520., false)}{i(PALM2, 1750., mark - 34., 330., true)}</g>)
        };
        let buss = u.rita_buss(k, t, Bussen { x: x as f32, hopp: 0., nos: 0., rull: (x + 1.) as f32 }, Ute::default(), ctx);
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {himmel_jord(HOR[n], 380. + 420. * n as f64, ctx)}
            <g filter="url(#boil-ut)">{varlden}</g>
            {buss}
        </svg>)
    }
}
/// himlen och den röda jorden ur bakgrunden, med horisonten på y (bildens px)
pub fn himmel_jord<'a>(y: f64, dx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let andel = HORISONT / 923.; let h = (y / andel).max((1086. - y) / (1. - andel)); let b = h * 1640. / 923.; let y0 = y - h * andel; let bx = dx.rem_euclid(2. * b);
    let v: Vec<Svgr<'a>> = ctx.get_image("brasilia.jpg").map(|im| (0..4).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} {y0:.1}) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    fframes::svgr!(<g>{v}</g>)
}
/// vita moln (mitten, foten, höjden) som driver sakta
pub fn moln_ute<'a>(t: f64, m: &[(f64, f64, f64, crate::paris_matt::Bild)], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { let v: Vec<Svgr<'a>> = m.iter().map(|&(x, y, h, b)| bild(b, x - 5. * t.rem_euclid(60.), y, h, false, ctx)).collect(); fframes::svgr!(<g>{v}</g>) }
/// sjön utifrån, från horisonten ner till strandkanten, med en smal sandstrand
pub fn sjo_ute<'a>(t: f64, hor: f64, kant: f64) -> Svgr<'a> {
    let d = |dy: f64| { let mut d = format!("M-20 {:.1} L-20 {:.1}", hor + 8., kant + dy); for i in 0..=30 { let x = -20. + 66. * i as f64; d += &format!(" L{x:.0} {:.1}", kant + dy + 4. * (x / 230.).sin() + 2.5 * (x / 97.).sin()); } d + &format!(" L1960 {:.1} Z", hor + 8.) };
    let v: Vec<Svgr<'a>> = (0..22).map(|i| { let f = i as f64; let u = (f * 0.618).fract(); let y = hor + 26. + (kant - hor - 40.) * u; let k = 0.5 + 0.9 * u; let x = (f * 733. + 12. * (TAU * t / 5. + f).sin()).rem_euclid(2100.) - 100.; let w = 76. * k;
        fframes::svgr!(<path d={format!("M{x:.1} {y:.1} q{:.1} {:.1} {:.1} 0 q{:.1} {:.1} {:.1} 0", 0.25 * w, -6. * k, 0.5 * w, 0.25 * w, 5. * k, 0.5 * w)} stroke="#E8F7FB" stroke-width={4.5 * k} stroke-linecap="round" fill="none" opacity={(0.28 + 0.2 * (TAU * t / 3.6 + 1.7 * f).sin()).max(0.05)} />) }).collect();
    fframes::svgr!(<g><linearGradient id="lsjou" gradientUnits="userSpaceOnUse" x1="0" y1={hor} x2="0" y2={kant}><stop offset="0" stop-color="#A9DBEF" /><stop offset="0.4" stop-color="#74C0E4" /><stop offset="1" stop-color="#4FA8D8" /></linearGradient><path d={d(20.)} fill="#F0D9AE" /><path d={d(8.)} fill="#E2C592" opacity="0.7" /><path d={d(0.)} fill="url(#lsjou)" />{v}</g>)
}
impl Video for Brasilia {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if self.ute.is_some() && utifran(DJUREN[i], &self.f[i].t, t) { return self.utsidan(i - 1, t, ctx); }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: husen, träden, kiosken och molnen ligger i landet (`land`), och buskarna är fönstrets egna (`ute_saker`). Inga djur, inga vita spetsar och ingen sjö
const UTE: Lager = Lager { bakgrund: "brasilia.jpg", saker: &[], tuvor: &[], tuvfarg: ["#9FB58A", "#9FB58A"] };
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in: utsidans klocka + 6,6 (som berlin_vag.rs)
const UTE_KLOCKA: f64 = 6.6;
/// provets klocka när vägen in slutar och tukanens stopp börjar
const KLIPP: f64 = 21.2;
/// samma saker som i fönstret (`vagen(Tukan)`), räknade baklänges till den plats de har när glidet genom bussen börjar, som `ute_saker` i berlin_vag.rs. Då byts inget i skarven (Sanna 28/12)
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(TUKANEN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Tukan).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// vinden på sakernas klocka, som i berlin_vag.rs: utsidans tid är delens egen, fönstrets är provets
fn vag_sak<'a>(t: f64, b: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { liv_sak(if t < 13. { t + UTE_KLOCKA } else { t } - KLIPP, b, l, ctx) }
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 2.8;
pub struct VagenInBrasilia(VagenIn);
/// som paris_vag.rs: husen står längre bak i helbilden utifrån, och glider ner på plats medan kameran går in mot fönstret (provets klocka).
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i berlin_vag.rs. Molnen, vinden och kafékvinnan går på tukanens klocka, så att de inte hoppar i klippet dit
const BX_UTE: f64 = BG_FAS + 540.;
fn land_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let upp = 50. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return land(t - KLIPP, bx, upp, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{land(t - KLIPP, BX_UTE, upp, ctx)}</g>)
}
impl VagenInBrasilia {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((land_ute, vag_sak)), ..BRASILIA }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = StoppFilm::new(TUKANEN, None).br_vag(Djur::Tukan);   // samma saker vid vägen före och efter klippet till tukanens stopp
        v.vila = VILA;
        VagenInBrasilia(v)
    }
}
impl Video for VagenInBrasilia {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
