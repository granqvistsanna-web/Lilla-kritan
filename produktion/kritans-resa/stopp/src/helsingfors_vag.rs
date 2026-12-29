//! 137 Bussen till Helsingfors, skarvarna (som kapstaden_vag.rs): de fyra stoppen på samma sträcka och klocka. Mellan uttern och fartyget ligger fikapausen
//! (../../nalle-flow/fika, PLATS=helsingfors). Vägen in: STOPP=vagen-in-helsingfors, GLID=1. Kyrkan och fartyget har varsitt rakt klipp utifrån, med stilla kamera.
use crate::{bump, helsingfors::*, helsingfors_matt::*, kopenhamn::{bild, krus}, mjuk, paris::{defs, skugga, stall}, tona_in, StoppFilm, HEIGHT, WIDTH};
use fframes::three_d::*;
use fframes::{AudioMap, Duration, FFramesContext, Frame, Svgr, Video};
use kresa_savann::Ute;
use kresa_utsidan::{Lage as Bussen, Lager, Sak, VagenIn, K0, K1, SAVANNEN};
use std::f64::consts::TAU;

/// fikapausens längd (s) och bussens sträcka i den (fönstrets px): fikan kontrollerar att de stämmer
pub const FIKA: [f64; 2] = [80.8, 800.4999925925895];

pub fn stoppen() -> [StoppFilm; 4] {
    let a = StoppFilm::new(DOPPINGEN, None);
    let b = StoppFilm::new(KYRKAN, Some(&a));
    let c = StoppFilm::new(UTTERN, Some(&b));
    let d = StoppFilm::efter(BATEN, Some(&c), FIKA);
    [a, b, c, d]
}

/// kameran per klipp (m): kyrkan på trappan, hela fartyget. Bussen står på x = BUSS[n]
const KAM: [[f32; 3]; 2] = [[0.0, 0.42, 3.7], [0.0, 0.90, 4.6]];
const BUSS: [f64; 2] = [-0.52, 0.52];
/// kameran vid t. Fartyget: samma landskap på samma plats som i fönstret i klippet, sedan åker kameran i sidled (Sanna 28/12: "polish transition"). Husen ligger 0,55 m bakom bussen
fn kam(n: usize, t: f64, tt: &crate::Tider, f: f64) -> Vec3 { let k = Vec3::from_array(KAM[n]); if n == 0 { return k; } vec3((ute_glid(&tutar(tt.namn), t) * RUTA_S * (k.z as f64 + 0.55) / f) as f32, k.y, k.z) }
const RUTA_S: f64 = 1848. / 1640.;
/// bussens lilla skutt när den svarar (m)
fn skutt(t: f64, tt: &crate::Tider) -> f64 { 0.012 * bump(t, tutar(tt.namn).svar, 0.36) }

