//! 138 Bussen till Australien, skarvarna (som polen_vag.rs): stoppen på samma sträcka och klocka. Mellan näbbdjuret och kängurun ligger fikapausen.
//! Sjön utifrån (stopp 2) har stilla kamera, och landskapet är fönstrets. Vägen in: STOPP=vagen-in-australien, GLID=1. Fikapausen: ../../nalle-flow/fika, PLATS=australien. Slutet: slut_australien.rs.
use crate::{australien::*, australien_matt::*, mjuk, paris::{defs, stall, vind}, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [87.9, 794.5];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(KOALAN, None);
    let b = StoppFilm::new(SJON, Some(&a));
    let c = StoppFilm::new(NABBDJURET, Some(&b));
    let d = StoppFilm::efter(KANGURUN, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran utifrån (m), och var bussen står (m)
const KAM: [f32; 3] = [0.0, 0.46, 2.2]; const BUSSEN_X: f32 = 0.22;

pub struct Australien { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Australien {
    pub fn new(i: usize) -> Self {
        let p = Australien { f: stoppen(), i, ute: (i == 1).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (Some(u), Ok(fil)) = (&p.ute, std::env::var("KAMERA")) {
            // nallens läge i bussfönstret utifrån, och tiderna till ljudet
            let tt = &p.f[1].t; let k = Vec3::from_array(KAM); let q = u.nalle_px(k, BUSSEN_X); let h = u.f as f64 / (k.z as f64 - 0.02) * u.nalle_h as f64;
            let rader: String = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if utifran(tt, t) { format!("{t:.4} {:.2} {:.2} {h:.3} 0\n", q[0], q[1]) } else { format!("{t:.4} -9000 -9000 10 0\n") } }).collect();
            std::fs::write(format!("{fil}-sjo-lage.txt"), rader).expect("läget utifrån");
            let m = sjon(tt.namn); std::fs::write(format!("{fil}-sjo-ute.txt"), format!("m14 {:.3}\nut {:.3}\nm15 {:.3}\ninn {:.3}\n", m.m14, m.ut, m.m15, m.inn)).expect("tiderna utifrån");
        }
        p
    }
    /// precis det som syns i fönstret, utan fönstret, som polen_vag::utsidan. Bara bussen kommer till
    fn utsidan<'a>(&'a self, u: &'a VagenIn, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let g = &self.f[1]; let s = g.s(t); let (land, fas) = landet(Djur::Sjo); let bx = s * 0.15 + fas; let i0 = (bx / 1640.).floor() as i64;
        let him: Vec<Svgr<'a>> = ctx.get_image(land.bakgrund).map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
        let ruta = "translate(36 30) scale(1.1268)"; let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            <g transform={ruta}>{him}</g><g filter="url(#boil-ut)"><g transform={ruta}><g transform="translate(0 -40)">{skogen(t, bx, ctx)}</g>{g.au_landskap(Djur::Sjo, t, s, ctx)}</g></g>
            {u.rita_buss(Vec3::from_array(KAM), t, Bussen { x: BUSSEN_X, hopp: 0., nos: 0., rull: 0. }, Ute::default(), ctx)}
        </svg>)
    }
}
impl Video for Australien {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i); let f = &self.f;
        if let Some(u) = &self.ute { if utifran(&f[1].t, t) { return self.utsidan(u, t, ctx); } }
        // skogen, sjön och bäcken är samma landskap. Kängurun kommer efter fikapausen, i ett eget
        let fore: Vec<_> = if i == 1 || i == 2 { vec![(&f[i - 1], f[i - 1].slut() + t)] } else { vec![] };
        let efter: Vec<_> = if i < 2 { vec![(&f[i + 1], t - f[i].slut())] } else { vec![] };
        f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: vägen går genom ljus eukalyptusskog, med samma träd och buskar som i fönstret (`ute_saker`). Inga djur, ingen kiosk, inget rosa
const UTE: Lager = Lager { bakgrund: "australien-skog.jpg", saker: &[], tuvor: &[], tuvfarg: ["#B9CC98", "#B9CC98"] };
/// som i helsingfors_vag.rs: träden utifrån är fönstrets (`vagen(Koala)`), räknade baklänges till den plats de har när glidet genom bussen börjar. Då står de på marken och inget dyker upp i skarven
/// (Sanna 1/1: "some trees are floating"; förut hade utsidan en egen lista)
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + 6.6); let x0 = StoppFilm::new(KOALAN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Koala).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i polen_vag.rs
const BX_UTE: f64 = 450. + 540.;
/// så länge väntar åkningen in på rad 01b
pub const VILA: f64 = 3.9;   // rad 01b är 3,97 s, den längsta i serien
pub struct VagenInAustralien(VagenIn);
fn skogen_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if bx != 0. { return skogen(t, bx, ctx); } fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{skogen(t, BX_UTE, ctx)}</g>) }
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i polen_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder koalans hela landskap. Träden utifrån vajar medan bussen står och Malin pratar (annars står bilden still i 3,4 s), och lugnar sig innan kameran går in
const LANDSKAPET: &str = "landskapet";
fn koalans<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { let v = if sak.0.contains("eukalyptus") { 0.9 * vind(t, 0.02 * l[0]) * (1. - mjuk((t - 7.) / 2.)) } else { 0. }; return stall(t, sak, l[0], l[1], l[2], false, v, ctx); } let f = StoppFilm::new(KOALAN, None); f.au_landskap(Djur::Koala, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInAustralien {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE }); let (land, fas) = landet(Djur::Koala);
        v.prov.land = kresa_savann::Land { liv: Some((skogen_ute, koalans)), ..land }; v.prov.bg_fas = fas;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(KOALAN, None).lag_x, 0., 0.)];   // hela landskapet före klippet, så att inget dyker upp i skarven
        v.vila = VILA;
        VagenInAustralien(v)
    }
}
impl Video for VagenInAustralien {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