/// himlen och havet ur bakgrunden med horisonten på y (bildens px), låga öar i dis och lugna krusningar
pub fn himmel_hav<'a>(t: f64, y: f64, dx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let andel = HORISONT / 923.; let h = (y / andel).max((1090. - y) / (1. - andel)); let b = h * 1640. / 923.; let y0 = y - h * andel; let bx = dx.rem_euclid(2. * b);
    let plattor: Vec<Svgr<'a>> = ctx.get_image("helsingfors.jpg").map(|im| (0..3).map(|i| { let x0 = i as f64 * b - bx; let (x, sx) = if i % 2 == 1 { (x0 + b + 1.5, -1) } else { (x0, 1) };
        fframes::svgr!(<image transform={format!("translate({x:.1} {y0:.1}) scale({sx} 1)")} href={im.href()} width={b + 5.} height={h} preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
    fframes::svgr!(<g>{plattor}{oar(dx, y, 1.17, ctx)}{krus(t, dx, y + 16., 1070., 1920., 1.05)}</g>)
}
/// ett av stoppen med sina grannar
pub struct Helsingfors { f: [StoppFilm; 4], i: usize, ute: Option<VagenIn> }
impl Helsingfors {
    pub fn new(i: usize) -> Self {
        let p = Helsingfors { f: stoppen(), i, ute: (i % 2 == 1).then(|| VagenIn::new(SAVANNEN)) };   // bara bussen används
        if let (1 | 3, Ok(fil)) = (i, std::env::var("KAMERA")) { p.skriv(&fil); }
        p
    }
    fn djur(&self) -> Djur { [Djur::Dopping, Djur::Kyrka, Djur::Utter, Djur::Bat][self.i] }
    /// nallens läge i bussfönstret i klippet utifrån (nalle-flow/lagg-pa-helsingfors.py), och tiderna till ljudet
    fn skriv(&self, fil: &str) {
        let (u, tt, n) = (self.ute.as_ref().unwrap(), &self.f[self.i].t, self.i / 2); let f = u.f as f64; let namn = ["kyrka", "bat"][n];
        let rader: Vec<String> = (0..(tt.slut * 30.) as usize + 2).map(|j| { let t = j as f64 / 30.; if !utifran(self.djur(), tt, t) { return format!("{t:.4} -9000 -9000 10 0"); }
            let k = kam(n, t, tt, f); let q = u.nalle_px(k, BUSS[n] as f32); let m = f / (k.z as f64 - 0.02); let hopp = if n == 1 { skutt(t, tt) } else { 0. }; format!("{t:.4} {:.2} {:.2} {:.3} 0", q[0], q[1] - hopp * m, m * u.nalle_h as f64) }).collect();
        std::fs::write(format!("{fil}-{namn}-lage.txt"), rader.join("\n") + "\n").expect("läget utifrån");
        let par = if n == 0 { vec![("ut", tt.k2), ("inn", tt.k3)] } else { let m = tutar(tt.namn); vec![("ut", m.ut), ("m42", m.m42), ("m43", m.m43), ("m43b", m.m43b), ("tut", m.tut), ("m44", m.m44), ("svar", m.svar), ("m45", m.m45), ("inn", m.inn)] };
        std::fs::write(format!("{fil}-{namn}-ute.txt"), par.iter().map(|(a, b)| format!("{a} {b:.3}\n")).collect::<String>()).expect("tiderna utifrån");
    }
    fn utsidan<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let n = self.i / 2; let (u, tt) = (self.ute.as_ref().unwrap(), &self.f[self.i].t); let f = u.f as f64; let k = kam(n, t, tt, f);
        let px = |x: f64, y: f64, z: f32| { let m = f / (k.z - z) as f64; [960. + (x - k.x as f64) * m, 540. - (y - k.y as f64) * m, m] };
        let sak = |b, x: f64, z: f32, h: f64, vand: bool| { let p = px(x, 0., z); stall(t, b, p[0], p[1], h * p[2], vand, 0., ctx) };
        let hopp = if n == 1 { skutt(t, tt) } else { 0. };
        let buss = u.rita_buss(k, t, Bussen { x: BUSS[n] as f32, hopp: hopp as f32, nos: 0., rull: 0. }, Ute::default(), ctx);
        let (bak, fram) = if n == 0 {
            // kyrkan högst upp på trappan, med stadens hus på båda sidor och bakom
            let q = px(0.16, 0., -0.75); let kx = q[0]; let kant = q[1] - 26.; let bh = 250.; let bw = bh * HUSRAD_LANGT.1;
            let stad: Vec<Svgr<'a>> = (-2..3).map(|i| bild(HUSRAD_LANGT, kx + (i as f64) * (bw - 15.), kant + 10., bh, false, ctx)).collect(); let sk = 1.12;
            (himmel_hav(t, kant - 130., 420., ctx), (fframes::svgr!(<g><g filter="url(#pdis)">{stad}</g>{marken(-1300., 3300., kant, 1120. - kant, 300., ctx)}{sak(BJORK, -1.62, -0.6, 1.05, false)}{sak(BJORK2, 1.72, -0.5, 1.0, false)}{skugga(kx, q[1] - 1., 0.5 * 118. * sk * TRAPPA.1, 0.5)}{kyrkan(kx, q[1], sk, false, ctx)}</g>),
                fframes::svgr!(<g>{sak(STENAR, 0.72, 0.35, 0.07, false)}{sak(TUVA, -1.02, 0.4, 0.08, true)}</g>)))
        } else {
            // precis det som syns i fönstret, utan fönstret: himlen, stranden, husen och fartyget
            let g = &self.f[3]; let s = g.s(t) + ute_glid(&tutar(tt.namn), t); let bx = s * 0.15 + BG_FAS; let i0 = (bx / 1640.).floor() as i64;
            let him: Vec<Svgr<'a>> = ctx.get_image("helsingfors.jpg").map(|im| (i0 - 1..i0 + 3).map(|i| { let x0 = i as f64 * 1640. - bx; let (x, sx) = if i.rem_euclid(2) == 1 { (x0 + 1641.5, -1) } else { (x0, 1) }; fframes::svgr!(<image transform={format!("translate({x:.1} -40) scale({sx} 1)")} href={im.href()} width="1645" height="922" preserveAspectRatio="none" />) }).collect()).unwrap_or_default();
            let ruta = format!("translate(36 30) scale({RUTA_S:.4})");
            (fframes::svgr!(<g transform={ruta.clone()}>{him}<g transform="translate(0 -40)">{strand(t, bx, 0., ctx)}</g></g>), (fframes::svgr!(<g transform={ruta}>{g.he_landskap(Djur::Bat, t, s, ctx)}</g>), Svgr::empty()))
        };
        let fro = (t * 6.).floor() as i64 % 97 + 1;
        fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
            {u.defs(t)}
            <defs>{tona_in()}{defs()}
                <filter id="boil-ut" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1960" height="1120"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={fro} result="brus" /><feDisplacementMap in="SourceGraphic" in2="brus" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter>
            </defs>
            {bak}<g filter="url(#boil-ut)">{fram.0}</g>{buss}<g filter="url(#boil-ut)">{fram.1}</g>
        </svg>)
    }
}
impl Video for Helsingfors {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.f[self.i].duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let (t, i) = (frame.seconds() as f64, self.i);
        if utifran(self.djur(), &self.f[i].t, t) { return self.utsidan(t, ctx); }
        let paus = |i: usize| if i == 2 { FIKA[0] } else { 0. };   // efter stopp i
        let fore: Vec<_> = i.checked_sub(1).map(|j| (&self.f[j], self.f[j].slut() + paus(j) + t)).into_iter().collect();
        let efter: Vec<_> = self.f.get(i + 1).map(|f| (f, t - self.f[i].slut() - paus(i))).into_iter().collect();
        self.f[i].rita(t, &fore, &efter, ctx)
    }
}

/// vägen in utifrån: staden på klippstranden (`ute_saker`); havet och öarna ligger i landskapet (`strand`). Inga djur, ingen kyrka och inget fartyg
const UTE: Lager = Lager { bakgrund: "helsingfors.jpg", saker: &[], tuvor: &[], tuvfarg: ["#A9BC93", "#A9BC93"] };
/// bussen står på samma plats i landskapet som i fönsterbilden när kameran åkt in: utsidans klocka + 6,6 (utsidan: PROV_T − GLID_D)
const UTE_KLOCKA: f64 = 6.6;
/// husen och björkarna utifrån är samma saker som i fönstret (`vagen(Dopping)`), räknade baklänges till den plats de har när glidet genom bussen börjar (utsidan: glider(), lager_tr).
/// Då står landskapet still i skarven (Sanna 28/12: "things move around")
fn ute_saker() -> &'static [Sak] {
    let s = kresa_savann::Prov::new().s_px(9.8 + UTE_KLOCKA); let x0 = StoppFilm::new(DOPPINGEN, None).lag_x - s; let f = 540. / 14_f64.to_radians().tan();
    let (r, c, d) = (1.1415, 1848. / 1640., K1[2] as f64 + 1.); let z = (K0[2] as f64 + 1.) / d; let (dx, dy) = (-f * (K1[0] - K0[0]) as f64 / d, f * (K1[1] - K0[1]) as f64 / d);
    let v: Vec<Sak> = vagen(Djur::Dopping).iter().map(|&((fil, bh), x, y, h)| Sak { fil, bh, x: 960. + (960. * (1. - r) + r * (36. + c * (x0 + x)) - 960. - dx) / z, y: 540. + (-47.7 + r * (30. + c * y) - 540. - dy) / z, h: h * r * c / z }).collect();
    Box::leak(v.into_boxed_slice())
}
/// så länge väntar åkningen in på rad 01b (Malins är 3,0 s)
pub const VILA: f64 = 2.7;
pub struct VagenInHelsingfors(VagenIn);
/// i helbilden utifrån ligger klippan högre, så att bussen kör på den; den glider ner på plats medan kameran går in mot fönstret (provets klocka).
/// Utifrån är bx 0 och bilden flyttad som om bussen redan stod BX_UTE in i landskapet, som i stockholm_vag.rs: annars hoppar öarna när kameran går in
const BX_UTE: f64 = BG_FAS + 540.;
fn stranden_ute<'a>(t: f64, bx: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let ner = -128. * (1. - mjuk((t - 11.45) / 1.5)); if bx != 0. { return strand(t, bx, ner, ctx); }
    fframes::svgr!(<g transform={format!("translate({BX_UTE} 0)")}>{strand(t, BX_UTE, ner, ctx)}</g>)
}
/// provets klocka när vägen in slutar (utsidan: SLUT + PROV_T), som i tokyo_vag.rs
const KLIPP: f64 = 21.2;
/// namnet som betyder doppingens hela landskap (som i kapstaden_vag.rs): vassen och viken ligger på plats före klippet, så att inget dyker upp i skarven
const LANDSKAPET: &str = "landskapet";
fn doppingens<'a>(t: f64, sak: (&'static str, f64), l: [f64; 3], ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { if sak.0 != LANDSKAPET { return vag_sak(t + UTE_KLOCKA - KLIPP, sak, l, ctx); } let f = StoppFilm::new(DOPPINGEN, None); f.he_landskap(Djur::Dopping, t - KLIPP, f.lag_x - l[0], ctx) }
impl VagenInHelsingfors {
    pub fn new() -> Self {
        let mut v = VagenIn::new(Lager { saker: ute_saker(), ..UTE });
        v.prov.land = kresa_savann::Land { liv: Some((stranden_ute, doppingens)), ..HELSINGFORS }; v.prov.bg_fas = BG_FAS;
        v.prov.extra = vec![(LANDSKAPET, 1., StoppFilm::new(DOPPINGEN, None).lag_x, 0., 0.)];
        v.vila = VILA;
        VagenInHelsingfors(v)
    }
}
impl Video for VagenInHelsingfors {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    fn duration(&self) -> Duration<'_> { self.0.duration() }
    fn audio(&self) -> AudioMap<'_> { AudioMap(None) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> { self.0.render_frame(frame, ctx) }
}
